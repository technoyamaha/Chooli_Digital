import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import { BrandButton } from '@/components/ui/BrandButton';
import { FloatingHeader } from '@/components/ui/FloatingHeader';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { Footer } from '@/components/sections/Footer';
import { CountUp } from '@/components/service/CountUp';
import { RevealOnView } from '@/components/service/RevealOnView';
import { ServiceFaq } from '@/components/service/ServiceFaq';
import { SummitBanner } from '@/components/service/SummitBanner';
import { LINKS } from '@/lib/animation/config';
import fx from './seo.module.css';

/**
 * Service page: SEO Services (desktop only), served at /homepage-v2/seo; live URL /seo.
 * Copy: Chooli_SEO_Copy_and_Launch_Guide_v2.pdf, word for word (no added copy).
 * Page title = H1, section titles = H2, individual services and FAQ questions = H3.
 * The look is homepage-v2's: mountain render with a navy wash and Gus on the summit, Montserrat 800
 * headings with an orange second line, white brand cards, navy glass, the summit artwork, and the
 * homepage header and footer.
 */

const URL = `${LINKS.site}/seo`;
const TITLE = 'Louisville & Southern Indiana SEO Services | Chooli Digital Marketing';
const DESCRIPTION =
  'SEO services for Louisville and Southern Indiana businesses. Chooli builds a first-year plan around the customers you want to reach and what you want them to do next.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL },
};

const IMG = '/homepage-v2/images';
const CONTACT = `${LINKS.site}/contact`;
const LOCAL_SEO = `${LINKS.site}/seo/local-seo`;
const LINK_BUILDING = `${LINKS.site}/seo/link-building`;
const WRAP = 'mx-auto w-full max-w-[1280px] px-10';

/* ------------------------------------------------------------------ icons */

type IconName =
  | 'search'
  | 'gear'
  | 'doc'
  | 'pin'
  | 'link'
  | 'chart'
  | 'check'
  | 'x'
  | 'chevron'
  | 'arrow'
  | 'flame'
  | 'layers'
  | 'rack'
  | 'truck'
  | 'chat'
  | 'phone'
  | 'cart'
  | 'calendar'
  | 'quote'
  | 'scale'
  | 'pool';

const ICONS: Record<IconName, ReactNode> = {
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5 5" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
    </>
  ),
  doc: (
    <>
      <path d="M7 3h7l5 5v11.5a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 6 19.5v-15A1.5 1.5 0 0 1 7.5 3" />
      <path d="M14 3v5h5M9 13h6M9 16.5h4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
  chart: <path d="M4 19.5h16M7 16v-4M12 16V8M17 16v-7" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  chevron: <path d="m9 6 6 6-6 6" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  flame: <path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.4-5.4 3.6-8.3.5 1.8 1.6 2.9 2.6 3.3C12.2 6.6 13.6 4.2 15.8 3c-.3 2.8.9 4.6 2 6.3.9 1.4 1.7 3 1.7 5.2 0 3.8-3 6.5-7.5 6.5Z" />,
  layers: (
    <>
      <path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8Z" />
      <path d="m3.5 12 8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5" />
    </>
  ),
  rack: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1.5" />
      <path d="M5 8h14M5 13h14M8.5 5.5h.01M8.5 10.5h.01M8.5 15.5h.01" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6.5h11v10H3zM14 10h4l3 3v3.5h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17.5" cy="17.5" r="1.8" />
    </>
  ),
  chat: <path d="M4.5 5.5h15a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-4.5 3.5v-3.5h-1a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  cart: (
    <>
      <path d="M3 4h2.5l2.2 11h10.6L20.5 8H7" />
      <circle cx="9" cy="19" r="1.4" />
      <circle cx="17" cy="19" r="1.4" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  quote: <path d="M9.5 7H6.5A1.5 1.5 0 0 0 5 8.5v3A1.5 1.5 0 0 0 6.5 13H9c0 2-1 3.5-3 4M18.5 7h-3A1.5 1.5 0 0 0 14 8.5v3a1.5 1.5 0 0 0 1.5 1.5H18c0 2-1 3.5-3 4" />,
  scale: (
    <>
      <path d="M12 3.5v17M7.5 20.5h9M5 6.5h14M12 4.5 5 6.5M12 4.5l7 2" />
      <path d="m5 6.5-2.5 6a2.5 2.5 0 0 0 5 0Zm14 0-2.5 6a2.5 2.5 0 0 0 5 0Z" />
    </>
  ),
  pool: (
    <>
      <path d="M8 15V5.5a2 2 0 0 1 4 0M14 15V5.5a2 2 0 0 1 4 0M8 8.5h6M8 12h6" />
      <path d="M3 18c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" />
    </>
  ),
};

function Icon({ name, className = 'h-5 w-5', stroke = 2 }: { name: IconName; className?: string; stroke?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

/** v2 heading: Montserrat 800, the second part orange (the client's own words, split in two) */
function Heading({ top, accent, light = false, className = '' }: { top: ReactNode; accent: ReactNode; light?: boolean; className?: string }) {
  return (
    <h2
      className={`font-display text-[clamp(2.5rem,3.3vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.03em] ${light ? 'text-white' : 'text-brand-navy'} ${className}`}
    >
      {top}
      <br />
      <span className="text-brand-orange">{accent}</span>
    </h2>
  );
}

const BODY = 'font-sans text-[1.15rem] leading-[1.75] text-brand-ink/75';
const BODY_LIGHT = 'font-sans text-[1.15rem] leading-[1.75] text-paper/80';
const CARD = 'rounded-[24px] bg-white shadow-[0_24px_50px_-34px_rgba(16,54,109,0.55)] ring-1 ring-inset ring-[#e3ebf4]';
const NAVY_PANEL = 'bg-[linear-gradient(150deg,#1f4f8f_0%,#17376a_55%,#0d2a55_100%)]';
const TILE_SKY = 'bg-[linear-gradient(150deg,#7db6dc,#60a0cc_42%,#1f559b)] text-white';
const TILE_NAVY = 'bg-[linear-gradient(150deg,#1f4f8f,#17376a_55%,#0d2a55)] text-brand-orange';
const TILE_ORANGE = 'bg-[linear-gradient(150deg,#ff9a45,#f5862a_50%,#e0661a)] text-brand-navy';
const TILE_SHADOW = 'shadow-[0_14px_28px_-14px_rgba(16,54,109,0.8)]';

function Tile({ icon, tone, size = 'md' }: { icon: IconName; tone: string; size?: 'sm' | 'md' | 'lg' }) {
  const box = size === 'lg' ? 'h-16 w-16' : size === 'sm' ? 'h-12 w-12' : 'h-14 w-14';
  const ico = size === 'lg' ? 'h-8 w-8' : size === 'sm' ? 'h-6 w-6' : 'h-7 w-7';
  return (
    <span className={`grid ${box} shrink-0 place-items-center rounded-2xl ${TILE_SHADOW} ${tone}`}>
      <Icon name={icon} className={ico} />
    </span>
  );
}

function ExploreLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <a
      href={href}
      className={`group mt-6 inline-flex items-center gap-2 font-display text-[1rem] font-extrabold transition-colors hover:text-brand-orange ${light ? 'text-white' : 'text-brand-navy'}`}
    >
      {children}
      <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-orange text-brand-navy transition-transform group-hover:translate-x-1">
        <Icon name="arrow" className="h-3.5 w-3.5" stroke={2.8} />
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ sections */

/** banner: the homepage's mountain, Gus far back with folded arms, and the copy on a cloud bank */
function Banner() {
  return (
    <SummitBanner>
      <div className={`${WRAP} flex h-full flex-col justify-end pb-16`}>
        <nav aria-label="Breadcrumb" className="self-start rounded-full bg-white/80 px-5 py-2.5 shadow-[0_10px_24px_-16px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#dbe7f2] backdrop-blur-md">
          <ol className="flex items-center gap-2 font-sans text-[0.8rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/70">
            <li>
              <a href="/homepage-v2/" className="transition-colors hover:text-brand-orange">
                Home
              </a>
            </li>
            <li aria-hidden>
              <Icon name="chevron" className="h-3.5 w-3.5 text-brand-orange" stroke={2.6} />
            </li>
            <li aria-current="page" className="text-brand-orange">
              SEO Services
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-end gap-16">
          <h1 className="font-display text-[clamp(2.8rem,3.7vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-brand-navy">
            SEO Services in
            <br />
            <span className="text-brand-orange">Louisville &amp; Southern Indiana</span>
          </h1>
          <div className="pb-1">
            <h2 className="font-display text-[1.45rem] font-extrabold leading-[1.3] text-brand-navy">
              You&rsquo;re Good at What You Do. Let&rsquo;s Make Sure Google Knows It.
            </h2>
            <p className="mt-3 font-sans text-[1.08rem] leading-[1.7] text-brand-ink/75">
              Bigfoot can get away with being hard to find. Your business? That gets expensive. Every time someone searches for what you sell, they have a chance
              to find you or spend their money somewhere else.
            </p>
            <div className="mt-6">
              <BrandButton href={CONTACT} icon="up-right">
                Let&rsquo;s Talk
              </BrandButton>
            </div>
          </div>
        </div>
      </div>
    </SummitBanner>
  );
}

/** intro: how Chooli starts, and the first-year result */
function Intro() {
  const wants: { icon: IconName; label: string; tone: string }[] = [
    { icon: 'calendar', label: 'Booked appointments?', tone: TILE_SKY },
    { icon: 'cart', label: 'Online orders?', tone: TILE_NAVY },
    { icon: 'quote', label: 'Better quote requests?', tone: TILE_ORANGE },
  ];
  return (
    <section className="relative bg-white pb-24 pt-16 text-brand-ink">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center gap-16`}>
        <div>
          <p className={BODY}>
            Chooli is an SEO agency based in Charlestown, Indiana. We start by asking what you want more of. Booked appointments? Online orders? Better quote
            requests? Then we put the plan in writing so you know which searches we&rsquo;re targeting, what needs fixing, and where we&rsquo;ll start.
          </p>
          <ul className="mt-8 grid grid-cols-3 gap-4">
            {wants.map((w, i) => (
              <RevealOnView
                as="li"
                key={w.label}
                delay={i * 140}
                className={`${CARD} ${fx.sheen} group flex cursor-default flex-col items-start gap-4 p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-30px_rgba(16,54,109,0.7)]`}
              >
                <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Tile icon={w.icon} tone={w.tone} size="sm" />
                </span>
                <span className="font-display text-[1.05rem] font-extrabold leading-snug text-brand-navy">{w.label}</span>
              </RevealOnView>
            ))}
          </ul>
        </div>

        <RevealOnView as="figure" from="right" delay={200} className={`relative overflow-hidden rounded-[28px] ${NAVY_PANEL} p-10 text-white shadow-[0_40px_80px_-44px_rgba(16,54,109,0.9)]`}>
          <span aria-hidden className="absolute inset-x-0 top-0 h-[5px] bg-[linear-gradient(90deg,#ff9a45,#f5862a,#e0661a)]" />
          <span aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.3),rgba(245,134,42,0)_65%)]" />
          <span aria-hidden className={`pointer-events-none absolute -bottom-6 -right-4 text-white/[0.06] ${fx.float}`}>
            <Icon name="chart" className="h-40 w-40" stroke={1.6} />
          </span>
          <div className="relative grid grid-cols-2 gap-4">
            <div className="rounded-[20px] bg-white/[0.07] p-6 ring-1 ring-inset ring-white/15 transition-colors duration-300 hover:bg-white/[0.12]">
              <p className="font-display text-[3.4rem] font-extrabold leading-none text-white">
                <CountUp value={51} />
              </p>
              <p className="mt-3 font-sans text-[1rem] font-semibold text-paper/70">leads</p>
            </div>
            <div className="rounded-[20px] bg-brand-orange/95 p-6 text-brand-navy shadow-[0_20px_40px_-20px_rgba(245,134,42,0.8)] transition-transform duration-300 hover:-translate-y-1">
              <p className="font-display text-[3.4rem] font-extrabold leading-none">
                <CountUp value={12} duration={1100} />
              </p>
              <p className="mt-3 font-sans text-[1rem] font-semibold">confirmed projects</p>
            </div>
          </div>
          <figcaption className="relative mt-7 font-sans text-[1.12rem] leading-[1.7] text-paper/85">
            In our first year working with an industrial installation company, organic search brought in 51 leads. The crew turned 12 into confirmed projects.
          </figcaption>
        </RevealOnView>
      </div>
    </section>
  );
}

/**
 * "Good SEO Starts With Understanding Your Business": Gus (the homepage's pointing render) stands on
 * the section's bottom edge under the heading and points across at the copy, split word for word
 * into two client cards and a navy payoff strip. Everything slides in once, in turn, on first view.
 */
/** Gus's pointer: out from the finger (0,100), up into one loop, then down to the strip (228,88) */
const GUS_CURVE = 'M2 100 C 40 100, 60 84, 70 60 C 80 34, 114 24, 122 48 C 130 72, 94 74, 100 48 C 106 22, 160 22, 186 52 C 200 68, 208 86, 226 88';

function Understanding() {
  const examples: { icon: IconName; tone: string; lead: string; accent: string; tail?: string }[] = [
    { icon: 'scale', tone: TILE_NAVY, lead: 'A lawyer might want more ', accent: 'estate planning consultations', tail: '.' },
    { icon: 'pool', tone: TILE_SKY, lead: 'A pool guy might have a full maintenance route and room for ', accent: 'two more liner installs', tail: '.' },
  ];
  return (
    <section className="relative isolate overflow-hidden pt-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-[center_40%]" style={{ backgroundImage: `url('${IMG}/how-we-work-bg.webp')` }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#f7f9fc_0%,rgba(247,249,252,0.7)_40%,rgba(247,249,252,0.55)_80%,rgba(247,249,252,0.4)_100%)]" />
      <span aria-hidden className="absolute -right-40 top-10 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.16),rgba(245,134,42,0)_65%)]" />

      <div className={`${WRAP} grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-12`}>
        {/* heading (always three lines), then Gus rising from the bottom edge, pointing right */}
        <div className="flex flex-col">
          <RevealOnView>
            <h2 className="font-display text-[clamp(2.3rem,3.1vw,3.4rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-brand-navy">
              <span className="whitespace-nowrap">Good SEO Starts With</span>
              <br />
              <span className="text-brand-orange">
                <span className="whitespace-nowrap">Understanding Your</span>
                <br />
                Business
              </span>
            </h2>
          </RevealOnView>
          <RevealOnView delay={150} className="group relative mt-auto pt-10">
            <img
              src={`${IMG}/gus-point.webp`}
              alt="Gus, the Chooli mascot, pointing at the examples"
              width={755}
              height={666}
              loading="lazy"
              className="relative z-10 -mb-px block w-[400px] drop-shadow-[0_30px_40px_rgba(16,54,109,0.25)]"
            />
            {/*
              hand-drawn dotted curve from his finger (384px in, 140px down), looping up and back down into
              the navy strip; it stretches across the column gap (3rem) so the arrow meets the strip at any
              width, and draws itself in after Gus
            */}
            <svg
              aria-hidden
              viewBox="0 0 228 120"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-[384px] right-[-2.75rem] top-[140px] z-20 h-[120px] overflow-visible text-brand-orange"
              fill="none"
            >
              <defs>
                <mask id="gus-curve-draw" maskUnits="userSpaceOnUse" x="-10" y="-10" width="250" height="140">
                  <path
                    d={GUS_CURVE}
                    pathLength={1}
                    stroke="#fff"
                    strokeWidth={14}
                    strokeLinecap="round"
                    className="transition-[stroke-dashoffset] delay-700 duration-[1400ms] ease-out [stroke-dasharray:1] [stroke-dashoffset:0] group-data-[reveal-state=armed]:[stroke-dashoffset:1]"
                  />
                </mask>
              </defs>
              <path
                d={GUS_CURVE}
                mask="url(#gus-curve-draw)"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="0.1 8"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {/* the arrowhead, kept unstretched, its tip on the strip's left edge */}
            <svg
              aria-hidden
              viewBox="0 0 16 24"
              className="pointer-events-none absolute right-[-2.75rem] top-[216px] z-20 h-6 w-4 text-brand-orange transition-opacity delay-[2000ms] duration-300 group-data-[reveal-state=armed]:opacity-0"
              fill="none"
            >
              <path d="M2 2 L 14 12 L 2 22" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </RevealOnView>
        </div>

        {/* the copy: two client stories and the payoff */}
        <div className="self-center pb-24">
          <ul className="grid gap-5">
            {examples.map((ex, i) => (
              <RevealOnView
                as="li"
                key={ex.icon}
                delay={250 + i * 180}
                from="right"
                className={`${CARD} group relative flex items-start gap-6 p-8 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_34px_60px_-34px_rgba(16,54,109,0.7)] ${i === 1 ? 'ml-10' : ''}`}
              >
                <span aria-hidden className="absolute bottom-6 left-0 top-6 w-[4px] rounded-r-full bg-[linear-gradient(180deg,#ff9a45,#e0661a)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                  <Tile icon={ex.icon} tone={ex.tone} />
                </span>
                <p className="pt-1 font-sans text-[1.15rem] leading-[1.65] text-brand-ink/75">
                  {ex.lead}
                  <strong className="font-display font-extrabold text-brand-navy">{ex.accent}</strong>
                  {ex.tail}
                </p>
              </RevealOnView>
            ))}
          </ul>

          <RevealOnView delay={650} className={`relative mt-6 flex items-center gap-6 overflow-hidden rounded-[24px] ${NAVY_PANEL} p-8 text-white shadow-[0_34px_70px_-40px_rgba(16,54,109,0.95)]`}>
            <span aria-hidden className="absolute inset-x-0 top-0 h-[4px] bg-[linear-gradient(90deg,#ff9a45,#f5862a,#e0661a)]" />
            <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.3),rgba(245,134,42,0)_65%)]" />
            <span className="relative">
              <Tile icon="search" tone={TILE_ORANGE} />
            </span>
            <p className="relative font-display text-[1.35rem] font-extrabold leading-[1.35]">
              We need to know that before we pick a <span className="text-brand-orange">single keyword</span>.
            </p>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

/** fixed positions so server and client render the same embers */
const EMBERS = [
  { x: '6%', s: 6, d: 9, delay: 0, drift: 30 },
  { x: '14%', s: 4, d: 11, delay: 2.5, drift: -20 },
  { x: '22%', s: 7, d: 8, delay: 5, drift: 40 },
  { x: '31%', s: 5, d: 10, delay: 1.2, drift: 15 },
  { x: '40%', s: 4, d: 12, delay: 6.5, drift: -35 },
  { x: '52%', s: 6, d: 9.5, delay: 3.4, drift: 25 },
  { x: '63%', s: 5, d: 11, delay: 0.8, drift: -15 },
  { x: '72%', s: 7, d: 8.5, delay: 4.6, drift: 35 },
  { x: '81%', s: 4, d: 10.5, delay: 2, drift: -25 },
  { x: '90%', s: 6, d: 9, delay: 7, drift: 20 },
  { x: '96%', s: 5, d: 12, delay: 5.6, drift: -30 },
];

/** understanding the business, then the bonfire */
function Foundations() {
  const steps = ['Get the right pages in place', 'Clear out the technical problems', 'Build on that foundation with content and outreach'];
  return (
    <>
      <Understanding />

      <section className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#10366d_0%,#17376a_55%,#0d2a55_100%)] py-28 text-white">
        <span aria-hidden className="absolute inset-0 -z-10 bg-cover bg-[center_62%] opacity-[0.12] mix-blend-screen" style={{ backgroundImage: `url('${IMG}/how-we-work-bg.webp')` }} />
        <span aria-hidden className="absolute -bottom-40 -left-32 -z-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.22),rgba(245,134,42,0)_65%)]" />
        <span aria-hidden className={fx.embers}>
          {EMBERS.map((e, i) => (
            <span key={i} style={{ '--x': e.x, '--s': `${e.s}px`, '--d': `${e.d}s`, '--delay': `${e.delay}s`, '--drift': `${e.drift}px` } as CSSProperties} />
          ))}
        </span>

        <div className={`${WRAP} grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-center gap-14`}>
          <RevealOnView>
            <span className={`inline-grid rounded-2xl ${fx.flicker}`}>
              <Tile icon="flame" tone={TILE_ORANGE} size="lg" />
            </span>
            <Heading top="We’re Building a Bonfire." accent="Not Lighting a Match." light className="mt-8" />
          </RevealOnView>
          <RevealOnView from="right" delay={150} className="rounded-[26px] bg-white/[0.06] p-10 ring-1 ring-inset ring-white/12 backdrop-blur-sm">
            <p className={BODY_LIGHT}>
              Throw some gasoline on a stick and you&rsquo;ll get a pretty good flame. Come back in five minutes and see how it&rsquo;s doing. Buying backlinks
              before Google can even find your most important pages works about as well. We get the right pages in place, clear out the technical problems, then
              build on that foundation with content and outreach.
            </p>
            {/* the three steps on the homepage's "How we work" rail: orange line, square orange nodes, sky "01" badges */}
            <ol className="relative mt-8 grid gap-3 border-t border-white/12 pt-8">
              <span aria-hidden className="absolute bottom-[1.9rem] left-[1.375rem] top-[3.9rem] w-[2px] -translate-x-1/2 bg-brand-orange/25">
                <span className="absolute inset-0 bg-brand-orange" />
              </span>
              {steps.map((s, i) => (
                <RevealOnView
                  as="li"
                  key={s}
                  delay={350 + i * 180}
                  from="right"
                  className="group relative flex items-center gap-4 rounded-[18px] py-2 pr-4 transition-colors duration-300 hover:bg-white/[0.06]"
                >
                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border-[1.5px] border-brand-orange bg-brand-orange shadow-[0_0_0_6px_rgba(245,134,42,0.16)] transition-transform duration-300 group-hover:scale-110">
                    <span className="block h-3 w-3 rounded-[3.5px] bg-white" />
                  </span>
                  <span className="flex h-9 min-w-9 items-center justify-center rounded-[10px] bg-[linear-gradient(150deg,#60A0CC,#1F559B)] px-2 font-sans text-[0.95rem] font-semibold text-white">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-[1.12rem] font-bold text-white">{s}</span>
                </RevealOnView>
              ))}
            </ol>
          </RevealOnView>
        </div>
      </section>
    </>
  );
}

/** the five services, each an H3 card */
function Services() {
  const services: { icon: IconName; tone: string; title: string; body: string; link?: { href: string; label: string }; span: string }[] = [
    {
      icon: 'search',
      tone: TILE_SKY,
      title: 'Keyword Research & SEO Strategy',
      body: 'We look at what you rank for, who shows up ahead of you, and what a customer means when they type in a search. A phrase that gets a few dozen searches can be worth your time if the people using it need exactly what you sell. Your first-year plan maps those searches to pages, flags gaps, and puts the work in order.',
      span: 'col-span-2',
    },
    {
      icon: 'gear',
      tone: TILE_NAVY,
      title: 'Technical SEO & Website Audits',
      body: 'Can Google find and index the pages that bring you business? Can someone on a phone book an appointment or finish checking out? We check both. We look for broken redirects, duplicate pages, confusing navigation, and mobile issues. Our developers work alongside our SEO team, so we can fix many of the problems we find.',
      span: 'col-span-2',
    },
    {
      icon: 'doc',
      tone: TILE_ORANGE,
      title: 'On-Page SEO & Content Development',
      body: 'Say you sell building sets online. A parent shopping for an eight-year-old wants to know how tricky the build is and whether it’ll fit on the bedroom shelf. Your team probably answers those questions every week. We use what you know to improve product descriptions, organize category pages, and help shoppers find a set they’ll actually buy.',
      span: 'col-span-2',
    },
    {
      icon: 'pin',
      tone: TILE_ORANGE,
      title: 'Local SEO & Google Business Profile Management',
      body: 'A contractor might show up in Maps near the shop in Charlestown and disappear across the river in Louisville. We check visibility throughout your service area, then work on your Google Business Profile, listings, reviews, and location pages where there’s room to improve.',
      link: { href: LOCAL_SEO, label: 'Explore our local SEO services' },
      span: 'col-span-3',
    },
    {
      icon: 'link',
      tone: TILE_SKY,
      title: 'Link Building & Off-Page SEO',
      body: 'Before we pursue a link, we look at who reads the publication and why your business belongs there. A mention in a trade publication your buyers already trust has a reason to exist. A high Domain Rating alone tells us very little about who’s on the other end of that link.',
      link: { href: LINK_BUILDING, label: 'Explore our link building services' },
      span: 'col-span-3',
    },
  ];
  return (
    <section className="relative isolate overflow-hidden bg-paper py-28 text-brand-ink">
      <span aria-hidden className="absolute -left-40 top-24 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.18),rgba(96,160,204,0)_65%)]" />
      <span aria-hidden className="absolute -right-40 bottom-0 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.12),rgba(245,134,42,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView>
          <Heading top="Our Search Engine" accent="Optimization Services" />
        </RevealOnView>
        <ul className="mt-14 grid grid-cols-6 gap-6">
          {services.map((s, i) => (
            <RevealOnView
              as="li"
              key={s.title}
              delay={(i % 3) * 140}
              className={`${CARD} ${s.span} ${fx.sheen} group relative flex flex-col overflow-hidden p-9 transition-[transform,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-[0_40px_70px_-36px_rgba(16,54,109,0.75)]`}
            >
              {/* top bar: sky, with an orange sweep on hover */}
              <span aria-hidden className="absolute inset-x-0 top-0 h-[5px] bg-[linear-gradient(90deg,#8cc2e6,#60a0cc,#4a87b5)]" />
              <span aria-hidden className="absolute left-0 top-0 h-[5px] w-full origin-left scale-x-0 bg-[linear-gradient(90deg,#ff9a45,#f5862a,#e0661a)] transition-transform duration-500 group-hover:scale-x-100" />
              {/* big ghost number, top right */}
              <span aria-hidden className="pointer-events-none absolute right-7 top-5 font-display text-[4.5rem] font-extrabold leading-none text-brand-navy/[0.06] transition-colors duration-300 group-hover:text-brand-orange/[0.16]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="inline-block self-start transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                <Tile icon={s.icon} tone={s.tone} />
              </span>
              <h3 className="mt-6 font-display text-[1.4rem] font-extrabold leading-tight text-brand-navy transition-colors duration-300 group-hover:text-brand-deep">{s.title}</h3>
              <p className="mt-4 flex-1 font-sans text-[1.05rem] leading-[1.75] text-brand-ink/75">{s.body}</p>
              {s.link && <ExploreLink href={s.link.href}>{s.link.label}</ExploreLink>}
            </RevealOnView>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** the metal fabricator: which rack did the buyer mean? */
function Manufacturer() {
  const options = ['A finished cabinet', 'An open rack frame', 'Just the rails'];
  return (
    <section className="bg-white py-28 text-brand-ink">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-center gap-16`}>
        <RevealOnView>
          <Heading top="What That Looks Like" accent="for a Manufacturer" />
          <p className={`${BODY} mt-7`}>
            A metal fabricator wanted more data center work. &ldquo;Server racks&rdquo; sounded promising until we got into the drawings. Did the buyer need a
            finished cabinet, an open rack frame, or just the rails? We grouped rack and cabinet fabrication together and held off on a server chassis page until the
            shop confirmed it wanted those jobs. That&rsquo;s a better time to ask than after the estimator spends an afternoon quoting the wrong part.
          </p>
        </RevealOnView>

        <RevealOnView
          as="figure"
          from="right"
          delay={150}
          className="relative overflow-hidden rounded-[26px] bg-white shadow-[0_40px_80px_-40px_rgba(16,54,109,0.55)] ring-1 ring-[#dbe7f2]"
        >
          {/* a search box, the query still being typed */}
          <figcaption className="relative bg-[linear-gradient(120deg,#10366d_0%,#17376a_60%,#1f559b_100%)] px-7 py-5 text-white">
            <span aria-hidden className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.35),rgba(245,134,42,0)_65%)]" />
            <span className="relative flex items-center gap-3 rounded-full bg-white px-5 py-3 text-brand-navy shadow-[0_12px_26px_-14px_rgba(0,0,0,0.6)]">
              <Icon name="search" className="h-5 w-5 text-brand-orange" stroke={2.6} />
              <span className="font-display text-[1.15rem] font-extrabold">
                &ldquo;Server racks&rdquo;
                <span aria-hidden className={`${fx.caret} text-brand-orange`} />
              </span>
            </span>
          </figcaption>
          <p className="px-7 pt-6 font-display text-[1.12rem] font-bold text-brand-navy">Did the buyer need&hellip;</p>
          <ul className="grid gap-3 px-7 pb-6 pt-4">
            {options.map((o, i) => (
              <RevealOnView
                as="li"
                key={o}
                delay={400 + i * 160}
                from="right"
                className="group flex cursor-default items-center gap-4 rounded-[16px] bg-[#f7f9fc] px-5 py-4 ring-1 ring-inset ring-[#e3ebf4] transition-[background-color,box-shadow,transform] duration-300 hover:translate-x-1.5 hover:bg-white hover:shadow-[0_18px_34px_-22px_rgba(16,54,109,0.6)] hover:ring-brand-orange/40"
              >
                <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Tile icon="rack" tone={[TILE_SKY, TILE_NAVY, TILE_ORANGE][i]} size="sm" />
                </span>
                <span className="font-display text-[1.15rem] font-extrabold text-brand-navy">{o}</span>
                <span aria-hidden className="ml-auto font-display text-[1.6rem] font-extrabold text-brand-orange opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  ?
                </span>
              </RevealOnView>
            ))}
          </ul>
          <div className="grid grid-cols-2 border-t border-[#e8eef5]">
            <div className="flex items-center gap-3 px-7 py-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-orange text-brand-navy">
                <Icon name="check" className="h-4 w-4" stroke={3} />
              </span>
              <span className="font-sans text-[1rem] font-semibold leading-snug text-brand-ink/80">Rack and cabinet fabrication together</span>
            </div>
            <div className="flex items-center gap-3 border-l border-[#e8eef5] bg-[#f7f9fc] px-7 py-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#e6edf5] text-brand-ink/50">
                <Icon name="x" className="h-4 w-4" stroke={2.6} />
              </span>
              <span className="font-sans text-[1rem] font-semibold leading-snug text-brand-ink/55">Held off on a server chassis page</span>
            </div>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}

/**
 * an illustrated (not to scale) map of the river crossing: New Albany as the home base, its reach
 * drawn out to Clarksville and Jeffersonville on the same bank and across the river to Louisville.
 * Purely decorative: the towns are listed in text right below it.
 */
function ServiceAreaMap() {
  const RIVER = 'M-10 128 C 70 112, 120 150, 200 128 S 330 70, 420 86 S 500 112, 540 100';
  const home = { x: 92, y: 92 };
  const towns: { name: string; x: number; y: number; lx: number; ly: number; anchor: 'start' | 'middle' | 'end' }[] = [
    { name: 'Clarksville', x: 238, y: 78, lx: 238, ly: 62, anchor: 'middle' },
    { name: 'Jeffersonville', x: 372, y: 48, lx: 372, ly: 32, anchor: 'middle' },
    { name: 'Louisville', x: 330, y: 160, lx: 348, ly: 186, anchor: 'middle' },
  ];
  return (
    <div aria-hidden className="group/map relative overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#eef5fb,#e3eef8)] ring-1 ring-inset ring-[#dbe7f2]">
      <svg viewBox="0 0 520 200" className="block h-auto w-full">
        {/* faint grid, like a road atlas */}
        <g stroke="#c9dbeb" strokeWidth={1}>
          {[40, 80, 120, 160].map((y) => (
            <line key={`h${y}`} x1={0} x2={520} y1={y} y2={y} />
          ))}
          {[80, 160, 240, 320, 400, 480].map((x) => (
            <line key={`v${x}`} y1={0} y2={200} x1={x} x2={x} />
          ))}
        </g>
        {/* the river, with a slow current */}
        <path d={RIVER} stroke="#8cc2e6" strokeWidth={26} strokeLinecap="round" fill="none" />
        <path d={RIVER} stroke="#ffffff" strokeOpacity={0.75} strokeWidth={2} strokeLinecap="round" fill="none" className={fx.river} />

        {/* reach lines from the home base */}
        {towns.map((t) => (
          <path
            key={`r-${t.name}`}
            d={`M${home.x} ${home.y} Q ${(home.x + t.x) / 2} ${Math.min(home.y, t.y) - 30}, ${t.x} ${t.y}`}
            stroke="#f5862a"
            strokeWidth={2.2}
            strokeDasharray="2 7"
            strokeLinecap="round"
            fill="none"
            className={fx.flow}
          />
        ))}

        {/* towns */}
        {towns.map((t) => (
          <g key={t.name}>
            <circle cx={t.x} cy={t.y} r={7} fill="#17376a" stroke="#fff" strokeWidth={3} />
            <text x={t.lx} y={t.ly} textAnchor={t.anchor} className="fill-brand-navy font-display text-[14px] font-extrabold">
              {t.name}
            </text>
          </g>
        ))}

        {/* home base */}
        <circle cx={home.x} cy={home.y} r={9} fill="#f5862a" className={fx.ping} />
        <circle cx={home.x} cy={home.y} r={10} fill="#f5862a" stroke="#fff" strokeWidth={3.5} />
        <text x={home.x} y={home.y - 20} textAnchor="middle" className="fill-brand-navy font-display text-[15px] font-extrabold">
          New Albany
        </text>
      </svg>
    </div>
  );
}

/** service areas across the river, and the nationwide shipper */
function GreaterLouisville() {
  const towns = ['New Albany', 'Jeffersonville', 'Clarksville', 'Louisville'];
  return (
    <section className="relative isolate overflow-hidden py-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-[center_40%]" style={{ backgroundImage: `url('${IMG}/how-we-work-bg.webp')` }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,rgba(247,249,252,0.72)_40%,rgba(247,249,252,0.78)_75%,#f7f9fc_100%)]" />

      <div className={WRAP}>
        <RevealOnView>
          <Heading top="SEO for Businesses Across" accent="Greater Louisville" />
        </RevealOnView>
        <div className="mt-14 grid grid-cols-2 gap-6">
          <RevealOnView
            as="article"
            delay={100}
            className="rounded-[28px] bg-white/85 p-10 shadow-[0_30px_70px_-40px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-white backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1"
          >
            <ServiceAreaMap />
            <p className={`${BODY} mt-7`}>
              Around here, your service area can cross a state line before you finish your coffee. A business based in New Albany might serve Jeffersonville,
              Clarksville, and half of Louisville. We look at where customers search, who shows up there, and which jobs are worth the drive before recommending a
              location page.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {towns.map((t, i) => (
                <li
                  key={t}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-[0.95rem] font-extrabold ${
                    i === 0 ? 'bg-brand-orange text-brand-navy' : 'bg-[#eef3f9] text-brand-navy ring-1 ring-inset ring-[#dbe7f2]'
                  }`}
                >
                  <Icon name="pin" className="h-4 w-4" stroke={2.4} />
                  {t}
                </li>
              ))}
            </ul>
          </RevealOnView>

          <RevealOnView
            as="article"
            delay={250}
            from="right"
            className={`group relative overflow-hidden rounded-[28px] ${NAVY_PANEL} p-10 text-white shadow-[0_30px_60px_-36px_rgba(16,54,109,0.9)] transition-transform duration-300 hover:-translate-y-1`}
          >
            <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.3),rgba(245,134,42,0)_65%)]" />
            <div className="relative flex h-full flex-col">
              <Tile icon="truck" tone={TILE_SKY} />
              <p className={`${BODY_LIGHT} mt-6`}>
                If you sell online and ship nationwide, the picture changes. Someone searching for a particular product may care a whole lot more about whether
                it&rsquo;s in stock and when it&rsquo;ll arrive than which side of the river you&rsquo;re on.
              </p>
              {/* order -> on the road -> at the door: a truck drives the dotted route between them */}
              <div aria-hidden className="relative mt-8 flex items-center justify-between rounded-[20px] bg-white/[0.05] px-6 py-6 ring-1 ring-inset ring-white/10">
                <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-x-[4.25rem] top-1/2 h-3 -translate-y-1/2 text-white/40">
                  <path d="M0 5 H 100" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" fill="none" className={fx.flow} vectorEffect="non-scaling-stroke" />
                </svg>
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-inset ring-white/20">
                  <Icon name="cart" className="h-5 w-5" stroke={2.2} />
                </span>
                <span className="pointer-events-none absolute inset-x-[4.25rem] top-1/2 -translate-y-1/2 [container-type:inline-size]">
                  <span className={`block w-12 ${fx.drive}`}>
                    <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-brand-orange text-brand-navy shadow-[0_10px_22px_-10px_rgba(245,134,42,0.9)]">
                      <Icon name="truck" className="h-5 w-5" stroke={2.2} />
                    </span>
                  </span>
                </span>
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-brand-orange text-brand-navy shadow-[0_0_0_6px_rgba(245,134,42,0.18)]">
                  <Icon name="pin" className="h-5 w-5" stroke={2.4} />
                </span>
              </div>
              <ul className="mt-auto grid grid-cols-2 gap-3 pt-8">
                {['Whether it’s in stock', 'When it’ll arrive'].map((t, i) => (
                  <RevealOnView
                    as="li"
                    key={t}
                    delay={500 + i * 160}
                    className="flex items-center gap-3 rounded-[18px] bg-white/[0.08] px-5 py-4 ring-1 ring-inset ring-white/15 transition-colors duration-300 hover:bg-white/[0.14]"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-orange text-brand-navy">
                      <Icon name="check" className="h-4 w-4" stroke={3} />
                    </span>
                    <span className="font-display text-[1.05rem] font-extrabold">{t}</span>
                  </RevealOnView>
                ))}
              </ul>
            </div>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

/** case study: from brand-name only to 100+ keywords, and the lead funnel */
function FoundersName() {
  const funnel: { n: string; label: string; tone: string }[] = [
    { n: '51', label: 'leads', tone: 'bg-white/[0.08] text-white ring-1 ring-inset ring-white/15' },
    { n: '29', label: 'qualified', tone: 'bg-white/[0.14] text-white ring-1 ring-inset ring-white/20' },
    { n: '12', label: 'confirmed projects', tone: 'bg-brand-orange text-brand-navy' },
  ];
  return (
    <section className="bg-white py-28 text-brand-ink">
      <div className={WRAP}>
        <RevealOnView className={`relative overflow-hidden rounded-[32px] ${NAVY_PANEL} px-16 py-16 text-white shadow-[0_40px_80px_-44px_rgba(16,54,109,0.9)]`}>
          <span aria-hidden className="absolute inset-x-0 top-0 h-[5px] bg-[linear-gradient(90deg,#ff9a45,#f5862a,#e0661a)]" />
          <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.28),rgba(245,134,42,0)_65%)]" />
          <div className="relative grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-14">
            <div>
              <Heading top="The Buyers Who Hadn’t Heard" accent="the Founder’s Name" light />
              <p className={`${BODY_LIGHT} mt-7`}>
                For years, an industrial installation company grew on its founder&rsquo;s reputation. If you knew the name, you could find the crew. If you were a
                plant manager looking for someone to install a conveyor system, that was a different story.
              </p>
              <p className={`${BODY_LIGHT} mt-4`}>
                We built pages around the installation jobs the crew wanted to quote. In the first year, the company went from ranking only for its brand name to
                ranking for over 100 additional keywords. For 60 of those, it was competing for the top three spots on Google.
              </p>
            </div>

            <div className="flex flex-col justify-center gap-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-[22px] bg-white/[0.07] p-7 ring-1 ring-inset ring-white/15 backdrop-blur-sm transition-[transform,background-color] duration-300 hover:-translate-y-1 hover:bg-white/[0.12]">
                  <p className="font-display text-[3.2rem] font-extrabold leading-none">
                    <CountUp value={100} suffix="+" />
                  </p>
                  <p className="mt-3 font-sans text-[1rem] font-semibold text-paper/70">additional keywords</p>
                </div>
                <div className="rounded-[22px] bg-white/[0.07] p-7 ring-1 ring-inset ring-white/15 backdrop-blur-sm transition-[transform,background-color] duration-300 hover:-translate-y-1 hover:bg-white/[0.12]">
                  <p className="font-display text-[3.2rem] font-extrabold leading-none text-brand-orange">
                    <CountUp value={60} />
                  </p>
                  <p className="mt-3 font-sans text-[1rem] font-semibold text-paper/70">competing for the top three spots on Google</p>
                </div>
              </div>

              <div className="rounded-[24px] bg-white/[0.05] p-7 ring-1 ring-inset ring-white/12">
                <div className="flex items-center gap-3">
                  {funnel.map((f, i) => (
                    <div key={f.label} className="contents">
                      {i > 0 && <Icon name="chevron" className="h-5 w-5 shrink-0 text-brand-orange" stroke={2.8} />}
                      <RevealOnView delay={300 + i * 220} from="right" className={`flex-1 rounded-[18px] px-5 py-5 text-center transition-transform duration-300 hover:-translate-y-1 ${f.tone}`}>
                        <p className="font-display text-[2.4rem] font-extrabold leading-none">
                          <CountUp value={Number(f.n)} duration={1000 + i * 250} />
                        </p>
                        <p className="mt-2 font-sans text-[0.92rem] font-semibold opacity-80">{f.label}</p>
                      </RevealOnView>
                    </div>
                  ))}
                </div>
                <p className="mt-6 font-display text-[1.12rem] font-bold leading-snug text-paper/90">
                  Organic search brought in 51 leads. The team qualified 29 of them and turned 12 into confirmed projects.
                </p>
              </div>
            </div>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}

/** AI search: the Saturday-appointments question */
function AiSearch() {
  return (
    <section className="bg-paper py-28 text-brand-ink">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-center gap-16`}>
        <RevealOnView>
          <Heading top="What About" accent="AI Search, AEO & GEO?" />
          <p className={`${BODY} mt-7`}>
            Apparently, digital marketing needed a few more acronyms. AEO and GEO are terms you&rsquo;ll hear when people talk about showing up in AI-generated
            answers. The business question is simpler. When someone asks Google or ChatGPT for a recommendation, what can it learn about your business?
          </p>
          <p className={`${BODY} mt-4`}>
            Say someone asks which Louisville dentists offer Saturday appointments for kids. If your practice does both but your site only says &ldquo;comprehensive
            care,&rdquo; the best answer is sitting at your front desk. We get those details onto the right pages, check that search tools can access them, and look
            for credible sources that back them up.
          </p>
        </RevealOnView>

        <RevealOnView
          as="figure"
          from="right"
          delay={150}
          className="relative overflow-hidden rounded-[26px] bg-white shadow-[0_40px_80px_-40px_rgba(16,54,109,0.55)] ring-1 ring-[#dbe7f2]"
        >
          <figcaption className="relative flex items-center gap-3 overflow-hidden bg-[linear-gradient(120deg,#10366d_0%,#17376a_60%,#1f559b_100%)] px-7 py-5 text-white">
            <span aria-hidden className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.35),rgba(245,134,42,0)_65%)]" />
            <Icon name="chat" className="h-5 w-5 text-brand-orange" stroke={2.4} />
            <span className="font-display text-[1.2rem] font-extrabold">Google or ChatGPT</span>
            <span aria-hidden className="ml-auto flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-brand-orange" />
            </span>
          </figcaption>
          <div className="grid gap-5 bg-[linear-gradient(180deg,#ffffff,#f7f9fc)] p-7">
            <RevealOnView delay={350} from="right" className="ml-auto max-w-[85%]">
              <p className="rounded-[20px] rounded-br-[6px] bg-brand-navy px-6 py-4 font-sans text-[1.05rem] leading-snug text-white shadow-[0_16px_30px_-18px_rgba(16,54,109,0.8)]">
                Which Louisville dentists offer Saturday appointments for kids?
              </p>
            </RevealOnView>
            <RevealOnView delay={1000} from="left" className="flex items-center gap-4 rounded-[18px] bg-[#f7f9fc] px-5 py-4 ring-1 ring-inset ring-[#e3ebf4]">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#e6edf5] text-brand-ink/50">
                <Icon name="x" className="h-4 w-4" stroke={2.6} />
              </span>
              <span className="font-display text-[1.1rem] font-bold text-brand-ink/55 line-through decoration-brand-orange/70">&ldquo;comprehensive care&rdquo;</span>
            </RevealOnView>
            <RevealOnView
              delay={1300}
              from="left"
              className="flex items-center gap-4 rounded-[18px] bg-[linear-gradient(90deg,rgba(245,134,42,0.16),rgba(245,134,42,0.04))] px-5 py-4 shadow-[0_18px_34px_-24px_rgba(245,134,42,0.9)] ring-1 ring-inset ring-brand-orange/30 transition-transform duration-300 hover:translate-x-1.5"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-orange text-brand-navy">
                <Icon name="check" className="h-4 w-4" stroke={3} />
              </span>
              <span className="font-display text-[1.1rem] font-bold text-brand-navy">We get those details onto the right pages</span>
            </RevealOnView>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}

/** reporting: the tools, and what the report should say */
function Reporting() {
  const tools: { icon: IconName; label: string; tone: string }[] = [
    { icon: 'search', label: 'Search Console', tone: TILE_SKY },
    { icon: 'chart', label: 'Analytics', tone: TILE_NAVY },
    { icon: 'layers', label: 'Keyword tracking', tone: TILE_ORANGE },
  ];
  const outcomes: { icon: IconName; label: string }[] = [
    { icon: 'phone', label: 'Calls' },
    { icon: 'doc', label: 'Forms' },
    { icon: 'cart', label: 'Sales' },
  ];
  return (
    <section className="relative isolate overflow-hidden bg-white py-28 text-brand-ink">
      <span aria-hidden className="absolute -right-40 -top-20 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.14),rgba(96,160,204,0)_65%)]" />
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-16">
          <RevealOnView>
            <Heading top="You’ll Know What We’re Doing." accent="And Why." />
          </RevealOnView>
          <RevealOnView delay={150}>
            <p className={BODY}>
              We use Search Console, Analytics, and keyword tracking to see how people find you and what they do next. When tracking allows, we follow that through
              to calls, forms, or sales. If visits climb but bookings or orders stay flat, we look at which searches brought people in and what they found when
              they landed.
            </p>
          </RevealOnView>
        </div>

        {/* what we measure with, flowing through to what it brought in */}
        <div className="relative mt-14 grid grid-cols-[minmax(0,1.2fr)_7rem_minmax(0,0.8fr)] items-center">
          <ul className="grid grid-cols-3 gap-5">
            {tools.map((t, i) => (
              <RevealOnView
                as="li"
                key={t.label}
                delay={i * 140}
                className={`${CARD} ${fx.sheen} group flex cursor-default flex-col items-start gap-4 p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-30px_rgba(16,54,109,0.7)]`}
              >
                <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Tile icon={t.icon} tone={t.tone} />
                </span>
                <span className="font-display text-[1.15rem] font-extrabold leading-snug text-brand-navy">{t.label}</span>
              </RevealOnView>
            ))}
          </ul>

          <span aria-hidden className="relative flex h-full items-center justify-center">
            <svg viewBox="0 0 112 20" preserveAspectRatio="none" className="absolute inset-x-0 top-1/2 h-5 w-full -translate-y-1/2 text-brand-orange">
              <path d="M0 10 H 112" stroke="currentColor" strokeWidth={3} strokeLinecap="round" fill="none" className={fx.flow} vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="relative grid h-14 w-14 place-items-center rounded-full bg-brand-orange text-white shadow-[0_12px_26px_-12px_rgba(245,134,42,0.9)]">
              <Icon name="arrow" className="h-5 w-5" stroke={2.6} />
            </span>
          </span>

          <ul className="grid grid-cols-3 gap-3">
            {outcomes.map((o, i) => (
              <RevealOnView
                as="li"
                key={o.label}
                delay={450 + i * 140}
                from="right"
                className="group flex cursor-default flex-col items-center gap-2 rounded-[20px] bg-[linear-gradient(150deg,#1f4f8f,#17376a_55%,#0d2a55)] px-3 py-5 text-white shadow-[0_18px_34px_-20px_rgba(16,54,109,0.9)] transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-brand-orange transition-colors duration-300 group-hover:bg-brand-orange group-hover:text-brand-navy">
                  <Icon name={o.icon} className="h-5 w-5" stroke={2.2} />
                </span>
                <span className="font-display text-[1rem] font-extrabold">{o.label}</span>
              </RevealOnView>
            ))}
          </ul>
        </div>

        {/* the promise, set like the homepage's case-study quote */}
        <RevealOnView className="relative mt-12 flex items-center gap-8 overflow-hidden rounded-[26px] bg-paper p-10 ring-1 ring-inset ring-[#e3ebf4]">
          <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.18),rgba(245,134,42,0)_65%)]" />
          <span className={`relative ${fx.float}`}>
            <Tile icon="doc" tone={TILE_ORANGE} size="lg" />
          </span>
          <p className="relative border-l-[5px] border-brand-orange pl-8 font-display text-[1.35rem] font-bold leading-[1.5] text-brand-navy">
            Your report should tell you what changed, what we learned, and what we&rsquo;re doing about it.{' '}
            <span className="text-brand-orange">You shouldn&rsquo;t need a meeting to translate it.</span>
          </p>
        </RevealOnView>
      </div>
    </section>
  );
}

/** closing call to action on the v2 summit artwork (Gus climbing to the Chooli flag) */
function RightCompany() {
  return (
    <section className="relative isolate aspect-[1946/808] w-full overflow-hidden text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: `url('${IMG}/summit-cta-bg-new.webp')` }} />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(48%_34%_at_50%_0%,rgba(23,55,106,0.55)_0%,rgba(23,55,106,0)_100%),linear-gradient(90deg,rgba(14,40,80,0.92)_0%,rgba(23,55,106,0.8)_28%,rgba(23,55,106,0.38)_46%,rgba(23,55,106,0)_62%)]"
      />
      <div className="absolute left-[8%] top-1/2 w-[38%] -translate-y-1/2">
        <RevealOnView from="left">
        <h2 className="font-display text-[3vw] font-extrabold leading-[1.12] tracking-[-0.025em] [text-shadow:0_0.2vw_1.2vw_rgba(6,22,48,0.35)]">
          Is Chooli the Right
          <br />
          SEO Company <span className="text-brand-orange">for</span>
          <br />
          <span className="text-brand-orange">Your Business?</span>
        </h2>
        <p className="mt-5 font-sans text-[1.1rem] leading-relaxed text-paper/85">
          If you want a team that learns how you make money and sticks around to see whether search is bringing you business, we should talk. If you need someone
          to promise first place in 30 days, we&rsquo;re probably not your people.
        </p>
        <p className="mt-4 font-display text-[1.25rem] font-bold leading-snug text-white">What would a good month look like for your business?</p>
        <div className="mt-8">
          <BrandButton href={CONTACT} icon="up-right">
            Let&rsquo;s Talk
          </BrandButton>
        </div>
        </RevealOnView>
      </div>
    </section>
  );
}

/** FAQ: the questions are H3s inside native disclosure widgets */
function Faq() {
  const faqs: { q: string; a: string }[] = [
    {
      q: 'How much do SEO services cost in Louisville?',
      a: 'The biggest factors are the shape your site is in, the markets you want to reach, and who you’re up against. Cleaning up one location’s listings is a different job from sorting out a catalog of 2,000 products. We’ll walk you through what your site needs and what that work would cost.',
    },
    {
      q: 'How long does it take to see results from SEO?',
      a: 'Plan on several months for sustained improvement. A fix to a page that already ranks can show movement sooner. A new service page in a competitive market can take longer. We’ll talk through what’s realistic once we see where you’re starting.',
    },
    {
      q: 'What’s the difference between SEO and local SEO?',
      a: 'Local SEO helps nearby customers find you, especially in Google Maps. It includes your Business Profile, reviews, listings, and service-area information. Broader SEO also covers the searches your website can compete for wherever your customers are.',
    },
    {
      q: 'Do I need a new website before investing in SEO?',
      a: 'Often, we can work with the site you have. We check whether Google can access the pages, your team can update them, and customers can get in touch. If the platform keeps getting in the way, we’ll show you where and talk through your options.',
    },
    {
      q: 'Do you provide SEO services outside Louisville and Southern Indiana?',
      a: 'Yes. We’re based in Charlestown and work with businesses across the country. Where your customers live determines which markets we target.',
    },
  ];
  return (
    <section className="bg-paper py-28 text-brand-ink">
      <div className={`${WRAP} grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-16`}>
        <RevealOnView className="sticky top-32">
          <Heading top="A Few Things" accent="You Might Be Wondering" />
        </RevealOnView>
        <RevealOnView delay={100} from="right">
          <ServiceFaq items={faqs} />
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ page */

export default function SeoServicesPage() {
  return (
    <>
      <SmoothScroll />
      <FloatingHeader standalone />
      <main className="bg-white font-sans text-brand-ink">
        <Banner />
        <Intro />
        <Foundations />
        <Services />
        <Manufacturer />
        <GreaterLouisville />
        <FoundersName />
        <AiSearch />
        <Reporting />
        <RightCompany />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
