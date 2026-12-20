import { useEffect, useRef } from 'react';
import {
  CERTIFICATIONS,
  EXPERIENCE,
  FOUNDATIONAL_PAPERS,
  HUGGING_FACE_ARTIFACTS,
  KAGGLE_COMPETITIONS,
  PAPERS,
  PROFILE,
  PROJECTS,
  READING,
  RESEARCH_SUMMARY,
} from '../data/portfolio';

interface CvPrintModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvPrintModal({ open, onClose }: CvPrintModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="cv-print-root fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-8 bg-on-surface/40 backdrop-blur-[1px] overflow-y-auto print:static print:inset-auto print:p-0 print:bg-white print:backdrop-blur-none print:overflow-visible"
    >
      <div className="cv-print-sheet w-full max-w-3xl bg-surface text-on-surface border border-on-surface rounded overflow-hidden my-4 print:my-0 print:max-w-none print:border-0 print:rounded-none print:bg-white print:text-black">
        {/* Toolbar (hidden in print) */}
        <div className="print:hidden px-6 py-3 border-b border-outline-variant bg-surface-low flex items-center justify-between gap-4">
          <span className="font-label text-xs text-on-surface-variant">
            Academic CV preview · synced from notebook data
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="font-label text-xs text-surface bg-on-surface hover:opacity-85 rounded-sm px-3 py-1.5 cursor-pointer whitespace-nowrap transition-opacity duration-100"
            >
              Print / Save PDF
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="font-label text-xs text-on-surface-variant hover:text-on-surface underline underline-offset-4 decoration-outline cursor-pointer whitespace-nowrap"
            >
              Close ×
            </button>
          </div>
        </div>

        {/* Printable Academic CV Body */}
        <article className="px-6 py-7 sm:px-10 sm:py-9 flex flex-col gap-6 font-body text-[13.5px] leading-[20px] print:px-0 print:py-0 print:gap-4 print:text-[11px] print:leading-[15.5px]">
          <header className="border-b border-on-surface pb-3 flex flex-col gap-1 print:border-black print:pb-2">
            <h2
              id="cv-modal-title"
              className="font-display text-2xl font-bold tracking-[-0.4px] text-on-surface print:text-black print:text-[20px]"
            >
              {PROFILE.name}
            </h2>
            <p className="font-label text-xs text-on-surface-variant print:text-neutral-700 print:text-[10px]">
              {PROFILE.handle} · {PROFILE.email}
            </p>
            <p className="font-mono text-[11px] text-on-surface-variant flex flex-wrap gap-x-3 gap-y-0.5 print:text-neutral-700 print:text-[9.5px]">
              <span>github.com/0xKunalsharma</span>
              <span>kaggle.com/kunalsharma0x</span>
              <span>huggingface.co/{PROFILE.huggingfaceHandle}</span>
              <span>orcid.org/0009-0001-8969-8518</span>
            </p>
          </header>

          <section className="flex flex-col gap-1">
            <h3 className="font-label text-[11px] uppercase tracking-[0.8px] font-semibold text-on-surface border-b border-outline-variant pb-0.5 print:text-black print:border-neutral-400">
              Research Focus
            </h3>
            <p className="text-on-surface text-pretty print:text-black">
              {RESEARCH_SUMMARY}
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h3 className="font-label text-[11px] uppercase tracking-[0.8px] font-semibold text-on-surface border-b border-outline-variant pb-0.5 print:text-black print:border-neutral-400">
              Writing &amp; Research
            </h3>
            <ul className="flex flex-col gap-2 print:gap-1.5">
              {PAPERS.map((paper) => (
                <li key={paper.id} className="flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-on-surface print:text-black">
                      {paper.title}
                    </span>
                  </div>
                  <p className="text-on-surface-variant text-pretty print:text-neutral-800">
                    {paper.summary}
                  </p>
                  <p className="font-mono text-[10.5px] text-on-surface-variant print:text-neutral-600">
                    {paper.meta} · {paper.href}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-2">
            <h3 className="font-label text-[11px] uppercase tracking-[0.8px] font-semibold text-on-surface border-b border-outline-variant pb-0.5 print:text-black print:border-neutral-400">
              Work &amp; Competitions
            </h3>
            <ul className="flex flex-col gap-1.5">
              {EXPERIENCE.map((entry) => (
                <li key={entry.id} className="grid grid-cols-[78px_1fr] gap-3 items-baseline">
                  <span className="font-mono text-[10.5px] text-on-surface-variant tabular-nums print:text-neutral-700">
                    {entry.period}
                  </span>
                  <span className="text-pretty">
                    <strong className="font-semibold text-on-surface print:text-black">
                      {entry.title}
                    </strong>{' '}
                    <span className="text-on-surface-variant print:text-neutral-800">
                      — {entry.summary} ({entry.meta})
                    </span>
                  </span>
                </li>
              ))}
              {KAGGLE_COMPETITIONS.map((comp) => {
                const hasRank = comp.rank != null && comp.teams != null;
                const standing = hasRank
                  ? `Rank ${comp.rank!.toLocaleString()} / ${comp.teams!.toLocaleString()} (Top ${Math.ceil((comp.rank! / comp.teams!) * 100)}%)`
                  : [comp.rankLabel, comp.statusLabel].filter(Boolean).join(' ');
                return (
                  <li key={comp.id} className="grid grid-cols-[78px_1fr] gap-3 items-baseline">
                    <span className="font-mono text-[10.5px] text-on-surface-variant tabular-nums print:text-neutral-700">
                      {comp.period}
                    </span>
                    <span className="text-pretty">
                      <strong className="font-semibold text-on-surface print:text-black">
                        {comp.title}
                      </strong>{' '}
                      <span className="text-on-surface-variant print:text-neutral-800">
                        — {comp.track} · {standing}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="flex flex-col gap-1.5">
            <h3 className="font-label text-[11px] uppercase tracking-[0.8px] font-semibold text-on-surface border-b border-outline-variant pb-0.5 print:text-black print:border-neutral-400">
              Selected Projects &amp; Hugging Face Artifacts
            </h3>
            <ul className="flex flex-col gap-1">
              {PROJECTS.map((project) => (
                <li key={project.id} className="grid grid-cols-[78px_1fr] gap-3 items-baseline">
                  <span className="font-mono text-[10.5px] text-on-surface-variant tabular-nums print:text-neutral-700">
                    {project.timeframe}
                  </span>
                  <span className="text-pretty">
                    <strong className="font-semibold text-on-surface print:text-black">
                      {project.title}
                    </strong>{' '}
                    <span className="text-on-surface-variant print:text-neutral-800">
                      — {project.summary}
                    </span>
                  </span>
                </li>
              ))}
              {HUGGING_FACE_ARTIFACTS.map((item) => (
                <li key={item.id} className="grid grid-cols-[78px_1fr] gap-3 items-baseline">
                  <span className="font-mono text-[10.5px] text-on-surface-variant tabular-nums print:text-neutral-700">
                    {item.updated}
                  </span>
                  <span className="text-pretty">
                    <strong className="font-mono text-[12px] font-medium text-on-surface print:text-black print:text-[10.5px]">
                      {item.name}
                    </strong>{' '}
                    <span className="text-on-surface-variant print:text-neutral-800">
                      — HF {item.kind} · {item.task} · {item.stats}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-1.5">
            <h3 className="font-label text-[11px] uppercase tracking-[0.8px] font-semibold text-on-surface border-b border-outline-variant pb-0.5 print:text-black print:border-neutral-400">
              Certifications &amp; Reading
            </h3>
            <ul className="flex flex-col gap-1">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.id} className="grid grid-cols-[78px_1fr] gap-3 items-baseline">
                  <span className="font-mono text-[10.5px] text-on-surface-variant tabular-nums print:text-neutral-700">
                    {cert.issued}
                  </span>
                  <span className="text-pretty">
                    <strong className="font-semibold text-on-surface print:text-black">
                      {cert.title}
                    </strong>{' '}
                    <span className="text-on-surface-variant print:text-neutral-800">
                      — {cert.issuer} · ID {cert.credentialId}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-on-surface-variant text-pretty pt-0.5 print:text-neutral-800">
              <strong className="font-semibold text-on-surface print:text-black">
                Foundational Papers &amp; Books:
              </strong>{' '}
              {FOUNDATIONAL_PAPERS.map((f) => `${f.title} (${f.year})`).join(' · ')}
            </p>
            <p className="text-on-surface-variant text-pretty print:text-neutral-800">
              <strong className="font-semibold text-on-surface print:text-black">Reading:</strong>{' '}
              {READING.map((r) => r.title).join(' · ')}
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
