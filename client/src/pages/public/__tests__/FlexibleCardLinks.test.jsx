import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import FlexiblePageRenderer from '../FlexiblePageRenderer';

const mountCard = (fields) => render(
  <MemoryRouter>
    <FlexiblePageRenderer data={{ sections: [{
      id: 'services', type: 'cards', cardLayout: 'service_scope',
      cards: [{ id: 'landing', title: 'Landing Page Design', linkUrl: '/old-card-link', ...fields }],
    }] }} />
  </MemoryRouter>,
);

it('links only the selected footer words and leaves the card title unlinked', () => {
  mountCard({ footerLabel: 'Build custom landing pages that support <a href="/ppc-management">PPC management services</a>.' });
  const link = screen.getByRole('link', { name: 'PPC management services' });
  expect(link).toHaveAttribute('href', '/ppc-management');
  expect(link.closest('a a')).toBeNull();
  expect(screen.getAllByRole('link')).toHaveLength(1);
  expect(screen.getByRole('heading', { name: 'Landing Page Design' }).closest('a')).toBeNull();
});

it('supports inline links in footer meta', () => {
  mountCard({ linkUrl: '', footerMeta: 'Support <a href="/ppc-management">PPC management services</a>.' });
  expect(screen.getByRole('link', { name: 'PPC management services' })).toHaveAttribute('href', '/ppc-management');
});

it('keeps existing plain text footer links working', () => {
  mountCard({ footerLabel: 'Learn about landing pages' });
  expect(screen.getByRole('link', { name: 'Learn about landing pages' })).toHaveAttribute('href', '/old-card-link');
  expect(screen.getAllByRole('link')).toHaveLength(1);
});
