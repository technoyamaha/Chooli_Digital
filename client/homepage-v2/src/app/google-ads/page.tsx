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
import fx from './google-ads.module.css';

/**
 * Service page: Google Ads Management (desktop only), at /homepage-v2/google-ads/ (copy-export.mjs
 * puts it in the google-ads/ folder). Its final home is /paid-ads/google-ads.
 * Copy: Chooli_Google_Ads_Page_Copy_v2.pdf, word for word (no added copy). Page title = H1, the six
 * section headings = H2s, in the copy's order. Both "Let's Talk" buttons open /contact, the Paid Ads
 * breadcrumb opens /paid-ads and "SEO strategy" opens /seo.
 * The look is the SEO and Meta Ads pages': the same Gus-in-the-clouds banner, Montserrat 800
 * headings with an orange second line, white brand cards, navy panels, and the homepage header and
 * footer. Each picture acts out the copy's own example (the fifth and the thirtieth, the floor and
 * the sander, eight requests against three, the size 12 shoes, the owner who asked us to ease up).
 * Words inside the pictures are the client's own phrases.
 */

const URL = `${LINKS.site}/homepage-v2/google-ads/`;
const TITLE = 'Google Ads Management in Louisville & Southern Indiana | Chooli';
const DESCRIPTION =
  'Chooli reviews Google Ads weekly for Louisville and Southern Indiana businesses. See which searches bring qualified leads and where your budget earns its keep.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL },
};

const IMG = '/homepage-v2/images';
const CONTACT = `${LINKS.site}/contact`;
const PAID_ADS = `${LINKS.site}/paid-ads`;
const SEO = `${LINKS.site}/seo`;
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
  | 'trend';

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
};

function Icon({ name, className = 'h-5 w-5', stroke = 2 }: { name: IconName; className?: string; stroke?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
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

/** banner: the SEO page's (the homepage mountain, Gus on the cloud bank), with this page's copy */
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
              Google Ads Management
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] max-lg:grid-cols-1 items-end gap-14 max-lg:gap-10">
          <h1 className="font-display text-[clamp(2.7rem,3.5vw,3.8rem)] max-md:text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-brand-navy">
            Google Ads{' '}
            <br />
            Management for{' '}
            <br />
            <span className="text-brand-orange">
              Louisville &amp;{' '}
              <br />
              Southern Indiana
            </span>
          </h1>
          <div className="pb-1">
            <p className="font-sans text-[1.05rem] leading-[1.7] text-brand-ink/80">
              If a campaign starts wasting money on the fifth of the month, the last thing you want is to find out on the thirtieth.{' '}
              <span className="font-semibold text-brand-navy">Google&rsquo;s been happy to run your card the whole time.</span>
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

/* ------------------------------------------------------------------ intro: every week, not on the thirtieth */

const DAYS = Array.from({ length: 30 }, (_, i) => i + 1);
const WASTE = 'bg-[repeating-linear-gradient(135deg,#f5862a_0_5px,#ffb06b_5px_10px)]';
const at = (day: number): CSSProperties => ({ left: `${((day - 0.5) / 30) * 100}%` });

/** one month of spend as thirty days: the waste starts on the fifth and runs until somebody looks */
function MonthRow({ label, until, weekly }: { label: string; until: number; weekly: boolean }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className={`grid h-8 w-8 place-items-center rounded-[10px] ${weekly ? 'bg-brand-orange text-brand-navy' : 'bg-[#eef3f9] text-brand-navy/60'}`}>
          <Icon name={weekly ? 'calendar' : 'clock'} className="h-4 w-4" stroke={2.3} />
        </span>
        <span className="font-display text-[1rem] font-extrabold text-brand-navy">{label}</span>
      </div>
      <div className="relative mt-9">
        {/* the weekly reviews */}
        {weekly &&
          [7, 14, 21, 28].map((d, i) => (
            <span key={d} className="absolute -top-8 -translate-x-1/2" style={at(d)}>
              <span
                className={`grid h-6 w-6 place-items-center rounded-full ${i === 0 ? 'bg-brand-navy text-brand-orange' : 'bg-white text-brand-navy ring-1 ring-inset ring-[#c9d8e8]'} transition-[opacity,transform] duration-500 group-data-[reveal-state=armed]:-translate-y-2 group-data-[reveal-state=armed]:opacity-0`}
                style={{ transitionDelay: `${1300 + i * 140}ms` }}
              >
                <Icon name="check" className="h-3.5 w-3.5" stroke={3} />
              </span>
            </span>
          ))}
        {!weekly && (
          <span className="absolute -top-8 -translate-x-1/2" style={at(30)}>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-navy text-brand-orange">
              <Icon name="eye" className="h-3.5 w-3.5" stroke={2.4} />
            </span>
          </span>
        )}
        <div className="grid grid-cols-[repeat(30,minmax(0,1fr))] gap-[3px]">
          {DAYS.map((d) => (
            <span
              key={d}
              className={`h-10 origin-bottom rounded-[4px] transition-[opacity,transform] duration-300 group-data-[reveal-state=armed]:scale-y-0 group-data-[reveal-state=armed]:opacity-0 ${
                d >= 5 && d <= until ? WASTE : 'bg-[#d5e4f1]'
              }`}
              style={{ transitionDelay: `${250 + d * 28}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/** the fifth to the thirtieth, against a review every week */
function MonthCard() {
  return (
    <RevealOnView from="right" delay={150} className={`group ${CARD} p-8`}>
      <div aria-hidden>
        <div className="flex items-center justify-between border-b border-[#e3ebf4] pb-5">
          <span className="font-sans text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/50">One Month of Ads</span>
          <span className="flex items-center gap-4 font-display text-[0.78rem] font-extrabold text-brand-navy">
            <span className="flex items-center gap-1.5">
              <span className={`h-3 w-5 rounded-[3px] ${WASTE}`} />
              Wasting Money
            </span>
            <span className="flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-brand-navy text-brand-orange">
                <Icon name="check" className="h-2.5 w-2.5" stroke={3.4} />
              </span>
              Weekly Review
            </span>
          </span>
        </div>
        <div className="mt-6 grid gap-9">
          <MonthRow label="Find Out on the Thirtieth" until={30} weekly={false} />
          <MonthRow label="Chooli Reviews Every Week" until={7} weekly />
        </div>
        {/* the days that matter */}
        <div className="relative mt-3 h-10">
          {[
            { d: 1, label: '1st', tone: 'text-brand-navy/40' },
            { d: 5, label: 'The Fifth', tone: 'text-brand-orange' },
            { d: 30, label: 'The Thirtieth', tone: 'text-brand-navy' },
          ].map((m) => (
            <span key={m.d} className={`absolute top-0 flex -translate-x-1/2 flex-col items-center gap-1 ${m.d === 30 ? '!-translate-x-[85%] items-end' : ''}`} style={at(m.d)}>
              <span className="h-2 w-px bg-current text-[#9fb3c8]" />
              <span className={`whitespace-nowrap font-display text-[0.78rem] font-extrabold ${m.tone}`}>{m.label}</span>
            </span>
          ))}
        </div>
      </div>
    </RevealOnView>
  );
}

/** "a booked estimate?": a week with one slot taken */
function EstimateArt() {
  return (
    <svg viewBox="0 0 220 96" className="block h-full w-full" fill="none">
      <rect x="16" y="10" width="188" height="76" rx="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)" />
      <rect x="16" y="10" width="188" height="18" rx="9" fill="rgba(255,255,255,0.1)" />
      {[0, 1, 2, 3, 4].map((c) =>
        [0, 1].map((r) => {
          const booked = c === 2 && r === 0;
          return (
            <rect
              key={`${c}-${r}`}
              x={26 + c * 35}
              y={36 + r * 24}
              width="29"
              height="18"
              rx="4"
              fill={booked ? '#f5862a' : 'rgba(255,255,255,0.1)'}
            />
          );
        }),
      )}
      <path d="M103 45l4 4 7-8" stroke="#17376a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** "a consultation?": two people talking it through */
function ConsultArt() {
  return (
    <svg viewBox="0 0 220 96" className="block h-full w-full" fill="none">
      {[
        { x: 46, tone: 'rgba(255,255,255,0.85)' },
        { x: 174, tone: '#f5862a' },
      ].map((p) => (
        <g key={p.x}>
          <circle cx={p.x} cy="44" r="11" fill={p.tone} />
          <path d={`M${p.x - 20} 84c2-14 10-22 20-22s18 8 20 22`} fill={p.tone} />
        </g>
      ))}
      <rect x="74" y="16" width="62" height="24" rx="12" fill="rgba(255,255,255,0.14)" />
      <path d="M84 40l-6 8 12-8" fill="rgba(255,255,255,0.14)" />
      <rect x="84" y="50" width="62" height="24" rx="12" fill="#f5862a" />
      <path d="M136 74l6 8-12-8" fill="#f5862a" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={95 + i * 10} cy="28" r="2.4" fill="#fff" />
      ))}
      <path d="M97 62h36" stroke="#17376a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** "an online order with enough margin left": the price, less what it costs to send, and what's left */
function MarginArt() {
  return (
    <svg viewBox="0 0 220 96" className="block h-full w-full" fill="none">
      <g transform="translate(16 22)">
        <path d="M22 2l20 10v22L22 44 2 34V12Z" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M2 12l20 10 20-10M22 22v22" stroke="rgba(255,255,255,0.5)" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      <rect x="74" y="46" width="44" height="16" rx="3" fill="rgba(255,255,255,0.3)" />
      <rect x="120" y="46" width="22" height="16" rx="3" fill="#60a0cc" />
      <rect x="144" y="46" width="14" height="16" rx="3" fill="rgba(255,255,255,0.16)" />
      <rect x="160" y="46" width="44" height="16" rx="3" fill="#f5862a" />
      <path d="M160 36v-6h44v6" stroke="#f5862a" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M74 72v6h84v-6" stroke="rgba(255,255,255,0.4)" strokeWidth="1.6" strokeLinejoin="round" />
      <text x="182" y="24" textAnchor="middle" fontSize="10" fontWeight="800" fill="#f5862a" className="font-display">
        Margin Left
      </text>
      <text x="116" y="92" textAnchor="middle" fontSize="9" fontWeight="700" fill="rgba(255,255,255,0.6)" className="font-display">
        Packing &amp; Shipping
      </text>
    </svg>
  );
}

const WORTH: { q: string; icon: IconName; art: ReactNode }[] = [
  { q: 'A booked estimate?', icon: 'calendar', art: <EstimateArt /> },
  { q: 'A consultation?', icon: 'chat', art: <ConsultArt /> },
  { q: 'An online order with enough margin left to make it worth packing?', icon: 'box', art: <MarginArt /> },
];

function Intro() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7f9fc_100%)] pb-24 pt-28">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <div>
            <RevealOnView>
              <p className="font-display text-[clamp(2rem,2.5vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-brand-navy">
                Chooli reviews your Google Ads campaigns <span className="text-brand-orange">every week.</span>
              </p>
            </RevealOnView>
            <RevealOnView delay={150}>
              <p className={`${BODY} mt-6`}>We look at what people searched, where the money went, and what happened after the click.</p>
            </RevealOnView>
            {/* the three things we look at, in the order they happen */}
            <RevealOnView delay={280} className="mt-8">
              <ol aria-hidden className="grid grid-cols-3 max-md:grid-cols-1 gap-3">
                {[
                  { icon: 'search' as const, label: 'What People Searched' },
                  { icon: 'dollar' as const, label: 'Where the Money Went' },
                  { icon: 'cursor' as const, label: 'After the Click' },
                ].map((s, i) => (
                  <li key={s.label} className="relative rounded-[18px] bg-white p-4 shadow-[0_18px_36px_-28px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4]">
                    {i > 0 && (
                      <span className="absolute -left-[15px] top-1/2 z-10 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-brand-orange text-brand-navy ring-4 ring-[#fbfcfe]">
                        <Icon name="chevron" className="h-3.5 w-3.5" stroke={3} />
                      </span>
                    )}
                    <span className={`grid h-10 w-10 place-items-center rounded-[12px] ${i === 2 ? TILE_ORANGE : i === 1 ? TILE_SKY : TILE_NAVY}`}>
                      <Icon name={s.icon} className="h-5 w-5" stroke={2.3} />
                    </span>
                    <span className="mt-3 block font-display text-[0.92rem] font-extrabold leading-snug text-brand-navy">{s.label}</span>
                  </li>
                ))}
              </ol>
            </RevealOnView>
          </div>
          <MonthCard />
        </div>

        {/* what makes a click worth paying for: the three answers, side by side */}
        <RevealOnView delay={100} className={`relative mt-20 grid grid-cols-[minmax(0,0.78fr)_minmax(0,2.22fr)] max-lg:grid-cols-1 overflow-hidden rounded-[28px] ${NAVY_PANEL} text-white shadow-[0_40px_80px_-44px_rgba(16,54,109,0.95)]`}>
          <span aria-hidden className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.28),rgba(245,134,42,0)_65%)]" />
          <div className="flex flex-col justify-center border-r border-white/10 p-10 max-md:p-6">
            <span aria-hidden className={`grid h-12 w-12 place-items-center rounded-[14px] ${TILE_ORANGE}`}>
              <Icon name="cursor" className="h-6 w-6" stroke={2.2} />
            </span>
            <p className="mt-6 font-display text-[1.55rem] font-extrabold leading-[1.25] tracking-[-0.02em]">
              First, we agree on what makes a click <span className="text-brand-orange">worth paying for.</span>
            </p>
          </div>
          <ul className="grid grid-cols-3 max-md:grid-cols-1">
            {WORTH.map((w, i) => (
              <li key={w.q} className={`flex flex-col p-7 ${i ? 'border-l border-white/10' : ''} ${i === 2 ? 'bg-white/[0.04]' : ''}`}>
                <div aria-hidden className="flex items-center gap-2 text-white/50">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white">
                    <Icon name="cursor" className="h-4 w-4" stroke={2.2} />
                  </span>
                  <span className="h-px flex-1 border-t-2 border-dashed border-white/20" />
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-orange text-brand-navy">
                    <Icon name={w.icon} className="h-4 w-4" stroke={2.4} />
                  </span>
                </div>
                <div aria-hidden className="mt-5 h-[104px] rounded-[16px] bg-white/[0.06] px-2 ring-1 ring-inset ring-white/10">
                  {w.art}
                </div>
                <p className="mt-5 font-display text-[1.08rem] font-extrabold leading-snug">{w.q}</p>
              </li>
            ))}
          </ul>
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ what are you paying Google for */

/** a plain partition between two light sections */
function Divider() {
  return (
    <div aria-hidden className={`${WRAP} relative flex items-center`}>
      <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(201,216,232,0),#c9d8e8_50%,rgba(201,216,232,0))]" />
      <span className="absolute left-1/2 h-[3px] w-16 -translate-x-1/2 rounded-full bg-brand-orange" />
    </div>
  );
}

const SEARCHERS = [
  { want: 'Wants Someone to Refinish It', q: 'refinish hardwood floors in Louisville', ok: true },
  { want: 'Wants a Sander to Rent', q: 'sander to rent', ok: false },
];

/** one floor, two searches: both clicks cost the same, only one turns into a booked estimate */
function SameFloor() {
  return (
    <RevealOnView from="right" delay={120} className={`group ${CARD} p-7`}>
      <div aria-hidden>
        {/* the floor they're both looking at */}
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2.5 rounded-full bg-brand-navy py-2 pl-2 pr-5 font-display text-[0.9rem] font-extrabold text-white shadow-[0_14px_28px_-16px_rgba(16,54,109,0.9)]">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-orange text-brand-navy">
              <Icon name="eye" className="h-4 w-4" stroke={2.4} />
            </span>
            The Same Scratched-Up Oak Floor
          </span>
        </div>
        <svg viewBox="0 0 400 34" preserveAspectRatio="none" className="block h-8 w-full" fill="none">
          <path d="M200 0C200 20 100 14 100 34" stroke="#f5862a" strokeWidth="2.4" className={fx.flow} vectorEffect="non-scaling-stroke" />
          <path d="M200 0C200 20 300 14 300 34" stroke="#c9d8e8" strokeWidth="2.4" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="grid grid-cols-2 max-md:grid-cols-1 gap-4">
          {SEARCHERS.map((s, i) => (
            <div
              key={s.q}
              className={`flex flex-col rounded-[20px] p-5 transition-[opacity,transform] duration-500 group-data-[reveal-state=armed]:translate-y-3 group-data-[reveal-state=armed]:opacity-0 ${
                s.ok ? 'bg-white shadow-[0_24px_44px_-28px_rgba(245,134,42,0.75)] ring-2 ring-inset ring-brand-orange' : 'bg-[#f7f9fc] ring-1 ring-inset ring-[#e3ebf4]'
              }`}
              style={{ transitionDelay: `${300 + i * 200}ms` }}
            >
              {/* who */}
              <div className="flex items-center gap-3">
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${s.ok ? 'bg-brand-navy text-white' : 'bg-[#e6eef6] text-brand-navy/55'}`}>
                  <Icon name="user" className="h-4 w-4" stroke={2.2} />
                </span>
                <span className={`font-display text-[0.9rem] font-extrabold leading-tight ${s.ok ? 'text-brand-navy' : 'text-brand-navy/55'}`}>{s.want}</span>
              </div>
              {/* what they search */}
              <span className={`mt-4 flex min-h-[64px] items-center gap-2.5 rounded-[14px] px-3.5 py-2.5 ring-1 ring-inset ${s.ok ? 'bg-[#f7f9fc] ring-[#dbe7f2]' : 'bg-white ring-[#e3ebf4]'}`}>
                <Icon name="search" className={`h-4 w-4 shrink-0 ${s.ok ? 'text-brand-orange' : 'text-brand-navy/35'}`} stroke={2.6} />
                <span className={`font-sans text-[0.92rem] font-medium leading-snug ${s.ok ? 'text-brand-navy' : 'text-brand-navy/55'}`}>{s.q}</span>
              </span>
              {/* the same click on your ad */}
              <span className="mt-3 flex items-center gap-2.5 rounded-[14px] bg-white px-3.5 py-3 ring-1 ring-inset ring-[#e3ebf4]">
                <span className="rounded-[5px] bg-brand-navy px-1.5 py-0.5 font-sans text-[0.62rem] font-extrabold text-white">Ad</span>
                <span className="h-2 flex-1 rounded-full bg-[#e3ebf4]" />
                <Icon name="cursor" className="h-4 w-4 shrink-0 text-brand-navy" stroke={2.2} />
                <span className="flex items-center gap-0.5 rounded-full bg-[#eef3f9] px-2 py-0.5 font-display text-[0.7rem] font-extrabold text-brand-navy">
                  <Icon name="dollar" className="h-3 w-3" stroke={2.8} />
                  Click
                </span>
              </span>
              <span className={`mx-auto my-2 ${s.ok ? 'text-brand-orange' : 'text-[#c9d8e8]'}`}>
                <Icon name="chevron" className="h-5 w-5 rotate-90" stroke={3} />
              </span>
              {/* what it turns into */}
              {s.ok ? (
                <span className="flex items-center gap-3 rounded-[14px] bg-brand-orange px-3.5 py-3 text-brand-navy">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-brand-navy text-brand-orange">
                    <Icon name="calendar" className="h-4 w-4" stroke={2.4} />
                  </span>
                  <span className="font-display text-[0.9rem] font-extrabold leading-tight">A Booked Estimate</span>
                  <Icon name="check" className="ml-auto h-5 w-5" stroke={3} />
                </span>
              ) : (
                <span className="flex items-center gap-3 rounded-[14px] bg-white px-3.5 py-3 text-brand-navy/50 ring-1 ring-inset ring-[#e3ebf4]">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[#eef3f9]">
                    <Icon name="x" className="h-4 w-4" stroke={2.6} />
                  </span>
                  <span className="font-display text-[0.9rem] font-extrabold leading-tight">Rental Search</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </RevealOnView>
  );
}

const TERMS = [
  { term: 'refinish hardwood floors in Louisville', w: 82, rental: false },
  { term: 'sander to rent', w: 58, rental: true },
  { term: 'hardwood floor refinishing', w: 66, rental: false },
  { term: 'floor sander rental', w: 44, rental: true },
];

/** the search terms behind the ads, with the rental searches filtered out as negative keywords */
function SearchTermsArt() {
  return (
    <div aria-hidden className="relative overflow-hidden rounded-[18px] bg-[#f7f9fc] p-5 ring-1 ring-inset ring-[#e3ebf4]">
      <span className={`pointer-events-none absolute inset-x-5 top-12 h-8 rounded-[10px] bg-brand-orange/[0.08] ${fx.scan}`} style={{ '--scan': '140px' } as CSSProperties} />
      <div className="flex justify-between px-1 font-sans text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/45">
        <span>Search Terms</span>
        <span>Spend</span>
      </div>
      <ul className="relative mt-3 grid gap-2">
        {TERMS.map((t) => (
          <li key={t.term} className={`grid grid-cols-[18px_minmax(0,1fr)_88px] items-center gap-3 rounded-[10px] px-2 py-1.5 ${t.rental ? 'bg-white/60' : 'bg-white'}`}>
            <span className={`grid h-[18px] w-[18px] place-items-center rounded-[5px] ${t.rental ? 'bg-brand-orange text-brand-navy' : 'bg-brand-navy text-white'}`}>
              <Icon name={t.rental ? 'minus' : 'check'} className="h-3 w-3" stroke={3.4} />
            </span>
            <span className={`truncate font-sans text-[0.86rem] font-medium ${t.rental ? 'text-brand-navy/45 line-through decoration-brand-orange decoration-2' : 'text-brand-navy'}`}>{t.term}</span>
            <span className="h-2 rounded-full bg-[#e3ebf4]">
              <span className={`block h-full rounded-full ${t.rental ? 'bg-brand-orange/60' : 'bg-brand-sky'}`} style={{ width: `${t.w}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-2 rounded-[12px] bg-brand-navy px-3 py-2.5">
        <Icon name="filter" className="h-4 w-4 text-brand-orange" stroke={2.3} />
        <span className="font-display text-[0.78rem] font-extrabold text-white">Negative Keywords</span>
        <span className="ml-auto flex gap-1.5">
          {['rent', 'rental'].map((k) => (
            <span key={k} className="rounded-full bg-white/12 px-2.5 py-0.5 font-sans text-[0.78rem] font-semibold text-white">
              &minus; {k}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

/* the counties: a 5 x 3 patchwork, the service area two of them; the inquiry two counties outside */
const CX = [
  [0, 64, 130, 190, 256, 320],
  [0, 60, 126, 196, 252, 320],
  [0, 66, 132, 188, 258, 320],
  [0, 64, 128, 192, 256, 320],
];
const CY = [0, 58, 120, 180];
const CJ = [
  [0, 0, 0, 0, 0, 0],
  [0, -6, 4, -4, 2, -2],
  [0, -4, 4, -2, 6, 0],
  [0, 0, 0, 0, 0, 0],
];
const pt = (r: number, c: number) => [CX[r][c], CY[r] + CJ[r][c]] as const;
const county = (r: number, c: number) => [pt(r, c), pt(r, c + 1), pt(r + 1, c + 1), pt(r + 1, c)];
const centre = (r: number, c: number) => {
  const p = county(r, c);
  return [p.reduce((s, q) => s + q[0], 0) / 4, p.reduce((s, q) => s + q[1], 0) / 4] as const;
};

function CountiesArt() {
  const area = new Set(['1-0', '1-1', '0-1', '2-1']);
  const [lx, ly] = centre(1, 1);
  const [ax, ay] = centre(1, 2);
  const [bx, by] = centre(1, 3);
  return (
    <div aria-hidden className="relative overflow-hidden rounded-[18px] bg-[#eef4fa] ring-1 ring-inset ring-[#e3ebf4]">
      <svg viewBox="0 0 320 180" className="block h-auto w-full" fill="none">
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3, 4].map((c) => {
            const inArea = area.has(`${r}-${c}`);
            return (
              <polygon
                key={`${r}-${c}`}
                points={county(r, c)
                  .map((q) => q.join(','))
                  .join(' ')}
                fill={inArea ? 'rgba(245,134,42,0.16)' : '#f7fafd'}
                stroke="#c9d8e8"
                strokeWidth="1.2"
              />
            );
          }),
        )}
        <path d="M-4 30C50 60 90 18 150 44s110 2 174 30" stroke="#9cc4e2" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
        {/* the trip out: one county, then two */}
        <path d={`M${lx} ${ly}L${bx} ${by}`} stroke="#9fb3c8" strokeWidth="1.8" strokeDasharray="4 5" className={fx.flow} />
        {[
          { x: ax, y: ay, n: '1' },
          { x: bx, y: by + 26, n: '2' },
        ].map((b) => (
          <g key={b.n}>
            <circle cx={b.x} cy={b.y + (b.n === '1' ? 22 : 0)} r="9" fill="#fff" stroke="#c9d8e8" />
            <text x={b.x} y={b.y + (b.n === '1' ? 22 : 0) + 3.5} textAnchor="middle" fontSize="10" fontWeight="800" fill="#17376a" className="font-display">
              {b.n}
            </text>
          </g>
        ))}
        {/* inquiries inside the service area */}
        {[
          [lx + 34, ly + 8],
          [lx + 18, ly + 22],
          [lx - 44, ly + 30],
          [lx + 6, ly - 46],
          [lx - 6, ly + 66],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill="#17376a" stroke="#fff" strokeWidth="1.6" />
        ))}
        <circle cx={lx} cy={ly} r="6" fill="#f5862a" />
        <circle cx={lx} cy={ly} r="6" fill="#f5862a" className={fx.ping} />
        <text x={lx} y={ly - 12} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#17376a" className="font-display">
          Louisville
        </text>
        {/* the one from two counties out */}
        <g>
          <circle cx={bx} cy={by} r="10" fill="#fff" stroke="#f5862a" strokeWidth="2" />
          <path d={`M${bx - 4} ${by - 4}l8 8M${bx + 4} ${by - 4}l-8 8`} stroke="#f5862a" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>
      <span className="absolute bottom-3 left-3">
        <Chip tone="orange">
          <Icon name="pin" className="h-3.5 w-3.5" stroke={2.6} />
          Your Service Area
        </Chip>
      </span>
      <span className="absolute right-3 top-3">
        <Chip>Two Counties Outside</Chip>
      </span>
    </div>
  );
}

function PayingFor() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f7f9fc_0%,#ffffff_40%)] pb-28">
      <Divider />
      <div className={`${WRAP} pt-20`}>
        <RevealOnView className="flex items-end gap-6">
          <Tile icon="search" tone={TILE_ORANGE} size="lg" />
          <Heading size="md" top="What Are You Actually" accent="Paying Google For?" />
        </RevealOnView>
        <div className="mt-12 grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] max-lg:grid-cols-1 items-center gap-14 max-lg:gap-10">
          <RevealOnView delay={100}>
            <p className={BODY}>
              Say you refinish hardwood floors in Louisville. Two people are staring at the same scratched-up oak floor. One searches for someone to refinish it. The
              other searches for a sander to rent. <Mark>Which click would you pay for?</Mark>
            </p>
          </RevealOnView>
          <SameFloor />
        </div>

        <div className="mt-16 grid grid-cols-2 max-md:grid-cols-1 gap-8">
          <RevealOnView delay={100} className={`${CARD} p-7`}>
            <SearchTermsArt />
            <p className={`${BODY} mt-6`}>
              <span className="font-semibold text-brand-navy">That&rsquo;s why we read the search terms behind your ads.</span> If rental searches are eating into
              the budget, we add negative keywords to help filter them out.
            </p>
          </RevealOnView>
          <RevealOnView delay={220} className={`${CARD} p-7`}>
            <CountiesArt />
            <p className={`${BODY} mt-6`}>
              <span className="font-semibold text-brand-navy">We also check where inquiries come from.</span> Even the perfect refinishing job loses some appeal
              when it&rsquo;s two counties outside your service area.
            </p>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ what changes after a weekly review */

/** one estimate request */
function Req({ tone }: { tone: 'plain' | 'dropped' | 'booked' }) {
  const look = {
    plain: 'bg-[#eef3f9] text-brand-navy ring-1 ring-inset ring-[#dbe7f2]',
    dropped: 'bg-[#f4f6f9] text-brand-navy/25 ring-1 ring-inset ring-[#e8edf3]',
    booked: 'bg-brand-orange text-brand-navy',
  }[tone];
  return (
    <span className={`relative grid h-9 w-8 place-items-center rounded-[8px] ${look}`}>
      <Icon name={tone === 'booked' ? 'check' : 'form'} className="h-4 w-4" stroke={tone === 'booked' ? 3 : 2} />
      {tone === 'dropped' && <span className="absolute inset-x-1 top-1/2 h-[2px] -rotate-[35deg] rounded-full bg-brand-orange/70" />}
    </span>
  );
}

/** eight requests against three, then what you tell us, then where the next dollar goes */
function ReviewBoard() {
  const rows = [
    { name: 'Campaign One', before: 8, after: [...Array(6).fill('dropped'), 'plain', 'plain'] as ('dropped' | 'plain' | 'booked')[], note: 'Six Wanted a Service You Dropped' },
    { name: 'Campaign Two', before: 3, after: ['booked', 'booked', 'booked'] as ('dropped' | 'plain' | 'booked')[], note: 'All Three Booked' },
  ];
  return (
    <div aria-hidden className="group rounded-[28px] bg-white p-8 text-brand-navy shadow-[0_40px_80px_-40px_rgba(4,16,36,0.9)]">
      <div className="grid grid-cols-[minmax(0,1fr)_52px_minmax(0,1.1fr)] items-end gap-x-4 font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/45">
        <span>Estimate Requests</span>
        <span />
        <span>After You Tell Us</span>
      </div>
      <div className="mt-4 grid gap-4">
        {rows.map((r, ri) => (
          <div key={r.name} className={`rounded-[18px] p-4 ring-1 ring-inset ${ri ? 'bg-brand-orange/[0.06] ring-brand-orange/30' : 'bg-[#f7f9fc] ring-[#e3ebf4]'}`}>
            <div className="flex items-center justify-between">
              <span className="font-display text-[0.95rem] font-extrabold">{r.name}</span>
              {ri === 0 && (
                <Chip className="!px-2.5 !py-0.5 !text-[0.7rem]">
                  <Icon name="trend" className="h-3 w-3 text-brand-orange" stroke={2.8} />
                  Looks Like the First One Won
                </Chip>
              )}
            </div>
            <div className="mt-3 grid grid-cols-[minmax(0,1fr)_52px_minmax(0,1.1fr)] items-center gap-x-4">
              <div className="flex items-center gap-3">
                <span className="w-9 font-display text-[2rem] font-extrabold leading-none tracking-[-0.04em]">
                  <CountUp value={r.before} duration={900} />
                </span>
                <span className="flex flex-wrap gap-1">
                  {Array.from({ length: r.before }, (_, i) => (
                    <Req key={i} tone="plain" />
                  ))}
                </span>
              </div>
              <span className="grid h-9 w-9 place-items-center justify-self-center rounded-full bg-brand-navy text-brand-orange">
                <Icon name="arrow" className="h-4 w-4" stroke={2.6} />
              </span>
              <div>
                <span className="flex flex-wrap gap-1">
                  {r.after.map((t, i) => (
                    <span
                      key={i}
                      className="transition-[opacity,transform] duration-500 group-data-[reveal-state=armed]:scale-75 group-data-[reveal-state=armed]:opacity-0"
                      style={{ transitionDelay: `${700 + i * 90 + ri * 500}ms` }}
                    >
                      <Req tone={t} />
                    </span>
                  ))}
                </span>
                <span className={`mt-2 block font-display text-[0.8rem] font-extrabold ${ri ? 'text-brand-orange' : 'text-brand-navy/55'}`}>{r.note}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* the next dollar */}
      <div className="mt-6 flex items-center gap-4 rounded-[16px] bg-brand-navy px-5 py-4 text-white">
        <span className="font-display text-[0.95rem] font-extrabold">The Next Dollar</span>
        <span className="relative h-9 w-[200px] shrink-0">
          <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/25" />
          <span className={`absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full bg-brand-orange text-brand-navy ${fx.drift}`} style={{ '--drift': '164px' } as CSSProperties}>
            <Icon name="dollar" className="h-4 w-4" stroke={2.6} />
          </span>
        </span>
        <span className="ml-auto">
          <Chip tone="orange">Campaign Two</Chip>
        </span>
      </div>
    </div>
  );
}

/** "sometimes we cut waste right away": the wasted slice of the budget, snipped off */
function CutArt() {
  return (
    <svg viewBox="0 0 220 64" className="block h-auto w-full" fill="none">
      <rect x="6" y="24" width="120" height="18" rx="5" fill="rgba(255,255,255,0.22)" />
      <g className="transition-transform duration-700 group-data-[reveal-state=shown]:translate-x-[18px] group-data-[reveal-state=shown]:-translate-y-[6px] group-data-[reveal-state=shown]:rotate-[6deg]" style={{ transformBox: 'fill-box' }}>
        <rect x="130" y="24" width="84" height="18" rx="5" fill="url(#cutWaste)" />
      </g>
      <path d="M128 10v46" stroke="#f5862a" strokeWidth="2" strokeDasharray="3 4" />
      <defs>
        <pattern id="cutWaste" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="#f5862a" />
          <rect width="4" height="8" fill="#ffb06b" />
        </pattern>
      </defs>
    </svg>
  );
}

/** "sometimes we give leads time to close": a lead, some days, then a booked job */
function TimeArt() {
  return (
    <svg viewBox="0 0 220 64" className="block h-auto w-full" fill="none">
      <path d="M18 33H202" stroke="rgba(255,255,255,0.25)" strokeWidth="2" strokeDasharray="3 6" className={fx.flow} />
      {[50, 82, 114, 146].map((x) => (
        <circle key={x} cx={x} cy="33" r="3" fill="rgba(255,255,255,0.35)" />
      ))}
      <rect x="6" y="19" width="26" height="28" rx="6" fill="rgba(255,255,255,0.16)" />
      <path d="M13 28h12M13 34h12M13 40h7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="194" cy="33" r="16" fill="#f5862a" />
      <path d="M186 33l6 6 10-11" stroke="#17376a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** "...before we turn up the budget": a needle going up */
function DialArt() {
  return (
    <svg viewBox="0 0 120 70" className="block h-auto w-full" fill="none">
      <path d="M14 62a46 46 0 0 1 92 0" stroke="rgba(255,255,255,0.18)" strokeWidth="10" strokeLinecap="round" />
      <path d="M60 16a46 46 0 0 1 46 46" stroke="#f5862a" strokeWidth="10" strokeLinecap="round" />
      <g className={fx.dial} style={{ transformOrigin: '60px 62px' }}>
        <path d="M60 62V26" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </g>
      <circle cx="60" cy="62" r="7" fill="#fff" />
    </svg>
  );
}

function WeeklyReview() {
  return (
    <section className={`relative isolate overflow-hidden ${NAVY_PANEL} py-28 text-white`}>
      <span aria-hidden className="absolute -left-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.22),rgba(96,160,204,0)_65%)]" />
      <span aria-hidden className="absolute -bottom-48 -right-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.18),rgba(245,134,42,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView>
          <Heading light top="What Changes After a" accent="Weekly Campaign Review?" />
        </RevealOnView>
        <div className="mt-12 grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <RevealOnView delay={100}>
            <p className={BODY_LIGHT}>
              Say one campaign brings in eight estimate requests and another brings in three. Looks like the first one won. Then you tell us six of the eight wanted a
              service you dropped last year, and all three from the other campaign booked.{' '}
              <span className="font-semibold text-brand-orange">That changes where the next dollar goes.</span>
            </p>
          </RevealOnView>
          <RevealOnView delay={150} from="right">
            <ReviewBoard />
          </RevealOnView>
        </div>

        {/* what we do after the review */}
        <div className="mt-14 grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] max-lg:grid-cols-1 gap-5">
          <div className="grid gap-5">
            {[
              { icon: 'scissors' as const, text: 'Sometimes we cut waste right away.', art: <CutArt /> },
              { icon: 'clock' as const, text: 'Sometimes we give leads time to close.', art: <TimeArt /> },
            ].map((c, i) => (
              <RevealOnView
                key={c.text}
                delay={100 + i * 120}
                className="group flex items-center gap-5 rounded-[22px] bg-white/[0.06] px-6 py-5 ring-1 ring-inset ring-white/12 max-md:flex-wrap max-md:gap-4 max-md:px-5"
              >
                <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-white/10 text-brand-orange">
                  <Icon name={c.icon} className="h-5 w-5" stroke={2.2} />
                </span>
                <p className="flex-1 font-display text-[1.12rem] font-extrabold leading-snug">{c.text}</p>
                <div aria-hidden className="w-[170px] shrink-0 max-md:w-full rounded-[12px] bg-white/[0.05] px-2.5 py-1.5 ring-1 ring-inset ring-white/10">
                  {c.art}
                </div>
              </RevealOnView>
            ))}
          </div>
          <RevealOnView delay={340} className="flex flex-col justify-center rounded-[22px] bg-white/[0.09] px-7 py-6 ring-1 ring-inset ring-brand-orange/50">
            <div className="flex items-center gap-6 max-md:flex-col max-md:items-start">
              <p className="flex-1 font-sans text-[1.05rem] leading-[1.6] text-paper/85">
                When a campaign brings in customers at a cost that works for you, we check whether you can handle more of them{' '}
                <span className="font-semibold text-white">before we turn up the budget.</span>
              </p>
              <div aria-hidden className="w-[112px] shrink-0">
                <DialArt />
              </div>
            </div>
            <ol aria-hidden className="mt-5 grid grid-cols-3 max-md:grid-cols-1 gap-2">
              {[
                { icon: 'dollar' as const, label: 'A Cost That Works' },
                { icon: 'calendar' as const, label: 'Can You Handle More?' },
                { icon: 'trend' as const, label: 'Turn Up the Budget' },
              ].map((s, i) => (
                <li key={s.label} className={`flex items-center gap-2 rounded-[12px] px-3 py-2.5 ${i === 2 ? 'bg-brand-orange text-brand-navy' : 'bg-white/[0.08] text-white ring-1 ring-inset ring-white/10'}`}>
                  <Icon name={s.icon} className="h-4 w-4 shrink-0" stroke={2.4} />
                  <span className="font-display text-[0.78rem] font-extrabold leading-tight">{s.label}</span>
                </li>
              ))}
            </ol>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the landing page lost the customer */

/** a running shoe, side on */
function Shoe({ className = '', tone = '#17376a' }: { className?: string; tone?: string }) {
  return (
    <svg viewBox="0 0 48 26" className={className} fill="none">
      <path d="M3 19V10c4 0 7.5-2.5 10-7l5 2.5c3.5 5 8 7.5 15 8.6 6 .9 11 2.6 11 6Z" fill={tone} />
      <path d="M3 19h41v3.4a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 22.4Z" fill="#fff" stroke={tone} strokeWidth="1.4" />
      <path d="M15 7.5l3 2M17.5 5.8l3 2M20 9l3 2" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

const SHOE_TONES = ['#17376a', '#60a0cc', '#9fb3c8', '#1f559b', '#c9d8e8', '#243349', '#7db6dc', '#8aa0b8'];

/** the ad for wide size 12 running shoes, and the page of 90 pairs it lands on */
function ShoeStory() {
  return (
    <div aria-hidden className="relative grid grid-cols-[minmax(0,1fr)_64px_280px] items-center max-md:grid-cols-1 max-md:justify-items-center max-md:gap-2">
      {/* the ad */}
      <div className={`${CARD} relative p-6 max-md:w-full`}>
        <span className="absolute -top-3 left-6">
          <Chip tone="navy">The Ad</Chip>
        </span>
        <div className="flex items-center gap-2 pt-1">
          <span className="rounded-[5px] bg-brand-navy px-1.5 py-0.5 font-sans text-[0.66rem] font-extrabold text-white">Ad</span>
          <span className="h-2 w-28 rounded-full bg-[#dbe6f1]" />
        </div>
        <p className="mt-3 font-display text-[1.25rem] font-extrabold leading-tight text-[#1f559b]">Wide Running Shoes in Size 12</p>
        <span className="mt-3 block h-2 w-[90%] rounded-full bg-[#e3ebf4]" />
        <span className="mt-2 block h-2 w-[70%] rounded-full bg-[#e3ebf4]" />
        <div className="relative mt-5 flex items-center gap-4 rounded-[14px] bg-[#eef4fa] p-4">
          <Shoe className="h-auto w-24" />
          <span className="flex flex-col gap-1.5">
            <Chip className="!px-2.5 !py-0.5 !text-[0.72rem]">Wide</Chip>
            <Chip className="!px-2.5 !py-0.5 !text-[0.72rem]">Size 12</Chip>
          </span>
          {/* the tap */}
          <span className="absolute bottom-3 right-6 grid h-10 w-10 place-items-center">
            <span className="absolute h-6 w-6 rounded-full bg-brand-orange/50 motion-safe:animate-ping" />
            <Icon name="cursor" className="relative h-7 w-7 fill-white text-brand-navy" stroke={1.8} />
          </span>
        </div>
      </div>

      <svg viewBox="0 0 64 20" className="w-full text-brand-orange max-md:w-16 max-md:rotate-90">
        <path d="M4 10H52" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={fx.flow} />
        <path d="M50 4l8 6-8 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* the landing page, on a phone */}
      <div className="relative rounded-[38px] bg-brand-navy p-2.5 shadow-[0_40px_70px_-36px_rgba(16,54,109,0.95)] max-md:w-[280px]">
        <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2">
          <Chip tone="orange">The Landing Page</Chip>
        </span>
        <div className="overflow-hidden rounded-[30px] bg-white px-3.5 pb-4 pt-6">
          {/* starting her search all over again */}
          <div className="flex items-center gap-2 rounded-full bg-[#f1f5f9] px-3 py-2 ring-1 ring-inset ring-[#e3ebf4]">
            <Icon name="search" className="h-3.5 w-3.5 text-brand-navy/50" stroke={2.6} />
            <span className="font-sans text-[0.75rem] text-brand-navy/70">wide size 12</span>
            <span className={`${fx.caret} !h-3 text-brand-orange`} />
          </div>
          <div className="mt-3 flex items-end justify-between">
            <span className="font-display text-[1.35rem] font-extrabold leading-none text-brand-navy">90 Pairs</span>
            <span className="font-sans text-[0.62rem] font-bold uppercase tracking-[0.12em] text-brand-navy/40">Sort</span>
          </div>
          <div className="mt-2.5 flex gap-1.5">
            <span className="flex items-center gap-1 rounded-full bg-brand-orange/[0.12] px-2 py-1 font-display text-[0.62rem] font-extrabold text-brand-orange ring-1 ring-inset ring-brand-orange/40">
              <Icon name="x" className="h-2.5 w-2.5" stroke={3.4} />
              No Width Filter
            </span>
            <span className="flex items-center gap-1 rounded-full bg-[#f1f5f9] px-2 py-1 font-display text-[0.62rem] font-extrabold text-brand-navy/45">In Stock?</span>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-1.5">
            {Array.from({ length: 19 }, (_, i) => (
              <span key={i} className="grid aspect-square place-items-center rounded-[8px] bg-[#f4f7fb] px-1">
                <Shoe className="h-auto w-full" tone={SHOE_TONES[i % SHOE_TONES.length]} />
              </span>
            ))}
            <span className="grid aspect-square place-items-center rounded-[8px] bg-brand-navy font-display text-[0.72rem] font-extrabold text-white">+71</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** "a better link or a shorter form": the click goes straight to the product; six fields become three */
function LinkFormArt() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-[14px] bg-[#f7f9fc] p-3 ring-1 ring-inset ring-[#e3ebf4]">
        <span className="flex items-center gap-1.5 font-display text-[0.72rem] font-extrabold text-brand-navy">
          <Icon name="link" className="h-3.5 w-3.5 text-brand-orange" stroke={2.6} />
          Better Link
        </span>
        <svg viewBox="0 0 120 56" className="mt-2 block h-auto w-full" fill="none">
          <rect x="2" y="18" width="30" height="20" rx="4" fill="#17376a" />
          <path d="M8 25h18M8 31h12" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <path d="M34 22C54 8 66 6 80 10" stroke="#c9d8e8" strokeWidth="2" strokeDasharray="3 4" />
          <rect x="82" y="2" width="36" height="18" rx="3" fill="#eef3f9" stroke="#c9d8e8" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={86 + i * 8} y="6" width="6" height="10" rx="1.5" fill="#c9d8e8" />
          ))}
          <path d="M34 34C54 46 66 48 80 44" stroke="#f5862a" strokeWidth="2.2" className={fx.flow} />
          <rect x="82" y="34" width="36" height="20" rx="3" fill="#fff" stroke="#f5862a" strokeWidth="1.6" />
          <path d="M88 47c3 0 5-1.5 6.5-4l3 1.5c2 3 5 4 9 4.5v2H88Z" fill="#17376a" />
        </svg>
      </div>
      <div className="rounded-[14px] bg-[#f7f9fc] p-3 ring-1 ring-inset ring-[#e3ebf4]">
        <span className="flex items-center gap-1.5 font-display text-[0.72rem] font-extrabold text-brand-navy">
          <Icon name="form" className="h-3.5 w-3.5 text-brand-orange" stroke={2.6} />
          Shorter Form
        </span>
        <svg viewBox="0 0 120 56" className="mt-2 block h-auto w-full" fill="none">
          <rect x="2" y="2" width="46" height="52" rx="4" fill="#fff" stroke="#c9d8e8" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x="7" y={7 + i * 7.4} width="36" height="4.6" rx="1.5" fill="#e3ebf4" />
          ))}
          <path d="M54 28h10M60 23l5 5-5 5" stroke="#f5862a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="70" y="2" width="48" height="52" rx="4" fill="#fff" stroke="#f5862a" strokeWidth="1.6" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x="76" y={8 + i * 10} width="36" height="6" rx="2" fill="#e3ebf4" />
          ))}
          <rect x="76" y="40" width="36" height="8" rx="3" fill="#f5862a" />
        </svg>
      </div>
    </div>
  );
}

/** "the offer needs its own landing page" */
function OwnPageArt() {
  return (
    <div className="rounded-[14px] bg-[#f7f9fc] p-3 ring-1 ring-inset ring-[#e3ebf4]">
      <span className="flex items-center gap-1.5 font-display text-[0.72rem] font-extrabold text-brand-navy">
        <Icon name="page" className="h-3.5 w-3.5 text-brand-orange" stroke={2.6} />
        Its Own Landing Page
      </span>
      <svg viewBox="0 0 240 56" className="mt-2 block h-auto w-full" fill="none">
        <rect x="2" y="2" width="236" height="52" rx="5" fill="#fff" stroke="#c9d8e8" />
        <rect x="2" y="2" width="236" height="10" rx="5" fill="#eef3f9" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={10 + i * 7} cy="7" r="2" fill="#c9d8e8" />
        ))}
        <rect x="12" y="20" width="96" height="9" rx="3" fill="#17376a" />
        <rect x="12" y="33" width="74" height="5" rx="2.5" fill="#e3ebf4" />
        <rect x="12" y="42" width="44" height="8" rx="4" fill="#f5862a" />
        <rect x="140" y="17" width="88" height="33" rx="5" fill="#eef4fa" />
        <path d="M156 42c5 0 8-2.5 10.5-6.5l5 2.5c3.5 5 8 6.5 15 7.2 4 .4 7 1.6 7 3.8H156Z" fill="#17376a" />
      </svg>
    </div>
  );
}

const PHONE_TESTS = ['Can we find the product and check out?', 'Book the consultation?', 'Get the estimate form to go through?'];

function LandingPage() {
  return (
    <section className="relative isolate overflow-hidden bg-white pb-20 pt-28">
      <span aria-hidden className="absolute -left-40 top-32 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.12),rgba(96,160,204,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView>
          <Heading size="md" top="Sometimes the Ad Did Its Job." accent="Then the Landing Page Lost the Customer." />
        </RevealOnView>
        <div className="mt-12 grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <RevealOnView from="left" delay={100}>
            <ShoeStory />
          </RevealOnView>
          <RevealOnView delay={200} className="border-l-[3px] border-brand-orange/70 py-1 pl-9">
            <p className={BODY}>
              Picture a shopper who clicks an ad for a pair of wide running shoes in size 12. She lands on a page with 90 pairs, no width filter, and no easy way to see
              what&rsquo;s in stock. <span className="font-semibold text-brand-navy">You paid to get her there.</span>{' '}
              <Mark>Now you&rsquo;re asking her to start her search all over again.</Mark>
            </p>
          </RevealOnView>
        </div>

        {/* following the click on a phone */}
        <RevealOnView delay={100} className="mt-16 grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] max-lg:grid-cols-1 gap-12 max-lg:gap-8 rounded-[28px] bg-[linear-gradient(120deg,#f7f9fc,#eef4fa)] p-10 max-md:p-6 ring-1 ring-inset ring-[#e3ebf4]">
          <div className="flex flex-col justify-center">
            <div className="flex items-start gap-5">
              <Tile icon="mobile" tone={TILE_NAVY} />
              <p className="font-display text-[1.4rem] font-extrabold leading-[1.3] text-brand-navy">We follow the click on a phone and try to do what the ad promised.</p>
            </div>
            <ol className="mt-7 grid gap-3">
              {PHONE_TESTS.map((t, i) => (
                <li key={t} className="flex items-center gap-4 rounded-[16px] bg-white px-5 py-4 shadow-[0_14px_30px_-24px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4]">
                  <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-orange/[0.12] font-display text-[0.9rem] font-extrabold text-brand-orange">
                    {i + 1}
                  </span>
                  <span className="font-sans text-[1.05rem] font-medium text-brand-navy">{t}</span>
                  <Icon name="mobile" className="ml-auto h-5 w-5 shrink-0 text-brand-navy/35" stroke={2} />
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-4">
            <div className="rounded-[20px] bg-white p-5 shadow-[0_18px_36px_-28px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4]">
              <div aria-hidden>
                <LinkFormArt />
              </div>
              <p className="mt-4 font-sans text-[1.05rem] font-medium text-brand-navy">Sometimes the fix is a better link or a shorter form.</p>
            </div>
            <div className="rounded-[20px] bg-white p-5 shadow-[0_18px_36px_-28px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4]">
              <div aria-hidden>
                <OwnPageArt />
              </div>
              <p className="mt-4 font-sans text-[1.05rem] font-medium text-brand-navy">Sometimes the offer needs its own landing page.</p>
            </div>
            <p className={`flex items-center gap-3 rounded-[16px] ${NAVY_PANEL} px-5 py-4 font-display text-[1.08rem] font-extrabold text-white`}>
              <Icon name="trend" className="h-5 w-5 shrink-0 text-brand-orange" stroke={2.4} />
              That&rsquo;s where conversion rate optimization starts.
            </p>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ your ads account can make your SEO smarter */

/** your name for it, their words for it, and the next service page in their words */
function WordsArt() {
  return (
    <div aria-hidden className={`group ${CARD} p-8`}>
      <div className="grid grid-cols-[minmax(0,1fr)_48px_minmax(0,1.05fr)] items-center gap-3">
        <div className="grid gap-5">
          <div>
            <span className="font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/45">You Call It</span>
            <span className="mt-2 flex items-center gap-2 rounded-full bg-[#f4f7fb] px-4 py-2.5 font-sans text-[0.98rem] font-medium text-brand-navy/55 ring-1 ring-inset ring-[#e3ebf4]">
              <Icon name="page" className="h-4 w-4 shrink-0" stroke={2.2} />
              wood floor restoration
            </span>
          </div>
          <div>
            <span className="font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-brand-orange">People Booking Estimates Search</span>
            <span className="relative mt-2 block">
              <span className="absolute inset-x-3 -bottom-2 h-full rounded-full bg-brand-orange/15" />
              <span className="absolute inset-x-1.5 -bottom-1 h-full rounded-full bg-brand-orange/25" />
              <span className="relative flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-sans text-[0.98rem] font-semibold text-brand-navy shadow-[0_12px_26px_-16px_rgba(245,134,42,0.8)] ring-2 ring-inset ring-brand-orange">
                <Icon name="search" className="h-4 w-4 shrink-0 text-brand-orange" stroke={2.6} />
                refinish old oak floors
              </span>
            </span>
            <span className="mt-4 flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="flex items-center gap-1 rounded-full bg-brand-navy px-2.5 py-1 font-display text-[0.66rem] font-extrabold text-white transition-[opacity,transform] duration-500 group-data-[reveal-state=armed]:translate-y-2 group-data-[reveal-state=armed]:opacity-0"
                  style={{ transitionDelay: `${500 + i * 160}ms` }}
                >
                  <Icon name="calendar" className="h-3 w-3 text-brand-orange" stroke={2.8} />
                  Booked
                </span>
              ))}
            </span>
          </div>
        </div>
        <svg viewBox="0 0 48 20" className="w-full text-brand-orange">
          <path d="M4 10H38" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={fx.flow} />
          <path d="M36 4l8 6-8 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {/* the next service page */}
        <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_24px_44px_-28px_rgba(16,54,109,0.8)] ring-1 ring-inset ring-[#dbe7f2]">
          <div className="flex items-center gap-1.5 bg-[#eef3f9] px-3 py-2">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-2 w-2 rounded-full bg-[#c9d8e8]" />
            ))}
            <span className="ml-2 h-3 flex-1 rounded-full bg-white" />
          </div>
          <div className="p-4">
            <span className="font-sans text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/40">Your Next Service Page</span>
            <p className="mt-2 font-display text-[1.3rem] font-extrabold leading-[1.15] text-brand-navy">
              <Mark>Refinish Old Oak Floors</Mark>
            </p>
            <span className="mt-3 block h-2 w-full rounded-full bg-[#e3ebf4]" />
            <span className="mt-1.5 block h-2 w-[80%] rounded-full bg-[#e3ebf4]" />
            <span className="mt-1.5 block h-2 w-[60%] rounded-full bg-[#e3ebf4]" />
            <span className="mt-4 block h-7 w-28 rounded-full bg-brand-orange" />
          </div>
        </div>
      </div>
      {/* from a paid search to the SEO plan */}
      <ol className="mt-7 grid grid-cols-3 max-md:grid-cols-1 gap-2 border-t border-dashed border-[#dbe6f1] pt-6">
        {[
          { icon: 'search' as const, label: 'Paid Searches' },
          { icon: 'check' as const, label: 'Qualified Inquiries or Sales' },
          { icon: 'trend' as const, label: 'Your SEO Strategy' },
        ].map((s, i) => (
          <li key={s.label} className={`relative flex items-center gap-2.5 rounded-[14px] px-3 py-3 ${i === 2 ? 'bg-brand-orange/[0.1] ring-1 ring-inset ring-brand-orange/40' : 'bg-[#f7f9fc] ring-1 ring-inset ring-[#e3ebf4]'}`}>
            {i > 0 && (
              <span className="absolute -left-[13px] top-1/2 z-10 grid h-5 w-5 -translate-y-1/2 place-items-center rounded-full bg-brand-navy text-brand-orange ring-4 ring-white">
                <Icon name="chevron" className="h-3 w-3" stroke={3.2} />
              </span>
            )}
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-[10px] ${i === 2 ? 'bg-brand-orange text-brand-navy' : 'bg-white text-brand-navy ring-1 ring-inset ring-[#dbe7f2]'}`}>
              <Icon name={s.icon} className="h-4 w-4" stroke={2.4} />
            </span>
            <span className="font-display text-[0.82rem] font-extrabold leading-tight text-brand-navy">{s.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function SmarterSeo() {
  return (
    <section className="relative isolate overflow-hidden pb-28 pt-20">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-[center_40%]" style={{ backgroundImage: `url('${IMG}/how-we-work-bg.webp')` }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.97)_0%,rgba(247,249,252,0.9)_100%)]" />
      <div className={WRAP}>
        <RevealOnView className="flex items-end gap-6">
          <Tile icon="trend" tone={TILE_SKY} size="lg" />
          <Heading size="md" top="Your Google Ads Account Can" accent="Make Your SEO Strategy Smarter" />
        </RevealOnView>
      </div>
      <div className={`${WRAP} mt-12 grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10`}>
        <RevealOnView delay={100}>
          <p className={BODY}>
            You might call your service &ldquo;wood floor restoration.&rdquo; If the people booking estimates keep searching for &ldquo;refinish old oak
            floors,&rdquo; <Mark>your next service page could use their words.</Mark> We look at which paid searches lead to qualified inquiries or sales, then use
            that evidence to decide what&rsquo;s worth covering in your{' '}
            <a href={SEO} className="font-semibold text-brand-navy underline decoration-brand-orange decoration-2 underline-offset-4 transition-colors hover:text-brand-orange">
              SEO strategy
            </a>
            .
          </p>
        </RevealOnView>
        <RevealOnView delay={150} from="right">
          <WordsArt />
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the case: he needed us to slow down */

const MONTHS = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];

/** a run of months, some of them booked solid */
function MonthsArt({ from, to, filled }: { from: number; to: number; filled: [number, number] }) {
  return (
    <div className="flex gap-1">
      {MONTHS.slice(from, to + 1).map((m, i) => {
        const on = i >= filled[0] && i <= filled[1];
        return (
          <span key={`${m}-${i}`} className="flex flex-1 flex-col items-center gap-1">
            <span className={`h-7 w-full rounded-[5px] ${on ? 'bg-brand-orange' : 'bg-white/10 ring-1 ring-inset ring-white/12'}`} />
            <span className={`font-sans text-[0.62rem] font-bold uppercase tracking-[0.06em] ${on ? 'text-white' : 'text-white/40'}`}>{m}</span>
          </span>
        );
      })}
    </div>
  );
}

function CaseStudy() {
  const dots = Array.from({ length: 265 }, (_, i) => i < 124);
  return (
    <section className={`relative isolate overflow-hidden ${NAVY_PANEL} py-28 text-white`}>
      <span aria-hidden className="absolute -right-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.2),rgba(245,134,42,0)_65%)]" />
      <span aria-hidden className="absolute -bottom-48 -left-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.2),rgba(96,160,204,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView>
          <Heading light size="md" top="Two Months In," accent="He Needed Us to Slow the Ads Down." />
        </RevealOnView>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-lg:grid-cols-1 gap-10">
          {/* the story */}
          <div>
            <RevealOnView delay={100} className="relative rounded-[24px] bg-white/[0.06] p-8 ring-1 ring-inset ring-white/12">
              <span aria-hidden className="absolute -top-5 left-8 grid h-10 w-10 place-items-center rounded-full bg-brand-orange text-brand-navy">
                <Icon name="user" className="h-5 w-5" stroke={2.3} />
              </span>
              <p className={`${BODY_LIGHT} pt-2`}>
                A home services owner came to us after spending money with several agencies. He wanted to know why this time would be any different.{' '}
                <span className="font-display text-[1.3rem] font-extrabold text-brand-orange">Fair question.</span>
              </p>
            </RevealOnView>
            <ol className="relative mt-8 grid gap-6 pl-14">
              <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-[2px] bg-[linear-gradient(180deg,rgba(255,255,255,0.25),#f5862a)]" />
              <RevealOnView as="li" delay={200} className="relative">
                <span aria-hidden className="absolute -left-14 top-0 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-brand-orange ring-4 ring-[#173f78]">
                  <Icon name="clock" className="h-5 w-5" stroke={2.2} />
                </span>
                <Chip tone="sky">Two Months In</Chip>
                <p className={`${BODY_LIGHT} mt-3`}>Two months in, he told us his crew was booked three months out and asked us to ease up.</p>
                <div aria-hidden className="mt-4 flex items-center gap-4 rounded-[14px] bg-white/[0.05] p-3 ring-1 ring-inset ring-white/10">
                  <span className="flex flex-1 gap-1">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <span key={i} className={`h-7 flex-1 rounded-[5px] ${i < 3 ? 'bg-brand-orange' : 'bg-white/10 ring-1 ring-inset ring-white/12'}`} />
                    ))}
                  </span>
                  <span className="whitespace-nowrap font-display text-[0.82rem] font-extrabold text-white">Booked Three Months Out</span>
                </div>
              </RevealOnView>
              <RevealOnView as="li" delay={320} className="relative">
                <span aria-hidden className="absolute -left-14 top-0 grid h-10 w-10 place-items-center rounded-full bg-brand-orange text-brand-navy ring-4 ring-[#15396f]">
                  <Icon name="calendar" className="h-5 w-5" stroke={2.3} />
                </span>
                <Chip tone="orange">By October</Chip>
                <p className={`${BODY_LIGHT} mt-3`}>By October, he said his schedule was full through April.</p>
                <div aria-hidden className="mt-4 rounded-[14px] bg-white/[0.05] p-3 ring-1 ring-inset ring-white/10">
                  <MonthsArt from={6} to={12} filled={[0, 6]} />
                </div>
              </RevealOnView>
            </ol>
          </div>

          {/* the numbers */}
          <RevealOnView delay={200} from="right" className="group flex flex-col rounded-[28px] bg-white p-9 text-brand-navy shadow-[0_40px_80px_-40px_rgba(4,16,36,0.9)]">
            <div className="flex items-center justify-between">
              <Chip tone="navy">
                <Icon name="calendar" className="h-3.5 w-3.5 text-brand-orange" stroke={2.6} />
                April Through October
              </Chip>
              <Icon name="chart" className="h-6 w-6 text-brand-orange" stroke={2.3} />
            </div>
            <div aria-hidden className="mt-7 grid grid-cols-2 max-md:grid-cols-1 gap-4">
              <div className="rounded-[18px] bg-[#f7f9fc] p-5 ring-1 ring-inset ring-[#e3ebf4]">
                <span className="block font-display text-[3.2rem] font-extrabold leading-none tracking-[-0.04em]">
                  <CountUp value={265} />
                </span>
                <span className="mt-2 block font-display text-[0.9rem] font-extrabold text-brand-navy/60">Inquiries</span>
              </div>
              <div className="rounded-[18px] bg-brand-orange/[0.1] p-5 ring-1 ring-inset ring-brand-orange/35">
                <span className="block font-display text-[3.2rem] font-extrabold leading-none tracking-[-0.04em]">
                  ~$<CountUp value={48} />
                </span>
                <span className="mt-2 block font-display text-[0.9rem] font-extrabold text-brand-navy/60">Apiece</span>
              </div>
            </div>
            {/* every inquiry, one dot each */}
            <div aria-hidden className="mt-6 grid grid-cols-[repeat(27,minmax(0,1fr))] gap-[4px]">
              {dots.map((call, i) => (
                <span
                  key={i}
                  className={`aspect-square rounded-full transition-opacity duration-300 group-data-[reveal-state=armed]:opacity-0 ${call ? 'bg-brand-sky' : 'bg-brand-orange'}`}
                  style={{ transitionDelay: `${400 + i * 5}ms` }}
                />
              ))}
            </div>
            <div aria-hidden className="mt-4 flex gap-5 font-display text-[0.88rem] font-extrabold">
              <span className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-sky text-white">
                  <Icon name="phone" className="h-3.5 w-3.5" stroke={2.4} />
                </span>
                124 Calls
              </span>
              <span className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-orange text-brand-navy">
                  <Icon name="form" className="h-3.5 w-3.5" stroke={2.4} />
                </span>
                141 Form Submissions
              </span>
            </div>
            <p className={`${BODY} mt-6 border-t border-dashed border-[#dbe6f1] pt-6`}>
              From April through October, the account recorded 265 inquiries at about $48 apiece. That&rsquo;s 124 calls and 141 form submissions.
            </p>
          </RevealOnView>
        </div>

        {/* what Google knows, and what only the owner knows */}
        <div className="mt-10 grid grid-cols-2 max-md:grid-cols-1 gap-6">
          <RevealOnView delay={100} className="flex items-center gap-6 rounded-[24px] bg-white/[0.06] p-7 ring-1 ring-inset ring-white/12">
            <span aria-hidden className="grid h-[76px] w-[76px] shrink-0 place-items-center rounded-[20px] bg-white/10 font-display text-[1.6rem] font-extrabold text-white">
              $48
            </span>
            <p className="font-display text-[1.2rem] font-extrabold leading-snug">Google could tell us what an inquiry cost.</p>
          </RevealOnView>
          <RevealOnView delay={220} className="flex items-center gap-6 rounded-[24px] bg-brand-orange p-7 text-brand-navy">
            <span aria-hidden className="grid h-[76px] w-[76px] shrink-0 grid-cols-3 gap-1 rounded-[20px] bg-brand-navy p-3">
              {Array.from({ length: 9 }, (_, i) => (
                <span key={i} className={`rounded-[3px] ${i === 7 ? 'bg-white' : 'bg-brand-orange'}`} />
              ))}
            </span>
            <p className="font-display text-[1.2rem] font-extrabold leading-snug">Only the owner could tell us when his crew had room for the next job.</p>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ closing: your last ten leads */

const CLOSING: { icon: IconName; text: ReactNode }[] = [
  { icon: 'chart', text: <>If you&rsquo;re already running ads, tell us which inquiries you&rsquo;d pay for again.</> },
  { icon: 'cart', text: <>If you sell online, tell us which orders are still worth winning after shipping and fees.</> },
  { icon: 'plus', text: <>Starting fresh? Tell us what a good customer is worth and how many more you can handle.</> },
];

function LastTenLeads() {
  return (
    <section className="relative isolate aspect-[1946/808] max-lg:aspect-auto w-full overflow-hidden text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: `url('${IMG}/summit-cta-bg-new.webp')` }} />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(48%_34%_at_50%_0%,rgba(23,55,106,0.55)_0%,rgba(23,55,106,0)_100%),linear-gradient(90deg,rgba(14,40,80,0.94)_0%,rgba(23,55,106,0.86)_30%,rgba(23,55,106,0.4)_46%,rgba(23,55,106,0)_60%)] max-lg:bg-[linear-gradient(180deg,rgba(14,40,80,0.9)_0%,rgba(23,55,106,0.84)_100%)]"
      />
      <div className="absolute left-[8%] top-1/2 w-[33%] -translate-y-1/2 max-lg:static max-lg:mx-auto max-lg:w-auto max-lg:max-w-[640px] max-lg:translate-y-0 max-lg:px-8 max-lg:py-20 max-md:px-5 max-md:py-16">
        <RevealOnView from="left">
          <h2 className="font-display text-[2.9vw] max-lg:text-[clamp(1.9rem,5.6vw,2.7rem)] max-md:whitespace-normal font-extrabold leading-[1.12] tracking-[-0.025em] [text-shadow:0_0.2vw_1.2vw_rgba(6,22,48,0.35)]">
            What Did Your Last{' '}
            <br />
            <span className="text-brand-orange">Ten Leads Turn Into?</span>
          </h2>
          <ul className="mt-6 grid gap-3">
            {CLOSING.map((c) => (
              <li key={c.icon} className="flex items-start gap-3.5">
                <span aria-hidden className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/12 text-brand-orange ring-1 ring-inset ring-white/20">
                  <Icon name={c.icon} className="h-4 w-4" stroke={2.4} />
                </span>
                <p className="font-sans text-[1rem] leading-[1.6] text-paper/90">{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 font-display text-[1.25rem] font-bold leading-snug text-white">We&rsquo;ll build the plan from there.</p>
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

export default function GoogleAdsPage() {
  return (
    <>
      <SmoothScroll />
      <FloatingHeader standalone />
      <main className="bg-white font-sans text-brand-ink">
        <Banner />
        <Intro />
        <PayingFor />
        <WeeklyReview />
        <LandingPage />
        <SmarterSeo />
        <CaseStudy />
        <LastTenLeads />
      </main>
      <Footer />
    </>
  );
}
