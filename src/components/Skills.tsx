import { skills } from '../data/content';
import { hasColouredIcon, TechIcon } from './TechIcon';

const Skills = () => (
  <section id="skills" className="section ground-inverse" aria-labelledby="skills-h">
    <div className="wrap">
      <div className="section-head section-head--mid">
        <h2 id="skills-h">Skills &amp; Stack.</h2>
        <p className="section-quote">
          Stacks change. <strong>Craft holds.</strong>
        </p>
      </div>

      <div className="mx-auto flex max-w-4xl flex-col gap-12 text-center">
        {skills.map((group) => (
          <div key={group.name}>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-[var(--muted)]">
              {group.name}
            </h3>
            <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-4 p-0">
              {group.items.map((item) =>
                hasColouredIcon(item) ? (
                  <li
                    key={item}
                    title={item}
                    aria-label={item}
                    className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-white/25 hover:bg-white/10"
                  >
                    <TechIcon name={item} size={34} />
                  </li>
                ) : (
                  <li
                    key={item}
                    className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 font-mono text-xs text-[var(--ink)]"
                  >
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
