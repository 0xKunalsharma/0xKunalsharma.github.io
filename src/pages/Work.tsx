import { Link } from 'react-router-dom';
import { EXPERIENCE, KAGGLE_COMPETITIONS } from '../data/portfolio';
import { WorkList } from '../components/WorkList';

export function Work() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <header className="border-b border-outline-variant">
        <div className="max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="font-label text-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            ← Back
          </Link>
          <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
            Work
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
              {EXPERIENCE.length} role{EXPERIENCE.length === 1 ? '' : 's'} · {KAGGLE_COMPETITIONS.length} competitions
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
              Work &amp; Competitions
            </h1>
            <p className="font-body text-lg leading-relaxed text-on-surface-variant">
              Contract and research work, plus every Kaggle result I have, ranked or not. The
              competition numbers are the ones you can check in a minute; the contract work is the
              part that needs a reference call.
            </p>
          </div>

          <section className="border-t border-outline-variant pt-6">
            <WorkList />
          </section>
        </div>
      </main>
    </div>
  );
}
