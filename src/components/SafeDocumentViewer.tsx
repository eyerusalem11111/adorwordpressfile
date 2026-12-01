import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCw,
  Maximize2,
  Minimize2,
  FileText,
  ShieldCheck,
  Maximize,
  Download,
  ExternalLink,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  isValidStoredDataUrl,
  getCachedVaultRecord,
  resolveVaultDataUrlAsync,
  normalizeServerUploadUrl,
} from '../utils/documentVaultDb';

interface SafeDocumentViewerProps {
  url: string;
  title: string;
  fileName?: string;
  mimeType?: string;
  fileSize?: number;
  tutorName?: string;
  docType?: string;
  uploadedAt?: string;
  onDownload?: () => void;
}

declare global {
  interface Window {
    pdfjsLib?: any;
  }
}

const PDFJS_CDN_SCRIPT = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
const PDFJS_CDN_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

let pdfJsLoadPromise: Promise<any> | null = null;

function ensurePdfJsLoaded(): Promise<any> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_CDN_WORKER;
    return Promise.resolve(window.pdfjsLib);
  }
  if (pdfJsLoadPromise) {
    return pdfJsLoadPromise;
  }
  pdfJsLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${PDFJS_CDN_SCRIPT}"]`);
    if (existing && window.pdfjsLib) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_CDN_WORKER;
      resolve(window.pdfjsLib);
      return;
    }
    const script = document.createElement('script');
    script.src = PDFJS_CDN_SCRIPT;
    script.async = true;
    script.onload = () => {
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_CDN_WORKER;
        resolve(window.pdfjsLib);
      } else {
        pdfJsLoadPromise = null;
        reject(new Error('PDF.js loaded without pdfjsLib global'));
      }
    };
    script.onerror = () => {
      pdfJsLoadPromise = null;
      reject(new Error('Failed to load PDF.js from CDN'));
    };
    document.head.appendChild(script);
  });
  return pdfJsLoadPromise;
}

function inspectMagicBytes(bytes: Uint8Array): {
  isHtmlOrJsonError: boolean;
  detectedMime: string;
} {
  if (!bytes || bytes.byteLength < 8) {
    return { isHtmlOrJsonError: true, detectedMime: '' };
  }
  const headLen = Math.min(bytes.byteLength, 256);
  let asciiHead = '';
  for (let i = 0; i < headLen; i++) {
    asciiHead += String.fromCharCode(bytes[i]);
  }
  const trimmedAscii = asciiHead.trimStart().toLowerCase();
  if (
    trimmedAscii.startsWith('<!doctype html') ||
    trimmedAscii.startsWith('<html') ||
    trimmedAscii.startsWith('<head') ||
    trimmedAscii.startsWith('<body') ||
    trimmedAscii.startsWith('{"ok":false') ||
    trimmedAscii.startsWith('{"success":false') ||
    trimmedAscii.startsWith('{"error"')
  ) {
    return { isHtmlOrJsonError: true, detectedMime: 'text/html' };
  }

  // Check for %PDF- magic bytes within the first 64 bytes
  const pdfIdx = asciiHead.indexOf('%PDF-');
  if (pdfIdx !== -1 && pdfIdx < 64) {
    return { isHtmlOrJsonError: false, detectedMime: 'application/pdf' };
  }
  // Check for PNG
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return { isHtmlOrJsonError: false, detectedMime: 'image/png' };
  }
  // Check for JPEG
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { isHtmlOrJsonError: false, detectedMime: 'image/jpeg' };
  }
  // Check for GIF
  if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38) {
    return { isHtmlOrJsonError: false, detectedMime: 'image/gif' };
  }
  // Check for WEBP (RIFF....WEBP)
  if (
    bytes.byteLength >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { isHtmlOrJsonError: false, detectedMime: 'image/webp' };
  }

  return { isHtmlOrJsonError: false, detectedMime: '' };
}

export const SafeDocumentViewer: React.FC<SafeDocumentViewerProps> = ({
  url,
  title,
  fileName,
  mimeType,
  fileSize,
  docType,
  onDownload,
}) => {
  const [zoomMode, setZoomMode] = useState<'fit' | 'custom'>('fit');
  const [zoom, setZoom] = useState<number>(100);
  const [rotation, setRotation] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [asyncVaultUrl, setAsyncVaultUrl] = useState<string | null>(null);

  const [isLoadingBinary, setIsLoadingBinary] = useState<boolean>(true);
  const [verifiedBlobUrl, setVerifiedBlobUrl] = useState<string | null>(null);
  const [verifiedPdfBytes, setVerifiedPdfBytes] = useState<Uint8Array | null>(null);
  const [detectedMimeType, setDetectedMimeType] = useState<string>('');
  const [binaryUnavailable, setBinaryUnavailable] = useState<boolean>(false);
  const [resolvedByteSize, setResolvedByteSize] = useState<number>(fileSize || 0);
  const [imageLoadError, setImageLoadError] = useState<boolean>(false);

  const [pdfPageCount, setPdfPageCount] = useState<number>(0);
  const [pdfRenderError, setPdfRenderError] = useState<boolean>(false);
  const [useNativeIframePdf, setUseNativeIframePdf] = useState<boolean>(false);

  const viewerRootRef = useRef<HTMLDivElement | null>(null);
  const pdfCanvasContainerRef = useRef<HTMLDivElement | null>(null);
  const pdfDocRef = useRef<any>(null);

  // Resolve vault:// pointers asynchronously from IndexedDB if not yet in memory cache
  useEffect(() => {
    let active = true;
    setAsyncVaultUrl(null);
    setImageLoadError(false);
    const raw = (url || '').trim();
    if (raw.startsWith('vault://')) {
      resolveVaultDataUrlAsync(raw).then((rec) => {
        if (active && rec?.dataUrl) {
          setAsyncVaultUrl(rec.dataUrl);
        }
      });
    }
    return () => {
      active = false;
    };
  }, [url]);

  const normalizedUrl = useMemo(() => {
    let raw = (asyncVaultUrl || url || '').trim();
    if (raw.startsWith('vault://')) {
      const refPath = raw.slice('vault://'.length);
      const slashIdx = refPath.indexOf('/');
      if (slashIdx > 0) {
        const refId = refPath.slice(0, slashIdx);
        const refField = refPath.slice(slashIdx + 1);
        const cached = getCachedVaultRecord(refId, refField);
        if (cached?.dataUrl) {
          raw = cached.dataUrl.trim();
        }
      }
    }
    if (
      !raw ||
      raw === '#' ||
      raw === '/' ||
      raw === 'about:blank' ||
      raw.startsWith('vault://') ||
      raw.startsWith('javascript:') ||
      raw.startsWith('data:text/html') ||
      raw.startsWith('data:application/xhtml') ||
      !isValidStoredDataUrl(raw)
    ) {
      return '';
    }
    if (raw.startsWith('data:') && !raw.startsWith('data:image/')) {
      const commaIdx = raw.indexOf(',');
      if (commaIdx !== -1) {
        const b64Prefix = raw.slice(commaIdx + 1, commaIdx + 24).trim();
        if (b64Prefix.startsWith('iVBOR')) {
          return `data:image/png;base64,${raw.slice(commaIdx + 1)}`;
        }
        if (b64Prefix.startsWith('/9j/')) {
          return `data:image/jpeg;base64,${raw.slice(commaIdx + 1)}`;
        }
        if (b64Prefix.startsWith('UklGR')) {
          return `data:image/webp;base64,${raw.slice(commaIdx + 1)}`;
        }
        if (b64Prefix.startsWith('R0lGOD')) {
          return `data:image/gif;base64,${raw.slice(commaIdx + 1)}`;
        }
      }
    }
    const norm = normalizeServerUploadUrl(raw);
    if (!norm.startsWith('data:') && !norm.startsWith('blob:')) {
      try {
        const parsed = new URL(
          norm,
          typeof window !== 'undefined' ? window.location.origin : 'https://adortutorial.com'
        );
        const pathname = (parsed.pathname || '').toLowerCase();
        const search = (parsed.search || '').toLowerCase();
        const isUploadEndpoint =
          pathname.includes('/uploads/') ||
          pathname.includes('/ador-portal-uploads/') ||
          pathname.includes('/wp-content/uploads/') ||
          pathname.includes('/api/uploads/') ||
          pathname.includes('/wp-json/ador') ||
          search.includes('action=ador_stream_upload');
        const hasDocOrImgExtension = /\.(pdf|png|jpe?g|gif|webp|bmp)$/i.test(pathname);
        if (!isUploadEndpoint && !hasDocOrImgExtension) {
          return '';
        }
      } catch {
        return '';
      }
    }
    return norm;
  }, [url, asyncVaultUrl]);

  // Fetch & verify binary bytes so text/html (Admin Dashboard SPA fallback) can NEVER load inside the viewer
  useEffect(() => {
    let active = true;
    let createdObjectUrl: string | null = null;

    setResolvedByteSize(fileSize || 0);
    setVerifiedBlobUrl(null);
    setVerifiedPdfBytes(null);
    setDetectedMimeType('');
    setBinaryUnavailable(false);
    setImageLoadError(false);
    setPdfPageCount(0);
    setPdfRenderError(false);

    if (!normalizedUrl) {
      setIsLoadingBinary(false);
      setBinaryUnavailable(true);
      return;
    }

    setIsLoadingBinary(true);

    const processBytes = (bytes: Uint8Array, declaredMime: string) => {
      if (!active) return;
      const magic = inspectMagicBytes(bytes);
      if (magic.isHtmlOrJsonError) {
        setBinaryUnavailable(true);
        setIsLoadingBinary(false);
        return;
      }
      let finalMime = magic.detectedMime || declaredMime || mimeType || 'application/pdf';
      if (finalMime.includes('text/html') || finalMime.includes('application/xhtml') || finalMime.includes('application/json')) {
        setBinaryUnavailable(true);
        setIsLoadingBinary(false);
        return;
      }
      if (!magic.detectedMime) {
        const lowerPath = normalizedUrl.split('?')[0].toLowerCase();
        if (lowerPath.endsWith('.pdf')) finalMime = 'application/pdf';
        else if (lowerPath.endsWith('.png')) finalMime = 'image/png';
        else if (lowerPath.endsWith('.jpg') || lowerPath.endsWith('.jpeg')) finalMime = 'image/jpeg';
        else if (lowerPath.endsWith('.webp')) finalMime = 'image/webp';
        else if (lowerPath.endsWith('.gif')) finalMime = 'image/gif';
      }

      if (bytes.byteLength > 0) {
        setResolvedByteSize(bytes.byteLength);
      }

      const blob = new Blob([bytes.buffer], { type: finalMime });
      createdObjectUrl = URL.createObjectURL(blob);
      setDetectedMimeType(finalMime);
      setVerifiedBlobUrl(createdObjectUrl);
      if (finalMime === 'application/pdf') {
        setVerifiedPdfBytes(bytes);
      }
      setBinaryUnavailable(false);
      setIsLoadingBinary(false);
    };

    if (normalizedUrl.startsWith('data:')) {
      const commaIdx = normalizedUrl.indexOf(',');
      if (commaIdx === -1) {
        setBinaryUnavailable(true);
        setIsLoadingBinary(false);
        return;
      }
      try {
        const header = normalizedUrl.slice(0, commaIdx);
        const b64 = normalizedUrl.slice(commaIdx + 1).replace(/\s+/g, '');
        const mimeMatch = header.match(/^data:([^;]+)/i);
        const declaredMime = mimeMatch ? mimeMatch[1].toLowerCase() : 'application/pdf';
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) {
          bytes[i] = bin.charCodeAt(i);
        }
        processBytes(bytes, declaredMime);
      } catch {
        setBinaryUnavailable(true);
        setIsLoadingBinary(false);
      }
      return () => {
        active = false;
        if (createdObjectUrl) {
          URL.revokeObjectURL(createdObjectUrl);
        }
      };
    }

    // Fetch hosted URL or blob: URL to verify binary magic bytes
    (async () => {
      try {
        const candidates: string[] = [normalizedUrl];
        try {
          const parsed = new URL(
            normalizedUrl,
            typeof window !== 'undefined' ? window.location.origin : 'https://adortutorial.com'
          );
          const baseName = parsed.pathname.split('/').pop() || '';
          if (baseName && /\.(pdf|png|jpe?g|gif|webp)$/i.test(baseName) && typeof window !== 'undefined') {
            const origin = window.location.origin;
            const alt1 = `${origin}/api/uploads/${baseName}`;
            const alt2 = `${origin}/wp-json/adortutorial/v1/uploads/${baseName}`;
            const alt3 = `${origin}/wp-admin/admin-ajax.php?action=ador_stream_upload&file=${encodeURIComponent(baseName)}`;
            for (const alt of [alt1, alt2, alt3]) {
              if (!candidates.includes(alt)) {
                candidates.push(alt);
              }
            }
          }
        } catch {
          // Ignore fallback URL generation errors
        }

        for (const candidateUrl of candidates) {
          if (!active) return;
          try {
            const res = await fetch(candidateUrl, {
              method: 'GET',
              credentials: 'same-origin',
              cache: 'no-store',
            });
            if (!res.ok) {
              continue;
            }
            const ct = (res.headers.get('content-type') || '').toLowerCase();
            if (ct.includes('text/html') || ct.includes('application/xhtml') || ct.includes('application/json')) {
              continue;
            }
            const ab = await res.arrayBuffer();
            const bytes = new Uint8Array(ab);
            const magic = inspectMagicBytes(bytes);
            if (magic.isHtmlOrJsonError) {
              continue;
            }
            processBytes(bytes, ct.split(';')[0].trim());
            return;
          } catch {
            // Try next candidate
          }
        }

        if (active) {
          setBinaryUnavailable(true);
          setIsLoadingBinary(false);
        }
      } catch {
        if (active) {
          setBinaryUnavailable(true);
          setIsLoadingBinary(false);
        }
      }
    })();

    return () => {
      active = false;
      if (createdObjectUrl) {
        URL.revokeObjectURL(createdObjectUrl);
      }
    };
  }, [normalizedUrl, fileSize, mimeType]);

  const isImage = useMemo(() => {
    if (detectedMimeType) {
      return detectedMimeType.startsWith('image/');
    }
    if (!normalizedUrl) return false;
    const lower = normalizedUrl.toLowerCase();
    const pathPart = lower.split('?')[0];
    if (lower.startsWith('data:image/') || /\.(png|jpe?g|gif|webp|bmp)$/i.test(pathPart)) {
      return true;
    }
    if (lower.startsWith('data:application/pdf') || pathPart.endsWith('.pdf')) {
      return false;
    }
    if (mimeType && mimeType.toLowerCase().startsWith('image/')) {
      return true;
    }
    return false;
  }, [normalizedUrl, mimeType, detectedMimeType]);

  // Render PDF pages onto HTML5 <canvas> elements via PDF.js for 100% Mobile (Android/iOS) & Desktop compatibility
  useEffect(() => {
    let cancelled = false;
    if (isImage || binaryUnavailable || !verifiedPdfBytes || useNativeIframePdf) {
      return;
    }

    (async () => {
      try {
        const pdfjsLib = await ensurePdfJsLoaded();
        if (cancelled) return;

        // Pass a fresh copy of Uint8Array so PDF.js worker transfer doesn't detach our buffer
        const dataCopy = new Uint8Array(verifiedPdfBytes);
        const loadingTask = pdfjsLib.getDocument({ data: dataCopy });
        const pdfDoc = await loadingTask.promise;
        if (cancelled) return;

        pdfDocRef.current = pdfDoc;
        setPdfPageCount(pdfDoc.numPages || 1);
        setPdfRenderError(false);

        const container = pdfCanvasContainerRef.current;
        if (!container) return;
        container.innerHTML = '';

        const containerWidth = Math.max(280, Math.min(container.clientWidth - 16, 960));
        const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1.5;

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
          if (cancelled) return;
          const page = await pdfDoc.getPage(pageNum);
          if (cancelled) return;

          const unscaledViewport = page.getViewport({ scale: 1, rotation });
          const fitScale = containerWidth / Math.max(1, unscaledViewport.width);
          const effectiveScale =
            zoomMode === 'fit' ? fitScale : fitScale * (Math.max(50, Math.min(250, zoom)) / 100);
          const viewport = page.getViewport({ scale: effectiveScale * dpr, rotation });

          const pageWrapper = document.createElement('div');
          pageWrapper.className =
            'w-full flex flex-col items-center mb-3 last:mb-0';

          const pageBadge = document.createElement('div');
          pageBadge.className =
            'text-[10px] font-black uppercase tracking-wider text-white/90 mb-1';
          pageBadge.textContent = `Page ${pageNum} of ${pdfDoc.numPages}`;

          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
          canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;
          canvas.style.maxWidth = zoomMode === 'fit' ? '100%' : 'none';
          canvas.className = 'bg-white rounded-lg shadow-2xl border-2 border-white';

          pageWrapper.appendChild(pageBadge);
          pageWrapper.appendChild(canvas);
          container.appendChild(pageWrapper);

          const ctx = canvas.getContext('2d');
          if (ctx) {
            await page.render({ canvasContext: ctx, viewport }).promise;
          }
        }
      } catch {
        if (!cancelled) {
          setPdfRenderError(true);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [verifiedPdfBytes, isImage, binaryUnavailable, zoomMode, zoom, rotation, useNativeIframePdf]);

  const handleZoomIn = () => {
    setZoomMode('custom');
    setZoom((z) => Math.min(200, z + 25));
  };
  const handleZoomOut = () => {
    setZoomMode('custom');
    setZoom((z) => Math.max(50, z - 25));
  };
  const handleSelectFitWidth = () => {
    setZoomMode('fit');
    setZoom(100);
    setRotation(0);
  };
  const handleSelectZoomPreset = (presetPercent: number) => {
    setZoomMode('custom');
    setZoom(presetPercent);
  };
  const handleRotate = () => setRotation((r) => (r + 90) % 360);

  const handleToggleFullscreen = () => {
    if (typeof document !== 'undefined' && viewerRootRef.current) {
      if (!document.fullscreenElement && viewerRootRef.current.requestFullscreen) {
        viewerRootRef.current.requestFullscreen().catch(() => {
          setIsFullscreen((v) => !v);
        });
        setIsFullscreen(true);
      } else if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      } else {
        setIsFullscreen((v) => !v);
      }
    } else {
      setIsFullscreen((v) => !v);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (!bytes || bytes <= 0) return 'Hosted Server File';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Use the verified local Blob URL so any iframe/img/new-tab/download is 100% guaranteed to be the verified binary
  const activeViewerSrc = !binaryUnavailable && verifiedBlobUrl ? verifiedBlobUrl : '';

  const displayFileName =
    fileName ||
    (normalizedUrl && !normalizedUrl.startsWith('data:')
      ? normalizedUrl.split('?')[0].split('/').pop() || 'Uploaded_Document.pdf'
      : `${(title || 'Uploaded_Document').replace(/[^a-zA-Z0-9_-]/g, '_')}.${isImage ? 'jpg' : 'pdf'}`);

  return (
    <div
      ref={viewerRootRef}
      className="ador-doc-viewer-root w-full flex-1 min-h-0 flex flex-col bg-[#004AAD] text-white select-none rounded-xl"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#004AAD] border-b border-white shrink-0 text-white">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#004AAD] text-white border border-white text-[10px] font-black uppercase tracking-wider shrink-0">
            <ShieldCheck className="w-3 h-3 text-white" />
            {isImage ? 'Image File' : pdfPageCount > 0 ? `PDF (${pdfPageCount}p)` : 'PDF Document'}
          </span>
          <span className="text-xs font-bold text-white truncate max-w-[180px] sm:max-w-[320px]">
            {displayFileName}
          </span>
          <span className="text-[11px] font-bold text-white/90 shrink-0 hidden sm:inline">
            • {formatFileSize(resolvedByteSize)}
          </span>
        </div>

        <div className="flex items-center gap-1 flex-wrap">
          {activeViewerSrc && (
            <>
              <button
                type="button"
                onClick={handleSelectFitWidth}
                className={`px-2 py-0.5 rounded border text-[10px] sm:text-[11px] font-black transition cursor-pointer flex items-center gap-1 ${
                  zoomMode === 'fit'
                    ? 'bg-white text-[#004AAD] border-[#004AAD]'
                    : 'bg-[#004AAD] text-white border-white'
                }`}
                title="Fit to Width"
              >
                <Maximize className="w-3 h-3 shrink-0" />
                <span>Fit</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectZoomPreset(100)}
                className={`px-2 py-0.5 rounded border text-[10px] sm:text-[11px] font-black transition cursor-pointer ${
                  zoomMode === 'custom' && zoom === 100
                    ? 'bg-white text-[#004AAD] border-[#004AAD]'
                    : 'bg-[#004AAD] text-white border-white'
                }`}
              >
                100%
              </button>
              <button
                type="button"
                onClick={() => handleSelectZoomPreset(150)}
                className={`px-2 py-0.5 rounded border text-[10px] sm:text-[11px] font-black transition cursor-pointer ${
                  zoomMode === 'custom' && zoom === 150
                    ? 'bg-white text-[#004AAD] border-[#004AAD]'
                    : 'bg-[#004AAD] text-white border-white'
                }`}
              >
                150%
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                className="p-1 rounded bg-[#004AAD] text-white border border-white transition cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5 text-white" />
              </button>
              <button
                type="button"
                onClick={handleZoomIn}
                className="p-1 rounded bg-[#004AAD] text-white border border-white transition cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5 text-white" />
              </button>
              <button
                type="button"
                onClick={handleRotate}
                className="p-1 rounded bg-[#004AAD] text-white border border-white transition cursor-pointer"
                title="Rotate 90°"
              >
                <RotateCw className="w-3.5 h-3.5 text-white" />
              </button>

              {!isImage && (
                <button
                  type="button"
                  onClick={() => setUseNativeIframePdf((v) => !v)}
                  className="hidden md:inline-flex px-2 py-0.5 rounded bg-[#004AAD] hover:bg-white text-white hover:text-[#004AAD] border border-white text-[10px] font-black transition cursor-pointer"
                  title="Toggle between Mobile/Desktop Canvas View and Native Browser PDF Frame"
                >
                  {useNativeIframePdf ? 'Canvas View' : 'Native Frame'}
                </button>
              )}

              <a
                href={activeViewerSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded bg-[#004AAD] hover:bg-white text-white hover:text-[#004AAD] border border-white text-[10px] sm:text-[11px] font-black transition flex items-center gap-1 cursor-pointer"
                title="Open Verified Document in New Tab"
              >
                <ExternalLink className="w-3 h-3 shrink-0" />
                <span>Open in New Tab</span>
              </a>
              <a
                href={activeViewerSrc}
                download={displayFileName}
                onClick={(e) => {
                  if (onDownload) {
                    e.preventDefault();
                    onDownload();
                  }
                }}
                className="px-2.5 py-1 rounded bg-white text-[#004AAD] border border-white text-[10px] sm:text-[11px] font-black transition flex items-center gap-1 cursor-pointer"
                title="Download Actual Uploaded File"
              >
                <Download className="w-3 h-3 text-[#004AAD]" />
                <span>Download</span>
              </a>
            </>
          )}

          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="px-2 py-1 rounded bg-[#004AAD] text-white border border-white text-[10px] sm:text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
            title="Fullscreen"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3 h-3 text-white" />
            ) : (
              <Maximize2 className="w-3 h-3 text-white" />
            )}
            <span className="hidden md:inline">Fullscreen</span>
          </button>
        </div>
      </div>

      {/* Main Inline Viewer Area */}
      <div className="pdf-viewer-viewport flex-1 w-full min-h-[340px] sm:min-h-[460px] max-h-[72vh] p-2 sm:p-3 flex flex-col items-center justify-start bg-[#004AAD] text-white overflow-auto">
        {isLoadingBinary ? (
          <div className="w-full flex-1 min-h-[300px] flex flex-col items-center justify-center gap-2 text-white">
            <Loader2 className="w-7 h-7 text-white animate-spin" />
            <p className="text-xs font-black uppercase tracking-wider">
              Loading & Verifying Uploaded Document Binary...
            </p>
          </div>
        ) : !activeViewerSrc || binaryUnavailable ? (
          <div className="w-full max-w-lg my-auto rounded-2xl border-2 border-white bg-[#004AAD] p-6 text-center space-y-2.5 text-white">
            <AlertCircle className="w-8 h-8 text-white mx-auto" />
            <p className="text-sm font-black text-white">
              Document binary unavailable — use Replace File to upload a valid PDF/Image
            </p>
            <p className="text-xs text-white/90">
              {docType || title || 'This document slot'} does not have a valid hosted file binary on the server yet. Click Replace File below to upload a valid PDF or image.
            </p>
          </div>
        ) : isImage ? (
          <div className="w-full min-h-[280px] my-auto flex flex-col items-center justify-center gap-2">
            {!imageLoadError ? (
              <img
                src={activeViewerSrc}
                alt={displayFileName}
                draggable={false}
                onError={() => setImageLoadError(true)}
                style={{
                  width: zoomMode === 'fit' ? undefined : `${zoom}%`,
                  maxWidth: zoomMode === 'fit' ? '100%' : 'none',
                  transform: rotation ? `rotate(${rotation}deg)` : undefined,
                }}
                className={`${
                  zoomMode === 'fit' ? 'max-h-[62vh] w-auto max-w-full' : 'h-auto'
                } object-contain rounded-lg shadow-xl bg-white p-1.5 border border-white transition-transform duration-150`}
              />
            ) : (
              <div className="w-full max-w-md rounded-xl border border-white bg-white p-5 text-center text-[#004AAD] space-y-2">
                <FileText className="w-7 h-7 text-[#004AAD] mx-auto" />
                <p className="text-xs font-black">
                  Image preview could not be rendered inline — open or download directly below:
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <a
                    href={activeViewerSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#004AAD] text-white text-xs font-bold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open in New Tab</span>
                  </a>
                  <a
                    href={activeViewerSrc}
                    download={displayFileName}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-[#004AAD] border border-[#004AAD] text-xs font-bold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download ({displayFileName})</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        ) : !useNativeIframePdf && !pdfRenderError ? (
          <div
            ref={pdfCanvasContainerRef}
            className="w-full flex-1 flex flex-col items-center justify-start py-1 overflow-x-auto"
          />
        ) : (
          <div className="w-full flex-1 flex flex-col items-center justify-center min-h-[380px] sm:min-h-[500px]">
            <iframe
              key={activeViewerSrc}
              src={activeViewerSrc}
              title={title || displayFileName}
              className="w-full h-[64vh] min-h-[380px] sm:min-h-[500px] rounded-xl border-2 border-white bg-white shadow-2xl"
            />
          </div>
        )}
      </div>
    </div>
  );
};
