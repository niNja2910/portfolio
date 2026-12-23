import { useState } from 'react';
import { HUMAN_PERSPECTIVES } from '../data/portfolioData';

export function HumanSideSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HUMAN_PERSPECTIVES.length);
  };

  return (
    <section
      id="human"
      className="border-b border-dark-outline-variant bg-dark-surface-container-low py-16 lg:py-section"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-10 px-4 sm:px-6 lg:px-gutter-lg">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-dark-primary">
              08 — Beyond the Job Title
            </span>
            <h2 className="font-display text-display-lg text-balance text-dark-on-surface-bright">
              THERE&apos;S MORE TO THE PERSON THAN THE POSITION.
            </h2>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="shrink-0 cursor-pointer rounded-sm border border-dark-outline bg-dark-surface px-4 py-2 font-label text-label-sm uppercase text-dark-on-surface transition-colors hover:border-dark-primary hover:text-dark-primary whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
          >
            Next Perspective →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HUMAN_PERSPECTIVES.map((quote, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-sm border bg-dark-surface p-6 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary ${
                  isActive
                    ? 'border-dark-primary'
                    : 'border-dark-outline-variant hover:border-dark-outline'
                }`}
              >
                <p
                  className={`font-headline text-headline-md transition-colors ${
                    isActive
                      ? 'text-dark-on-surface-bright'
                      : 'text-dark-on-surface-variant'
                  }`}
                >
                  {quote}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
