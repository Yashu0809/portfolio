import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, FileText, X } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';

interface CertificateLightboxProps {
  certificateId: string | null;
  onClose: () => void;
  onChangeCertificate: (certificateId: string) => void;
}

export function CertificateLightbox({
  certificateId,
  onClose,
  onChangeCertificate,
}: CertificateLightboxProps) {
  const [imageError, setImageError] = useState(false);

  const currentIndex = CERTIFICATES.findIndex((c) => c.id === certificateId);
  const certificate = currentIndex >= 0 ? CERTIFICATES[currentIndex] : null;

  useEffect(() => {
    setImageError(false);
  }, [certificateId]);

  useEffect(() => {
    if (!certificate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const nextIdx = (currentIndex + 1) % CERTIFICATES.length;
        onChangeCertificate(CERTIFICATES[nextIdx].id);
      } else if (event.key === 'ArrowLeft') {
        const prevIdx = (currentIndex - 1 + CERTIFICATES.length) % CERTIFICATES.length;
        onChangeCertificate(CERTIFICATES[prevIdx].id);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, currentIndex, onClose, onChangeCertificate]);

  if (!certificate) return null;

  const goPrev = () => {
    const prevIdx = (currentIndex - 1 + CERTIFICATES.length) % CERTIFICATES.length;
    onChangeCertificate(CERTIFICATES[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (currentIndex + 1) % CERTIFICATES.length;
    onChangeCertificate(CERTIFICATES[nextIdx].id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-4xl max-h-[92vh] flex-col border border-white/[0.12] bg-[#0F141D] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-4 py-3.5 sm:px-6">
          <div className="min-w-0">
            <h3
              id="certificate-lightbox-title"
              className="text-sm sm:text-base font-medium text-[#F3F5F8] truncate"
            >
              {certificate.name}
            </h3>
            <p className="font-mono text-xs text-[#687488] tabular-nums mt-0.5">
              {certificate.issuer} · {certificate.date} · {currentIndex + 1} / {CERTIFICATES.length}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={certificate.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono border border-white/[0.1] text-[#A0A9B8] hover:border-[#34D399]/50 hover:text-[#34D399] transition-colors whitespace-nowrap"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Original PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.1] text-[#A0A9B8] hover:border-[#34D399]/50 hover:text-[#F3F5F8] transition-colors cursor-pointer"
              aria-label="Close certificate viewer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Certificate image viewport */}
        <div className="relative flex-1 overflow-auto bg-[#080A0F] p-4 sm:p-6 flex items-center justify-center">
          {!imageError ? (
            <img
              src={certificate.imageUrl}
              alt={certificate.name}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="max-h-[70vh] w-auto max-w-full object-contain border border-white/[0.08] bg-white shadow-2xl"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-10 border border-white/[0.08] bg-[#0F141D] max-w-md">
              <FileText className="h-8 w-8 text-[#34D399] mb-3" aria-hidden="true" />
              <p className="text-sm text-[#F3F5F8] font-medium">{certificate.name}</p>
              <p className="mt-2 text-xs text-[#A0A9B8]">
                Preview image unavailable. Open the original PDF certificate directly below.
              </p>
              <a
                href={certificate.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-sm bg-[#34D399] px-4 py-2 text-xs font-medium text-[#07110E]"
              >
                <span>Open PDF</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* Bottom navigation bar */}
        <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={goPrev}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-[#A0A9B8] hover:text-[#34D399] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <a
            href={certificate.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex sm:hidden items-center gap-1 text-xs font-mono text-[#34D399]"
          >
            <span>Open PDF</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-[#A0A9B8] hover:text-[#34D399] transition-colors cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
