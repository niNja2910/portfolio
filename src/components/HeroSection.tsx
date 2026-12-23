import { ArrowDownRight, FileText } from 'lucide-react';
import { HeroSculpture3D } from './HeroSculpture3D';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="arch-grid relative flex min-h-screen items-center overflow-hidden border-b border-dark-outline-variant pt-24 pb-16 lg:pt-20"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-gutter-lg">
        {/* Left Asymmetric Editorial Column */}
        <div className="relative z-20 flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-label text-label-sm uppercase text-dark-primary">
              00 — The Evolution of a Builder
            </span>
            <span className="text-dark-outline" aria-hidden="true">
              /
            </span>
            <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
              IIM Rohtak · PGP 2026–28
            </span>
          </div>

          <h1 className="font-display text-display-xl text-balance text-dark-on-surface-bright">
            BUILT BY CODE. SHAPED BY CURIOSITY. DRIVEN BY POSSIBILITY.
          </h1>

          <div className="flex flex-col gap-2 border-l border-dark-primary pl-5">
            <p className="font-title text-title-lg tracking-wide text-dark-on-surface-bright">
              YASHWANT KUMAR
            </p>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Computer Science Graduate · MBA Candidate · IIM Rohtak
              <br />
              Incoming Technology Consulting Intern · EY
            </p>
          </div>

          <p className="max-w-prose font-body text-body-lg text-pretty text-dark-on-surface">
            Exploring the intersection of technology, business and human problem-solving.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#about"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-dark-primary px-6 py-3 font-label text-label-lg uppercase tracking-wider text-dark-on-primary transition-transform duration-150 ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary whitespace-nowrap"
            >
              <span>Explore the Journey</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-dark-outline bg-dark-surface-container-low px-6 py-3 font-label text-label-lg uppercase tracking-wider text-dark-on-surface transition-colors duration-150 ease-state-change hover:border-dark-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-on-surface whitespace-nowrap"
            >
              <span>Download Resume</span>
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 lg:pt-6">
            <span className="font-label text-label-sm text-dark-secondary">SYSTEMS.</span>
            <span className="font-label text-label-sm text-dark-tertiary">STRATEGY.</span>
            <span className="font-label text-label-sm text-dark-on-surface-variant">
              ENGINEERING.
            </span>
            <span className="font-label text-label-sm text-dark-on-surface-variant">
              EXECUTION.
            </span>
            <span className="font-label text-label-sm text-dark-tertiary">PEOPLE.</span>
            <span className="font-label text-label-sm text-dark-primary">
              TRANSFORMATION.
            </span>
          </div>
        </div>

        {/* Right 3D Signature Object Column */}
        <div className="relative flex h-[380px] items-center justify-center sm:h-[460px] lg:col-span-5 lg:-ml-12 lg:h-[580px]">
          <HeroSculpture3D />
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-dark-on-surface-variant transition-colors hover:text-dark-primary sm:flex"
      >
        <span className="font-label text-label-sm uppercase">Scroll to evolve</span>
        <span className="h-6 w-px bg-dark-outline" />
      </a>
    </section>
  );
}
