import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PAPERS } from '../data/portfolio';
import { PapersList } from '../components/PapersList';
import { WorkPreviewModal, WorkPreviewTarget } from '../components/WorkPreviewModal';

export function Papers() {
  const [previewTarget, setPreviewTarget] = useState<WorkPreviewTarget | null>(null);
  const [copiedPaperId, setCopiedPaperId] = useState<string | null>(null);

  const handleCopyBibtex = async (id: string, bibtex: string) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedPaperId(id);
      window.setTimeout(() => setCopiedPaperId(null), 2000);
    } catch {
      setCopiedPaperId(null);
    }
  };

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
            Papers
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
              {PAPERS.length} entries · every one with a DOI
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
              Writing &amp; Research
            </h1>
            <p className="font-body text-lg leading-relaxed text-on-surface-variant">
              Everything I have deposited, with its review state attached. Nothing here is
              peer-reviewed; three of the five carry public reviewer feedback and one is a
              pre-registered design with zero runs at deposit.
            </p>
          </div>

          <section className="border-t border-outline-variant pt-6">
            <PapersList
              onOpenPreview={(paper, tab) =>
                setPreviewTarget({ kind: 'paper', item: paper, initialTab: tab })
              }
              onCopyBibtex={handleCopyBibtex}
              copiedPaperId={copiedPaperId}
            />
          </section>
        </div>
      </main>

      <WorkPreviewModal target={previewTarget} onClose={() => setPreviewTarget(null)} />
    </div>
  );
}
