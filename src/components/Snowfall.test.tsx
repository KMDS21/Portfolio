import { fireEvent, render, screen } from '@testing-library/react';
import { isChristmasSeason } from '../snow';
import { Snowfall, SnowToggle } from './Snowfall';

jest.mock('../snow', () => ({
  ...jest.requireActual('../snow'),
  isChristmasSeason: jest.fn(() => true),
}));

const season = isChristmasSeason as jest.Mock;

/* jsdom has no 2D canvas; a no-op context is enough for the mount path. */
const drawStub = {
  clearRect: () => undefined,
  beginPath: () => undefined,
  arc: () => undefined,
  fill: () => undefined,
  save: () => undefined,
  restore: () => undefined,
  translate: () => undefined,
  rotate: () => undefined,
  drawImage: () => undefined,
  setTransform: () => undefined,
  fillText: () => undefined,
  fillStyle: '',
  globalAlpha: 1,
  textAlign: 'center',
  textBaseline: 'middle',
  font: '',
} as unknown as CanvasRenderingContext2D;

beforeEach(() => {
  season.mockReturnValue(true);
  window.localStorage.clear();
  document.documentElement.removeAttribute('data-snow');
  (
    HTMLCanvasElement.prototype as unknown as { getContext: () => CanvasRenderingContext2D }
  ).getContext = () => drawStub;

  document.body.innerHTML = `
    <main>
      <section class="hero" id="hero"><div class="wrap">Hero</div></section>
      <section class="section" id="about"><div class="wrap">About</div></section>
    </main>
    <footer class="footer"><div class="wrap">Footer</div></footer>`;
});

it('snows in December: one layer per section, behind the content', () => {
  render(<Snowfall />);

  const layers = document.querySelectorAll('canvas.snow');
  expect(layers).toHaveLength(3);
  layers.forEach((layer) => expect(layer).toHaveAttribute('aria-hidden', 'true'));
  // the hero's fold background sits at z-index 0, so its layer takes the hero modifier
  expect(document.querySelector('#hero > .snow')?.classList.contains('snow--hero')).toBe(true);
});

it('renders nothing outside December', () => {
  season.mockReturnValue(false);
  render(<Snowfall />);

  expect(document.querySelector('canvas.snow')).toBeNull();
  expect(screen.queryByRole('button')).toBeNull(); // the pause hides with the effect
});

it('can be turned off and back on again', () => {
  render(
    <>
      <Snowfall />
      <SnowToggle />
    </>
  );

  expect(document.querySelectorAll('canvas.snow')).toHaveLength(3);

  fireEvent.click(screen.getByRole('button', { name: /turn off the snow animation/i }));
  expect(window.localStorage.getItem('portfolio-snow')).toBe('off');
  expect(document.querySelector('canvas.snow')).toBeNull();
  expect(document.documentElement.getAttribute('data-snow')).toBe('off');

  fireEvent.click(screen.getByRole('button', { name: /turn on the snow animation/i }));
  expect(window.localStorage.getItem('portfolio-snow')).toBe('on');
  expect(document.querySelectorAll('canvas.snow')).toHaveLength(3);
});

it('stays off across a reload once the visitor has chosen', () => {
  window.localStorage.setItem('portfolio-snow', 'off');
  render(<Snowfall />);

  expect(document.querySelector('canvas.snow')).toBeNull();
});
