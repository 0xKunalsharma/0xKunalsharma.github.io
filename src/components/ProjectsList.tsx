import { PROJECTS, HUGGING_FACE_ARTIFACTS, PAPERS, PROFILE, ProjectEntry, ProjectCategory } from '../data/portfolio';

const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'models', label: 'Models & Training' },
  { id: 'benchmarks', label: 'Benchmarks & Safety' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'fundamentals', label: 'Fundamentals in JAX' },
];

interface ProjectsListProps {
  category?: ProjectCategory;
  onCategoryChange?: (category: ProjectCategory) => void;
  onOpenProject: (project: ProjectEntry, tab: 'copy' | 'embed') => void;
  onOpenPaper?: (paperId: string) => void;
  /** Show only the first N projects (homepage teaser). Omit for the full list. */
  limit?: number;
  showFilters?: boolean;
  showHuggingFace?: boolean;
}

/**
 * The projects list itself, extracted so the homepage can show a teaser while
 * /projects carries the full, filterable set. Same markup in both places.
 */
export function ProjectsList({
  category = 'all',
  onCategoryChange,
  onOpenProject,
  onOpenPaper,
  limit,
  showFilters = true,
  showHuggingFace = true,
}: ProjectsListProps) {
  const all = category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category);
  const visible = typeof limit === 'number' ? all.slice(0, limit) : all;

  return (
    <div className="flex flex-col gap-5">
      {showFilters && onCategoryChange && (
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-surface-container rounded self-start"
        >
          {PROJECT_FILTERS.map((filter) => {
            const active = category === filter.id;
            const count =
              filter.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === filter.id).length;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => onCategoryChange(filter.id)}
                className={`px-3 py-1 font-label text-xs rounded-sm transition-colors duration-100 ease-out cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                  active
                    ? 'bg-surface text-on-surface font-medium'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {filter.label} ({count})
              </button>
            );
          })}
        </div>
      )}

      <ol className="flex flex-col gap-5">
        {visible.map((project, idx) => (
          <li key={project.id} className="grid grid-cols-[28px_1fr] gap-4 items-baseline">
            <span className="font-label text-xs text-on-surface-variant tabular-nums">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-1.5">
              <p className="font-body text-base leading-[26px] text-on-surface text-pretty">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4 decoration-outline hover:decoration-accent transition-colors duration-100 ease-out"
                >
                  {project.title} ↗
                </a>
                <span className="text-on-surface-variant"> — {project.summary}</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-label text-xs text-on-surface-variant tabular-nums">
                <span>
                  <span className="text-on-surface font-mono text-[11px]">{project.timeframe}</span>{' '}
                  · {project.categoryLabel}
                  {project.meta ? ` · ${project.meta}` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenProject(project, 'copy')}
                  className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                  title="View summary with key findings and data"
                >
                  View summary
                </button>
                {project.embedUrl && (
                  <button
                    type="button"
                    onClick={() => onOpenProject(project, 'embed')}
                    className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                    title="Embed preview from external site"
                  >
                    Embed preview
                  </button>
                )}
                {project.links?.map((link) => (
                  <a
                    key={link.label}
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

      {showHuggingFace && (
        <div className="border-t border-outline-variant pt-5 flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-label text-xs uppercase tracking-[0.6px] font-medium text-on-surface">
                Hugging Face
              </h3>
              <a
                href={PROFILE.huggingfaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent whitespace-nowrap transition-colors duration-100 ease-out"
              >
                {PROFILE.huggingfaceHandle} ↗
              </a>
            </div>
            <p className="font-body italic text-[14px] leading-[21px] text-on-surface-variant text-pretty">
              {PROFILE.huggingfaceBio}
            </p>
          </div>
          <ul className="divide-y divide-outline-variant/60">
            {HUGGING_FACE_ARTIFACTS.map((item) => {
              const relatedPaper = item.relatedPaperId
                ? PAPERS.find((p) => p.id === item.relatedPaperId)
                : undefined;
              return (
                <li
                  key={item.id}
                  className="py-2 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[13px] leading-[20px] font-medium text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent truncate transition-colors duration-100 ease-out"
                    >
                      {item.name} ↗
                    </a>
                    <span className="font-label text-xs text-on-surface-variant tabular-nums">
                      {item.task} · {item.stats} · {item.updated}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
                    {relatedPaper && onOpenPaper && (
                      <button
                        type="button"
                        onClick={() => onOpenPaper(relatedPaper.id)}
                        className="font-label text-[11px] text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent cursor-pointer transition-colors duration-100 ease-out"
                      >
                        Paper
                      </button>
                    )}
                    <span className="font-label text-[11px] text-on-surface-variant">
                      {item.kind}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
