import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CERTIFICATIONS,
  EXPERIENCE,
  FOUNDATIONAL_PAPERS,
  HUGGING_FACE_ARTIFACTS,
  KAGGLE_COMPETITIONS,
  PAPERS,
  PROJECTS,
  READING,
  ProjectEntry,
  ResearchPaper,
} from '../data/portfolio';
import { PixelHorizonBar } from './PixelMotifs';

type SearchResult =
  | { kind: 'experience'; id: string; title: string; subtitle: string; meta: string; href: string }
  | { kind: 'paper'; id: string; title: string; subtitle: string; meta: string; item: ResearchPaper }
  | { kind: 'project'; id: string; title: string; subtitle: string; meta: string; item: ProjectEntry }
  | { kind: 'hf'; id: string; title: string; subtitle: string; meta: string; href: string }
  | { kind: 'kaggle'; id: string; title: string; subtitle: string; meta: string; href: string }
  | { kind: 'foundation'; id: string; title: string; subtitle: string; meta: string; href: string }
  | { kind: 'reading'; id: string; title: string; subtitle: string; meta: string; href?: string }
  | { kind: 'certification'; id: string; title: string; subtitle: string; meta: string; href: string };

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectPaper: (paper: ResearchPaper) => void;
  onSelectProject: (project: ProjectEntry) => void;
  onJumpToSection: (sectionId: string) => void;
}

const KIND_LABELS: Record<SearchResult['kind'], string> = {
  experience: 'Work',
  paper: 'Paper',
  project: 'Project',
  hf: 'Hugging Face',
  kaggle: 'Competition',
  foundation: 'Classics',
  reading: 'Reading',
  certification: 'Certification',
};

export function SearchModal({
  open,
  onClose,
  onSelectPaper,
  onSelectProject,
  onJumpToSection,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const allEntries = useMemo<SearchResult[]>(() => {
    const experience: SearchResult[] = EXPERIENCE.map((e) => ({
      kind: 'experience',
      id: `experience-${e.id}`,
      title: e.title,
      subtitle: e.summary,
      meta: e.meta,
      href: '#work',
    }));
    const papers: SearchResult[] = PAPERS.map((p) => ({
      kind: 'paper',
      id: `paper-${p.id}`,
      title: p.title,
      subtitle: p.summary,
      meta: p.meta,
      item: p,
    }));
    const projects: SearchResult[] = PROJECTS.map((p) => ({
      kind: 'project',
      id: `project-${p.id}`,
      title: p.title,
      subtitle: p.summary,
      meta: `${p.timeframe} · ${p.categoryLabel}`,
      item: p,
    }));
    const kaggle: SearchResult[] = KAGGLE_COMPETITIONS.map((c) => ({
      kind: 'kaggle',
      id: `kaggle-${c.id}`,
      title: c.title,
      subtitle: [c.summary, c.note].filter(Boolean).join(' '),
      meta:
        c.rank != null && c.teams != null
          ? `${c.period} · Rank ${c.rank.toLocaleString()} / ${c.teams.toLocaleString()}`
          : c.rankLabel
            ? `${c.period} · ${c.rankLabel} ${c.statusLabel ?? ''}`.trim()
            : `${c.period} · ${c.track} · ${c.statusLabel ?? 'Completed'}`,
      href: '#work',
    }));
    const hf: SearchResult[] = HUGGING_FACE_ARTIFACTS.map((item) => ({
      kind: 'hf',
      id: item.id,
      title: item.name,
      subtitle: `${item.kind} ${item.task} ${item.stats}`,
      meta: `${item.kind} · ${item.task} · ${item.stats} · ${item.updated}`,
      href: '#projects',
    }));
    const foundations: SearchResult[] = FOUNDATIONAL_PAPERS.map((f) => ({
      kind: 'foundation',
      id: `foundation-${f.id}`,
      title: f.title,
      subtitle: `${f.authors} ${f.note}`,
      meta: `${f.authors} · ${f.year} · ${f.venue}`,
      href: '#foundations',
    }));
    const reading: SearchResult[] = READING.map((r) => ({
      kind: 'reading',
      id: `reading-${r.id}`,
      title: r.title,
      subtitle: r.note,
      meta: r.repoHref ? 'With JAX repo' : 'Reference',
      href: '#reading',
    }));
    const certs: SearchResult[] = CERTIFICATIONS.map((c) => ({
      kind: 'certification',
      id: `cert-${c.id}`,
      title: c.title,
      subtitle: `${c.issuer} ${c.detail} ${c.credentialId}`,
      meta: `${c.issuer} · Issued ${c.issued} · ID ${c.credentialId}`,
      href: '#reading',
    }));
    return [...experience, ...papers, ...projects, ...hf, ...kaggle, ...foundations, ...reading, ...certs];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 10);
    return allEntries.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.subtitle.toLowerCase().includes(q) ||
        e.meta.toLowerCase().includes(q) ||
        KIND_LABELS[e.kind].toLowerCase().includes(q)
    );
  }, [allEntries, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const activate = (entry: SearchResult) => {
    onClose();
    if (entry.kind === 'experience' || entry.kind === 'kaggle') {
      onJumpToSection('work');
    } else if (entry.kind === 'hf') {
      onJumpToSection('projects');
    } else if (entry.kind === 'paper') {
      onSelectPaper(entry.item);
    } else if (entry.kind === 'project') {
      onSelectProject(entry.item);
    } else if (entry.kind === 'foundation') {
      onJumpToSection('foundations');
    } else {
      onJumpToSection('reading');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      activate(results[activeIndex]);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search notebook entries"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-on-surface/40 backdrop-blur-[1px]"
    >
      <div
        onKeyDown={handleKeyDown}
        className="w-full max-w-xl bg-surface text-on-surface border border-on-surface rounded overflow-hidden flex flex-col max-h-[72vh]"
      >
        <PixelHorizonBar />
        <div className="flex items-center gap-3 px-4 py-3 border-b border-outline-variant">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search papers, projects, work, competitions, reading…"
            aria-label="Search papers, projects, work, competitions, and reading list"
            className="w-full bg-transparent text-on-surface placeholder:text-on-surface-variant font-body text-[15px] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="font-label text-[11px] text-on-surface-variant hover:text-on-surface border border-outline-variant rounded-sm px-1.5 py-0.5 cursor-pointer shrink-0"
          >
            Esc
          </button>
        </div>

        <ul role="listbox" className="overflow-y-auto divide-y divide-outline-variant/60">
          {results.length === 0 ? (
            <li className="px-4 py-6 text-center font-label text-xs text-on-surface-variant">
              No matching entries for &ldquo;{query}&rdquo;.
            </li>
          ) : (
            results.map((entry, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={entry.id} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => activate(entry)}
                    className={`w-full text-left px-4 py-3 flex flex-col gap-0.5 cursor-pointer transition-colors duration-75 ${
                      active ? 'bg-surface-container' : 'hover:bg-surface-low'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-body text-[15px] leading-[21px] font-semibold text-on-surface truncate">
                        {entry.title}
                      </span>
                      <span className="font-label text-[11px] text-on-surface-variant shrink-0">
                        {KIND_LABELS[entry.kind]}
                      </span>
                    </div>
                    <span className="font-label text-xs text-on-surface-variant truncate">
                      {entry.meta}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="px-4 py-2 border-t border-outline-variant bg-surface-low/60 flex items-center justify-between font-label text-[11px] text-on-surface-variant">
          <span>↑ ↓ navigate · Enter open</span>
          <span className="tabular-nums">{results.length} shown</span>
        </div>
      </div>
    </div>
  );
}
