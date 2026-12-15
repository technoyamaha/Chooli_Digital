import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import { BrandButton } from '@/components/ui/BrandButton';
import { FloatingHeader } from '@/components/ui/FloatingHeader';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { Footer } from '@/components/sections/Footer';
import { CountUp } from '@/components/service/CountUp';
import { RevealOnView } from '@/components/service/RevealOnView';
import { SummitBanner } from '@/components/service/SummitBanner';
import { LINKS } from '@/lib/animation/config';
import fx from './paid-ads.module.css';

/**
 * Service page: Paid Ads (desktop only), at /homepage-v2/paid-ads/ (copy-export.mjs puts it in the
 * paid-ads/ folder). Its final home is /paid-ads, the parent of the Google Ads, Local Services Ads
 * and Facebook & Instagram pages.
 * Copy: Chooli_Paid_Ads_Page_Copy-2.pdf, word for word (no added copy). Page title = H1, the five
 * section headings = H2s in order, the four channel headings = H3s. "organic search" opens /seo,
 * "E-Commerce Management" opens /e-commerce, the Google Ads section opens /paid-ads/google-ads, and
 * both "Let's Talk" buttons open /contact.
 * The look is the SEO, Meta Ads and Google Ads pages': the same banner, Montserrat 800 headings with
 * an orange second line, white brand cards and navy panels. Each picture acts out the copy's own
 * example (the three openings next week, the scratch-off and the 401(k), the CNC searches, the
 * 40 phone leads, the $800 budget). Words inside the pictures are the client's own phrases.
 */

const URL = `${LINKS.site}/homepage-v2/paid-ads/`;
const TITLE = 'Paid Ads Management in Louisville & Southern Indiana | Chooli';
const DESCRIPTION =
  'Chooli manages Google, Meta, Local Services, and e-commerce ads for Louisville and Southern Indiana businesses. Track which ads bring qualified leads and sales.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL },
};

const IMG = '/homepage-v2/images';
const CONTACT = `${LINKS.site}/contact`;
const SEO = `${LINKS.site}/seo`;
const ECOMMERCE = `${LINKS.site}/e-commerce`;
const GOOGLE_ADS = `${LINKS.site}/paid-ads/google-ads`;
const LOCAL_ADS = `${LINKS.site}/paid-ads/local-services-ads`;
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
  | 'snow';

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
  snow: (
    <>
      <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
      <path d="m9.5 4.5 2.5 2 2.5-2M9.5 19.5l2.5-2 2.5 2" />
    </>
  ),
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

/** banner: the SEO page's (the homepage mountain, Gus on the cloud bank), laid out like the Meta Ads page */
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
              Paid Ads
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] max-lg:grid-cols-1 items-end gap-14 max-lg:gap-10">
          <h1 className="font-display text-[clamp(2.7rem,3.5vw,3.8rem)] max-md:text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-brand-navy">
            Paid Ads{' '}
            <br />
            Management in{' '}
            <br />
            <span className="text-brand-orange">
              Louisville &amp;{' '}
              <br />
              Southern Indiana
            </span>
          </h1>
          <div className="pb-1">
            <p className="font-sans text-[1.05rem] leading-[1.7] text-brand-ink/80">
              Got three openings on the install schedule next week? Somebody in Jeffersonville might be looking for a new furnace this afternoon.{' '}
              <span className="font-semibold text-brand-navy">With Google Ads, you can get in front of them while that opening is still worth filling.</span>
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

/* ------------------------------------------------------------------ intro: what you'd like to sell more of */

const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
/* three crews by five days; the three openings next week */
const OPEN = new Set(['0-2', '1-4', '2-1']);

/** the furnace search in Jeffersonville this afternoon, the ad's Call button, and the opening it fills on next week's install schedule */
function ScheduleCard() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const cx = (c: number) => 282 + c * 52;
  const cy = (r: number) => 118 + r * 52;
  return (
    <RevealOnView from="right" delay={150} className={`${CARD} p-5`}>
      <svg aria-hidden viewBox="0 0 560 320" className="block h-auto w-full" fill="none">
        {/* the phone */}
        <rect x="12" y="6" width="216" height="308" rx="32" fill="#17376a" />
        <rect x="20" y="14" width="200" height="292" rx="25" fill="#f7f9fc" />
        <rect x="96" y="22" width="48" height="6" rx="3" fill="#17376a" fillOpacity="0.2" />
        <rect x="32" y="40" width="176" height="34" rx="17" fill="#fff" stroke="#f5862a" strokeWidth="2" />
        <G name="search" x={44} y={49} size={16} color="#f5862a" stroke={2.6} />
        <text x="68" y="62" fontSize="13" fontWeight="600" fill="#17376a" className="font-sans">
          new furnace
        </text>
        <rect x="32" y="82" width="86" height="20" rx="10" fill="#e6eef6" />
        <G name="pin" x={38} y={86} size={12} color="#f5862a" stroke={2.6} />
        <text x="54" y="96" fontSize="8.5" fontWeight="800" fill="#17376a" className="font-display">
          Jeffersonville
        </text>
        <rect x="122" y="82" width="86" height="20" rx="10" fill="#e6eef6" />
        <G name="clock" x={128} y={86} size={12} color="#f5862a" stroke={2.6} />
        <text x="144" y="96" fontSize="8.5" fontWeight="800" fill="#17376a" className="font-display">
          This Afternoon
        </text>
        {/* the ad */}
        <rect x="32" y="114" width="176" height="104" rx="14" fill="#fff" stroke="#dbe7f2" />
        <rect x="44" y="126" width="22" height="14" rx="4" fill="#17376a" />
        <text x="55" y="136.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff" className="font-sans">
          Ad
        </text>
        <text x="74" y="137" fontSize="11" fontWeight="800" fill="#17376a" className="font-display">
          Google Ads
        </text>
        <rect x="44" y="150" width="150" height="6" rx="3" fill="#dbe7f2" />
        <rect x="44" y="162" width="108" height="6" rx="3" fill="#dbe7f2" />
        <rect x="44" y="178" width="152" height="28" rx="14" fill="#f5862a" />
        <G name="phone" x={96} y={185} size={14} color="#17376a" stroke={2.6} className={fx.ring} />
        <text x="116" y="196" fontSize="11" fontWeight="800" fill="#17376a" className="font-display">
          Call
        </text>
        {/* the results underneath */}
        {[230, 268].map((y) => (
          <g key={y}>
            <rect x="32" y={y} width="176" height="30" rx="10" fill="#fff" stroke="#e3ebf4" />
            <rect x="44" y={y + 9} width="110" height="5" rx="2.5" fill="#e3ebf4" />
            <rect x="44" y={y + 18} width="74" height="5" rx="2.5" fill="#eef3f9" />
          </g>
        ))}
        {/* the call, on its way to the opening */}
        <path d="M196 192 C 236 192, 250 160, 300 150 S 380 128, 404 136" stroke="#f5862a" strokeWidth="2.4" strokeLinecap="round" className={fx.flow} />
        {/* next week's install schedule */}
        <rect x="262" y="40" width="290" height="236" rx="20" fill="#fff" stroke="#e3ebf4" />
        <G name="calendar" x={280} y={56} size={18} color="#17376a" stroke={2.2} />
        <text x="304" y="70" fontSize="13" fontWeight="800" fill="#17376a" className="font-display">
          Install Schedule
        </text>
        <rect x="468" y="54" width="68" height="22" rx="11" fill="#f5862a" />
        <text x="502" y="69" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#17376a" className="font-display">
          Next Week
        </text>
        {days.map((d, c) => (
          <text key={d} x={cx(c) + 23.5} y="106" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#17376a" fillOpacity="0.45" className="font-sans">
            {d.toUpperCase()}
          </text>
        ))}
        {[0, 1, 2].map((r) =>
          days.map((d, c) => {
            const k = `${r}-${c}`;
            const filled = k === '0-2';
            const open = k === '1-4' || k === '2-1';
            return (
              <g key={k}>
                {filled ? (
                  <>
                    <rect x={cx(c)} y={cy(r)} width="47" height="44" rx="10" fill="#f5862a" />
                    <circle cx={cx(c) + 23.5} cy={cy(r) + 22} r="9" fill="#f5862a" className={fx.ping} />
                    <path d={`M${cx(c) + 16} ${cy(r) + 22}l5 5 10-11`} stroke="#17376a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                  </>
                ) : open ? (
                  <>
                    <rect x={cx(c) + 1} y={cy(r) + 1} width="45" height="42" rx="9" fill="rgba(245,134,42,0.07)" stroke="#f5862a" strokeWidth="1.8" strokeDasharray="4 4" />
                    <text x={cx(c) + 23.5} y={cy(r) + 26} textAnchor="middle" fontSize="9" fontWeight="800" fill="#f5862a" className="font-display">
                      OPEN
                    </text>
                  </>
                ) : (
                  <>
                    <rect x={cx(c)} y={cy(r)} width="47" height="44" rx="10" fill="#e6eef6" />
                    <rect x={cx(c) + 10} y={cy(r) + 15} width="27" height="5" rx="2.5" fill="#c4d5e6" />
                    <rect x={cx(c) + 10} y={cy(r) + 24} width="18" height="5" rx="2.5" fill="#d3e0ec" />
                  </>
                )}
              </g>
            );
          }),
        )}
        <text x="407" y="300" textAnchor="middle" fontSize="10" fontWeight="800" fill="#17376a" fillOpacity="0.55" className="font-display">
          Three Openings on the Install Schedule
        </text>
      </svg>
    </RevealOnView>
  );
}

function Intro() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7f9fc_100%)] pb-16 pt-24">
      <div className={`${WRAP} grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10`}>
        <div>
          <RevealOnView>
            <p className="font-display text-[clamp(2rem,2.5vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-brand-navy">
              Chooli Digital Marketing is based in <span className="text-brand-orange">Charlestown, Indiana.</span>
            </p>
            <p className={`${BODY} mt-6`}>
              We manage Google Ads, Local Services Ads, Facebook and Instagram ads, and e-commerce campaigns for businesses across Southern Indiana, Greater
              Louisville, and nationwide.
            </p>
          </RevealOnView>
          {/* the one question we start with */}
          <RevealOnView delay={150} className="mt-8 flex items-center gap-4 rounded-[20px] border-l-[3px] border-brand-orange bg-white px-6 py-5 shadow-[0_20px_40px_-30px_rgba(16,54,109,0.6)]">
            <span aria-hidden className={`grid h-11 w-11 shrink-0 place-items-center rounded-[14px] ${TILE_ORANGE}`}>
              <Icon name="chat" className="h-5 w-5" stroke={2.3} />
            </span>
            <p className="font-display text-[1.15rem] font-extrabold leading-snug text-brand-navy">
              First thing we want to know is what you&rsquo;d actually like to sell more of.
            </p>
          </RevealOnView>
        </div>
        <ScheduleCard />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ paid ads or SEO */

/** a plain partition between two light sections */
function Divider() {
  return (
    <div aria-hidden className={`${WRAP} relative flex items-center`}>
      <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(201,216,232,0),#c9d8e8_50%,rgba(201,216,232,0))]" />
      <span className="absolute left-1/2 h-[3px] w-16 -translate-x-1/2 rounded-full bg-brand-orange" />
    </div>
  );
}

/** the scratch-off: you know how you did before you get back to the truck */
function TicketArt() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[420px]">
      <div className="relative overflow-hidden rounded-[18px] bg-[linear-gradient(135deg,#ff9a45,#f5862a_55%,#e0661a)] p-5 text-brand-navy shadow-[0_24px_44px_-26px_rgba(224,102,26,0.9)]">
        <span className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-white" />
        <span className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-white" />
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-display text-[0.95rem] font-extrabold">
            <Icon name="ticket" className="h-5 w-5" stroke={2.3} />
            Paid Ads
          </span>
          <span className="font-sans text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/60">Scratch-Off</span>
        </div>
        <div className="relative mt-4 h-[78px] overflow-hidden rounded-[12px] bg-white">
          {/* what's underneath */}
          <div className="absolute inset-0 grid grid-cols-[auto_1fr] items-center gap-4 px-5">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-navy text-brand-orange">
              <Icon name="search" className="h-5 w-5" stroke={2.4} />
            </span>
            <span>
              <span className="block font-display text-[1.35rem] font-extrabold leading-none text-brand-navy">Today</span>
              <span className="mt-1 block font-sans text-[0.78rem] font-semibold text-brand-navy/55">Searching Today, Found Today</span>
            </span>
          </div>
          {/* the silver coating */}
          <div className={`absolute inset-0 grid place-items-center bg-[repeating-linear-gradient(135deg,#cfd8e2_0_8px,#bcc7d3_8px_16px)] ${fx.scratch}`}>
            <span className="font-display text-[0.8rem] font-extrabold uppercase tracking-[0.2em] text-brand-navy/50">Scratch Here</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** the 401(k): small, then forgotten, then a double take */
function GrowthArt() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[420px] rounded-[18px] bg-[#f7f9fc] p-5 ring-1 ring-inset ring-[#e3ebf4]">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-display text-[0.95rem] font-extrabold text-brand-navy">
          <Icon name="piggy" className="h-5 w-5 text-brand-sky" stroke={2.1} />
          SEO
        </span>
        <span className="font-sans text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/45">401(k)</span>
      </div>
      <svg viewBox="0 0 380 96" className="mt-2 block h-auto w-full" fill="none">
        {[24, 48, 72].map((y) => (
          <path key={y} d={`M0 ${y}H380`} stroke="#e3ebf4" strokeWidth="1" />
        ))}
        <path d="M6 88C70 86 120 84 170 80S250 66 290 46 350 14 374 8V96H6Z" fill="rgba(96,160,204,0.14)" />
        <path pathLength={1} className={fx.draw} d="M6 88C70 86 120 84 170 80S250 66 290 46 350 14 374 8" stroke="#60a0cc" strokeWidth="3" strokeLinecap="round" />
        <circle cx="70" cy="86" r="5" fill="#fff" stroke="#60a0cc" strokeWidth="2.5" />
        <circle cx="374" cy="8" r="6" fill="#f5862a" />
      </svg>
      <span className="absolute left-12 top-[58px] rounded-[10px] rounded-bl-[3px] bg-white px-2.5 py-1 font-display text-[0.72rem] font-extrabold text-brand-navy shadow-[0_8px_18px_-10px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#dbe7f2]">
        Seven Bucks?
      </span>
      <span className="absolute right-12 top-[44px] rounded-[10px] rounded-br-[3px] bg-brand-orange px-2.5 py-1 font-display text-[0.72rem] font-extrabold text-brand-navy shadow-[0_8px_18px_-10px_rgba(224,102,26,0.8)]">
        Double Take
      </span>
    </div>
  );
}

/** paid search for next week's openings, organic search building up for every winter's installs */
function SeasonArt() {
  const spikes = [40, 198, 262, 470];
  return (
    <svg aria-hidden viewBox="0 0 520 232" className="block h-auto w-full" fill="none">
      {[70, 330].map((x) => (
        <g key={x}>
          <rect x={x} y="18" width="112" height="158" rx="12" fill="rgba(96,160,204,0.12)" />
          <G name="snow" x={x + 12} y={26} size={16} color="#60a0cc" stroke={2.2} />
          <text x={x + 34} y="39" fontSize="10.5" fontWeight="800" fill="#60a0cc" className="font-display">
            Winter
          </text>
        </g>
      ))}
      <path d="M16 176H504" stroke="#c9d8e8" strokeWidth="1.5" />
      {/* organic search: slow to start, then it keeps paying */}
      <path d="M16 170C70 168 100 150 126 148S200 152 240 142 330 112 386 94 470 66 504 48V176H16Z" fill="rgba(96,160,204,0.12)" />
      <path pathLength={1} d="M16 170C70 168 100 150 126 148S200 152 240 142 330 112 386 94 470 66 504 48" stroke="#60a0cc" strokeWidth="3" strokeLinecap="round" className={fx.draw} />
      {/* paid search: a burst for each opening, gone when the spend stops */}
      {spikes.map((x) => (
        <rect key={x} x={x} y="130" width="12" height="46" rx="6" fill="#f5862a" />
      ))}
      <text x="204" y="120" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#f5862a" className="font-display">
        Next Week
      </text>
      <circle cx="504" cy="48" r="6" fill="#60a0cc" />
      <circle cx="504" cy="48" r="6" fill="#60a0cc" className={fx.ping} />
      <rect x="16" y="194" width="12" height="12" rx="4" fill="#f5862a" />
      <text x="34" y="204" fontSize="10.5" fontWeight="800" fill="#17376a" className="font-display">
        Paid Search · Openings Next Week
      </text>
      <path d="M16 220h12" stroke="#60a0cc" strokeWidth="3" strokeLinecap="round" />
      <text x="34" y="224" fontSize="10.5" fontWeight="800" fill="#17376a" className="font-display">
        Organic Search · Installations Every Winter
      </text>
    </svg>
  );
}

function PaidOrSeo() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f7f9fc_0%,#ffffff_40%)] pb-24">
      <Divider />
      <div className={`${WRAP} pt-16`}>
        <RevealOnView className="flex items-end gap-6">
          <Tile icon="ticket" tone={TILE_ORANGE} size="lg" />
          <Heading size="md" top="Paid Ads or SEO? Think" accent="Scratch-Off Ticket and 401(k)." />
        </RevealOnView>

        <div className="mt-12 grid grid-cols-2 max-md:grid-cols-1 gap-8">
          <RevealOnView delay={100} className={`${CARD} flex flex-col p-8`}>
            <TicketArt />
            <p className={`${BODY} mt-7`}>
              Buy a scratch-off at the gas station and you&rsquo;ll know how you did before you get back to the truck. Google Ads has some of that pay-to-play
              immediacy. Once the ad is running, someone searching today can find you today.{' '}
              <span className="font-semibold text-brand-navy">The click gets you a shot at the job. You still have to earn it.</span>
            </p>
          </RevealOnView>
          <RevealOnView delay={220} className={`${CARD} flex flex-col p-8`}>
            <GrowthArt />
            <p className={`${BODY} mt-7`}>
              SEO feels more like putting money in your 401(k). You keep contributing, check how much it&rsquo;s grown, and think, &ldquo;Seven bucks? What the
              heck.&rdquo; Then you keep at it, forget to check for a while, and one day you pull up the balance and do a double take.{' '}
              <span className="font-semibold text-brand-navy">
                A service page can build up that way, answering customers&rsquo; questions and bringing in work long after you first wrote it.
              </span>
            </p>
          </RevealOnView>
        </div>

        {/* back to the furnace crew */}
        <RevealOnView
          delay={100}
          className="mt-8 grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] max-lg:grid-cols-1 items-center gap-12 max-lg:gap-8 rounded-[28px] bg-[linear-gradient(120deg,#f7f9fc,#eef4fa)] p-10 max-md:p-6 ring-1 ring-inset ring-[#e3ebf4]"
        >
          <p className={BODY}>
            <span className="font-display text-[1.3rem] font-extrabold text-brand-navy">Back to that furnace crew.</span> Paid search makes sense for the openings
            you have next week. If installations are the work you want every winter, give those customers a good reason to find you through{' '}
            <a href={SEO} className="font-semibold text-brand-navy underline decoration-brand-orange decoration-2 underline-offset-4 transition-colors hover:text-brand-orange">
              organic search
            </a>
            , too. <Mark>Your schedule, your margins, and how far ahead you can plan all have a say in where the next dollar goes.</Mark>
          </p>
          <SeasonArt />
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ where should your ad budget go */

/** two CNC searches: one goes to a capabilities page with a place to send the drawing, the other is excluded */
function CncArt() {
  return (
    <svg viewBox="0 0 460 150" className="block h-auto w-full" fill="none">
      <rect x="0" y="14" width="228" height="30" rx="15" fill="#fff" stroke="#f5862a" strokeWidth="2" />
      <G name="search" x={12} y={21} size={16} color="#f5862a" stroke={2.6} />
      <text x="34" y="33" fontSize="10.5" fontWeight="600" fill="#17376a" className="font-sans">
        CNC machine shop near Louisville
      </text>
      <path d="M228 29H272" stroke="#f5862a" strokeWidth="2.2" strokeLinecap="round" className={fx.flow} />
      <rect x="0" y="104" width="228" height="30" rx="15" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
      <G name="search" x={12} y={111} size={16} color="rgba(255,255,255,0.4)" stroke={2.4} />
      <text x="34" y="123" fontSize="10.5" fontWeight="600" fill="rgba(255,255,255,0.5)" className="font-sans">
        CNC machinist jobs Louisville
      </text>
      <path d="M32 119.5H190" stroke="#f5862a" strokeOpacity="0.75" strokeWidth="1.4" />
      <path d="M228 119H262" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeDasharray="3 4" />
      <rect x="262" y="106" width="92" height="26" rx="13" fill="rgba(245,134,42,0.15)" stroke="#f5862a" strokeWidth="1.5" />
      <G name="minus" x={272} y={112} size={14} color="#f5862a" stroke={3} />
      <text x="290" y="123" fontSize="10" fontWeight="800" fill="#f5862a" className="font-display">
        Excluded
      </text>
      {/* the page the buyer lands on */}
      <rect x="272" y="0" width="188" height="96" rx="12" fill="#fff" />
      <text x="286" y="22" fontSize="10.5" fontWeight="800" fill="#17376a" className="font-display">
        Your Capabilities
      </text>
      {[286, 332, 378].map((x) => (
        <rect key={x} x={x} y="30" width="40" height="24" rx="5" fill="#e3ebf4" />
      ))}
      <rect x="286" y="62" width="160" height="26" rx="8" fill="rgba(245,134,42,0.12)" stroke="#f5862a" strokeWidth="1.4" strokeDasharray="4 3" />
      {/* the drawing */}
      <rect x="294" y="67" width="22" height="16" rx="2" fill="#fff" stroke="#17376a" strokeWidth="1.3" />
      <circle cx="300" cy="75" r="2.4" stroke="#17376a" strokeWidth="1.1" />
      <circle cx="310" cy="75" r="2.4" stroke="#17376a" strokeWidth="1.1" />
      <text x="324" y="79" fontSize="9.5" fontWeight="800" fill="#17376a" className="font-display">
        Send That Drawing
      </text>
    </svg>
  );
}

/** whole-house rewires on both sides of the river, small repair calls only in Clark County */
function AreasArt() {
  return (
    <svg viewBox="0 0 440 180" className="block h-auto w-full" fill="none">
      <defs>
        <pattern id="pa-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="440" height="180" fill="url(#pa-grid)" />
      <path d="M0 112C70 90 120 130 200 110S340 80 440 104" stroke="#60a0cc" strokeWidth="12" strokeLinecap="round" strokeOpacity="0.55" />
      <path d="M0 112C70 90 120 130 200 110S340 80 440 104" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="8 10" className={fx.flow} />
      {/* whole-house rewires: either side of the river */}
      <ellipse cx="220" cy="98" rx="196" ry="72" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.6" strokeDasharray="5 6" />
      {/* small repair calls: Clark County only */}
      <path d="M150 26L298 20L318 86C270 94 216 100 158 102Z" fill="rgba(245,134,42,0.22)" stroke="#f5862a" strokeWidth="2" strokeLinejoin="round" />
      <text x="234" y="44" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#f5862a" className="font-display">
        Clark County
      </text>
      <circle cx="226" cy="74" r="6" fill="#f5862a" />
      <circle cx="226" cy="74" r="6" fill="#f5862a" className={fx.ping} />
      <text x="226" y="64" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff" className="font-display">
        Jeffersonville
      </text>
      <text x="136" y="150" textAnchor="middle" fontSize="10" fontWeight="800" fill="rgba(255,255,255,0.55)" className="font-display">
        Louisville
      </text>
      <rect x="10" y="10" width="11" height="11" rx="3" fill="rgba(245,134,42,0.5)" stroke="#f5862a" />
      <text x="27" y="19.5" fontSize="9.5" fontWeight="800" fill="#fff" className="font-display">
        Small Repair Calls
      </text>
      <path d="M10 33h11" stroke="rgba(255,255,255,0.7)" strokeWidth="1.6" strokeDasharray="3 3" />
      <text x="27" y="36.5" fontSize="9.5" fontWeight="800" fill="#fff" className="font-display">
        Whole-House Rewires
      </text>
    </svg>
  );
}

/** the same deck, posted two ways: a finished deck gets "Nice deck."; the back steps turned into dinner for eight gets an estimate request */
function DeckArt() {
  return (
    <svg viewBox="0 0 440 180" className="block h-auto w-full" fill="none">
      {/* post one: a finished deck */}
      <rect x="0" y="0" width="200" height="180" rx="14" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.14)" />
      <circle cx="18" cy="17" r="7" fill="rgba(255,255,255,0.3)" />
      <rect x="31" y="14" width="58" height="6" rx="3" fill="rgba(255,255,255,0.25)" />
      <rect x="10" y="30" width="180" height="96" rx="8" fill="rgba(255,255,255,0.1)" />
      {[42, 54, 66, 78, 90, 102, 114].map((y) => (
        <path key={y} d={`M18 ${y}H182`} stroke="rgba(255,255,255,0.14)" strokeWidth="1.4" />
      ))}
      <rect x="44" y="66" width="112" height="24" rx="12" fill="rgba(23,55,106,0.85)" />
      <text x="100" y="82" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="rgba(255,255,255,0.8)" className="font-display">
        A Finished Deck
      </text>
      <G name="heart" x={12} y={140} size={16} color="rgba(255,255,255,0.55)" stroke={2.2} />
      <rect x="36" y="137" width="82" height="22" rx="11" fill="rgba(255,255,255,0.12)" />
      <text x="77" y="152" textAnchor="middle" fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.8)" className="font-sans">
        Nice deck.
      </text>
      {/* post two: the back steps, turned into dinner for eight */}
      <rect x="220" y="0" width="220" height="180" rx="14" fill="#fff" />
      <circle cx="238" cy="17" r="7" fill="#dbe7f2" />
      <rect x="251" y="14" width="58" height="6" rx="3" fill="#dbe7f2" />
      <rect x="230" y="30" width="200" height="96" rx="8" fill="#eef3f9" />
      <text x="280" y="46" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#17376a" fillOpacity="0.6" className="font-display">
        Awkward Back Steps
      </text>
      <path d="M244 116V104H260V92H276V80H292V68H312" stroke="#17376a" strokeOpacity="0.45" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M330 34V122" stroke="#c9d8e8" strokeWidth="1.4" strokeDasharray="3 4" />
      <circle cx="330" cy="80" r="10" fill="#f5862a" />
      <path d="M326 80h8m-3-3 3 3-3 3" stroke="#17376a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="382" y="46" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#17376a" className="font-display">
        Dinner for Eight
      </text>
      <rect x="356" y="72" width="52" height="20" rx="4" fill="#17376a" />
      {[362, 376, 390, 404].map((x) => (
        <g key={x}>
          <circle cx={x - 2} cy="63" r="5" fill="#f5862a" />
          <circle cx={x - 2} cy="101" r="5" fill="#f5862a" />
        </g>
      ))}
      <rect x="232" y="138" width="196" height="28" rx="14" fill="#f5862a" />
      <G name="form" x={262} y={145} size={14} color="#17376a" stroke={2.6} />
      <text x="282" y="156" fontSize="10.5" fontWeight="800" fill="#17376a" className="font-display">
        Asked for an Estimate
      </text>
    </svg>
  );
}

/** a best seller, less shipping, marketplace fees and the ad: what's left is the question */
function SellerArt() {
  const bars = [
    { label: 'Best Seller', top: 14, bottom: 112, fill: 'rgba(255,255,255,0.3)' },
    { label: 'Shipping', top: 14, bottom: 46, fill: 'rgba(255,255,255,0.16)' },
    { label: 'Marketplace Fees', top: 46, bottom: 78, fill: '#60a0cc' },
    { label: 'The Ad', top: 78, bottom: 102, fill: 'rgba(255,255,255,0.4)' },
    { label: 'What’s Left?', top: 102, bottom: 112, fill: '#f5862a' },
  ];
  const x = (i: number) => 8 + i * 86;
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-display text-[0.8rem] font-extrabold text-white">
          <Icon name="box" className="h-4 w-4 text-brand-orange" stroke={2.3} />
          Best Seller
        </span>
        <span className="flex gap-1">
          {['Shopify', 'Amazon', 'Walmart', 'eBay'].map((m) => (
            <span key={m} className="rounded-full bg-white/10 px-2 py-0.5 font-sans text-[0.62rem] font-bold text-white/70 ring-1 ring-inset ring-white/12">
              {m}
            </span>
          ))}
        </span>
      </div>
      <svg viewBox="0 0 440 132" className="mt-3 block h-auto w-full" fill="none">
        <path d="M0 112H440" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
        {bars.map((b, i) => (
          <g key={b.label}>
            <rect x={x(i)} y={b.top} width="66" height={b.bottom - b.top} rx="5" fill={b.fill} />
            {i > 0 && <path d={`M${x(i - 1) + 66} ${b.top}H${x(i)}`} stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" strokeDasharray="3 3" />}
            <text x={x(i) + 33} y="127" textAnchor="middle" fontSize="9" fontWeight="800" fill={i === 4 ? '#f5862a' : 'rgba(255,255,255,0.6)'} className="font-display">
              {b.label}
            </text>
          </g>
        ))}
        <text x={x(4) + 33} y="92" textAnchor="middle" fontSize="18" fontWeight="800" fill="#f5862a" className="font-display">
          ?
        </text>
      </svg>
      <div className="mt-1 flex items-center gap-1.5 font-display text-[0.7rem] font-extrabold text-white/55">
        <Icon name="check" className="h-3.5 w-3.5 text-brand-orange" stroke={3} />
        Margin · Inventory · Where the Order Happens
      </div>
    </div>
  );
}

const BUDGET: { title: string; href?: string; icon: IconName; tone: string; art: ReactNode; text: ReactNode }[] = [
  {
    title: 'Google Ads for People Already Looking',
    href: GOOGLE_ADS,
    icon: 'search',
    tone: TILE_ORANGE,
    art: <CncArt />,
    text: (
      <>
        &ldquo;CNC machine shop near Louisville&rdquo; and &ldquo;CNC machinist jobs Louisville&rdquo; share plenty of words. Only one sounds like somebody with a
        drawing to send you. With pay-per-click (PPC) management, we review the searches your ads appeared for, exclude terms that waste money, and write ads
        around the work you want to quote. When a buyer clicks, they should land on a page that shows your capabilities and gives them a way to send that drawing.
      </>
    ),
  },
  {
    title: 'Google Local Services Ads for Calls Worth Taking',
    href: LOCAL_ADS,
    icon: 'pin',
    tone: TILE_SKY,
    art: <AreasArt />,
    text: (
      <>
        For eligible service businesses, Local Services Ads can put a call or message within easy reach of someone ready to hire. We work through which jobs you
        take and where you&rsquo;ll go for them. A Jeffersonville contractor might want whole-house rewires on either side of the river and small repair calls
        only in Clark County. That&rsquo;s a better starting point for the budget than drawing a circle around the shop and hoping everybody inside it wants the
        same thing.
      </>
    ),
  },
  {
    title: 'Facebook and Instagram Ads for Things Worth Showing',
    icon: 'image',
    tone: TILE_SKY,
    art: <DeckArt />,
    text: (
      <>
        A photo of a finished deck gives somebody scrolling Instagram a second to think, &ldquo;Nice deck.&rdquo; Show how the builder turned a set of awkward back
        steps into a place where eight people can sit down for dinner, and now they&rsquo;re picturing their own backyard. We test the photos, videos, offers, and
        audiences against what you want people to do next. For that builder, the useful follow-up is how many homeowners asked for an estimate and what they wanted
        built.
      </>
    ),
  },
  {
    title: 'E-Commerce Advertising for Products Worth Promoting',
    icon: 'cart',
    tone: TILE_ORANGE,
    art: <SellerArt />,
    text: (
      <>
        A best seller can be a lousy product to advertise. Take out shipping, marketplace fees, and the cost of the ad, and sometimes the only thing you&rsquo;ve
        grown is the packing team&rsquo;s workload. We manage campaigns driving shoppers to Shopify stores and ads on Amazon, Walmart, and eBay. We look at margin,
        inventory, and where the order happens before recommending which products to back. Need help with the store or listings themselves? That&rsquo;s part of{' '}
        <a href={ECOMMERCE} className="font-semibold text-white underline decoration-brand-orange decoration-2 underline-offset-4 transition-colors hover:text-brand-orange">
          E-Commerce Management
        </a>
        .
      </>
    ),
  },
];

function BudgetGo() {
  return (
    <section className={`relative isolate overflow-hidden ${NAVY_PANEL} py-28 text-white`}>
      <span aria-hidden className="absolute -left-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.22),rgba(96,160,204,0)_65%)]" />
      <span aria-hidden className="absolute -bottom-48 -right-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.18),rgba(245,134,42,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView>
          <Heading light top="Where Should Your" accent="Ad Budget Go?" />
        </RevealOnView>
        <div className="mt-12 grid grid-cols-2 max-md:grid-cols-1 gap-6">
          {BUDGET.map((b, i) => (
            <RevealOnView key={b.title} as="article" delay={100 + (i % 2) * 120} className="flex flex-col rounded-[26px] bg-white/[0.06] p-7 ring-1 ring-inset ring-white/12">
              <div className="flex items-center gap-4">
                <span aria-hidden className={`grid h-12 w-12 shrink-0 place-items-center rounded-[14px] ${b.tone}`}>
                  <Icon name={b.icon} className="h-6 w-6" stroke={2.2} />
                </span>
                <h3 className="font-display text-[1.25rem] font-extrabold leading-snug">
                  {b.href ? (
                    <a href={b.href} className="group/link inline-flex items-center gap-2 transition-colors hover:text-brand-orange">
                      {b.title}
                      <Icon name="arrow" className="h-4 w-4 shrink-0 text-brand-orange transition-transform group-hover/link:translate-x-1" stroke={2.6} />
                    </a>
                  ) : (
                    b.title
                  )}
                </h3>
              </div>
              <div aria-hidden className="mt-6 rounded-[18px] bg-white/[0.06] p-4 ring-1 ring-inset ring-white/10">
                {b.art}
              </div>
              <p className="mt-6 font-sans text-[1.02rem] leading-[1.7] text-paper/80">{b.text}</p>
            </RevealOnView>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ what counts as a lead */

const LEADS: { tag: string; icon: IconName; take: 'yes' | 'no' | 'unknown' }[] = [
  { tag: 'Installation', icon: 'gear', take: 'yes' },
  { tag: 'Repair', icon: 'gear', take: 'no' },
  { tag: 'Voicemail After Five', icon: 'voicemail', take: 'unknown' },
  { tag: 'Installation', icon: 'gear', take: 'yes' },
  { tag: 'Repair', icon: 'gear', take: 'no' },
];

/** forty phone leads, and the question for whoever answered */
function FortyLeads() {
  return (
    <RevealOnView from="left" className={`group ${CARD} p-8`}>
      <div aria-hidden>
        <div className="flex items-end justify-between">
          <div>
            <span className="font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/45">Your Ad Report</span>
            <span className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-[3.4rem] font-extrabold leading-none tracking-[-0.04em] text-brand-navy">
                <CountUp value={40} />
              </span>
              <span className="font-display text-[1.05rem] font-extrabold text-brand-navy/60">Phone Leads</span>
            </span>
          </div>
          <span className="flex items-center gap-2 rounded-full bg-brand-orange/[0.12] px-3.5 py-1.5 font-display text-[0.78rem] font-extrabold text-brand-orange ring-1 ring-inset ring-brand-orange/40">
            <Icon name="phone" className="h-3.5 w-3.5" stroke={2.6} />A Good Month?
          </span>
        </div>
        <div className="mt-6 overflow-hidden rounded-[16px] ring-1 ring-inset ring-[#e3ebf4]">
          <div className="grid grid-cols-[1fr_auto] bg-[#f4f7fb] px-4 py-2.5 font-sans text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-brand-navy/50">
            <span>Phone Lead</span>
            <span>A Job You&rsquo;d Take?</span>
          </div>
          {LEADS.map((l, i) => (
            <div
              key={i}
              className="grid grid-cols-[1fr_auto] items-center border-t border-[#e3ebf4] px-4 py-2.5 transition-opacity duration-300 group-data-[reveal-state=armed]:opacity-0"
              style={{ transitionDelay: `${200 + i * 110}ms` }}
            >
              <span className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#eef3f9] text-brand-navy/60">
                  <Icon name={l.icon} className="h-3.5 w-3.5" stroke={2.3} />
                </span>
                <span className="font-display text-[0.86rem] font-extrabold text-brand-navy">{l.tag}</span>
              </span>
              <span
                style={{ animationDelay: `${i * 0.9}s` }}
                className={`${fx.cycle} grid h-7 w-7 place-items-center rounded-full font-display text-[0.85rem] font-extrabold ${
                  l.take === 'yes' ? 'bg-brand-orange text-brand-navy' : l.take === 'no' ? 'bg-brand-navy text-white' : 'bg-[#eef3f9] text-brand-navy/60'
                }`}
              >
                {l.take === 'yes' ? <Icon name="check" className="h-3.5 w-3.5" stroke={3} /> : l.take === 'no' ? <Icon name="x" className="h-3.5 w-3.5" stroke={3} /> : '?'}
              </span>
            </div>
          ))}
          <div className="border-t border-[#e3ebf4] px-4 py-2.5 font-display text-[0.8rem] font-extrabold text-brand-navy/45">+ 35 More Phone Leads</div>
        </div>
        <div className="mt-6 flex items-center gap-3 rounded-[14px] bg-brand-navy px-4 py-3 text-white">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-orange text-brand-navy">
            <Icon name="user" className="h-4 w-4" stroke={2.4} />
          </span>
          <span className="font-display text-[0.9rem] font-extrabold">The Person Who Answered the Phone</span>
          <span className={`ml-auto grid h-8 w-8 place-items-center rounded-full font-display text-[1.4rem] font-extrabold text-brand-orange ${fx.pulse}`}>?</span>
        </div>
      </div>
    </RevealOnView>
  );
}

/** repairs eating up an installation budget */
function BudgetBar() {
  return (
    <svg aria-hidden viewBox="0 0 300 50" className="block h-auto w-full" fill="none">
      <text x="0" y="11" fontSize="9.5" fontWeight="800" fill="#17376a" fillOpacity="0.55" className="font-display">
        Installation Budget
      </text>
      <rect x="0" y="20" width="300" height="26" rx="13" fill="#eef3f9" />
      <rect x="0" y="20" width="206" height="26" rx="13" fill="#17376a" />
      <text x="14" y="37" fontSize="10" fontWeight="800" fill="#fff" className="font-display">
        Repairs
      </text>
      <rect x="210" y="20" width="90" height="26" rx="13" fill="#f5862a" />
      <text x="255" y="37" textAnchor="middle" fontSize="10" fontWeight="800" fill="#17376a" className="font-display">
        Installations
      </text>
    </svg>
  );
}

/** qualified callers going to voicemail after five */
function AfterFiveArt() {
  return (
    <svg aria-hidden viewBox="0 0 300 50" className="block h-auto w-full" fill="none">
      <circle cx="22" cy="25" r="19" fill="#fff" stroke="#17376a" strokeWidth="2" />
      <path d="M22 25V12M22 25l7 9" stroke="#17376a" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="22" cy="25" r="2.4" fill="#f5862a" />
      <text x="50" y="30" fontSize="11" fontWeight="800" fill="#f5862a" className="font-display">
        After Five
      </text>
      {[126, 160, 194].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="25" r="13" fill="#eef3f9" />
          <G name="phone" x={x - 7} y={18} size={14} color="#17376a" stroke={2.3} className={fx.ring} />
          {i === 0 && <path d="M214 25H244" stroke="#f5862a" strokeWidth="2" strokeLinecap="round" className={fx.flow} />}
        </g>
      ))}
      <circle cx="268" cy="25" r="17" fill="#f5862a" />
      <G name="voicemail" x={258} y={15} size={20} color="#17376a" stroke={2.4} />
    </svg>
  );
}

const CONVERSIONS: { icon: IconName; label: string }[] = [
  { icon: 'mobile', label: 'Tapping a Phone Number' },
  { icon: 'phone', label: 'Getting Someone on the Line' },
  { icon: 'calendar', label: 'Booking an Estimate' },
];

function LeadReport() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-24">
      <span aria-hidden className="absolute -right-40 top-24 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.1),rgba(245,134,42,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView className="flex items-end gap-6">
          <Tile icon="phone" tone={TILE_NAVY} size="lg" />
          <Heading size="md" top="What Counts as a Lead" accent="in Your Ad Report?" />
        </RevealOnView>

        <div className="mt-12 grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <FortyLeads />
          <div>
            <RevealOnView delay={120} className="border-l-[3px] border-brand-orange/70 py-1 pl-8">
              <p className={BODY}>
                Let&rsquo;s say your report shows 40 phone leads. Before anybody calls that a good month, we&rsquo;ve got a question for the person who answered the
                phone. <Mark>How many wanted a job you&rsquo;d actually take?</Mark>
              </p>
            </RevealOnView>
            {/* three different things */}
            <RevealOnView delay={220} className="mt-8">
              <p className={BODY}>
                Before launch, we check what your account counts as a conversion. Tapping a phone number, getting someone on the line, and booking an estimate are
                three different things. We show you which of those we can measure and where we need your team to fill in the blanks.
              </p>
              <ol aria-hidden className="mt-6 grid grid-cols-3 max-md:grid-cols-1 gap-2.5">
                {CONVERSIONS.map((c, i) => (
                  <li
                    key={c.label}
                    style={{ animationDelay: `${i * 1.5}s` }}
                    className={`${fx.cycle} relative flex flex-col gap-3 rounded-[16px] p-4 ${i === 2 ? 'bg-brand-orange text-brand-navy' : 'bg-[#f7f9fc] text-brand-navy ring-1 ring-inset ring-[#e3ebf4]'}`}
                  >
                    {i > 0 && (
                      <span className="absolute -left-[15px] top-1/2 z-10 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-brand-navy text-brand-orange ring-4 ring-white">
                        <Icon name="chevron" className="h-3.5 w-3.5" stroke={3} />
                      </span>
                    )}
                    <span className={`grid h-9 w-9 place-items-center rounded-[11px] ${i === 2 ? 'bg-brand-navy text-brand-orange' : 'bg-white text-brand-navy ring-1 ring-inset ring-[#dbe7f2]'}`}>
                      <Icon name={c.icon} className="h-4 w-4" stroke={2.3} />
                    </span>
                    <span className="font-display text-[0.86rem] font-extrabold leading-tight">{c.label}</span>
                  </li>
                ))}
              </ol>
            </RevealOnView>
          </div>
        </div>

        {/* where the scratch-off comparison ends */}
        <RevealOnView delay={100} className="mt-14 overflow-hidden rounded-[28px] bg-[linear-gradient(120deg,#f7f9fc,#eef4fa)] ring-1 ring-inset ring-[#e3ebf4]">
          <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.1fr)_minmax(0,1.1fr)] max-lg:grid-cols-1 gap-6 p-8">
            <div className="flex flex-col justify-center">
              <span aria-hidden className={`grid h-11 w-11 place-items-center rounded-[14px] ${TILE_ORANGE}`}>
                <Icon name="ticket" className="h-5 w-5" stroke={2.2} />
              </span>
              <p className="mt-5 font-display text-[1.2rem] font-extrabold leading-snug text-brand-navy">
                That&rsquo;s where the scratch-off comparison ends. With an ad campaign, we can do something about what happened.
              </p>
            </div>
            <div className="rounded-[20px] bg-white p-6 shadow-[0_16px_34px_-26px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4]">
              <BudgetBar />
              <p className="mt-3 font-sans text-[1.02rem] leading-[1.65] text-brand-ink/80">
                If repairs keep eating up an installation budget, we review the searches, tighten the ad copy, and check the page people land on.
              </p>
              <span aria-hidden className="mt-4 flex flex-wrap gap-1.5">
                {[
                  { icon: 'search' as const, label: 'The Searches' },
                  { icon: 'pen' as const, label: 'The Ad Copy' },
                  { icon: 'page' as const, label: 'The Page' },
                ].map((c) => (
                  <Chip key={c.label} className="!bg-[#f4f7fb]">
                    <Icon name={c.icon} className="h-3.5 w-3.5 text-brand-orange" stroke={2.6} />
                    {c.label}
                  </Chip>
                ))}
              </span>
            </div>
            <div className="rounded-[20px] bg-white p-6 shadow-[0_16px_34px_-26px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4]">
              <AfterFiveArt />
              <p className="mt-3 font-sans text-[1.02rem] leading-[1.65] text-brand-ink/80">
                If qualified callers keep going to voicemail after five, the next conversation is about who can answer the phone.
              </p>
            </div>
          </div>
          <p className={`flex items-center gap-3 ${NAVY_PANEL} px-8 py-4 font-display text-[1.1rem] font-extrabold text-white`}>
            <Icon name="x" className="h-5 w-5 shrink-0 text-brand-orange" stroke={2.6} />
            Neither problem gets solved by buying more clicks.
          </p>
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ how much should you spend */

/** one line of the budget sum */
function SumRow({ a, op, b, result, label, last = false, step = 0 }: { a: string; op: string; b: string; result: string; label: string; last?: boolean; step?: number }) {
  return (
    <li
      style={{ animationDelay: `${step * 1.5}s` }}
      className={`${fx.cycle} grid grid-cols-[1fr_auto_1fr_auto_1.2fr] items-center gap-3 rounded-[16px] px-4 py-3.5 ${last ? 'bg-brand-orange text-brand-navy' : 'bg-[#f7f9fc] ring-1 ring-inset ring-[#e3ebf4]'}`}
    >
      <span className="font-display text-[0.92rem] font-extrabold leading-tight">{a}</span>
      <span className={`font-display text-[1.2rem] font-extrabold ${last ? 'text-brand-navy/60' : 'text-brand-orange'}`}>{op}</span>
      <span className="font-display text-[0.92rem] font-extrabold leading-tight">{b}</span>
      <span className={`font-display text-[1.2rem] font-extrabold ${last ? 'text-brand-navy/60' : 'text-brand-orange'}`}>=</span>
      <span className="text-right">
        <span className="block font-display text-[1.6rem] font-extrabold leading-none tracking-[-0.03em]">{result}</span>
        <span className={`mt-1 block font-display text-[0.72rem] font-extrabold ${last ? 'text-brand-navy/70' : 'text-brand-navy/50'}`}>{label}</span>
      </span>
    </li>
  );
}

/** the starting target and the test budget, worked through */
function BudgetSum() {
  return (
    <div aria-hidden className="rounded-[28px] bg-white p-7 text-brand-navy shadow-[0_40px_80px_-40px_rgba(4,16,36,0.9)]">
      <div className="flex items-center justify-between">
        <span className="font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/45">Starting Target</span>
        <Icon name="dollar" className="h-5 w-5 text-brand-orange" stroke={2.4} />
      </div>
      <ol className="mt-4 grid gap-2.5">
        <SumRow a="$200 to Book a Job" op="÷" b="1 in 4 Close" result="$50" label="Per Qualified Lead" />
        <SumRow step={1} a="4 More Booked Jobs" op="×" b="4 Leads Each" result="16" label="Qualified Leads" />
        <SumRow step={2} a="16 Qualified Leads" op="×" b="$50 Each" result="$800" label="Monthly Ad Budget to Test" last />
      </ol>
    </div>
  );
}

/** same spend, very different conversation */
function SameSpend() {
  const rows = [
    { jobs: 4, per: '$200', note: 'Right on Target', ok: true },
    { jobs: 2, per: '$400', note: 'Very Different Conversation', ok: false },
  ];
  return (
    <div aria-hidden className="group rounded-[28px] bg-white/[0.06] p-7 ring-1 ring-inset ring-white/12">
      <div className="flex items-center justify-between">
        <span className="font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-white/50">Same Spend</span>
        <Chip tone="navy" className="!bg-white/10">
          <Icon name="dollar" className="h-3.5 w-3.5 text-brand-orange" stroke={2.6} />
          $800 Spent
        </Chip>
      </div>
      <div className="mt-5 grid gap-3">
        {rows.map((r, i) => (
          <div
            key={r.jobs}
            style={{ animationDelay: `${i * 2.25}s` }}
            className={`${fx.cycle} grid grid-cols-[1fr_auto] items-center gap-4 rounded-[18px] p-4 ${r.ok ? 'bg-white text-brand-navy' : 'bg-white/[0.08] text-white ring-1 ring-inset ring-white/12'}`}>
            <div>
              <span className="flex items-center gap-2">
                <span className="flex gap-1">
                  {Array.from({ length: 4 }, (_, i) => (
                    <span
                      key={i}
                      className={`grid h-7 w-7 place-items-center rounded-[8px] ${
                        i < r.jobs ? 'bg-brand-orange text-brand-navy' : r.ok ? 'bg-[#eef3f9]' : 'bg-white/10'
                      }`}
                    >
                      {i < r.jobs && <Icon name="check" className="h-3.5 w-3.5" stroke={3} />}
                    </span>
                  ))}
                </span>
                <span className="font-display text-[0.95rem] font-extrabold">Book {r.jobs === 4 ? 'Four' : 'Two'} Jobs</span>
              </span>
              <span className={`mt-2 block font-display text-[0.8rem] font-extrabold ${r.ok ? 'text-brand-orange' : 'text-white/55'}`}>{r.note}</span>
            </div>
            <span className="text-right">
              <span className="block font-display text-[1.8rem] font-extrabold leading-none tracking-[-0.03em]">{r.per}</span>
              <span className={`mt-1 block font-display text-[0.72rem] font-extrabold ${r.ok ? 'text-brand-navy/50' : 'text-white/50'}`}>A Job</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HowMuch() {
  return (
    <section className={`relative isolate overflow-hidden ${NAVY_PANEL} py-28 text-white`}>
      <span aria-hidden className="absolute -right-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.2),rgba(245,134,42,0)_65%)]" />
      <span aria-hidden className="absolute -bottom-48 -left-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.2),rgba(96,160,204,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView>
          <Heading light top="How Much Should You" accent="Spend on Paid Ads?" />
        </RevealOnView>
        <div className="mt-12 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <RevealOnView delay={100}>
            <p className={BODY_LIGHT}>
              <span className="font-display text-[1.35rem] font-extrabold leading-snug text-white">Start with a number you probably know better than we do.</span>{' '}
              What can you afford to spend to win one customer? Say you can spend $200 in ad costs to book a job and you close one in four qualified leads. That gives
              us a starting target of $50 per qualified lead. Want four more booked jobs next month? At that close rate, you need about 16 qualified leads.{' '}
              <span className="font-semibold text-brand-orange">At $50 each, that gives us an $800 monthly ad budget to test.</span>
            </p>
          </RevealOnView>
          <RevealOnView delay={180} from="right">
            <BudgetSum />
          </RevealOnView>
        </div>
        <div className="mt-14 grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <RevealOnView delay={100} from="left">
            <SameSpend />
          </RevealOnView>
          <RevealOnView delay={180}>
            <p className={BODY_LIGHT}>
              Every part of that plan has a number we can check. We bring the ad spend and lead counts. You or your marketing manager tell us which leads qualified and
              which jobs booked. Spend $800 and book four jobs? That&rsquo;s $200 a job, right on target. Book two? That&rsquo;s $400 a job. Same spend, very different
              conversation. <span className="font-semibold text-white">That&rsquo;s how we validate the budget before we recommend spending another dollar.</span>
            </p>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ closing: a good month */

const GOOD_MONTH: { icon: IconName; text: string }[] = [
  { icon: 'calendar', text: 'Three more installs?' },
  { icon: 'form', text: 'A steady run of quote requests?' },
  { icon: 'box', text: 'More orders on a product you can actually make money shipping?' },
];

function GoodMonth() {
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
            What Would Make Next{' '}
            <br />
            <span className="text-brand-orange">Month a Good Month?</span>
          </h2>
          <ul className="mt-6 grid gap-2.5">
            {GOOD_MONTH.map((g) => (
              <li key={g.text} className="flex items-center gap-3.5">
                <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/12 text-brand-orange ring-1 ring-inset ring-white/20">
                  <Icon name={g.icon} className="h-4 w-4" stroke={2.4} />
                </span>
                <p className="font-display text-[1.02rem] font-bold leading-snug text-white">{g.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 font-sans text-[1rem] leading-[1.65] text-paper/85">
            Tell us what you&rsquo;re after, where your customers are, and what you&rsquo;ve already tried.{' '}
            <span className="font-semibold text-white">We&rsquo;ll help you figure out where paid ads fit.</span>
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

export default function PaidAdsPage() {
  return (
    <>
      <SmoothScroll />
      <FloatingHeader standalone />
      <main className="bg-white font-sans text-brand-ink">
        <Banner />
        <Intro />
        <PaidOrSeo />
        <BudgetGo />
        <LeadReport />
        <HowMuch />
        <GoodMonth />
      </main>
      <Footer />
    </>
  );
}
