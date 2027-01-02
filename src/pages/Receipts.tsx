import { Link } from 'react-router-dom';

/**
 * Receipts — the compute ledger.
 *
 * Deliberately boring and verifiable: every figure here comes from a bill, a
 * grant email, or the machine itself. If a number can't be backed by a
 * screenshot, it doesn't belong on this page.
 */
export function Receipts() {
  const machine = [
    ['Laptop', 'one ageing Dell, bought second-hand in 2026 with my own money — the plan was a ThinkPad, the outcome was this'],
    ['GPU', 'none — integrated graphics only'],
    ['OS', 'Linux'],
  ];

  const rented = [
    ['$25.00', 'Runpod credit granted by the OpenAI Parameter Golf challenge (participant credit request, March 2026)'],
    ['$20.29', 'Spent 2026-03-27 on GPU cloud — roughly an hour of 8×H100-class time'],
    ['$0.87', 'Two other sessions on the same grant (2026-03-22 and 2026-05-29)'],
    ['Colab Pro', 'the one subscription I actually pay for — it is what made the CPU-only laptop survivable'],
    ['$0', 'Kaggle free tier, Hugging Face and borrowed hands for everything else'],
  ];

  const grants = [
    ['$1,000', 'AdaptionLabs platform credits from Apart Research sprint participation — the compute behind the swarm experiments and the 1,000-row AFT corpus'],
  ];

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <header className="border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="font-label text-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            ← Back
          </Link>
          <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
            Receipts
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
              Compute Ledger
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
              What this cost
            </h1>
            <p className="font-body text-lg leading-relaxed text-on-surface-variant">
              Every experiment on this site ran either on the machine below or on rented time
              paid for by someone's grant. No cluster, no lab: two sprint grants and about
              twenty dollars.
            </p>
          </div>

          <section className="border-t border-outline-variant pt-6">
            <h2 className="font-label text-xs uppercase tracking-wider text-on-surface mb-4">
              The machine
            </h2>
            <dl className="flex flex-col gap-3">
              {machine.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[110px_1fr] gap-4 items-baseline">
                  <dt className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
                    {k}
                  </dt>
                  <dd className="font-body text-base text-on-surface tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="font-body text-sm leading-relaxed text-on-surface-variant mt-4">
              CPU-only. Anything that needed a GPU was rented, borrowed from a free tier, or
              ran small enough not to need one. Exact hardware is left out on purpose: a specific
              model, CPU, GPU and distro together are a fingerprint, and the number that matters
              here is the budget, not the box.
            </p>
          </section>

          <section className="border-t border-outline-variant pt-6">
            <h2 className="font-label text-xs uppercase tracking-wider text-on-surface mb-4">
              The rented time
            </h2>
            <dl className="flex flex-col gap-3">
              {rented.map(([amt, what]) => (
                <div key={what} className="grid grid-cols-[80px_1fr] gap-4 items-baseline">
                  <dt className="font-body text-base text-on-surface tabular-nums">{amt}</dt>
                  <dd className="font-body text-base leading-relaxed text-on-surface-variant">
                    {what}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="border-t border-outline-variant pt-6">
            <h2 className="font-label text-xs uppercase tracking-wider text-on-surface mb-4">
              The grants
            </h2>
            <dl className="flex flex-col gap-3">
              {grants.map(([amt, what]) => (
                <div key={what} className="grid grid-cols-[80px_1fr] gap-4 items-baseline">
                  <dt className="font-body text-base text-on-surface tabular-nums">{amt}</dt>
                  <dd className="font-body text-base leading-relaxed text-on-surface-variant">
                    {what}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="font-body text-sm leading-relaxed text-on-surface-variant mt-4">
              Credits, not cash — they buy platform time, not rent. None of this would exist
              without two Apart Research sprints handing out compute to whoever showed up.
            </p>
            <p className="font-body text-sm leading-relaxed text-on-surface-variant mt-3">
              The rest was scavenged. Free tiers, a student subscription, credits that came from
              asking people directly, and one generous stranger&apos;s idle GPU. Asking works far more
              often than it should, which is either encouraging or evidence that the compute
              shortage is mostly a distribution problem.
            </p>
          </section>

          <section className="border-t border-outline-variant pt-6">
            <h2 className="font-label text-xs uppercase tracking-wider text-on-surface mb-4">
              What the money bought
            </h2>
            <p className="font-body text-base leading-relaxed text-on-surface-variant">
              One reproduction attempt of the then-SOTA 2048-context record in the Parameter Golf
              challenge. The attempt is worth describing plainly: the submitted files were the
              challenge&apos;s own reference record rather than my run&apos;s output, the pull request
              was unmerged and has since been closed, and the log from the rented run was not
              kept. Half a result and a whole lesson, for twenty dollars of someone else&apos;s
              grant money.
            </p>
          </section>

          <section className="border-t border-outline-variant pt-6">
            <h2 className="font-label text-xs uppercase tracking-wider text-on-surface mb-4">
              What came back
            </h2>
            <p className="font-body text-base leading-relaxed text-on-surface-variant">
              <span className="tabular-nums">1</span> correction accepted upstream — the ScienceQA
              leaderboard, December 2026. 26 of its 109 rows reported subset scores as all-question
              averages, so a full-test score sat in the same column as an image-only one; the
              maintainers changed the table within three days of the issue and moved the image
              results into their own column.{' '}
              <a
                href="https://github.com/lupantech/ScienceQA/issues/24"
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-accent transition-colors duration-100 ease-out"
              >
                issue #24 ↗
              </a>
            </p>
            <p className="font-body text-sm leading-relaxed text-on-surface-variant mt-3">
              One is not a record. It is, however, the only entry here that cost nothing but a
              careful read, and the only one where someone else had to change something.
            </p>
          </section>

          <section className="border-t border-outline-variant pt-6">
            <h2 className="font-label text-xs uppercase tracking-wider text-on-surface mb-4">
              Out of pocket
            </h2>
            <p className="font-body text-lg leading-relaxed text-on-surface">
              About <span className="tabular-nums">$20</span> — and not my $20.
            </p>
            <p className="font-body text-sm leading-relaxed text-on-surface-variant mt-3">
              If a number here matters to you, ask for the screenshot. I keep them.
            </p>
          </section>

          <p className="font-label text-xs uppercase tracking-wider text-on-surface-variant border-t border-outline-variant pt-6">
            Last verified 2026-12-27
          </p>
        </div>
      </main>
    </div>
  );
}
