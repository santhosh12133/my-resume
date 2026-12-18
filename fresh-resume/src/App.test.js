import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the resume with working professional and project links', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Santhosh Kumar N/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href', 'https://www.linkedin.com/in/santhosh-kumar-n-4b4b84310/'
  );
  expect(screen.getByRole('link', { name: 'CivicFix' })).toHaveAttribute(
    'href', 'https://github.com/santhosh12133/CivicGuardAI'
  );
});
