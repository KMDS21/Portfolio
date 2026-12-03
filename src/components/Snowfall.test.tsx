import { fireEvent, render, screen } from '@testing-library/react';
import { isChristmasSeason } from '../snow';
import { Snowfall, SnowToggle } from './Snowfall';

jest.mock('../snow', () => ({
  ...jest.requireActual('../snow'),
  isChristmasSeason: jest.fn(() => true),
}));

const season = isChristmasSeason as jest.Mock;

beforeEach(() => {
  season.mockReturnValue(true);
  window.localStorage.clear();
  document.documentElement.removeAttribute('data-snow');
});

it('snows in December: a quiet fixed layer of flakes', () => {
  const { container } = render(<Snowfall />);

  const layer = container.querySelector('.snow');
  expect(layer).not.toBeNull();
  expect(layer).toHaveAttribute('aria-hidden', 'true');
  // a mixed field: 64 fine flakes + 12 mid balls + 8 large near balls
  expect(container.querySelectorAll('.snow__flake')).toHaveLength(84);
  expect(container.querySelectorAll('.snow__flake--lg')).toHaveLength(8);
  expect(container.querySelectorAll('.snow__flake--md')).toHaveLength(12);
});

it('renders nothing outside December', () => {
  season.mockReturnValue(false);
  const { container } = render(<Snowfall />);

  expect(container.querySelector('.snow')).toBeNull();
  expect(screen.queryByRole('button')).toBeNull(); // the pause hides with the effect
});

it('can be turned off and back on again', () => {
  const { container } = render(
    <>
      <Snowfall />
      <SnowToggle />
    </>
  );

  expect(container.querySelectorAll('.snow__flake')).toHaveLength(84);

  fireEvent.click(screen.getByRole('button', { name: /turn off the snow animation/i }));
  expect(window.localStorage.getItem('portfolio-snow')).toBe('off');
  expect(container.querySelector('.snow')).toBeNull();
  expect(document.documentElement.getAttribute('data-snow')).toBe('off');

  fireEvent.click(screen.getByRole('button', { name: /turn on the snow animation/i }));
  expect(window.localStorage.getItem('portfolio-snow')).toBe('on');
  expect(container.querySelectorAll('.snow__flake')).toHaveLength(84);
});

it('stays off across a reload once the visitor has chosen', () => {
  window.localStorage.setItem('portfolio-snow', 'off');
  const { container } = render(<Snowfall />);

  expect(container.querySelector('.snow')).toBeNull();
});
