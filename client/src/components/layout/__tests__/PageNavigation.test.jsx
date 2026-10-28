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
  expect(tree[0].children[1].href).toBe('/seo');
});
it('renders parent and leaf pages as links with separate dropdown toggles', () => {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><HeaderNavigation items={buildPageNavigation(pages)} /></MemoryRouter>);
  expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services');
  fireEvent.click(screen.getByRole('button', { name: 'Toggle Services submenu' }));
  expect(screen.getByRole('link', { name: 'PPC Management' })).toHaveAttribute('href', '/ppc');
  fireEvent.click(screen.getByRole('button', { name: 'Toggle PPC Management submenu' }));
  expect(screen.getByRole('link', { name: 'Google Ads Management' })).toHaveAttribute('href', '/google-ads');
});
it('hides branches whose ancestor is missing from the published header pages', () => {
  expect(buildPageNavigation(pages.filter((page) => page.id !== 10))).toEqual([]);
});
it('uses the complete manual slug without adding the menu parent', () => {
  const tree = buildPageNavigation(pages.map((page) => page.id === 20 ? { ...page, slug: 'services/ppc' } : page));
  expect(tree[0].children[0].href).toBe('/services/ppc');
  expect(tree[0].children[0].children[0].href).toBe('/google-ads');
  const moved = buildPageNavigation(pages.map((page) => page.id === 20 ? { ...page, slug: 'custom/ppc', parentId: 40 } : page));
  expect(moved[0].children[0].children[0].href).toBe('/custom/ppc');
});
it('handles string parent IDs and malformed cycles without hanging', () => {
  expect(buildPageNavigation(pages.map((page) => ({ ...page, parentId: page.parentId && String(page.parentId) })))[0].children[0].id).toBe(20);
  expect(buildPageNavigation([{ id: 1, parentId: 2 }, { id: 2, parentId: 1 }])).toEqual([]);
});
