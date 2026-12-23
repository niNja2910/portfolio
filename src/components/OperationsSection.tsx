import { useEffect, useRef, useState } from 'react';
import { OPS_CLUSTERS, type OpsClusterKey } from '../data/portfolioData';

export function OperationsSection() {
  const [activeCluster, setActiveCluster] = useState<OpsClusterKey>('recruiters');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const selected =
    OPS_CLUSTERS.find((c) => c.id === activeCluster) ?? OPS_CLUSTERS[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const draw = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const cw = wrap.clientWidth || 600;
      const ch = wrap.clientHeight || 320;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      canvas.style.width = `${cw}px`;
      canvas.style.height = `${ch}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      const cx = cw / 2;
      const cy = ch / 2;
      const offsetX = Math.min(175, cw * 0.28);
      const offsetY = Math.min(82, ch * 0.27);
      const rxBase = Math.min(58, cw * 0.11);
      const ryBase = Math.min(44, ch * 0.15);

      const clusterLayout = [
        { ...OPS_CLUSTERS[0], x: cx - offsetX, y: cy - offsetY },
        { ...OPS_CLUSTERS[1], x: cx + offsetX, y: cy - offsetY },
        { ...OPS_CLUSTERS[2], x: cx - offsetX, y: cy + offsetY },
        { ...OPS_CLUSTERS[3], x: cx + offsetX, y: cy + offsetY },
      ];

      clusterLayout.forEach((cl) => {
        const isAct = cl.id === activeCluster;
        ctx.strokeStyle = isAct ? cl.color : '#2C303A';
        ctx.lineWidth = isAct ? 1.6 : 0.8;

        for (let i = 0; i < cl.nodeCount; i++) {
          const ang = (i / cl.nodeCount) * Math.PI * 2;
          const rx = cl.x + Math.cos(ang) * (isAct ? rxBase : rxBase * 0.76);
          const ry = cl.y + Math.sin(ang) * (isAct ? ryBase : ryBase * 0.72);
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(rx, ry);
          ctx.stroke();

          ctx.fillStyle = isAct ? cl.color : '#9699A2';
          ctx.beginPath();
          ctx.arc(rx, ry, isAct ? 3 : 2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle label backing for legibility
        ctx.fillStyle = '#08090B';
        ctx.fillRect(cl.x - 42, cl.y - 9, 84, 18);

        ctx.fillStyle = isAct ? cl.color : '#9699A2';
        ctx.font = '500 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cl.canvasLabel, cl.x, cl.y);
      });

      // Center Hub
      ctx.fillStyle = '#08090B';
      ctx.strokeStyle = '#FF683D';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F7F7F4';
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('HUB', cx, cy);
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [activeCluster]);

  return (
    <section
      id="operations"
      className="border-b border-dark-outline-variant bg-dark-surface-container-low py-16 lg:py-section"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-12 px-4 sm:px-6 lg:px-gutter-lg">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <span className="font-label text-label-sm uppercase text-dark-tertiary">
              02 — The Organizational Engine
            </span>
            <h2 className="font-display text-display-lg text-balance text-dark-on-surface-bright">
              PLACEMENT OPERATIONS AT SCALE.
            </h2>
            <p className="font-label text-label-lg text-dark-on-surface-bright">
              PLACEMENT COORDINATOR, PLACEMENT COMMITTEE, IIM ROHTAK · 2026–27
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5">
            <p className="font-body text-body-md text-pretty text-dark-on-surface-variant">
              Working at the intersection of students, recruiters and institutional
              operations has given me a different perspective on execution. It involves
              understanding multiple stakeholders, coordinating moving parts, maintaining
              communication and ensuring that complex processes move forward.
            </p>
            <p className="font-label text-label-sm uppercase text-dark-tertiary">
              + Core Team Member · Spearheaded Sponsorship Acquisition
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: 4 Interactive Metric Buttons */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {OPS_CLUSTERS.map((cluster) => {
              const isSelected = cluster.id === activeCluster;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() => setActiveCluster(cluster.id)}
                  aria-pressed={isSelected}
                  className={`flex cursor-pointer flex-col justify-between gap-4 rounded-md border bg-dark-surface p-5 text-left transition-colors sm:p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary ${
                    isSelected
                      ? 'border-dark-primary'
                      : 'border-dark-outline-variant hover:border-dark-outline'
                  }`}
                >
                  <span
                    className={`font-label text-label-sm uppercase ${cluster.accentTextClass}`}
                  >
                    {cluster.kicker}
                  </span>
                  <div>
                    <div className="font-display text-display-lg tabular-nums text-dark-on-surface-bright">
                      {cluster.metric}
                    </div>
                    <div className="mt-1 font-label text-label-sm uppercase text-dark-on-surface-variant">
                      {cluster.metricLabel}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Stakeholder Network Canvas */}
          <div className="flex flex-col justify-between gap-4 rounded-md border border-dark-outline-variant bg-dark-surface p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                Interactive Stakeholder Network
              </span>
              <span className="font-label text-label-sm uppercase text-dark-primary">
                {selected.highlightLabel}
              </span>
            </div>

            <div ref={wrapRef} className="relative h-[280px] w-full sm:h-[320px]">
              <canvas
                ref={canvasRef}
                className="block h-full w-full"
                aria-label={`Stakeholder network graph highlighting ${selected.metricLabel}`}
              />
            </div>

            <p className="font-body text-body-md text-dark-on-surface-variant">
              {selected.desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
