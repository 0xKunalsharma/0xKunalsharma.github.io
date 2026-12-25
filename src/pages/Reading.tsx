import { Link } from 'react-router-dom';
import { READING } from '../data/portfolio';
import { PixelBookIcon } from '../components/PixelMotifs';

export function Reading() {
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
            Reading List
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col gap-8">
          {/* Title Block */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <PixelBookIcon className="w-5 h-5" />
              <span className="font-label text-xs uppercase tracking-wider">Reading List</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
              Books & Courses
            </h1>
            <p className="font-body text-lg leading-relaxed text-on-surface-variant">
              Core texts and implementations that built the foundation.
            </p>
          </div>

          {/* Reading List */}
          <div className="flex flex-col gap-6">
            {READING.map((book, idx) => (
              <article
                key={book.id}
                className="border-t border-outline-variant pt-6 first:border-t-0 first:pt-0"
              >
                <div className="flex flex-col gap-2">
                  <h2 className="font-display text-xl font-semibold text-on-surface">
                    {book.title}
                  </h2>
                  <p className="font-body text-base leading-relaxed text-on-surface">
                    {book.note}
                  </p>
                  {book.repoHref && (
                    <a
                      href={book.repoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-label text-sm text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface w-fit transition-colors duration-100 ease-out"
                    >
                      View JAX implementations ↗
                    </a>
                  )}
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
