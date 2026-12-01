import os
import shutil
import zipfile

# Create .htaccess for Apache / cPanel to handle Mozilla Observatory Grade A security headers, SPA routing, and caching
htaccess_content = """<IfModule mod_headers.c>
  Header always set Content-Security-Policy "default-src 'none'; script-src 'self' https://adortutorial.com https://www.adortutorial.com https://cdnjs.cloudflare.com https://apis.google.com https://*.firebaseio.com https://*.googleapis.com https://*.gstatic.com; worker-src 'self' blob: https://adortutorial.com https://www.adortutorial.com https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline' https://adortutorial.com https://www.adortutorial.com https://fonts.googleapis.com; img-src 'self' data: blob: https:; font-src 'self' data: https://adortutorial.com https://www.adortutorial.com https://fonts.gstatic.com; connect-src 'self' https: wss:; media-src 'self' data: blob: https:; manifest-src 'self' https://adortutorial.com https://www.adortutorial.com; object-src 'none'; frame-src 'self' blob: data: https://*.firebaseapp.com https://*.google.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests;"
  Header always set X-Frame-Options "DENY"
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  Header always set Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"
</IfModule>

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# Enable gzip compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>
"""

os.makedirs('dist', exist_ok=True)
os.makedirs('public', exist_ok=True)

with open('dist/.htaccess', 'w', encoding='utf-8') as f:
    f.write(htaccess_content)

# Remove any leftover ador-tutorial-portal.php inside dist/ so only root /ador-tutorial-portal.php exists on disk
if os.path.exists('dist/ador-tutorial-portal.php'):
    os.remove('dist/ador-tutorial-portal.php')

# 1. Create adortutorial-full-site.zip (and alias ador-tutorial-center-dist.zip) from dist/ (strictly excluding .zip files)
output_zip = 'public/adortutorial-full-site.zip'
if os.path.exists(output_zip):
    os.remove(output_zip)

with zipfile.ZipFile(output_zip, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zipf:
    if os.path.exists('ador-tutorial-portal.php'):
        zipf.write('ador-tutorial-portal.php', 'ador-tutorial-portal.php')
    for root, dirs, files in os.walk('dist'):
        dirs[:] = [d for d in sorted(dirs) if not d.startswith('.') and d != 'aistudio']
        for file in sorted(files):
            if file.endswith('.zip') or file.endswith('.map') or file.startswith('.') or file == 'download.html' or file == 'ador-tutorial-portal.php':
                continue
            filepath = os.path.join(root, file)
            arcname = os.path.relpath(filepath, 'dist')
            zipf.write(filepath, arcname)
    # Include .htaccess at root of full-site zip for Apache/cPanel routing
    if os.path.exists('dist/.htaccess'):
        zipf.write('dist/.htaccess', '.htaccess')

shutil.copy2(output_zip, 'adortutorial-full-site.zip')
shutil.copy2(output_zip, 'public/ador-tutorial-center-dist.zip')
if os.path.exists('public/ador-tutorial-portal.zip'):
    shutil.copy2('public/ador-tutorial-portal.zip', 'public/ador-tutorial-center-source.zip')

print(f"Full site ZIP created successfully at {output_zip} ({os.path.getsize(output_zip) / 1024:.1f} KB)")




