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
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0b0c0e' : '#eef0f3');
    }
  }, [theme]);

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

        <nav className="nav__links" aria-label="Main navigation">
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
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--r-btn)] border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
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
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--r-btn)] border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            className="nav__toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M4 4l10 10M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2 5h14M2 13h14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[var(--line)] bg-[var(--bg)] px-6 py-5 lg:hidden"
        >
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  className="nav__link block py-1.5 text-base"
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                className="btn btn--primary w-full justify-center"
                href="#projects"
                onClick={() => setMenuOpen(false)}
              >
                View projects
              </a>
            </li>
          </ul>
        </div>
      )}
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
              {site.role} · {site.location}
            </p>
            <h1 id="hero-h">{site.name}</h1>
            <p className="hero__lead">{site.tagline}</p>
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

          <div className="span-3 start-10 hero__cta">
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
      </div>
    </section>
  </>
);

export default Home;
