import { useState } from 'react';

/**
 * Spoiler — Discord-style click-to-reveal.
 *
 * Content stays in the DOM (so it can be found, selected and read by a curious
 * visitor) but ships blurred and unselectable until clicked. Used on the origin
 * page for the details that are funnier as unlockables than as plain prose.
 */
export function Spoiler({
  children,
  hint = 'spoiler',
}: {
  children: React.ReactNode;
  hint?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      aria-label={open ? `hide ${hint}` : `reveal ${hint}`}
      title={open ? 'click to hide' : 'click to reveal'}
      className="group relative inline cursor-pointer rounded-sm bg-transparent p-0 text-left align-baseline font-inherit focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
    >
      <span
        className={[
          'transition-[filter,opacity] duration-200 ease-out',
          open
            ? 'opacity-100 blur-0'
            : 'select-none opacity-60 blur-[3.5px] group-hover:opacity-80 group-hover:blur-[2.5px]',
        ].join(' ')}
      >
        {children}
      </span>
      {!open && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block translate-y-[-1px] rounded border border-outline-variant px-1 py-[1px] align-middle font-label text-[10px] uppercase tracking-wider text-on-surface-variant group-hover:text-on-surface group-hover:border-accent"
        >
          {hint}
        </span>
      )}
    </button>
  );
}
