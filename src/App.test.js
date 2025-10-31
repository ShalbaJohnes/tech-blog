import { render, screen } from '@testing-library/react';
import App from './App';

test('renders tech blog header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Tech Blog: AI & Automation Trends/i);
  expect(headerElement).toBeInTheDocument();
});

test('renders blog posts', () => {
  render(<App />);
  const postTitle = screen.getByText(/The Rise of AI in Software Development/i);
  expect(postTitle).toBeInTheDocument();
});

test('renders read more buttons', () => {
  render(<App />);
  const readMoreButtons = screen.getAllByText(/Read More/i);
  expect(readMoreButtons).toHaveLength(3);
});
