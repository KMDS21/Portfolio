import { nav, site } from '../data/site';

const socialLinks = [
  {
    label: 'LinkedIn',
    href: site.linkedin,
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    label: 'GitHub',
    href: site.github,
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
];

const Footer = () => (
  <footer className="footer border-t border-[var(--line)] bg-[var(--surface)]/40 py-14">
    <div className="wrap">
      <div className="grid gap-y-10 pb-10">
        <div className="span-5 flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="text-lg font-medium tracking-tight text-[var(--ink)]">
              {site.name}
            </span>
          </div>
          <p className="m-0 max-w-[38ch] text-sm leading-relaxed text-[var(--muted)]">
            {site.role} at {site.company}. Building web platforms, internal tools and AI products.
          </p>
        </div>

        <div className="span-3">
          <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
            Navigation
          </p>
          <nav aria-label="Footer navigation">
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {nav.map((item) => (
                <li key={item.href}>
                  <a className="link text-sm text-[var(--muted)]" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="span-4 flex flex-col gap-3">
          <p className="m-0 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
            Connect
          </p>
          <a href={`mailto:${site.email}`} className="link text-sm font-medium text-[var(--ink)]">
            {site.email}
          </a>
          <div className="mt-1 flex items-center gap-3" aria-label="Social profiles">
            {socialLinks.map(({ label, href, path }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${label} profile`}
                className="flex h-11 w-11 items-center justify-center rounded-[var(--r-sm)] border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center">
        <p className="m-0 text-sm text-[var(--muted)]">
          © 2026 {site.name}. {site.location}.
        </p>
        <a
          href="#top"
          className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-1.5 text-xs font-medium text-[var(--muted)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
        >
          Back to top ↑
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
