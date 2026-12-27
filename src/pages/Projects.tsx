import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, PAPERS, ProjectCategory } from '../data/portfolio';
import { ProjectsList } from '../components/ProjectsList';
import { WorkPreviewModal, WorkPreviewTarget } from '../components/WorkPreviewModal';

export function Projects() {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [previewTarget, setPreviewTarget] = useState<WorkPreviewTarget | null>(null);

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
            Projects
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
              {PROJECTS.length} entries
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
              Projects
            </h1>
            <p className="font-body text-lg leading-relaxed text-on-surface-variant">
              Everything public, including the ones that are exercises rather than products.
              Filter by kind, or open a summary for the numbers behind an entry.
            </p>
          </div>

          <section className="border-t border-outline-variant pt-6">
            <ProjectsList
              category={category}
              onCategoryChange={setCategory}
              onOpenProject={(project, tab) =>
                setPreviewTarget({ kind: 'project', item: project, initialTab: tab })
              }
              onOpenPaper={(paperId) => {
                const paper = PAPERS.find((p) => p.id === paperId);
                if (paper) setPreviewTarget({ kind: 'paper', item: paper, initialTab: 'copy' });
              }}
            />
          </section>
        </div>
      </main>

      <WorkPreviewModal target={previewTarget} onClose={() => setPreviewTarget(null)} />
    </div>
  );
}
