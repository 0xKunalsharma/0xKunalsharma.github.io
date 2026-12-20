import { useEffect, useRef } from 'react';

interface CameoQuote {
  id: string;
  label: string;
  quote: string;
  butterflyColors: [string, string, string];
  accent: string;
}

export const HIDDEN_CAMEOS: CameoQuote[] = [
  {
    id: 'shore-signal',
    label: 'The Shorekeeper',
    quote: 'Between waves of noise, a quiet signal waits.',
    butterflyColors: ['#6FE3EE', '#C47CF2', '#F8BE54'],
    accent: '#6FE3EE',
  },
  {
    id: 'shore-midnight',
    label: 'The Shorekeeper',
    quote: 'Even the stars keep watch while the weights converge.',
    butterflyColors: ['#C47CF2', '#8CE6F0', '#FCE17B'],
    accent: '#C47CF2',
  },
  {
    id: 'shore-horizon',
    label: 'The Shorekeeper',
    quote: 'Some functions only reveal themselves at the shore.',
    butterflyColors: ['#F8BE54', '#6FE3EE', '#D89CF6'],
    accent: '#F8BE54',
  },
];

function PixelButterfly({
  color,
  style,
}: {
  color: string;
  style: React.CSSProperties;
}) {
  return (
    <svg
      width="10"
      height="8"
      viewBox="0 0 5 4"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="pointer-events-none absolute cameo-butterfly"
      style={style}
    >
      <rect x="0" y="0" width="2" height="2" fill={color} />
      <rect x="3" y="0" width="2" height="2" fill={color} />
      <rect x="2" y="1" width="1" height="2" fill="#FFFFFF" />
      <rect x="1" y="2" width="1" height="2" fill={color} opacity="0.8" />
      <rect x="3" y="2" width="1" height="2" fill={color} opacity="0.8" />
    </svg>
  );
}

interface HiddenCameoProps {
  index: number | null;
  revealKey: number;
  onCycle: () => void;
  onClose: () => void;
}

export function HiddenCameo({ index, revealKey, onCycle, onClose }: HiddenCameoProps) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (index === null) return;
    const timeout = window.setTimeout(() => onCloseRef.current(), 9500);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [index, revealKey]);

  if (index === null) return null;

  const entry = HIDDEN_CAMEOS[index % HIDDEN_CAMEOS.length];

  return (
    <aside
      key={revealKey}
      role="status"
      aria-live="polite"
      aria-label={`Hidden cameo: ${entry.label}`}
      className="print:hidden fixed bottom-4 right-4 z-40 max-w-[310px] sm:max-w-[340px] cameo-enter"
    >
      {/* Glowing floating pixel butterflies */}
      <PixelButterfly
        color={entry.butterflyColors[0]}
        style={{ left: '-12px', top: '-10px', animationDelay: '0s' }}
      />
      <PixelButterfly
        color={entry.butterflyColors[1]}
        style={{ right: '20px', top: '-16px', animationDelay: '0.45s' }}
      />
      <PixelButterfly
        color={entry.butterflyColors[2]}
        style={{ right: '-10px', top: '26px', animationDelay: '0.9s' }}
      />
      <PixelButterfly
        color={entry.butterflyColors[0]}
        style={{ left: '34px', bottom: '-12px', animationDelay: '1.25s' }}
      />
      <PixelButterfly
        color={entry.butterflyColors[1]}
        style={{ left: '-6px', bottom: '20px', animationDelay: '1.6s' }}
      />

      <div
        className="relative bg-surface/95 backdrop-blur-[2px] border border-on-surface rounded px-3.5 py-3 flex items-center gap-3.5 shadow-sm"
        style={{ boxShadow: `0 8px 26px -10px ${entry.accent}66` }}
      >
        <button
          type="button"
          onClick={onCycle}
          title="Next line"
          className="w-[74px] h-[74px] shrink-0 overflow-hidden rounded-sm border border-on-surface/80 bg-surface-low cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface cameo-bob"
        >
          <img
            src="./assets/aistudio/image_ecd40403.png"
            alt="Shorekeeper illustration"
            className="w-full h-full object-cover origin-top-right scale-[1.16] select-none pointer-events-none"
          />
        </button>

        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-label text-[11px] font-semibold tracking-[0.4px] text-on-surface truncate">
              {entry.label}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss cameo"
              className="font-label text-[11px] text-on-surface-variant hover:text-on-surface cursor-pointer shrink-0 leading-none"
            >
              ×
            </button>
          </div>
          <p className="font-body italic text-[13px] leading-[18px] text-on-surface/90 text-pretty">
            &ldquo;{entry.quote}&rdquo;
          </p>
          <div className="flex items-center justify-between gap-2 pt-0.5 font-mono text-[10px] text-on-surface-variant tabular-nums">
            <span>
              {(index % HIDDEN_CAMEOS.length) + 1} / {HIDDEN_CAMEOS.length}
            </span>
            <button
              type="button"
              onClick={onCycle}
              className="font-label text-[10px] text-on-surface-variant hover:text-on-surface underline underline-offset-2 decoration-outline-variant hover:decoration-on-surface cursor-pointer"
            >
              next
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
