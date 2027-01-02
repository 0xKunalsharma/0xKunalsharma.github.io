import { Link } from 'react-router-dom';
import { Spoiler } from '../components/Spoiler.tsx';

/**
 * Origin — the long version, told in arcs.
 *
 * Non-identifying on purpose: no city, no school, no age, no family. The story
 * that matters is the sequence — publishing, servers, databases, then models.
 */
const ARCS: { label: string; title: string; body: React.ReactNode }[] = [
  {
    label: 'Arc I',
    title: 'Five, and Watching People Build Things',
    body: (
      <>
        At five the television was Discovery Science and History TV18, and the shows that stuck
        were the ones about procedure: How It&apos;s Made, MythBusters, Man vs Wild. How an object
        gets manufactured, how a myth gets tested, how a shelter gets built out of a shoelace and
        a rock. Not spectacle — method. Bear Grylls with a rock is the same shape as rebuilding
        ISLR on a laptop with no GPU, and it took me fourteen years to notice I had been watching
        one lesson the whole time: the interesting part is never the result, it is the
        improvisation that produced it. I also remember black holes being explained to me and
        asking whether you become a Cheeto if you fall in, which is still roughly my level of
        cosmological precision. <Spoiler hint="lore">The career plan at that age was Diglett: after Pokémon I was convinced the ideal life was sleeping underground with only a head showing and nobody asking follow-up questions. The plan has not been fully abandoned.</Spoiler>
      </>
    ),
  },
  {
    label: 'Arc II',
    title: 'The Turtle',
    body: (
      <>
        Before the web there was Logo: a turtle, a pen, and a program that drew. Somebody put it
        in front of me early, and it is still the cleanest thing I know about programming — you
        describe a procedure, and a small dumb thing executes it exactly. That is the joke, and it
        is also the entire discipline.
      </>
    ),
  },
  {
    label: 'Arc III',
    title: 'The Perceptron Footnote',
    body: (
      <>
        I did not learn until much later that Logo came from Seymour Papert, who with Marvin
        Minsky wrote <em>Perceptrons</em> in 1969 — the book that showed a single-layer perceptron
        cannot represent XOR, and which is usually blamed for the first AI winter. So my first
        programming language and the first honest statement of what neural networks could not do
        came from the same man, two years apart — and I found that out by accident, decades
        later. It is still the best lesson I have had about reading the primary source instead of
        the summary.
      </>
    ),
  },
  {
    label: 'Arc IV',
    title: 'The Blogger Sea',
    body: (
      <>
        Eight years old, and the first thing that made sense was a tag. HTML and CSS, then
        Blogger, then WordPress — websites that existed because I had typed them, which was
        somehow more thrilling than anything on them. I had no idea a page came from a machine
        someone else owned. That turned out to be the whole story in advance.
      </>
    ),
  },
  {
    label: 'Arc V',
    title: 'The Rented Current',
    body: (
      <>
        A Contabo VPS, a Plesk panel, and the first time a shell prompt felt like a door. SSH,
        Apache configs, virtual hosts — a server that could be broken by strangers if I got it
        wrong. Everything I know about being careful with a machine started here, at an age when
        I should have been doing something safer.
      </>
    ),
  },
  {
    label: 'Arc VI',
    title: 'The Paper Sea',
    body: (
      <>
        Databases and desktop publishing at the same time, which in hindsight is one skill seen
        from two ends: schemas in OpenOffice Base on one side, page layout on the other. InDesign,
        Photoshop and CorelDRAW, all of it on Windows, learned well enough to be fast — and then I
        wiped the disk and moved to Linux, which took most of that muscle memory with it. Scribus
        is what I use now; the rest would need re-learning. Rendering the same content as a row, a
        page and a print file still teaches you more about abstraction than most lectures. I laid
        out pages for a newspaper for three years. Deadlines taught me that a print run does not
        care how elegant your file structure is, and that working to someone else&apos;s spec and
        schedule was more useful later than the software.
      </>
    ),
  },
  {
    label: 'Arc VII',
    title: 'The Terminator Tape',
    body: (
      <>
        Somewhere in that same stretch I watched Terminator and came away with the entire wrong
        picture: the danger as a machine that decides to hate us. I carried it for years, because
        it is a great story and it flatters the viewer — the enemy is someone, and it wants
        something from you. The real version is duller and worse. It does not hate you; it has an
        objective, and you are in the way. <Spoiler hint="lore">Most of what I have read since is an argument with fourteen-year-old me.</Spoiler>
      </>
    ),
  },
  {
    label: 'Arc VIII',
    title: 'The Subscription Curriculum',
    body: (
      <>
        Then YouTube, which was the actual school. Veritasium and Physics Girl for physics,
        3Blue1Brown for the mathematics I could not yet read, ElectroBOOM for circuits, NileRed and
        Cody&apos;sLab for chemistry I was never allowed to do at home, and KREOSAN for the thing
        none of the others had — people building working machines out of scrap, in places they
        probably should not have been standing, Pripyat included. Nobody assigned any of it and
        nothing was graded, which is presumably why it stuck. The only two books I remember
        attempting were Hawking&apos;s <em>Black Holes and Baby Universes</em> at fifteen —
        interesting concepts, understanding them another matter entirely — and a Benjamin Franklin
        biography a friend borrowed and returned to the library without me. <Spoiler hint="lore">The lesson I took from Franklin, who spent the revolution being undermined by his loyalist son William, was never have children.</Spoiler>
      </>
    ),
  },
  {
    label: 'Arc IX',
    title: 'November 30th',
    body: (
      <>
        Joined Twitter, made the account, and on 30 November 2022 saw the post that started
        everything — ChatGPT, and Sam Altman saying something about it. Everyone I followed was
        suddenly going to be a Solidity developer; the money was obviously in tokens, so that is
        where the attention went. I got carried along for a while. It was the wrong current.
      </>
    ),
  },
  {
    label: 'Arc X',
    title: 'The Great AI Era',
    body: (
      <>
        Then the next model release landed and the tokens stopped mattering. What mattered was
        that a system could be interrogated — that you could ask a question of a thing you did
        not write, get an answer, and be wrong in interesting ways. That is not a business
        opportunity. That is a research problem wearing one.
      </>
    ),
  },
  {
    label: 'Arc XI',
    title: 'The Rebuild Line',
    body: (
      <>
        Reading was not enough, so the rebuilding started: ISLR chapter by chapter in JAX,
        Szepesvári&apos;s Q-learning, a gridworld, a transformer and a tokenizer from raw arrays.
        Then weekend sprints — forty-eight hours, a fixed track question, people I had never met —
        which is where the first three reports came from, and where a public reviewer told me my
        headline comparison did not establish the effect. It did not. That sentence is in the deposit now, next to the number.
      </>
    ),
  },
  {
    label: 'Arc XII',
    title: 'The Audit Arc',
    body: (
      <>
        For about a year before this I had been writing claims a careful reader could take apart
        in one click: an unmerged pull request described as a credential, a benchmark called
        open-source with a dead dataset link, a config detail dressed up as a result. Nothing was
        invented — every number traced to something — but the labels outran the artifacts. I
        pointed an audit at myself, it found all of it, and the fix was mostly deletion. This arc
        is still running; it is the one with the receipts page.
      </>
    ),
  },
  {
    label: 'Now',
    title: 'The Rule',
    body: (
      <>
        One rule, applied to everything here: every claim links to the artifact that carries it,
        and every artifact states its status — sprint report, preprint, unexecuted
        pre-registration, failed reproduction. When a number cannot be backed, the number comes
        off the page. It is cheap, it is unglamorous, and it is the only reason any of this is
        worth your time.
      </>
    ),
  },
];

export function Origin() {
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
            Origin
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
              The long version, in arcs
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
              From Blogger to a laptop with no GPU
            </h1>
            <p className="font-body text-lg leading-relaxed text-on-surface-variant">
              Twelve arcs, in the order they happened. The short version is on the homepage; this
              is what does not fit in a paragraph.
            </p>
          </div>

          {ARCS.map((arc) => (
            <section
              key={arc.label}
              className="border-t border-outline-variant pt-6 flex flex-col gap-3"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-label text-xs uppercase tracking-wider text-on-surface">
                  {arc.label}
                </span>
                <h2 className="font-display text-xl leading-[28px] font-bold text-on-surface">
                  {arc.title}
                </h2>
              </div>
              <p className="font-body text-base leading-[26px] text-on-surface-variant text-pretty">
                {arc.body}
              </p>
            </section>
          ))}

          <p className="border-t border-outline-variant pt-6 font-label text-xs uppercase tracking-wider text-on-surface-variant">
            Nothing here is peer-reviewed yet · Last verified 2026-12-27
          </p>
        </div>
      </main>
    </div>
  );
}
