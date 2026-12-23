import { useEffect, useRef, useState } from 'react';
import {
  EVOLUTION_LENSES,
  type EvolutionLensKey,
} from '../data/portfolioData';

const NARRATIVE_PARAGRAPHS = [
  'My journey began with Computer Science and Engineering, where I developed an interest in understanding systems and building applications.',
  'Working on software products introduced me to much more than programming. I began understanding requirements, collaborating with stakeholders, making architectural decisions and translating ideas into working solutions.',
  'Over time, my curiosity expanded beyond the technical implementation of things.',
  'At IIM Rohtak, I am exploring how organizations operate, how decisions are made, how people collaborate and how technology creates value in business.',
  'My involvement in placement operations has given me exposure to complex stakeholder coordination and large-scale execution.',
  'Today, I see myself at an interesting intersection: the engineering mindset of understanding how things work, and the management perspective of understanding why they matter. Technology consulting is an opportunity to bring these perspectives together.',
];

const LENS_KEYS: EvolutionLensKey[] = ['engineer', 'operator', 'consultant'];

export function AboutSection() {
  const [activeLens, setActiveLens] = useState<EvolutionLensKey>('engineer');
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const els = root.querySelectorAll<HTMLElement>('.reveal-line');

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = EVOLUTION_LENSES[activeLens];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-b border-dark-outline-variant py-16 lg:py-section"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-gutter-lg">
        {/* Left Narrative */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          <span className="font-label text-label-sm uppercase text-dark-primary">
            01 — Why the Intersection Exists
          </span>
          <h2 className="font-display text-display-lg text-balance text-dark-on-surface-bright">
            I DIDN&apos;T MOVE AWAY FROM TECHNOLOGY. I STARTED LOOKING AT IT
            DIFFERENTLY.
          </h2>
          <div className="flex max-w-prose flex-col gap-4 font-body text-body-lg text-pretty text-dark-on-surface">
            {NARRATIVE_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className="reveal-line"
                style={{ transitionDelay: `${index * 45}ms` }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <blockquote className="mt-4 rounded-r-sm border-l-2 border-dark-tertiary bg-dark-surface-container-low p-6">
            <p className="font-headline text-headline-md text-dark-on-surface-bright">
              &ldquo;THE BEST SOLUTIONS DON&apos;T JUST WORK. THEY MAKE SENSE.&rdquo;
            </p>
          </blockquote>
        </div>

        {/* Right Interactive System Evolution Simulator */}
        <div className="flex flex-col gap-6 rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-6">
          <div className="flex flex-col gap-4 border-b border-dark-outline-variant pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-dark-secondary">
                System Evolution Simulator
              </span>
              <span className="font-title text-title-lg text-dark-on-surface-bright">
                {current.title}
              </span>
            </div>
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Evolution stages"
            >
              {LENS_KEYS.map((key) => {
                const isSelected = key === activeLens;
                const lens = EVOLUTION_LENSES[key];
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveLens(key)}
                    className={`cursor-pointer rounded-sm px-3 py-1.5 font-label text-label-sm uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-secondary ${
                      isSelected
                        ? 'bg-dark-secondary text-dark-on-secondary'
                        : 'border border-dark-outline bg-dark-surface-container text-dark-on-surface-variant hover:border-dark-secondary hover:text-dark-on-surface-bright'
                    }`}
                  >
                    {lens.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative flex h-[320px] items-center justify-center overflow-hidden rounded-sm border border-dark-outline-variant bg-dark-surface sm:h-[380px]">
            <svg
              viewBox="0 0 520 340"
              className="h-full w-full"
              aria-label={`Visual transformation diagram: ${current.title}`}
            >
              <g stroke="#2C303A" strokeWidth="1.5">
                <line x1="120" y1="90" x2="260" y2="170" />
                <line x1="400" y1="90" x2="260" y2="170" />
                <line x1="120" y1="250" x2="260" y2="170" />
                <line x1="400" y1="250" x2="260" y2="170" />
                <line x1="120" y1="90" x2="400" y2="90" strokeDasharray="4 4" />
                <line x1="120" y1="250" x2="400" y2="250" strokeDasharray="4 4" />
              </g>

              {/* Center Hub */}
              <g>
                <circle
                  cx="260"
                  cy="170"
                  r="48"
                  fill="#111318"
                  stroke="#FF683D"
                  strokeWidth="1.5"
                />
                <text
                  x="260"
                  y="165"
                  textAnchor="middle"
                  fill="#F7F7F4"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                >
                  {current.hub}
                </text>
                <text
                  x="260"
                  y="183"
                  textAnchor="middle"
                  fill="#9699A2"
                  fontFamily="Manrope, sans-serif"
                  fontSize="10"
                >
                  {current.hubSub}
                </text>
              </g>

              {/* Surrounding Nodes */}
              {[
                { x: 50, y: 62, cx: 120, ty: 85, sy: 102, node: current.nodes[0] },
                { x: 330, y: 62, cx: 400, ty: 85, sy: 102, node: current.nodes[1] },
                { x: 50, y: 222, cx: 120, ty: 245, sy: 262, node: current.nodes[2] },
                { x: 330, y: 222, cx: 400, ty: 245, sy: 262, node: current.nodes[3] },
              ].map((item, idx) => (
                <g key={idx}>
                  <rect
                    x={item.x}
                    y={item.y}
                    width="140"
                    height="54"
                    rx="4"
                    fill="#1B1D22"
                    stroke={current.stroke}
                    strokeWidth="1"
                    style={{ transition: 'stroke 250ms ease' }}
                  />
                  <text
                    x={item.cx}
                    y={item.ty}
                    textAnchor="middle"
                    fill="#F2EFE8"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="11"
                  >
                    {item.node.title}
                  </text>
                  <text
                    x={item.cx}
                    y={item.sy}
                    textAnchor="middle"
                    fill="#9699A2"
                    fontFamily="Manrope, sans-serif"
                    fontSize="10"
                  >
                    {item.node.sub}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <p className="font-body text-body-md text-dark-on-surface-variant">
            {current.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
