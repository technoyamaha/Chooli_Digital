import { render, screen } from '@testing-library/react';
import { MemoryRouter, Outlet, Route, Routes } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import NestedPageRoute from '../NestedPageRoute';
import api from '../../../services/api';
import { InitialDataProvider } from '../../../context/InitialDataContext';

vi.mock('../../../services/api', () => ({ default: { get: vi.fn() } }));
vi.mock('../SinglePage', () => ({ default: ({ resolvedPage }) => <p>Generic content: {resolvedPage.title}</p> }));

const page = { id: 11, slug: 'seo-new/web-dev', path: '/seo-new/web-dev', title: 'Web Development', content: '' };
const apiData = [{ section_key: 'hero_section', fields: [{ field_key: 'section_title', field_value: 'Website sections loaded' }] }];
const mount = (data = {}, url = '/seo-new/web-dev') => render(
  <InitialDataProvider data={data}>
    <MemoryRouter initialEntries={[url]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes><Route element={<Outlet context={{ setBannerTitle: vi.fn() }} />}>
        <Route path="*" element={<NestedPageRoute />} />
      </Route></Routes>
    </MemoryRouter>
  </InitialDataProvider>,
);

beforeEach(() => { vi.clearAllMocks(); });

it('resolves the manually saved path then loads the existing web development sections', async () => {
  api.get.mockImplementation(async (url) => {
    if (url === '/public/pages/slug/seo-new%2Fweb-dev') return { data: { page } };
    if (url === '/services/web-dev') return { data: { data: apiData } };
    throw new Error(`Unexpected endpoint ${url}`);
  });
  mount();
  expect(await screen.findByText('Website sections loaded')).toBeVisible();
  expect(api.get).toHaveBeenCalledWith('/services/web-dev');
});

it('rejects an unsaved URL instead of displaying web development content', async () => {
  api.get.mockRejectedValue({ response: { status: 404 } });
  mount({}, '/wrong-parent/web-dev');
  expect(await screen.findByText('Page not found')).toBeVisible();
  expect(api.get).not.toHaveBeenCalledWith('/services/web-dev');
});

it('uses hydrated web development sections without fetching again', () => {
  mount({ route: { type: 'web-dev', pathname: page.path, page, apiData } });
  expect(screen.getByText('Website sections loaded')).toBeVisible();
  expect(api.get).not.toHaveBeenCalled();
});

it('preserves flexible pages using a reserved service slug', async () => {
  api.get.mockResolvedValue({ data: { page: { ...page, content: JSON.stringify({ layout: 'flexible', sections: [] }) } } });
  mount();
  expect(await screen.findByText('Generic content: Web Development')).toBeVisible();
  expect(api.get).not.toHaveBeenCalledWith('/services/web-dev');
});
