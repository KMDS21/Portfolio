import { useEffect, useState } from 'react';
import { applySnowPref, isChristmasSeason, readSnowPref, SNOW_EVENT } from '../snow';

type Kind = 'dot' | 'glyph';

/* the three snowflake glyphs mixed into the field */
const GLYPHS = ['❄', '❅', '❆'];

type Flake = {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  alpha: number;
  kind: Kind;
  angle: number;
  spin: number;
  shape?: string;
};

type Layer = {
  host: HTMLElement;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  flakes: Flake[];
  rnd: () => number;
  w: number;
  h: number;
  visible: boolean;
};

/* A tiny seeded generator keeps the field identical on every start, so React re-renders
   (and StrictMode's double pass) never reshuffle the snow mid-fall. */
const mulberry32 = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/* Fine dots in their own range of sizes plus ❄ / ❅ / ❆ flakes: no balls, no glow, solid
   and crisp. Counts scale with the layer's area so a short footer or a phone gets a
   lighter field than a full landing section. */
const buildFlakes = (w: number, h: number, rnd: () => number): Flake[] => {
  const k = clamp(Math.sqrt((w * h) / (1440 * 900)), 0.45, 1);
  const out: Flake[] = [];

  const add = (
    n: number,
    size: [number, number],
    speed: [number, number],
    alpha: [number, number],
    kind: Kind
  ) => {
    for (let i = 0; i < Math.round(n * k); i++) {
      out.push({
        x: rnd() * w,
        y: rnd() * h,
        size: size[0] + rnd() * (size[1] - size[0]),
        speed: speed[0] + rnd() * (speed[1] - speed[0]),
        drift: rnd() * Math.PI * 2,
        alpha: alpha[0] + rnd() * (alpha[1] - alpha[0]),
        kind,
        angle: rnd() * Math.PI * 2,
        spin: (rnd() - 0.5) * 0.03,
        shape: kind === 'glyph' ? GLYPHS[Math.floor(rnd() * GLYPHS.length)] : undefined,
      });
    }
  };

  /* the fine flakes come in two bands, so the field never looks uniform */
  add(20, [1, 2], [0.45, 1], [0.4, 0.62], 'dot');
  add(20, [2.5, 4], [0.35, 0.9], [0.32, 0.5], 'dot');
  add(14, [10, 24], [0.25, 0.6], [0.3, 0.55], 'glyph');

  return out;
};

/* The layer's ink is a plain hex per theme, so the canvas can parse it in every browser
   (a computed color-mix() is not guaranteed to be a usable fillStyle). */
const readInk = (el: Element): string => {
  const v = getComputedStyle(el).getPropertyValue('--snow-ink').trim();
  if (v && !v.includes('color-mix')) return v;
  return document.documentElement.getAttribute('data-theme') === 'dark' ? '#eef3ff' : '#8f97f4';
};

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

const FONT = '"Segoe UI Symbol", "Apple Symbols", "Noto Sans Symbols 2", "DejaVu Sans", sans-serif';

/* Every section gets its own layer: a canvas painted inside the section, above the
   section's own background but below its content (z-index -1 within the section's
   stacking context). That is what keeps flakes from crossing cards, text and tiles —
   they are weather behind the page, not a sticker over it. The hero's fold background
   is a child at z-index 0, so the hero layer sits at 0 instead and stays under the
   content, which is raised. One rAF loop drives every layer that is on screen. */
export const Snowfall = () => {
  const { inSeason, on } = useSnow();

  /* Mirror the stored choice on <html> so the CSS can cut every layer instantly. */
  useEffect(() => {
    document.documentElement.setAttribute('data-snow', on ? 'on' : 'off');
  }, [on]);

  useEffect(() => {
    if (!inSeason || !on) return;
    if (document.documentElement.getAttribute('data-motion') === 'off') return;
    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const hosts = Array.from(
      document.querySelectorAll<HTMLElement>('main > section, footer.footer')
    );
    if (!hosts.length) return;

    const layers: Layer[] = [];
    const glyphSprites = new Map<string, HTMLCanvasElement>();
    let ink = document.documentElement.getAttribute('data-theme') === 'dark' ? '#eef3ff' : '#8f97f4';

    const glyphSprite = (shape: string, fontSize: number) => {
      const size = Math.max(10, Math.round(fontSize));
      const key = `${shape}:${size}`;
      const hit = glyphSprites.get(key);
      if (hit) return hit;

      const pad = 2;
      const box = size + pad * 2;
      const sprite = document.createElement('canvas');
      sprite.width = sprite.height = box;
      const g = sprite.getContext('2d');
      if (g) {
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = `${size}px ${FONT}`;
        g.fillStyle = ink;
        g.fillText(shape, box / 2, box / 2);
      }
      glyphSprites.set(key, sprite);
      return sprite;
    };

    const resize = (layer: Layer) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, layer.host.clientWidth);
      const h = Math.max(1, layer.host.clientHeight);
      layer.w = w;
      layer.h = h;
      layer.canvas.width = Math.round(w * dpr);
      layer.canvas.height = Math.round(h * dpr);
      layer.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // draw in css pixels, stay crisp on retina
      layer.flakes = buildFlakes(w, h, layer.rnd);
    };

    const setup = (host: HTMLElement, seed: number) => {
      const canvas = document.createElement('canvas');
      canvas.className = host.classList.contains('hero') ? 'snow snow--hero' : 'snow';
      canvas.setAttribute('aria-hidden', 'true');
      /* append rather than prepend: React owns the section's children, and an extra node
         at the end never becomes the anchor for an insertBefore */
      host.appendChild(canvas);

      let ctx: CanvasRenderingContext2D | null = null;
      try {
        ctx = canvas.getContext('2d');
      } catch {
        ctx = null; // a jsdom without the canvas package throws instead of returning null
      }
      if (!ctx) {
        canvas.remove(); // nothing to draw into (tests, a headless profile)
        return null;
      }

      const layer: Layer = {
        host,
        canvas,
        ctx,
        flakes: [],
        rnd: mulberry32(seed),
        w: 0,
        h: 0,
        visible: true,
      };
      ink = readInk(canvas);
      resize(layer);
      layers.push(layer);
      return layer;
    };

    hosts.forEach((host, i) => setup(host, 20261201 + i * 997));

    const draw = (layer: Layer) => {
      const { ctx, flakes, w, h, rnd } = layer;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      for (const f of flakes) {
        f.y += f.speed;
        f.drift += 0.01;
        f.x += Math.sin(f.drift) * 0.6;
        if (f.y > h + 16) {
          f.y = -16;
          f.x = rnd() * w;
        }
        if (f.x < -16) f.x = w + 16;
        else if (f.x > w + 16) f.x = -16;

        if (f.kind === 'glyph') {
          const sprite = glyphSprite(f.shape ?? GLYPHS[0], f.size);
          ctx.save();
          ctx.globalAlpha = f.alpha;
          ctx.translate(f.x, f.y);
          ctx.rotate(f.angle);
          ctx.drawImage(sprite, -sprite.width / 2, -sprite.height / 2);
          ctx.restore();
          f.angle += f.spin;
        } else {
          ctx.globalAlpha = f.alpha;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    const frame = () => {
      for (const layer of layers) if (layer.visible) draw(layer);
      raf = window.requestAnimationFrame(frame);
    };
    const play = () => {
      if (!raf) raf = window.requestAnimationFrame(frame);
    };
    const pause = () => {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    /* only animate the sections near the viewport: a tall page can host several layers
       without painting all of them every frame */
    const io =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                const layer = layers.find((l) => l.canvas === entry.target);
                if (layer) layer.visible = entry.isIntersecting;
              }
            },
            { rootMargin: '120px' }
          )
        : null;
    for (const layer of layers) io?.observe(layer.canvas);

    const ro =
      typeof ResizeObserver === 'function'
        ? new ResizeObserver((entries) => {
            for (const entry of entries) {
              const layer = layers.find((l) => l.host === entry.target);
              if (layer) resize(layer);
            }
          })
        : null;
    for (const layer of layers) ro?.observe(layer.host);

    /* the theme switch swaps the ink: repaint the glyph sprites once */
    const onTheme = () => {
      if (layers[0]) ink = readInk(layers[0].canvas);
      glyphSprites.clear();
    };

    const onVisibility = () => (document.hidden ? pause() : play());
    const onResize = () => layers.forEach(resize);

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    const themeObserver = new MutationObserver(onTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    if (!document.hidden) play();

    return () => {
      pause();
      io?.disconnect();
      ro?.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      themeObserver.disconnect();
      for (const layer of layers) layer.canvas.remove();
    };
  }, [inSeason, on]);

  return null;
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
