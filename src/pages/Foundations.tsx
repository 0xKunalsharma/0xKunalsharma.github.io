import { Link } from 'react-router-dom';
import { FOUNDATIONAL_PAPERS } from '../data/portfolio';
import { PixelPaperIcon } from '../components/PixelMotifs';

export function Foundations() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Header */}
      <header className="border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="font-label text-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            ← Back
          </Link>
          <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
            Foundations
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col gap-8">
          {/* Title Block */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <PixelPaperIcon className="w-5 h-5" />
              <span className="font-label text-xs uppercase tracking-wider">Foundational Papers</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
              Core Reading
            </h1>
            <p className="font-body text-lg leading-relaxed text-on-surface-variant">
              Papers that shaped the approach to ML research and interpretability.
            </p>
          </div>

          {/* Papers List */}
          <div className="flex flex-col gap-6">
            {FOUNDATIONAL_PAPERS.map((paper, idx) => (
              <article
                key={paper.id}
                className="border-t border-outline-variant pt-6 first:border-t-0 first:pt-0"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-tertiary font-label text-xs uppercase tracking-wider">
                    <span>{paper.year}</span>
                    {paper.venue && (
                      <>
                        <span className="text-on-surface-variant">·</span>
                        <span>{paper.venue}</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-xl font-semibold text-on-surface">
                    {paper.title}
                  </h2>
                  <p className="font-body text-base text-on-surface-variant">
                    {paper.authors}
                  </p>
                  <p className="font-body text-base leading-relaxed text-on-surface">
                    {paper.note}
                  </p>
                  <a
                    href={paper.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-sm text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface w-fit transition-colors duration-100 ease-out"
                  >
                    Read paper ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-outline-variant mt-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 text-center">
          <p className="font-label text-xs text-on-surface-variant">
            ML Notes & Experiments
          </p>
        </div>
      </footer>
    </div>
  );
}
