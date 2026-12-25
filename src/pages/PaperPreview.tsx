import { useParams, Link } from 'react-router-dom';
import { PAPERS } from '../data/portfolio';
import { PixelPaperIcon } from '../components/PixelMotifs';

export function PaperPreview() {
  const { paperId } = useParams<{ paperId: string }>();
  const paper = PAPERS.find((p) => p.id === paperId);

  if (!paper) {
    return (
      <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center">
        <div className="text-center max-w-md px-8">
          <h1 className="font-display text-2xl font-bold mb-4">Paper not found</h1>
          <p className="font-body text-on-surface-variant mb-6">
            The paper you're looking for doesn't exist or has been moved.
          </p>
          <Link
            to="/"
            className="font-label text-sm text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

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
            Paper Preview
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12">
        <article className="flex flex-col gap-8">
          {/* Title Block */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <PixelPaperIcon className="w-5 h-5" />
              <span className="font-label text-xs uppercase tracking-wider">{paper.meta}</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
              {paper.title}
            </h1>
            <a
              href={paper.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-tertiary underline underline-offset-4 decoration-outline hover:decoration-on-surface"
            >
              {paper.href} ↗
            </a>
          </div>

          {/* Summary */}
          <section className="border-t border-outline-variant pt-6">
            <h2 className="font-label text-xs uppercase tracking-wider text-on-surface mb-3">
              Summary
            </h2>
            <p className="font-body text-lg leading-relaxed text-on-surface">
              {paper.summary}
            </p>
          </section>

          {/* Key Findings / Hosted Copy */}
          {paper.hostedCopy?.sections && paper.hostedCopy.sections.length > 0 && (
            <section className="border-t border-outline-variant pt-6">
              <h2 className="font-label text-xs uppercase tracking-wider text-on-surface mb-4">
                Key Findings
              </h2>
              <div className="flex flex-col gap-6">
                {paper.hostedCopy.sections.map((section, idx) => (
                  <div key={idx} className="flex flex-col gap-2">
                    {section.heading && (
                      <h3 className="font-label text-sm font-semibold text-on-surface">
                        {section.heading}
                      </h3>
                    )}
                    {section.body && (
                      <p className="font-body text-base leading-relaxed text-on-surface-variant">
                        {section.body}
                      </p>
                    )}
                    {section.table && (
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b border-outline-variant">
                              {section.table.headers.map((header, i) => (
                                <th
                                  key={i}
                                  className="text-left py-2 pr-4 font-label text-xs uppercase tracking-wider text-on-surface-variant"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.table.rows.map((row, i) => (
                              <tr key={i} className="border-b border-outline-variant/50">
                                {row.map((cell, j) => (
                                  <td key={j} className="py-2 pr-4 font-body text-on-surface">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* BibTeX */}
          {paper.bibtex && (
            <section className="border-t border-outline-variant pt-6">
              <h2 className="font-label text-xs uppercase tracking-wider text-on-surface mb-3">
                BibTeX
              </h2>
              <pre className="font-mono text-xs bg-surface-container p-4 rounded overflow-x-auto text-on-surface-variant">
                {paper.bibtex}
              </pre>
            </section>
          )}

          {/* Links */}
          {paper.links && paper.links.length > 0 && (
            <section className="border-t border-outline-variant pt-6">
              <h2 className="font-label text-xs uppercase tracking-wider text-on-surface mb-3">
                Related Links
              </h2>
              <ul className="flex flex-wrap gap-3">
                {paper.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-label text-sm text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface"
                    >
                      {link.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>

      {/* Footer */}
      <footer className="border-t border-outline-variant mt-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 text-center">
          <p className="font-label text-xs text-on-surface-variant">
            {paper.hostedCopy?.subtitle || 'ML Notes & Experiments'}
          </p>
        </div>
      </footer>
    </div>
  );
}
