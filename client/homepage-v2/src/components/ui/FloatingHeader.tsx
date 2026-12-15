'use client';

import { useEffect, useRef, useState } from 'react';
import { INTRO, LINKS, THEME_SWITCH } from '@/lib/animation/config';
import { introClock } from '@/lib/animation/introClock';
import { ThemeToggle } from './ThemeToggle';
import { BrandButton } from './BrandButton';

interface NavLink {
  label: string;
  href: string;
}
interface SubLink extends NavLink {
  /** a third level under a sub-page (e.g. E-Commerce Ads -> Shopify Ads) */
  children?: NavLink[];
}
interface NavGroup extends NavLink {
  children?: SubLink[];
  /** row icon key in ROW_ICONS when it is not the label itself (default: pin) */
  icon?: string;
  /** one short line under the row's name (Industries) */
  description?: string;
}
interface NavItem extends NavLink {
  /** submenu: groups (Services) or a flat list of links (Location) */
  groups?: NavGroup[];
  /** submenu title shown as plain text instead of the "All …" link (the list has its own) */
  heading?: string;
  /** short line under the submenu list */
  note?: string;
}

const S = LINKS.site;

/** small line icons for submenu rows: one per service, a pin for locations (24 x 24) */
const ICON = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const ROW_ICONS: Record<string, React.ReactNode> = {
  SEO: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </svg>
  ),
  'PPC Management': (
    <svg viewBox="0 0 24 24" {...ICON}>
      <path d="M3.5 9.5h4l9-5v15l-9-5h-4z" />
      <path d="M7.5 9.5v5M5.8 14.5l1.4 5h2.4l-1-5" />
    </svg>
  ),
  'Web Development': (
    <svg viewBox="0 0 24 24" {...ICON}>
      <path d="m8.5 5.5-6 6.5 6 6.5M15.5 5.5l6 6.5-6 6.5" />
    </svg>
  ),
  /** E-Commerce store rows: shopping bag */
  store: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <path d="M5 8h14l-1 12.5H6z" />
      <path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" />
    </svg>
  ),
  /* Industries */
  cart: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <path d="M3 4h2.2l2.3 10.5h10.8L20.5 7H6.4" />
      <circle cx="9.5" cy="19" r="1.4" />
      <circle cx="17" cy="19" r="1.4" />
    </svg>
  ),
  factory: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <path d="M3 20.5V9l5 3.2V9l5 3.2V9l5 3.2V4h3v16.5z" />
      <path d="M7 16.5h2M11.5 16.5h2M16 16.5h2" />
    </svg>
  ),
  home: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <path d="m3.5 11 8.5-7 8.5 7" />
      <path d="M5.5 9.5v11h13v-11" />
      <path d="M10 20.5v-6h4v6" />
    </svg>
  ),
  briefcase: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2M3 12.5h18" />
    </svg>
  ),
  health: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 6.6 4.5 4.5 0 0 1 20 9.5c0 6.1-8 11-8 11Z" />
      <path d="M7 12h2.5l1.5-2.5 2 5 1.5-2.5H17" />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
    </svg>
  ),
  /** "View All Locations": folded map */
  map: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <path d="m3 6.5 6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z" />
      <path d="M9 4v13.5M15 6.5V20" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <path d="M12 21s7-5.6 7-11.2a7 7 0 0 0-14 0C5 15.4 12 21 12 21Z" />
      <circle cx="12" cy="9.8" r="2.4" />
    </svg>
  ),
};

/** same structure as the live site's main menu (choolidigitalmarketing.com) */
const NAV: NavItem[] = [
  { label: 'Home', href: '#intro' },
  {
    label: 'Services',
    href: '/homepage-v2/seo/',
    groups: [
      {
        label: 'SEO',
        /* the new v2 SEO page (same host: localhost:5173 in dev, the live domain in production).
           For now at /homepage-v2/seo/: /seo-v2 loops on the live server until its .htaccess
           lets that folder through */
        href: '/homepage-v2/seo/',
        children: [
          { label: 'Local SEO', href: `${S}/seo/local-seo` },
          { label: 'Link Building', href: `${S}/seo/link-building` },
        ],
      },
      {
        label: 'PPC Management',
        href: `${S}/ppc-management`,
        children: [
          { label: 'Google Ads Management', href: `${S}/ppc-management/google-ads` },
          { label: 'Local Service Ads', href: `${S}/ppc-management/local-service-ads` },
          { label: 'Meta Ads Management', href: `${S}/ppc-management/meta-ads` },
          {
            label: 'E-Commerce Ads',
            href: `${S}/ppc-management/ecommerce-ads`,
            children: [
              { label: 'Shopify Ads', href: `${S}/ppc-management/ecommerce-ads/shopify-ads` },
              { label: 'Amazon Ads', href: `${S}/ppc-management/ecommerce-ads/amazon-ads` },
              { label: 'Walmart Ads', href: `${S}/ppc-management/ecommerce-ads/walmart-ads` },
              { label: 'eBay Ads', href: `${S}/ppc-management/ecommerce-ads/ebay-ads` },
            ],
          },
        ],
      },
      {
        label: 'Web Development',
        href: `${S}/web-development`,
        children: [{ label: 'Web Design', href: `${S}/web-development/web-design` }],
      },
    ],
  },
  {
    label: 'E-Commerce',
    href: `${S}/ecommerce`,
    groups: [
      { label: 'Shopify Store Management', href: `${S}/ecommerce/shopify-store-management`, icon: 'store' },
      { label: 'Amazon Store Management', href: `${S}/ecommerce/amazon-store-management`, icon: 'store' },
      { label: 'Walmart Store Management', href: `${S}/ecommerce/walmart-store-management`, icon: 'store' },
      { label: 'eBay Store Management', href: `${S}/ecommerce/ebay-store-management`, icon: 'store' },
    ],
  },
  {
    label: 'Locations',
    href: LINKS.locations,
    heading: 'All Locations',
    groups: [
      { label: 'Louisville, KY', href: `${S}/locations/louisville-ky-digital-marketing` },
      { label: 'Jeffersonville, IN', href: `${S}/locations/jeffersonville-in-digital-marketing` },
      { label: 'New Albany, IN', href: `${S}/locations/new-albany-in-digital-marketing` },
      { label: 'Clarksville, IN', href: `${S}/locations/clarksville-in-digital-marketing` },
      { label: 'Sellersburg, IN', href: `${S}/locations/sellersburg-in-digital-marketing` },
      { label: 'View All Locations', href: LINKS.locations, icon: 'map' },
    ],
    note: 'Outside the area? We serve businesses nationwide.',
  },
  {
    label: 'Industries',
    href: LINKS.industries,
    heading: 'Industries We Serve',
    groups: [
      { label: 'E-Commerce & Retail', description: 'Online stores, marketplaces, retailers', href: `${S}/industries/ecommerce-retail`, icon: 'cart' },
      { label: 'Manufacturing & Industrial', description: 'Manufacturers, fabricators, industrial businesses', href: `${S}/industries/manufacturing-industrial`, icon: 'factory' },
      { label: 'Home Services & Contractors', description: 'Service businesses, trades, contractors', href: `${S}/industries/home-services-contractors`, icon: 'home' },
      { label: 'Professional Services', description: 'Attorneys, consultants, other professionals', href: `${S}/industries/professional-services`, icon: 'briefcase' },
      { label: 'Healthcare & Dental', description: 'Dentists and healthcare practices', href: `${S}/industries/healthcare-dental`, icon: 'health' },
      { label: 'View All Industries', href: LINKS.industries, icon: 'grid' },
    ],
  },
  { label: 'Blog', href: LINKS.blog },
  { label: 'About', href: LINKS.about },
  { label: 'Contact Us', href: LINKS.contact },
  { label: 'Giving Back', href: LINKS.givingBack },
];

/**
 * Floating header: a compact orange MENU button on the left; a morning / night scene switch
 * and a "Let's Talk" call to action on the right. Both slide in once the opening sequence reaches them; the menu
 * button opens a full-screen navigation panel.
 */
/**
 * `standalone`: for inner pages (no 3D intro). The header and logo show at once, and the logo
 * and the Home link go to the homepage instead of the #intro anchor.
 */
export function FloatingHeader({ standalone = false }: { standalone?: boolean } = {}) {
  const home = standalone ? '/homepage-v2/' : '#intro';
  const [shown, setShown] = useState(standalone);
  const [open, setOpen] = useState(false);
  /** main item whose submenu is shown on the right (hover / focus / click) */
  const [active, setActive] = useState<string | null>(null);
  const submenuOpen = NAV.some((n) => n.groups && n.label === active);
  /** the brand card fills the right side whenever no submenu is open */
  const brandShown = open && !submenuOpen;
  /**
   * Hover intent: while a submenu is open, pointing at another main item only switches after a
   * short pause, and reaching the submenu cancels the switch. So the pointer can travel
   * diagonally from "Services" to its sub-pages across other items without the submenu closing.
   */
  const switchTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hoverItem = (label: string | null) => {
    clearTimeout(switchTimer.current);
    if (label === active) return;
    if (!submenuOpen) return setActive(label);
    // another item with its own submenu (Services <-> Location): switch almost at once;
    // an item without one: a slightly longer pause, so a diagonal move into the open
    // submenu across Home / Industries / Blog... does not close it
    const hasSubmenu = NAV.some((n) => n.groups && n.label === label);
    switchTimer.current = setTimeout(() => setActive(label), hasSubmenu ? 80 : 220);
  };
  const keepSubmenu = () => clearTimeout(switchTimer.current);
  useEffect(() => {
    if (!open) {
      clearTimeout(switchTimer.current);
      setActive(null);
    }
  }, [open]);
  useEffect(() => () => clearTimeout(switchTimer.current), []);
  const button = useRef<HTMLButtonElement>(null);
  const [introOver, setPastIntro] = useState(false);
  const pastIntro = standalone || introOver;

  // the intro animation is over once the first white section has slid up to the header
  useEffect(() => {
    if (standalone) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const next = document.getElementById('after-intro');
      setPastIntro(!!next && next.getBoundingClientRect().top <= 90);
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, [standalone]);

  // appear when the opening sequence gets here (or after a safety delay if the 3D scene never starts)
  useEffect(() => {
    if (standalone) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      const e = introClock.elapsed();
      clearTimeout(timer);
      timer = setTimeout(() => setShown(true), Math.max(0, (INTRO.headerAt - Math.max(e, 0)) * 1000));
    };
    if (introClock.started) schedule();
    const off = introClock.onStart(schedule);
    const fallback = setTimeout(() => setShown(true), 9000);
    return () => {
      off();
      clearTimeout(timer);
      clearTimeout(fallback);
    };
  }, [standalone]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-4 z-50 flex items-center justify-between px-4 md:top-5 md:px-[3vw] ${shown ? 'header-in' : 'header-out'}`}
        aria-label="Site header"
      >
        <div className="flex items-center">
        {/* compact brand logo: joins the header once the 3D intro is over (the mountain word is
            the brand until then) */}
        <a
          href={home}
          aria-label="Chooli Digital Marketing - back to top"
          tabIndex={pastIntro ? 0 : -1}
          aria-hidden={!pastIntro}
          className="hdr-logo pointer-events-auto flex h-[44px] items-center overflow-hidden rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
          style={{
            width: pastIntro ? 52 : 0,
            marginRight: pastIntro ? 10 : 0,
            opacity: pastIntro ? 1 : 0,
            transform: pastIntro ? 'none' : 'translateX(-12px)',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/homepage-v2/brand/chooli-logo.svg" alt="" width={52} height={44} className="h-[38px] w-[52px] shrink-0 object-contain" />
        </a>
        {/* compact menu button (left) */}
        <button
          ref={button}
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
          className={`header-menu hdr-menu group pointer-events-auto cursor-pointer flex h-[42px] items-center gap-2.5 rounded-[10px] pl-3.5 pr-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:h-[44px] ${open ? 'is-open' : ''}`}
        >
          <span aria-hidden className="menu-icon">
            <span className="menu-icon-top" />
            <span className="menu-icon-bottom" />
          </span>
          <span className="font-sans text-[0.8rem] font-extrabold uppercase tracking-[0.18em] md:text-[0.95rem] md:tracking-[0.1em]">{open ? 'Close' : 'Menu'}</span>
        </button>
        </div>

        {/* scene switch + call to action (right) */}
        <div className="header-cta pointer-events-auto flex items-center gap-3">
        {/* morning / night switch: hidden for now (THEME_SWITCH in config.ts) */}
        {THEME_SWITCH && <ThemeToggle />}
        {/* click-to-call, beside the CTA (desktop; phones have "Call now" in the menu): the same
            brand pill as the CTA in its light tone - paper pill, orange dot with a phone icon */}
        <BrandButton href={LINKS.phone} size="sm" tone="light" icon="phone" ariaLabel="Call Chooli at 812-987-7007" className="!hidden md:!inline-flex">
          812-987-7007
        </BrandButton>
        {/* the one primary CTA (brand board: "Talk About Your Business"; navy on orange) */}
        <BrandButton href={LINKS.contact} size="sm" ariaLabel="Talk About Your Business">
          {/* phones: with the logo showing, the full label runs off the screen, so it shortens to the
              pages' own "Let's Talk" */}
          {standalone ? (
            <>
              <span className="sm:hidden">Let&rsquo;s Talk</span>
              <span className="max-sm:hidden">Talk About Your Business</span>
            </>
          ) : (
            'Talk About Your Business'
          )}
        </BrandButton>
        </div>
      </header>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 bg-brand-deep/[0.97] backdrop-blur-md transition-[opacity,visibility] duration-500 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        {/* desktop: the mountain photograph, very faint, filling the whole menu */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-cover bg-[center_60%] bg-no-repeat opacity-[0.13] mix-blend-screen grayscale md:block"
          style={{ backgroundImage: "url('/homepage-v2/images/how-we-work-bg.webp')" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(120%_90%_at_50%_100%,rgba(16,54,109,0)_0%,rgba(10,33,68,0.55)_100%)] md:block"
        />
        {/* clicking anywhere that is not a link or the submenu closes the menu */}
        <div
          className="relative h-full"
          onClick={(e) => {
            if (!(e.target as HTMLElement).closest('a, button, [data-submenu]')) setOpen(false);
          }}
        >
        <nav className="mx-auto flex h-full max-w-[1240px] items-center px-12 pb-10 pt-28 max-lg:px-8 max-md:items-start max-md:overflow-y-auto max-md:px-6 max-md:pt-24">
          <div className="grid w-full grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-stretch gap-16 max-lg:gap-10 max-md:grid-cols-1 max-md:gap-0">
          {/* phones: one column; tapping a section with a submenu swaps the list for its submenu */}
          <div className={submenuOpen ? 'max-md:hidden' : ''}>
            <ul className="space-y-0.5 md:space-y-1.5">
              {NAV.map((item, i) => {
                const has = !!item.groups;
                const isActive = active === item.label;
                return (
                  <li
                    key={item.label}
                    className="overflow-hidden"
                    onMouseEnter={() => hoverItem(has ? item.label : null)}
                  >
                    <a
                      href={item.href === '#intro' ? home : item.href}
                      tabIndex={open ? 0 : -1}
                      aria-haspopup={has || undefined}
                      aria-expanded={has ? isActive : undefined}
                      onFocus={(e) => {
                        // keyboard focus opens the submenu; a tap's focus doesn't (its click does,
                        // otherwise that same click would already follow the link)
                        if (!e.currentTarget.matches(':focus-visible')) return;
                        keepSubmenu();
                        setActive(has ? item.label : null);
                      }}
                      onClick={(e) => {
                        // a parent opens its submenu first (keyboard / touch); a second click follows the link
                        if (has && !isActive) {
                          e.preventDefault();
                          setActive(item.label);
                          return;
                        }
                        setOpen(false);
                      }}
                      style={{
                        // slide-in is staggered when the menu opens; the hover colour reacts at once
                        transition: `transform 700ms cubic-bezier(0.2,0.8,0.2,1) ${open ? 120 + i * 45 : 0}ms, opacity 700ms cubic-bezier(0.2,0.8,0.2,1) ${open ? 120 + i * 45 : 0}ms, color 150ms ease 0ms`,
                      }}
                      className={`group flex w-full items-baseline gap-4 font-display text-[clamp(1.7rem,3.2vw,3.1rem)] font-extrabold leading-[1.14] tracking-[-0.02em] md:py-0.5 md:text-[clamp(1.4rem,2.1vw,2.1rem)] md:font-semibold md:leading-[1.2] md:tracking-[-0.01em] hover:text-brand-orange ${isActive ? 'text-brand-orange' : 'text-paper'} ${open ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
                    >
                      <span className="w-8 shrink-0 font-sans text-[0.8rem] font-extrabold tabular-nums tracking-[0.12em] text-brand-orange md:w-10 md:text-[1.05rem] md:tracking-[0.04em]">{String(i + 1).padStart(2, '0')}</span>
                      {item.label}
                      {has && (
                        <svg
                          aria-hidden
                          viewBox="0 0 24 24"
                          className={`ml-auto h-[0.5em] w-[0.5em] shrink-0 self-center transition-transform duration-300 ${isActive ? 'translate-x-1 text-brand-orange' : 'text-paper/50'}`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m9 5 7 7-7 7" />
                        </svg>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            {/* phones only: the desktop menu shows the phone number in the contact card instead */}
            <BrandButton
              href={LINKS.phone}
              tabIndex={open ? 0 : -1}
              className={`mt-10 transition-opacity duration-700 md:!hidden ${open ? 'opacity-100 delay-500' : 'opacity-0'}`}
            >
              Call now
            </BrandButton>
          </div>

          {/* submenu of the active item. The divider runs the full height of the main list,
              whether or not a submenu is open; the submenu is centred beside it. */}
          <div
            className={`relative border-l transition-colors duration-500 max-md:border-l-0 ${submenuOpen ? 'border-white/15' : 'border-transparent max-md:hidden'}`}
          >
            {/* default (no submenu open): a brand card - the logo, centred, and the contact details
                from the live site (choolidigitalmarketing.com) */}
            <div
              data-submenu
              aria-hidden={!brandShown}
              className={`absolute inset-0 flex items-center justify-center pl-6 max-md:hidden transition-[opacity,transform,visibility] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${brandShown ? 'visible translate-y-0 opacity-100 duration-500 delay-150' : 'invisible translate-y-3 opacity-0 duration-150'}`}
            >
              <div className="glass-panel relative w-full max-w-[30rem] overflow-hidden rounded-[28px] px-10 md:max-w-[36rem] pb-9 pt-10">
                {/* soft brand glow in the corner */}
                <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.22),rgba(245,134,42,0)_65%)]" />

                {/* the logo, centred and large */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/homepage-v2/brand/chooli-logo.svg" alt="Chooli Digital Marketing" width={168} height={166} className="relative mx-auto h-auto w-[min(11.5rem,15vw)] drop-shadow-[0_16px_36px_rgba(4,26,53,0.55)]" />

                <ul className="relative mx-auto mt-6 w-fit space-y-3 border-t border-white/10 pt-6 font-sans text-[1rem] font-medium text-paper md:space-y-4 md:text-[1.08rem]">
                  <li>
                    <a href={LINKS.phone} tabIndex={brandShown ? 0 : -1} className="inline-flex items-center gap-3 transition-colors md:gap-4 hover:text-brand-orange">
                      <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-orange/15 text-brand-orange ring-1 ring-inset ring-brand-orange/30 md:h-11 md:w-11">
                        <svg viewBox="0 0 24 24" className="h-4 w-4 md:h-[22px] md:w-[22px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                        </svg>
                      </span>
                      812-987-7007
                    </a>
                  </li>
                  <li>
                    <a href={LINKS.email} tabIndex={brandShown ? 0 : -1} className="inline-flex items-center gap-3 transition-colors md:gap-4 hover:text-brand-orange">
                      <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-orange/15 text-brand-orange ring-1 ring-inset ring-brand-orange/30 md:h-11 md:w-11">
                        <svg viewBox="0 0 24 24" className="h-4 w-4 md:h-[22px] md:w-[22px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="5" width="18" height="14" rx="2" />
                          <path d="m3 7 9 6 9-6" />
                        </svg>
                      </span>
                      support@choolidigitalmarketing.com
                    </a>
                  </li>
                  <li className="inline-flex items-center gap-3 md:gap-4">
                    <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-orange/15 text-brand-orange ring-1 ring-inset ring-brand-orange/30 md:h-11 md:w-11">
                      <svg viewBox="0 0 24 24" className="h-4 w-4 md:h-[22px] md:w-[22px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 21s7-5.6 7-11.2a7 7 0 0 0-14 0C5 15.4 12 21 12 21Z" />
                        <circle cx="12" cy="9.8" r="2.4" />
                      </svg>
                    </span>
                    Rooted in Southern Indiana. Not limited by it.
                  </li>
                </ul>
              </div>
            </div>
            {NAV.filter((item) => item.groups).map((item) => {
              const shown = open && active === item.label;
              return (
                <div
                  key={item.label}
                  data-submenu
                  aria-hidden={!shown}
                  onMouseEnter={keepSubmenu}
                  className={`absolute inset-0 flex flex-col justify-center pl-14 max-lg:pl-10 max-md:relative max-md:inset-auto max-md:pl-0 transition-[opacity,transform,visibility] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${shown ? 'visible translate-x-0 opacity-100' : 'invisible translate-x-3 opacity-0 max-md:hidden'}`}
                >
                  {/* phones: back to the main list */}
                  <button
                    type="button"
                    tabIndex={shown ? 0 : -1}
                    onClick={() => setActive(null)}
                    className="mb-6 inline-flex w-fit items-center gap-2 font-sans text-[0.82rem] font-extrabold uppercase tracking-[0.18em] text-paper/70 transition-colors hover:text-paper md:hidden"
                  >
                    <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 12H5M11 6l-6 6 6 6" />
                    </svg>
                    Menu
                  </button>
                  {item.heading ? (
                    <p className="mb-5 font-sans text-[0.82rem] font-extrabold uppercase tracking-[0.18em] text-brand-orange md:text-[1rem] md:tracking-[0.1em]">
                      {item.heading}
                    </p>
                  ) : (
                    <a
                      href={item.href}
                      tabIndex={shown ? 0 : -1}
                      onClick={() => setOpen(false)}
                      className="mb-5 inline-flex w-fit items-center gap-2 font-sans text-[0.82rem] font-extrabold uppercase tracking-[0.18em] text-brand-orange md:text-[1rem] md:tracking-[0.1em] transition-colors hover:text-paper"
                    >
                      {item.label === 'E-Commerce' ? 'All E-Commerce' : item.label}
                      <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </a>
                  )}
                  {/* one row per entry (same style for Services and Location): orange icon, name,
                      arrow. A service's own pages follow it as smaller, indented rows. */}
                  <ul className="border-t border-white/10">
                    {item.groups!.map((g) => (
                      <li key={g.label} className="border-b border-white/10">
                        <a
                          href={g.href}
                          tabIndex={shown ? 0 : -1}
                          onClick={() => setOpen(false)}
                          className="group/row flex items-center gap-3 py-3.5 font-display text-[1.15rem] font-bold text-paper transition-colors hover:text-brand-orange"
                        >
                          <span aria-hidden className={`text-brand-orange ${g.description ? '[&>svg]:h-5 [&>svg]:w-5' : '[&>svg]:h-4 [&>svg]:w-4'}`}>
                            {ROW_ICONS[g.icon ?? g.label] ?? ROW_ICONS.pin}
                          </span>
                          {g.description ? (
                            <span className="flex flex-col">
                              {g.label}
                              <span className="mt-0.5 font-sans text-[0.88rem] font-normal leading-snug text-paper/65 transition-colors group-hover/row:text-paper/85">
                                {g.description}
                              </span>
                            </span>
                          ) : (
                            g.label
                          )}
                          <svg aria-hidden viewBox="0 0 24 24" className="ml-auto h-4 w-4 shrink-0 text-paper/40 transition-transform duration-300 group-hover/row:translate-x-1 group-hover/row:text-brand-orange" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </a>
                        {g.children && (
                          <ul className="-mt-1 pb-2.5 pl-7">
                            {g.children.map((c) => (
                              <li key={c.label}>
                                <a
                                  href={c.href}
                                  tabIndex={shown ? 0 : -1}
                                  onClick={() => setOpen(false)}
                                  className="group/sub flex items-center gap-3 py-1.5 font-sans text-[0.98rem] text-paper/85 transition-colors hover:text-brand-orange"
                                >
                                  <span aria-hidden className="h-px w-3 bg-white/25 transition-colors group-hover/sub:bg-brand-orange" />
                                  {c.label}
                                  <svg aria-hidden viewBox="0 0 24 24" className="ml-auto h-3.5 w-3.5 text-paper/30 transition-transform duration-300 group-hover/sub:translate-x-1 group-hover/sub:text-brand-orange" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                  </svg>
                                </a>
                                {/* third level (e.g. E-Commerce Ads -> Shopify Ads...): a tree hanging from
                                    the parent's label - a vertical guide under it with a short branch to
                                    each item (the last branch ends the guide), smaller text */}
                                {c.children && (
                                  <ul className="mb-1 ml-6">
                                    {c.children.map((d) => (
                                      <li
                                        key={d.label}
                                        className="group/sub2 relative pl-6 before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-white/20 last:before:h-1/2 after:absolute after:left-0 after:top-1/2 after:h-px after:w-4 after:bg-white/20 after:transition-colors hover:after:bg-brand-orange"
                                      >
                                        <a
                                          href={d.href}
                                          tabIndex={shown ? 0 : -1}
                                          onClick={() => setOpen(false)}
                                          className="flex items-center gap-3 py-[5px] font-sans text-[0.9rem] text-paper/75 transition-colors hover:text-brand-orange"
                                        >
                                          {d.label}
                                          <svg aria-hidden viewBox="0 0 24 24" className="ml-auto h-3 w-3 text-paper/25 transition-transform duration-300 group-hover/sub2:translate-x-1 group-hover/sub2:text-brand-orange" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                          </svg>
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                  {item.note && (
                    <p className="mt-5 flex items-center gap-2.5 font-sans text-[0.95rem] text-paper/80">
                      <span aria-hidden className="h-px w-5 bg-brand-orange" />
                      {item.note}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          </div>
        </nav>
        </div>
      </div>
    </>
  );
}
