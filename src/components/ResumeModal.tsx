import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { CONTACT_EMAIL, RESUME_BRIEF_TEXT } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadBrief = () => {
    const blob = new Blob([RESUME_BRIEF_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Yashwant_Kumar_Executive_Brief.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-surface/90 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex w-full max-w-2xl flex-col gap-6 rounded-md border border-dark-outline bg-dark-surface-container-low p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <div className="flex flex-col gap-1">
            <h3
              id="resume-modal-title"
              className="font-headline text-headline-lg text-dark-on-surface-bright"
            >
              YASHWANT KUMAR — EXECUTIVE BRIEF
            </h3>
            <p className="font-label text-label-sm uppercase text-dark-primary">
              MBA Candidate, IIM Rohtak · B.Tech CSE · Incoming EY Intern
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume summary"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface transition-colors hover:border-dark-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 font-body text-body-md text-dark-on-surface sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-dark-secondary">
              Experience
            </span>
            <p>
              <strong className="text-dark-on-surface-bright">
                Dignity of Noble
              </strong>{' '}
              — Flutter Developer Intern (Apr–Sep 2025)
            </p>
            <p>
              <strong className="text-dark-on-surface-bright">
                CodeClouds IT Solutions
              </strong>{' '}
              — App Dev Intern (Aug 2024–Feb 2025)
            </p>
            <p>
              <strong className="text-dark-on-surface-bright">
                Placement Committee, IIM Rohtak
              </strong>{' '}
              — Coordinator (2026–27)
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-dark-tertiary">
              Credentials
            </span>
            <p>CAT 2025: 98.69%ile (LRDI: 99.66%ile)</p>
            <p>B.Tech CSE (GCECT, 2021–25): 90.80%</p>
            <p>2× NDA Written Qualifier · IIT BHU Debate 2nd</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-dark-outline-variant pt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-label text-label-sm text-dark-on-surface-variant">
            {CONTACT_EMAIL}
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-dark-outline bg-dark-surface px-4 py-2 font-label text-label-sm uppercase text-dark-on-surface-bright transition-colors hover:border-dark-on-surface whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadBrief}
              className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-dark-primary px-4 py-2 font-label text-label-sm uppercase text-dark-on-primary transition-opacity hover:opacity-90 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Brief</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
