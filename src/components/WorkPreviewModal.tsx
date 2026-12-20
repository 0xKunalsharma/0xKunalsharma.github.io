import { useEffect, useRef, useState } from 'react';
import { HostedCopyTable, ProjectEntry, ResearchPaper } from '../data/portfolio';
import { PixelHorizonBar } from './PixelMotifs';

function HostedCopyChart({ table }: { table: HostedCopyTable }) {
  const isMetaProbe =
    table.headers.includes('Model') && table.headers.includes('Overall') && table.headers.includes('Calib.');
  const isTern1 =
    table.headers.includes('Optimizer') && table.headers.includes('Final Loss');

  const [axis, setAxis] = useState<string>('Overall');

  if (isMetaProbe) {
    const axes = ['Overall', 'Calib.', 'Err Det.', 'Boundary', 'Stability'].filter((a) =>
      table.headers.includes(a)
    );
    const activeAxis = axes.includes(axis) ? axis : axes[0];
    const colIdx = table.headers.indexOf(activeAxis);
    const modelIdx = table.headers.indexOf('Model');

    const entries = table.rows
      .map((row) => ({
        label: row[modelIdx] ?? '',
        value: Number.parseFloat(row[colIdx] ?? '0'),
      }))
      .filter((e) => Number.isFinite(e.value))
      .sort((a, b) => b.value - a.value);

    const maxVal = Math.max(0.01, ...entries.map((e) => e.value));

    return (
      <figure className="border border-outline-variant bg-surface-low/50 rounded p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <figcaption className="font-label text-[11px] uppercase tracking-[0.5px] text-on-surface-variant">
            Comparison · {activeAxis} (higher is better)
          </figcaption>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-label text-[11px]">
            {axes.map((a) => {
              const active = a === activeAxis;
              return (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAxis(a)}
                  className={`cursor-pointer transition-colors duration-100 ease-out whitespace-nowrap ${
                    active
                      ? 'text-on-surface font-semibold underline underline-offset-4'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {a}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          {entries.map((entry, idx) => {
            const pct = (entry.value / maxVal) * 100;
            return (
              <div
                key={entry.label}
                className="grid grid-cols-[120px_1fr_48px] sm:grid-cols-[150px_1fr_52px] items-center gap-2.5 font-mono text-[11px] tabular-nums"
              >
                <span className="text-on-surface truncate" title={entry.label}>
                  {entry.label}
                </span>
                <div className="h-2.5 bg-surface-container rounded-[1px] overflow-hidden">
                  <div
                    className={`h-full transition-all duration-150 ease-out ${
                      idx === 0 ? 'bg-[#D97736] dark:bg-[#EA9E40]' : 'bg-on-surface/55 dark:bg-on-surface/65'
                    }`}
                    style={{ width: `${Math.max(4, pct).toFixed(1)}%` }}
                  />
                </div>
                <span className="text-right text-on-surface-variant">{entry.value.toFixed(3)}</span>
              </div>
            );
          })}
        </div>
      </figure>
    );
  }

  if (isTern1) {
    const optIdx = table.headers.indexOf('Optimizer');
    const lossIdx = table.headers.indexOf('Final Loss');
    const converged = table.rows
      .map((row) => ({
        label: row[optIdx] ?? '',
        value: Number.parseFloat(row[lossIdx] ?? ''),
      }))
      .filter((e) => Number.isFinite(e.value))
      .sort((a, b) => a.value - b.value);

    const diverged = table.rows
      .filter((row) => !Number.isFinite(Number.parseFloat(row[lossIdx] ?? '')))
      .map((row) => row[optIdx]);

    if (converged.length === 0) return null;

    const minFloor = Math.floor((Math.min(...converged.map((c) => c.value)) - 0.08) * 100) / 100;
    const maxCeil = Math.max(...converged.map((c) => c.value)) + 0.02;
    const span = Math.max(0.05, maxCeil - minFloor);

    return (
      <figure className="border border-outline-variant bg-surface-low/50 rounded p-4 flex flex-col gap-3">
        <figcaption className="font-label text-[11px] uppercase tracking-[0.5px] text-on-surface-variant">
          Converged final loss (lower is better · axis starts at {minFloor.toFixed(2)})
        </figcaption>
        <div className="flex flex-col gap-1.5">
          {converged.map((entry, idx) => {
            const pct = ((entry.value - minFloor) / span) * 100;
            return (
              <div
                key={entry.label}
                className="grid grid-cols-[90px_1fr_54px] items-center gap-2.5 font-mono text-[11px] tabular-nums"
              >
                <span className="text-on-surface truncate">{entry.label}</span>
                <div className="h-2.5 bg-surface-container rounded-[1px] overflow-hidden">
                  <div
                    className={`h-full transition-all duration-150 ease-out ${
                      idx === 0 ? 'bg-[#D97736] dark:bg-[#EA9E40]' : 'bg-on-surface/55 dark:bg-on-surface/65'
                    }`}
                    style={{ width: `${Math.max(8, pct).toFixed(1)}%` }}
                  />
                </div>
                <span className="text-right text-on-surface-variant">{entry.value.toFixed(4)}</span>
              </div>
            );
          })}
        </div>
        {diverged.length > 0 && (
          <p className="font-label text-[11px] text-on-surface-variant pt-1 border-t border-outline-variant/60">
            Diverged (NaN / Inf): {diverged.join(', ')}.
          </p>
        )}
      </figure>
    );
  }

  return null;
}

export type WorkPreviewTarget =
  | { kind: 'paper'; item: ResearchPaper; initialTab?: 'copy' | 'embed' }
  | { kind: 'project'; item: ProjectEntry; initialTab?: 'copy' | 'embed' };

interface WorkPreviewModalProps {
  target: WorkPreviewTarget | null;
  onClose: () => void;
}

export function WorkPreviewModal({ target, onClose }: WorkPreviewModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [activeTab, setActiveTab] = useState<'copy' | 'embed'>('copy');
  const [copiedBibtex, setCopiedBibtex] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!target) return;
    setActiveTab(target.initialTab ?? 'copy');
    setCopiedBibtex(false);
    setCopiedLink(false);
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [target, onClose]);

  if (!target) return null;

  const { item, kind } = target;
  const hasEmbed = Boolean(item.embedUrl);

  const handleCopyLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('paper');
      url.searchParams.delete('project');
      url.searchParams.set(kind, item.id);
      url.hash = '';
      await navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleCopyBibtex = async () => {
    if (kind !== 'paper') return;
    try {
      await navigator.clipboard.writeText(item.bibtex);
      setCopiedBibtex(true);
      setTimeout(() => setCopiedBibtex(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-preview-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/40 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-3xl max-h-[88vh] overflow-hidden bg-surface text-on-surface border border-on-surface rounded flex flex-col">
        <PixelHorizonBar />
        {/* Modal Header */}
        <header className="p-6 sm:px-8 sm:pt-7 sm:pb-4 border-b border-outline-variant flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <p className="font-label text-xs text-on-surface-variant tabular-nums">
                {kind === 'paper' ? `Paper ${item.index}` : `Project ${item.index}`} ·{' '}
                {item.hostedCopy.subtitle}
              </p>
              <h2
                id="work-preview-title"
                className="font-headline text-[19px] leading-[26px] tracking-[-0.2px] font-semibold text-on-surface text-balance"
              >
                {item.title}
              </h2>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close document viewer"
              className="font-label text-xs text-on-surface-variant hover:text-on-surface underline underline-offset-4 decoration-outline cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
            >
              Close ×
            </button>
          </div>

          {/* Mode Tabs & Direct Links */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Document view mode"
              className="inline-flex items-center gap-1 p-1 bg-surface-container rounded"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'copy'}
                onClick={() => setActiveTab('copy')}
                className={`px-3 py-1 font-label text-xs rounded-sm transition-colors duration-100 ease-out cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'copy'
                    ? 'bg-surface text-on-surface font-medium'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Hosted copy
              </button>
              {hasEmbed && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'embed'}
                  onClick={() => setActiveTab('embed')}
                  className={`px-3 py-1 font-label text-xs rounded-sm transition-colors duration-100 ease-out cursor-pointer whitespace-nowrap shrink-0 ${
                    activeTab === 'embed'
                      ? 'bg-surface text-on-surface font-medium'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Live embed
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 font-label text-xs">
              <button
                type="button"
                onClick={handleCopyLink}
                className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedLink ? 'Link copied ✓' : 'Copy link'}
              </button>
              {kind === 'paper' && (
                <button
                  type="button"
                  onClick={handleCopyBibtex}
                  className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedBibtex ? 'BibTeX copied ✓' : 'Copy BibTeX'}
                </button>
              )}
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface whitespace-nowrap shrink-0"
              >
                Open original ↗
              </a>
            </div>
          </div>
        </header>

        {/* Modal Body */}
        {activeTab === 'copy' ? (
          <div className="p-6 sm:p-8 overflow-y-auto flex flex-col gap-6">
            <p className="font-body text-base leading-[26px] text-on-surface text-pretty">
              {item.summary}
            </p>

            <div className="flex flex-col gap-5 border-t border-outline-variant pt-5">
              {item.hostedCopy.sections.map((section) => (
                <section key={section.heading} className="flex flex-col gap-2">
                  <h3 className="font-label text-xs font-semibold text-on-surface tracking-wide">
                    {section.heading}
                  </h3>
                  {section.body && (
                    <p className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
                      {section.body}
                    </p>
                  )}
                  {section.transcript && (
                    <pre className="p-3.5 bg-surface-low border border-outline-variant rounded font-mono text-[12px] leading-[19px] text-on-surface whitespace-pre-wrap break-words">
                      {section.transcript}
                    </pre>
                  )}
                  {section.table && (
                    <div className="flex flex-col gap-3">
                      <HostedCopyChart table={section.table} />
                      <div className="overflow-x-auto border border-outline-variant rounded">
                      <table className="w-full text-left border-collapse font-mono text-[12px] tabular-nums">
                        <thead>
                          <tr className="border-b border-outline-variant bg-surface-low text-on-surface">
                            {section.table.headers.map((header) => (
                              <th key={header} className="px-3 py-2 font-medium whitespace-nowrap">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, rowIdx) => (
                            <tr
                              key={rowIdx}
                              className={`border-b border-outline-variant/60 last:border-b-0 ${
                                rowIdx === 0 ? 'bg-surface-low/60 text-on-surface font-medium' : 'text-on-surface-variant'
                              }`}
                            >
                              {row.map((cell, cellIdx) => (
                                <td key={cellIdx} className="px-3 py-1.5 whitespace-nowrap">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  )}
                </section>
              ))}
            </div>

            {kind === 'paper' && (
              <div className="border-t border-outline-variant pt-5 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-xs font-semibold text-on-surface">
                    BibTeX Citation
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyBibtex}
                    className="font-label text-xs text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer"
                  >
                    {copiedBibtex ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>
                <pre className="p-3 bg-surface-low border border-outline-variant rounded font-mono text-[12px] leading-[18px] text-on-surface overflow-x-auto">
                  {item.bibtex}
                </pre>
              </div>
            )}

            {item.links && item.links.length > 0 && (
              <div className="border-t border-outline-variant pt-4 flex flex-wrap items-center gap-4 font-label text-xs">
                <span className="text-on-surface-variant">References:</span>
                {item.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col min-h-[420px] bg-surface-low">
            <div className="px-6 py-2 border-b border-outline-variant flex flex-wrap items-center justify-between gap-2 font-label text-xs text-on-surface-variant">
              <span className="truncate max-w-md">
                {item.embedNote ?? 'Embedded external page preview (if blank, host blocks iframes).'}
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('copy')}
                className="text-on-surface underline underline-offset-4 decoration-outline cursor-pointer whitespace-nowrap shrink-0"
              >
                Back to hosted copy
              </button>
            </div>
            <iframe
              src={item.embedUrl}
              title={item.title}
              className="w-full flex-1 min-h-[400px] border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            />
          </div>
        )}
      </div>
    </div>
  );
}
