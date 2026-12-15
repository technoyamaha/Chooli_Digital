import type { Metadata } from 'next';
import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { BrandButton } from '@/components/ui/BrandButton';
import { FloatingHeader } from '@/components/ui/FloatingHeader';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { Footer } from '@/components/sections/Footer';
import { CountUp } from '@/components/service/CountUp';
import { RevealOnView } from '@/components/service/RevealOnView';
import { SummitBanner } from '@/components/service/SummitBanner';
import { LINKS } from '@/lib/animation/config';
import fx from './local-services-ads.module.css';

/**
 * Service page: Google Local Services Ads (desktop only), at /homepage-v2/local-services-ads/
 * (copy-export.mjs puts it in the local-services-ads/ folder). Its final home is
 * /paid-ads/local-services-ads, under Services → Paid Ads.
 * Copy: Chooli_Local_Services_Ads_Page_Copy.pdf, word for word (no added copy). Page title = H1,
 * the seven section headings = H2s in order. "Google Search ad" opens /paid-ads/google-ads, the
 * Paid Ads breadcrumb opens /paid-ads, and both "Let's Talk" buttons open /contact.
 * The look is the other service pages': the same banner, Montserrat 800 headings with an orange
 * second line, white brand cards and navy panels. Each picture acts out the copy's own example
 * (where the money is charged, the storm chaser in February, the New Albany plumber's calendar,
 * Friday's nine inquiries, the $400 in charged leads). Words inside the pictures are the client's
 * own phrases.
 */

const URL = `${LINKS.site}/homepage-v2/local-services-ads/`;
const TITLE = 'Local Services Ads Management in Louisville & Southern Indiana | Chooli';
const DESCRIPTION =
  'Chooli manages Google Local Services Ads for Louisville and Southern Indiana businesses. Get help with eligibility, lead quality, and cost per booked job.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL },
};

const IMG = '/homepage-v2/images';
const CONTACT = `${LINKS.site}/contact`;
const PAID_ADS = `${LINKS.site}/paid-ads`;
const GOOGLE_ADS = `${LINKS.site}/paid-ads/google-ads`;
const WRAP = 'mx-auto w-full max-w-[1280px] px-10 max-lg:px-8 max-md:px-5';

/* ------------------------------------------------------------------ icons */

type IconName =
  | 'check'
  | 'x'
  | 'chevron'
  | 'arrow'
  | 'pin'
  | 'cart'
  | 'calendar'
  | 'chat'
  | 'play'
  | 'image'
  | 'film'
  | 'eye'
  | 'box'
  | 'share'
  | 'heart'
  | 'user'
  | 'return'
  | 'exit'
  | 'ruler'
  | 'truck'
  | 'dollar'
  | 'chart'
  | 'pen'
  | 'gear'
  | 'search'
  | 'cursor'
  | 'minus'
  | 'clock'
  | 'scissors'
  | 'phone'
  | 'form'
  | 'gauge'
  | 'filter'
  | 'mobile'
  | 'link'
  | 'page'
  | 'plus'
  | 'trend'
  | 'ticket'
  | 'voicemail'
  | 'piggy'
  | 'star'
  | 'shield'
  | 'storm'
  | 'moon';

const ICONS: Record<IconName, ReactNode> = {
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  chevron: <path d="m9 6 6 6-6 6" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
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
  chat: <path d="M4.5 5.5h15a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-4.5 3.5v-3.5h-1a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z" />,
  play: <path d="M8 5.5v13l10.5-6.5Z" />,
  image: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="m4 17 5-4.5 3.5 3 3-2.5 4.5 4" />
    </>
  ),
  film: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <path d="M8 5v14M16 5v14M3.5 9.5H8M3.5 14.5H8M16 9.5h4.5M16 14.5h4.5" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  box: (
    <>
      <path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9Z" />
      <path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9" />
    </>
  ),
  share: <path d="M14 5l6 5.5-6 5.5v-3.2c-5 0-8 1.5-10 5.2.7-5.2 3.6-9 10-9.8Z" />,
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20Z" />,
  user: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6" />
    </>
  ),
  return: (
    <>
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
    </>
  ),
  exit: (
    <>
      <path d="M10 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H10" />
      <path d="M15 8l4 4-4 4M19 12H9" />
    </>
  ),
  ruler: (
    <>
      <path d="M3 16.5 16.5 3 21 7.5 7.5 21Z" />
      <path d="m7 12.5 2 2M10 9.5l2 2M13 6.5l2 2" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6.5h11v10H3zM14 10h4l3 3v3.5h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17.5" cy="17.5" r="1.8" />
    </>
  ),
  dollar: <path d="M12 3.5v17M16 7.2c-.6-1.2-2-2-4-2-2.4 0-4 1.2-4 3 0 4.3 8 2.2 8 6.5 0 1.8-1.7 3.1-4 3.1-2 0-3.4-.8-4.2-2.1" />,
  chart: <path d="M4 19.5h16M7 16v-4M12 16V8M17 16v-7" />,
  pen: <path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5ZM13.5 7l3 3" />,
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  cursor: <path d="M5.5 3.5 18 9.6l-5.4 1.8 3.5 6.3-2.4 1.3-3.5-6.3L6.3 16.6Z" />,
  minus: <path d="M6 12h12" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  scissors: (
    <>
      <circle cx="6.5" cy="7" r="2.5" />
      <circle cx="6.5" cy="17" r="2.5" />
      <path d="M8.6 8.4 19.5 17M8.6 15.6 19.5 7" />
    </>
  ),
  phone: <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z" />,
  form: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
    </>
  ),
  gauge: (
    <>
      <path d="M4 17a8 8 0 1 1 16 0" />
      <path d="m12 17 4-5" />
    </>
  ),
  filter: <path d="M4 5h16l-6 7.5V19l-4 1.5v-8Z" />,
  mobile: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
      <path d="M11 18.5h2" />
    </>
  ),
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
  page: (
    <>
      <rect x="4" y="3.5" width="16" height="17" rx="2" />
      <path d="M4 8h16M8 12h8M8 15.5h5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  trend: <path d="M4 17l5-5 4 3 7-8M15 7h5v5" />,
  ticket: (
    <>
      <path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h14a1.5 1.5 0 0 1 1.5 1.5v2a2.5 2.5 0 0 0 0 5v2A1.5 1.5 0 0 1 19 18H5a1.5 1.5 0 0 1-1.5-1.5v-2a2.5 2.5 0 0 0 0-5Z" />
      <path d="M14 6v12" strokeDasharray="2 2.5" />
    </>
  ),
  voicemail: (
    <>
      <circle cx="6.5" cy="12" r="3.5" />
      <circle cx="17.5" cy="12" r="3.5" />
      <path d="M6.5 15.5h11" />
    </>
  ),
  piggy: (
    <>
      <path d="M5 11.5a6.5 5.5 0 0 1 11.8-3.2l2.7-1.3-.6 3.4a5 5 0 0 1 1.1 2.1h1v3h-1.6a6 6 0 0 1-2.4 2.3V20h-3v-1.2a8 8 0 0 1-3 0V20H8v-1.6a5.5 5.5 0 0 1-3-4.4" />
      <path d="M10 7.5h3.5" />
    </>
  ),
  star: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9Z" />,
  shield: (
    <>
      <path d="M12 3.5 19 6v5.5c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  storm: (
    <>
      <path d="M7 15.5a4 4 0 0 1-.4-8A5.5 5.5 0 0 1 17.2 8 3.8 3.8 0 0 1 17 15.5Z" />
      <path d="M8.5 18.5v.5M12 18v1.5M15.5 18.5v.5" />
    </>
  ),
  moon: <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" />,
};

function Icon({ name, className = 'h-5 w-5', stroke = 2, style }: { name: IconName; className?: string; stroke?: number; style?: CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} style={style} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

/** an icon placed inside a larger drawing */
function G({ name, x, y, size = 16, color = 'currentColor', stroke = 2, className }: { name: IconName; x: number; y: number; size?: number; color?: string; stroke?: number; className?: string }) {
  return (
    <g className={className}>
      <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
        {ICONS[name]}
      </svg>
    </g>
  );
}

/** v2 heading: Montserrat 800, the second part orange (the client's own words, split in two) */
function Heading({
  top,
  accent,
  light = false,
  size = 'lg',
  className = '',
}: {
  top: ReactNode;
  accent: ReactNode;
  light?: boolean;
  size?: 'lg' | 'md';
  className?: string;
}) {
  return (
    <h2
      className={`font-display ${size === 'md' ? 'text-[clamp(2.2rem,2.7vw,2.9rem)]' : 'text-[clamp(2.5rem,3.3vw,3.5rem)]'} max-md:text-[2.05rem] font-extrabold leading-[1.1] tracking-[-0.03em] ${light ? 'text-white' : 'text-brand-navy'} ${className}`}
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
  const box = size === 'lg' ? 'h-16 w-16' : size === 'sm' ? 'h-11 w-11' : 'h-14 w-14';
  const ico = size === 'lg' ? 'h-8 w-8' : size === 'sm' ? 'h-5 w-5' : 'h-7 w-7';
  return (
    <span className={`grid ${box} shrink-0 place-items-center rounded-2xl ${TILE_SHADOW} ${tone}`}>
      <Icon name={icon} className={ico} />
    </span>
  );
}

/** a phrase of the copy, marked with an orange highlighter stroke */
function Mark({ children }: { children: ReactNode }) {
  return <span className="bg-[linear-gradient(transparent_62%,rgba(245,134,42,0.32)_62%)] font-semibold text-brand-navy">{children}</span>;
}

/** small label over a picture (decorative: the client's own words) */
function Chip({ children, tone = 'light', className = '' }: { children: ReactNode; tone?: 'light' | 'orange' | 'navy' | 'sky'; className?: string }) {
  const tones = {
    light: 'bg-white text-brand-navy ring-1 ring-inset ring-[#dbe7f2]',
    orange: 'bg-brand-orange text-brand-navy',
    navy: 'bg-brand-navy text-white',
    sky: 'bg-brand-sky text-white',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 font-display text-[0.78rem] font-extrabold ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ banner */

/** banner: the SEO page's (the homepage mountain, Gus on the cloud bank), laid out like the other ad pages */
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
            <li>
              <a href={PAID_ADS} className="transition-colors hover:text-brand-orange">
                Paid Ads
              </a>
            </li>
            <li aria-hidden>
              <Icon name="chevron" className="h-3.5 w-3.5 text-brand-orange" stroke={2.6} />
            </li>
            <li aria-current="page" className="text-brand-orange">
              Local Services Ads
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] max-lg:grid-cols-1 items-end gap-14 max-lg:gap-10">
          <h1 className="font-display text-[clamp(2.7rem,3.5vw,3.8rem)] max-md:text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-brand-navy">
            Google Local{' '}
            <br />
            Services Ads for{' '}
            <br />
            <span className="text-brand-orange">
              Louisville &amp;{' '}
              <br />
              Southern Indiana
            </span>
          </h1>
          <div className="pb-1">
            <p className="font-sans text-[1.05rem] leading-[1.7] text-brand-ink/80">
              Ask whoever answers your phone to finish this sentence: &ldquo;We get calls all the time for _____, and we don&rsquo;t even do that.&rdquo;{' '}
              <span className="font-semibold text-brand-navy">Before you spend a dollar on Local Services Ads, we&rsquo;d like to know what goes in that blank.</span>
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

/* ------------------------------------------------------------------ intro: what Local Services Ads are */

const HELP: { icon: IconName; label: string }[] = [
  { icon: 'pin', label: 'Choose the Jobs and Locations' },
  { icon: 'gear', label: 'Get Through Setup' },
  { icon: 'check', label: 'See Which Inquiries Turn Into Work' },
];

/** a Local Services ad: call or message straight from it, then what Chooli helps with */
function AdCard() {
  return (
    <RevealOnView from="right" delay={150} className={`group ${CARD} p-7`}>
      <div aria-hidden>
        <div className="flex items-center justify-between">
          <Chip tone="navy">
            <Icon name="pin" className="h-3.5 w-3.5 text-brand-orange" stroke={2.6} />
            Looking for Help Nearby
          </Chip>
          <span className="rounded-[6px] bg-brand-navy px-2 py-0.5 font-sans text-[0.66rem] font-extrabold text-white">Ad</span>
        </div>
        {/* the listing */}
        <div className="mt-5 rounded-[18px] bg-[#f7f9fc] p-5 ring-1 ring-inset ring-[#e3ebf4]">
          <div className="flex items-center gap-4">
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${TILE_NAVY}`}>
              <Icon name="user" className="h-6 w-6" stroke={2.1} />
            </span>
            <div className="min-w-0">
              <span className="block font-display text-[1.1rem] font-extrabold text-brand-navy">Your Business</span>
              <span className="mt-1 flex items-center gap-0.5 text-brand-orange">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                    <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9Z" />
                  </svg>
                ))}
                <span className="ml-2 font-sans text-[0.74rem] font-bold text-brand-navy/55">Reviews</span>
              </span>
            </div>
            <span className="ml-auto flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-display text-[0.72rem] font-extrabold text-brand-navy ring-1 ring-inset ring-[#dbe7f2]">
              <Icon name="shield" className="h-3.5 w-3.5 text-brand-orange" stroke={2.4} />
              Eligible
            </span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <span className="relative isolate flex items-center justify-center gap-2 rounded-full bg-brand-orange py-2.5 font-display text-[0.88rem] font-extrabold text-brand-navy">
              <span className="relative grid place-items-center">
                <span className={`absolute inset-0 -z-10 rounded-full bg-white/70 ${fx.ping}`} />
                <Icon name="phone" className={`h-4 w-4 ${fx.ring}`} stroke={2.5} />
              </span>
              Call
            </span>
            <span className="flex items-center justify-center gap-2 rounded-full bg-white py-2.5 font-display text-[0.88rem] font-extrabold text-brand-navy ring-1 ring-inset ring-[#dbe7f2]">
              <Icon name="chat" className="h-4 w-4 text-brand-orange" stroke={2.5} />
              Message
            </span>
          </div>
        </div>
        {/* where Chooli helps */}
        <ol className="mt-5 grid grid-cols-3 max-md:grid-cols-1 gap-2.5">
          {HELP.map((h, i) => (
            <li
              key={h.label}
              className="relative flex flex-col gap-2.5 rounded-[14px] bg-white p-3.5 ring-1 ring-inset ring-[#e3ebf4] transition-[opacity,transform] duration-500 group-data-[reveal-state=armed]:translate-y-2 group-data-[reveal-state=armed]:opacity-0"
              style={{ transitionDelay: `${500 + i * 150}ms` }}
            >
              <span className="flex items-center justify-between">
                <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-[#eef3f9] text-brand-navy">
                  <Icon name={h.icon} className="h-4 w-4" stroke={2.4} />
                </span>
                <span className="font-display text-[0.8rem] font-extrabold text-brand-orange">0{i + 1}</span>
              </span>
              <span className="font-display text-[0.8rem] font-extrabold leading-tight text-brand-navy">{h.label}</span>
              <span aria-hidden className={`pointer-events-none absolute inset-0 rounded-[14px] ${fx.cycle}`} style={{ animationDelay: `${i * 1.5}s` }} />
            </li>
          ))}
        </ol>
      </div>
    </RevealOnView>
  );
}

function Intro() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7f9fc_100%)] pb-16 pt-24">
      <div className={`${WRAP} grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10`}>
        <RevealOnView>
          <p className="font-display text-[clamp(1.8rem,2.2vw,2.3rem)] font-extrabold leading-[1.2] tracking-[-0.03em] text-brand-navy">
            Google Local Services Ads let eligible businesses <span className="text-brand-orange">pay for leads from people looking for help nearby.</span>
          </p>
          <p className={`${BODY} mt-6`}>
            A customer can call or message you straight from the ad.{' '}
            <Mark>Chooli helps you choose the jobs and locations to advertise, get through setup, and see which inquiries actually turn into work.</Mark>
          </p>
        </RevealOnView>
        <AdCard />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ follow the money */

/** a plain partition between two light sections */
function Divider() {
  return (
    <div aria-hidden className={`${WRAP} relative flex items-center`}>
      <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(201,216,232,0),#c9d8e8_50%,rgba(201,216,232,0))]" />
      <span className="absolute left-1/2 h-[3px] w-16 -translate-x-1/2 rounded-full bg-brand-orange" />
    </div>
  );
}

type Step = { icon: IconName; label: string; paid?: boolean };
const TRACKS: { title: string; basis: string; steps: Step[]; end: string }[] = [
  {
    title: 'Google Search Ad',
    basis: 'Pay per Click',
    steps: [
      { icon: 'cursor', label: 'Clicks Through', paid: true },
      { icon: 'page', label: 'Looks Around' },
      { icon: 'exit', label: 'Leaves' },
    ],
    end: 'You Still Bought That Visit',
  },
  {
    title: 'Local Services Ads',
    basis: 'Pay per Valid Lead',
    steps: [
      { icon: 'user', label: 'Opens Your Profile' },
      { icon: 'star', label: 'Reads Your Reviews' },
      { icon: 'phone', label: 'Calls for a Roof Inspection', paid: true },
    ],
    end: 'You Still Have to Book the Job',
  },
];

/** the same visitor on two kinds of ad, and the step where the money changes hands */
function MoneyTracks() {
  return (
    <RevealOnView from="right" delay={150} className={`group ${CARD} p-7`}>
      <div aria-hidden className="grid gap-5">
        {TRACKS.map((t, r) => (
          <div key={t.title}>
            <div className="flex items-center justify-between">
              <span className="font-display text-[1rem] font-extrabold text-brand-navy">{t.title}</span>
              <Chip tone={r === 0 ? 'light' : 'orange'}>{t.basis}</Chip>
            </div>
            <div className="mt-3 grid grid-cols-3 max-md:grid-cols-1 gap-2">
              {t.steps.map((s, i) => (
                <span
                  key={s.label}
                  className={`relative flex flex-col gap-2 rounded-[14px] p-3 transition-[opacity,transform] duration-500 group-data-[reveal-state=armed]:translate-y-2 group-data-[reveal-state=armed]:opacity-0 ${
                    s.paid ? 'bg-brand-navy text-white' : 'bg-[#f7f9fc] text-brand-navy ring-1 ring-inset ring-[#e3ebf4]'
                  }`}
                  style={{ transitionDelay: `${300 + r * 450 + i * 130}ms` }}
                >
                  <span aria-hidden className={`pointer-events-none absolute inset-0 rounded-[14px] ${fx.cycle}`} style={{ animationDelay: `${i * 1.5}s` }} />
                  <span className="flex items-center justify-between">
                    <Icon name={s.icon} className={`h-4 w-4 ${s.paid ? 'text-brand-orange' : 'text-brand-navy/60'}`} stroke={2.4} />
                    {s.paid ? (
                      <span className={`grid h-6 w-6 place-items-center rounded-full bg-brand-orange font-display text-[0.75rem] font-extrabold text-brand-navy ${fx.pulse}`}>$</span>
                    ) : (
                      <span className="h-6 w-6 rounded-full border border-dashed border-brand-navy/20" />
                    )}
                  </span>
                  <span className="font-display text-[0.8rem] font-extrabold leading-tight">{s.label}</span>
                </span>
              ))}
            </div>
            <span className="mt-2.5 flex items-center gap-2 font-display text-[0.78rem] font-extrabold text-brand-navy/60">
              <Icon name="arrow" className={`h-3.5 w-3.5 text-brand-orange ${fx.nudge}`} stroke={2.6} />
              {t.end}
            </span>
          </div>
        ))}
      </div>
    </RevealOnView>
  );
}

/** finer control: one search aimed at one page, irrelevant terms filtered out; more broadly: job types and areas, calls of every kind */
function ControlCards() {
  return (
    <div aria-hidden className="grid grid-cols-2 max-md:grid-cols-1 gap-4">
      <div className={`${CARD} p-5`}>
        <span className="flex items-center gap-2 font-display text-[0.95rem] font-extrabold text-brand-navy">
          <Icon name="search" className="h-4 w-4 text-brand-orange" stroke={2.5} />
          Search: Finer Control
        </span>
        <svg viewBox="0 0 240 150" className="mt-3 block h-auto w-full" fill="none">
          <rect x="0" y="0" width="240" height="30" rx="15" fill="#fff" stroke="#f5862a" strokeWidth="2" />
          <G name="search" x={12} y={7} size={16} color="#f5862a" stroke={2.6} />
          <text x="34" y="19.5" fontSize="10.5" fontWeight="600" fill="#17376a" className="font-sans">
            commercial flat-roof repairs
          </text>
          {/* a narrow beam to the one page */}
          <path d="M104 32H136L150 82H90Z" fill="rgba(245,134,42,0.14)" />
          <path d="M120 34V80" stroke="#f5862a" strokeWidth="2" strokeLinecap="round" className={fx.flow} />
          <rect x="70" y="82" width="100" height="62" rx="10" fill="#fff" stroke="#dbe7f2" />
          <text x="120" y="98" textAnchor="middle" fontSize="9" fontWeight="800" fill="#17376a" className="font-display">
            Those Projects
          </text>
          {/* a flat-roof building, from the side */}
          <rect x="86" y="108" width="68" height="28" rx="2" fill="#e6eef6" />
          <path d="M82 108H158" stroke="#17376a" strokeWidth="3" strokeLinecap="round" />
          {[96, 112, 128].map((x) => (
            <rect key={x} x={x} y="116" width="10" height="8" rx="1.5" fill="#c4d5e6" />
          ))}
          {/* irrelevant terms, filtered out */}
          {[
            { x: 8, y: 56 },
            { x: 186, y: 56 },
          ].map((t) => (
            <g key={t.x}>
              <rect x={t.x} y={t.y} width="46" height="18" rx="9" fill="#f4f7fb" stroke="#e3ebf4" />
              <G name="minus" x={t.x + 16} y={t.y + 2} size={14} color="#f5862a" stroke={3} />
            </g>
          ))}
          <text x="31" y="90" textAnchor="middle" fontSize="8" fontWeight="800" fill="#17376a" fillOpacity="0.5" className="font-display">
            Irrelevant
          </text>
          <text x="209" y="90" textAnchor="middle" fontSize="8" fontWeight="800" fill="#17376a" fillOpacity="0.5" className="font-display">
            Terms
          </text>
        </svg>
      </div>
      <div className={`${CARD} p-5`}>
        <span className="flex items-center gap-2 font-display text-[0.95rem] font-extrabold text-brand-navy">
          <Icon name="pin" className="h-4 w-4 text-brand-orange" stroke={2.5} />
          Local Services: More Broadly
        </span>
        <svg viewBox="0 0 240 150" className="mt-3 block h-auto w-full" fill="none">
          <circle cx="120" cy="76" r="58" fill="rgba(245,134,42,0.08)" stroke="#f5862a" strokeWidth="1.8" strokeDasharray="5 6" />
          <rect x="66" y="6" width="108" height="20" rx="10" fill="#17376a" />
          <text x="120" y="19.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" className="font-display">
            Google&rsquo;s Job Types
          </text>
          <rect x="72" y="126" width="96" height="20" rx="10" fill="#17376a" />
          <text x="120" y="139.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" className="font-display">
            Areas You Serve
          </text>
          <circle cx="120" cy="76" r="7" fill="#f5862a" />
          <circle cx="120" cy="76" r="7" fill="#f5862a" className={fx.ping} />
          {/* calls of every kind */}
          {[
            { x: 82, y: 52, c: '#17376a' },
            { x: 156, y: 56, c: '#60a0cc' },
            { x: 90, y: 102, c: '#f5862a' },
            { x: 152, y: 100, c: '#17376a' },
            { x: 120, y: 40, c: '#60a0cc' },
          ].map((d, i) => (
            <g key={i}>
              <circle cx={d.x} cy={d.y} r="11" fill={d.c} />
              <G name="phone" x={d.x - 6} y={d.y - 6} size={12} color="#fff" stroke={2.4} className={fx.ring} />
            </g>
          ))}
        </svg>
        <span className="mt-1 block text-center font-display text-[0.74rem] font-extrabold text-brand-navy/55">Some Variety in What Callers Need</span>
      </div>
    </div>
  );
}

function FollowMoney() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f7f9fc_0%,#ffffff_40%)] pb-24">
      <Divider />
      <div className={`${WRAP} pt-16`}>
        <RevealOnView className="flex items-end gap-6">
          <Tile icon="dollar" tone={TILE_ORANGE} size="lg" />
          <Heading size="md" top="Google Search Ads or Local Services Ads?" accent="Follow the Money." />
        </RevealOnView>

        <div className="mt-12 grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] max-lg:grid-cols-1 items-center gap-14 max-lg:gap-10">
          <RevealOnView delay={100}>
            <p className={BODY}>
              With a typical{' '}
              <a href={GOOGLE_ADS} className="font-semibold text-brand-navy underline decoration-brand-orange decoration-2 underline-offset-4 transition-colors hover:text-brand-orange">
                Google Search ad
              </a>
              , you pay per click. Somebody clicks through to your roofing page, looks around, and leaves? You still bought that visit. With Local Services Ads, you
              pay per valid lead. Somebody can open your profile and read your reviews. The charge comes when they make a qualifying inquiry, like a call asking for a
              roof inspection. <Mark>You still have to book the job.</Mark>
            </p>
          </RevealOnView>
          <MoneyTracks />
        </div>

        <RevealOnView
          delay={100}
          className="mt-10 grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] max-lg:grid-cols-1 items-center gap-12 max-lg:gap-8 rounded-[28px] bg-[linear-gradient(120deg,#f7f9fc,#eef4fa)] p-8 ring-1 ring-inset ring-[#e3ebf4]"
        >
          <ControlCards />
          <p className={BODY}>
            <span className="font-display text-[1.25rem] font-extrabold text-brand-navy">Search gives us finer control.</span> If you want commercial flat-roof repairs,
            we can target searches for that work, filter out irrelevant terms, and send buyers to a page showing those projects. Local Services Ads work more broadly.
            You select from Google&rsquo;s available job types and choose the areas you serve. Google uses those settings to match your ad to local searches, so expect
            some variety in what callers need.
          </p>
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ after the storm */

const STORM_ROWS: { when: string; icon: IconName; chaser: ReactNode; crew: ReactNode; chaserOk: boolean }[] = [
  { when: 'After a Hailstorm', icon: 'storm', chaser: 'Knocks on the Door Today', crew: 'Works Here Year-Round', chaserOk: true },
  { when: 'The Roof Leaks in February', icon: 'calendar', chaser: 'Who’ll Come Back?', crew: 'Still Picking Up the Phone', chaserOk: false },
  { when: 'On the Profile', icon: 'user', chaser: 'A ZIP Code', crew: 'Reviews From Nearby Customers · Photos of Jobs They Recognize', chaserOk: false },
];

/** after the hailstorm, three roofers at the door; in February, when the roof leaks, who comes back? */
function StormStrip() {
  const house = (x: number) => `M${x} 78V56L${x + 30} 34L${x + 60} 56V78Z`;
  return (
    <svg viewBox="0 0 660 118" className="block h-auto w-full" fill="none">
      <rect width="660" height="118" fill="#f7f9fc" />
      {/* the hailstorm */}
      <path d="M54 30a14 14 0 0 1 26-8 11 11 0 0 1 19 9 9 9 0 0 1-2 18H58a10 10 0 0 1-4-19Z" fill="#c4d5e6" />
      {[62, 74, 86].map((x, i) => (
        <circle key={x} cx={x} cy={58 + (i % 2) * 6} r="2.6" fill="#60a0cc" className={fx.float} style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      <path d={house(130)} fill="#fff" stroke="#17376a" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="152" y="62" width="16" height="16" rx="2" fill="#e6eef6" />
      {/* three roofers at the door */}
      {[
        { x: 112, y: 46 },
        { x: 206, y: 40 },
        { x: 214, y: 70 },
      ].map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="11" fill="#e6eef6" stroke="#c4d5e6" />
          <G name="user" x={p.x - 6} y={p.y - 6} size={12} color="#17376a" stroke={2.4} />
        </g>
      ))}
      <text x="160" y="106" textAnchor="middle" fontSize="10" fontWeight="800" fill="#17376a" className="font-display">
        After a Hailstorm
      </text>
      {/* the months in between */}
      <path d="M250 56H470" stroke="#c9d8e8" strokeWidth="2" strokeDasharray="4 6" className={fx.flow} />
      <G name="calendar" x={350} y={30} size={18} color="#17376a" stroke={2.2} />
      {/* February: the roof leaks */}
      <path d={house(510)} fill="#fff" stroke="#17376a" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="532" y="62" width="16" height="16" rx="2" fill="#e6eef6" />
      <path d="M540 40c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12Z" fill="#60a0cc" className={fx.float} />
      {/* the storm chaser is gone; your crew comes back */}
      <circle cx="488" cy="44" r="11" fill="#fff" stroke="#c9d8e8" strokeDasharray="3 3" />
      <text x="488" y="48" textAnchor="middle" fontSize="11" fontWeight="800" fill="#17376a" fillOpacity="0.4" className="font-display">
        ?
      </text>
      <circle cx="596" cy="62" r="13" fill="#f5862a" />
      <circle cx="596" cy="62" r="13" fill="#f5862a" className={fx.ping} />
      <G name="user" x={589} y={55} size={14} color="#17376a" stroke={2.4} />
      <text x="560" y="106" textAnchor="middle" fontSize="10" fontWeight="800" fill="#17376a" className="font-display">
        The Roof Leaks in February
      </text>
    </svg>
  );
}

/** the storm chaser against the crew that works here year-round, from the hailstorm to February */
function StormTable() {
  return (
    <div aria-hidden className="group overflow-hidden rounded-[26px] bg-white text-brand-navy shadow-[0_40px_80px_-40px_rgba(4,16,36,0.9)]">
      <StormStrip />
      <div className="grid grid-cols-[1fr_1fr_1.25fr] bg-[#f4f7fb] font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.14em] max-md:text-[0.58rem] max-md:tracking-[0.06em] text-brand-navy/50">
        <span className="px-5 py-3.5 max-md:px-2.5" />
        <span className="flex items-center gap-2 px-5 py-3.5 max-md:px-2.5">
          <Icon name="storm" className={`h-4 w-4 text-brand-navy/45 ${fx.float}`} stroke={2.3} />
          Storm Chaser
        </span>
        <span className="flex items-center gap-2 bg-brand-orange px-5 py-3.5 max-md:px-2.5 text-brand-navy">
          <Icon name="user" className="h-4 w-4" stroke={2.4} />
          Your Crew
        </span>
      </div>
      {STORM_ROWS.map((r, i) => (
        <div
          key={r.when}
          className="grid grid-cols-[1fr_1fr_1.25fr] border-t border-[#e3ebf4] transition-opacity duration-500 group-data-[reveal-state=armed]:opacity-0"
          style={{ transitionDelay: `${250 + i * 200}ms` }}
        >
          <span className="flex items-center gap-2.5 px-5 py-4 max-md:gap-1.5 max-md:px-2.5 max-md:py-3 max-md:text-[0.74rem] font-display text-[0.86rem] font-extrabold">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[#eef3f9] max-md:hidden">
              <Icon name={r.icon} className="h-4 w-4 text-brand-orange" stroke={2.3} />
            </span>
            {r.when}
          </span>
          <span className="flex items-center gap-2 px-5 py-4 max-md:gap-1.5 max-md:px-2.5 max-md:py-3 max-md:text-[0.74rem] font-display text-[0.84rem] font-bold text-brand-navy/55">
            {r.chaserOk ? (
              <Icon name="check" className="h-4 w-4 shrink-0 text-brand-navy/40" stroke={2.8} />
            ) : (
              <Icon name="x" className="h-4 w-4 shrink-0 text-brand-orange" stroke={2.8} />
            )}
            {r.chaser}
          </span>
          <span
            className={`relative flex items-center gap-2 bg-brand-orange/[0.07] px-5 py-4 max-md:gap-1.5 max-md:px-2.5 max-md:py-3 max-md:text-[0.74rem] font-display text-[0.84rem] font-extrabold leading-snug`}
          >
            <span aria-hidden className={`pointer-events-none absolute inset-1.5 rounded-[10px] ${fx.cycle}`} style={{ animationDelay: `${i * 1.5}s` }} />
            <Icon name="check" className="h-4 w-4 shrink-0 text-brand-orange" stroke={3} />
            {r.crew}
          </span>
        </div>
      ))}
    </div>
  );
}

function AfterStorm() {
  return (
    <section className={`relative isolate overflow-hidden ${NAVY_PANEL} py-24 text-white`}>
      <span aria-hidden className="absolute -left-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.22),rgba(96,160,204,0)_65%)]" />
      <span aria-hidden className="absolute -bottom-48 -right-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.18),rgba(245,134,42,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView>
          <Heading light top="Who’s Still Picking Up the" accent="Phone After the Storm?" />
        </RevealOnView>
        <div className="mt-12 grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] max-lg:grid-cols-1 items-center gap-14 max-lg:gap-10">
          <RevealOnView delay={100}>
            <p className={BODY_LIGHT}>
              After a hailstorm in Louisville, a homeowner might hear from three roofers before the ice melts. A storm chaser can knock on the door today.{' '}
              <span className="font-semibold text-white">The question is who&rsquo;ll come back if the roof leaks in February.</span> Local Services Ads help homeowners
              find providers who serve their area. If your crew works here year-round, reviews from nearby customers and photos of jobs they recognize give people a
              reason to call you. <span className="font-semibold text-brand-orange">A ZIP code on a profile only tells them where you&rsquo;ll take work.</span>
            </p>
          </RevealOnView>
          <RevealOnView delay={180} from="right">
            <StormTable />
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ eligibility */

/** your trade and area, Google's screening, and a profile that matches the business customers will reach */
/** the three eligibility steps, drawn once and shown whole (1024 px and up) or one panel at a time, stacked */
const ELIGIBILITY_PANELS = ['0 0 320 214', '420 0 360 214', '880 0 320 214'];

function EligibilityFlow() {
  const art = (
    <>
        {/* 01: your trade and the area you serve */}
        <rect x="1" y="1" width="318" height="210" rx="24" fill="#fff" stroke="#e3ebf4" strokeWidth="1.5" />
        <text x="292" y="38" textAnchor="end" fontSize="22" fontWeight="800" fill="#17376a" fillOpacity="0.15" className="font-display">
          01
        </text>
        <rect x="22" y="22" width="170" height="124" rx="14" fill="#eef4fa" />
        <path d="M22 104C60 92 90 112 130 102S170 88 192 96" stroke="#9cc4e2" strokeWidth="7" strokeLinecap="round" />
        <circle cx="106" cy="80" r="40" fill="rgba(245,134,42,0.1)" stroke="#f5862a" strokeWidth="1.8" strokeDasharray="5 5" />
        <circle cx="106" cy="80" r="6" fill="#f5862a" />
        <circle cx="106" cy="80" r="6" fill="#f5862a" className={fx.ping} />
        <rect x="216" y="62" width="44" height="44" rx="13" fill="#60a0cc" />
        <G name="gear" x={226} y={72} size={24} color="#fff" stroke={2.2} className={fx.spin} />
        <text x="22" y="174" fontSize="14" fontWeight="800" fill="#17376a" className="font-display">
          Your Trade
        </text>
        <text x="22" y="196" fontSize="14" fontWeight="800" fill="#f5862a" className="font-display">
          The Area You Serve
        </text>
        <path d="M320 106H420" stroke="#f5862a" strokeWidth="2.4" strokeLinecap="round" className={fx.flow} />
        {/* 02: Google decides the screening */}
        <rect x="420" y="1" width="360" height="210" rx="24" fill="#17376a" />
        <text x="754" y="38" textAnchor="end" fontSize="22" fontWeight="800" fill="#fff" fillOpacity="0.15" className="font-display">
          02
        </text>
        <G name="shield" x={442} y={22} size={40} color="#f5862a" stroke={2} />
        <text x="494" y="42" fontSize="15" fontWeight="800" fill="#fff" className="font-display">
          Google Decides
        </text>
        <text x="494" y="60" fontSize="10.5" fontWeight="700" fill="#fff" fillOpacity="0.55" className="font-display">
          Depending on Your Category and Location
        </text>
        {['License', 'Insurance', 'Background Checks'].map((c, i) => (
          <g key={c}>
            <rect x="442" y={84 + i * 38} width="316" height="30" rx="15" fill="rgba(255,255,255,0.08)" />
            <circle cx="462" cy={99 + i * 38} r="9" fill="#f5862a" />
            <path d={`M457.5 ${99 + i * 38}l3 3 5.5-6`} stroke="#17376a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="480" y={103.5 + i * 38} fontSize="12" fontWeight="800" fill="#fff" className="font-display">
              {c}
            </text>
          </g>
        ))}
        <path d="M780 106H880" stroke="#f5862a" strokeWidth="2.4" strokeLinecap="round" className={fx.flow} />
        {/* 03: the profile matches the business */}
        <rect x="881" y="1" width="318" height="210" rx="24" fill="#fff" stroke="#e3ebf4" strokeWidth="1.5" />
        <text x="1174" y="38" textAnchor="end" fontSize="22" fontWeight="800" fill="#17376a" fillOpacity="0.15" className="font-display">
          03
        </text>
        <circle cx="920" cy="44" r="18" fill="#17376a" />
        <G name="user" x={910} y={34} size={20} color="#f5862a" stroke={2.2} />
        <text x="948" y="41" fontSize="13" fontWeight="800" fill="#17376a" className="font-display">
          Your Profile
        </text>
        <rect x="948" y="49" width="96" height="6" rx="3" fill="#e3ebf4" />
        {['Services', 'Contact Details'].map((c, i) => (
          <g key={c}>
            <rect x="902" y={80 + i * 38} width="276" height="30" rx="15" fill="#f4f7fb" />
            <text x="920" y={99.5 + i * 38} fontSize="12" fontWeight="800" fill="#17376a" className="font-display">
              {c}
            </text>
            <circle cx="1158" cy={95 + i * 38} r="9" fill="#f5862a" />
            <path d={`M1153.5 ${95 + i * 38}l3 3 5.5-6`} stroke="#17376a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <G name="phone" x={902} y={166} size={18} color="#f5862a" stroke={2.4} className={fx.ring} />
        <text x="928" y="180" fontSize="11.5" fontWeight="800" fill="#17376a" fillOpacity="0.7" className="font-display">
          The Business Your Customers Will Reach
        </text>
    </>
  );
  return (
    <RevealOnView delay={150} className="mt-10">
      <svg aria-hidden viewBox="0 0 1200 214" className="block h-auto w-full max-lg:hidden" fill="none">
        {art}
      </svg>
      <div aria-hidden className="mx-auto grid max-w-[420px] justify-items-center gap-2 lg:hidden">
        {ELIGIBILITY_PANELS.map((box, n) => (
          <Fragment key={box}>
            {n > 0 && <Icon name="chevron" className="h-6 w-6 rotate-90 text-brand-orange" stroke={2.6} />}
            <svg viewBox={box} className="block h-auto w-full" fill="none">
              {art}
            </svg>
          </Fragment>
        ))}
      </div>
    </RevealOnView>
  );
}

function Eligibility() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-24">
      <span aria-hidden className="absolute -right-40 top-24 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.1),rgba(245,134,42,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView className="flex items-end gap-6">
          <Tile icon="shield" tone={TILE_NAVY} size="lg" />
          <Heading size="md" top="Can Your Business Run" accent="Local Services Ads?" />
        </RevealOnView>
        <RevealOnView delay={100} className="mt-8 max-w-[900px]">
          <p className={BODY}>
            We start with your trade and the area you serve. Google decides which categories are eligible and what screening each business needs. Depending on your
            category and location, that can include license, insurance, or background checks.{' '}
            <Mark>
              We walk you through what Google asks for and check that the services and contact details on your profile match the business your customers will reach.
            </Mark>
          </p>
        </RevealOnView>

        {/* the three steps */}
        <EligibilityFlow />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ which calls */

const DAYS = ['M', 'T', 'W', 'T', 'F'];

/** the New Albany plumber's next two weeks: a wide-open Thursday for water heaters, a booked-solid drain machine */
function TwoWeeks() {
  const rows = [
    { label: 'Water Heater Installs', icon: 'gear' as const, note: 'Next Thursday Is Wide Open', open: true },
    { label: 'The Drain Machine', icon: 'user' as const, note: 'Booked Solid for Two Weeks', open: false },
  ];
  return (
    <div aria-hidden className="group rounded-[26px] bg-white p-7 text-brand-navy shadow-[0_40px_80px_-40px_rgba(4,16,36,0.9)]">
      <div className="grid grid-cols-[150px_1fr_1fr] items-end gap-3 font-sans text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-brand-navy/45">
        <span className="flex items-center gap-1.5">
          <Icon name="pin" className="h-3.5 w-3.5 text-brand-orange" stroke={2.6} />
          New Albany
        </span>
        <span>This Week</span>
        <span>Next Week</span>
      </div>
      <div className="mt-3 grid gap-4">
        {rows.map((r, ri) => (
          <div key={r.label} className="grid grid-cols-[150px_1fr_1fr] items-center gap-3">
            <span className="flex flex-col gap-1">
              <span className="flex items-center gap-2 font-display text-[0.88rem] font-extrabold leading-tight">
                <Icon name={r.icon} className="h-4 w-4 shrink-0 text-brand-orange" stroke={2.4} />
                {r.label}
              </span>
            </span>
            {[0, 1].map((w) => (
              <span key={w} className="grid grid-cols-5 gap-1.5">
                {DAYS.map((d, di) => {
                  const wide = r.open && w === 1 && di === 3;
                  return (
                    <span
                      key={di}
                      className={`${wide ? fx.pulse : ''} grid h-11 place-items-center rounded-[9px] font-display text-[0.68rem] font-extrabold transition-[opacity,transform] duration-300 group-data-[reveal-state=armed]:scale-90 group-data-[reveal-state=armed]:opacity-0 ${
                        wide
                          ? 'border-2 border-dashed border-brand-orange bg-brand-orange/[0.08] text-brand-orange'
                          : r.open
                            ? 'bg-[#eef3f9] text-brand-navy/40'
                            : 'bg-brand-navy text-white/70'
                      }`}
                      style={{ transitionDelay: `${200 + ri * 300 + (w * 5 + di) * 30}ms` }}
                    >
                      {wide ? <Icon name="check" className="h-4 w-4" stroke={3} /> : d}
                    </span>
                  );
                })}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-2 max-md:grid-cols-1 gap-2.5">
        {rows.map((r) => (
          <span
            key={r.note}
            className={`flex items-center gap-2 rounded-[12px] px-3.5 py-2.5 font-display text-[0.8rem] font-extrabold ${
              r.open ? 'bg-brand-orange text-brand-navy' : 'bg-[#f4f7fb] text-brand-navy/70 ring-1 ring-inset ring-[#e3ebf4]'
            }`}
          >
            <Icon name={r.open ? 'calendar' : 'clock'} className="h-4 w-4 shrink-0" stroke={2.4} />
            {r.note}
          </span>
        ))}
      </div>
    </div>
  );
}

const SETTINGS: { icon: IconName; label: string }[] = [
  { icon: 'gear', label: 'Job Types' },
  { icon: 'pin', label: 'Service Areas' },
  { icon: 'clock', label: 'Ad Schedule' },
];

function WhichCalls() {
  return (
    <section className={`relative isolate overflow-hidden ${NAVY_PANEL} py-24 text-white`}>
      <span aria-hidden className="absolute -right-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.2),rgba(245,134,42,0)_65%)]" />
      <span aria-hidden className="absolute -bottom-48 -left-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.2),rgba(96,160,204,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView>
          <Heading light top="Which Calls Would You" accent="Like More Of?" />
        </RevealOnView>
        <div className="mt-12 grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] max-lg:grid-cols-1 items-center gap-14 max-lg:gap-10">
          <RevealOnView from="left" delay={100}>
            <TwoWeeks />
          </RevealOnView>
          <RevealOnView delay={180}>
            <p className={BODY_LIGHT}>
              Say you run a plumbing company in New Albany. You install water heaters, and next Thursday is wide open. You also own a drain machine, but the one person
              who runs it is booked solid for two weeks. Both services belong on your website.{' '}
              <span className="font-semibold text-brand-orange">Which one makes sense to spend money on this week?</span>
            </p>
          </RevealOnView>
        </div>

        {/* the settings, set with whoever knows the calendar */}
        <RevealOnView delay={100} className="mt-10 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-lg:grid-cols-1 items-center gap-12 max-lg:gap-8 rounded-[26px] bg-white/[0.06] p-8 ring-1 ring-inset ring-white/12">
          <p className={BODY_LIGHT}>
            We work through the available job types, service areas, and ad schedule with the person who knows the calendar. If you&rsquo;ve stopped taking after-hours
            calls, or your crews are booked out for one service, tell us.{' '}
            <span className="font-semibold text-white">Those details should change how the ads run.</span>
          </p>
          <div aria-hidden className="grid gap-3">
            <div className="grid grid-cols-3 max-md:grid-cols-1 gap-2.5">
              {SETTINGS.map((s, i) => (
                <span
                  key={s.label}
                  className={`flex items-center gap-2.5 rounded-[14px] bg-white px-3.5 py-3 font-display text-[0.86rem] font-extrabold text-brand-navy ${fx.cycle}`}
                  style={{ animationDelay: `${i * 1.5}s` }}
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[#eef3f9]">
                    <Icon name={s.icon} className="h-4 w-4 text-brand-orange" stroke={2.4} />
                  </span>
                  {s.label}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-2 max-md:grid-cols-1 gap-2.5">
              {[
                { icon: 'moon' as const, label: 'After-Hours Calls' },
                { icon: 'calendar' as const, label: 'Booked Out for One Service' },
              ].map((t, ti) => (
                <span key={t.label} className="flex items-center gap-3 rounded-[14px] bg-white/[0.08] px-3.5 py-3 ring-1 ring-inset ring-white/12">
                  <Icon name={t.icon} className="h-4 w-4 shrink-0 text-brand-orange" stroke={2.4} />
                  <span className="font-display text-[0.82rem] font-extrabold leading-tight text-white/85">{t.label}</span>
                  <span className="ml-auto flex h-5 w-9 shrink-0 items-center rounded-full bg-white/15 p-0.5">
                    <span className={`h-4 w-4 rounded-full bg-white/60 ${fx.knob}`} style={{ animationDelay: `${ti * 2.2}s` }} />
                  </span>
                </span>
              ))}
            </div>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ what counts as a paid lead */

const LEDGER: { lead: string; icon: IconName; result: string; tone: 'paid' | 'credit' | 'none' }[] = [
  { lead: 'Asked for an Estimate, Decided to Wait', icon: 'form', result: 'Valid Lead', tone: 'paid' },
  { lead: 'Certain Poor-Quality Leads', icon: 'x', result: 'Credited Automatically', tone: 'credit' },
  { lead: 'A Service You Don’t Offer', icon: 'gear', result: 'No Credit on That Basis', tone: 'none' },
  { lead: 'A Location You Don’t Cover', icon: 'pin', result: 'No Credit on That Basis', tone: 'none' },
];

/** the lead ledger: what's charged, what's credited, and what isn't */
function Ledger() {
  return (
    <RevealOnView from="right" delay={150} className={`group ${CARD} overflow-hidden`}>
      <div aria-hidden>
        <div className="flex items-center justify-between bg-[#f4f7fb] px-6 py-3.5 font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-brand-navy/50">
          <span>The Inquiry</span>
          <span>On Your Bill</span>
        </div>
        {LEDGER.map((l, i) => (
          <div
            key={l.lead}
            className="flex items-center gap-3 border-t border-[#e3ebf4] px-6 py-4 transition-opacity duration-500 group-data-[reveal-state=armed]:opacity-0"
            style={{ transitionDelay: `${250 + i * 160}ms` }}
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] bg-[#eef3f9] text-brand-navy">
              <Icon name={l.icon} className="h-4 w-4" stroke={2.4} />
            </span>
            <span className="font-display text-[0.92rem] font-extrabold text-brand-navy">{l.lead}</span>
            <span
              style={{ animationDelay: `${i * 1.5}s`, '--cycle': '6s' } as CSSProperties}
              className={`${fx.cycle} ml-auto shrink-0 rounded-full px-3 py-1.5 font-display text-[0.74rem] font-extrabold ${
                l.tone === 'paid'
                  ? 'bg-brand-navy text-white'
                  : l.tone === 'credit'
                    ? 'bg-brand-sky/15 text-[#1f559b] ring-1 ring-inset ring-brand-sky/40'
                    : 'bg-brand-orange/[0.12] text-brand-orange ring-1 ring-inset ring-brand-orange/40'
              }`}
            >
              {l.result}
            </span>
          </div>
        ))}
        <div className={`flex items-center gap-3 ${NAVY_PANEL} px-6 py-4 text-white`}>
          <Icon name="filter" className="h-5 w-5 shrink-0 text-brand-orange" stroke={2.4} />
          <span className="font-display text-[0.92rem] font-extrabold">Same Wrong Calls Keep Coming In?</span>
          <span className="ml-auto flex items-center gap-1.5 font-display text-[0.8rem] font-extrabold text-brand-orange">
            <Icon name="gear" className={`h-4 w-4 ${fx.spin}`} stroke={2.4} />
            We Look at the Settings
          </span>
        </div>
      </div>
    </RevealOnView>
  );
}

function PaidLead() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7f9fc_100%)] py-24">
      <div className={WRAP}>
        <RevealOnView className="flex items-end gap-6">
          <Tile icon="phone" tone={TILE_ORANGE} size="lg" />
          <Heading size="md" top="What Counts as a" accent="Paid Lead?" />
        </RevealOnView>
        <div className="mt-12 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] max-lg:grid-cols-1 items-center gap-14 max-lg:gap-10">
          <RevealOnView delay={100}>
            <p className="border-l-[3px] border-brand-orange pl-6 font-display text-[1.6rem] font-extrabold leading-[1.3] tracking-[-0.02em] text-brand-navy">
              Someone can ask for an estimate, decide to wait, and still count as a valid lead.
            </p>
            <p className={`${BODY} mt-7`}>
              Google can automatically credit certain poor-quality leads in eligible categories. A request for a service you don&rsquo;t offer or a location you
              don&rsquo;t cover doesn&rsquo;t qualify for a credit on that basis.{' '}
              <Mark>If the same wrong calls keep coming in, we look at the settings sending them your way.</Mark>
            </p>
          </RevealOnView>
          <Ledger />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ what we look at each week */

/** Friday's nine inquiries across the day: five while the office was open, four after the last person left */
function DayStrip() {
  return (
    <svg viewBox="0 0 500 112" className="mt-6 block h-auto w-full" fill="none">
      <text x="0" y="12" fontSize="9.5" fontWeight="800" fill="#17376a" fillOpacity="0.5" className="font-display">
        OFFICE OPEN
      </text>
      <text x="292" y="12" fontSize="9.5" fontWeight="800" fill="#f5862a" className="font-display">
        AFTER THE LAST PERSON LEFT
      </text>
      <rect x="0" y="22" width="282" height="60" rx="14" fill="#f7f9fc" stroke="#e3ebf4" />
      <rect x="284" y="22" width="216" height="60" rx="14" fill="#17376a" />
      {[36, 84, 132, 180, 228].map((x) => (
        <g key={x}>
          <circle cx={x} cy="52" r="15" fill="#17376a" />
          <G name="phone" x={x - 8} y={44} size={16} color="#f5862a" stroke={2.3} className={fx.ring} />
        </g>
      ))}
      {[318, 364, 410, 456].map((x) => (
        <g key={x}>
          <circle cx={x} cy="52" r="15" fill="#f5862a" />
          <circle cx={x + 11} cy="40" r="3.5" fill="#fff" className={fx.ping} />
          <circle cx={x + 11} cy="40" r="3.5" fill="#fff" />
          <G name="voicemail" x={x - 8} y={44} size={16} color="#17376a" stroke={2.3} />
        </g>
      ))}
      <path d="M283 16V88" stroke="#f5862a" strokeWidth="2" strokeDasharray="3 4" />
      <G name="clock" x={0} y={92} size={14} color="#17376a" stroke={2.2} />
      <path d="M20 99H472" stroke="#c9d8e8" strokeWidth="1.5" />
      <G name="moon" x={484} y={92} size={14} color="#17376a" stroke={2.2} />
    </svg>
  );
}

/** Friday's nine inquiries for the work you want; four came in after the last person left */
function FridayReview() {
  return (
    <div aria-hidden className="group rounded-[26px] bg-white p-7 text-brand-navy shadow-[0_40px_80px_-40px_rgba(4,16,36,0.9)]">
      <div className="flex items-center justify-between">
        <span className="font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/45">Friday&rsquo;s Review</span>
        <Chip tone="orange">
          <Icon name="moon" className="h-3.5 w-3.5" stroke={2.6} />4 After the Office Closed
        </Chip>
      </div>
      <span className="mt-3 flex items-baseline gap-3">
        <span className="font-display text-[3rem] font-extrabold leading-none tracking-[-0.04em]">
          <CountUp value={9} />
        </span>
        <span className="font-display text-[1rem] font-extrabold text-brand-navy/60">Inquiries for the Work You Want</span>
      </span>
      <DayStrip />
      {/* the two questions before buying more leads */}
      <div className="mt-4 grid grid-cols-2 max-md:grid-cols-1 gap-2.5">
        {[
          { icon: 'phone' as const, label: 'Can Someone Take Those Calls?' },
          { icon: 'clock' as const, label: 'Should the Ads Run Earlier?' },
        ].map((q) => (
          <span key={q.label} className="flex items-center gap-2 rounded-[12px] bg-[#f4f7fb] px-3.5 py-2.5 font-display text-[0.8rem] font-extrabold ring-1 ring-inset ring-[#e3ebf4]">
            <Icon name={q.icon} className="h-4 w-4 shrink-0 text-brand-orange" stroke={2.4} />
            {q.label}
          </span>
        ))}
      </div>
    </div>
  );
}

const WEEK_QUESTIONS: { icon: IconName; label: string }[] = [
  { icon: 'check', label: 'Work You Wanted?' },
  { icon: 'voicemail', label: 'Went Unanswered?' },
  { icon: 'calendar', label: 'Booked?' },
];

const RAISE: string[] = ['Calls Getting Answered', 'Jobs Profitable', 'Room on the Schedule'];

/** one step of the cost sum */
function SumCell({ value, label, accent = false }: { value: string; label: string; accent?: boolean }) {
  return (
    <span
      className={`flex flex-col justify-center rounded-[16px] px-4 py-3.5 ${accent ? `bg-brand-orange text-brand-navy ${fx.pulse}` : 'bg-white/[0.08] text-white ring-1 ring-inset ring-white/12'}`}
    >
      <span className="font-display text-[1.7rem] font-extrabold leading-none tracking-[-0.03em]">{value}</span>
      <span className={`mt-1.5 font-display text-[0.74rem] font-extrabold leading-tight ${accent ? 'text-brand-navy/75' : 'text-white/60'}`}>{label}</span>
    </span>
  );
}

function EachWeek() {
  return (
    <section className={`relative isolate overflow-hidden ${NAVY_PANEL} py-24 text-white`}>
      <span aria-hidden className="absolute -left-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.22),rgba(96,160,204,0)_65%)]" />
      <span aria-hidden className="absolute -bottom-48 -right-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.18),rgba(245,134,42,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView>
          <Heading light top="What We Look at" accent="Each Week" />
        </RevealOnView>

        {/* what the team heard on the phone */}
        <RevealOnView delay={100} className="mt-12 grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] max-lg:grid-cols-1 items-center gap-12 max-lg:gap-8">
          <p className={BODY_LIGHT}>
            We review spend and incoming leads alongside what your team heard on the phone. Which calls were for work you wanted? Which went unanswered? Which
            booked? <span className="font-semibold text-white">Your dispatcher can often explain a change in performance faster than a chart can.</span>
          </p>
          <ul aria-hidden className="grid grid-cols-3 max-md:grid-cols-1 gap-2.5">
            {WEEK_QUESTIONS.map((q, i) => (
              <li key={q.label} style={{ animationDelay: `${i * 1.5}s` }} className={`${fx.cycle} flex items-center gap-2.5 rounded-[16px] px-3.5 py-3.5 ${i === 2 ? 'bg-brand-orange text-brand-navy' : 'bg-white/[0.08] ring-1 ring-inset ring-white/12'}`}>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-[11px] ${i === 2 ? 'bg-brand-navy text-brand-orange' : 'bg-white/10 text-brand-orange'}`}>
                  <Icon name={q.icon} className="h-4 w-4" stroke={2.4} />
                </span>
                <span className="font-display text-[0.92rem] font-extrabold leading-tight">{q.label}</span>
              </li>
            ))}
          </ul>
        </RevealOnView>

        {/* Friday's review */}
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-lg:grid-cols-1 items-center gap-14 max-lg:gap-10">
          <RevealOnView from="left" delay={100}>
            <FridayReview />
          </RevealOnView>
          <RevealOnView delay={180}>
            <p className={BODY_LIGHT}>
              Imagine Friday&rsquo;s review turns up nine inquiries for the kind of work you want, and four came in after the last person left the office. Before we
              recommend buying more leads, we&rsquo;d ask whether someone can take those calls or whether the ads should run earlier. If the calls are getting answered,
              the jobs are profitable, and there&rsquo;s room on the schedule, then we have a reason to increase the budget.
            </p>
            <div aria-hidden className="mt-6 flex flex-wrap items-center gap-2">
              {RAISE.map((r, i) => (
                <span key={r} style={{ animationDelay: `${i * 1.5}s` }} className={`${fx.cycle} flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-1.5 font-display text-[0.78rem] font-extrabold ring-1 ring-inset ring-white/12`}>
                  <Icon name="check" className="h-3.5 w-3.5 text-brand-orange" stroke={3} />
                  {r}
                </span>
              ))}
              <Icon name="arrow" className={`h-4 w-4 text-brand-orange ${fx.nudge}`} stroke={2.6} />
              <span className={`rounded-full bg-brand-orange px-3 py-1.5 font-display text-[0.78rem] font-extrabold text-brand-navy ${fx.pulse}`}>Increase the Budget</span>
            </div>
          </RevealOnView>
        </div>

        {/* the number on your report */}
        <RevealOnView delay={100} className="mt-12 grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] max-lg:grid-cols-1 items-center gap-12 max-lg:gap-8 rounded-[26px] bg-white/[0.05] p-8 ring-1 ring-inset ring-white/12">
          <p className={BODY_LIGHT}>
            <span className="font-display text-[1.2rem] font-extrabold leading-snug text-white">The number we&rsquo;d want on your report is what you spent to book a job.</span>{' '}
            Say eight charged leads cost $400 after credits. That&rsquo;s $50 a lead. If two jobs booked, the ad cost was $200 per booked job.{' '}
            <span className="font-semibold text-brand-orange">Your margins tell us whether you&rsquo;d gladly pay that again.</span>
          </p>
          <div aria-hidden className="grid grid-cols-[1fr_auto_1fr_auto_1.1fr] items-stretch gap-2.5 max-md:grid-cols-[1fr_auto_1fr] max-md:[&>*:nth-child(4)]:col-start-2 max-md:[&>*:nth-child(5)]:col-span-3">
            <SumCell value="$400" label="8 Charged Leads, After Credits" />
            <span className="grid place-items-center font-display text-[1.3rem] font-extrabold text-brand-orange">÷</span>
            <SumCell value="2" label="Jobs Booked" />
            <span className="grid place-items-center font-display text-[1.3rem] font-extrabold text-brand-orange">=</span>
            <SumCell value="$200" label="Per Booked Job" accent />
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ closing */

function BookThisWeek() {
  return (
    <section className="relative isolate aspect-[1946/808] max-lg:aspect-auto w-full overflow-hidden text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: `url('${IMG}/summit-cta-bg-new.webp')` }} />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(48%_34%_at_50%_0%,rgba(23,55,106,0.55)_0%,rgba(23,55,106,0)_100%),linear-gradient(90deg,rgba(14,40,80,0.94)_0%,rgba(23,55,106,0.86)_30%,rgba(23,55,106,0.4)_46%,rgba(23,55,106,0)_60%)] max-lg:bg-[linear-gradient(180deg,rgba(14,40,80,0.9)_0%,rgba(23,55,106,0.84)_100%)]"
      />
      <div className="absolute left-[8%] top-1/2 w-[32%] -translate-y-1/2 max-lg:static max-lg:mx-auto max-lg:w-auto max-lg:max-w-[640px] max-lg:translate-y-0 max-lg:px-8 max-lg:py-20 max-md:px-5 max-md:py-16">
        <RevealOnView from="left">
          <h2 className="whitespace-nowrap font-display text-[2.5vw] max-lg:text-[clamp(1.9rem,5.6vw,2.7rem)] max-md:whitespace-normal font-extrabold leading-[1.12] tracking-[-0.025em] [text-shadow:0_0.2vw_1.2vw_rgba(6,22,48,0.35)]">
            What Could Your Team{' '}
            <br />
            <span className="text-brand-orange">Book This Week?</span>
          </h2>
          <p className="mt-5 font-display text-[1.05rem] font-bold leading-snug text-white">
            Tell us which jobs you want, where you want them, and who picks up when a customer calls.
          </p>
          <p className="mt-4 font-sans text-[1rem] leading-[1.65] text-paper/85">
            Already running Local Services Ads? Bring a handful of recent leads.{' '}
            <span className="font-semibold text-white">
              The ones you&rsquo;d pay for again and the ones you wish you could send back are both worth looking at.
            </span>
          </p>
          <div className="mt-7">
            <BrandButton href={CONTACT} icon="up-right">
              Let&rsquo;s Talk
            </BrandButton>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}

export default function LocalServicesAdsPage() {
  return (
    <>
      <SmoothScroll />
      <FloatingHeader standalone />
      <main className="bg-white font-sans text-brand-ink">
        <Banner />
        <Intro />
        <FollowMoney />
        <AfterStorm />
        <Eligibility />
        <WhichCalls />
        <PaidLead />
        <EachWeek />
        <BookThisWeek />
      </main>
      <Footer />
    </>
  );
}
