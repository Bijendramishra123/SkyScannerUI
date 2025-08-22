import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Reservation Date header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Reservation Date/i); // matches your current <h1>
  expect(headerElement).toBeInTheDocument();
});

test('renders Continue button', () => {
  render(<App />);
  const buttonElement = screen.getByText(/Continue/i); // matches your button
  expect(buttonElement).toBeInTheDocument();
});
