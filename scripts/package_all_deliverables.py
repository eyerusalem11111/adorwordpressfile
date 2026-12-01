#!/usr/bin/env python3
import os
import shutil
import subprocess
import zipfile
import time

def add_dir_to_zip(zf, dir_rel_path):
    """Add explicit directory entry with proper Unix and DOS attributes."""
    if not dir_rel_path.endswith('/'):
        dir_rel_path += '/'
    zinfo = zipfile.ZipInfo(dir_rel_path)
    zinfo.date_time = time.localtime(time.time())[:6]
    zinfo.external_attr = (0o040755 << 16) | 0x10
    zf.writestr(zinfo, b'')

def add_file_to_zip(zf, file_full_path, file_rel_path):
    """Add file with proper permissions and timestamps."""
    zinfo = zipfile.ZipInfo(file_rel_path)
    zinfo.date_time = time.localtime(os.path.getmtime(file_full_path))[:6]
    zinfo.external_attr = 0o100644 << 16
    with open(file_full_path, 'rb') as f:
        zf.writestr(zinfo, f.read(), compress_type=zipfile.ZIP_DEFLATED)

def main():
    print("=== 1. Building Vite Production Build ===")
    os.makedirs('dist', exist_ok=True)
    os.makedirs('public', exist_ok=True)

    # Clean old zips from dist and public before building
    for d in ['dist', 'public']:
        for item in os.listdir(d):
            if item.endswith('.zip'):
                try:
                    os.remove(os.path.join(d, item))
                except Exception:
                    pass

    subprocess.run(["npm", "run", "build"], check=True)

    # Add .htaccess to dist
    htaccess_content = """<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>
"""
    with open('dist/.htaccess', 'w', encoding='utf-8') as f:
        f.write(htaccess_content)

    print("=== 2. Creating Clean WordPress Plugin Package ===")
    staging_root = "/tmp/clean_wp_staging"
    if os.path.exists(staging_root):
        shutil.rmtree(staging_root)

    plugin_dir = os.path.join(staging_root, "ador-tutorial-portal")
    app_dir = os.path.join(plugin_dir, "app")
    os.makedirs(app_dir, exist_ok=True)

    src_plugin = "wp-plugin/ador-tutorial-portal"
    if os.path.exists(src_plugin):
        for f in ["ador-tutorial-portal.php", "uninstall.php", "readme.txt", "index.php"]:
            src_f = os.path.join(src_plugin, f)
            if os.path.exists(src_f):
                shutil.copy2(src_f, os.path.join(plugin_dir, f))

        src_templates = os.path.join(src_plugin, "templates")
        if os.path.exists(src_templates):
            dst_templates = os.path.join(plugin_dir, "templates")
            shutil.copytree(src_templates, dst_templates, dirs_exist_ok=True)

    # Copy dist into plugin app/ directory
    for root, dirs, files in os.walk("dist"):
        rel_root = os.path.relpath(root, "dist")
        if rel_root == ".":
            target_dir = app_dir
        else:
            target_dir = os.path.join(app_dir, rel_root)
        os.makedirs(target_dir, exist_ok=True)

        for file in files:
            if file.endswith(".zip"):
                continue
            src_file = os.path.join(root, file)
            dst_file = os.path.join(target_dir, file)
            shutil.copy2(src_file, dst_file)

    if os.path.exists(os.path.join(src_plugin, "index.php")):
        shutil.copy2(os.path.join(src_plugin, "index.php"), os.path.join(app_dir, "index.php"))

    wp_zip = "public/ador-tutorial-portal.zip"
    with zipfile.ZipFile(wp_zip, "w", zipfile.ZIP_DEFLATED) as zf:
        add_dir_to_zip(zf, "ador-tutorial-portal/")
        for root, dirs, files in os.walk(plugin_dir):
            rel_dir = os.path.relpath(root, staging_root)
            if rel_dir != "ador-tutorial-portal":
                add_dir_to_zip(zf, rel_dir)
            for f in files:
                full_path = os.path.join(root, f)
                rel_file = os.path.relpath(full_path, staging_root)
                add_file_to_zip(zf, full_path, rel_file)

    # Also create the alias ador-tutorial-center-wp-plugin.zip
    shutil.copy2(wp_zip, "public/ador-tutorial-center-wp-plugin.zip")
    print(f"Created WordPress plugin zip: {wp_zip} ({os.path.getsize(wp_zip):,} bytes)")

    print("=== 3. Creating Full Production Web Build ZIP (cPanel / Apache / Direct Hosting) ===")
    full_site_zip = "public/adortutorial-full-site.zip"
    with zipfile.ZipFile(full_site_zip, "w", zipfile.ZIP_DEFLATED) as zf:
        for root, dirs, files in os.walk("dist"):
            for file in files:
                if file.endswith(".zip"):
                    continue
                filepath = os.path.join(root, file)
                arcname = os.path.relpath(filepath, "dist")
                zf.write(filepath, arcname)

    shutil.copy2(full_site_zip, "public/ador-tutorial-center-dist.zip")
    print(f"Created Full Site zip: {full_site_zip} ({os.path.getsize(full_site_zip):,} bytes)")

    print("=== 4. Creating Complete Clean Source Code ZIP ===")
    src_staging = "/tmp/clean_src_staging"
    if os.path.exists(src_staging):
        shutil.rmtree(src_staging)
    src_root = os.path.join(src_staging, "ador-tutorial-center")
    os.makedirs(src_root, exist_ok=True)

    for item in [
        'src', 'public', 'index.html', 'package.json', 'package-lock.json',
        'tsconfig.json', 'tsconfig.app.json', 'tsconfig.node.json',
        'vite.config.ts', 'README.md', 'metadata.json', 'wp-plugin', 'scripts'
    ]:
        if os.path.exists(item):
            dst = os.path.join(src_root, item)
            if os.path.isdir(item):
                shutil.copytree(item, dst, ignore=shutil.ignore_patterns('*.zip', 'node_modules', '.git', '.cache'))
            else:
                shutil.copy2(item, dst)

    src_zip = "public/ador-tutorial-center-source.zip"
    with zipfile.ZipFile(src_zip, "w", zipfile.ZIP_DEFLATED) as zf:
        for root, dirs, files in os.walk(src_staging):
            for file in files:
                if file.endswith(".zip"):
                    continue
                filepath = os.path.join(root, file)
                arcname = os.path.relpath(filepath, src_staging)
                zf.write(filepath, arcname)

    print(f"Created Source Code zip: {src_zip} ({os.path.getsize(src_zip):,} bytes)")

    print("=== 5. Mirroring all ZIP packages to dist/ for direct HTTP browser downloads ===")
    for zf in [
        'ador-tutorial-portal.zip',
        'ador-tutorial-center-wp-plugin.zip',
        'adortutorial-full-site.zip',
        'ador-tutorial-center-dist.zip',
        'ador-tutorial-center-source.zip'
    ]:
        p = os.path.join('public', zf)
        if os.path.exists(p):
            shutil.copy2(p, os.path.join('dist', zf))
            print(f"  -> Ready for download at /{zf} ({os.path.getsize(p):,} bytes)")

    print("=== All Deliverable Packages Generated Successfully! ===")

if __name__ == '__main__':
    main()
