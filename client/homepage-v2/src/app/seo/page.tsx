import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import { BrandButton } from '@/components/ui/BrandButton';
import { FloatingHeader } from '@/components/ui/FloatingHeader';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { Footer } from '@/components/sections/Footer';
import { CountUp } from '@/components/service/CountUp';
import { RevealOnView } from '@/components/service/RevealOnView';
import { ServiceFaq } from '@/components/service/ServiceFaq';
import { ServicesExplorer } from '@/components/service/ServicesExplorer';
import { SummitBanner } from '@/components/service/SummitBanner';
import { LINKS } from '@/lib/animation/config';
import fx from './seo.module.css';

/**
 * Service page: SEO Services (desktop only), at /homepage-v2/seo/ (copy-export.mjs puts it in
 * the seo/ folder). Also built for /seo-v2, to switch to once the live .htaccess allows it.
 * Copy: Chooli_SEO_Copy_and_Launch_Guide_v2.pdf, word for word (no added copy).
 * Page title = H1, section titles = H2, individual services and FAQ questions = H3.
 * The look is homepage-v2's: mountain render with a navy wash and Gus on the summit, Montserrat 800
 * headings with an orange second line, white brand cards, navy glass, the summit artwork, and the
 * homepage header and footer.
 */

const URL = `${LINKS.site}/homepage-v2/seo/`;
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
const WRAP = 'mx-auto w-full max-w-[1280px] px-10 max-lg:px-8 max-md:px-5';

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
  | 'invoice'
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
  invoice: (
    <>
      <path d="M6 3h12v18l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3-2 1.3Z" />
      <path d="M12 6.5v10M14.4 8.6c-.4-.7-1.2-1.1-2.4-1.1-1.4 0-2.4.7-2.4 1.7 0 2.5 4.8 1.3 4.8 3.8 0 1-1 1.8-2.4 1.8-1.2 0-2-.5-2.5-1.2" />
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
      className={`font-display text-[clamp(2.5rem,3.3vw,3.5rem)] max-md:text-[2.05rem] font-extrabold leading-[1.1] tracking-[-0.03em] ${light ? 'text-white' : 'text-brand-navy'} ${className}`}
    >
      {top}{' '}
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
      <div className={`${WRAP} flex h-full flex-col justify-end pb-16 max-lg:pt-[calc(max(680px,90svh)*0.68)] max-md:pb-12`}>
        <nav aria-label="Breadcrumb" className="self-start rounded-full bg-white/80 px-5 py-2.5 shadow-[0_10px_24px_-16px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#dbe7f2] backdrop-blur-md">
          <ol className="flex items-center gap-2 font-sans text-[0.8rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/70 max-md:flex-wrap max-md:gap-x-1.5 max-md:gap-y-1 max-md:text-[0.66rem] max-md:tracking-[0.1em] max-md:[&>li]:whitespace-nowrap">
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

        <div className="mt-6 grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] max-lg:grid-cols-1 items-end gap-16 max-lg:gap-10">
          <h1 className="font-display text-[clamp(2.8rem,3.7vw,4rem)] max-md:text-[2.35rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-brand-navy">
            SEO Services in{' '}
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

/* ------------------------------------------------------------------ intro: the plan in writing */

/** the 51 first-year leads as a field of dots; these 12 (spread through it) became confirmed projects */
const LEADS = 51;
const WON = new Set([3, 8, 12, 17, 21, 26, 30, 34, 39, 43, 46, 49]);

/** a hand-drawn marker loop around a word (scaled to its box) */
const MARKER_LOOP = 'M8 30 C 4 12, 60 3, 150 5 C 236 7, 300 12, 296 30 C 292 50, 200 57, 120 55 C 52 53, 6 46, 10 26 C 13 14, 40 8, 70 7';

/**
 * Intro: the client's paragraph read as a plan being written. "What you want more of" is a short
 * checklist an orange marker ticks and circles, one goal after another; the first-year result is a
 * field of 51 lead dots, 12 of which light up orange as confirmed projects.
 */
function Intro() {
  const wants: { icon: IconName; label: string }[] = [
    { icon: 'calendar', label: 'Booked appointments?' },
    { icon: 'cart', label: 'Online orders?' },
    { icon: 'invoice', label: 'Better quote requests?' },
  ];
  let won = 0;
  return (
    <section className="relative isolate overflow-hidden bg-white pb-28 pt-20 text-brand-ink">
      <span aria-hidden className="absolute -left-40 top-24 -z-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.14),rgba(96,160,204,0)_65%)]" />
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10`}>
        {/* the plan, written down */}
        <div>
          <RevealOnView>
            <p className="font-display text-[1.75rem] font-extrabold leading-[1.3] tracking-[-0.015em] text-brand-navy">
              Chooli is an SEO agency based in Charlestown, Indiana.
            </p>
            <p className={`mt-3 ${BODY}`}>We start by asking what you want more of.</p>
          </RevealOnView>

          <ul className="mt-7 grid gap-2">
            {wants.map((w, i) => (
              <RevealOnView as="li" key={w.label} delay={150 + i * 130} from="left">
                <span className={`${fx.want} relative inline-flex items-center gap-4 py-2 pl-1 pr-6`} style={{ '--i': i } as CSSProperties}>
                  {/* the box the marker ticks */}
                  <span className={`${fx.wantBox} relative grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border-2 border-brand-navy/25 bg-white`}>
                    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
                      <path className={fx.wantTick} pathLength={1} d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eef4fa] text-brand-navy">
                    <Icon name={w.icon} className="h-5 w-5" />
                  </span>
                  <span className="relative font-display text-[1.35rem] font-extrabold text-brand-navy">
                    {w.label}
                    {/* the marker loop around the goal */}
                    <svg aria-hidden viewBox="0 0 300 60" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-4 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)] overflow-visible text-brand-orange" fill="none">
                      <path className={fx.wantLoop} pathLength={1} d={MARKER_LOOP} stroke="currentColor" strokeWidth={3} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </span>
                </span>
              </RevealOnView>
            ))}
          </ul>

          <RevealOnView delay={600}>
            <p className={`mt-7 ${BODY}`}>
              Then we put{' '}
              <span className="font-semibold text-brand-navy [background:linear-gradient(transparent_62%,rgba(245,134,42,0.32)_62%)]">the plan in writing</span> so you know
              which searches we&rsquo;re targeting, what needs fixing, and where we&rsquo;ll start.
            </p>
          </RevealOnView>
        </div>

        {/* the first-year result: 51 leads, 12 confirmed projects */}
        <RevealOnView
          as="figure"
          from="right"
          delay={200}
          className={`${fx.ledger} group relative overflow-hidden rounded-[30px] p-10 max-md:p-6 shadow-[0_44px_80px_-50px_rgba(16,54,109,0.75)] ring-1 ring-inset ring-[#dfe8f2]`}
        >
          <div className="flex items-end gap-6">
            <div>
              <p className="font-display text-[4.2rem] font-extrabold leading-none tracking-[-0.03em] text-brand-navy">
                <CountUp value={51} />
              </p>
              <p className="mt-2 font-sans text-[1.02rem] font-semibold text-brand-ink/60">leads</p>
            </div>
            {/* the funnel between them */}
            <svg aria-hidden viewBox="0 0 120 24" className="mb-9 h-6 flex-1 text-brand-orange" fill="none">
              <path className={fx.flow} d="M2 12 H 108" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
              <path d="M104 5 L 114 12 L 104 19" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="text-right">
              <p className="font-display text-[4.2rem] font-extrabold leading-none tracking-[-0.03em] text-brand-orange">
                <CountUp value={12} duration={1100} />
              </p>
              <p className="mt-2 font-sans text-[1.02rem] font-semibold text-brand-ink/60">confirmed projects</p>
            </div>
          </div>

          {/* one dot per lead; the confirmed projects light up orange once all 51 are in */}
          <div aria-hidden className="mt-9 grid grid-cols-[repeat(17,minmax(0,1fr))] gap-[9px]">
            {Array.from({ length: LEADS }, (_, i) => {
              const isWon = WON.has(i);
              const k = isWon ? won++ : 0;
              return (
                <span
                  key={i}
                  className="relative aspect-square rounded-full bg-[#dbe7f3] ring-1 ring-inset ring-[#c6d7ea] transition-[opacity,transform] duration-500 ease-out group-data-[reveal-state=armed]:scale-50 group-data-[reveal-state=armed]:opacity-0"
                  style={{ transitionDelay: `${300 + i * 22}ms` }}
                >
                  {isWon && (
                    <span
                      className="absolute inset-0 grid place-items-center rounded-full bg-[linear-gradient(150deg,#ff9a45,#f5862a_50%,#e0661a)] text-white shadow-[0_6px_14px_-4px_rgba(245,134,42,0.85)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(.3,1.6,.5,1)] group-data-[reveal-state=armed]:scale-0 group-data-[reveal-state=armed]:opacity-0"
                      style={{ transitionDelay: `${1700 + k * 110}ms` }}
                    >
                      <svg viewBox="0 0 24 24" className="h-[62%] w-[62%]" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                  )}
                </span>
              );
            })}
          </div>

          <figcaption className="mt-9 border-t border-[#e3ebf4] pt-7 font-sans text-[1.1rem] leading-[1.7] text-brand-ink/75">
            In our first year working with an industrial installation company, organic search brought in{' '}
            <strong className="font-semibold text-brand-navy">51 leads</strong>. The crew turned <strong className="font-semibold text-brand-orange">12</strong> into
            confirmed projects.
          </figcaption>
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ understanding: goals before keywords */

/** the two dotted paths from the goal cards down into the search bar (viewBox 0 0 100 100, stretched) */
const GOAL_PATHS = ['M 25 0 C 25 50, 60 45, 64 100', 'M 75 0 C 75 50, 71 48, 70 100'];

/**
 * "Good SEO Starts With Understanding Your Business": the two client goals are cards whose goal gets
 * an orange marker stroke; dotted paths flow from both down into a search bar, where the "single
 * keyword" is still an empty, dashed slot with a blinking cursor. Gus points at it. Word for word.
 */
function Understanding() {
  const examples: { icon: IconName; tone: string; lead: string; accent: string; tail?: string }[] = [
    { icon: 'scale', tone: TILE_NAVY, lead: 'A lawyer might want more ', accent: 'estate planning consultations', tail: '.' },
    { icon: 'pool', tone: TILE_SKY, lead: 'A pool guy might have a full maintenance route and room for ', accent: 'two more liner installs', tail: '.' },
  ];
  return (
    <section className="relative isolate overflow-hidden pt-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-[center_40%]" style={{ backgroundImage: `url('${IMG}/how-we-work-bg.webp')` }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#f7f9fc_0%,rgba(247,249,252,0.78)_40%,rgba(247,249,252,0.6)_80%,rgba(247,249,252,0.45)_100%)]" />
      <span aria-hidden className="absolute -right-40 top-10 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.16),rgba(245,134,42,0)_65%)]" />

      <div className={WRAP}>
        <RevealOnView className="text-center">
          <Heading top="Good SEO Starts With" accent="Understanding Your Business" />
        </RevealOnView>

        {/* the two goals */}
        <ul className="mx-auto mt-14 grid max-w-[1060px] grid-cols-2 max-md:grid-cols-1 gap-8">
          {examples.map((ex, i) => (
            <RevealOnView
              as="li"
              key={ex.icon}
              delay={200 + i * 180}
              className={`${CARD} group relative flex flex-col items-start gap-6 p-9 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_40px_70px_-40px_rgba(16,54,109,0.7)]`}
            >
              <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                <Tile icon={ex.icon} tone={ex.tone} size="lg" />
              </span>
              <p className="font-sans text-[1.22rem] leading-[1.65] text-brand-ink/75">
                {ex.lead}
                <strong
                  className="bg-[linear-gradient(transparent_60%,rgba(245,134,42,0.38)_60%)] bg-no-repeat font-display font-extrabold text-brand-navy transition-[background-size] delay-[900ms] duration-[900ms] ease-out [background-size:100%_100%] group-data-[reveal-state=armed]:[background-size:0%_100%]"
                >
                  {ex.accent}
                </strong>
                {ex.tail}
              </p>
              {/* the dot the path leaves from */}
              <span aria-hidden className="absolute -bottom-[7px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-[3px] border-white bg-brand-orange shadow-[0_0_0_5px_rgba(245,134,42,0.2)]" />
            </RevealOnView>
          ))}
        </ul>

        {/* both goals flow into the one decision: the keyword */}
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="mx-auto block h-[190px] w-full max-w-[1060px] text-brand-orange" fill="none">
          {GOAL_PATHS.map((d) => (
            <path key={d} className={fx.flow} d={d} stroke="currentColor" strokeWidth={3} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>

        {/* Gus, pointing at the search bar (the row rises under the paths, so they end on the bar) */}
        <div className="-mt-[86px] flex items-start max-md:mt-0 max-md:flex-col max-md:items-center">
          <RevealOnView from="left" delay={300} className="-ml-6 shrink-0 max-md:ml-0">
            <img
              src={`${IMG}/gus-point.webp`}
              alt="Gus, the Chooli mascot, pointing at the search bar"
              width={755}
              height={666}
              loading="lazy"
              className="relative z-10 -mb-px block w-[360px] max-md:w-[230px] drop-shadow-[0_30px_40px_rgba(16,54,109,0.25)]"
            />
          </RevealOnView>

          {/* his finger sits ~126px down the 360px render: the bar is centred on it */}
          <RevealOnView delay={650} className="relative z-20 -ml-4 mt-[86px] flex-1 max-md:-mt-2 max-md:ml-0 max-md:w-full">
            <div className="flex h-[84px] items-center gap-5 rounded-full bg-white pl-3 pr-9 max-md:h-auto max-md:gap-3.5 max-md:rounded-[26px] max-md:py-3 max-md:pr-5 shadow-[0_40px_80px_-36px_rgba(16,54,109,0.75)] ring-1 ring-inset ring-[#dbe6f1]">
              <span className="grid h-[62px] w-[62px] shrink-0 place-items-center rounded-full bg-[linear-gradient(150deg,#ff9a45,#f5862a_50%,#e0661a)] text-brand-navy shadow-[0_12px_24px_-12px_rgba(245,134,42,0.9)]">
                <Icon name="search" className="h-7 w-7" stroke={2.6} />
              </span>
              <p className="font-display text-[1.32rem] font-extrabold leading-tight text-brand-navy max-md:text-[1.05rem]">
                We need to know that before we pick a{' '}
                <span className="whitespace-nowrap rounded-[10px] border-2 border-dashed border-brand-orange bg-brand-orange/[0.08] px-2.5 py-0.5 text-brand-orange">single keyword</span>
                <span aria-hidden className={`${fx.caret} text-brand-orange`} />
              </p>
            </div>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ bonfire: a flare vs a fire that keeps growing */

/**
 * the comparison chart, drawn in a 1000 x 300 box (stretched to the panel's width). No values on
 * purpose: it shows the shape of each approach, not a measured result.
 * - the match (bought backlinks first): a fast spike that dies back to the baseline
 * - the bonfire: the three steps, each one lifting the curve more than the last
 */
const CHART = {
  base: 276,
  match: 'M0 276 C 26 276, 44 70, 72 70 C 100 70, 118 236, 176 264 C 214 280, 260 276, 1000 276',
  fire: 'M0 276 C 120 272, 230 256, 333 228 C 440 200, 560 178, 666 142 C 780 104, 900 64, 1000 30',
  /** where each step ends on the curve (x share, y in the 300 box) */
  marks: [
    [0.333, 228],
    [0.666, 142],
    [1, 30],
  ] as [number, number][],
};

/**
 * "We're Building a Bonfire. Not Lighting a Match.": the heading and the client's paragraph, then a
 * navy glass panel with the whole argument as one chart. The match flares and falls back to nothing;
 * the bonfire climbs through the three steps, which sit under their own stretch of the curve.
 * Word for word; the legend reuses the heading's own words.
 */
function Bonfire() {
  const steps = ['Get the right pages in place', 'Clear out the technical problems', 'Build on that foundation with content and outreach'];
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(160deg,#10366d_0%,#17376a_50%,#0b2652_100%)] py-24 text-white">
      <span aria-hidden className="absolute inset-0 -z-10 bg-cover bg-[center_62%] opacity-[0.08] mix-blend-screen" style={{ backgroundImage: `url('${IMG}/how-we-work-bg.webp')` }} />
      <span aria-hidden className="absolute -right-40 -top-40 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.16),rgba(245,134,42,0)_65%)]" />

      <div className={WRAP}>
        {/* the heading and the story */}
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-lg:grid-cols-1 items-end gap-16 max-lg:gap-10">
          <RevealOnView>
            <span className={`inline-grid rounded-2xl ${fx.flicker}`}>
              <Tile icon="flame" tone={TILE_ORANGE} />
            </span>
            <Heading top="We’re Building a Bonfire." accent="Not Lighting a Match." light className="mt-7" />
          </RevealOnView>
          <RevealOnView from="right" delay={150}>
            <p className={BODY_LIGHT}>
              Throw some gasoline on a stick and you&rsquo;ll get a pretty good flame. Come back in five minutes and see how it&rsquo;s doing. Buying backlinks
              before Google can even find your most important pages works about as well. We get the right pages in place, clear out the technical problems, then
              build on that foundation with content and outreach.
            </p>
          </RevealOnView>
        </div>

        {/* the argument as one chart */}
        <RevealOnView
          delay={200}
          className="group relative mt-12 overflow-hidden rounded-[30px] bg-white/[0.05] px-12 max-md:px-6 pb-9 pt-8 shadow-[0_50px_90px_-50px_rgba(0,0,0,0.6)] ring-1 ring-inset ring-white/12 backdrop-blur-sm"
        >
          {/* legend, in the heading's own words */}
          <div className="flex items-center justify-end gap-8 font-sans text-[0.95rem] font-semibold">
            <span className="flex items-center gap-3 text-white">
              <span aria-hidden className="h-[4px] w-9 rounded-full bg-[linear-gradient(90deg,#ff9a45,#f5862a)]" />
              Building a Bonfire
            </span>
            <span className="flex items-center gap-3 text-paper/55">
              <span aria-hidden className="h-[3px] w-9 rounded-full bg-paper/50" />
              Lighting a Match
            </span>
          </div>

          <div className="relative mt-5 h-[250px]">
            {/* faint guide lines and the three stretches of the curve */}
            <div aria-hidden className="absolute inset-0 grid grid-rows-4">
              {[0, 1, 2, 3].map((r) => (
                <span key={r} className="border-t border-white/[0.07]" />
              ))}
            </div>
            <div aria-hidden className="absolute inset-0 grid grid-cols-3">
              {[0, 1, 2].map((c) => (
                <span
                  key={c}
                  className="border-l border-dashed border-white/[0.12] transition-colors duration-700 first:border-l-0"
                  style={{ transitionDelay: `${900 + c * 650}ms` }}
                />
              ))}
            </div>

            <svg aria-hidden viewBox="0 0 1000 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
              <defs>
                <linearGradient id="bonfire-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#f5862a" stopOpacity="0.38" />
                  <stop offset="1" stopColor="#f5862a" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="bonfire-line" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#ffb35c" />
                  <stop offset="1" stopColor="#f5862a" />
                </linearGradient>
              </defs>
              {/* baseline */}
              <path d={`M0 ${CHART.base} H 1000`} stroke="rgba(247,249,252,0.25)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
              {/* the match: flares first, then falls back to nothing */}
              <path
                d={CHART.match}
                pathLength={1}
                stroke="rgba(247,249,252,0.55)"
                strokeWidth={2.5}
                strokeDasharray="1"
                strokeLinecap="round"
                className="transition-[stroke-dashoffset] delay-[500ms] duration-[1400ms] ease-out [stroke-dashoffset:0] group-data-[reveal-state=armed]:[stroke-dashoffset:1]"
              />
              {/* the bonfire: area, then the line drawing itself through the three steps */}
              <path
                d={`${CHART.fire} V ${CHART.base} H 0 Z`}
                fill="url(#bonfire-area)"
                className="transition-opacity delay-[2200ms] duration-1000 group-data-[reveal-state=armed]:opacity-0"
              />
              <path
                d={CHART.fire}
                pathLength={1}
                stroke="url(#bonfire-line)"
                strokeWidth={4}
                strokeDasharray="1"
                strokeLinecap="round"
                className="transition-[stroke-dashoffset] delay-[900ms] duration-[2200ms] ease-in-out [stroke-dashoffset:0] group-data-[reveal-state=armed]:[stroke-dashoffset:1]"
              />
            </svg>

            {/* the flare's peak, marked where it dies out */}
            <span
              aria-hidden
              className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper/60 ring-4 ring-paper/10 transition-opacity delay-[900ms] duration-500 group-data-[reveal-state=armed]:opacity-0"
              style={{ left: '7.2%', top: `${(70 / 300) * 100}%` }}
            />

            {/* the end of each step on the curve */}
            {CHART.marks.map(([x, y], i) => (
              <span
                key={i}
                aria-hidden
                className={`absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-orange shadow-[0_0_0_6px_rgba(245,134,42,0.18),0_10px_24px_-6px_rgba(245,134,42,0.8)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(.3,1.6,.5,1)] group-data-[reveal-state=armed]:scale-0 group-data-[reveal-state=armed]:opacity-0 ${i === 2 ? 'h-6 w-6' : 'h-4 w-4'}`}
                style={{ left: `${x * 100}%`, top: `${(y / 300) * 100}%`, transitionDelay: `${1500 + i * 650}ms` }}
              >
                {i === 2 && <span className={`absolute inset-0 rounded-full bg-brand-orange/60 ${fx.ping}`} />}
                <span className="relative h-2 w-2 rounded-full bg-white" />
              </span>
            ))}
          </div>

          {/* the three steps, each under its own stretch of the curve */}
          <ol className="mt-7 grid grid-cols-3 max-md:grid-cols-1 gap-8">
            {steps.map((s, i) => (
              <li
                key={s}
                className="relative pt-5 transition-[opacity,transform] duration-700 group-data-[reveal-state=armed]:translate-y-4 group-data-[reveal-state=armed]:opacity-0"
                style={{ transitionDelay: `${1300 + i * 650}ms` }}
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] rounded-full bg-white/10">
                  <span
                    className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-[linear-gradient(90deg,#ff9a45,#f5862a)] transition-transform duration-700 group-data-[reveal-state=armed]:scale-x-0"
                    style={{ transitionDelay: `${1300 + i * 650}ms` }}
                  />
                </span>
                <span className="flex items-start gap-4">
                  <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-[10px] bg-[linear-gradient(150deg,#60A0CC,#1F559B)] px-2 font-sans text-[0.95rem] font-semibold text-white">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="pt-1 font-display text-[1.12rem] font-bold leading-snug text-white">{s}</span>
                </span>
              </li>
            ))}
          </ol>
        </RevealOnView>
      </div>
    </section>
  );
}

/** understanding the business, then the bonfire */
function Foundations() {
  return (
    <>
      <Understanding />
      <Bonfire />
    </>
  );
}

/* ------------------------------------------------------------------ services: an explorer */

/* one diagram per service, drawn in a 600 x 250 box (decorative; no words but the client's place names) */
const V = { navy: '#17376a', orange: '#f5862a', sky: '#60a0cc', line: '#c9d8e8', soft: '#e3ecf5' };

/** keyword research: searches mapped to pages, a gap flagged, the work put in order */
function KeywordVisual() {
  const searches = [52, 108, 164];
  const pages = [
    { y: 30, n: 2 },
    { y: 102, n: 1 },
  ];
  const links = [
    [52, 102],
    [108, 30],
    [164, 174],
  ];
  return (
    <svg viewBox="0 0 600 250" className="absolute inset-0 h-full w-full" fill="none">
      {links.map(([sy, py], i) => (
        <path key={i} className={fx.flow} d={`M262 ${sy + 18} C 330 ${sy + 18}, 330 ${py + 26}, 398 ${py + 26}`} stroke={V.orange} strokeWidth={2.5} strokeLinecap="round" />
      ))}
      {searches.map((y, i) => (
        <g key={y}>
          <rect x="60" y={y} width="202" height="36" rx="18" fill="#fff" stroke={V.line} />
          <circle cx="82" cy={y + 18} r="6.5" stroke={V.navy} strokeWidth="2.2" />
          <path d={`M87 ${y + 23} l5 5`} stroke={V.navy} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="100" y={y + 14} width={[118, 92, 134][i]} height="8" rx="4" fill={V.soft} />
        </g>
      ))}
      {pages.map((p) => (
        <g key={p.y}>
          <rect x="400" y={p.y} width="150" height="54" rx="10" fill="#fff" stroke={V.line} />
          <rect x="400" y={p.y} width="150" height="13" rx="6" fill={V.navy} />
          <rect x="414" y={p.y + 24} width="96" height="7" rx="3.5" fill={V.soft} />
          <rect x="414" y={p.y + 37} width="70" height="7" rx="3.5" fill={V.soft} />
          <circle cx="550" cy={p.y} r="12" fill={V.orange} />
          <text x="550" y={p.y + 4.5} textAnchor="middle" fontSize="13" fontWeight="800" fill={V.navy} fontFamily="var(--font-montserrat)">
            {p.n}
          </text>
        </g>
      ))}
      {/* the gap: a page that should exist */}
      <rect x="400" y="174" width="150" height="54" rx="10" fill="rgba(245,134,42,0.06)" stroke={V.orange} strokeWidth="2" strokeDasharray="6 6" />
      <circle cx="475" cy="201" r="13" fill={V.orange} />
      <path d="M475 194v14M468 201h14" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="550" cy="174" r="12" fill={V.orange} />
      <text x="550" y="178.5" textAnchor="middle" fontSize="13" fontWeight="800" fill={V.navy} fontFamily="var(--font-montserrat)">
        3
      </text>
    </svg>
  );
}

/** technical audit: a scan down the site, passes and problems, and a phone checkout that works */
function TechnicalVisual() {
  const rows = [true, false, true, false, true];
  return (
    <svg viewBox="0 0 600 250" className="absolute inset-0 h-full w-full" fill="none">
      <rect x="60" y="26" width="350" height="200" rx="14" fill="#fff" stroke={V.line} />
      <path d="M60 40a14 14 0 0 1 14-14h322a14 14 0 0 1 14 14v12H60Z" fill={V.navy} />
      {[78, 92, 106].map((x) => (
        <circle key={x} cx={x} cy="39" r="4" fill="rgba(255,255,255,0.45)" />
      ))}
      {rows.map((ok, i) => {
        const y = 70 + i * 30;
        return (
          <g key={i}>
            <rect x="80" y={y} width="14" height="14" rx="4" fill={V.soft} />
            <rect x="104" y={y + 3.5} width={[190, 150, 210, 130, 170][i]} height="7" rx="3.5" fill={V.soft} />
            <circle cx="378" cy={y + 7} r="10" fill={ok ? V.sky : V.orange} />
            <path d={ok ? `M373 ${y + 7.5}l3.5 3.5 6.5-7` : `M374 ${y + 3}l8 8M382 ${y + 3}l-8 8`} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
      {/* the scan */}
      <g className={fx.scan}>
        <rect x="62" y="62" width="346" height="3" fill={V.orange} opacity="0.85" />
        <rect x="62" y="40" width="346" height="22" fill="url(#scan-glow)" />
      </g>
      <defs>
        <linearGradient id="scan-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={V.orange} stopOpacity="0" />
          <stop offset="1" stopColor={V.orange} stopOpacity="0.16" />
        </linearGradient>
      </defs>
      {/* the phone */}
      <rect x="450" y="34" width="96" height="190" rx="18" fill="#fff" stroke={V.navy} strokeWidth="3" />
      <rect x="484" y="44" width="28" height="5" rx="2.5" fill={V.line} />
      <rect x="464" y="64" width="68" height="46" rx="8" fill={V.soft} />
      <rect x="464" y="120" width="58" height="7" rx="3.5" fill={V.soft} />
      <rect x="464" y="134" width="42" height="7" rx="3.5" fill={V.soft} />
      <rect x="464" y="176" width="68" height="26" rx="13" fill={V.orange} />
      <circle cx="532" cy="176" r="11" fill={V.sky} stroke="#fff" strokeWidth="2.5" />
      <path d="M527.5 176.5l3 3 5.5-6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** on-page content: a shopper's questions answered right on the product page */
function ContentVisual() {
  return (
    <svg viewBox="0 0 600 250" className="absolute inset-0 h-full w-full" fill="none">
      {/* the shopper's questions */}
      <g>
        <rect x="40" y="58" width="120" height="58" rx="16" fill="#fff" stroke={V.line} />
        <path d="M66 116l-6 16 20-16" fill="#fff" stroke={V.line} strokeLinejoin="round" />
        <rect x="62" y="114" width="22" height="4" fill="#fff" />
        <text x="100" y="98" textAnchor="middle" fontSize="30" fontWeight="800" fill={V.orange} fontFamily="var(--font-montserrat)">
          ?
        </text>
        <rect x="70" y="150" width="96" height="44" rx="14" fill="#fff" stroke={V.line} />
        <text x="118" y="181" textAnchor="middle" fontSize="24" fontWeight="800" fill={V.sky} fontFamily="var(--font-montserrat)">
          ?
        </text>
      </g>
      <path className={fx.flow} d="M168 104 C 196 104, 196 124, 222 124" stroke={V.orange} strokeWidth="2.5" strokeLinecap="round" />
      {/* the product page */}
      <rect x="224" y="28" width="336" height="196" rx="16" fill="#fff" stroke={V.line} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={244 + i * 62} y="44" width="54" height="14" rx="7" fill={i === 1 ? V.navy : V.soft} />
      ))}
      {/* the building set */}
      <rect x="244" y="72" width="124" height="132" rx="12" fill="#eef4fa" />
      <rect x="268" y="160" width="76" height="26" rx="5" fill={V.navy} />
      <rect x="280" y="134" width="52" height="26" rx="5" fill={V.orange} />
      <rect x="292" y="108" width="28" height="26" rx="5" fill={V.sky} />
      {[276, 296, 316, 336].map((x) => (
        <rect key={x} x={x - 4} y="155" width="8" height="5" rx="2" fill={V.navy} />
      ))}
      {[288, 308, 324].map((x) => (
        <rect key={x} x={x - 4} y="129" width="8" height="5" rx="2" fill={V.orange} />
      ))}
      {/* the description, improved */}
      <rect x="388" y="76" width="140" height="12" rx="6" fill={V.navy} />
      {[104, 122, 140, 158, 176].map((y, i) => (
        <g key={y}>
          {(i === 1 || i === 3) && <rect className={fx.mark} x="384" y={y - 5} width={[0, 156, 0, 128, 0][i]} height="17" rx="5" fill="rgba(245,134,42,0.22)" />}
          <rect x="388" y={y} width={[150, 148, 136, 120, 92][i]} height="7" rx="3.5" fill={i === 1 || i === 3 ? '#e9b98d' : V.soft} />
        </g>
      ))}
      <rect x="388" y="194" width="74" height="20" rx="10" fill={V.orange} />
    </svg>
  );
}

/** local SEO: strong near the shop in Charlestown, gone across the river in Louisville */
function LocalVisual() {
  return (
    <svg viewBox="0 0 600 250" className="absolute inset-0 h-full w-full" fill="none">
      <path d="M0 196 C 130 170, 230 214, 330 168 C 420 126, 500 156, 600 118" stroke="#a9cfe9" strokeWidth="26" strokeLinecap="round" />
      <path d="M0 196 C 130 170, 230 214, 330 168 C 420 126, 500 156, 600 118" stroke="#cfe5f4" strokeWidth="10" strokeLinecap="round" />
      {/* the service area */}
      <ellipse cx="320" cy="126" rx="172" ry="100" stroke={V.orange} strokeOpacity="0.55" strokeWidth="2" strokeDasharray="7 8" />
      {/* Charlestown: visible */}
      <circle className={fx.ping} cx="214" cy="92" r="14" fill={V.orange} fillOpacity="0.35" />
      <path d="M214 104s-15-13-15-25a15 15 0 0 1 30 0c0 12-15 25-15 25Z" fill={V.orange} />
      <circle cx="214" cy="79" r="5.5" fill="#fff" />
      <text x="214" y="128" textAnchor="middle" fontSize="15" fontWeight="800" fill={V.navy} fontFamily="var(--font-montserrat)">
        Charlestown
      </text>
      {/* Louisville: missing */}
      <path d="M430 200s-15-13-15-25a15 15 0 0 1 30 0c0 12-15 25-15 25Z" fill="none" stroke="#9fb3c9" strokeWidth="2.4" strokeDasharray="5 4" />
      <circle cx="430" cy="175" r="5" fill="#9fb3c9" />
      <text x="430" y="224" textAnchor="middle" fontSize="15" fontWeight="800" fill="#8aa0b8" fontFamily="var(--font-montserrat)">
        Louisville
      </text>
      {/* the business profile */}
      <rect x="440" y="22" width="136" height="74" rx="12" fill="#fff" stroke={V.line} />
      <rect x="454" y="36" width="70" height="9" rx="4.5" fill={V.navy} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          transform={`translate(${458 + i * 16} 60)`}
          d="M0 -6 1.8 -1.8 6.3 -1.6 2.8 1.3 4 5.7 0 3.2 -4 5.7 -2.8 1.3 -6.3 -1.6 -1.8 -1.8Z"
          fill={V.orange}
        />
      ))}
      <rect x="454" y="76" width="98" height="7" rx="3.5" fill={V.soft} />
    </svg>
  );
}

/** link building: one trusted publication your buyers read, against links from anywhere */
function LinksVisual() {
  const weak = [
    [470, 46],
    [520, 128],
    [462, 206],
    [140, 210],
  ];
  return (
    <svg viewBox="0 0 600 250" className="absolute inset-0 h-full w-full" fill="none">
      {weak.map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x} ${y} L 318 125`} stroke="#b8c8da" strokeWidth="1.6" strokeDasharray="4 6" />
      ))}
      {weak.map(([x, y]) => (
        <g key={`n${x}${y}`}>
          <rect x={x - 28} y={y - 18} width="56" height="36" rx="9" fill="#fff" stroke={V.line} />
          <rect x={x - 17} y={y - 7} width="34" height="5" rx="2.5" fill={V.soft} />
          <rect x={x - 17} y={y + 3} width="22" height="5" rx="2.5" fill={V.soft} />
        </g>
      ))}
      {/* the trade publication buyers already trust */}
      <path className={fx.flow} d="M170 125 L 290 125" stroke={V.orange} strokeWidth="4" strokeLinecap="round" />
      <rect x="62" y="80" width="110" height="90" rx="14" fill={V.navy} />
      <rect x="78" y="96" width="78" height="10" rx="5" fill="rgba(255,255,255,0.85)" />
      <rect x="78" y="116" width="36" height="34" rx="5" fill={V.sky} />
      <rect x="122" y="118" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.4)" />
      <rect x="122" y="130" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.4)" />
      <rect x="122" y="142" width="24" height="5" rx="2.5" fill="rgba(255,255,255,0.4)" />
      <circle cx="166" cy="84" r="12" fill={V.orange} stroke="#fff" strokeWidth="2.5" />
      <path d="M161.5 84.5l3 3 5.5-6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* your site */}
      <circle className={fx.ping} cx="318" cy="125" r="30" fill={V.orange} fillOpacity="0.25" />
      <rect x="290" y="97" width="56" height="56" rx="16" fill={V.orange} />
      <path d="M306 128l12-10 12 10v12h-24Z" stroke={V.navy} strokeWidth="2.6" strokeLinejoin="round" />
    </svg>
  );
}

/** the five services in one explorer: pick one on the left, read it (with its diagram) on the right */
function Services() {
  const services: { icon: IconName; tone: string; title: string; body: string; visual: ReactNode; link?: { href: string; label: string } }[] = [
    {
      icon: 'search',
      tone: TILE_SKY,
      title: 'Keyword Research & SEO Strategy',
      body: 'We look at what you rank for, who shows up ahead of you, and what a customer means when they type in a search. A phrase that gets a few dozen searches can be worth your time if the people using it need exactly what you sell. Your first-year plan maps those searches to pages, flags gaps, and puts the work in order.',
      visual: <KeywordVisual />,
    },
    {
      icon: 'gear',
      tone: TILE_NAVY,
      title: 'Technical SEO & Website Audits',
      body: 'Can Google find and index the pages that bring you business? Can someone on a phone book an appointment or finish checking out? We check both. We look for broken redirects, duplicate pages, confusing navigation, and mobile issues. Our developers work alongside our SEO team, so we can fix many of the problems we find.',
      visual: <TechnicalVisual />,
    },
    {
      icon: 'doc',
      tone: TILE_ORANGE,
      title: 'On-Page SEO & Content Development',
      body: 'Say you sell building sets online. A parent shopping for an eight-year-old wants to know how tricky the build is and whether it’ll fit on the bedroom shelf. Your team probably answers those questions every week. We use what you know to improve product descriptions, organize category pages, and help shoppers find a set they’ll actually buy.',
      visual: <ContentVisual />,
    },
    {
      icon: 'pin',
      tone: TILE_ORANGE,
      title: 'Local SEO & Google Business Profile Management',
      body: 'A contractor might show up in Maps near the shop in Charlestown and disappear across the river in Louisville. We check visibility throughout your service area, then work on your Google Business Profile, listings, reviews, and location pages where there’s room to improve.',
      visual: <LocalVisual />,
      link: { href: LOCAL_SEO, label: 'Explore our local SEO services' },
    },
    {
      icon: 'link',
      tone: TILE_SKY,
      title: 'Link Building & Off-Page SEO',
      body: 'Before we pursue a link, we look at who reads the publication and why your business belongs there. A mention in a trade publication your buyers already trust has a reason to exist. A high Domain Rating alone tells us very little about who’s on the other end of that link.',
      visual: <LinksVisual />,
      link: { href: LINK_BUILDING, label: 'Explore our link building services' },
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
        <RevealOnView delay={150} className="mt-14">
          <ServicesExplorer
            items={services.map((s) => ({
              title: s.title,
              icon: <Tile icon={s.icon} tone={s.tone} size="sm" />,
              visual: s.visual,
              body: <p>{s.body}</p>,
              cta: s.link ? <ExploreLink href={s.link.href}>{s.link.label}</ExploreLink> : undefined,
            }))}
          />
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ manufacturer: the case, step by step */

/** isometric projection: box `w` (x) by `d` (z), its lowest corner on `base`, centred on `cx` */
function iso(cx: number, base: number, w: number, d: number) {
  const ox = cx - ((w - d) * 0.866) / 2;
  const oy = base - (w + d) * 0.5;
  const p = (x: number, y: number, z: number) => `${(ox + (x - z) * 0.866).toFixed(1)} ${(oy + (x + z) * 0.5 - y).toFixed(1)}`;
  const path = (...pts: [number, number, number][]) => `M${pts.map(([x, y, z]) => p(x, y, z)).join(' L')}`;
  return { p, path, shape: (...pts: [number, number, number][]) => `${path(...pts)} Z` };
}

/** a small line drawing of one of the three parts the buyer might have meant */
function MiniPart({ kind, cx, base, h = 74, stroke = '#17376a' }: { kind: 'cabinet' | 'frame' | 'rails'; cx: number; base: number; h?: number; stroke?: string }) {
  const w = 30, d = 22, t = 5;
  const { path, shape } = iso(cx, base, w, d);
  const s = { stroke, strokeWidth: 1.8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  if (kind === 'rails')
    return (
      <g {...s}>
        {[0, w - t].map((x) => (
          <g key={x}>
            <path d={shape([x, 0, d], [x + t, 0, d], [x + t, h, d], [x, h, d])} fill="#fff" />
            <path d={shape([x + t, 0, d], [x + t, 0, d - t], [x + t, h, d - t], [x + t, h, d])} fill="#e3ecf5" />
          </g>
        ))}
      </g>
    );
  if (kind === 'frame')
    return (
      <g {...s} fill="none">
        <path d={path([0, 0, 0], [0, h, 0])} strokeOpacity={0.35} />
        <path d={shape([0, h, 0], [w, h, 0], [w, h, d], [0, h, d])} />
        <path d={path([0, h, d], [0, 0, d], [w, 0, d], [w, 0, 0], [w, h, 0])} />
        <path d={path([w, h, d], [w, 0, d])} />
        <path d={path([0, h / 2, d], [w, h / 2, d], [w, h / 2, 0])} strokeWidth={1.3} />
      </g>
    );
  return (
    <g {...s}>
      <path d={shape([0, h, 0], [w, h, 0], [w, h, d], [0, h, d])} fill="#e9f1f9" />
      <path d={shape([w, 0, d], [w, 0, 0], [w, h, 0], [w, h, d])} fill="#dbe6f2" />
      <path d={shape([0, 0, d], [w, 0, d], [w, h, d], [0, h, d])} fill="#fff" />
      <path d={shape([3, 4, d], [w - 3, 4, d], [w - 3, h - 4, d], [3, h - 4, d])} fill="none" strokeWidth={1.2} />
      {[h - 14, h - 20, h - 26].map((y) => (
        <path key={y} d={path([9, y, d], [w - 9, y, d])} strokeWidth={1.2} />
      ))}
    </g>
  );
}

const ART = 'absolute inset-0 h-full w-full';

/** 01: a fabrication shop reaching for data center work */
function ShopArt() {
  return (
    <svg viewBox="0 0 260 160" className={ART} fill="none">
      <path d="M18 130 H 242" stroke={V.line} strokeWidth="2" strokeLinecap="round" />
      <rect x="98" y="30" width="13" height="34" fill="#fff" stroke={V.navy} strokeWidth="2" />
      <path d="M28 130 V 74 L 58 54 V 74 L 88 54 V 74 L 118 54 V 130 Z" fill="#fff" stroke={V.navy} strokeWidth="2" strokeLinejoin="round" />
      {[40, 64, 88].map((x) => (
        <rect key={x} x={x} y="84" width="16" height="11" rx="2" fill={V.soft} stroke={V.navy} strokeWidth="1.4" />
      ))}
      <rect x="60" y="106" width="28" height="24" rx="2" fill={V.sky} />
      <path className={fx.flow} d="M130 96 H 170" stroke={V.orange} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M166 89l7 7-7 7" stroke={V.orange} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="184" y="56" width="50" height="74" rx="7" fill={V.navy} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="192" y={66 + i * 15} width="34" height="8" rx="2.5" fill="rgba(255,255,255,0.22)" />
          <circle cx="220" cy={70 + i * 15} r="2" fill={i % 2 ? V.orange : V.sky} />
        </g>
      ))}
      <circle cx="234" cy="56" r="12" fill={V.orange} />
      <path d="M234 50v12M228 56h12" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/** 02: the search sounded good; the drawings told a different story */
function DrawingsArt() {
  const { shape, path } = iso(170, 132, 30, 22);
  return (
    <svg viewBox="0 0 260 160" className={ART} fill="none">
      <defs>
        <pattern id="mf-grid" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" stroke="rgba(255,255,255,0.16)" fill="none" />
        </pattern>
      </defs>
      <g transform="rotate(-6 160 96)">
        <rect x="84" y="46" width="152" height="104" rx="8" fill="#1d4f8f" />
        <rect x="84" y="46" width="152" height="104" rx="8" fill="url(#mf-grid)" />
        <g stroke="rgba(255,255,255,0.9)" strokeWidth="1.6" strokeLinejoin="round">
          <path d={shape([0, 0, 22], [30, 0, 22], [30, 50, 22], [0, 50, 22])} />
          <path d={shape([30, 0, 22], [30, 0, 0], [30, 50, 0], [30, 50, 22])} />
          <path d={shape([0, 50, 0], [30, 50, 0], [30, 50, 22], [0, 50, 22])} />
          <path d={path([0, 25, 22], [30, 25, 22])} strokeWidth="1.1" />
        </g>
        <path d="M100 138 H 136 M100 134 v8 M136 134 v8" stroke="#8cc2e6" strokeWidth="1.2" />
      </g>
      <rect x="14" y="22" width="196" height="42" rx="21" fill="#fff" stroke={V.line} />
      <circle cx="37" cy="41" r="7" stroke={V.orange} strokeWidth="2.6" />
      <path d="M42 46l5 5" stroke={V.orange} strokeWidth="2.6" strokeLinecap="round" />
      <text x="54" y="48" fontSize="15.5" fontWeight="800" fill={V.navy} fontFamily="var(--font-montserrat)">
        &ldquo;Server racks&rdquo;
      </text>
      <rect className={fx.blink} x="192" y="32" width="2.4" height="19" fill={V.orange} />
    </svg>
  );
}

/** 03: which one did the buyer mean? */
function PartsArt() {
  const xs: [number, 'cabinet' | 'frame' | 'rails'][] = [
    [58, 'cabinet'],
    [130, 'frame'],
    [202, 'rails'],
  ];
  return (
    <svg viewBox="0 0 260 160" className={ART} fill="none">
      <path d="M22 140 H 238" stroke={V.line} strokeWidth="2" strokeLinecap="round" />
      {xs.map(([cx, kind], i) => (
        <g key={kind}>
          <ellipse className={fx.consider} style={{ animationDelay: `${i * 2}s` }} cx={cx} cy="92" rx="38" ry="56" fill="url(#mf-glow)" />
          <MiniPart kind={kind} cx={cx} base={138} />
          <circle cx={cx + 24} cy="34" r="11" fill={V.orange} />
          <text x={cx + 24} y="39" textAnchor="middle" fontSize="14" fontWeight="800" fill={V.navy} fontFamily="var(--font-montserrat)">
            ?
          </text>
        </g>
      ))}
      <defs>
        <radialGradient id="mf-glow">
          <stop offset="0" stopColor={V.orange} stopOpacity="0.3" />
          <stop offset="1" stopColor={V.orange} stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/** 04: one page for rack and cabinet fabrication; the chassis page waits */
function PagesArt() {
  return (
    <svg viewBox="0 0 260 160" className={ART} fill="none">
      <rect x="30" y="24" width="112" height="118" rx="12" fill="#fff" />
      <path d="M30 36a12 12 0 0 1 12-12h88a12 12 0 0 1 12 12v6H30Z" fill={V.orange} />
      <MiniPart kind="cabinet" cx={66} base={116} h={48} />
      <MiniPart kind="frame" cx={106} base={116} h={48} />
      <rect x="44" y="124" width="70" height="5" rx="2.5" fill={V.soft} />
      <rect x="44" y="133" width="46" height="5" rx="2.5" fill={V.soft} />
      <circle cx="142" cy="26" r="13" fill={V.orange} stroke="#17376a" strokeWidth="3" />
      <path d="M136.5 26.5l4 4 7-8" stroke="#17376a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="164" y="40" width="78" height="102" rx="12" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeDasharray="6 6" />
      <path d="M180 96 l22 -11 l26 13 l-22 11 Z M180 96 v8 l26 13 v-8 M228 98 v8 l-22 11" stroke="rgba(255,255,255,0.45)" strokeWidth="1.6" strokeDasharray="4 4" strokeLinejoin="round" />
      <rect x="226" y="26" width="30" height="30" rx="9" fill="rgba(255,255,255,0.14)" />
      <path d="M237 34v14M245 34v14" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/** the cost of not asking: an afternoon on the clock and a quote for the wrong part */
function EstimatorArt() {
  return (
    <svg aria-hidden viewBox="0 0 300 180" className="h-[180px] w-[300px]" fill="none">
      <circle cx="78" cy="94" r="50" fill="#fff" stroke={V.navy} strokeWidth="3" />
      <path d="M78 94 L78 44 A50 50 0 0 1 121.3 119 Z" fill={V.orange} fillOpacity="0.22" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <path key={i} d={`M${78 + 42 * Math.sin(a)} ${94 - 42 * Math.cos(a)} L${78 + 47 * Math.sin(a)} ${94 - 47 * Math.cos(a)}`} stroke={V.navy} strokeWidth={i % 3 ? 1.4 : 2.6} strokeLinecap="round" />;
      })}
      <path d="M78 94 L101 104" stroke={V.navy} strokeWidth="4" strokeLinecap="round" />
      <path className={fx.spin} style={{ transformOrigin: '78px 94px' }} d="M78 94 L78 58" stroke={V.orange} strokeWidth="3" strokeLinecap="round" />
      <circle cx="78" cy="94" r="4.5" fill={V.navy} />
      <g transform="rotate(5 220 96)">
        <rect x="160" y="24" width="120" height="146" rx="10" fill="#fff" stroke={V.line} />
        <path d="M160 34a10 10 0 0 1 10-10h100a10 10 0 0 1 10 10v10H160Z" fill={V.navy} />
        {[60, 74, 88, 102].map((y, i) => (
          <g key={y}>
            <rect x="174" y={y} width={[58, 44, 52, 38][i]} height="6" rx="3" fill={V.soft} />
            <rect x="248" y={y} width="20" height="6" rx="3" fill={V.soft} />
          </g>
        ))}
        <path d="M174 122 H 268" stroke={V.line} />
        <rect x="174" y="134" width="40" height="9" rx="4" fill={V.navy} fillOpacity="0.8" />
        <rect x="236" y="134" width="32" height="9" rx="4" fill={V.navy} fillOpacity="0.8" />
      </g>
      <g transform="rotate(-14 232 104)">
        <rect x="190" y="86" width="84" height="36" rx="8" stroke={V.orange} strokeWidth="3" fill="rgba(255,246,238,0.85)" />
        <path d="M222 96l16 16M238 96l-16 16" stroke={V.orange} strokeWidth="3.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * "What That Looks Like for a Manufacturer" as a case told in four steps along a rail (the paragraph,
 * sentence by sentence, in order, each with its own small drawing; the decision in navy), then the
 * paragraph's last line as the takeaway, with the afternoon on the clock and the wrong quote stamped.
 */
function Manufacturer() {
  const steps: { text: ReactNode; art: ReactNode }[] = [
    { text: <>A metal fabricator wanted more data center work.</>, art: <ShopArt /> },
    { text: <>&ldquo;Server racks&rdquo; sounded promising until we got into the drawings.</>, art: <DrawingsArt /> },
    { text: <>Did the buyer need a finished cabinet, an open rack frame, or just the rails?</>, art: <PartsArt /> },
    {
      text: <>We grouped rack and cabinet fabrication together and held off on a server chassis page until the shop confirmed it wanted those jobs.</>,
      art: <PagesArt />,
    },
  ];
  return (
    <section className="relative isolate overflow-hidden bg-white py-28 text-brand-ink">
      <span aria-hidden className="absolute -right-48 -top-24 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.14),rgba(96,160,204,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView>
          <Heading top="What That Looks Like" accent="for a Manufacturer" />
        </RevealOnView>

        <RevealOnView delay={100} className="group relative mt-14">
          <ol className="relative grid grid-cols-[1fr_1fr_1fr_1.32fr] gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
            {steps.map((s, i) => {
              const last = i === steps.length - 1;
              return (
                <li
                  key={i}
                  className="relative flex flex-col items-start transition-[opacity,transform] duration-700 ease-out group-data-[reveal-state=armed]:translate-y-6 group-data-[reveal-state=armed]:opacity-0"
                  style={{ transitionDelay: `${300 + i * 420}ms` }}
                >
                  <span
                    aria-hidden
                    className={`relative grid h-14 w-14 place-items-center rounded-full font-display text-[1.05rem] font-extrabold ring-[6px] ring-white ${
                      last ? 'bg-brand-orange text-brand-navy' : 'bg-brand-navy text-white'
                    }`}
                  >
                    {last && <span className={`${fx.ping} absolute inset-0 rounded-full bg-brand-orange/40`} />}
                    <span className="relative">{last ? <Icon name="check" className="h-5 w-5" stroke={3} /> : String(i + 1).padStart(2, '0')}</span>
                  </span>
                  {/* the rail on to the next step: grey track, filled in as the case moves on */}
                  {!last && (
                    <span aria-hidden className="absolute left-[68px] right-[-12px] top-[27px] h-[3px] max-lg:hidden overflow-hidden rounded-full bg-[#e3ebf4]">
                      <span
                        className="absolute inset-0 origin-left rounded-full transition-transform duration-700 ease-out group-data-[reveal-state=armed]:scale-x-0"
                        style={{ transitionDelay: `${600 + i * 420}ms`, background: ['linear-gradient(90deg,#60a0cc,#7d9bb8)', 'linear-gradient(90deg,#7d9bb8,#c08e5f)', 'linear-gradient(90deg,#c08e5f,#f5862a)'][i] }}
                      />
                    </span>
                  )}
                  <span aria-hidden className="h-5" />
                  <div
                    className={`flex w-full flex-1 flex-col overflow-hidden rounded-[24px] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 ${
                      last
                        ? 'bg-[linear-gradient(160deg,#1f4a86,#10366d)] shadow-[0_40px_70px_-40px_rgba(16,54,109,0.9)]'
                        : 'bg-white shadow-[0_30px_60px_-44px_rgba(16,54,109,0.65)] ring-1 ring-inset ring-[#e3ebf4] hover:shadow-[0_36px_64px_-40px_rgba(16,54,109,0.7)]'
                    }`}
                  >
                    <div aria-hidden className={`relative h-[168px] ${last ? 'bg-white/[0.05]' : 'bg-[linear-gradient(160deg,#f2f7fc,#e6eff8)]'}`}>
                      {s.art}
                    </div>
                    <p className={`px-6 pb-7 pt-6 font-display text-[1.08rem] font-semibold leading-[1.6] ${last ? 'text-white' : 'text-brand-navy'}`}>{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </RevealOnView>

        {/* the takeaway */}
        <RevealOnView
          delay={200}
          className="group relative mt-10 grid grid-cols-[minmax(0,1fr)_300px] items-center gap-12 max-lg:gap-8 overflow-hidden rounded-[28px] bg-[#fff6ee] py-9 pl-14 pr-12 max-md:grid-cols-1 max-md:pl-8 max-md:pr-6 ring-1 ring-inset ring-[#fbe1c8]"
        >
          <span aria-hidden className="absolute bottom-0 left-0 top-0 w-[6px] bg-[linear-gradient(180deg,#ff9a45,#e0661a)]" />
          <p className="font-display text-[1.8rem] font-extrabold leading-[1.38] text-brand-navy max-md:text-[1.35rem]">
            That&rsquo;s a better time to ask than after the estimator spends an afternoon{' '}
            <span className="bg-[linear-gradient(transparent_60%,rgba(245,134,42,0.38)_60%)] bg-no-repeat transition-[background-size] delay-700 duration-[1200ms] ease-out [background-size:100%_100%] group-data-[reveal-state=armed]:[background-size:0%_100%]">
              quoting the wrong part.
            </span>
          </p>
          <EstimatorArt />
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

/** the nationwide shipper (decorative): the product card says in stock and when it arrives, and orders fan out across the country; the river barely registers */
const SHIP_PINS: [number, number][] = [
  [318, 58],
  [372, 176],
  [430, 104],
  [500, 50],
  [492, 196],
];
const shipRoute = ([x, y]: [number, number]) => `M212 124 C ${262 + (x - 212) * 0.25} ${124 + (y - 124) * 0.1}, ${x - 60} ${y}, ${x} ${y}`;

function ShippingArt() {
  return (
    <svg viewBox="0 0 520 240" className="h-full w-full" fill="none">
      <defs>
        <pattern id="ship-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="rgba(255,255,255,0.22)" />
        </pattern>
        <linearGradient id="ship-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.15" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="ship-mask">
          <rect x="190" y="0" width="330" height="240" fill="url(#ship-fade)" />
        </mask>
        <path id="ship-main" d={shipRoute(SHIP_PINS[3])} />
      </defs>
      {/* the country, as a dotted map */}
      <rect x="190" y="0" width="330" height="240" fill="url(#ship-dots)" mask="url(#ship-mask)" />
      {/* the river: there, but it doesn't change the picture */}
      <path d="M262 0 C 250 50, 284 90, 266 130 S 246 200, 270 240" stroke="rgba(140,194,230,0.35)" strokeWidth="9" strokeLinecap="round" />
      {/* orders going out */}
      {SHIP_PINS.map((p, i) => (
        <path key={i} d={shipRoute(p)} stroke={i === 3 ? '#f5862a' : 'rgba(255,255,255,0.35)'} strokeWidth={i === 3 ? 2.6 : 1.8} strokeDasharray={i === 3 ? '6 6' : '3 6'} strokeLinecap="round" className={i === 3 ? fx.flow : undefined} />
      ))}
      {SHIP_PINS.map(([x, y], i) => (
        <g key={`p${i}`}>
          {i === 3 && <circle className={fx.ping} cx={x} cy={y} r="12" fill="rgba(245,134,42,0.35)" />}
          <circle cx={x} cy={y} r={i === 3 ? 9 : 6} fill={i === 3 ? '#f5862a' : '#8cc2e6'} stroke="#17376a" strokeWidth="2" />
        </g>
      ))}
      {/* the truck on its way */}
      <g className={fx.particles}>
        <g>
          <rect x="-15" y="-10" width="30" height="20" rx="6" fill="#f5862a" />
          <path d="M-8 -3 h8 v7 h-8Z M0 0 h4 l3 3 v1 h-7Z" fill="#17376a" />
          <animateMotion dur="5s" repeatCount="indefinite" rotate="0">
            <mpath href="#ship-main" />
          </animateMotion>
        </g>
      </g>

      {/* the product page */}
      <rect x="10" y="34" width="202" height="172" rx="16" fill="#fff" />
      <rect x="24" y="48" width="64" height="64" rx="12" fill="#eef4fa" />
      <path d="M56 64 l18 9 v20 l-18 9 l-18 -9 v-20 Z" fill="#f5862a" />
      <path d="M38 73 l18 9 l18 -9 M56 82 v20" stroke="#17376a" strokeOpacity="0.35" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="100" y="56" width="96" height="9" rx="4.5" fill="#17376a" />
      <rect x="100" y="74" width="70" height="7" rx="3.5" fill="#dbe6f1" />
      <rect x="100" y="94" width="44" height="12" rx="6" fill="#17376a" fillOpacity="0.12" />
      {/* in stock */}
      <circle cx="36" cy="140" r="11" fill="#60a0cc" />
      <path d="M31 140.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="56" y="136" width="96" height="8" rx="4" fill="#dbe6f1" />
      {/* when it arrives */}
      <circle cx="36" cy="176" r="11" fill="#f5862a" />
      <rect x="30" y="171" width="12" height="11" rx="2" stroke="#17376a" strokeWidth="1.8" />
      <path d="M30 175 h12 M33.5 169 v3.5 M38.5 169 v3.5" stroke="#17376a" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="56" y="172" width="78" height="8" rx="4" fill="#dbe6f1" />
    </svg>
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
        <div className="mt-14 grid grid-cols-2 max-md:grid-cols-1 gap-6">
          <RevealOnView
            as="article"
            delay={100}
            className="rounded-[28px] bg-white/85 p-10 max-md:p-6 shadow-[0_30px_70px_-40px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-white backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1"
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
            className={`group relative overflow-hidden rounded-[28px] ${NAVY_PANEL} p-10 max-md:p-6 text-white shadow-[0_30px_60px_-36px_rgba(16,54,109,0.9)] transition-transform duration-300 hover:-translate-y-1`}
          >
            <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.3),rgba(245,134,42,0)_65%)]" />
            <div className="relative flex h-full flex-col">
              <Tile icon="truck" tone={TILE_SKY} />
              <p className={`${BODY_LIGHT} mt-6`}>
                If you sell online and ship nationwide, the picture changes. Someone searching for a particular product may care a whole lot more about whether
                it&rsquo;s in stock and when it&rsquo;ll arrive than which side of the river you&rsquo;re on.
              </p>
              <div aria-hidden className="relative mt-8 min-h-[230px] flex-1">
                <ShippingArt />
              </div>
              <ul className="mt-6 grid grid-cols-2 max-md:grid-cols-1 gap-3">
                {['Whether it’s in stock', 'When it’ll arrive'].map((t, i) => (
                  <RevealOnView
                    as="li"
                    key={t}
                    delay={500 + i * 160}
                    className="flex items-center gap-3 rounded-[18px] bg-white/[0.08] px-5 py-4 ring-1 ring-inset ring-white/15 transition-colors duration-300 hover:bg-white/[0.14]"
                  >
                    {/* matched to the two rows on the product card: sky tick, orange calendar */}
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-brand-navy ${i === 0 ? 'bg-brand-sky text-white' : 'bg-brand-orange'}`}>
                      <Icon name={i === 0 ? 'check' : 'calendar'} className="h-4 w-4" stroke={i === 0 ? 3 : 2.4} />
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

/** a person in a circle (decorative); `hat` gives them a hard hat */
function Person({ cx, cy, r, fill, ink, ring, hat = false }: { cx: number; cy: number; r: number; fill: string; ink: string; ring?: string; hat?: boolean }) {
  const s = r / 20;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={ring} strokeWidth={ring ? 2 : 0} />
      <circle cx={cx} cy={cy - 4 * s} r={5.2 * s} fill={ink} />
      <path d={`M${cx - 9.5 * s} ${cy + 12 * s} a ${9.5 * s} ${8.5 * s} 0 0 1 ${19 * s} 0 Z`} fill={ink} />
      {hat && <path d={`M${cx - 8 * s} ${cy - 6.5 * s} a ${8 * s} ${7.5 * s} 0 0 1 ${16 * s} 0 h ${2.5 * s} v ${2 * s} h ${-21 * s} v ${-2 * s} Z`} fill="#f5862a" />}
    </g>
  );
}

const FN_DRAW =
  'transition-[stroke-dashoffset] duration-[900ms] ease-out [stroke-dashoffset:0] group-data-[reveal-state=armed]:[stroke-dashoffset:1]';

/** the founder's reputation: people who knew the name, connected; the plant manager outside, searching */
function ReputationArt() {
  const ring = [0, 1, 2, 3, 4, 5].map((k) => {
    const a = (k / 6) * Math.PI * 2 - Math.PI / 2;
    return [210 + Math.cos(a) * 88, 150 + Math.sin(a) * 88] as const;
  });
  return (
    <svg viewBox="0 -8 560 316" className="h-full w-full" fill="none">
      <circle cx="210" cy="150" r="124" fill="rgba(96,160,204,0.09)" stroke="rgba(96,160,204,0.45)" strokeWidth="1.6" strokeDasharray="5 6" />
      {ring.map(([x, y], k) => {
        const [nx, ny] = ring[(k + 1) % 6];
        return <path key={`r${k}`} d={`M${x} ${y} L${nx} ${ny}`} stroke="#c9d8e8" strokeWidth="1.6" />;
      })}
      {ring.map(([x, y], k) => (
        <path key={`s${k}`} pathLength={1} strokeDasharray="1" className={FN_DRAW} style={{ transitionDelay: `${300 + k * 120}ms` }} d={`M210 150 L${x} ${y}`} stroke="#60a0cc" strokeWidth="2.2" />
      ))}
      {/* word getting around */}
      {[0, 3].map((k) => {
        const [x, y] = ring[k];
        const mx = (210 + x) / 2 + 12, my = (150 + y) / 2 - 4;
        return (
          <g key={`b${k}`} className={fx.float} style={{ animationDelay: `${k * 0.6}s` }}>
            <path d={`M${mx - 13} ${my - 9} h26 a5 5 0 0 1 5 5 v8 a5 5 0 0 1 -5 5 h-16 l-6 5 v-5 h-4 a5 5 0 0 1 -5 -5 v-8 a5 5 0 0 1 5 -5 Z`} fill="#f5862a" />
            {[-7, 0, 7].map((d) => (
              <circle key={d} cx={mx + d} cy={my} r="1.8" fill="#17376a" />
            ))}
          </g>
        );
      })}
      {ring.map(([x, y], k) => (
        <Person key={`p${k}`} cx={x} cy={y} r={17} fill="#fff" ink="#17376a" ring="#c9d8e8" />
      ))}
      {/* the founder */}
      <circle cx="210" cy="150" r="38" stroke="#f5862a" strokeWidth="3" />
      <Person cx={210} cy={150} r={31} fill="#17376a" ink="#fff" />
      <text x="210" y="296" textAnchor="middle" fontSize="15" fontWeight="800" fill="#60a0cc" fontFamily="var(--font-montserrat)">
        If you knew the name
      </text>

      {/* the plant manager, outside it */}
      <path d="M440 150 H 338" stroke="#9fb3c9" strokeWidth="2" strokeDasharray="4 6" />
      <circle cx="384" cy="150" r="12" fill="#fff" stroke="#c9d8e8" />
      <path d="M379 145l10 10M389 145l-10 10" stroke="#8aa0b8" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="418" y="70" width="124" height="34" rx="17" fill="#fff" stroke="#dbe6f1" />
      <circle cx="437" cy="87" r="6" stroke="#f5862a" strokeWidth="2.4" />
      <path d="M441.5 91.5l4 4" stroke="#f5862a" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="452" y="83" width="58" height="8" rx="4" fill="#dbe6f1" />
      <circle className={fx.ping} cx="528" cy="87" r="10" fill="rgba(245,134,42,0.3)" />
      <circle cx="528" cy="87" r="10" fill="#f5862a" />
      <text x="528" y="92" textAnchor="middle" fontSize="13" fontWeight="800" fill="#17376a" fontFamily="var(--font-montserrat)">
        ?
      </text>
      <Person cx={470} cy={152} r={27} fill="url(#fn-sky)" ink="#fff" hat />
      <text x="470" y="206" textAnchor="middle" fontSize="15" fontWeight="800" fill="#17376a" fontFamily="var(--font-montserrat)">
        plant manager
      </text>
      <defs>
        <linearGradient id="fn-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7db6dc" />
          <stop offset="1" stopColor="#1f559b" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** the pages we built: the plant manager's search landing on an installation-job page (with a conveyor on it) */
function JobPagesArt() {
  return (
    <svg viewBox="0 0 560 300" className="h-full w-full" fill="none">
      <defs>
        <clipPath id="fn-hero">
          <rect x="244" y="134" width="268" height="92" rx="10" />
        </clipPath>
      </defs>
      {/* the search */}
      <Person cx={42} cy={52} r={22} fill="url(#fn-sky2)" ink="#fff" hat />
      <rect x="76" y="30" width="256" height="44" rx="22" fill="#fff" stroke="#dbe6f1" />
      <circle cx="98" cy="51" r="7" stroke="#f5862a" strokeWidth="2.6" />
      <path d="M103 56l5 5" stroke="#f5862a" strokeWidth="2.6" strokeLinecap="round" />
      <text x="115" y="57" fontSize="15" fontWeight="800" fill="#17376a" fontFamily="var(--font-montserrat)">
        install a conveyor system
      </text>
      <path className={fx.flow} d="M170 80 C 170 150, 190 172, 222 172" stroke="#f5862a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M215 165l8 7-8 7" stroke="#f5862a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* more installation-job pages behind */}
      <rect x="252" y="82" width="300" height="190" rx="14" fill="#fff" stroke="#e3ebf4" />
      <rect x="240" y="91" width="300" height="190" rx="14" fill="#fff" stroke="#dbe6f1" />
      {/* the conveyor installation page */}
      <rect x="228" y="100" width="300" height="190" rx="14" fill="#fff" stroke="#c9d8e8" />
      <path d="M228 114a14 14 0 0 1 14-14h272a14 14 0 0 1 14 14v8H228Z" fill="#17376a" />
      {[244, 256, 268].map((x) => (
        <circle key={x} cx={x} cy="111" r="3" fill="rgba(255,255,255,0.45)" />
      ))}
      <rect x="244" y="134" width="268" height="92" rx="10" fill="#eef4fa" />
      <g clipPath="url(#fn-hero)">
        {[0, 1].map((k) => (
          <g key={k} className={fx.belt} style={{ animationDelay: `${k * -3}s` }}>
            <rect x="250" y="172" width="28" height="24" rx="3" fill="#f5862a" />
            <path d="M250 180 h28" stroke="rgba(23,55,106,0.25)" />
            <rect x="300" y="178" width="22" height="18" rx="3" fill="#c9a27a" />
            <rect x="344" y="168" width="30" height="28" rx="3" fill="#60a0cc" />
          </g>
        ))}
      </g>
      <rect x="262" y="196" width="232" height="13" rx="6.5" fill="#17376a" />
      {[272, 300, 328, 356, 384, 412, 440, 468, 484].map((x) => (
        <circle key={x} cx={x} cy="202.5" r="3.6" fill="#8cc2e6" />
      ))}
      <path d="M280 209 v15 M476 209 v15 M378 209 v15" stroke="#17376a" strokeWidth="3" strokeLinecap="round" />
      <rect x="244" y="240" width="150" height="8" rx="4" fill="#dbe6f1" />
      <rect x="244" y="256" width="104" height="7" rx="3.5" fill="#e9eff6" />
      <rect x="420" y="246" width="92" height="28" rx="14" fill="#f5862a" />
      <defs>
        <linearGradient id="fn-sky2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7db6dc" />
          <stop offset="1" stopColor="#1f559b" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * case study in four beats: the name (a word-of-mouth network with the plant manager left outside),
 * the pages (his search landing on an installation-job page), the first year (keywords, drawn to
 * scale), and the leads (a funnel drawn to scale). Every word is the client's; the two paragraphs
 * are kept in order, the second split by sentence across the beats it describes.
 */
function FoundersName() {
  const funnel = [
    { n: 51, label: 'leads', fill: 'bg-[linear-gradient(90deg,#8cc2e6,#60a0cc)]' },
    { n: 29, label: 'qualified', fill: 'bg-[linear-gradient(90deg,#d6e6f3,#a9c6e0)]' },
    { n: 12, label: 'confirmed projects', fill: 'bg-[linear-gradient(90deg,#ff9a45,#e0661a)]' },
  ];
  const cardArt = 'relative h-[300px] bg-[linear-gradient(160deg,#f6f9fc,#eaf1f8)] px-6 pt-5';
  const cardFoot = 'flex flex-1 items-center gap-4 border-t border-[#e8eef5] px-8 py-7';
  const cardDot = 'grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-orange text-brand-navy';
  const cardText = 'font-sans text-[1.08rem] leading-[1.7] text-brand-ink/80';
  return (
    <section className="relative isolate overflow-hidden bg-white py-28 text-brand-ink">
      <span aria-hidden className="absolute -left-48 top-1/3 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.14),rgba(96,160,204,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView>
          <Heading top="The Buyers Who Hadn’t Heard" accent="the Founder’s Name" />
        </RevealOnView>

        {/* the name, then the pages */}
        <div className="mt-12 grid grid-cols-2 max-md:grid-cols-1 gap-6">
          <RevealOnView className={`${CARD} group flex flex-col overflow-hidden`}>
            <div aria-hidden className={cardArt}>
              <ReputationArt />
            </div>
            <div className={cardFoot}>
              <span aria-hidden className={cardDot}>
                <Icon name="chat" className="h-5 w-5" stroke={2.3} />
              </span>
              <p className={cardText}>
                For years, an industrial installation company grew on its founder&rsquo;s reputation. If you knew the name, you could find the crew. If you were a
                plant manager looking for someone to install a conveyor system, that was a different story.
              </p>
            </div>
          </RevealOnView>
          <RevealOnView delay={150} className={`${CARD} group flex flex-col overflow-hidden`}>
            <div aria-hidden className={cardArt}>
              <JobPagesArt />
            </div>
            <div className={cardFoot}>
              <span aria-hidden className={cardDot}>
                <Icon name="doc" className="h-5 w-5" stroke={2.3} />
              </span>
              <p className={cardText}>We built pages around the installation jobs the crew wanted to quote.</p>
            </div>
          </RevealOnView>
        </div>

        {/* the first year, and the leads */}
        <RevealOnView
          delay={100}
          className={`${NAVY_PANEL} group relative mt-6 grid grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] max-lg:grid-cols-1 gap-12 max-lg:gap-8 overflow-hidden rounded-[32px] px-12 max-md:px-6 py-12 text-white shadow-[0_50px_90px_-50px_rgba(16,54,109,0.9)]`}
        >
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />
          <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.3),rgba(245,134,42,0)_65%)]" />

          {/* keywords, to scale */}
          <div className="relative">
            <p className="font-sans text-[1.1rem] leading-[1.7] text-paper/85">
              In the first year, the company went from ranking only for its brand name to ranking for over 100 additional keywords. For 60 of those, it was
              competing for the top three spots on Google.
            </p>
            <div aria-hidden className="mt-8 grid gap-5">
              <div>
                <p className="font-display text-[0.95rem] font-bold text-paper/60">only for its brand name</p>
                <span className="mt-2 block h-9 rounded-[10px] bg-white/[0.06] ring-1 ring-inset ring-white/10">
                  <span className="block h-full w-[14px] rounded-[10px] bg-white/70" />
                </span>
              </div>
              <div>
                <p className="flex items-baseline gap-3">
                  <span className="font-display text-[2.6rem] font-extrabold leading-none">
                    <CountUp value={100} suffix="+" />
                  </span>
                  <span className="font-display text-[0.95rem] font-bold text-paper/75">additional keywords</span>
                </p>
                <span className="mt-3 flex h-9 overflow-hidden rounded-[10px]">
                  <span
                    className="h-full origin-left bg-[linear-gradient(90deg,#ff9a45,#f5862a)] transition-transform delay-300 duration-1000 ease-out group-data-[reveal-state=armed]:scale-x-0"
                    style={{ width: '60%' }}
                  />
                  <span
                    className="h-full origin-left border-l-2 border-[#12305d] bg-[linear-gradient(90deg,#60a0cc,#8cc2e6)] transition-transform delay-[900ms] duration-700 ease-out group-data-[reveal-state=armed]:scale-x-0"
                    style={{ width: '40%' }}
                  />
                </span>
                <p className="mt-3 flex items-center gap-2.5 font-sans text-[0.98rem] font-semibold text-paper/80">
                  <span className="font-display text-[1.5rem] font-extrabold text-brand-orange">
                    <CountUp value={60} />
                  </span>
                  competing for the top three spots on Google
                </p>
              </div>
            </div>
          </div>

          {/* leads, to scale */}
          <div className="relative flex flex-col justify-center rounded-[24px] bg-white/[0.06] p-8 ring-1 ring-inset ring-white/12">
            <ul aria-hidden className="grid gap-4">
              {funnel.map((f, i) => (
                <li key={f.label} className="grid grid-cols-[132px_minmax(0,1fr)] items-center gap-4">
                  <p className="flex items-baseline gap-2">
                    <span className={`font-display text-[2.1rem] font-extrabold leading-none ${i === 2 ? 'text-brand-orange' : 'text-white'}`}>
                      <CountUp value={f.n} duration={1000 + i * 250} />
                    </span>
                    <span className="font-sans text-[0.9rem] font-semibold leading-tight text-paper/70">{f.label}</span>
                  </p>
                  <span className="relative h-9 overflow-hidden rounded-[10px] bg-white/[0.07]">
                    <span
                      className={`absolute inset-y-0 left-0 origin-left rounded-[10px] transition-transform duration-1000 ease-out group-data-[reveal-state=armed]:scale-x-0 ${f.fill}`}
                      style={{ width: `${(f.n / 51) * 100}%`, transitionDelay: `${600 + i * 300}ms` }}
                    />
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-7 border-t border-white/12 pt-6 font-display text-[1.12rem] font-bold leading-snug text-white">
              Organic search brought in 51 leads. The team qualified 29 of them and turned 12 into confirmed projects.
            </p>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}

/** a small orange number badge, to tie a phrase of the copy to its part of a picture (CSS-generated digit) */
function Badge({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span
      aria-hidden
      data-n={n}
      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-orange font-display text-[0.8rem] font-extrabold text-brand-navy shadow-[0_8px_16px_-8px_rgba(245,134,42,0.9)] after:content-[attr(data-n)] ${className}`}
    />
  );
}

/**
 * AI search: the paragraphs on the left, the three things we do numbered in the second; on the right,
 * what the assistant does with the question: (1) reads your page, where "comprehensive care" gives
 * way to the details, (2) a search tool can get at it, (3) answers with your practice and the
 * sources behind it. Words in the picture are the client's own.
 */
function AiSearch() {
  return (
    <section className="relative isolate overflow-hidden bg-paper py-28 text-brand-ink">
      <span aria-hidden className="absolute -right-48 top-10 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.1),rgba(245,134,42,0)_65%)]" />
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10`}>
        <div>
          <RevealOnView>
            <Heading top="What About" accent="AI Search, AEO & GEO?" />
          </RevealOnView>
          <RevealOnView delay={120}>
            <p className={`${BODY} mt-7`}>
              Apparently, digital marketing needed a few more acronyms. AEO and GEO are terms you&rsquo;ll hear when people talk about showing up in AI-generated
              answers. The business question is simpler. When someone asks Google or ChatGPT for a recommendation, what can it learn about your business?
            </p>
          </RevealOnView>
          <RevealOnView delay={220}>
            <p className={`${BODY} mt-5`}>
              Say someone asks which Louisville dentists offer Saturday appointments for kids. If your practice does both but your site only says &ldquo;comprehensive
              care,&rdquo; the best answer is sitting at your front desk. <Pledge n={1}>We get those details onto the right pages</Pledge>,{' '}
              <Pledge n={2}>check that search tools can access them</Pledge>, and <Pledge n={3}>look for credible sources that back them up</Pledge>.
            </p>
          </RevealOnView>
        </div>

        {/* the assistant at work */}
        <RevealOnView
          from="right"
          delay={150}
          className="group relative overflow-hidden rounded-[28px] bg-white shadow-[0_50px_90px_-50px_rgba(16,54,109,0.75)] ring-1 ring-inset ring-[#dbe7f2]"
        >
          <div aria-hidden className="relative flex items-center gap-3 overflow-hidden bg-[linear-gradient(120deg,#10366d_0%,#17376a_60%,#1f559b_100%)] px-7 py-5 text-white">
            <span className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.35),rgba(245,134,42,0)_65%)]" />
            <Icon name="chat" className="h-5 w-5 text-brand-orange" stroke={2.4} />
            <span className="font-display text-[1.15rem] font-extrabold">Google or ChatGPT</span>
          </div>

          <div aria-hidden className="grid gap-5 bg-[linear-gradient(180deg,#ffffff,#f7f9fc)] p-7 max-md:grid-cols-[minmax(0,1fr)] max-md:p-4">
            {/* the question */}
            <p className="ml-auto max-w-[86%] rounded-[20px] rounded-br-[6px] bg-brand-navy px-5 py-3.5 font-sans text-[1rem] leading-snug text-white shadow-[0_16px_30px_-18px_rgba(16,54,109,0.8)]">
              Which Louisville dentists offer Saturday appointments for kids?
            </p>

            {/* 1 + 2: your page, read by a search tool */}
            <div className="relative overflow-hidden rounded-[20px] bg-white p-5 ring-1 ring-inset ring-[#e3ebf4]">
              <span className={`${fx.scan} pointer-events-none absolute inset-x-0 top-0 h-10 bg-[linear-gradient(180deg,rgba(96,160,204,0),rgba(96,160,204,0.18))] [border-bottom:2px_solid_rgba(96,160,204,0.7)]`} />
              <div className="flex items-center gap-3">
                <span className="h-5 w-5 rounded-[6px] bg-brand-orange" />
                <span className="h-2.5 w-36 rounded-full bg-[#dbe6f1]" />
                <span className="ml-auto flex items-center gap-2 rounded-full bg-brand-sky/12 py-1 pl-1.5 pr-2 text-brand-sky">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-sky text-white">
                    <Icon name="search" className="h-3.5 w-3.5" stroke={2.8} />
                  </span>
                  <Icon name="check" className="h-4 w-4" stroke={3} />
                </span>
                <Badge n={2} />
              </div>
              <div className="mt-4 flex items-start gap-4">
                <div className="flex-1">
                  <p className="font-display text-[1rem] font-bold text-brand-ink/45 line-through decoration-brand-orange decoration-2">&ldquo;comprehensive care&rdquo;</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['Saturday appointments', 'for kids'].map((t, i) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-2 rounded-[10px] bg-brand-orange/[0.14] px-3 py-1.5 font-display text-[0.95rem] font-extrabold text-brand-navy ring-1 ring-inset ring-brand-orange/40 transition-[opacity,transform] duration-500 ease-out group-data-[reveal-state=armed]:translate-y-2 group-data-[reveal-state=armed]:opacity-0"
                        style={{ transitionDelay: `${700 + i * 200}ms` }}
                      >
                        <Icon name="check" className="h-3.5 w-3.5 text-brand-orange" stroke={3.2} />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <Badge n={1} />
              </div>
            </div>

            {/* 3: the answer, with your practice and the sources behind it */}
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[linear-gradient(150deg,#ff9a45,#e0661a)] text-white shadow-[0_10px_20px_-10px_rgba(245,134,42,0.9)]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M12 2.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5Z" />
                  <path d="M19 15.5c.3 2 1.3 3 3.3 3.3-2 .3-3 1.3-3.3 3.2-.3-1.9-1.3-2.9-3.2-3.2 1.9-.3 2.9-1.3 3.2-3.3Z" opacity="0.7" />
                </svg>
              </span>
              <div
                className="flex-1 rounded-[20px] rounded-tl-[6px] bg-white p-5 shadow-[0_24px_44px_-30px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4] transition-[opacity,transform] delay-[1200ms] duration-500 ease-out group-data-[reveal-state=armed]:translate-y-3 group-data-[reveal-state=armed]:opacity-0"
              >
                <span className="block h-2.5 w-[88%] rounded-full bg-[#e3ebf4]" />
                <span className="mt-2 block h-2.5 w-[64%] rounded-full bg-[#e3ebf4]" />
                <div className="mt-4 flex items-center gap-3 rounded-[14px] bg-[linear-gradient(90deg,rgba(245,134,42,0.12),rgba(245,134,42,0.03))] p-3 ring-1 ring-inset ring-brand-orange/35">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-brand-navy text-brand-orange">
                    <Icon name="pin" className="h-5 w-5" stroke={2.4} />
                  </span>
                  <span className="flex flex-1 flex-col gap-1.5">
                    <span className="h-2.5 w-[60%] rounded-full bg-brand-navy" />
                    <span className="flex gap-1.5">
                      <span className="h-2 w-16 rounded-full bg-brand-orange/60" />
                      <span className="h-2 w-10 rounded-full bg-brand-orange/60" />
                    </span>
                  </span>
                  <Icon name="check" className="h-5 w-5 text-brand-orange" stroke={3} />
                </div>
                <div className="mt-4 flex items-center gap-2 max-md:flex-wrap">
                  {[0, 1, 2].map((k) => (
                    <span key={k} className="flex items-center gap-1.5 rounded-full bg-[#f1f5f9] py-1 pl-1 pr-3 ring-1 ring-inset ring-[#e3ebf4]">
                      <span className={`grid h-5 w-5 place-items-center rounded-full text-white ${['bg-brand-sky', 'bg-brand-navy', 'bg-[#8aa0b8]'][k]}`}>
                        <Icon name="link" className="h-3 w-3" stroke={2.6} />
                      </span>
                      <span className="h-1.5 w-8 rounded-full bg-[#cfdbe8]" />
                    </span>
                  ))}
                  <Badge n={3} className="ml-auto" />
                </div>
              </div>
            </div>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}

/** the data flow: three tools in, one picture in the middle, three outcomes out (viewBox 560 x 300; rows at 38/150/262) */
const FLOW_ROWS = [38, 150, 262];
const FLOW_IN = FLOW_ROWS.map((y) => `M0 ${y} C 150 ${y}, 160 150, 280 150`);
const FLOW_OUT = FLOW_ROWS.map((y) => `M280 150 C 400 150, 410 ${y}, 560 ${y}`);

function FlowLines() {
  return (
    <svg aria-hidden viewBox="0 0 560 300" className="h-[300px] w-full" fill="none">
      <defs>
        {[...FLOW_IN, ...FLOW_OUT].map((d, i) => (
          <path key={i} id={`rep-flow-${i}`} d={d} />
        ))}
        <radialGradient id="rep-hub">
          <stop offset="0" stopColor="#f5862a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#f5862a" stopOpacity="0" />
        </radialGradient>
      </defs>
      {FLOW_IN.map((d) => (
        <path key={d} d={d} stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
      ))}
      {FLOW_OUT.map((d) => (
        <path key={d} d={d} stroke="rgba(245,134,42,0.45)" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
      ))}
      {/* data moving through: in from the tools, out to what it brought in */}
      <g className={fx.particles}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle r="4.5" fill="#8cc2e6">
              <animateMotion dur="3.2s" begin={`${i * 0.7}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                <mpath href={`#rep-flow-${i}`} />
              </animateMotion>
            </circle>
            <circle r="4.5" fill="#f5862a">
              <animateMotion dur="3.2s" begin={`${1.6 + i * 0.7}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                <mpath href={`#rep-flow-${i + 3}`} />
              </animateMotion>
            </circle>
          </g>
        ))}
      </g>
      {/* the hub: the picture we put together */}
      <circle cx="280" cy="150" r="92" fill="url(#rep-hub)" />
      <circle className={fx.ping} cx="280" cy="150" r="52" fill="rgba(245,134,42,0.25)" />
      <circle cx="280" cy="150" r="50" fill="#fff" />
      <circle cx="280" cy="150" r="50" stroke="rgba(245,134,42,0.9)" strokeWidth="3" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={256 + i * 13} y={164 - [14, 24, 20, 34][i]} width="9" height={[14, 24, 20, 34][i]} rx="2.5" fill={i === 3 ? '#f5862a' : '#17376a'} />
      ))}
      <path d="M254 136 l14 -10 12 6 20 -16" stroke="#60a0cc" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** the one-page report: (1) what changed, (2) what we learned, (3) what we're doing about it. Decorative. */
function ReportMock() {
  const draw = 'transition-[stroke-dashoffset] duration-[1500ms] ease-out [stroke-dashoffset:0] group-data-[reveal-state=armed]:[stroke-dashoffset:1]';
  const badge = (n: number) => (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-orange font-display text-[0.9rem] font-extrabold text-brand-navy shadow-[0_8px_16px_-8px_rgba(245,134,42,0.9)]">
      {n}
    </span>
  );
  return (
    <div
      aria-hidden
      className="relative -rotate-[1.5deg] rounded-[26px] bg-white shadow-[0_60px_100px_-55px_rgba(16,54,109,0.85)] ring-1 ring-inset ring-[#e3ebf4] transition-transform duration-500 hover:rotate-0"
    >
      <div className="flex items-center gap-3 rounded-t-[26px] bg-[linear-gradient(120deg,#1f4f8f,#17376a_60%,#10366d)] px-7 py-4">
        <span className="h-4 w-4 rounded-[5px] bg-brand-orange" />
        <span className="h-2.5 w-32 rounded-full bg-white/85" />
        <span className="ml-auto h-2.5 w-20 rounded-full bg-white/30" />
      </div>
      <div className="divide-y divide-[#edf2f7] px-7">
        {/* 1: what changed: visits climbing, bookings flat */}
        <div className="flex gap-5 py-6">
          {badge(1)}
          <div className="flex-1">
            <div className="flex gap-5 font-display text-[0.8rem] font-extrabold">
              <span className="flex items-center gap-2 text-brand-sky">
                <span className="h-[3px] w-5 rounded-full bg-brand-sky" />
                Visits
              </span>
              <span className="flex items-center gap-2 text-brand-orange">
                <span className="h-[3px] w-5 rounded-full bg-brand-orange" />
                Bookings
              </span>
            </div>
            <svg viewBox="0 0 400 110" preserveAspectRatio="none" className="mt-3 h-[110px] w-full" fill="none">
              {[10, 40, 70, 100].map((y) => (
                <path key={y} d={`M0 ${y} H400`} stroke="#edf2f7" strokeWidth="1.5" />
              ))}
              <path d="M0 104 C 60 100, 90 88, 140 80 S 230 52, 280 40 S 360 16, 400 10 V 110 H 0 Z" fill="rgba(96,160,204,0.1)" />
              <path pathLength={1} strokeDasharray="1" className={draw} d="M0 104 C 60 100, 90 88, 140 80 S 230 52, 280 40 S 360 16, 400 10" stroke="#60a0cc" strokeWidth="3" strokeLinecap="round" />
              <path
                pathLength={1}
                strokeDasharray="1"
                className={draw}
                style={{ transitionDelay: '350ms' }}
                d="M0 98 C 80 100, 160 96, 240 98 S 360 97, 400 96"
                stroke="#f5862a"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
        {/* 2: what we learned: which searches brought people in, and what they found when they landed */}
        <div className="flex gap-5 py-6">
          {badge(2)}
          <svg viewBox="0 0 400 96" className="h-[96px] flex-1" fill="none">
            {[8, 58].map((y, i) => (
              <g key={y}>
                <rect x="0" y={y} width="158" height="30" rx="15" fill="#f4f8fc" stroke="#dbe6f1" />
                <circle cx="17" cy={y + 15} r="5.5" stroke="#17376a" strokeWidth="2" />
                <path d={`M21 ${y + 19} l4 4`} stroke="#17376a" strokeWidth="2" strokeLinecap="round" />
                <rect x="32" y={y + 11} width={[96, 78][i]} height="8" rx="4" fill="#dbe6f1" />
                <path className={fx.flow} d={`M164 ${y + 15} C 210 ${y + 15}, 210 48, 254 48`} stroke="#f5862a" strokeWidth="2.2" strokeLinecap="round" />
              </g>
            ))}
            <rect x="258" y="4" width="142" height="88" rx="10" fill="#fff" stroke="#dbe6f1" />
            <path d="M258 14a10 10 0 0 1 10-10h122a10 10 0 0 1 10 10v6H258Z" fill="#17376a" />
            <rect x="272" y="32" width="80" height="8" rx="4" fill="#dbe6f1" />
            <rect x="272" y="48" width="104" height="6" rx="3" fill="#edf2f7" />
            <rect x="272" y="60" width="66" height="6" rx="3" fill="#edf2f7" />
            <rect x="272" y="74" width="44" height="10" rx="5" fill="#cfdbe8" />
            <circle cx="396" cy="8" r="11" fill="#f5862a" />
            <path d="M396 3v6M396 12.5v.5" stroke="#17376a" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </div>
        {/* 3: what we're doing about it */}
        <div className="flex gap-5 py-6">
          {badge(3)}
          <ul className="flex flex-1 flex-col gap-3 pt-1">
            {[0.82, 0.64, 0.74].map((w, i) => (
              <li key={i} className="flex items-center gap-3">
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-[7px] ${i < 2 ? 'bg-brand-orange text-brand-navy' : 'ring-2 ring-inset ring-brand-orange/60'}`}
                >
                  {i < 2 && <Icon name="check" className="h-3.5 w-3.5" stroke={3.2} />}
                </span>
                <span className="h-2.5 rounded-full bg-[#e3ebf4]" style={{ width: `${w * 100}%` }} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** a phrase of the promise, underlined and numbered to match the report beside it */
function Pledge({ n, children }: { n: number; children: ReactNode }) {
  return (
    <span className="whitespace-nowrap bg-[linear-gradient(transparent_64%,rgba(96,160,204,0.28)_64%)] max-md:whitespace-normal">
      {children}
      {/* the number is CSS-generated, so it stays out of the text the page reads as */}
      <span
        aria-hidden
        data-n={n}
        className="ml-1.5 inline-grid h-6 w-6 -translate-y-[0.55em] place-items-center rounded-full bg-brand-orange align-middle font-display text-[0.75rem] font-extrabold text-brand-navy after:content-[attr(data-n)]"
      />
    </span>
  );
}

/**
 * reporting: the paragraph, then the tools flowing through one picture to calls, forms and sales
 * (navy panel, data moving along the lines), then the report itself beside the promise it keeps,
 * its three parts numbered to the three phrases.
 */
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
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] max-lg:grid-cols-1 items-start gap-16 max-lg:gap-10">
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

        {/* the flow: what we measure with, through to what it brought in */}
        <RevealOnView
          delay={100}
          className={`${NAVY_PANEL} relative mt-14 grid grid-cols-[250px_minmax(0,1fr)_250px] items-center gap-6 overflow-hidden rounded-[32px] px-12 max-md:px-6 py-12 max-lg:grid-cols-[200px_minmax(0,1fr)_200px] max-lg:px-6 max-md:grid-cols-1 max-md:py-8 shadow-[0_50px_90px_-50px_rgba(16,54,109,0.9)]`}
        >
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />
          <span aria-hidden className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(245,134,42,0.22),rgba(245,134,42,0)_70%)]" />
          <ul className="relative flex h-[300px] flex-col justify-between max-md:h-auto max-md:gap-3">
            {tools.map((t) => (
              <li key={t.label} className="group flex h-[76px] items-center gap-4 rounded-[20px] bg-white/[0.07] px-4 ring-1 ring-inset ring-white/12 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.12]">
                <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Tile icon={t.icon} tone={t.tone} size="sm" />
                </span>
                <span className="font-display text-[1.08rem] font-extrabold leading-snug text-white">{t.label}</span>
              </li>
            ))}
          </ul>
          <div className="relative max-md:hidden">
            <span aria-hidden className="absolute left-0 top-0 font-display text-[0.78rem] font-extrabold uppercase tracking-[0.16em] text-brand-sky">
              how people find you
            </span>
            <span aria-hidden className="absolute right-0 top-0 font-display text-[0.78rem] font-extrabold uppercase tracking-[0.16em] text-brand-orange">
              what they do next
            </span>
            <FlowLines />
          </div>
          <ul className="relative flex h-[300px] flex-col justify-between max-md:h-auto max-md:gap-3">
            {outcomes.map((o) => (
              <li
                key={o.label}
                className="group flex h-[76px] items-center gap-4 rounded-[20px] bg-white px-5 shadow-[0_18px_34px_-20px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:-translate-x-1"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-orange text-brand-navy transition-transform duration-300 group-hover:scale-110">
                  <Icon name={o.icon} className="h-5 w-5" stroke={2.3} />
                </span>
                <span className="font-display text-[1.15rem] font-extrabold text-brand-navy">{o.label}</span>
              </li>
            ))}
          </ul>
        </RevealOnView>

        {/* the report, and the promise it keeps */}
        <div className="mt-20 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <RevealOnView from="left" className="group">
            <ReportMock />
          </RevealOnView>
          <RevealOnView delay={150}>
            <span className={`inline-block ${fx.float}`}>
              <Tile icon="doc" tone={TILE_ORANGE} size="lg" />
            </span>
            <p className="mt-8 font-display text-[1.95rem] font-extrabold leading-[1.45] text-brand-navy max-md:text-[1.4rem]">
              Your report should tell you <Pledge n={1}>what changed</Pledge>, <Pledge n={2}>what we learned</Pledge>, and{' '}
              <Pledge n={3}>what we&rsquo;re doing about it</Pledge>.{' '}
              <span className="mt-6 block border-l-[5px] border-brand-orange pl-6 text-[1.6rem] leading-[1.4] text-brand-orange max-md:text-[1.2rem]">You shouldn&rsquo;t need a meeting to translate it.</span>
            </p>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

/** closing call to action on the v2 summit artwork (Gus climbing to the Chooli flag) */
function RightCompany() {
  return (
    <section className="relative isolate aspect-[1946/808] max-lg:aspect-auto w-full overflow-hidden text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: `url('${IMG}/summit-cta-bg-new.webp')` }} />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(48%_34%_at_50%_0%,rgba(23,55,106,0.55)_0%,rgba(23,55,106,0)_100%),linear-gradient(90deg,rgba(14,40,80,0.92)_0%,rgba(23,55,106,0.8)_28%,rgba(23,55,106,0.38)_46%,rgba(23,55,106,0)_62%)] max-lg:bg-[linear-gradient(180deg,rgba(14,40,80,0.9)_0%,rgba(23,55,106,0.84)_100%)]"
      />
      <div className="absolute left-[8%] top-1/2 w-[38%] -translate-y-1/2 max-lg:static max-lg:mx-auto max-lg:w-auto max-lg:max-w-[640px] max-lg:translate-y-0 max-lg:px-8 max-lg:py-20 max-md:px-5 max-md:py-16">
        <RevealOnView from="left">
        <h2 className="font-display text-[3vw] max-lg:text-[clamp(1.9rem,5.6vw,2.7rem)] max-md:whitespace-normal font-extrabold leading-[1.12] tracking-[-0.025em] [text-shadow:0_0.2vw_1.2vw_rgba(6,22,48,0.35)]">
          Is Chooli the Right{' '}
          <br />
          SEO Company <span className="text-brand-orange">for</span>{' '}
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
    <section className="relative isolate bg-paper py-28 text-brand-ink max-lg:overflow-x-clip">
      <span aria-hidden className="absolute -left-40 top-40 -z-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.16),rgba(96,160,204,0)_65%)]" />
      <div className={WRAP}>
        <ServiceFaq
          heading={
            <RevealOnView>
              <Heading top="A Few Things" accent="You Might Be Wondering" />
            </RevealOnView>
          }
          items={faqs}
          aside={
            /* Gus, pointing over at the questions */
            <RevealOnView delay={200} from="left" className="relative mt-6 w-[380px] max-lg:mx-auto max-md:w-[260px]">
              <span aria-hidden className="absolute bottom-10 left-6 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.26),rgba(96,160,204,0)_68%)]" />
              <span aria-hidden className="absolute right-0 top-[26%] z-10 grid h-12 w-12 place-items-center rounded-full bg-brand-orange font-display text-[1.4rem] font-extrabold text-brand-navy shadow-[0_14px_28px_-12px_rgba(245,134,42,0.9)]">
                ?
              </span>
              <img
                src={`${IMG}/gus-point.webp`}
                alt="Gus, the Chooli mascot, pointing at the questions"
                width={755}
                height={666}
                loading="lazy"
                className="relative block w-[340px] max-md:w-[230px] [mask-image:linear-gradient(180deg,#000_70%,transparent_98%)]"
              />
            </RevealOnView>
          }
        />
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
