import { render, screen } from '@testing-library/react';
import App from './App';

test('renders welcome message on homepage', () => {
  render(<App />);
  const welcomeElement = screen.getByText(/Welcome to our portal/i);
  expect(welcomeElement).toBeInTheDocument();
});
