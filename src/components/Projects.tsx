import { useState } from 'react';
import { projects, Project } from '../data/projects';
import { hasColouredIcon, TechIcon } from './TechIcon';

const statusTone = (status: string) => {
  const s = status.toLowerCase();
  if (s === 'shipped' || s === 'deployed' || s === 'complete') return 'is-done';
  if (s === 'in progress') return 'is-you';
  return '';
};

const Projects = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active: Project = projects[selectedIndex] ?? projects[0];

  return (
    <section id="projects" className="section" aria-labelledby="projects-h">
      <div className="wrap">
        <div className="section-head section-head--row">
          <div>
            <h2 id="projects-h">Featured Projects.</h2>
            <p className="section-quote">
              Real briefs. <strong>Real users.</strong>
            </p>
          </div>
          <a
            className="link"
            href="https://github.com/KMDS21"
            target="_blank"
            rel="noreferrer"
          >
            See all on GitHub
          </a>
        </div>

        {/* Mobile project switcher */}
        <div
          className="mb-4 flex flex-wrap gap-2 sm:hidden"
          role="tablist"
          aria-label="Select a project"
        >
          {projects.map((project, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={project.title}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIndex(index)}
                className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]'
                }`}
              >
                {project.title}
              </button>
            );
          })}
        </div>

        <div className="app ui" role="region" aria-label="Project explorer">
          {/* Left pane: selectable project list */}
          <div className="app__pane app__pane--list">
            <div className="ui-panel ui-win">
              <div className="ui-win__bar">
                <span className="ui-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ui-win__crumb">
                  Projects <i>/</i> <b>{projects.length} builds</b>
                </span>
              </div>

              <ul className="ui-win__rows" role="tablist" aria-label="Project list">
                {projects.map((project, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <li key={project.title} role="presentation">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedIndex(index)}
                        className={`ui-win__row w-full cursor-pointer border-0 bg-transparent text-left transition-colors ${
                          isSelected ? 'bg-[var(--surface)] font-medium' : 'hover:bg-[var(--surface)]/60'
                        }`}
                      >
                        <span className="ui-avatar" data-tone={(index % 5) + 1}>
                          0{index + 1}
                        </span>
                        <span className="ui-win__who">{project.title}</span>
                        <span className="ui-win__sub">{project.kind}</span>
                        <span className={`ui-win__st ${statusTone(project.status)}`}>
                          {project.status}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right pane: selected project detail window.
              app__pane--detail is the hook the app-frame CSS sizes: the explorer is one fixed
              window per breakpoint, so a short description (ReadyCube, 115 chars) and a long one
              (Task Manager, 341 chars + 8 stack chips) fill the same box and nothing below the
              section moves when a row is picked. */}
          <div className="app__pane app__pane--detail">
            <div className="ui-panel ui-win flex h-full flex-col justify-between p-6 md:p-8">
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--u-line)] pb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                    {active.kind}
                  </span>
                  <span className={`ui-win__st ${statusTone(active.status)}`}>
                    {active.status}
                  </span>
                </div>

                <h3 className="t-h3 mb-3 font-medium tracking-[-0.02em] text-[var(--ink)]">
                  {active.title}
                </h3>

                <p className="mb-6 max-w-[56ch] text-[15px] leading-relaxed text-[var(--muted)]">
                  {active.desc}
                </p>

                <div className="mb-6">
                  <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                    Stack &amp; architecture
                  </p>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {active.stack.map((item) =>
                      hasColouredIcon(item) ? (
                        <li
                          key={item}
                          title={item}
                          aria-label={item}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--r-sm)] border border-[var(--line)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]"
                        >
                          <TechIcon name={item} size={20} />
                        </li>
                      ) : (
                        <li
                          key={item}
                          className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--ink)]"
                        >
                          {item}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--u-line)] pt-5">
                <span className="font-mono text-xs text-[var(--muted)]">
                  0{selectedIndex + 1} / 0{projects.length}
                </span>

                {active.link ? (
                  <a
                    href={active.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--primary"
                  >
                    Open repository
                    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                      <path className="m-arrow__stem" d="M1 6h8" />
                      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                    </svg>
                  </a>
                ) : (
                  <span className="font-mono text-xs text-[var(--muted)]">
                    Private / client repository
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
