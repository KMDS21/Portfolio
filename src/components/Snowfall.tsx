import { useEffect, useState, type CSSProperties } from 'react';
import { applySnowPref, isChristmasSeason, readSnowPref, SNOW_EVENT } from '../snow';

type Tier = 'sm' | 'md' | 'lg';

type Flake = {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  /** one twinkle cycle, seconds */
  twinkle: number;
  twinkleDelay: number;
  alpha: number;
  tier: Tier;
  blur?: number;
};

/* A tiny seeded generator keeps the field identical on every render and reload, so React
   re-renders (and StrictMode's double pass) never reshuffle the snow mid-fall. */
const mulberry32 = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/* Three sizes mixed in one field — fine flakes, soft mid balls, blurred near balls — each
   falling at its own speed with a slow twinkle. Kept to 64 + 12 + 8: the field reads full
   without turning the page into a particle demo. */
const FLAKES: Flake[] = (() => {
  const rnd = mulberry32(20261201); // the first of December, 2026

  const tier = (
    count: number,
    name: Tier,
    size: [number, number],
    span: [number, number],
    drift: number,
    alpha: [number, number],
    blur?: [number, number]
  ): Flake[] =>
    Array.from({ length: count }, () => ({
      left: rnd() * 100, // vw
      size: Math.round(size[0] + rnd() * (size[1] - size[0])),
      duration: span[0] + rnd() * (span[1] - span[0]), // s to cross the screen
      delay: -rnd() * span[1], // negative: the field is already mid-fall at load
      drift: (rnd() - 0.5) * drift,
      twinkle: 2.5 + rnd() * 3, // 2.5-5.5s
      twinkleDelay: -rnd() * 6,
      alpha: alpha[0] + rnd() * (alpha[1] - alpha[0]),
      tier: name,
      blur: blur ? blur[0] + rnd() * (blur[1] - blur[0]) : undefined,
    }));

  return [
    ...tier(64, 'sm', [2, 4], [12, 24], 90, [0.35, 0.62]),
    ...tier(12, 'md', [5, 7], [16, 28], 140, [0.24, 0.42], [0.6, 1.2]),
    ...tier(8, 'lg', [9, 15], [20, 34], 200, [0.15, 0.28], [1.5, 3]),
  ];
})();

/* Shared season + preference state. Re-checks when the tab comes back (a page left open
   across midnight on 30 November picks December up without a reload) and hourly. */
const useSnow = () => {
  const [inSeason, setInSeason] = useState(isChristmasSeason);
  const [on, setOn] = useState(readSnowPref);

  useEffect(() => {
    const check = () => setInSeason(isChristmasSeason());
    const sync = () => setOn(readSnowPref());

    document.addEventListener('visibilitychange', check);
    window.addEventListener(SNOW_EVENT, sync);
    const timer = window.setInterval(check, 60 * 60 * 1000);

    return () => {
      document.removeEventListener('visibilitychange', check);
      window.removeEventListener(SNOW_EVENT, sync);
      window.clearInterval(timer);
    };
  }, []);

  return { inSeason, on };
};

export const Snowfall = () => {
  const { inSeason, on } = useSnow();

  /* Mirror the stored choice on <html> so the CSS can cut the layer instantly. */
  useEffect(() => {
    document.documentElement.setAttribute('data-snow', on ? 'on' : 'off');
  }, [on]);

  if (!inSeason || !on) return null;

  return (
    <div className="snow" aria-hidden="true">
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className={`snow__flake snow__flake--${flake.tier}`}
          style={
            {
              left: `${flake.left}%`,
              width: flake.size,
              height: flake.size,
              animationDuration: `${flake.duration}s, ${flake.twinkle}s`,
              animationDelay: `${flake.delay}s, ${flake.twinkleDelay}s`,
              '--snow-a': flake.alpha,
              '--snow-drift': `${flake.drift}px`,
              '--snow-blur': `${flake.blur ?? 0}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
};

/* The seasonal layer is decoration that starts on its own and runs for more than five
   seconds, so it ships with a word-sized pause in the footer (only in December). */
export const SnowToggle = () => {
  const { inSeason, on } = useSnow();

  if (!inSeason) return null;

  return (
    <button
      type="button"
      className="f-top f-snow inline-flex items-center px-1 text-xs font-medium transition-colors"
      /* the visible word is the action ("Snow off"); the accessible name says what it
         pauses, so assistive tech and the motion audit both find the control */
      aria-label={on ? 'Turn off the snow animation' : 'Turn on the snow animation'}
      onClick={() => applySnowPref(!on)}
    >
      {on ? 'Snow off' : 'Snow on'}
    </button>
  );
};
