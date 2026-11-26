import { statement } from '../data/content';

const Statement = () => {
  const highlightTarget = 'ships, holds up under testing';
  const [before, after] = statement.split(highlightTarget);

  return (
    <section
      className="section"
      aria-label="Engineering philosophy"
      data-moment="word-highlight"
    >
      <div className="wrap">
        <h2 className="sr-only">Engineering philosophy</h2>
        <p className="t-h2 max-w-[28ch] font-medium leading-[1.2] tracking-[-0.03em] text-[var(--muted)]">
          {before}
          <strong className="font-medium text-[var(--accent)]">{highlightTarget}</strong>
          {after}
        </p>
      </div>
    </section>
  );
};

export default Statement;
