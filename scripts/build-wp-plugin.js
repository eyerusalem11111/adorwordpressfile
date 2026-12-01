#!/usr/bin/env node
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');
const distAssetsDir = path.join(distDir, 'assets');
const distEntryJs = path.join(distAssetsDir, 'index.js');
const distEntryCss = path.join(distAssetsDir, 'index.css');
const pluginRootDir = path.join(rootDir, 'adortutorial-wordpress-plugin');
const pluginAssetsDir = path.join(pluginRootDir, 'assets');
const targetZip = path.join(publicDir, 'adortutorial-wordpress-plugin.zip');

fs.mkdirSync(publicDir, { recursive: true });
fs.mkdirSync(distDir, { recursive: true });
fs.mkdirSync(pluginAssetsDir, { recursive: true });

// 1. Ensure Vite production build exists in dist/assets/
if (!fs.existsSync(distEntryJs) || !fs.existsSync(distEntryCss)) {
  try {
    console.log('[build-wp-plugin] Running Vite production build...');
    execSync('npx vite build', {
      cwd: rootDir,
      stdio: 'inherit',
    });
  } catch (err) {
    console.error('[build-wp-plugin] Error running vite build:', err);
  }
}

// 2. Copy compiled CSS and static assets from dist/assets/ into adortutorial-wordpress-plugin/assets/
if (fs.existsSync(distAssetsDir)) {
  fs.mkdirSync(path.join(pluginAssetsDir, 'css'), { recursive: true });
  fs.mkdirSync(path.join(pluginAssetsDir, 'js'), { recursive: true });
  for (const entry of fs.readdirSync(distAssetsDir)) {
    const srcPath = path.join(distAssetsDir, entry);
    if (fs.statSync(srcPath).isFile() && !entry.endsWith('.map')) {
      fs.copyFileSync(srcPath, path.join(pluginAssetsDir, entry));
    }
  }
  if (fs.existsSync(distEntryCss)) {
    fs.copyFileSync(distEntryCss, path.join(pluginAssetsDir, 'css', 'ador-portal.css'));
  }
  if (fs.existsSync(distEntryJs)) {
    fs.copyFileSync(distEntryJs, path.join(pluginAssetsDir, 'js', 'ador-portal.js'));
  }
}

// 3. Package full adortutorial-wordpress-plugin/ directory into public/adortutorial-wordpress-plugin.zip
try {
  execSync('python3 scripts/package_wordpress_plugin.py', {
    cwd: rootDir,
    stdio: 'inherit',
  });
} catch (err) {
  console.error('Error running package_wordpress_plugin.py:', err);
}

// Remove duplicate minified .js copies inside adortutorial-wordpress-plugin/assets/ on disk after zipping
// so TypeScript lint (`tsc --noEmit`) does not re-parse multiple 3.4MB minified bundles
for (const dupJs of [
  path.join(pluginAssetsDir, 'index.js'),
  path.join(pluginAssetsDir, 'js', 'ador-portal.js'),
]) {
  if (fs.existsSync(dupJs)) {
    try {
      fs.unlinkSync(dupJs);
    } catch {
      // Ignore cleanup error
    }
  }
}

if (fs.existsSync(targetZip)) {
  const stats = fs.statSync(targetZip);
  try {
    fs.copyFileSync(targetZip, path.join(distDir, 'adortutorial-wordpress-plugin.zip'));
  } catch {
    // Ignore copy errors if dist is not ready
  }
  console.log(`[build-wp-plugin] Verified public/adortutorial-wordpress-plugin.zip (${(stats.size / 1024).toFixed(1)} KB)`);
} else {
  console.error('[build-wp-plugin] Failed to locate public/adortutorial-wordpress-plugin.zip');
  process.exit(1);
}
