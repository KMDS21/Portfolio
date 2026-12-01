import { useEffect, useRef, useState } from 'react';
import { nav, site } from '../data/site';

type Theme = 'light' | 'dark';

const getInitialTheme = (): Theme => {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('portfolio-theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export const Navbar = () => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0b0c0e' : '#eef0f3');
    }
  }, [theme]);

  // the phone sheet is the kit's (assets/system.js): it owns .nav.is-open, aria-expanded,
  // Escape, the tap-on-a-link close, body scroll lock and the close on resize. React only
  // seeds the attribute here and never writes it again, so the two can never disagree.
  useEffect(() => {
    document.querySelector('.nav__toggle')?.setAttribute('aria-expanded', 'false');
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>

        <a className="nav__logo" href="#top" aria-label={`${site.name} — Back to top`}>
          {site.name}
        </a>

        <nav id="mobile-nav-links" className="nav__links" aria-label="Main navigation">
          {nav.map((item) => (
            <div className="nav__item" key={item.href}>
              <a className="nav__link" href={item.href}>
                {item.label}
              </a>
            </div>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="theme-switch flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--r-btn)] border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--r-btn)] border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
          <a className="btn btn--primary" href="#projects">
            View projects
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            className="nav-theme flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--r-btn)] border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            className="nav__toggle"
            type="button"
            aria-controls="mobile-nav-links"
            aria-label="Menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

const Home = () => {
  const heroRef = useRef<HTMLElement>(null);

  /* The landing page's own depth cue: the pinned frame loses focus in step with the
     scroll — sharp at the top of the page, soft by the time the next sheet has climbed
     over it. --hero-p is the progress (0→1) and CSS maps it to blur; only the hero
     reads it, so the rest of the page stays sharp.

     The ramp finishes at 42% of the hero's height, not 100%: the sheet reaches the
     hero's centre — where the name and lead sit — after roughly 40% of a viewport of
     scroll, so a ramp tied to the whole viewport would reach full blur only after the
     text had already been covered. At 42% the words go soft *while you can still see
     them*, which is the point of the effect.

     Skipped entirely under reduced motion or data-motion="off" — there CSS rests the
     ground at one fixed soft blur and leaves the words crisp (see index.css). Same
     rAF-throttled, passive-listener shape as the Academic rail. */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (
      typeof window.matchMedia === 'function' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.dataset.motion === 'off')
    ) {
      return;
    }

    let rafId = 0;
    let last = '';

    const update = () => {
      rafId = 0;
      const span = hero.offsetHeight || window.innerHeight || 800;
      // full blur once the sheet has climbed over the hero's middle
      const raw = window.scrollY / Math.max(1, span * 0.42);
      const clamped = Math.min(1, Math.max(0, raw));
      // 20 steps: still reads as one continuous move, but the filter repaints at most
      // 20 times instead of once per frame — a phone never rasterises the blur in the
      // middle of a flick.
      const next = (Math.round(clamped * 20) / 20).toFixed(2);
      if (next === last) return;
      last = next;
      hero.style.setProperty('--hero-p', next);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      hero.style.removeProperty('--hero-p');
    };
  }, []);

  return (
    <>
      <Navbar />

      {/* no data-enter here: the kit's own entrance would split this h1 into words and
          animate them on top of the signature's write-on (index.css, sigWrite), which
          read as the name arriving twice. The signature is the hero's one entrance. */}
      <section ref={heroRef} className="hero hero--centered" aria-labelledby="hero-h">
        <div className="hero-fold-bg" aria-hidden="true">
          <span className="hero-fold-bg__band hero-fold-bg__band--1" />
          <span className="hero-fold-bg__band hero-fold-bg__band--2" />
          <span className="hero-fold-bg__band hero-fold-bg__band--3" />
          <span className="hero-fold-bg__band hero-fold-bg__band--4" />
          <span className="hero-fold-bg__band hero-fold-bg__band--5" />
          {/* the two outer folds: only reach the screen at the top-right and bottom-left
              corners, where the tilted field of the five above would otherwise stop short
              (see index.css) */}
          <span className="hero-fold-bg__band hero-fold-bg__band--6" />
          <span className="hero-fold-bg__band hero-fold-bg__band--7" />
        </div>
        <div className="wrap">
          <div className="hero-text hero-centered-box">
            <h1 id="hero-h" className="hero__signature">
              <span className="hero__signature-text">{site.name}</span>
              <span className="hero__signature-line" aria-hidden="true" />
            </h1>
            <p className="hero__lead">{site.tagline}</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
