import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
} from '../data/portfolioData';

interface ContactFooterProps {
  onOpenResume: () => void;
}

export function ContactFooter({ onOpenResume }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = CONTACT_EMAIL;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section id="contact" className="py-16 lg:py-section">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-12 px-4 sm:px-6 lg:px-gutter-lg">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-8">
              <span className="font-label text-label-sm uppercase text-dark-primary">
                09 — The Closing Experience
              </span>
              <h2 className="font-display text-display-xl text-balance text-dark-on-surface-bright">
                INTERESTING PROBLEMS. INTERESTING PEOPLE. LET&apos;S TALK.
              </h2>
              <p className="max-w-prose font-body text-body-lg text-dark-on-surface-variant">
                If you&apos;re exploring something at the intersection of technology
                and business, I&apos;d love to connect.
              </p>
            </div>
            <div className="flex justify-start lg:col-span-4 lg:justify-end">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex min-h-[52px] cursor-pointer items-center gap-3 rounded-sm bg-dark-primary px-6 py-4 font-label text-label-lg uppercase tracking-wider text-dark-on-primary transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
              >
                <span>{copied ? 'Copied to Clipboard' : 'Copy Email Address'}</span>
                {copied ? (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-dark-outline-variant pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-5 transition-colors hover:border-dark-primary"
            >
              <span className="font-label text-label-lg uppercase text-dark-on-surface-bright">
                GitHub
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-dark-on-surface-variant"
                aria-hidden="true"
              />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-5 transition-colors hover:border-dark-primary"
            >
              <span className="font-label text-label-lg uppercase text-dark-on-surface-bright">
                LinkedIn
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-dark-on-surface-variant"
                aria-hidden="true"
              />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center justify-between rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-5 transition-colors hover:border-dark-primary"
            >
              <span className="font-label text-label-lg uppercase text-dark-on-surface-bright">
                Direct Email
              </span>
              <Mail
                className="h-4 w-4 text-dark-on-surface-variant"
                aria-hidden="true"
              />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="flex cursor-pointer items-center justify-between rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-5 text-left transition-colors hover:border-dark-primary"
            >
              <span className="font-label text-label-lg uppercase text-dark-on-surface-bright">
                Resume Summary
              </span>
              <FileText
                className="h-4 w-4 text-dark-on-surface-variant"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-dark-outline-variant bg-dark-surface-container-low py-10">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-gutter-lg">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-dark-outline bg-dark-surface font-headline text-headline-md text-dark-primary transition-transform hover:rotate-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              YK
            </button>
            <div className="flex flex-col">
              <span className="font-label text-label-lg uppercase text-dark-on-surface-bright">
                Yashwant Kumar
              </span>
              <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                Engineer × Strategist × Builder.
              </span>
            </div>
          </div>
          <p className="font-body text-body-md italic text-dark-on-surface-variant">
            &ldquo;Made with curiosity, a little caffeine and probably too many
            iterations.&rdquo;
          </p>
        </div>
      </footer>
    </>
  );
}
