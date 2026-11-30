import { useEffect, useRef } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { profileData } from '../../data/profile';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] bg-[var(--bg-primary)] px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 id="resume-modal-title" className="text-base font-bold text-[var(--text-primary)]">
                Debashis Modak — Curriculum Vitae
              </h2>
              <p className="font-mono text-xs text-[var(--text-secondary)]">
                {profileData.resumeFilename}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profileData.resumeUrl}
              download={profileData.resumeFilename}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-[var(--accent-strong)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Open Tab
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-full border border-[var(--border-color)] p-2 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-[var(--bg-secondary)] p-2 sm:p-4">
          <iframe
            src={profileData.resumeUrl}
            title="Debashis Modak Resume PDF Preview"
            className="h-full w-full rounded-2xl border border-[var(--border-color)] bg-white"
          />
          <noscript>
            <p className="p-4 text-sm text-[var(--text-primary)]">
              PDF preview requires JavaScript. Download the resume directly using the button above.
            </p>
          </noscript>
        </div>
      </div>
    </div>
  );
}
