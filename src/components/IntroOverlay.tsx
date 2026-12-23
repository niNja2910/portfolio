import { useEffect, useState } from 'react';

interface IntroOverlayProps {
  onComplete: () => void;
}

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const [linesDrawn, setLinesDrawn] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const drawRaf = requestAnimationFrame(() => setLinesDrawn(true));
    let current = 0;
    let dismissTimer = 0;
    let finishTimer = 0;

    const interval = window.setInterval(() => {
      current = Math.min(current + 12, 100);
      setProgress(current);
      if (current >= 100) {
        window.clearInterval(interval);
        dismissTimer = window.setTimeout(() => {
          setFading(true);
          finishTimer = window.setTimeout(() => {
            onComplete();
          }, 420);
        }, 180);
      }
    }, 65);

    return () => {
      cancelAnimationFrame(drawRaf);
      window.clearInterval(interval);
      window.clearTimeout(dismissTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setFading(true);
    window.setTimeout(onComplete, 200);
  };

  const formattedPct = `${progress < 10 ? '0' : ''}${progress}%`;

  return (
    <div
      id="intro-overlay"
      aria-label="Opening introduction"
      className={`intro-overlay-root fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-surface transition-opacity duration-300 ease-surface-enter ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center gap-6">
        <svg
          width="160"
          height="160"
          viewBox="0 0 160 160"
          className="overflow-visible"
          aria-hidden="true"
        >
          <circle cx="80" cy="80" r="2" fill="#FF683D" />
          <line
            x1="80"
            y1="80"
            x2="80"
            y2="20"
            stroke="#7995C6"
            strokeWidth="1"
            strokeDasharray="60"
            strokeDashoffset={linesDrawn ? 0 : 60}
            style={{ transition: 'stroke-dashoffset 0.7s ease-out' }}
          />
          <line
            x1="80"
            y1="80"
            x2="132"
            y2="110"
            stroke="#D7B982"
            strokeWidth="1"
            strokeDasharray="60"
            strokeDashoffset={linesDrawn ? 0 : 60}
            style={{ transition: 'stroke-dashoffset 0.7s ease-out' }}
          />
          <line
            x1="80"
            y1="80"
            x2="28"
            y2="110"
            stroke="#F2EFE8"
            strokeWidth="1"
            strokeDasharray="60"
            strokeDashoffset={linesDrawn ? 0 : 60}
            style={{ transition: 'stroke-dashoffset 0.7s ease-out' }}
          />
          <polygon points="80,20 132,110 28,110" fill="none" stroke="#2C303A" strokeWidth="1" />
          <text
            x="80"
            y="88"
            textAnchor="middle"
            fill="#F7F7F4"
            fontFamily="Instrument Serif, Georgia, serif"
            fontSize="32"
            letterSpacing="4"
          >
            YK
          </text>
        </svg>

        <div className="flex items-center gap-4">
          <div className="h-px w-40 overflow-hidden bg-dark-outline-variant">
            <div
              className="h-full bg-dark-primary transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-label text-label-sm tabular-nums text-dark-on-surface-variant">
            {formattedPct}
          </span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="cursor-pointer rounded-sm border border-dark-outline-variant px-4 py-2 font-label text-label-sm uppercase text-dark-on-surface-variant transition-colors hover:border-dark-primary hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary whitespace-nowrap"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
