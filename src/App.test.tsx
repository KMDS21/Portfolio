import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the hero heading and primary navigation', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { level: 1, name: /kaveesha de silva/i })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('navigation', { name: /main navigation/i })
  ).toBeInTheDocument();
});

test('renders the featured projects and about sections', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { level: 2, name: /featured projects/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { level: 2, name: /about me/i })
  ).toBeInTheDocument();
});

test('renders exactly one navbar', () => {
  render(<App />);

  expect(
    screen.getAllByRole('navigation', { name: /main navigation/i })
  ).toHaveLength(1);
});
