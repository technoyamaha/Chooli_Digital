import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom';
import PublicLayout from '../PublicLayout';
import SinglePage from '../../pages/public/SinglePage';
import { InitialDataProvider } from '../../context/InitialDataContext';
import { createFlexiblePageData, serializeFlexiblePageContent } from '../../utils/flexiblePage';
import api from '../../services/api';

vi.mock('../../services/api', () => ({ default: { get: vi.fn() } }));
vi.mock('../../components/layout/Header', () => ({ default: () => null }));
vi.mock('../../components/layout/Banner', () => ({ default: () => null }));
vi.mock('../../components/common/SEO', () => ({ default: () => null }));

afterEach(() => { cleanup(); vi.clearAllMocks(); });

const page = (slug, sections) => ({
  slug, title: slug, content: serializeFlexiblePageContent(createFlexiblePageData({ sections })),
});
const bannerPage = page('link-building', [{
  id: 'orange', type: 'cta_banner', title: '<h2>Page-specific outreach CTA</h2>',
  buttonText: 'Discuss outreach', buttonUrl: '/contact',
}]);

const PageRoute = () => {
  const navigate = useNavigate();
  return <><button onClick={() => navigate('/plain')}>Open plain page</button><SinglePage /></>;
};

const app = (initialPage) => (
  <InitialDataProvider data={{
    layout: { settings: { preFooterCtaText: 'Shared footer CTA' } },
    route: { type: 'page', page: initialPage },
  }}>
    <MemoryRouter initialEntries={[`/${initialPage.slug}`]}>
      <Routes><Route element={<PublicLayout />}><Route path="/:slug" element={<PageRoute />} /></Route></Routes>
    </MemoryRouter>
  </InitialDataProvider>
);

describe('Public layout orange CTA selection', () => {
  it('renders only the page CTA in server-rendered HTML', () => {
    const html = renderToString(app(bannerPage));
    expect(html).toContain('Page-specific outreach CTA');
    expect(html).not.toContain('Shared footer CTA');
    expect(html).toContain('footer-botom-grid');
  });

  it('restores the shared CTA when navigating to a page without an orange banner', async () => {
    api.get.mockResolvedValue({ data: { page: page('plain', []) } });
    render(app(bannerPage));
    expect(screen.getByText('Page-specific outreach CTA')).toBeInTheDocument();
    expect(screen.queryByText('Shared footer CTA')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Open plain page' }));
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/public/pages/slug/plain'));
    expect(await screen.findByText('Shared footer CTA')).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText('Page-specific outreach CTA')).not.toBeInTheDocument());
  });

  it('keeps the shared CTA when the orange section is empty', () => {
    render(app(page('empty', [{ id: 'empty', type: 'cta_banner', title: '<p><br></p>' }])));
    expect(screen.getByText('Shared footer CTA')).toBeInTheDocument();
  });
});
