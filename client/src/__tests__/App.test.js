import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders the brand wordmark', () => {
  render(<App />);
  // The brand "Events & News" appears in both the top bar and the footer,
  // so assert at least one match instead of exactly one.
  expect(screen.getAllByText(/Events & News/i).length).toBeGreaterThan(0);
});
