import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import HeaderNavigation from '../HeaderNavigation';

const items = [{ id: 'services', label: 'Services', href: '', children: [
  { id: 'seo', label: 'SEO', href: '/seo' },
  { id: 'ppc', label: 'PPC Management', href: '', children: [
    { id: 'ads', label: 'Paid Ads', href: '/paid-ads' },
    { id: 'google', label: 'Google Ads Management', href: '/google-ads' },
  ] },
] }];
const CurrentPath = () => <output data-testid="current-path">{useLocation().pathname}</output>;
const mount = (navigation = items) => render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><HeaderNavigation items={navigation} /><CurrentPath /></MemoryRouter>);
describe('Nested header navigation', () => {
  it('opens each level independently and follows nested links', () => {
    mount();
    expect(screen.queryByRole('link', { name: 'SEO' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Services' }));
    expect(screen.getByRole('link', { name: 'SEO' })).toHaveAttribute('href', '/seo');
    const ppc = screen.getByRole('button', { name: 'PPC Management' });
    fireEvent.click(ppc);
    const ads = screen.getByRole('link', { name: 'Google Ads Management' });
    expect(ads).toHaveAttribute('href', '/google-ads');
    fireEvent.click(ads);
    expect(ppc).toHaveAttribute('aria-expanded', 'false');
  });
  it('closes the nearest submenu on Escape and returns focus to its toggle', () => {
    mount();
    fireEvent.click(screen.getByRole('button', { name: 'Services' }));
    const ppc = screen.getByRole('button', { name: 'PPC Management' });
    fireEvent.click(ppc);
    const link = screen.getByRole('link', { name: 'Paid Ads' });
    link.focus(); fireEvent.keyDown(link, { key: 'Escape' });
    expect(ppc).toHaveFocus();
    expect(ppc).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: 'Services' })).toHaveAttribute('aria-expanded', 'true');
  });
  it('dismisses all open branches when clicking outside', () => {
    mount();
    fireEvent.click(screen.getByRole('button', { name: 'Services' }));
    fireEvent.pointerDown(document.body);
    expect(screen.getByRole('button', { name: 'Services' })).toHaveAttribute('aria-expanded', 'false');
  });
  it('navigates a parent label and keeps its submenu open, including on repeated clicks', () => {
    mount([{ ...items[0], href: '/services' }]);
    const link = screen.getByRole('link', { name: 'Services' });
    expect(link).toHaveAttribute('href', '/services');
    fireEvent.click(link);
    expect(screen.getByTestId('current-path')).toHaveTextContent('/services');
    expect(screen.getByRole('link', { name: 'SEO' })).toBeVisible();
    const toggle = screen.getByRole('button', { name: 'Toggle Services submenu' });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(link);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
  });
  it('keeps ancestors open when navigating a nested parent and closes on a leaf link', () => {
    mount([{ ...items[0], href: '/services', children: [
      { ...items[0].children[1], href: '/ppc' },
    ] }]);
    fireEvent.click(screen.getByRole('link', { name: 'Services' }));
    fireEvent.click(screen.getByRole('link', { name: 'PPC Management' }));
    expect(screen.getByTestId('current-path')).toHaveTextContent('/ppc');
    expect(screen.getByRole('link', { name: 'Paid Ads' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Toggle Services submenu' })).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(screen.getByRole('link', { name: 'Paid Ads' }));
    expect(screen.getByTestId('current-path')).toHaveTextContent('/paid-ads');
    expect(screen.getByRole('button', { name: 'Toggle Services submenu' })).toHaveAttribute('aria-expanded', 'false');
  });
  it('opens linked parents on hover and toggles their arrows without navigating', () => {
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })));
    mount([{ ...items[0], href: '/services' }]);
    const toggle = screen.getByRole('button', { name: 'Toggle Services submenu' });
    fireEvent.mouseEnter(toggle.closest('li'));
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    fireEvent.mouseLeave(toggle.closest('li'));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByTestId('current-path')).toHaveTextContent(/^\/$/);
    vi.unstubAllGlobals();
  });
  it('renders HTTP links as normal anchors', () => {
    const { container } = mount([{ id: 'external', label: 'External', href: 'https://example.com' }]);
    expect(within(container).getByRole('link', { name: 'External' })).toHaveAttribute('href', 'https://example.com');
  });
  it('opens on desktop hover and closes when the pointer leaves', () => {
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })));
    mount();
    const services = screen.getByRole('button', { name: 'Services' });
    fireEvent.mouseEnter(services.closest('li'));
    expect(services).toHaveAttribute('aria-expanded', 'true');
    fireEvent.mouseLeave(services.closest('li'));
    expect(services).toHaveAttribute('aria-expanded', 'false');
    vi.unstubAllGlobals();
  });
  it('keeps right-edge menus flipped when reopened', () => {
    const rect = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function () {
      return this.classList.contains('header-menu-panel') ? { width: 240 } : { left: 900, right: 1000 };
    });
    mount();
    const services = screen.getByRole('button', { name: 'Services' });
    fireEvent.click(services);
    expect(services.closest('li').className).toContain('header-menu-flip');
    fireEvent.click(services); fireEvent.click(services);
    expect(services.closest('li').className).toContain('header-menu-flip');
    rect.mockRestore();
  });
});
