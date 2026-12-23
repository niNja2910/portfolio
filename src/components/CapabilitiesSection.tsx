import { useState } from 'react';
import {
  CAPABILITY_CLUSTERS,
  type CapabilityKey,
} from '../data/portfolioData';

export function CapabilitiesSection() {
  const [activeKey, setActiveKey] = useState<CapabilityKey>('engineering');
  const active =
    CAPABILITY_CLUSTERS.find((c) => c.key === activeKey) ??
    CAPABILITY_CLUSTERS[0];

  return (
    <section
      id="capabilities"
      className="border-b border-dark-outline-variant py-16 lg:py-section"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-12 px-4 sm:px-6 lg:px-gutter-lg">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase text-dark-primary">
              05 — The Capability Map
            </span>
            <h2 className="font-display text-display-lg text-balance text-dark-on-surface-bright">
              DIFFERENT DISCIPLINES. CONNECTED WAYS OF THINKING.
            </h2>
          </div>
          <p className="max-w-md font-body text-body-md text-dark-on-surface-variant lg:text-right">
            Hover or select any capability cluster to inspect its connected
            experiences and applied projects.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Interactive Constellation SVG */}
          <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-4 sm:p-6 lg:col-span-7">
            <svg
              viewBox="0 0 640 420"
              className="h-auto w-full"
              aria-label="Capability constellation centered on Problem-Solving"
            >
              {CAPABILITY_CLUSTERS.map((cluster) => {
                const isSelected = cluster.key === activeKey;
                return (
                  <line
                    key={`line-${cluster.key}`}
                    x1={cluster.lineX}
                    y1={cluster.lineY}
                    x2={320}
                    y2={210}
                    stroke={cluster.color}
                    strokeWidth={isSelected ? 2.2 : 1.3}
                    strokeOpacity={isSelected ? 0.95 : 0.35}
                    style={{ transition: 'stroke-opacity 200ms ease, stroke-width 200ms ease' }}
                  />
                );
              })}

              {/* Central Hub */}
              <g>
                <circle
                  cx={320}
                  cy={210}
                  r={56}
                  fill="#08090B"
                  stroke="#F2EFE8"
                  strokeWidth={1.5}
                />
                <text
                  x={320}
                  y={206}
                  textAnchor="middle"
                  fill="#F7F7F4"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11"
                >
                  PROBLEM-
                </text>
                <text
                  x={320}
                  y={222}
                  textAnchor="middle"
                  fill="#F7F7F4"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11"
                >
                  SOLVING
                </text>
              </g>

              {/* 4 Interactive Clusters */}
              {CAPABILITY_CLUSTERS.map((cluster) => {
                const isSelected = cluster.key === activeKey;
                const centerX = cluster.rectX + 100;
                return (
                  <g
                    key={cluster.key}
                    className="cursor-pointer focus:outline-none"
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                    aria-label={`${cluster.title} capabilities`}
                    onClick={() => setActiveKey(cluster.key)}
                    onMouseEnter={() => setActiveKey(cluster.key)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveKey(cluster.key);
                      }
                    }}
                  >
                    <rect
                      x={cluster.rectX}
                      y={cluster.rectY}
                      width={200}
                      height={80}
                      rx={4}
                      fill={isSelected ? '#1B1D22' : '#111318'}
                      stroke={cluster.color}
                      strokeWidth={isSelected ? 2 : 1.2}
                      strokeOpacity={isSelected ? 1 : 0.65}
                      style={{ transition: 'fill 180ms ease, stroke-opacity 180ms ease' }}
                    />
                    <text
                      x={centerX}
                      y={cluster.rectY + 31}
                      textAnchor="middle"
                      fill={cluster.color}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="10.5"
                    >
                      {cluster.shortTitle}
                    </text>
                    <text
                      x={centerX}
                      y={cluster.rectY + 53}
                      textAnchor="middle"
                      fill="#F2EFE8"
                      fontFamily="Manrope, sans-serif"
                      fontSize="12"
                    >
                      {cluster.shortSkills}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Capability Detail Card */}
          <div className="flex flex-col gap-6 rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-6 sm:p-8 lg:col-span-5">
            <span className={`font-label text-label-sm uppercase ${active.tagClass}`}>
              {active.tag}
            </span>
            <h3 className="font-headline text-headline-lg text-dark-on-surface-bright">
              {active.title}
            </h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {active.skills.map((skill, idx) => (
                <span
                  key={skill}
                  className="font-label text-label-sm text-dark-on-surface"
                >
                  {skill}
                  {idx < active.skills.length - 1 && (
                    <span className="ml-3 text-dark-outline" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-2 border-t border-dark-outline-variant pt-4">
              <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                Applied In
              </span>
              <p className="font-body text-body-md text-dark-on-surface">
                {active.evidence}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
