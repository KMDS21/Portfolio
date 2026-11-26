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
        {/* no eyebrow tag here: the sr-only h2 carries the section's name for assistive
            tech, the visible line is only the statement itself */}
        <h2 className="sr-only">Engineering philosophy</h2>
        {/* .mo-wh__text is what the word-highlight moment keys on — without it the finder
            takes the sr-only h2 above and scrubs words nobody can see */}
        <p className="mo-wh__text statement__text">
          {before}
          <strong>{highlightTarget}</strong>
          {after}
        </p>
      </div>
    </section>
  );
};

export default Statement;
