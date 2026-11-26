import { useEffect, useState } from 'react';
import heroPortrait from '../images/hero-portrait.webp';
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
    <header className="nav">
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
          <a className="nav__link" href={site.github} target="_blank" rel="noreferrer">
            GitHub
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

    <section className="hero hero--triptych" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="span-3">
            <p className="hero__kicker">
              <span className="dot" aria-hidden="true" />
              {site.role}
            </p>
            <h1 id="hero-h">{site.name}</h1>
            <p className="hero__lead">{site.tagline}</p>
            {/* the pair sits with the words it belongs to — under the name and the
                description — rather than out at the right line of the grid */}
            <div className="hero__cta">
              <div className="btn-row">
                <a className="btn btn--primary" href="#projects">
                  View projects
                  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                    <path className="m-arrow__stem" d="M1 6h8" />
                    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                  </svg>
                </a>
                <a className="btn btn--secondary" href="#contact">
                  Get in touch
                </a>
              </div>
            </div>
          </div>

          <div
            className="ly-collage span-6 start-4"
            role="img"
            aria-label="Engineering artifacts: TypeScript React code, portrait, GitHub Actions CI checks, and 6 shipped and active projects"
          >
            <div className="ly-collage__set is-on">
              <div className="ly-piece pc-code" style={{ left: '4%', top: '6%', width: '54%' }}>
                <span className="fname">src/routes/projects.ts</span>
                <span className="ln">
                  <span className="tag">export</span> <span className="tag">async</span>{' '}
                  <span className="tag">function</span> verifyRelease() {'{'}
                </span>
                <span className="ln">
                  &nbsp;&nbsp;<span className="tag">const</span> suite ={' '}
                  <span className="str">'4-layer backend'</span>;
                </span>
                <span className="ln">
                  &nbsp;&nbsp;<span className="tag">return</span> {'{'} stack:{' '}
                  <span className="str">'React · Express · AWS'</span> {'}'};
                </span>
                <span className="ln dim">{'}'}</span>
              </div>

              <div
                className="ly-piece"
                style={{ left: '54%', top: '8%', width: '42%', height: '48%' }}
              >
                <img
                  src={heroPortrait}
                  alt={site.name}
                  style={{ objectPosition: '50% 25%' }}
                />
              </div>

              <div className="ly-piece pc-ci" style={{ left: '4%', top: '42%', width: '48%' }}>
                <span className="ttl">CI / CD Pipeline</span>
                <div className="row">
                  <span>TypeScript &amp; Lint</span>
                  <span>Passed</span>
                </div>
                <div className="row">
                  <span>API Integration (7)</span>
                  <span>Passed</span>
                </div>
                <div className="row run">
                  <span>AWS EC2 + PM2</span>
                  <span>Live</span>
                </div>
              </div>

              <div
                className="ly-piece pc-stat"
                style={{ left: '54%', top: '60%', width: '42%', height: '34%' }}
              >
                <b>06</b>
                <span>Shipped &amp; active builds</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default Home;
