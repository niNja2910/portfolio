export function NextChapterSection() {
  return (
    <section
      id="next-chapter"
      className="relative overflow-hidden border-b border-dark-outline-variant py-16 lg:py-section"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-gutter-lg">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <span className="font-label text-label-sm uppercase text-dark-tertiary">
            Incoming Technology Consulting Intern · EY
          </span>
          <h2 className="font-display text-display-xl text-balance text-dark-on-surface-bright">
            THE NEXT CHAPTER: TURNING COMPLEXITY INTO CLARITY.
          </h2>
          <p className="max-w-prose font-body text-body-lg text-pretty text-dark-on-surface">
            Preparing to explore how technology, business and people come together
            to create meaningful transformation.
          </p>
        </div>

        {/* Convergence Visual */}
        <div className="flex flex-col items-center gap-4 rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-8 lg:col-span-5">
          <svg
            viewBox="0 0 320 260"
            className="w-full max-w-[300px]"
            aria-label="Convergence of Engineering, People and Operations, and Strategy"
          >
            <circle
              cx="160"
              cy="95"
              r="56"
              fill="none"
              stroke="#7995C6"
              strokeWidth="1.5"
            />
            <circle
              cx="118"
              cy="165"
              r="56"
              fill="none"
              stroke="#D7B982"
              strokeWidth="1.5"
            />
            <circle
              cx="202"
              cy="165"
              r="56"
              fill="none"
              stroke="#FF683D"
              strokeWidth="1.5"
            />
            <circle cx="160" cy="142" r="10" fill="#F7F7F4" />
            <text
              x="160"
              y="26"
              textAnchor="middle"
              fill="#7995C6"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
            >
              ENGINEERING
            </text>
            <text
              x="58"
              y="242"
              textAnchor="middle"
              fill="#D7B982"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
            >
              PEOPLE &amp; OPS
            </text>
            <text
              x="262"
              y="242"
              textAnchor="middle"
              fill="#FF683D"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
            >
              STRATEGY
            </text>
          </svg>
          <span className="text-center font-label text-label-sm uppercase text-dark-on-surface-variant">
            Convergence of Three Systems
          </span>
        </div>
      </div>
    </section>
  );
}
