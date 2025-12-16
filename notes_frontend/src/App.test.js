import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { getApiBase } from './api/client';

test('renders Notes app home route', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );
  // The list will show one of these states:
  const loading = screen.getByText(/loading/i);
  expect(loading).toBeInTheDocument();
});

test('api base helper uses localhost fallback when env not set', () => {
  const base = getApiBase();
  expect(base).toMatch(/http:\/\/localhost:4000\/api/);
});
