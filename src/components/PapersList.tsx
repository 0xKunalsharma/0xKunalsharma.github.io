import { Link } from 'react-router-dom';
import { PAPERS, ResearchPaper } from '../data/portfolio';

interface PapersListProps {
  /** Show only the first N papers (homepage teaser). Omit for all. */
  limit?: number;
  onOpenPreview?: (paper: ResearchPaper, tab: 'copy' | 'embed') => void;
  onCopyBibtex?: (id: string, bibtex: string) => void;
  copiedPaperId?: string | null;
  showLegend?: boolean;
}

export const PAPER_STATUS_LEGEND = (
  <p className="font-body text-sm leading-relaxed text-on-surface-variant">
    Status labels are literal: <em>sprint report</em> means Apart Research participant work with
    posted reviews, not a peer-reviewed publication; <em>pre-registered</em> means the decision
    gates were committed before any run, and the deposit says how many runs exist.
  </p>
);

/** The papers list, extracted so the homepage can show a subset and /papers the whole record. */
export function PapersList({
  limit,
  onOpenPreview,
  onCopyBibtex,
  copiedPaperId,
  showLegend = true,
}: PapersListProps) {
  const papers = typeof limit === 'number' ? PAPERS.slice(0, limit) : PAPERS;

  return (
    <div className="flex flex-col gap-6">
      {showLegend && PAPER_STATUS_LEGEND}
      <ol className="flex flex-col gap-6">
        {papers.map((paper) => (
          <li key={paper.id} className="grid grid-cols-[28px_1fr] gap-4 items-baseline">
            <span className="font-label text-xs text-on-surface-variant tabular-nums">
              {paper.index}
            </span>
            <div className="flex flex-col gap-1.5">
              <p className="font-body text-base leading-[26px] text-on-surface text-pretty">
                <Link
                  to={`/paper/${paper.id}`}
                  className="font-semibold underline underline-offset-4 decoration-outline hover:decoration-accent transition-colors duration-100 ease-out"
                >
                  {paper.title}
                </Link>
                <span className="text-on-surface-variant"> — {paper.summary}</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-label text-xs text-on-surface-variant tabular-nums">
                <span>{paper.meta}</span>
                <a
                  href={paper.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                >
                  Source ↗
                </a>
                {onOpenPreview && (
                  <button
                    type="button"
                    onClick={() => onOpenPreview(paper, 'copy')}
                    className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                    title="View summary with key findings and data"
                  >
                    View summary
                  </button>
                )}
                {paper.embedUrl && onOpenPreview && (
                  <button
                    type="button"
                    onClick={() => onOpenPreview(paper, 'embed')}
                    className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                    title="Embed preview from external site"
                  >
                    Embed preview
                  </button>
                )}
                {onCopyBibtex && (
                  <button
                    type="button"
                    onClick={() => onCopyBibtex(paper.id, paper.bibtex)}
                    className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                  >
                    {copiedPaperId === paper.id ? 'BibTeX copied ✓' : 'Copy BibTeX'}
                  </button>
                )}
                {paper.links?.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
