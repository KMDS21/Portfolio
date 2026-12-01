import { useEffect, useState } from 'react';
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

const Home = () => (
  <>
    <Navbar />

    <section className="hero hero--centered" data-enter aria-labelledby="hero-h">
      <div className="hero-fold-bg" aria-hidden="true">
        <span className="hero-fold-bg__band hero-fold-bg__band--1" />
        <span className="hero-fold-bg__band hero-fold-bg__band--2" />
        <span className="hero-fold-bg__band hero-fold-bg__band--3" />
        <span className="hero-fold-bg__band hero-fold-bg__band--4" />
        <span className="hero-fold-bg__band hero-fold-bg__band--5" />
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

export default Home;
