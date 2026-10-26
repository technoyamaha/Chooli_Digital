import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { buildPageNavigation } from '../../../utils/headerMenu';
import HeaderNavigation from '../HeaderNavigation';

const pages = [
  { id: 10, title: 'Services', slug: 'services', parentId: null },
  { id: 20, title: 'PPC Management', slug: 'ppc', parentId: 10 },
  { id: 30, title: 'Google Ads Management', slug: 'google-ads', parentId: 20 },
  { id: 40, title: 'SEO', slug: 'seo', parentId: 10 },
];
it('builds nested links from actual page IDs and preserves their priority order', () => {
  const tree = buildPageNavigation(pages);
  expect(tree[0].id).toBe(10);
  expect(tree[0].children.map((page) => page.id)).toEqual([20, 40]);
  expect(tree[0].children[0].children[0]).toMatchObject({ id: 30, href: '/google-ads' });
});
it('renders three page levels with linked parents and independent expand controls', () => {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><HeaderNavigation items={buildPageNavigation(pages)} /></MemoryRouter>);
  expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services');
  fireEvent.click(screen.getByRole('button', { name: 'Expand Services submenu' }));
  fireEvent.click(screen.getByRole('button', { name: 'Expand PPC Management submenu' }));
  expect(screen.getByRole('link', { name: 'Google Ads Management' })).toHaveAttribute('href', '/google-ads');
});
it('hides branches whose ancestor is missing from the published header pages', () => {
  expect(buildPageNavigation(pages.filter((page) => page.id !== 10))).toEqual([]);
});
it('handles string parent IDs and malformed cycles without hanging', () => {
  expect(buildPageNavigation(pages.map((page) => ({ ...page, parentId: page.parentId && String(page.parentId) })))[0].children[0].id).toBe(20);
  expect(buildPageNavigation([{ id: 1, parentId: 2 }, { id: 2, parentId: 1 }])).toEqual([]);
});
