import { useEffect, useState } from 'react';

/**
 * Hidden easter egg — type `gimmefish` anywhere on the site (outside an input).
 *
 * Kept out of all copy on purpose. No icon in the nav, no link, no hint: the
 * only way to find it is to type the meme at the page, which is the joke.
 */
export function HiddenFish({ revealKey, onClose }: { revealKey: number; onClose: () => void }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (revealKey === 0) return;
    setLeaving(false);
    const t = window.setTimeout(() => setLeaving(true), 5200);
    return () => window.clearTimeout(t);
  }, [revealKey]);

  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(onClose, 600);
    return () => window.clearTimeout(t);
  }, [leaving, onClose]);

  if (revealKey === 0) return null;

  return (
    <div
      key={revealKey}
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-5 z-40 select-none"
      style={{
        transform: leaving ? 'translateX(-140%)' : 'translateX(0)',
        opacity: leaving ? 0 : 1,
        transition: 'transform 600ms cubic-bezier(.4,0,.2,1), opacity 600ms ease',
      }}
    >
      <style>{`
        @keyframes cairn-fish-bob {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50%      { transform: translateY(-4px) rotate(2deg); }
        }
        .cairn-fish { animation: cairn-fish-bob 1600ms ease-in-out infinite; }
      `}</style>
      <div className="flex items-end gap-2">
        <svg
          width="40"
          height="28"
          viewBox="0 0 20 14"
          shapeRendering="crispEdges"
          aria-label="a small fish"
          className="cairn-fish shrink-0"
        >
          {/* body */}
          <rect x="4" y="4" width="10" height="6" fill="#F8BE54" />
          <rect x="5" y="3" width="8" height="8" fill="#F8BE54" />
          {/* tail */}
          <rect x="1" y="2" width="3" height="4" fill="#E2853F" />
          <rect x="1" y="8" width="3" height="4" fill="#E2853F" />
          <rect x="2" y="5" width="2" height="4" fill="#E2853F" />
          {/* fin */}
          <rect x="8" y="6" width="2" height="2" fill="#E2853F" />
          {/* eye */}
          <rect x="11" y="5" width="2" height="2" fill="#1B1B1B" />
          <rect x="12" y="5" width="1" height="1" fill="#FFFFFF" />
        </svg>
        <div className="rounded-sm border border-outline-variant bg-surface px-3 py-2">
          <p className="font-label text-[11px] uppercase tracking-wider text-on-surface">
            sudo gimme fish
          </p>
          <p className="font-body text-xs text-on-surface-variant">permission granted.</p>
        </div>
      </div>
    </div>
  );
}
