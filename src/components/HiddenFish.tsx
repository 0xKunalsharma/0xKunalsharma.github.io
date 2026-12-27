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
        <img
          src="/fish.gif"
          alt="a small fish, demanding fish"
          width={64}
          height={64}
          className="cairn-fish shrink-0"
          style={{ imageRendering: 'auto' }}
        />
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
