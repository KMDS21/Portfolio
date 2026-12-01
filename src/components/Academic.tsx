import { useEffect, useRef } from 'react';
import about1 from '../images/about-1.webp';
import about2 from '../images/about-2.webp';
import about3 from '../images/about-3.webp';
import about4 from '../images/about-4.webp';
import about5 from '../images/about-5.webp';
import about6 from '../images/about-6.webp';
import { education, leadership } from '../data/content';

const activityPhotos = [
  { src: about1, alt: 'ITSA university event and student team collaboration' },
  { src: about2, alt: 'Executive committee session at University of Kelaniya' },
  { src: about3, alt: 'Campus tech workshop and student engagement' },
  { src: about4, alt: 'Student association event coordination' },
  { src: about5, alt: 'Industry and university community activity' },
  { src: about6, alt: 'ITSA leadership and team moment' },
];

const Academic = () => {
  const railRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      rail.style.setProperty('--rail-p', '1');
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = rail.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.92;
      const end = vh * 0.34;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.min(1, Math.max(0, raw));
      rail.style.setProperty('--rail-p', clamped.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="academic" className="section" aria-labelledby="academic-h">
    <div className="wrap">
      <div className="section-head">
        <h2 id="academic-h">Academic &amp; Leadership.</h2>
        <p className="section-head__sub">Two degrees, one mission.</p>
      </div>

      {/* Education Cards — one per entry */}
      <div className="flex flex-col gap-6">
        {education.map((edu) => (
          <div
            key={edu.school}
            className="rounded-[var(--r-md)] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8"
          >
            <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                {edu.faculty}
              </p>
              <span className="font-mono text-xs text-[var(--muted)]">{edu.years}</span>
            </div>
            <h3 className="text-xl font-medium text-[var(--ink)]">{edu.degree}</h3>
            {edu.stream && (
              <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">{edu.stream}</p>
            )}
            <p className="mt-1 text-sm text-[var(--muted)]">{edu.school}</p>
            {edu.society && (
              <p className="mt-2 font-mono text-xs text-[var(--muted)]">
                Activities &amp; Societies: {edu.society}
              </p>
            )}
            {edu.modules && edu.modules.length > 0 && (
              <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
                {edu.modules.map((mod) => (
                  <li
                    key={mod}
                    className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 font-mono text-xs text-[var(--ink)]"
                  >
                    {mod}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* ITSA Leadership Rail */}
      <div className="mt-14 border-t border-[var(--line)] pt-12">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="t-h3 font-medium tracking-[-0.02em]">
            Information Technology Students&rsquo; Association (ITSA)
          </h3>
          <span className="font-mono text-xs text-[var(--muted)]">
            University of Kelaniya · 3 yrs+
          </span>
        </div>

        <ul ref={railRef} className="grid rail rail--stages m-0 list-none p-0">
          {leadership.map((role) => (
            <li
              key={role.title}
              className={`span-4 rail__stage ${role.now ? 'is-now' : ''}`}
            >
              <div className="rail__bar">
                <span
                  className={`rail__dot ${role.now ? 'is-now' : ''}`}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-[var(--muted)]">{role.dates}</span>
              </div>
              <div>
                <h4 className="text-base font-medium text-[var(--ink)]">{role.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{role.line}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {activityPhotos.map((photo) => (
            <div
              key={photo.alt}
              className="frame frame--photo overflow-hidden rounded-[var(--r-md)] border border-[var(--line)] bg-[var(--surface)]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="frame__img aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                width={400}
                height={300}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
  );
};

export default Academic;
