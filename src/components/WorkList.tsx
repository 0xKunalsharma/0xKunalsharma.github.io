import { EXPERIENCE, KAGGLE_COMPETITIONS, PROFILE } from '../data/portfolio';

interface WorkListProps {
  /** Show only the first N experience entries (homepage teaser). Omit for all. */
  limit?: number;
  showCompetitions?: boolean;
}

/**
 * Work & competitions, extracted so the homepage can keep a short teaser while
 * /work carries the full record.
 */
export function WorkList({ limit, showCompetitions = true }: WorkListProps) {
  const experience = typeof limit === 'number' ? EXPERIENCE.slice(0, limit) : EXPERIENCE;

  return (
    <div className="flex flex-col gap-5">
      <ul className="divide-y divide-outline-variant/60">
        {experience.map((entry) => (
          <li
            key={entry.id}
            className="py-2 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[88px_1fr] gap-1 sm:gap-4 items-baseline"
          >
            <span className="font-mono text-[11px] text-on-surface-variant tabular-nums whitespace-nowrap">
              {entry.period}
            </span>
            <div className="flex flex-col gap-1">
              <p className="font-body text-[15px] leading-[24px] text-on-surface text-pretty">
                <span className="font-semibold">{entry.title}</span>
                <span className="text-on-surface-variant"> — {entry.summary}</span>
              </p>
              <p className="font-label text-xs text-on-surface-variant">{entry.meta}</p>
            </div>
          </li>
        ))}
      </ul>

      {showCompetitions && (
        <div className="flex flex-col gap-2.5 border-t border-outline-variant pt-5">
          <p className="font-label text-xs text-on-surface-variant tabular-nums">
            {PROFILE.kaggleHandle} · {PROFILE.kaggleStats} ·{' '}
            <a
              href={PROFILE.kaggleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent whitespace-nowrap transition-colors duration-100 ease-out"
            >
              Profile ↗
            </a>
          </p>

          <div className="flex flex-col gap-3">
            {KAGGLE_COMPETITIONS.map((comp) => {
              const hasRank = comp.rank != null && comp.teams != null;
              const topPct = hasRank ? Math.ceil((comp.rank! / comp.teams!) * 100) : null;
              return (
                <div
                  key={comp.id}
                  className="border border-outline-variant rounded p-3.5 flex flex-col gap-2 bg-surface-low/30"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="font-body text-[15px] leading-[21px] font-semibold text-on-surface">
                        {comp.href ? (
                          <a
                            href={comp.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-4 decoration-outline hover:decoration-accent transition-colors duration-100 ease-out"
                          >
                            {comp.title} ↗
                          </a>
                        ) : (
                          comp.title
                        )}
                      </span>
                      <span className="font-label text-xs leading-[17px] text-on-surface-variant">
                        {comp.summary}
                        {comp.repoHref && (
                          <>
                            {' '}
                            <a
                              href={comp.repoHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent whitespace-nowrap"
                            >
                              Repo ↗
                            </a>
                          </>
                        )}
                      </span>
                      {comp.note && (
                        <span className="font-body italic text-[13px] leading-[18px] text-on-surface/80 pt-0.5 text-pretty">
                          {comp.note}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 sm:gap-1 shrink-0">
                      <span className="font-label text-xs text-on-surface-variant whitespace-nowrap">
                        {comp.track} ·{' '}
                        <span className="font-mono text-[11px] tabular-nums">{comp.period}</span>
                      </span>
                      <div className="text-right">
                        <span className="font-mono text-[12px] text-on-surface whitespace-nowrap tabular-nums">
                          {hasRank
                            ? `${comp.rank!.toLocaleString()} / ${comp.teams!.toLocaleString()}`
                            : (comp.rankLabel ?? '—')}
                        </span>
                        <span className="font-mono text-[12px] text-on-surface-variant whitespace-nowrap tabular-nums block">
                          {topPct != null ? `Top ${topPct}%` : (comp.statusLabel ?? 'Completed')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
