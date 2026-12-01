import { experiences } from '../data/content';

const Experience = () => (
  <section
    id="experience"
    className="section ground-inverse"
    aria-labelledby="exp-h"
    data-moment="line-carries-colour"
    data-moment-opts='{"from": "base"}'
  >
    <div className="wrap">
      <div className="section-head">
        <h2 id="exp-h">Experience.</h2>
        <p className="section-head__sub">Career progression &amp; industry roles</p>
      </div>

      <ol className="exp-path m-0 flex list-none flex-col gap-12 p-0">
        {experiences.map((role, roleIdx) => (
          <li
            key={`${role.org}-${role.title}-${roleIdx}`}
            className={`exp-path__item grid items-start gap-y-8 ${role.now ? 'is-now' : ''}`}
          >
            <div className="span-4 exp-path__meta relative flex flex-col gap-3 pl-8">
              <div className="exp-path__rail" aria-hidden="true">
                <span className={`exp-path__dot ${role.now ? 'is-now' : ''}`} />
                <span className="exp-path__line" />
              </div>

              <p className="m-0 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                {role.org}
              </p>
              <h3 className="t-h3 font-medium">{role.title}</h3>
              <p className="text-sm text-[var(--muted)]">{role.place}</p>
              <p className="font-mono text-xs text-[var(--muted)]">{role.dates}</p>
              <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--ink)]">
                {role.tech}
              </p>
            </div>

            <div className="span-7 start-6">
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {role.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 border-t border-[var(--line)] pt-4 text-base leading-relaxed first:border-t-0 first:pt-0"
                  >
                    <span className="pt-1 font-mono text-xs text-[var(--muted)]">
                      0{i + 1}
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
