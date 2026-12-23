import { ACHIEVEMENT_BADGES, EDUCATION_ITEMS } from '../data/portfolioData';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="border-b border-dark-outline-variant bg-dark-surface-container-low py-16 lg:py-section"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-gutter-lg">
        {/* Education Timeline */}
        <div className="flex flex-col gap-8 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-dark-tertiary">
              06 — The Educational Journey
            </span>
            <h2 className="font-display text-headline-lg text-dark-on-surface-bright">
              ACADEMIC FOUNDATION.
            </h2>
          </div>

          <div className="relative flex flex-col gap-8 border-l border-dark-outline pl-6">
            {EDUCATION_ITEMS.map((item) => (
              <div key={item.institution} className="relative">
                <span
                  className={`absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full ${item.dotClass}`}
                  aria-hidden="true"
                />
                <span
                  className={`font-label text-label-sm uppercase ${item.periodClass}`}
                >
                  {item.period}
                </span>
                <h3 className="mt-1 font-title text-title-lg text-dark-on-surface-bright">
                  {item.institution}
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {item.program}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Proof Points / Achievements */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-dark-tertiary">
              07 — Proof Points
            </span>
            <h2 className="font-display text-display-lg text-balance text-dark-on-surface-bright">
              NUMBERS THAT TELL PART OF THE STORY.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1 rounded-sm border border-dark-outline-variant bg-dark-surface p-6">
              <span className="font-display text-display-lg tabular-nums text-dark-primary">
                98.69
              </span>
              <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                CAT 2025 Percentile
              </span>
            </div>
            <div className="flex flex-col gap-1 rounded-sm border border-dark-outline-variant bg-dark-surface p-6">
              <span className="font-display text-display-lg tabular-nums text-dark-tertiary">
                99.66
              </span>
              <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                LRDI Percentile
              </span>
            </div>
            <div className="flex flex-col gap-1 rounded-sm border border-dark-outline-variant bg-dark-surface p-6">
              <span className="font-display text-headline-lg tabular-nums text-dark-secondary">
                90.80%
              </span>
              <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                B.Tech CSE
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ACHIEVEMENT_BADGES.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center justify-between gap-3 rounded-sm border border-dark-outline-variant bg-dark-surface p-4"
              >
                <span
                  className={`shrink-0 font-title text-title-lg whitespace-nowrap ${badge.statClass}`}
                >
                  {badge.stat}
                </span>
                <span className="text-right font-label text-label-sm uppercase text-dark-on-surface-variant">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
