import { render, screen } from '@testing-library/react';
import App from './App';

test('renders workshop store heading', () => {
  render(<App />);
  const heading = screen.getByText(/ultra mega bargain depot/i);
  expect(heading).toBeInTheDocument();
});
