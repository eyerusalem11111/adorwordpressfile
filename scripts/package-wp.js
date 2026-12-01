#!/usr/bin/env node
import { execSync, spawnSync } from 'child_process';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distAssetsDir = path.join(distDir, 'assets');
const publicDir = path.join(rootDir, 'public');
const stagingDir = path.join(rootDir, 'ador-tutorial-portal-staging');
const pluginSlug = 'ador-tutorial-portal';
const pluginStagingDir = path.join(stagingDir, pluginSlug);
const targetZip = path.join(publicDir, 'ador-tutorial-portal.zip');
const compatZip1 = path.join(publicDir, 'adortutorial-wordpress-plugin.zip');
const compatZip2 = path.join(publicDir, 'ador-tutorial-center-wp-plugin.zip');

function copyDirRecursive(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile() && !entry.name.endsWith('.map')) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// 1. Ensure fresh Vite production build exists in dist/assets/
const lifecycleEvent = process.env.npm_lifecycle_event || '';
if (lifecycleEvent !== 'postbuild') {
  console.log('[package-wp] Running fresh vite production build...');
  execSync('npx vite build', { cwd: rootDir, stdio: 'inherit' });
}

// 2. Prepare staging directoryador-tutorial-portal/
fs.rmSync(stagingDir, { recursive: true, force: true });
fs.mkdirSync(pluginStagingDir, { recursive: true });
fs.mkdirSync(path.join(pluginStagingDir, 'assets'), { recursive: true });
fs.mkdirSync(path.join(pluginStagingDir, 'templates'), { recursive: true });

const hashSum = crypto.createHash('sha1');
const copiedBundles = [];

if (fs.existsSync(distAssetsDir)) {
  const entries = fs.readdirSync(distAssetsDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name.endsWith('.map')) continue;
    const srcPath = path.join(distAssetsDir, entry.name);
    const destPath = path.join(pluginStagingDir, 'assets', entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      const fileBuf = fs.readFileSync(srcPath);
      hashSum.update(entry.name);
      hashSum.update(fileBuf);
      copiedBundles.push(entry.name);
      if (entry.name.endsWith('.js')) {
        const rawJs = fileBuf.toString('utf8');
        const tsSafeJs = rawJs.startsWith('// @ts-nocheck') ? rawJs : `// @ts-nocheck\n${rawJs}`;
        fs.writeFileSync(destPath, tsSafeJs, 'utf8');
      } else {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }
}

const bundleShortHash = hashSum.digest('hex').slice(0, 8) || String(Date.now()).slice(-8);
const nextPluginVersion = `9.9.6-${bundleShortHash}`;

// Copy main plugin file ador-tutorial-portal.php
const rootPhpSrc = path.join(rootDir, 'ador-tutorial-portal.php');
const pluginPhpDest = path.join(pluginStagingDir, 'ador-tutorial-portal.php');
if (fs.existsSync(rootPhpSrc)) {
  let phpContent = fs.readFileSync(rootPhpSrc, 'utf8');
  phpContent = phpContent.replace(
    /(\*\s*Version:\s*)[^\r\n]+/,
    `$1${nextPluginVersion}`
  );
  phpContent = phpContent.replace(
    /(define\(\s*'ADOR_PORTAL_VERSION'\s*,\s*')[^']+('\s*\);)/,
    `$1${nextPluginVersion}$2`
  );
  fs.writeFileSync(pluginPhpDest, phpContent, 'utf8');
}

// Copy templates
const templatesSrc = path.join(rootDir, 'adortutorial-wordpress-plugin', 'templates');
const templatesDest = path.join(pluginStagingDir, 'templates');
if (fs.existsSync(templatesSrc)) {
  copyDirRecursive(templatesSrc, templatesDest);
}

// Copy static root files and directories
const staticRootFiles = [
  'ador-logo-mark.png',
  'ador-logo-new.png',
  'ador-logo-header-transparent.png',
  'ador-logo.svg',
  'favicon.ico',
  'favicon.svg',
  'favicon-32x32.png',
  'favicon-48x48.png',
  'favicon-96x96.png',
  'favicon-192x192.png',
  'apple-touch-icon.png',
  'site.webmanifest',
  'Monthly Report.pdf',
  'Tutor Employment Agreement.pdf',
];

for (const fileName of staticRootFiles) {
  const srcFile = path.join(publicDir, fileName);
  const destFile = path.join(pluginStagingDir, fileName);
  if (fs.existsSync(srcFile)) {
    fs.copyFileSync(srcFile, destFile);
  }
}

for (const dirName of ['educational-levels', 'parents', 'vendor']) {
  const srcSubDir = path.join(publicDir, dirName);
  const destSubDir = path.join(pluginStagingDir, dirName);
  if (fs.existsSync(srcSubDir)) {
    copyDirRecursive(srcSubDir, destSubDir);
  }
}

// 3. Create clean zip archive public/ador-tutorial-portal.zip
fs.mkdirSync(publicDir, { recursive: true });
if (fs.existsSync(targetZip)) {
  fs.unlinkSync(targetZip);
}

const pyScript = `
import os, time, zipfile
from pathlib import Path

staging_dir = Path(${JSON.stringify(stagingDir)})
target_zip = Path(${JSON.stringify(targetZip)})
plugin_slug = ${JSON.stringify(pluginSlug)}

def add_dir(zf, rel_path):
    rel_path = rel_path.replace("\\\\", "/").rstrip("/") + "/"
    zinfo = zipfile.ZipInfo(rel_path)
    zinfo.date_time = time.localtime(time.time())[:6]
    zinfo.external_attr = (0o040755 << 16) | 0x10
    zf.writestr(zinfo, b"")

def add_file(zf, full_path, rel_path):
    rel_path = rel_path.replace("\\\\", "/")
    zinfo = zipfile.ZipInfo(rel_path)
    zinfo.date_time = time.localtime(time.time())[:6]
    zinfo.external_attr = 0o100644 << 16
    with open(full_path, "rb") as f:
        zf.writestr(zinfo, f.read(), compress_type=zipfile.ZIP_DEFLATED)

with zipfile.ZipFile(target_zip, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    add_dir(zf, plugin_slug)
    for root, dirs, files in os.walk(staging_dir / plugin_slug):
        dirs[:] = sorted([d for d in dirs if not d.startswith(".")])
        files = sorted([f for f in files if not f.startswith(".") and not f.endswith(".map")])
        rel_root = Path(root).relative_to(staging_dir / plugin_slug)
        if str(rel_root) != ".":
            add_dir(zf, f"{plugin_slug}/{rel_root.as_posix()}")
        for fname in files:
            full_p = Path(root) / fname
            rel_p = f"{plugin_slug}/{(rel_root / fname).as_posix()}" if str(rel_root) != "." else f"{plugin_slug}/{fname}"
            add_file(zf, full_p, rel_p)
`;

const zipRes = spawnSync('python3', ['-c', pyScript], {
  cwd: rootDir,
  stdio: 'inherit',
});
if (zipRes.status !== 0) {
  console.error('[package-wp] Python zip creation exited with status:', zipRes.status);
  process.exit(zipRes.status || 1);
}

if (fs.existsSync(targetZip)) {
  const stats = fs.statSync(targetZip);
  try {
    fs.copyFileSync(targetZip, compatZip1);
    fs.copyFileSync(targetZip, compatZip2);
    if (fs.existsSync(distDir)) {
      fs.copyFileSync(targetZip, path.join(distDir, 'ador-tutorial-portal.zip'));
      fs.copyFileSync(targetZip, path.join(distDir, 'adortutorial-wordpress-plugin.zip'));
    }
  } catch {}
  console.log(
    `[package-wp] Successfully packaged ador-tutorial-portal (v${nextPluginVersion}) -> public/ador-tutorial-portal.zip (${(
      stats.size / 1024
    ).toFixed(1)} KB)`
  );
} else {
  console.error('[package-wp] Failed to create public/ador-tutorial-portal.zip');
  process.exit(1);
}

// Clean up staging dir
fs.rmSync(stagingDir, { recursive: true, force: true });
