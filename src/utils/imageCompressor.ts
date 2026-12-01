import { uploadBinaryFileToServer } from './documentVaultDb';

/**
 * Uploads a Base64 data: URL to the centralized server storage endpoint (/api/upload or WordPress /wp-json/ador/v1/upload)
 * and returns the persistent remote URL (/api/uploads/doc-<sha1>.<ext>).
 */
export async function uploadDataUrlToServer(dataUrl: string): Promise<string> {
  if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) {
    return dataUrl;
  }
  if (typeof window === 'undefined') {
    return dataUrl;
  }
  try {
    let wpConfig = (window as any).ADOR_WP_CONFIG;
    if (!wpConfig && typeof document !== 'undefined') {
      const wpMeta = document.querySelector('meta[name="ador-wp-config"]')?.getAttribute('content');
      if (wpMeta) {
        try {
          wpConfig = JSON.parse(wpMeta);
        } catch {
          // Ignore
        }
      }
    }
    const hasWpConfig = Boolean(wpConfig && (wpConfig.restUrl || wpConfig.ajaxUrl || wpConfig.nonce));
    const baseRest =
      hasWpConfig && window.location?.origin
        ? `${window.location.origin}/wp-json/adortutorial/v1/`
        : wpConfig?.restUrl
          ? String(wpConfig.restUrl).replace(/\/?$/, '/')
          : '';
    const uploadUrl = baseRest ? `${baseRest}upload` : '/api/upload';
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (wpConfig?.nonce) {
      headers['X-WP-Nonce'] = wpConfig.nonce;
    }

    const body = JSON.stringify({ dataUrl });
    let res = await fetch(uploadUrl, { method: 'POST', headers, body, credentials: 'same-origin' }).catch(() => null);
    if ((!res || !res.ok) && uploadUrl !== '/api/upload') {
      res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        credentials: 'same-origin',
      }).catch(() => null);
    }
    if (res && res.ok) {
      const data = await res.json();
      if (data && typeof data.url === 'string' && data.url.trim()) {
        const cleanUrl = data.url.trim().split('?')[0];
        return `${cleanUrl}?v=${Date.now()}`;
      }
    }
  } catch {
    // Fallback to inline dataUrl if offline
  }
  return dataUrl;
}

/**
 * Compresses an image file into a compact binary JPEG Blob (or uploads non-image files directly)
 * and streams it to centralized server storage without blocking the main thread with Base64 FileReader.
 */
export async function compressFileToDataUrl(
  file: File,
  maxWidth = 800,
  maxHeight = 800,
  quality = 0.75
): Promise<string> {
  if (!file.type.startsWith('image/')) {
    const uploaded = await uploadBinaryFileToServer(file, file.name);
    return uploaded.url;
  }

  const objectUrl = typeof URL !== 'undefined' && URL.createObjectURL ? URL.createObjectURL(file) : '';
  if (!objectUrl) {
    const uploaded = await uploadBinaryFileToServer(file, file.name);
    return uploaded.url;
  }

  try {
    const compressedResult = await new Promise<{ blob: Blob | null; fallbackDataUrl: string }>((resolve) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth || height > maxHeight) {
          if (width > height) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ blob: file, fallbackDataUrl: objectUrl });
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const fallbackDataUrl = canvas.toDataURL('image/jpeg', quality);
        if (typeof canvas.toBlob === 'function') {
          canvas.toBlob(
            (blob) => {
              resolve({ blob: blob || file, fallbackDataUrl });
            },
            'image/jpeg',
            quality
          );
        } else {
          resolve({ blob: null, fallbackDataUrl });
        }
      };

      img.onerror = () => resolve({ blob: file, fallbackDataUrl: objectUrl });
      img.src = objectUrl;
    });

    if (compressedResult.blob) {
      const fileName = (file.name || 'photo.jpg').replace(/\.[^.]+$/, '') + '.jpg';
      const uploaded = await uploadBinaryFileToServer(compressedResult.blob, fileName);
      if (uploaded.url && !uploaded.url.startsWith('blob:')) {
        return uploaded.url;
      }
    }

    if (compressedResult.fallbackDataUrl.startsWith('data:')) {
      return uploadDataUrlToServer(compressedResult.fallbackDataUrl);
    }
    return compressedResult.fallbackDataUrl;
  } finally {
    try {
      URL.revokeObjectURL(objectUrl);
    } catch {}
  }
}

