import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CatAvatar } from './components/CatAvatar';
import { ProfileModal } from './components/ProfileModal';
import { HeroArtwork } from './components/HeroArtwork';
import { ReadingProgress } from './components/ReadingProgress';
import { ScrollReveal } from './components/ScrollReveal';
import {
  PixelBookIcon,
  PixelCatIcon,
  PixelFooterMeadow,
  PixelMoonIcon,
  PixelPaperIcon,
  PixelRobotIcon,
  PixelSunIcon,
  PixelTrophyIcon,
} from './components/PixelMotifs';
import { WorkPreviewModal, WorkPreviewTarget } from './components/WorkPreviewModal';
import { RollingCatCursor } from './components/RollingCatCursor';
import { SearchModal } from './components/SearchModal';
import { CvPrintModal } from './components/CvPrintModal';
import { HIDDEN_CAMEOS, HiddenCameo } from './components/HiddenCameo';
import { HiddenFish } from './components/HiddenFish';
import { playSfx } from './utils/sfx';
import {
  CERTIFICATIONS,
  EXPERIENCE,
  FOUNDATIONAL_PAPERS,
  HUGGING_FACE_ARTIFACTS,
  KAGGLE_COMPETITIONS,
  OPEN_QUESTIONS,
  PAPERS,
  PROFILE,
  ProjectCategory,
  PROJECTS,
  READING,
  RESEARCH_SUMMARY,
} from './data/portfolio';

type SectionId = 'top' | 'papers' | 'projects' | 'work' | 'foundations' | 'reading' | 'receipts';

const NAV_ITEMS: { id: SectionId; label: string; href: string }[] = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'papers', label: 'Papers', href: '#papers' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'foundations', label: 'Classics', href: '/foundations' },
  { id: 'reading', label: 'Reading', href: '/reading' },
  { id: 'receipts', label: 'Receipts', href: '/receipts' },
];

const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'models', label: 'Models & Training' },
  { id: 'benchmarks', label: 'Benchmarks & Safety' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'fundamentals', label: 'Fundamentals in JAX' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('all');
  const [profileOpen, setProfileOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [previewTarget, setPreviewTarget] = useState<WorkPreviewTarget | null>(null);
  const [copiedPaperId, setCopiedPaperId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem('tufa-theme') === 'dark' ? 'dark' : 'light';
  });
  const [catCursorEnabled, setCatCursorEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('tufa-cat-cursor') !== 'off';
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('tufa-sfx') === 'on';
  });
  const [cameoIndex, setCameoIndex] = useState<number | null>(null);
  const [cameoRevealKey, setCameoRevealKey] = useState(0);
  const [fishRevealKey, setFishRevealKey] = useState(0);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const triggerCameo = () => {
    setCameoIndex((prev) => (prev === null ? 0 : (prev + 1) % HIDDEN_CAMEOS.length));
    setCameoRevealKey((k) => k + 1);
    playSfx('chirp', soundEnabledRef.current);
  };

  useEffect(() => {
    localStorage.setItem('tufa-cat-cursor', catCursorEnabled ? 'on' : 'off');
  }, [catCursorEnabled]);

  useEffect(() => {
    localStorage.setItem('tufa-sfx', soundEnabled ? 'on' : 'off');
  }, [soundEnabled]);

  // Dynamic canonical & og:url for root or subpath deploys
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  const deepLinkHydratedRef = useRef(false);

  // Open paper/project modal from deep-link query or hash on initial load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash.replace(/^#/, '');
    const paperId = params.get('paper') ?? (hash.startsWith('paper:') ? hash.slice(6) : null);
    const projectId = params.get('project') ?? (hash.startsWith('project:') ? hash.slice(8) : null);

    if (paperId) {
      const match = PAPERS.find((p) => p.id === paperId);
      if (match) {
        setPreviewTarget({ kind: 'paper', item: match, initialTab: 'copy' });
      }
    } else if (projectId) {
      const match = PROJECTS.find((p) => p.id === projectId);
      if (match) {
        setPreviewTarget({ kind: 'project', item: match, initialTab: 'copy' });
      }
    }
    deepLinkHydratedRef.current = true;
  }, []);

  // Keep URL query param synchronized with open preview modal
  useEffect(() => {
    if (!deepLinkHydratedRef.current) return;
    const url = new URL(window.location.href);
    const hadParams = url.searchParams.has('paper') || url.searchParams.has('project');
    if (previewTarget) {
      url.searchParams.delete('paper');
      url.searchParams.delete('project');
      url.searchParams.set(previewTarget.kind, previewTarget.item.id);
      window.history.replaceState(null, '', url.toString());
    } else if (hadParams) {
      url.searchParams.delete('paper');
      url.searchParams.delete('project');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
  }, [previewTarget]);

  // Global Cmd/Ctrl+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Hidden secret-word trigger for cameos ("shore", "wuwa", "keeper", "starlight")
  useEffect(() => {
    const keywords = ['shore', 'wuwa', 'keeper', 'starlight'];
    let buffer = '';
    let clearTimer: number | null = null;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key.length !== 1 || !/[a-z]/i.test(e.key)) return;

      buffer = (buffer + e.key.toLowerCase()).slice(-12);
      if (clearTimer !== null) window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(() => {
        buffer = '';
      }, 2500);

      if (buffer.endsWith('gimmefish')) {
        buffer = '';
        setFishRevealKey((k) => k + 1);
        playSfx('chirp', soundEnabledRef.current);
        return;
      }

      if (keywords.some((word) => buffer.endsWith(word))) {
        buffer = '';
        setCameoIndex((prev) => (prev === null ? 0 : (prev + 1) % HIDDEN_CAMEOS.length));
        setCameoRevealKey((k) => k + 1);
        playSfx('chirp', soundEnabledRef.current);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (clearTimer !== null) window.clearTimeout(clearTimer);
    };
  }, []);

  // Scroll-spy navigation highlighting
  useEffect(() => {
    const ids: SectionId[] = ['top', 'papers', 'projects', 'work', 'foundations', 'reading'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const profileTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('tufa-theme', theme);
  }, [theme]);

  const filteredProjects = useMemo(() => {
    if (projectCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === projectCategory);
  }, [projectCategory]);

  const handleCloseProfile = () => {
    setProfileOpen(false);
    requestAnimationFrame(() => {
      profileTriggerRef.current?.focus();
    });
  };

  const handleCopyBibtex = async (paperId: string, bibtex: string) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedPaperId(paperId);
      setTimeout(() => {
        setCopiedPaperId((prev) => (prev === paperId ? null : prev));
      }, 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <>
    <ReadingProgress />
    <div className="no-print min-h-screen w-full bg-surface text-on-surface pt-8 transition-colors duration-100 ease-out overflow-x-clip flex flex-col">
      <div className="relative z-10 max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-8 flex flex-col gap-12">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-6">
          <button
            ref={profileTriggerRef}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen(true)}
            className="inline-flex items-center gap-2 text-on-surface hover:opacity-80 transition-opacity duration-100 ease-out cursor-pointer text-left shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-surface"
          >
            <CatAvatar
              src={PROFILE.avatarUrl}
              alt="Kunal Sharma profile picture"
              className="w-7 h-7"
            />
            <span className="font-headline text-[18px] leading-[24px] tracking-[-0.2px] font-semibold text-on-surface whitespace-nowrap">
              {PROFILE.name}
            </span>
          </button>

          <nav aria-label="Primary navigation" className="order-3 w-full md:order-2 md:w-auto">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-5 tracking-wider uppercase">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                const isRoute = item.href.startsWith('/');
                const baseClass = "font-label text-[12px] sm:text-[13px] leading-[18px] tracking-[0.6px] font-medium whitespace-nowrap shrink-0 transition-colors duration-100 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-surface px-1 -mx-1 rounded min-h-[44px] flex items-center";
                const activeClass = isActive ? 'text-on-surface bg-surface-container/50' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/50';
                return (
                  <li key={item.id}>
                    {isRoute ? (
                      <Link
                        to={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => setActiveSection(item.id)}
                        className={`${baseClass} ${activeClass} md:hover:bg-transparent md:hover:shadow-none`}
                        style={{ minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}
                      >
                        {isActive ? `• ${item.label}` : item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => setActiveSection(item.id)}
                        className={`${baseClass} ${activeClass} md:hover:bg-transparent md:hover:shadow-none`}
                        style={{ minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}
                      >
                        {isActive ? `• ${item.label}` : item.label}
                      </a>
                    )}
                  </li>
                );
              })}
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-[12px] sm:text-[13px] leading-[18px] tracking-[0.6px] font-medium text-on-surface-variant hover:text-on-surface whitespace-nowrap shrink-0 transition-colors duration-100 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-surface px-1 -mx-1 rounded hover:bg-surface-container/50 md:hover:bg-transparent md:hover:shadow-none"
                  style={{ minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}
                >
                  GitHub
                </a>
              </li>
            </ul>
          </nav>

          <div className="order-2 md:order-3 flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search notebook (Command K or Control K)"
              className="inline-flex items-center gap-1.5 font-label text-xs text-on-surface border border-outline-variant hover:border-on-surface rounded-sm px-2.5 py-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
            >
              <span>Search</span>
              <span className="hidden sm:inline text-on-surface-variant font-mono text-[10px]">
                ⌘K
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCatCursorEnabled((prev) => !prev)}
              aria-pressed={catCursorEnabled}
              aria-label={catCursorEnabled ? 'Hide rolling astronaut cat cursor buddy' : 'Show rolling astronaut cat cursor buddy'}
              className="inline-flex items-center gap-1.5 font-label text-xs text-on-surface border border-outline-variant hover:border-on-surface rounded-sm px-2.5 py-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
            >
              <PixelCatIcon className={`w-3.5 h-3.5 ${catCursorEnabled ? '' : 'opacity-45'}`} />
              <span className="hidden sm:inline">{catCursorEnabled ? 'Cat on' : 'Cat off'}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              aria-label={theme === 'light' ? 'Switch to dark ink theme' : 'Switch to warm paper theme'}
              className="inline-flex items-center gap-2 font-label text-xs text-on-surface border border-outline-variant hover:border-on-surface rounded-sm px-2.5 sm:px-3 py-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
            >
              {theme === 'light' ? <PixelMoonIcon /> : <PixelSunIcon />}
              <span className="hidden sm:inline">{theme === 'light' ? 'Dark ink' : 'Warm paper'}</span>
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <div id="top" className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-y-12">
          <div className="hidden md:block" aria-hidden="true" />
          <section className="md:border-l md:border-on-surface md:pl-8 pb-2 flex flex-col gap-6 max-w-prose">
            <h1 className="font-display text-[32px] leading-[36px] tracking-[-0.5px] md:text-[44px] md:leading-[48px] md:tracking-[-1.0px] font-bold text-on-surface text-balance">
              {PROFILE.headline}
            </h1>

            <p className="font-body text-[18px] leading-[28px] text-on-surface text-pretty max-w-prose">
              {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href="#papers"
                onClick={(e) => { e.preventDefault(); jumpToSection('papers'); }}
                className="font-label text-[13px] font-semibold text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer transition-colors duration-100 ease-out"
              >
                ⭐ Featured work →
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-label text-[13px] text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
              >
                📬 Contact me
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-label text-xs text-on-surface-variant tabular-nums">
              <p>
                Currently:{' '}
                <a
                  href={PROFILE.currentWork.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
                >
                  {PROFILE.currentWork.label} ↗
                </a>{' '}
                · {PROFILE.currentWork.date}
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
              >
                {copiedEmail ? 'Email copied ✓' : 'Copy email'}
              </button>
            </div>

            {/* Elevated Summary */}
            <div className="border-t border-outline-variant pt-4 flex flex-col gap-1.5">
              <h2 className="font-label text-xs uppercase tracking-[0.6px] font-medium text-on-surface">
                Summary
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-on-surface text-pretty">
                {RESEARCH_SUMMARY}
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* Wide Unframed Panoramic Pixel World */}
      <div className="relative z-10 w-full mt-6 mb-10">
        <HeroArtwork
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
          onSecretSkyTrigger={triggerCameo}
        />
      </div>

      <div className="relative z-10 max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-8">
        <main className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-y-10">

          {/* About / Why Section */}
          <div className="md:pr-6 md:text-right pt-1">
            <h2
              id="about-heading"
              className="inline-flex items-center gap-2 md:justify-end font-label text-[13px] leading-[18px] tracking-[0.6px] font-medium text-on-surface"
            >
              <PixelCatIcon className="shrink-0" />
              <span>About</span>
            </h2>
          </div>
          <ScrollReveal>
          <section
            aria-labelledby="about-heading"
            className="md:border-l md:border-on-surface md:pl-8 flex flex-col gap-3.5 max-w-prose"
          >
            <p className="font-body text-base leading-[26px] text-on-surface text-pretty">
              I closely follow work coming out of Anthropic and Google—especially interpretability,
              calibration, and alignment evaluations—and prefer understanding ideas by building
              minimal JAX or PyTorch versions from scratch. This site is my public lab notebook,
              inspired by{' '}
              <a
                href="https://github.com/norvig/pytudes"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
              >
                Peter Norvig&apos;s pytudes ↗
              </a>
              , where I share pre-registrations, benchmarks, and experiments that test what models
              actually do.
            </p>

            <div className="border-t border-outline-variant pt-4 mt-1 flex flex-col gap-2.5">
              <h3 className="font-label text-xs uppercase tracking-[0.6px] font-medium text-on-surface">
                Open Questions
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-[15px] leading-[23px] text-on-surface-variant text-pretty">
                {OPEN_QUESTIONS.map((item) => (
                  <li key={item.id}>
                    <span className="font-semibold text-on-surface">{item.label}</span> —{' '}
                    {item.question}
                  </li>
                ))}
              </ul>
            </div>
          </section>
          </ScrollReveal>

          {/* Writing & Research Section */}
          <div className="md:pr-6 md:text-right pt-1">
            <h2
              id="papers-heading"
              className="inline-flex items-center gap-2 md:justify-end font-label text-[13px] leading-[18px] tracking-[0.6px] font-medium text-on-surface"
            >
              <PixelPaperIcon className="shrink-0" />
              <span>Writing &amp; Research</span>
            </h2>
          </div>
          <ScrollReveal>
          <section
            id="papers"
            aria-labelledby="papers-heading"
            className="md:border-l md:border-on-surface md:pl-8 flex flex-col gap-6 max-w-prose scroll-mt-8"
          >
            <p className="font-body text-sm leading-relaxed text-on-surface-variant">
              Status labels are literal: <em>sprint report</em> means Apart Research participant
              work with posted reviews, not a peer-reviewed publication; <em>pre-registered</em>{' '}
              means the decision gates were committed before any run, and the deposit says how
              many runs exist.
            </p>
            <ol className="flex flex-col gap-6">
              {PAPERS.map((paper) => (
                <li
                  key={paper.id}
                  className="grid grid-cols-[28px_1fr] gap-4 items-baseline"
                >
                  <span className="font-label text-xs text-on-surface-variant tabular-nums">
                    {paper.index}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <p className="font-body text-base leading-[26px] text-on-surface text-pretty">
                      <Link
                        to={`/paper/${paper.id}`}
                        className="font-semibold underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
                      >
                        {paper.title}
                      </Link>
                      <span className="text-on-surface-variant"> — {paper.summary}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-label text-xs text-on-surface-variant tabular-nums">
                      <span>{paper.meta}</span>
                      <a
                        href={paper.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                      >
                        Source ↗
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewTarget({ kind: 'paper', item: paper, initialTab: 'copy' })
                        }
                        className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                        title="View summary with key findings and data"
                      >
                        View summary
                      </button>
                      {paper.embedUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewTarget({ kind: 'paper', item: paper, initialTab: 'embed' })
                          }
                          className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                          title="Embed preview from external site"
                        >
                          Embed preview
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleCopyBibtex(paper.id, paper.bibtex)}
                        className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                      >
                        {copiedPaperId === paper.id ? 'BibTeX copied ✓' : 'Copy BibTeX'}
                      </button>
                      {paper.links?.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          </ScrollReveal>

          {/* Projects Section */}
          <div className="md:pr-6 md:text-right pt-1">
            <h2
              id="projects-heading"
              className="inline-flex items-center gap-2 md:justify-end font-label text-[13px] leading-[18px] tracking-[0.6px] font-medium text-on-surface"
            >
              <PixelRobotIcon className="shrink-0" />
              <span>Projects</span>
            </h2>
          </div>
          <ScrollReveal>
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="md:border-l md:border-on-surface md:pl-8 flex flex-col gap-5 max-w-prose scroll-mt-8"
          >
            {/* Interactive Category Filter */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-surface-container rounded self-start"
            >
              {PROJECT_FILTERS.map((filter) => {
                const active = projectCategory === filter.id;
                const count =
                  filter.id === 'all'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === filter.id).length;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setProjectCategory(filter.id)}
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

            <ol className="flex flex-col gap-5">
              {filteredProjects.map((project, idx) => (
                <li
                  key={project.id}
                  className="grid grid-cols-[28px_1fr] gap-4 items-baseline"
                >
                  <span className="font-label text-xs text-on-surface-variant tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <p className="font-body text-base leading-[26px] text-on-surface text-pretty">
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
                      >
                        {project.title} ↗
                      </a>
                      <span className="text-on-surface-variant"> — {project.summary}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-label text-xs text-on-surface-variant tabular-nums">
                      <span>
                        <span className="text-on-surface font-mono text-[11px]">
                          {project.timeframe}
                        </span>{' '}
                        · {project.categoryLabel}
                        {project.meta ? ` · ${project.meta}` : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewTarget({ kind: 'project', item: project, initialTab: 'copy' })
                        }
                        className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                        title="View summary with key findings and data"
                      >
                        View summary
                      </button>
                      {project.embedUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewTarget({ kind: 'project', item: project, initialTab: 'embed' })
                          }
                          className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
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
                          className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            {/* Hugging Face Models & Dataset */}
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
                    className="font-mono text-[11px] text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface whitespace-nowrap transition-colors duration-100 ease-out"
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
                          className="font-mono text-[13px] leading-[20px] font-medium text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface truncate transition-colors duration-100 ease-out"
                        >
                          {item.name} ↗
                        </a>
                        <span className="font-label text-xs text-on-surface-variant tabular-nums">
                          {item.task} · {item.stats} · {item.updated}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
                        {relatedPaper && (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewTarget({
                                kind: 'paper',
                                item: relatedPaper,
                                initialTab: 'copy',
                              })
                            }
                            className="font-label text-[11px] text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer transition-colors duration-100 ease-out"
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
          </section>
          </ScrollReveal>

          {/* Work & Competitions Section */}
          <div className="md:pr-6 md:text-right pt-1">
            <h2
              id="work-heading"
              className="inline-flex items-center gap-2 md:justify-end font-label text-[13px] leading-[18px] tracking-[0.6px] font-medium text-on-surface"
            >
              <PixelTrophyIcon className="shrink-0" />
              <span>Work &amp; Competitions</span>
            </h2>
          </div>
          <section
            id="work"
            aria-labelledby="work-heading"
            className="md:border-l md:border-on-surface md:pl-8 flex flex-col gap-5 max-w-prose scroll-mt-8"
          >
            <ul className="divide-y divide-outline-variant/60">
              {EXPERIENCE.map((entry) => (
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
                    <p className="font-label text-xs text-on-surface-variant">
                      {entry.meta}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-2.5">
              <p className="font-label text-xs text-on-surface-variant tabular-nums">
                {PROFILE.kaggleHandle} · {PROFILE.kaggleStats} ·{' '}
                <a
                  href={PROFILE.kaggleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface whitespace-nowrap transition-colors duration-100 ease-out"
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
                                className="underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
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
                                  className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface whitespace-nowrap"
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
                            {comp.track} · <span className="font-mono text-[11px] tabular-nums">{comp.period}</span>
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

          </section>

          {/* Foundational Papers & Classics Section */}
          {/* Foundations - moved to /foundations route */}
          <div className="md:pr-6 md:text-right pt-1">
            <h2
              id="foundations-heading"
              className="inline-flex items-center gap-2 md:justify-end font-label text-[13px] leading-[18px] tracking-[0.6px] font-medium text-on-surface"
            >
              <PixelPaperIcon className="shrink-0" />
              <Link to="/foundations" className="hover:underline underline-offset-4 decoration-outline">
                Foundations
              </Link>
            </h2>
          </div>
          <section
            id="foundations"
            aria-labelledby="foundations-heading"
            className="md:border-l md:border-on-surface md:pl-8 flex flex-col gap-3 max-w-prose scroll-mt-8"
          >
            <p className="font-body italic text-[14px] leading-[21px] text-on-surface-variant text-pretty">
              <Link
                to="/foundations"
                className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
              >
                View 10 foundational papers →
              </Link>
            </p>
          </section>

          {/* Reading - moved to /reading route */}
          <div className="md:pr-6 md:text-right pt-1">
            <h2
              id="reading-heading"
              className="inline-flex items-center gap-2 md:justify-end font-label text-[13px] leading-[18px] tracking-[0.6px] font-medium text-on-surface"
            >
              <PixelBookIcon className="shrink-0" />
              <Link to="/reading" className="hover:underline underline-offset-4 decoration-outline">
                Reading
              </Link>
            </h2>
          </div>
          <section
            id="reading"
            aria-labelledby="reading-heading"
            className="md:border-l md:border-on-surface md:pl-8 flex flex-col gap-2.5 max-w-prose scroll-mt-8"
          >
            <p className="font-body italic text-[14px] leading-[21px] text-on-surface-variant text-pretty">
              <Link
                to="/reading"
                className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
              >
                View 6 books & courses →
              </Link>
            </p>
          </section>

          {/* Certifications Section */}
          <div className="md:pr-6 md:text-right pt-1">
            <h2
              id="certifications-heading"
              className="inline-flex items-center gap-2 md:justify-end font-label text-[13px] leading-[18px] tracking-[0.6px] font-medium text-on-surface"
            >
              <PixelTrophyIcon className="shrink-0" />
              <span>Certifications</span>
            </h2>
          </div>
          <section
            id="certifications"
            aria-labelledby="certifications-heading"
            className="md:border-l md:border-on-surface md:pl-8 flex flex-col gap-3 max-w-prose scroll-mt-8"
          >
            <div className="border-t border-outline-variant pt-4 mt-2 flex flex-col gap-2.5">
              <h3 className="font-label text-xs uppercase tracking-[0.6px] font-medium text-on-surface">
                Certifications
              </h3>
              <ul className="divide-y divide-outline-variant/60">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.id}
                    className="py-2 first:pt-0 last:pb-0 flex flex-col gap-0.5"
                  >
                    <p className="font-body text-[15px] leading-[24px] text-on-surface text-pretty">
                      {cert.href ? (
                        <a
                          href={cert.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
                        >
                          {cert.title} ↗
                        </a>
                      ) : (
                        <span className="font-semibold">{cert.title}</span>
                      )}
                      <span className="text-on-surface-variant">
                        {' '}
                        — {cert.issuer} · {cert.detail}
                      </span>
                    </p>
                    <p className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                      Issued {cert.issued} · ID {cert.credentialId}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Contact Section */}
          <div className="md:pr-6 md:text-right pt-1">
            <h2
              id="contact-heading"
              className="inline-flex items-center gap-2 md:justify-end font-label text-[13px] leading-[18px] tracking-[0.6px] font-medium text-on-surface"
            >
              <span>Contact</span>
            </h2>
          </div>
          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="md:border-l md:border-on-surface md:pl-8 flex flex-col gap-3 max-w-prose scroll-mt-8"
          >
            <div className="border-t border-outline-variant pt-4 mt-2 flex flex-col gap-2.5">
              <p className="font-body text-[15px] leading-[24px] text-on-surface text-pretty">
                Email is fastest. I read everything.
              </p>
              <form
                method="post"
                action={`mailto:${PROFILE.email}`}
                encType="text/plain"
                className="flex flex-col gap-2"
              >
                <div>
                  <label htmlFor="contact-name" className="sr-only">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full font-body text-[15px] leading-[24px] text-on-surface bg-surface-low border border-outline-variant rounded px-3 py-2 focus:outline-2 focus:outline-on-surface"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="Your email"
                    className="w-full font-body text-[15px] leading-[24px] text-on-surface bg-surface-low border border-outline-variant rounded px-3 py-2 focus:outline-2 focus:outline-on-surface"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="sr-only">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Your message"
                    className="w-full font-body text-[15px] leading-[24px] text-on-surface bg-surface-low border border-outline-variant rounded px-3 py-2 focus:outline-2 focus:outline-on-surface resize-y"
                  />
                </div>
                <button
                  type="submit"
                  className="font-label text-[13px] font-semibold text-on-surface bg-surface-container hover:bg-surface-container-high border border-outline-variant rounded px-4 py-2 cursor-pointer transition-colors duration-100 ease-out"
                >
                  Send via email →
                </button>
              </form>
              <p className="font-label text-xs text-on-surface-variant pt-1">
                Opens your default email client. Or reach me on{" "}
                <a href="https://github.com/0xKunalsharma" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-outline hover:decoration-on-surface">GitHub</a>,{" "}
                <a href="https://app.grayswan.ai/arena/user/6adc5c8ac5c49099a0584bc9" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-outline hover:decoration-on-surface">Arena</a>, or{" "}
                <a href={PROFILE.kaggleUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-outline hover:decoration-on-surface">Kaggle</a>.
              </p>
            </div>
          </section>

          {/* Footer */}
          <div className="hidden md:block" aria-hidden="true" />
          <footer className="md:border-l md:border-on-surface md:pl-8 pt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <PixelCatIcon className="shrink-0" />
              <p className="font-label text-xs text-on-surface-variant">
                Last updated 2026-12 · Zero trackers.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-label text-xs text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
              >
                {copiedEmail ? 'Email copied ✓' : PROFILE.email}
              </button>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-xs text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.kaggleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-xs text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
              >
                Kaggle ↗
              </a>
              <a
                href={PROFILE.huggingfaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-xs text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
              >
                Hugging Face ↗
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-xs text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
              >
                LinkedIn ↗
              </a>
              <a
                href={PROFILE.orcidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-xs text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
              >
                ORCID ↗
              </a>
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="font-label text-xs text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
              >
                Print CV
              </button>
            </div>
          </footer>
        </main>
      </div>

      <PixelFooterMeadow onSecretTrigger={triggerCameo} />

      <RollingCatCursor enabled={catCursorEnabled} soundEnabled={soundEnabled} />
      <HiddenCameo
        index={cameoIndex}
        revealKey={cameoRevealKey}
        onCycle={triggerCameo}
        onClose={() => setCameoIndex(null)}
      />
      <HiddenFish revealKey={fishRevealKey} onClose={() => setFishRevealKey(0)} />
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectPaper={(item) => setPreviewTarget({ kind: 'paper', item, initialTab: 'copy' })}
        onSelectProject={(item) => setPreviewTarget({ kind: 'project', item, initialTab: 'copy' })}
        onJumpToSection={jumpToSection}
      />
      <ProfileModal
        open={profileOpen}
        onClose={handleCloseProfile}
        onOpenCv={() => setCvOpen(true)}
      />
      <WorkPreviewModal target={previewTarget} onClose={() => setPreviewTarget(null)} />
    </div>
    <CvPrintModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}
