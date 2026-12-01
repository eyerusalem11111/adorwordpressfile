import React, { useState, useEffect, useRef, Suspense } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  CheckCircle2,
  Clock,
  XCircle,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  Download,
  Printer,
  ZoomIn,
  ZoomOut,
  RotateCw,
  ShieldCheck,
  Maximize,
} from 'lucide-react';
import { SupportedLanguage } from '../types';
import { getLocalizedPersonName } from '../data/dashboardLocalization';
const SafeDocumentViewer = React.lazy(() => import('./SafeDocumentViewer').then(m => ({ default: m.SafeDocumentViewer })));
import {
  getCachedVaultRecord,
  resolveVaultDataUrlAsync,
  downloadDocumentOrImageFile,
} from '../utils/documentVaultDb';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  receiptUrl: string;
  details?: {
    payerOrStudent?: string;
    studentName?: string;
    amount?: string | number;
    method?: string;
    reference?: string;
    date?: string;
    monthOrPurpose?: string;
    status?: string;
    notes?: string;
  };
  language?: SupportedLanguage | string;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  isOpen,
  onClose,
  title,
  receiptUrl,
  details,
  language = 'en',
}) => {
  const [copied, setCopied] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomMode, setZoomMode] = useState<'fit' | 'custom'>('fit');
  const [zoom, setZoom] = useState<number>(100);
  const [rotation, setRotation] = useState<number>(0);
  const [imgFallbackActive, setImgFallbackActive] = useState(false);
  const [resolvedVaultUrl, setResolvedVaultUrl] = useState<string | null>(null);
  const modalCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setZoomMode('fit');
    setZoom(100);
    setRotation(0);
    setImgFallbackActive(false);
    setResolvedVaultUrl(null);
    const raw = typeof receiptUrl === 'string' ? receiptUrl.trim() : '';
    if (raw.startsWith('vault://')) {
      resolveVaultDataUrlAsync(raw).then((rec) => {
        if (rec?.dataUrl) {
          setResolvedVaultUrl(rec.dataUrl);
        }
      });
    }
  }, [receiptUrl, title, isOpen]);

  if (!isOpen) return null;

  let candidateUrl = resolvedVaultUrl || (typeof receiptUrl === 'string' ? receiptUrl.trim() : '');
  if (candidateUrl.startsWith('vault://')) {
    const refPath = candidateUrl.slice('vault://'.length);
    const slashIdx = refPath.indexOf('/');
    if (slashIdx > 0) {
      const cached = getCachedVaultRecord(refPath.slice(0, slashIdx), refPath.slice(slashIdx + 1));
      if (cached?.dataUrl) {
        candidateUrl = cached.dataUrl.trim();
      }
    }
  }

  const effectiveUrl = candidateUrl;

  const isPdf =
    typeof effectiveUrl === 'string' &&
    (effectiveUrl.startsWith('data:application/pdf') ||
      effectiveUrl.toLowerCase().endsWith('.pdf') ||
      effectiveUrl.includes('application/pdf'));

  const [receiptBlobUrl, setReceiptBlobUrl] = useState<string | null>(null);

  useEffect(() => {
    if (isPdf || !effectiveUrl.startsWith('data:image/') || effectiveUrl.startsWith('data:image/svg+xml')) {
      setReceiptBlobUrl(null);
      return;
    }
    const commaIdx = effectiveUrl.indexOf(',');
    if (commaIdx === -1 || !effectiveUrl.slice(0, commaIdx).includes(';base64')) {
      setReceiptBlobUrl(null);
      return;
    }
    try {
      const mimeMatch = effectiveUrl.slice(0, commaIdx).match(/^data:([^;]+)/i);
      const mime = mimeMatch ? mimeMatch[1] : 'image/png';
      const b64 = effectiveUrl.slice(commaIdx + 1).replace(/\s+/g, '');
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
      }
      const blob = new Blob([bytes.buffer], { type: mime });
      const objUrl = URL.createObjectURL(blob);
      setReceiptBlobUrl(objUrl);
      return () => {
        URL.revokeObjectURL(objUrl);
      };
    } catch {
      setReceiptBlobUrl(null);
    }
  }, [effectiveUrl, isPdf]);

  const isAm = language === 'am';

  const labels = {
    docSubtitle: isAm
      ? 'ይፋዊ የክፍያ ማረጋገጫ እና የደረሰኝ ስክሪንሾት ሰነድ'
      : 'Official Payment Proof & Verification Screenshot Document',
    verified: isAm ? 'ተረጋግጦ ጸድቋል' : 'Approved & Verified',
    rejected: isAm ? 'ውድቅ ተደርጓል' : 'Rejected / Declined',
    pending: isAm ? 'ማረጋገጫ በመጠባበቅ ላይ' : 'Pending Verification',
    verificationStatus: isAm ? 'የማረጋገጫ ሁኔታ' : 'Verification Status',
    payerOrStudent: isAm ? 'ከፋይ / ተማሪ' : 'Payer / Student',
    amount: isAm ? 'መጠን' : 'Amount',
    paymentMethod: isAm ? 'የክፍያ ዘዴ' : 'Payment Method',
    purposeMonth: isAm ? 'ዓላማ / ወር' : 'Purpose / Month',
    refNo: isAm ? 'የግብይት ማጣቀሻ ቁጥር (Ref)' : 'Reference No.',
    copyRef: isAm ? 'ማጣቀሻውን ቅዳ' : 'Copy Reference',
    copied: isAm ? 'ተቀድቷል!' : 'Copied!',
    zoomIn: isAm ? 'ሙሉ ማያ አሳይ' : 'Expand / Full View',
    zoomOut: isAm ? 'መደበኛ እይታ' : 'Exit Full View',
    downloadImage: isAm ? 'ስክሪንሾት አውርድ' : 'Download Screenshot Image',
    doneViewing: isAm ? 'እይታውን ጨርስ' : 'Done Viewing',
  };

  const handleCopyRef = () => {
    if (details?.reference) {
      navigator.clipboard.writeText(details.reference);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleToggleFullscreen = () => {
    if (typeof document !== 'undefined' && modalCardRef.current) {
      if (!document.fullscreenElement && modalCardRef.current.requestFullscreen) {
        modalCardRef.current.requestFullscreen().catch(() => {
          setIsZoomed((v) => !v);
        });
        setIsZoomed(true);
      } else if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsZoomed(false);
      } else {
        setIsZoomed((v) => !v);
      }
    } else {
      setIsZoomed((v) => !v);
    }
  };

  const getStatusBadge = (status?: string) => {
    if (!status) return null;
    const s = status.toLowerCase();
    if (
      s.includes('approved') ||
      s.includes('verified') ||
      s.includes('received') ||
      s.includes('disbursed') ||
      s.includes('submitted')
    ) {
      return (
        <span className="ador-verification-status-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD] shadow-xs">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
          <span>{s.includes('submitted') ? status : labels.verified}</span>
        </span>
      );
    }
    if (s.includes('reject') || s.includes('decline') || s.includes('dispute')) {
      return (
        <span className="ador-verification-status-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD] shadow-xs">
          <XCircle className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
          <span>{labels.rejected}</span>
        </span>
      );
    }
    return (
      <span className="ador-verification-status-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#004AAD] border border-[#004AAD] shadow-xs">
        <Clock className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
        <span>{labels.pending}</span>
      </span>
    );
  };

  const rawAmountStr = details?.amount !== undefined && details?.amount !== null ? String(details.amount) : '';
  const formattedAmount =
    rawAmountStr !== ''
      ? rawAmountStr.toUpperCase().includes('ETB')
        ? rawAmountStr
        : `${rawAmountStr} ETB`
      : '';

  const displayPerson = details?.payerOrStudent || details?.studentName;

  const modalNode = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 bg-[#004AAD]/80 backdrop-blur-sm overflow-hidden overscroll-contain animate-fade-in"
      onClick={onClose}
    >
      <div
        ref={modalCardRef}
        className={`ador-verification-modal app-modal-container relative w-full ${
          isZoomed ? 'max-w-5xl' : 'max-w-2xl'
        } max-h-[92vh] h-fit bg-[#004AAD] text-white rounded-2xl shadow-2xl border-2 border-white overflow-hidden flex flex-col transition-all duration-200 my-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. Modal Header — Clean Non-Overlapping Bar with Top-Right Circular Colorless 'X' Button */}
        <div className="w-full flex items-center justify-between px-3.5 sm:px-5 py-3 border-b border-white bg-[#004AAD] text-white shrink-0 gap-2">
          <div className="min-w-0 flex-1 pr-2">
            <h3 className="text-xs sm:text-base font-black text-white leading-snug truncate">
              {title}
            </h3>
            <p className="text-[10px] sm:text-[11px] text-white font-semibold truncate">
              {labels.docSubtitle}
            </p>
          </div>
          <div className="flex items-center gap-1.5 ml-auto shrink-0">
            <button
              type="button"
              onClick={() => setIsZoomed(!isZoomed)}
              className="monthly-report-exit-btn w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition cursor-pointer shrink-0"
              title={isZoomed ? labels.zoomOut : labels.zoomIn}
              aria-label={isZoomed ? labels.zoomOut : labels.zoomIn}
            >
              {isZoomed ? (
                <Minimize2 className="w-4 h-4 text-white" />
              ) : (
                <Maximize2 className="w-4 h-4 text-white" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="monthly-report-exit-btn w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition shrink-0 cursor-pointer"
              title={labels.doneViewing}
              aria-label="Close modal"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* 2. Modal Body — Zero-Grey Metadata Card + Immediately Visible Responsive Screenshot Viewport */}
        <div className="app-modal-body p-3.5 sm:p-5 !pb-3.5 overflow-y-auto space-y-3 bg-[#004AAD] text-white">
          {/* Verification Metadata Card (Strict Zero-Grey Mandate: #004AAD Card + Crisp White Labels & Values) */}
          {details && (
            <div className="ador-verification-meta-card bg-[#004AAD] rounded-xl p-3.5 sm:p-4 border border-white grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm shadow-md text-white">
              {details.status && (
                <div className="col-span-2 sm:col-span-3 pb-2.5 border-b border-white flex items-center justify-between flex-wrap gap-2">
                  <span className="text-white font-bold text-xs uppercase tracking-wider">
                    {labels.verificationStatus}
                  </span>
                  {getStatusBadge(details.status)}
                </div>
              )}
              {displayPerson && (
                <div className="min-w-0">
                  <span className="text-white font-medium text-xs block">
                    {labels.payerOrStudent}
                  </span>
                  <span className="text-white font-bold text-xs sm:text-sm block truncate">
                    {getLocalizedPersonName(displayPerson, language)}
                  </span>
                </div>
              )}
              {formattedAmount && (
                <div>
                  <span className="text-white font-medium text-xs block">
                    {labels.amount}
                  </span>
                  <span className="text-white font-bold text-xs sm:text-sm block">
                    {formattedAmount}
                  </span>
                </div>
              )}
              {details.method && (
                <div className="min-w-0">
                  <span className="text-white font-medium text-xs block">
                    {labels.paymentMethod}
                  </span>
                  <span className="text-white font-bold text-xs sm:text-sm block truncate">
                    {details.method}
                  </span>
                </div>
              )}
              {details.monthOrPurpose && (
                <div className="min-w-0">
                  <span className="text-white font-medium text-xs block">
                    {labels.purposeMonth}
                  </span>
                  <span className="text-white font-bold text-xs sm:text-sm block truncate">
                    {details.monthOrPurpose}
                  </span>
                </div>
              )}
              {details.reference && (
                <div className="col-span-2 sm:col-span-2">
                  <span className="text-white font-medium text-xs block">
                    {labels.refNo}
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                    <code className="ador-verification-status-pill text-xs bg-white text-[#004AAD] px-2.5 py-0.5 rounded-md border border-[#004AAD] font-mono font-bold">
                      {details.reference}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      className="p-1 bg-[#004AAD] hover:bg-[#004AAD] text-white rounded-md border border-white transition-colors cursor-pointer"
                      title={labels.copyRef}
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-white" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-white" />
                      )}
                    </button>
                    {copied && (
                      <span className="text-[11px] text-white font-bold">{labels.copied}</span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Screenshot / Document Viewer Section */}
          {isPdf ? (
            <div className="w-full min-h-[300px] rounded-xl overflow-hidden border border-white">
              <Suspense fallback={<div className="p-8 text-center text-white"><div className="w-8 h-8 border-2 border-white border-t-white rounded-full animate-spin mx-auto mb-2" />Loading PDF viewer...</div>}>
                <SafeDocumentViewer
                  url={effectiveUrl}
                  title={title}
                  tutorName={displayPerson}
                  docType={details?.monthOrPurpose || 'Official Payment Receipt'}
                  uploadedAt={details?.date}
                />
              </Suspense>
            </div>
          ) : (
            <div className="w-full rounded-xl border border-white bg-[#004AAD] overflow-hidden flex flex-col text-white">
              {/* Zoom & Inspection Control Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#004AAD] border-b border-white shrink-0 text-white">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#004AAD] text-white border border-white text-[10px] sm:text-[11px] font-black uppercase tracking-wider shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-white shrink-0" />
                  <span>IMAGE VIEW</span>
                </span>

                <div className="flex items-center gap-1 flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      setZoomMode('fit');
                      setZoom(100);
                      setRotation(0);
                    }}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-bold transition cursor-pointer flex items-center gap-1 ${
                      zoomMode === 'fit'
                        ? 'ador-verification-status-pill bg-white text-[#004AAD] border-[#004AAD]'
                        : 'bg-[#004AAD] text-white border-white hover:bg-[#004AAD]'
                    }`}
                  >
                    <Maximize className="w-3 h-3 shrink-0" />
                    <span>Fit Width</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setZoomMode('custom');
                      setZoom(100);
                    }}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-bold transition cursor-pointer ${
                      zoomMode === 'custom' && zoom === 100
                        ? 'ador-verification-status-pill bg-white text-[#004AAD] border-[#004AAD]'
                        : 'bg-[#004AAD] text-white border-white hover:bg-[#004AAD]'
                    }`}
                  >
                    100%
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setZoomMode('custom');
                      setZoom(150);
                    }}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-bold transition cursor-pointer ${
                      zoomMode === 'custom' && zoom === 150
                        ? 'ador-verification-status-pill bg-white text-[#004AAD] border-[#004AAD]'
                        : 'bg-[#004AAD] text-white border-white hover:bg-[#004AAD]'
                    }`}
                  >
                    150%
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setZoomMode('custom');
                      setZoom((z) => Math.max(50, z - 25));
                    }}
                    className="p-1.5 rounded-md bg-[#004AAD] text-white border border-white hover:bg-[#004AAD] transition cursor-pointer"
                    title="Zoom Out (-)"
                  >
                    <ZoomOut className="w-3.5 h-3.5 text-white" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setZoomMode('custom');
                      setZoom((z) => Math.min(250, z + 25));
                    }}
                    className="p-1.5 rounded-md bg-[#004AAD] text-white border border-white hover:bg-[#004AAD] transition cursor-pointer"
                    title="Zoom In (+)"
                  >
                    <ZoomIn className="w-3.5 h-3.5 text-white" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setRotation((r) => (r + 90) % 360)}
                    className="p-1.5 rounded-md bg-[#004AAD] text-white border border-white hover:bg-[#004AAD] transition cursor-pointer"
                    title="Rotate 90°"
                  >
                    <RotateCw className="w-3.5 h-3.5 text-white" />
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleFullscreen}
                    className="p-1.5 rounded-md bg-[#004AAD] text-white border border-white hover:bg-[#004AAD] transition cursor-pointer"
                    title="Toggle Fullscreen"
                  >
                    {isZoomed ? (
                      <Minimize2 className="w-3.5 h-3.5 text-white" />
                    ) : (
                      <Maximize2 className="w-3.5 h-3.5 text-white" />
                    )}
                  </button>
                </div>
              </div>

              {/* Enlarged Responsive Image Canvas (min-h-[280px] mobile, max-h-[50vh] desktop, Centered Auto-Scaling) */}
              <div
                style={{ touchAction: 'pan-x pan-y pinch-zoom' }}
                className="w-full min-h-[280px] sm:min-h-[340px] max-h-[50vh] bg-white p-2 sm:p-3 flex items-center justify-center overflow-auto text-[#004AAD]"
              >
                <img
                  src={receiptBlobUrl || effectiveUrl}
                  alt={title || 'Verification Screenshot'}
                  draggable={false}
                  onError={() => {
                    if (!imgFallbackActive) {
                      setImgFallbackActive(true);
                    }
                  }}
                  style={{
                    width: zoomMode === 'fit' ? undefined : `${zoom}%`,
                    maxWidth: zoomMode === 'fit' ? '100%' : 'none',
                    transform: rotation ? `rotate(${rotation}deg)` : undefined,
                  }}
                  className={`rounded-lg shadow-xl bg-white p-1.5 border border-[#004AAD] transition-all duration-200 text-[#004AAD] ${
                    zoomMode === 'fit'
                      ? 'max-h-[45vh] w-auto max-w-full object-contain'
                      : 'h-auto object-contain'
                  }`}
                />
              </div>
            </div>
          )}
        </div>

        {/* 3. Modal Footer — Placed Directly Below Screenshot Container with Zero Dead Vertical Space */}
        <div className="flex items-center justify-between gap-2 px-3.5 sm:px-5 py-3 border-t border-white bg-[#004AAD] shrink-0 text-white">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                downloadDocumentOrImageFile({
                  url: effectiveUrl,
                  fileName: isPdf ? 'ador-payment-receipt.pdf' : 'ador-verification-screenshot.png',
                  title: title || 'Payment Receipt',
                  holderName: details?.payerOrStudent || details?.studentName || 'Ador User',
                  docType: details?.monthOrPurpose || 'Payment Verification',
                  preferPdf: isPdf,
                });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#004AAD] hover:bg-[#004AAD] text-white border border-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-white shrink-0" />
              <span>{isPdf ? 'Download PDF' : labels.downloadImage}</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#004AAD] hover:bg-[#004AAD] text-white border border-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-white shrink-0" />
              <span>{isAm ? 'አትም' : 'Print'}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ador-report-download-btn px-4 py-2 text-xs sm:text-sm font-bold text-[#004AAD] bg-white hover:bg-white border border-[#004AAD] rounded-xl transition-colors shadow-xs cursor-pointer shrink-0"
          >
            {labels.doneViewing}
          </button>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode;
};
