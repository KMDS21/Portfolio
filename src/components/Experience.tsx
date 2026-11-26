import { experience } from '../data/content';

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
        <h2 id="exp-h">
          Experience. <span className="muted">{experience.org}</span>
        </h2>
      </div>

      <div className="grid items-start gap-y-8">
        <div className="span-4 flex flex-col gap-3">
          <h3 className="t-h3 font-medium">{experience.title}</h3>
          <p className="text-sm text-[var(--muted)]">{experience.place}</p>
          <p className="font-mono text-xs text-[var(--muted)]">{experience.dates}</p>
          <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--ink)]">
            {experience.tech}
          </p>
        </div>

        <div className="span-7 start-6">
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {experience.bullets.map((bullet, i) => (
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
      </div>
    </div>
  </section>
);

export default Experience;
