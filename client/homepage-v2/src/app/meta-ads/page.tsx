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
import fx from './meta-ads.module.css';

/**
 * Service page: Facebook & Instagram Ads (desktop only), at /homepage-v2/meta-ads/ (copy-export.mjs
 * puts it in the meta-ads/ folder). Its final home is /paid-ads/meta-ads.
 * Copy: Chooli_Meta_Ads_Page_Copy.pdf, word for word (no added copy). Page title = H1, the six
 * questions = H2s, in the copy's order. Both "Let's Talk" buttons open /contact.
 * The look is the SEO page's: the same Gus-in-the-clouds banner, Montserrat 800 headings with an
 * orange second line, white brand cards, navy glass, and the homepage header and footer. Each
 * section's picture acts out the copy's own example (the mixer video, the train-kit test, the two
 * $300 ads, the second ad with real dimensions). Words inside the pictures are the client's own.
 */

const URL = `${LINKS.site}/homepage-v2/meta-ads/`;
const TITLE = 'Facebook & Instagram Ads Management in Louisville | Chooli';
const DESCRIPTION =
  'Chooli manages Facebook and Instagram ads for Louisville and Southern Indiana businesses. Get creative direction, weekly campaign reviews, and reporting on leads and sales.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL },
};

const IMG = '/homepage-v2/images';
const CONTACT = `${LINKS.site}/contact`;
const PAID_ADS = `${LINKS.site}/paid-ads`;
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
  | 'gear';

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
              Facebook &amp; Instagram Ads
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] max-lg:grid-cols-1 items-end gap-14 max-lg:gap-10">
          <h1 className="font-display text-[clamp(2.7rem,3.5vw,3.8rem)] max-md:text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-brand-navy">
            Facebook &amp; Instagram Ads for{' '}
            <br />
            <span className="text-brand-orange">Louisville and Southern Indiana</span>
          </h1>
          <div className="pb-1">
            <p className="font-sans text-[1.05rem] leading-[1.7] text-brand-ink/80">
              Somewhere on a cabinetmaker&rsquo;s phone there&rsquo;s a ten-second video of a mixer rising out of a kitchen island. The customer can lift it with one
              finger, use it, and tuck it away without giving up an inch of counter space. Meanwhile, the ad says &ldquo;Quality craftsmanship you can trust.&rdquo;{' '}
              <span className="font-semibold text-brand-navy">We&rsquo;d run the mixer video.</span>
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

/* ------------------------------------------------------------------ intro: the mixer video */

/** the cabinetmaker's ten-second video: a stand mixer rises out of the kitchen island on its lift shelf and tucks away again */
function MixerArt() {
  return (
    <svg viewBox="0 0 420 290" className="block h-auto w-full" fill="none">
      <defs>
        <linearGradient id="mx-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f8fc" />
          <stop offset="1" stopColor="#e2ebf5" />
        </linearGradient>
        <linearGradient id="mx-mixer" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffa457" />
          <stop offset="1" stopColor="#e0661a" />
        </linearGradient>
        <clipPath id="mx-above">
          <rect x="0" y="0" width="420" height="170" />
        </clipPath>
      </defs>
      <rect width="420" height="290" fill="url(#mx-wall)" />
      {/* backsplash tiles */}
      <g stroke="#d3e0ec" strokeWidth="1.5">
        {[60, 90, 120, 150].map((y) => (
          <path key={y} d={`M0 ${y}H420`} />
        ))}
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M${i * 32 + (i % 2 ? 0 : 16)} 60V170`} strokeOpacity="0.5" />
        ))}
      </g>
      {/* pendant lights */}
      {[120, 300].map((x) => (
        <g key={x}>
          <path d={`M${x} 0V30`} stroke="#17376a" strokeWidth="2" />
          <path d={`M${x - 18} 44a18 14 0 0 1 36 0Z`} fill="#17376a" />
          <ellipse cx={x} cy="48" rx="26" ry="5" fill="#ffd9a8" opacity="0.6" />
        </g>
      ))}
      {/* the lift shelf and mixer, clipped above the counter so they come out of the island */}
      <g clipPath="url(#mx-above)">
        <g className={fx.rise}>
          <path d="M168 170 L198 146 M252 170 L222 146 M198 170 L168 146 M222 170 L252 146" stroke="#8aa0b8" strokeWidth="4" strokeLinecap="round" />
          <rect x="150" y="138" width="120" height="9" rx="3" fill="#17376a" />
          {/* stand mixer */}
          <rect x="164" y="128" width="92" height="10" rx="4" fill="url(#mx-mixer)" />
          <rect x="230" y="74" width="20" height="58" rx="7" fill="url(#mx-mixer)" />
          <rect x="164" y="62" width="88" height="28" rx="14" fill="url(#mx-mixer)" />
          <path d="M176 70h52" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
          <circle cx="238" cy="76" r="4" fill="#17376a" />
          <path d="M190 90v14" stroke="#17376a" strokeWidth="3" strokeLinecap="round" />
          <path d="M168 102h46a3 3 0 0 1 3 3c0 13-9 23-26 23s-26-10-26-23a3 3 0 0 1 3-3Z" fill="#dfe8f2" stroke="#9fb3c8" strokeWidth="2" />
        </g>
      </g>
      {/* the island */}
      <rect x="34" y="166" width="352" height="14" rx="4" fill="#17376a" />
      <rect x="150" y="166" width="120" height="3" fill="#0d2a55" />
      <rect x="46" y="180" width="328" height="110" fill="#fff" stroke="#c9d8e8" strokeWidth="2" />
      {[46, 155.3, 264.6].map((x, i) => (
        <g key={x}>
          <rect x={x + 8} y="190" width="93" height="88" rx="6" fill="#f4f8fc" stroke="#dbe6f1" strokeWidth="2" />
          <rect x={x + 44} y="198" width="22" height="5" rx="2.5" fill={i === 1 ? '#f5862a' : '#8aa0b8'} />
        </g>
      ))}
    </svg>
  );
}

/** the mixer reel, portrait: a kitchen island with the lift shelf; the mixer rises out of it, waits, and tucks away (up by default) */
function MixerReel() {
  return (
    <svg viewBox="0 0 300 560" className="block h-full w-full" fill="none" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="rl-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f1e9" />
          <stop offset="0.6" stopColor="#eef2f7" />
          <stop offset="1" stopColor="#dfe7f0" />
        </linearGradient>
        <radialGradient id="rl-light" cx="0.78" cy="0.12" r="0.7">
          <stop offset="0" stopColor="#fff6e6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff6e6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rl-mixer" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffa457" />
          <stop offset="1" stopColor="#e0661a" />
        </linearGradient>
        <linearGradient id="rl-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#23477f" />
          <stop offset="1" stopColor="#17376a" />
        </linearGradient>
        <clipPath id="rl-above">
          <rect x="0" y="0" width="300" height="331" />
        </clipPath>
      </defs>
      <rect width="300" height="560" fill="url(#rl-wall)" />
      <rect width="300" height="560" fill="url(#rl-light)" />
      {/* window */}
      <rect x="176" y="96" width="98" height="128" rx="6" fill="#d7e8f5" stroke="#fff" strokeWidth="6" />
      <path d="M225 96v128M176 160h98" stroke="#fff" strokeWidth="4" />
      {/* open shelf on the wall */}
      <rect x="26" y="150" width="112" height="6" rx="2" fill="#17376a" />
      <rect x="36" y="124" width="18" height="26" rx="3" fill="#c9d8e8" />
      <rect x="60" y="132" width="26" height="18" rx="9" fill="#60a0cc" />
      <rect x="94" y="118" width="12" height="32" rx="3" fill="#8aa0b8" />
      {/* pendant lights */}
      {[88, 212].map((x) => (
        <g key={x}>
          <path d={`M${x} 0V58`} stroke="#17376a" strokeWidth="2" />
          <path d={`M${x - 20} 76a20 18 0 0 1 40 0Z`} fill="#17376a" />
          <ellipse cx={x} cy="80" rx="34" ry="7" fill="#ffd9a8" opacity="0.55" />
        </g>
      ))}
      {/* backsplash */}
      <g stroke="#d5e0eb" strokeWidth="1.5">
        {[250, 276, 302].map((y) => (
          <path key={y} d={`M0 ${y}H300`} />
        ))}
      </g>
      {/* the lift shelf and mixer, clipped above the counter so they come out of the island */}
      <g clipPath="url(#rl-above)">
        <g transform="translate(150 330) scale(1.3) translate(-210 -166)">
          <g className={fx.rise}>
            <path d="M168 170 L198 146 M252 170 L222 146 M198 170 L168 146 M222 170 L252 146" stroke="#8aa0b8" strokeWidth="4" strokeLinecap="round" />
            <rect x="150" y="138" width="120" height="9" rx="3" fill="#17376a" />
            <rect x="164" y="128" width="92" height="10" rx="4" fill="url(#rl-mixer)" />
            <rect x="230" y="74" width="20" height="58" rx="7" fill="url(#rl-mixer)" />
            <rect x="164" y="62" width="88" height="28" rx="14" fill="url(#rl-mixer)" />
            <path d="M176 70h52" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
            <circle cx="238" cy="76" r="4" fill="#17376a" />
            <path d="M190 90v14" stroke="#17376a" strokeWidth="3" strokeLinecap="round" />
            <path d="M168 102h46a3 3 0 0 1 3 3c0 13-9 23-26 23s-26-10-26-23a3 3 0 0 1 3-3Z" fill="#e6edf5" stroke="#9fb3c8" strokeWidth="2" />
          </g>
        </g>
      </g>
      {/* the island */}
      <rect x="14" y="328" width="272" height="18" rx="4" fill="url(#rl-top)" />
      <rect x="72" y="328" width="156" height="3" fill="#0d2a55" />
      <rect x="24" y="346" width="252" height="180" fill="#fff" />
      <path d="M24 346v180M276 346v180" stroke="#c9d8e8" strokeWidth="2" />
      <rect x="34" y="356" width="232" height="36" rx="5" fill="#f4f8fc" stroke="#dbe6f1" strokeWidth="2" />
      <rect x="138" y="370" width="24" height="5" rx="2.5" fill="#f5862a" />
      {[34, 152].map((x) => (
        <g key={x}>
          <rect x={x} y="400" width="114" height="118" rx="5" fill="#f4f8fc" stroke="#dbe6f1" strokeWidth="2" />
          <rect x={x === 34 ? 134 : 158} y="440" width="5" height="26" rx="2.5" fill="#8aa0b8" />
        </g>
      ))}
      <rect x="0" y="526" width="300" height="34" fill="#cfdbe8" />
    </svg>
  );
}

/** a phone playing the cabinetmaker's ten-second reel, as an ad in the feed */
function ReelPhone() {
  return (
    <div className="relative ml-auto mr-8 w-[310px] rounded-[52px] bg-[linear-gradient(150deg,#2b3d5c,#0d1b33_55%,#1a2a45)] p-[11px] shadow-[0_60px_100px_-45px_rgba(13,27,51,0.9),inset_0_0_0_1.5px_rgba(255,255,255,0.16)]">
      <span className="absolute -left-[3px] top-28 h-14 w-[3px] rounded-l bg-[#2b3d5c]" />
      <span className="absolute -right-[3px] top-36 h-20 w-[3px] rounded-r bg-[#2b3d5c]" />
      <div className="relative aspect-[300/600] overflow-hidden rounded-[42px] bg-[#eef2f7]">
        <MixerReel />
        <span className="absolute left-1/2 top-2.5 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-[#0b1527]" />
        {/* story-style progress: this is the second clip */}
        <div className="absolute inset-x-4 top-10 flex gap-1.5">
          <span className="h-[3px] flex-1 rounded-full bg-brand-navy/70" />
          <span className="h-[3px] flex-1 overflow-hidden rounded-full bg-brand-navy/20">
            <span className={`block h-full w-full bg-brand-navy/70 ${fx.progress}`} />
          </span>
          <span className="h-[3px] flex-1 rounded-full bg-brand-navy/20" />
        </div>
        {/* the action rail */}
        <div className="absolute bottom-[132px] right-3.5 flex flex-col items-center gap-4 text-white">
          {(['heart', 'chat', 'share'] as const).map((n) => (
            <span key={n} className="flex flex-col items-center gap-1">
              <span className={`grid h-10 w-10 place-items-center rounded-full backdrop-blur ${n === 'heart' ? 'bg-brand-orange text-white' : 'bg-brand-navy/55'}`}>
                <Icon name={n} className="h-5 w-5" stroke={2.2} />
              </span>
              <span className="h-1 w-5 rounded-full bg-brand-navy/40" />
            </span>
          ))}
        </div>
        {/* the ad's account, caption and button */}
        <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgba(13,27,51,0)_0%,rgba(13,27,51,0.82)_38%,rgba(13,27,51,0.94)_100%)] px-4 pb-5 pt-12">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[conic-gradient(from_200deg,#f5862a,#ffb36b,#60a0cc,#f5862a)] p-[2px]">
              <span className="h-full w-full rounded-full border-2 border-[#0d1b33] bg-white" />
            </span>
            <span className="flex flex-col gap-1.5">
              <span className="h-2.5 w-24 rounded-full bg-white/90" />
              <span className="h-1.5 w-14 rounded-full bg-white/45" />
            </span>
          </div>
          <span className="mt-3 block h-2 w-[88%] rounded-full bg-white/50" />
          <span className="mt-1.5 block h-2 w-[62%] rounded-full bg-white/50" />
          <span className="mt-4 flex items-center justify-between rounded-[12px] bg-white px-4 py-2.5">
            <span className="h-2 w-20 rounded-full bg-brand-navy/80" />
            <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-orange text-brand-navy">
              <Icon name="chevron" className="h-3.5 w-3.5" stroke={3} />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

/** the phone, with the slogan ad scrolled past behind it and a callout on the shelf */
function ReelStage() {
  return (
    <div aria-hidden className="relative">
      <span className="absolute left-1/2 top-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.22),rgba(96,160,204,0)_62%)]" />
      {/* the slogan ad */}
      <RevealOnView
        delay={200}
        from="left"
        className="absolute left-0 top-10 z-0 w-[178px] -rotate-[7deg] rounded-[18px] bg-white p-3.5 opacity-80 shadow-[0_24px_50px_-30px_rgba(16,54,109,0.7)] ring-1 ring-inset ring-[#e3ebf4] grayscale"
      >
        <div className="grid aspect-[4/3] place-items-center rounded-[10px] bg-[#eef3f8] text-[#b5c5d6]">
          <Icon name="image" className="h-8 w-8" stroke={1.6} />
        </div>
        <p className="mt-2.5 pr-8 font-display text-[0.85rem] font-bold leading-snug text-brand-ink/50 line-through decoration-brand-orange decoration-2">
          &ldquo;Quality craftsmanship you can trust.&rdquo;
        </p>
      </RevealOnView>
      <RevealOnView delay={100} className="relative z-10">
        <ReelPhone />
      </RevealOnView>
      {/* callout: that little shelf */}
      <RevealOnView delay={700} from="left" className="absolute left-6 top-[50.5%] z-20 flex items-center">
        <span className="inline-flex items-center gap-2 rounded-[14px] bg-white px-4 py-2.5 font-display text-[0.95rem] font-extrabold text-brand-navy shadow-[0_18px_34px_-18px_rgba(16,54,109,0.7)] ring-1 ring-inset ring-[#e3ebf4]">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-orange" />
          That Little Shelf
        </span>
        <svg viewBox="0 0 80 10" className="w-20 text-brand-orange">
          <path d="M0 5H74" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={fx.flow} />
          <circle cx="76" cy="5" r="3.5" fill="currentColor" />
        </svg>
      </RevealOnView>
    </div>
  );
}

/** a small picture of each step: pick the shot, write the ad, set up the campaign, watch what happens */
function StepArt({ index }: { index: number }) {
  if (index === 0)
    return (
      <div className="grid h-full grid-cols-3 gap-2">
        {(['image', 'play', 'film'] as const).map((n, k) => (
          <span
            key={n}
            className={`relative grid place-items-center rounded-[10px] ${k === 1 ? 'bg-white text-brand-navy ring-2 ring-brand-orange' : 'bg-white/10 text-white/45'}`}
          >
            <Icon name={n} className="h-5 w-5" stroke={2} />
            {k === 1 && (
              <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-brand-orange text-brand-navy">
                <Icon name="check" className="h-3 w-3" stroke={3.4} />
              </span>
            )}
          </span>
        ))}
      </div>
    );
  if (index === 1)
    return (
      <div className="flex h-full flex-col justify-center gap-2">
        <span className="flex items-center gap-2">
          <span className="h-5 w-5 rounded-full bg-white/80" />
          <span className="h-2 w-16 rounded-full bg-white/60" />
        </span>
        <span className="h-2 w-[92%] rounded-full bg-white/30" />
        <span className="flex items-center gap-1">
          <span className="h-2 w-[58%] rounded-full bg-brand-orange" />
          <span className={`${fx.caret} text-brand-orange`} />
        </span>
      </div>
    );
  if (index === 2)
    return (
      <div className="flex h-full flex-col justify-center gap-2.5">
        {[true, true].map((on, k) => (
          <span key={k} className="flex items-center gap-2">
            <span className={`h-2 rounded-full bg-white/40 ${k ? 'w-12' : 'w-16'}`} />
            <span className="ml-auto flex h-4 w-7 items-center justify-end rounded-full bg-brand-orange p-0.5">
              <span className="h-3 w-3 rounded-full bg-white" />
            </span>
          </span>
        ))}
        <span className="relative h-1.5 rounded-full bg-white/15">
          <span className="absolute inset-y-0 left-0 w-[62%] rounded-full bg-brand-sky" />
          <span className="absolute left-[62%] top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-2 ring-brand-sky" />
        </span>
      </div>
    );
  return (
    <svg viewBox="0 0 200 64" className="h-full w-full" fill="none" preserveAspectRatio="none">
      {[16, 32, 48].map((y) => (
        <path key={y} d={`M0 ${y}H200`} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      ))}
      <path d="M2 54 C 30 50, 44 40, 66 42 S 104 26, 126 28 S 168 12, 196 8" stroke="#f5862a" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d="M2 54 C 30 50, 44 40, 66 42 S 104 26, 126 28 S 168 12, 196 8 V64 H2Z" fill="rgba(245,134,42,0.14)" />
    </svg>
  );
}

/** what Chooli does, as the four steps the copy names */
const INTRO_STEPS: { icon: IconName; label: string }[] = [
  { icon: 'eye', label: 'Choose What to Show' },
  { icon: 'pen', label: 'Write the Ad' },
  { icon: 'gear', label: 'Set Up the Campaign' },
  { icon: 'chart', label: 'Track What People Do Next' },
];

function Intro() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7f9fc_100%)] pb-20 pt-28">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <ReelStage />
          <div>
            <RevealOnView>
              <p className="font-display text-[clamp(2.2rem,2.7vw,2.9rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-brand-navy">
                That&rsquo;s What Facebook and{' '}
                <br />
                <span className="text-brand-orange">Instagram Do Well.</span>
              </p>
              <p className={`${BODY} mt-6`}>
                Somebody who&rsquo;s wrestled a stand mixer out of a bottom cabinet knows why that little shelf matters. They can picture it in their own kitchen
                before they&rsquo;ve ever thought to search for one.
              </p>
            </RevealOnView>
            <RevealOnView delay={150}>
              <p className={`${BODY} mt-5`}>
                Chooli manages Meta ads for service businesses and online stores. We help you choose what to show, write the ad, set up the campaign, and track what
                people do next. Before we put money behind that video, we&rsquo;d ask the cabinetmaker one question.
              </p>
            </RevealOnView>
            {/* the one question, set as a poll */}
            <RevealOnView delay={300} className="mt-8 rounded-[24px] bg-white p-6 shadow-[0_30px_60px_-36px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4]">
              <div className="flex items-start gap-4">
                <Tile icon="chat" tone={TILE_ORANGE} size="sm" />
                <p className="font-display text-[1.15rem] font-bold leading-[1.45] text-brand-navy">
                  Do you sell the shelf by itself, or are you hoping it starts a conversation about a whole kitchen?
                </p>
              </div>
              <div aria-hidden className="mt-5 grid grid-cols-2 max-md:grid-cols-1 gap-3 pl-[60px] max-md:pl-0">
                {[
                  { icon: 'cart' as const, label: 'The Shelf by Itself' },
                  { icon: 'chat' as const, label: 'A Whole Kitchen' },
                ].map((o) => (
                  <span
                    key={o.label}
                    className="flex items-center gap-3 rounded-[14px] bg-[#f4f7fb] px-4 py-3 ring-1 ring-inset ring-[#e3ebf4] transition-colors duration-300 hover:bg-brand-orange/[0.1] hover:ring-brand-orange/40"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-brand-orange ring-1 ring-inset ring-[#dbe7f2]">
                      <Icon name={o.icon} className="h-4 w-4" stroke={2.4} />
                    </span>
                    <span className="font-display text-[0.95rem] font-extrabold text-brand-navy">{o.label}</span>
                  </span>
                ))}
              </div>
            </RevealOnView>
          </div>
        </div>

        {/* the four things we do, as one process band */}
        <ol aria-hidden className={`relative mt-20 grid grid-cols-4 max-lg:grid-cols-2 max-md:grid-cols-1 overflow-hidden rounded-[28px] ${NAVY_PANEL} text-white shadow-[0_40px_80px_-44px_rgba(16,54,109,0.95)]`}>
          <span className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.28),rgba(245,134,42,0)_65%)]" />
          {INTRO_STEPS.map((s, i) => (
            <RevealOnView as="li" key={s.label} delay={i * 160} className={`relative flex flex-col p-7 ${i ? 'border-l border-white/10' : ''} ${i === 3 ? 'bg-white/[0.05]' : ''}`}>
              {i > 0 && (
                <span className="absolute -left-4 top-[127px] z-10 grid h-8 w-8 place-items-center rounded-full bg-brand-orange text-brand-navy shadow-[0_0_0_5px_rgba(23,55,106,1)]">
                  <Icon name="chevron" className="h-4 w-4" stroke={3} />
                </span>
              )}
              <div className="flex items-center justify-between">
                <span className={`grid h-11 w-11 place-items-center rounded-[14px] ${i === 3 ? 'bg-brand-orange text-brand-navy' : 'bg-white/10 text-brand-orange'}`}>
                  <Icon name={s.icon} className="h-5 w-5" stroke={2.3} />
                </span>
                <span className="font-display text-[2.4rem] font-extrabold leading-none tracking-[-0.04em] text-white/15">0{i + 1}</span>
              </div>
              <div className="mt-6 h-[92px] rounded-[16px] bg-white/[0.06] p-3.5 ring-1 ring-inset ring-white/10">
                <StepArt index={i} />
              </div>
              <span className="mt-6 font-display text-[1.12rem] font-extrabold leading-snug">{s.label}</span>
            </RevealOnView>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ what we need from your team */

/** a finished kitchen, for the next screen after the ad */
function KitchenArt() {
  return (
    <svg viewBox="0 0 300 160" className="block h-auto w-full" fill="none">
      <rect width="300" height="160" fill="#eef4fa" />
      <rect x="196" y="18" width="70" height="52" rx="4" fill="#cfe3f2" stroke="#fff" strokeWidth="4" />
      <path d="M231 18v52M196 44h70" stroke="#fff" strokeWidth="3" />
      {/* upper cabinets */}
      <rect x="20" y="16" width="160" height="40" rx="3" fill="#fff" stroke="#c9d8e8" strokeWidth="2" />
      {[20, 60, 100, 140].map((x) => (
        <rect key={x} x={x + 4} y="20" width="32" height="32" rx="2" fill="#f4f8fc" stroke="#dbe6f1" strokeWidth="1.5" />
      ))}
      {/* lower run */}
      <rect x="12" y="92" width="276" height="8" rx="2" fill="#17376a" />
      <rect x="18" y="100" width="264" height="44" fill="#fff" stroke="#c9d8e8" strokeWidth="2" />
      {[18, 84, 150, 216].map((x, i) => (
        <g key={x}>
          <rect x={x + 5} y="105" width="56" height="34" rx="3" fill="#f4f8fc" stroke="#dbe6f1" strokeWidth="1.5" />
          <rect x={x + 25} y="109" width="16" height="3.5" rx="1.75" fill={i === 1 ? '#f5862a' : '#8aa0b8'} />
        </g>
      ))}
      {/* the mixer, out on the island */}
      <rect x="120" y="80" width="36" height="5" rx="2" fill="#f5862a" />
      <rect x="146" y="60" width="9" height="24" rx="3.5" fill="#f5862a" />
      <rect x="120" y="55" width="36" height="12" rx="6" fill="#f5862a" />
      <path d="M122 70h20c0 6-4 10-10 10s-10-4-10-10Z" fill="#dfe8f2" />
      <rect x="0" y="144" width="300" height="16" fill="#dbe6f1" />
    </svg>
  );
}

/** "does it fit?": a project photo of the cabinet fitted between two counter runs, the gap measured */
function FitArt() {
  return (
    <svg viewBox="0 0 160 100" className="block h-auto w-full" fill="none">
      <rect width="160" height="100" fill="#eef4fa" />
      <rect x="0" y="88" width="160" height="12" fill="#dfe8f1" />
      {[0, 116].map((x) => (
        <g key={x}>
          <rect x={x} y="50" width="44" height="38" fill="#fff" stroke="#c9d8e8" strokeWidth="1.5" />
          <rect x={x - 2} y="46" width="48" height="5" rx="1.5" fill="#17376a" />
        </g>
      ))}
      <rect x="48" y="30" width="64" height="58" rx="3" fill="#fff" stroke="#17376a" strokeWidth="2" />
      <path d="M80 30v58" stroke="#17376a" strokeWidth="1.5" />
      <rect x="72" y="52" width="3" height="10" rx="1.5" fill="#f5862a" />
      <rect x="85" y="52" width="3" height="10" rx="1.5" fill="#f5862a" />
      <g stroke="#f5862a" strokeWidth="1.8" strokeLinecap="round">
        <path pathLength={1} className={fx.measure} d="M48 18H112" />
        <path d="M48 13v10M112 13v10" />
      </g>
      <circle cx="136" cy="20" r="9" fill="#f5862a" />
      <path d="M131.5 20.5l3 3 5.5-6" stroke="#17376a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** "how long does installation take?": thirty seconds of footage from the shop */
function ShopClipArt() {
  return (
    <svg viewBox="0 0 160 100" className="block h-auto w-full" fill="none">
      <rect width="160" height="100" fill="#e6edf5" />
      <path d="M0 30H160" stroke="#d3dee9" strokeWidth="1.5" />
      {[16, 40, 64].map((x) => (
        <rect key={x} x={x} y="14" width="4" height="14" rx="2" fill="#9fb3c8" />
      ))}
      <rect x="10" y="66" width="140" height="6" rx="2" fill="#8aa0b8" />
      <path d="M22 72v20M138 72v20" stroke="#8aa0b8" strokeWidth="4" strokeLinecap="round" />
      <rect x="40" y="34" width="50" height="32" rx="2.5" fill="#fff" stroke="#17376a" strokeWidth="2" />
      <path d="M65 34v32" stroke="#17376a" strokeWidth="1.5" />
      <path d="M100 58h20l6 4h-26Z" fill="#f5862a" />
      <rect x="112" y="48" width="6" height="12" rx="2" fill="#17376a" />
      <circle cx="80" cy="50" r="15" fill="rgba(23,55,106,0.82)" />
      <path d="M76 43.5v13l10-6.5Z" fill="#fff" />
      <rect x="114" y="80" width="38" height="14" rx="7" fill="#17376a" />
      <text x="133" y="90.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" className="font-display">
        0:30
      </text>
      <rect x="0" y="97" width="160" height="3" fill="rgba(23,55,106,0.2)" />
      <rect x="0" y="97" width="160" height="3" fill="#f5862a" className={fx.progress} style={{ transformBox: 'fill-box' }} />
    </svg>
  );
}

/** "what does the back of it look like?": a product demo turning the cabinet round to its back */
function BackArt() {
  return (
    <svg viewBox="0 0 160 100" className="block h-auto w-full" fill="none">
      <rect width="160" height="100" fill="#eef4fa" />
      <rect x="0" y="88" width="160" height="12" fill="#dfe8f1" />
      <ellipse cx="80" cy="88" rx="46" ry="6" fill="#d3dee9" />
      <rect x="54" y="24" width="52" height="62" rx="3" fill="#f4f8fc" stroke="#17376a" strokeWidth="2" />
      {[36, 52, 68].map((y) => (
        <path key={y} d={`M54 ${y}H106`} stroke="#8aa0b8" strokeWidth="2" />
      ))}
      {[
        [60, 30],
        [100, 30],
        [60, 80],
        [100, 80],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="#f5862a" />
      ))}
      <path d="M38 40a46 26 0 0 1 84 0" stroke="#f5862a" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 5" className={fx.flow} />
      <path d="M118 33l4 7-8 1" stroke="#f5862a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="20" r="10" fill="#17376a" />
      <path d="M17 15.5v9l7-4.5Z" fill="#fff" />
    </svg>
  );
}

/** what the team sends: each question customers ask close to buying, answered by the photo or clip that shows it */
function BriefBoard() {
  const rows: { q: string; icon: IconName; label: string; art: ReactNode }[] = [
    { q: 'Does it fit?', icon: 'image', label: 'A Project Photo', art: <FitArt /> },
    { q: 'How long does installation take?', icon: 'film', label: 'Footage From the Shop', art: <ShopClipArt /> },
    { q: 'What does the back of it look like?', icon: 'play', label: 'A Product Demo', art: <BackArt /> },
  ];
  return (
    <div aria-hidden className={`${CARD} overflow-hidden`}>
      <div className="flex items-center justify-between border-b border-[#e3ebf4] bg-[#f7f9fc] px-7 py-4">
        <span className="font-sans text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/50">The Question</span>
        <span className="font-sans text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-brand-orange">The Photo or Clip</span>
      </div>
      <ol className="divide-y divide-dashed divide-[#dbe6f1]">
        {rows.map((r, i) => (
          <RevealOnView as="li" key={r.q} delay={200 + i * 220} className="grid grid-cols-[auto_minmax(32px,1fr)_210px] items-center gap-3 px-7 py-5 max-md:grid-cols-1 max-md:px-5">
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#eef3f9] text-brand-navy ring-1 ring-inset ring-[#dbe7f2]">
                <Icon name="user" className="h-4 w-4" stroke={2.2} />
              </span>
              <span className="max-w-[190px] rounded-[16px] rounded-tl-[5px] bg-[#f1f5f9] px-4 py-2.5 font-sans text-[0.98rem] font-medium leading-snug text-brand-navy ring-1 ring-inset ring-[#e3ebf4]">
                {r.q}
              </span>
            </div>
            <span className="flex items-center text-brand-orange max-md:hidden">
              <span className="h-0 flex-1 border-t-2 border-dashed border-brand-orange/70" />
              <Icon name="chevron" className="-ml-1 h-4 w-4" stroke={3} />
            </span>
            <div className={`${fx.sheen} overflow-hidden rounded-[14px] bg-white shadow-[0_16px_30px_-20px_rgba(16,54,109,0.7)] ring-1 ring-inset ring-[#dbe7f2]`}>
              {r.art}
              <span className="flex items-center gap-2 px-3 py-2">
                <span className={`grid h-6 w-6 place-items-center rounded-[8px] ${i === 0 ? TILE_SKY : i === 1 ? TILE_NAVY : TILE_ORANGE}`}>
                  <Icon name={r.icon} className="h-3.5 w-3.5" stroke={2.4} />
                </span>
                <span className="font-display text-[0.8rem] font-extrabold text-brand-navy">{r.label}</span>
              </span>
            </div>
          </RevealOnView>
        ))}
      </ol>
    </div>
  );
}

/** after the ad, two ways it can go: the next screen shows the finished kitchen and a way to ask, or the money goes on people who just want a shelf */
function NextScreen() {
  return (
    <div aria-hidden className="relative grid w-full grid-cols-[150px_64px_minmax(0,1fr)] items-start max-md:grid-cols-[112px_28px_minmax(0,1fr)]">
      {/* the ad */}
      <div className="relative z-10 pt-4">
        <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_24px_40px_-22px_rgba(6,22,48,0.9)]">
          <div className="flex items-center gap-1.5 px-2.5 py-2">
            <span className="h-4 w-4 rounded-full bg-brand-navy" />
            <span className="h-1.5 w-12 rounded-full bg-[#dbe6f1]" />
          </div>
          <div className="relative">
            <MixerArt />
            <span className="absolute left-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-brand-navy/85 text-white">
              <Icon name="play" className="h-2.5 w-2.5" stroke={0} />
            </span>
          </div>
          <div className="flex justify-end px-2.5 py-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-orange py-0.5 pl-2.5 pr-1">
              <span className="h-1.5 w-6 rounded-full bg-brand-navy/60" />
              <span className="grid h-4 w-4 place-items-center rounded-full bg-brand-navy text-brand-orange">
                <Icon name="chevron" className="h-2.5 w-2.5" stroke={3.4} />
              </span>
            </span>
          </div>
        </div>
        <span className="mt-3 flex justify-center">
          <Chip tone="orange">The Ad</Chip>
        </span>
      </div>

      {/* the fork */}
      <svg viewBox="0 0 64 242" preserveAspectRatio="none" className="h-[242px] w-full">
        <path d="M0 106 C 34 106, 28 82, 64 82" stroke="#f5862a" strokeWidth="2.5" strokeLinecap="round" fill="none" className={fx.flow} />
        <path d="M0 106 C 34 106, 28 211, 64 211" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 6" fill="none" />
        <circle cx="3" cy="106" r="4" fill="#f5862a" />
      </svg>

      <div className="flex flex-col gap-4">
        {/* the next screen we'd build */}
        <RevealOnView
          delay={400}
          from="right"
          className="overflow-hidden rounded-[18px] bg-white shadow-[0_30px_50px_-26px_rgba(6,22,48,0.95)] ring-2 ring-brand-orange"
        >
          <div className="flex items-center gap-2 bg-[#eef3f9] px-3 py-1.5">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-orange text-brand-navy">
              <Icon name="check" className="h-3 w-3" stroke={3.4} />
            </span>
            <span className="font-display text-[0.8rem] font-extrabold text-brand-navy">The Finished Kitchen</span>
            <span className="ml-auto h-2.5 w-20 rounded-full bg-white" />
          </div>
          <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] max-lg:grid-cols-1 items-stretch">
            <KitchenArt />
            <div className="flex flex-col justify-center gap-2 p-3">
              <span className="h-5 rounded-[6px] bg-[#f1f5f9] ring-1 ring-inset ring-[#e3ebf4]" />
              <span className="h-5 rounded-[6px] bg-[#f1f5f9] ring-1 ring-inset ring-[#e3ebf4]" />
              <span className="flex h-8 items-center justify-center gap-1.5 rounded-[8px] bg-brand-orange text-brand-navy">
                <Icon name="chat" className="h-4 w-4" stroke={2.4} />
                <span className="h-1.5 w-8 rounded-full bg-brand-navy/60" />
              </span>
            </div>
          </div>
        </RevealOnView>

        {/* otherwise */}
        <RevealOnView delay={650} from="right" className="flex items-center gap-4 rounded-[18px] bg-white/[0.06] px-4 py-3.5 ring-1 ring-inset ring-white/15">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/15 text-white/70">
            <Icon name="x" className="h-3 w-3" stroke={3.2} />
          </span>
          <span className="flex -space-x-2">
            {[0, 1, 2].map((k) => (
              <span key={k} className="grid h-8 w-8 place-items-center rounded-full bg-[#2a4a7c] text-white/60 ring-2 ring-[#17376a]">
                <Icon name="user" className="h-4 w-4" stroke={2.2} />
              </span>
            ))}
          </span>
          <span className="font-display text-[0.85rem] font-extrabold leading-tight text-white/75">People Who Just Want a Shelf</span>
          <span className="ml-auto flex items-center gap-1 text-brand-orange/80">
            {[0, 1, 2].map((k) => (
              <span key={k} className="grid h-6 w-6 place-items-center rounded-full ring-1 ring-inset ring-brand-orange/50" style={{ opacity: 1 - k * 0.28 }}>
                <Icon name="dollar" className="h-3.5 w-3.5" stroke={2.4} />
              </span>
            ))}
          </span>
        </RevealOnView>
      </div>
    </div>
  );
}

/** a partition between two light sections: a hairline that fades out at both ends, with a short orange mark in the middle */
function Divider() {
  return (
    <div aria-hidden className={`${WRAP} relative flex items-center`}>
      <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(201,216,232,0),#c9d8e8_50%,rgba(201,216,232,0))]" />
      <span className="absolute left-1/2 h-[3px] w-16 -translate-x-1/2 rounded-full bg-brand-orange" />
    </div>
  );
}

function FromYourTeam() {
  return (
    <section className="relative isolate overflow-hidden pb-28 pt-20">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-[center_40%]" style={{ backgroundImage: `url('${IMG}/how-we-work-bg.webp')` }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,rgba(247,249,252,0.75)_40%,rgba(247,249,252,0.8)_75%,#f7f9fc_100%)]" />
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <RevealOnView>
            <Heading top="What Do We Need" accent="From Your Team?" />
            <p className={`${BODY} mt-7`}>
              Start with a question customers ask when they&rsquo;re close to buying. Does it fit? How long does installation take? What does the back of it look like?{' '}
              <Mark>Send us the photo or clip you&rsquo;d use to answer them.</Mark> It might be a project photo your customer said we could use, a product demo, or
              thirty seconds of footage from the shop.
            </p>
          </RevealOnView>
          <RevealOnView delay={150} from="right">
            <BriefBoard />
          </RevealOnView>
        </div>

        <RevealOnView
          as="article"
          delay={100}
          className={`relative mt-10 grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] max-lg:grid-cols-1 overflow-hidden rounded-[30px] ${NAVY_PANEL} text-white shadow-[0_40px_80px_-40px_rgba(16,54,109,0.9)]`}
        >
          <span aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.28),rgba(245,134,42,0)_65%)]" />
          <div className="relative flex flex-col justify-center p-12 max-md:p-6">
            <div aria-hidden className="flex items-center gap-2">
              {['Opening Shot', 'Copy', 'The Ad'].map((t, i) => (
                <span key={t} className="flex items-center gap-2">
                  {i > 0 && <Icon name="chevron" className="h-3.5 w-3.5 text-brand-orange" stroke={3} />}
                  <span className={`rounded-full px-3 py-1 font-display text-[0.78rem] font-extrabold ${i === 2 ? 'bg-brand-orange text-brand-navy' : 'bg-white/10 text-white'}`}>{t}</span>
                </span>
              ))}
            </div>
            <p className={`${BODY_LIGHT} mt-6`}>
              We&rsquo;ll choose the opening shot with you, write the copy, and build the ad from that material. If we&rsquo;re selling kitchen remodels,{' '}
              <span className="font-semibold text-white">
                the next screen ought to show the finished kitchen and give the homeowner a way to ask about their project.
              </span>{' '}
              Otherwise you can spend a surprising amount of money introducing yourself to people who just want a shelf.
            </p>
          </div>
          <div className="relative flex items-center border-l border-white/10 bg-white/[0.03] px-10 py-10">
            <NextScreen />
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ who should see the ad */

/** the remodeling crew's service area: one circle across the river, Louisville and nearby Southern Indiana, made clear on the form */
function AreaArt() {
  return (
    <div aria-hidden className="relative overflow-hidden rounded-[20px] bg-[#eaf2f9] ring-1 ring-inset ring-[#dbe7f2]">
      <svg viewBox="0 0 520 250" className="block h-auto w-full" fill="none">
        <defs>
          <pattern id="area-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" stroke="#d6e4f0" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="520" height="250" fill="url(#area-grid)" />
        <path d="M0 150 C 80 120, 130 170, 210 140 S 330 90, 400 120 S 480 150, 520 130" stroke="#8cc2e6" strokeWidth="18" strokeLinecap="round" />
        <path d="M0 150 C 80 120, 130 170, 210 140 S 330 90, 400 120 S 480 150, 520 130" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="10 12" className={fx.flow} />
        <text x="24" y="44" className="font-display" fontSize="15" fontWeight="800" fill="#17376a" fillOpacity="0.55">
          Southern Indiana
        </text>
        <text x="24" y="226" className="font-display" fontSize="15" fontWeight="800" fill="#17376a" fillOpacity="0.55">
          Louisville
        </text>
        {/* the service area */}
        <circle cx="210" cy="130" r="92" fill="rgba(245,134,42,0.1)" stroke="#f5862a" strokeWidth="2.5" strokeDasharray="7 7" />
        {[
          [170, 92],
          [252, 84],
          [150, 176],
          [238, 188],
          [282, 140],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#17376a" />
        ))}
        <circle className={fx.ping} cx="210" cy="130" r="9" fill="rgba(245,134,42,0.4)" />
        <circle cx="210" cy="130" r="9" fill="#f5862a" stroke="#fff" strokeWidth="3" />
      </svg>
      {/* the form, with the service area spelled out before it */}
      <div className="absolute bottom-5 right-5 w-[38%] rounded-[16px] bg-white p-4 shadow-[0_24px_44px_-24px_rgba(16,54,109,0.7)] ring-1 ring-inset ring-[#e3ebf4]">
        <span className="flex items-center gap-2 rounded-[10px] bg-brand-orange/[0.12] px-2.5 py-1.5 font-display text-[0.78rem] font-extrabold text-brand-navy ring-1 ring-inset ring-brand-orange/40">
          <Icon name="pin" className="h-3.5 w-3.5 text-brand-orange" stroke={2.6} />
          Service Area
          <Icon name="check" className="ml-auto h-3.5 w-3.5 text-brand-orange" stroke={3.2} />
        </span>
        <span className="mt-2.5 block h-6 rounded-[7px] bg-[#f1f5f9] ring-1 ring-inset ring-[#e3ebf4]" />
        <span className="mt-2 block h-6 rounded-[7px] bg-[#f1f5f9] ring-1 ring-inset ring-[#e3ebf4]" />
        <span className="mt-2.5 block h-6 rounded-[7px] bg-brand-navy" />
      </div>
    </div>
  );
}

/** the online retailer's first order, as a receipt: one product, less the ad, the box and the shipping, and what's left is the question */
function FirstOrderArt() {
  const lines: { label: string; icon: IconName; tone: string; w: string }[] = [
    { label: 'Paid for the Ad', icon: 'dollar', tone: 'bg-brand-orange text-brand-navy', w: 'w-14' },
    { label: 'Packed the Box', icon: 'box', tone: 'bg-brand-sky text-white', w: 'w-10' },
    { label: 'Shipped It', icon: 'truck', tone: 'bg-brand-navy text-white', w: 'w-12' },
  ];
  return (
    <div aria-hidden className="relative">
      <div className="relative mx-auto w-[86%] -rotate-[1.5deg] transition-transform duration-500 group-hover:rotate-0">
        <span className="absolute -top-3 right-6 z-10">
          <Chip tone="sky">
            <Icon name="user" className="h-3.5 w-3.5" stroke={2.6} />
            First-Time Customer
          </Chip>
        </span>
        <div className="rounded-t-[16px] bg-white px-6 pb-5 pt-6 text-brand-navy shadow-[0_30px_50px_-30px_rgba(6,22,48,0.9)]">
          {/* the product */}
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-[#eef3f9] text-brand-navy">
              <Icon name="box" className="h-6 w-6" stroke={2} />
            </span>
            <span className="flex flex-col gap-1.5">
              <span className="h-2.5 w-24 rounded-full bg-brand-navy" />
              <span className="h-2 w-14 rounded-full bg-[#dbe6f1]" />
            </span>
            <span className="ml-auto h-4 w-16 rounded-full bg-brand-navy" />
          </div>
          <div className="my-4 border-t-2 border-dashed border-[#dbe6f1]" />
          {/* what the first order costs */}
          <ul className="grid gap-3">
            {lines.map((l, i) => (
              <li
                key={l.label}
                className="flex items-center gap-3 transition-[opacity,transform] duration-500 ease-out group-data-[reveal-state=armed]:translate-x-3 group-data-[reveal-state=armed]:opacity-0"
                style={{ transitionDelay: `${500 + i * 200}ms` }}
              >
                <span className={`grid h-7 w-7 place-items-center rounded-full ${l.tone}`}>
                  <Icon name={l.icon} className="h-3.5 w-3.5" stroke={2.4} />
                </span>
                <span className="font-display text-[0.92rem] font-extrabold">{l.label}</span>
                <span className="mx-1 flex-1 border-b-2 border-dotted border-[#dbe6f1]" />
                <span className="font-display text-[0.9rem] font-extrabold text-brand-navy/50">&minus;</span>
                <span className={`h-2.5 ${l.w} rounded-full bg-[#c9d8e8]`} />
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-3 rounded-[12px] bg-brand-orange/[0.1] px-3 py-2.5 ring-1 ring-inset ring-brand-orange/35">
            <span className="h-2.5 w-20 rounded-full bg-brand-navy/70" />
            <span className="ml-auto grid h-9 w-9 place-items-center rounded-full bg-brand-orange font-display text-[1.25rem] font-extrabold text-brand-navy">?</span>
          </div>
        </div>
        {/* the torn edge */}
        <svg viewBox="0 0 200 8" preserveAspectRatio="none" className="block h-2.5 w-full">
          <path d="M0 0H200V2 L195 8 L190 2 L185 8 L180 2 L175 8 L170 2 L165 8 L160 2 L155 8 L150 2 L145 8 L140 2 L135 8 L130 2 L125 8 L120 2 L115 8 L110 2 L105 8 L100 2 L95 8 L90 2 L85 8 L80 2 L75 8 L70 2 L65 8 L60 2 L55 8 L50 2 L45 8 L40 2 L35 8 L30 2 L25 8 L20 2 L15 8 L10 2 L5 8 L0 2Z" fill="#fff" />
        </svg>
      </div>
    </div>
  );
}

function WhoSees() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f9fc] pb-28">
      <Divider />
      <div className={`${WRAP} pt-14`}>
        <RevealOnView className="text-center">
          <Heading top="Who Should" accent="See the Ad?" />
        </RevealOnView>
        <div className="mt-14 grid grid-cols-2 max-md:grid-cols-1 gap-6">
          <RevealOnView
            as="article"
            delay={100}
            className="rounded-[28px] bg-white p-10 max-md:p-6 shadow-[0_30px_70px_-40px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4] transition-transform duration-300 hover:-translate-y-1"
          >
            <AreaArt />
            <p className={`${BODY} mt-7`}>
              For a remodeling crew that works in Louisville and nearby Southern Indiana, <Mark>the service area is part of the offer.</Mark> Make that clear before
              somebody fills out the form.
            </p>
          </RevealOnView>
          <RevealOnView
            as="article"
            delay={250}
            from="right"
            className={`group relative overflow-hidden rounded-[28px] ${NAVY_PANEL} p-10 max-md:p-6 text-white shadow-[0_30px_60px_-36px_rgba(16,54,109,0.9)] transition-transform duration-300 hover:-translate-y-1`}
          >
            <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.3),rgba(245,134,42,0)_65%)]" />
            <div className="relative">
              <FirstOrderArt />
              <p className={`${BODY_LIGHT} mt-7`}>
                For an online retailer that ships nationwide, we&rsquo;d start with a different question.{' '}
                <span className="font-semibold text-white">
                  Which product can you afford to introduce to a first-time customer once you&rsquo;ve paid for the ad, packed the box, and shipped it?
                </span>
              </p>
            </div>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ which ad to keep running */

/** ad A: the box the model train kit comes in */
function KitBoxArt() {
  return (
    <svg viewBox="0 0 200 130" className="block h-auto w-full" fill="none">
      <rect width="200" height="130" fill="#eef4fa" />
      <path d="M40 44 L120 30 L168 46 L88 62Z" fill="#ffb36b" />
      <path d="M40 44 L88 62 V112 L40 94Z" fill="#e0661a" />
      <path d="M88 62 L168 46 V96 L88 112Z" fill="#f5862a" />
      {/* the train on the lid */}
      <g transform="translate(104 64) skewY(-11)">
        <rect x="0" y="6" width="22" height="14" rx="2" fill="#17376a" />
        <rect x="14" y="0" width="8" height="8" rx="1.5" fill="#17376a" />
        <rect x="25" y="9" width="16" height="11" rx="2" fill="#17376a" fillOpacity="0.75" />
        <rect x="44" y="9" width="16" height="11" rx="2" fill="#17376a" fillOpacity="0.75" />
        <path d="M-2 24 H62" stroke="#17376a" strokeWidth="2" />
      </g>
    </svg>
  );
}

/** ad B: ten seconds of the finished train rounding the track */
function TrackArt() {
  return (
    <svg viewBox="0 0 200 130" className="block h-auto w-full" fill="none">
      <defs>
        <path id="track-loop" d="M60 30 H140 A36 36 0 0 1 140 102 H60 A36 36 0 0 1 60 30 Z" />
      </defs>
      <rect width="200" height="130" fill="#e7f0e8" />
      <rect x="0" y="0" width="200" height="130" fill="#eef4fa" />
      <ellipse cx="100" cy="66" rx="70" ry="22" fill="#dbe9d9" />
      <use href="#track-loop" stroke="#8aa0b8" strokeWidth="10" />
      <use href="#track-loop" stroke="#eef4fa" strokeWidth="2" strokeDasharray="3 5" />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x="-8" y="-5" width="16" height="10" rx="2.5" fill={k === 0 ? '#f5862a' : '#17376a'} />
          <animateMotion dur="5s" repeatCount="indefinite" rotate="auto" begin={`${-k * 0.32}s`}>
            <mpath href="#track-loop" />
          </animateMotion>
        </g>
      ))}
    </svg>
  );
}

function AdCard({ letter, label, children, shares = false }: { letter: string; label: string; children: ReactNode; shares?: boolean }) {
  return (
    <div className="relative">
      {shares && (
        <span className="pointer-events-none absolute right-8 top-24 z-10 h-0 w-0">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={`${fx.bubble} absolute grid h-7 w-7 place-items-center rounded-full bg-white text-brand-orange shadow-[0_8px_16px_-8px_rgba(6,22,48,0.8)]`}
              style={{ '--i': i, '--dx': `${(i % 2 ? 1 : -1) * (8 + i * 6)}px` } as CSSProperties}
            >
              <Icon name={i % 2 ? 'heart' : 'share'} className="h-3.5 w-3.5" stroke={2.6} />
            </span>
          ))}
        </span>
      )}
      <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_30px_50px_-28px_rgba(6,22,48,0.9)]">
        <div className="flex items-center gap-2 px-4 py-3">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-orange font-display text-[0.85rem] font-extrabold text-brand-navy">{letter}</span>
          <span className="font-display text-[0.95rem] font-extrabold text-brand-navy">{label}</span>
        </div>
        {children}
        <div className="flex items-center gap-3 px-4 py-3 text-brand-navy/60">
          <Icon name="heart" className="h-5 w-5" stroke={2.2} />
          <Icon name="share" className="h-5 w-5" stroke={2.2} />
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-brand-navy py-1 pl-3 pr-1">
            <span className="h-1.5 w-8 rounded-full bg-white/70" />
            <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-orange text-brand-navy">
              <Icon name="cart" className="h-3 w-3" stroke={2.8} />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

/** the weekly review: shares are nice, but what was left after costs decides the budget */
function WeeklyReview() {
  const rows: { label: string; a: number; b: number; icon: IconName; money?: boolean }[] = [
    { label: 'Passed Around', a: 30, b: 92, icon: 'share' },
    { label: 'Kits Sold', a: 70, b: 56, icon: 'cart' },
    { label: 'What Was Left', a: 82, b: 34, icon: 'dollar', money: true },
  ];
  return (
    <div aria-hidden className={`${CARD} p-8`}>
      <div className="flex items-center gap-3">
        <Tile icon="calendar" tone={TILE_NAVY} size="sm" />
        <span className="font-display text-[1.15rem] font-extrabold text-brand-navy">Weekly Review</span>
        <span className="ml-auto flex items-center gap-3 font-display text-[0.8rem] font-extrabold text-brand-navy/70">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-brand-orange" /> A
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-brand-sky" /> B
          </span>
        </span>
      </div>
      <div className="mt-7 grid gap-6">
        {rows.map((r, ri) => (
          <div key={r.label} className={r.money ? 'rounded-[18px] bg-brand-orange/[0.08] p-4 ring-1 ring-inset ring-brand-orange/30' : 'px-4'}>
            <div className="flex items-center gap-2 font-display text-[0.95rem] font-extrabold text-brand-navy">
              <Icon name={r.icon} className="h-4 w-4 text-brand-orange" stroke={2.6} />
              {r.label}
            </div>
            {(['a', 'b'] as const).map((k, i) => (
              <div key={k} className="mt-2.5 flex items-center gap-3">
                <span className="w-4 font-display text-[0.8rem] font-extrabold text-brand-navy/60">{k.toUpperCase()}</span>
                <span className="h-3 flex-1 overflow-hidden rounded-full bg-[#eef3f9]">
                  <span
                    className={`block h-full origin-left rounded-full transition-transform duration-1000 ease-out group-data-[reveal-state=armed]:scale-x-0 ${k === 'a' ? 'bg-brand-orange' : 'bg-brand-sky'}`}
                    style={{ width: `${r[k]}%`, transitionDelay: `${400 + ri * 300 + i * 120}ms` }}
                  />
                </span>
              </div>
            ))}
            {r.money && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5 pl-7">
                {['Product Costs', 'Fees', 'Shipping', 'Ad Spend'].map((c) => (
                  <span key={c} className="rounded-full bg-white px-2.5 py-0.5 font-sans text-[0.75rem] font-semibold text-brand-ink/60 ring-1 ring-inset ring-[#e3ebf4]">
                    &minus; {c}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-end gap-2">
        <Chip tone="orange">
          <Icon name="chart" className="h-3.5 w-3.5" stroke={2.8} />
          More Budget: A
        </Chip>
      </div>
    </div>
  );
}

function WhichAd() {
  return (
    <section className={`relative isolate overflow-hidden ${NAVY_PANEL} py-28 text-white`}>
      <span aria-hidden className="absolute -left-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(96,160,204,0.22),rgba(96,160,204,0)_65%)]" />
      <span aria-hidden className="absolute -bottom-48 -right-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.18),rgba(245,134,42,0)_65%)]" />
      <div className={WRAP}>
        <RevealOnView>
          <Heading light top="How Do We Decide Which" accent="Ad to Keep Running?" />
        </RevealOnView>
        <div className="mt-12 grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <RevealOnView delay={100}>
            <p className={BODY_LIGHT}>
              Say you run a toy store. We could show the box a model train kit comes in, or run a ten-second clip of the finished train rounding the track. Same kit,
              same price, same audience, same product page. Now we have a question worth testing.{' '}
              <span className="font-semibold text-brand-orange">Which ad gets someone to buy the kit?</span>
            </p>
          </RevealOnView>

          {/* the test: two ads, everything else the same */}
          <RevealOnView delay={150} from="right" className="rounded-[28px] bg-white/[0.06] p-8 ring-1 ring-inset ring-white/12 backdrop-blur-sm">
            <div aria-hidden className="grid grid-cols-2 max-md:grid-cols-1 gap-6">
              <AdCard letter="A" label="The Box">
                <KitBoxArt />
              </AdCard>
              <AdCard letter="B" label="Ten-Second Clip" shares>
                <div className="relative">
                  <TrackArt />
                  <span className="absolute inset-x-0 bottom-0 h-1 bg-brand-navy/15">
                    <span className={`block h-full w-full bg-brand-orange ${fx.progress}`} />
                  </span>
                </div>
              </AdCard>
            </div>
            <div aria-hidden className="mt-6 grid grid-cols-4 max-md:grid-cols-2 gap-2">
              {['Same Kit', 'Same Price', 'Same Audience', 'Same Product Page'].map((s) => (
                <span key={s} className="flex items-center justify-center gap-1.5 rounded-[12px] bg-white/[0.08] px-2 py-2.5 text-center font-display text-[0.8rem] font-extrabold leading-tight text-white ring-1 ring-inset ring-white/10">
                  <span className="text-brand-orange">=</span>
                  {s}
                </span>
              ))}
            </div>
          </RevealOnView>
        </div>

        <div className="mt-16 grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <RevealOnView delay={100} from="left" className="group">
            <WeeklyReview />
          </RevealOnView>
          <RevealOnView delay={200}>
            <p className={BODY_LIGHT}>
              <span className="font-display text-[1.6rem] font-extrabold leading-tight text-white">We review campaigns weekly.</span> That train might get passed
              around by half the hobby club. Great. How many kits did you sell, and what was left after product costs, fees, shipping, and ad spend?{' '}
              <span className="font-semibold text-white">If the box photo quietly brings in more profitable orders, that&rsquo;s the one we&rsquo;d give more budget.</span>{' '}
              If we&rsquo;ve only sold one kit, we&rsquo;d give the test more time.
            </p>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ does a cheaper lead cost you less */

const LEAD_ADS = [
  { name: 'First Ad', inquiries: 20, booked: 1, perInquiry: 15, perJob: 300 },
  { name: 'Second Ad', inquiries: 6, booked: 2, perInquiry: 50, perJob: 150 },
];

/** the table's columns: ad, spend, inquiries, booked, per inquiry, per job */
const LEAD_GRID = 'grid grid-cols-[170px_100px_minmax(0,1.35fr)_minmax(0,0.75fr)_150px_170px] items-center gap-6';
const LEAD_HEAD = 'font-sans text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/45';

/** one row: what each ad's $300 bought, the inquiries as a dot grid with the booked ones in orange */
function LeadRow({ ad, index }: { ad: (typeof LEAD_ADS)[number]; index: number }) {
  const wins = index === 1;
  return (
    <div className={`relative ${LEAD_GRID} px-9 py-7 ${wins ? 'bg-[linear-gradient(90deg,rgba(245,134,42,0.09),rgba(245,134,42,0.02))]' : ''}`}>
      {wins && <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-brand-orange" />}
      <div className="flex items-center gap-3">
        <span className={`grid h-9 w-9 place-items-center rounded-[10px] font-display text-[0.95rem] font-extrabold ${wins ? 'bg-brand-orange text-brand-navy' : 'bg-brand-navy text-white'}`}>
          {index + 1}
        </span>
        <span className="font-display text-[1.15rem] font-extrabold text-brand-navy">{ad.name}</span>
      </div>
      <span className="font-display text-[1.3rem] font-extrabold tabular-nums text-brand-navy">$300</span>

      {/* inquiries: the number and the dots */}
      <div className="flex items-center gap-5">
        <span className="w-10 font-display text-[1.9rem] font-extrabold tabular-nums leading-none text-brand-navy">
          <CountUp value={ad.inquiries} />
        </span>
        <span aria-hidden className="grid grid-cols-10 gap-1.5">
          {Array.from({ length: ad.inquiries }, (_, i) => (
            <span
              key={i}
              className={`h-3.5 w-3.5 rounded-[4px] transition-[transform,opacity] duration-500 ease-out group-data-[reveal-state=armed]:scale-0 group-data-[reveal-state=armed]:opacity-0 ${
                i < ad.booked ? 'bg-brand-orange' : 'bg-[#c9d8e8]'
              }`}
              style={{ transitionDelay: `${300 + index * 250 + i * 35}ms` }}
            />
          ))}
        </span>
      </div>

      {/* booked */}
      <div className="flex items-center gap-3">
        <span className="font-display text-[1.9rem] font-extrabold tabular-nums leading-none text-brand-orange">
          <CountUp value={ad.booked} />
        </span>
        <span aria-hidden className="flex gap-1">
          {Array.from({ length: ad.booked }, (_, i) => (
            <span key={i} className="grid h-6 w-6 place-items-center rounded-full bg-brand-orange text-brand-navy">
              <Icon name="check" className="h-3.5 w-3.5" stroke={3.2} />
            </span>
          ))}
        </span>
      </div>

      {/* per inquiry */}
      <div className="flex flex-col items-start gap-1.5">
        <span className={`font-display text-[1.5rem] font-extrabold tabular-nums leading-none ${wins ? 'text-brand-navy/55' : 'text-brand-sky'}`}>
          $<CountUp value={ad.perInquiry} />
        </span>
        {!wins && <Chip tone="sky">Cheaper Lead</Chip>}
      </div>

      {/* per job */}
      <div>
        {wins ? (
          <span className="inline-flex items-center gap-2.5 rounded-[14px] bg-brand-orange px-4 py-2.5 text-brand-navy shadow-[0_16px_30px_-16px_rgba(245,134,42,0.95)]">
            <Icon name="check" className="h-4 w-4" stroke={3.2} />
            <span className="font-display text-[1.7rem] font-extrabold tabular-nums leading-none">
              $<CountUp value={ad.perJob} />
            </span>
          </span>
        ) : (
          <span className="pl-4 font-display text-[1.7rem] font-extrabold tabular-nums leading-none text-brand-navy/55">
            $<CountUp value={ad.perJob} />
          </span>
        )}
      </div>
    </div>
  );
}

/** the flip: per inquiry the first ad looks cheaper; per booked job the second costs half as much */
function LeadFlip() {
  const groups: { title: string; key: 'perInquiry' | 'perJob'; max: number; winner: number; tone: string }[] = [
    { title: 'Per Inquiry', key: 'perInquiry', max: 50, winner: 0, tone: 'bg-brand-sky' },
    { title: 'Per Booked Job', key: 'perJob', max: 300, winner: 1, tone: 'bg-brand-orange' },
  ];
  return (
    <div aria-hidden className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-8 border-t border-[#e3ebf4] bg-[#f7f9fc] px-9 py-8 max-md:grid-cols-1 max-md:gap-5 max-md:px-5 max-md:py-6">
      {groups.map((g, gi) => (
        <div key={g.title} className={gi ? 'col-start-3 max-md:col-start-auto' : ''}>
          <div className="flex items-center justify-between">
            <span className={LEAD_HEAD}>{g.title}</span>
            <span className={`inline-flex items-center gap-1.5 font-display text-[0.8rem] font-extrabold ${gi ? 'text-brand-orange' : 'text-brand-sky'}`}>
              <Icon name="check" className="h-3.5 w-3.5" stroke={3.2} />
              {LEAD_ADS[g.winner].name}
            </span>
          </div>
          <div className="mt-4 grid gap-2.5">
            {LEAD_ADS.map((ad, i) => (
              <div key={ad.name} className="grid grid-cols-[86px_minmax(0,1fr)_56px] items-center gap-3">
                <span className="font-display text-[0.85rem] font-extrabold text-brand-navy/70">{ad.name}</span>
                <span className="h-3 overflow-hidden rounded-full bg-[#e3ecf5]">
                  <span
                    className={`block h-full origin-left rounded-full transition-transform duration-1000 ease-out group-data-[reveal-state=armed]:scale-x-0 ${i === g.winner ? g.tone : 'bg-[#9fb3c8]'}`}
                    style={{ width: `${(ad[g.key] / g.max) * 100}%`, transitionDelay: `${700 + gi * 300 + i * 150}ms` }}
                  />
                </span>
                <span className={`text-right font-display text-[0.95rem] font-extrabold tabular-nums ${i === g.winner ? 'text-brand-navy' : 'text-brand-navy/50'}`}>${ad[g.key]}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
      {/* the turn between the two */}
      <span className="col-start-2 row-start-1 grid h-12 w-12 place-items-center rounded-full bg-white text-brand-orange max-md:col-start-1 max-md:row-start-2 max-md:rotate-90 max-md:justify-self-center shadow-[0_10px_24px_-12px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#dbe7f2]">
        <Icon name="arrow" className="h-5 w-5" stroke={2.6} />
      </span>
    </div>
  );
}

/** the two $300 ads from the copy, as one report table */
function LeadTable() {
  return (
    <RevealOnView className="group mt-14 overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-46px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4]">
      {/* below 1024 px the six columns don't fit: the table keeps its width and scrolls sideways */}
      <div className="max-lg:overflow-x-auto">
      <div className="max-lg:min-w-[920px]">
      <div aria-hidden className={`${LEAD_GRID} border-b border-[#e3ebf4] bg-[linear-gradient(120deg,#1f4f8f,#17376a_60%,#0d2a55)] px-9 py-4`}>
        {['Ad', 'Spend', 'Inquiries', 'Booked', 'Per Inquiry', 'Per Job'].map((h, i) => (
          <span key={h} className={`font-sans text-[0.72rem] font-extrabold uppercase tracking-[0.16em] ${i === 5 ? 'pl-4 text-brand-orange' : 'text-white/70'}`}>
            {h}
          </span>
        ))}
      </div>
      <div className="divide-y divide-[#e3ebf4]">
        {LEAD_ADS.map((ad, i) => (
          <LeadRow key={ad.name} ad={ad} index={i} />
        ))}
      </div>
      </div>
      </div>
      <LeadFlip />
    </RevealOnView>
  );
}

/** the weekly review's calendar: estimates that turned into work land on it */
function CalendarArt() {
  const jobs = new Set([3, 9, 16, 22, 25]);
  return (
    <div aria-hidden className="group rounded-[20px] bg-white p-5 shadow-[0_24px_44px_-24px_rgba(6,22,48,0.8)]">
      <div className="flex items-center gap-2 text-brand-navy">
        <Icon name="calendar" className="h-5 w-5 text-brand-orange" stroke={2.4} />
        <span className="h-2.5 w-24 rounded-full bg-brand-navy" />
        <span className="ml-auto flex gap-1">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[#eef3f9]">
            <Icon name="chevron" className="h-3 w-3 rotate-180" stroke={3} />
          </span>
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[#eef3f9]">
            <Icon name="chevron" className="h-3 w-3" stroke={3} />
          </span>
        </span>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1.5">
        {Array.from({ length: 28 }, (_, i) => (
          <span
            key={i}
            className={`grid h-9 place-items-center rounded-[8px] ${jobs.has(i) ? 'bg-brand-orange text-brand-navy' : 'bg-[#f1f5f9]'}`}
          >
            {jobs.has(i) && <Icon name="check" className="h-3.5 w-3.5" stroke={3.2} />}
          </span>
        ))}
      </div>
    </div>
  );
}

function CheaperLead() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-28">
      <span aria-hidden className="absolute -right-40 top-24 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.1),rgba(245,134,42,0)_65%)]" />
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <RevealOnView>
            <Tile icon="dollar" tone={TILE_ORANGE} />
            <Heading size="md" top="Does a Cheaper Lead" accent="Actually Cost You Less?" className="mt-6" />
          </RevealOnView>
          <RevealOnView delay={120} className="border-l-[3px] border-brand-orange/70 py-1 pl-9">
            <p className={BODY}>
              Say two ads each spend $300. The first brings in 20 inquiries and one books a job. The second brings in six and two book. Those inquiries cost $15 apiece
              for the first ad and $50 for the second. But you spent <Mark>$300 to book a job with the first ad and $150 per job with the second.</Mark> If those
              jobs have similar margins, we know which ad we&rsquo;d test with more budget.
            </p>
          </RevealOnView>
        </div>

        <LeadTable />

        <RevealOnView
          delay={100}
          className="mt-8 grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] max-lg:grid-cols-1 items-center gap-12 max-lg:gap-8 rounded-[28px] bg-[linear-gradient(120deg,#f7f9fc,#eef4fa)] p-10 max-md:p-6 ring-1 ring-inset ring-[#e3ebf4]"
        >
          <div className="flex items-start gap-5">
            <Tile icon="calendar" tone={TILE_ORANGE} />
            <p className={BODY}>
              Your team knows which estimates turned into work. Bring that information to the weekly review and we can see{' '}
              <span className="font-semibold text-brand-navy">what it actually cost to put a job on your calendar.</span>
            </p>
          </div>
          <CalendarArt />
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ people who looked and left */

/** the product the shopper looked at: a cabinet, plain, or with its actual dimensions and a customer beside it for scale */
function CabinetArt({ dims = false }: { dims?: boolean }) {
  return (
    <svg viewBox="0 0 160 120" className="block h-auto w-full" fill="none">
      <rect width="160" height="120" fill="#eef4fa" />
      <rect x="0" y="104" width="160" height="16" fill="#dfe8f1" />
      <g transform={dims ? 'translate(-14 0)' : undefined}>
        <rect x="50" y="34" width="56" height="64" rx="4" fill="#fff" stroke="#17376a" strokeWidth="2.5" />
        <path d="M78 34v64" stroke="#17376a" strokeWidth="2" />
        <rect x="69" y="58" width="4" height="12" rx="2" fill="#f5862a" />
        <rect x="83" y="58" width="4" height="12" rx="2" fill="#f5862a" />
        <path d="M54 98v6M102 98v6" stroke="#17376a" strokeWidth="3" strokeLinecap="round" />
        {dims && (
          <g stroke="#f5862a" strokeWidth="2" strokeLinecap="round">
            <path pathLength={1} className={fx.measure} d="M50 22H106" />
            <path d="M50 17v10M106 17v10" />
            <path pathLength={1} className={fx.measure} d="M38 34V98" />
            <path d="M33 34h10M33 98h10" />
          </g>
        )}
      </g>
      {dims && (
        <g>
          <circle cx="128" cy="44" r="8" fill="#60a0cc" />
          <path d="M116 104V70a12 12 0 0 1 24 0v34Z" fill="#60a0cc" />
          <path d="M118 74l-12 4" stroke="#60a0cc" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

/** one stop on the shopper's way: a node on the line, a title, and what it looks like */
function JourneyStep({ icon, tone, title, delay, last = false, children }: { icon: IconName; tone: string; title: string; delay: number; last?: boolean; children?: ReactNode }) {
  return (
    <RevealOnView as="li" delay={delay} className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-5">
      {!last && <span aria-hidden className="absolute bottom-[-14px] left-[21px] top-12 border-l-2 border-dashed border-[#c9d8e8]" />}
      <span className={`relative z-10 grid h-11 w-11 place-items-center rounded-full ${tone}`}>
        <Icon name={icon} className="h-5 w-5" stroke={2.3} />
      </span>
      <div className={last ? '' : 'pb-7'}>
        <p className="pt-2.5 font-display text-[1.05rem] font-extrabold leading-none text-brand-navy">{title}</p>
        {children && <div className="mt-4">{children}</div>}
      </div>
    </RevealOnView>
  );
}

/** retargeting as a journey: looked, left, a second ad (the same photo again, or the one that answers the question), and back */
function Retargeting() {
  return (
    <div aria-hidden className="relative rounded-[28px] bg-white p-9 shadow-[0_50px_90px_-50px_rgba(16,54,109,0.75)] ring-1 ring-inset ring-[#dbe7f2]">
      <ol>
        <JourneyStep icon="eye" tone="bg-brand-sky text-white" title="Looked" delay={150}>
          <div className="flex items-center gap-4 rounded-[16px] bg-[#f7f9fc] p-3 ring-1 ring-inset ring-[#e3ebf4]">
            <div className="w-24 shrink-0 overflow-hidden rounded-[10px]">
              <CabinetArt />
            </div>
            <span className="flex flex-1 flex-col gap-2">
              <span className="h-2.5 w-[60%] rounded-full bg-brand-navy" />
              <span className="h-2 w-[40%] rounded-full bg-[#c9d8e8]" />
              <span className="mt-1 h-6 w-24 rounded-full bg-white ring-1 ring-inset ring-[#dbe7f2]" />
            </span>
            {/* still wondering whether it fits */}
            <span className="mr-2 grid h-11 w-11 place-items-center rounded-full rounded-bl-[4px] bg-white font-display text-[1.3rem] font-extrabold text-brand-orange shadow-[0_10px_20px_-10px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#dbe7f2]">
              ?
            </span>
          </div>
        </JourneyStep>

        <JourneyStep icon="exit" tone="bg-[#e6edf5] text-brand-navy/60" title="Left" delay={350} />

        <JourneyStep icon="chat" tone="bg-brand-orange text-brand-navy" title="A Second Ad" delay={550}>
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-4">
            {/* the same photo, a fifth time */}
            <div className="rounded-[18px] bg-[#f7f9fc] p-4 ring-1 ring-inset ring-[#e3ebf4]">
              <div className="relative h-[112px]">
                {[4, 3, 2, 1, 0].map((k) => (
                  <div
                    key={k}
                    className="absolute left-0 top-0 w-[74%] overflow-hidden rounded-[10px] bg-white opacity-75 shadow-[0_8px_16px_-12px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4] grayscale"
                    style={{ transform: `translate(${k * 7}px, ${k * 4}px)` }}
                  >
                    <CabinetArt />
                  </div>
                ))}
                <span className="absolute right-0 top-0 rounded-full bg-white px-2 py-0.5 font-display text-[0.75rem] font-extrabold text-brand-ink/50 ring-1 ring-inset ring-[#dbe7f2]">
                  5th
                </span>
              </div>
              <p className="mt-3 flex items-center gap-2 font-display text-[0.85rem] font-extrabold text-brand-ink/45">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e6edf5]">
                  <Icon name="x" className="h-2.5 w-2.5" stroke={3.2} />
                </span>
                The Same Product Photo
              </p>
            </div>
            {/* the ad that answers the question */}
            <div className="rounded-[18px] bg-[linear-gradient(160deg,rgba(245,134,42,0.14),rgba(245,134,42,0.04))] p-4 shadow-[0_20px_40px_-26px_rgba(245,134,42,0.9)] ring-1 ring-inset ring-brand-orange/45">
              <div className="overflow-hidden rounded-[10px] bg-white ring-1 ring-inset ring-brand-orange/30">
                <CabinetArt dims />
              </div>
              <p className="mt-3 flex items-center gap-2 font-display text-[0.85rem] font-extrabold text-brand-navy">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-orange text-brand-navy">
                  <Icon name="check" className="h-2.5 w-2.5" stroke={3.6} />
                </span>
                Actual Dimensions
              </p>
            </div>
          </div>
        </JourneyStep>

        <JourneyStep icon="return" tone="bg-brand-navy text-brand-orange" title="A Reason to Come Back" delay={800} last>
          <span className="inline-flex items-center gap-3 rounded-full bg-brand-navy py-2 pl-2 pr-5 text-white shadow-[0_14px_28px_-16px_rgba(16,54,109,0.9)]">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-orange text-brand-navy">
              <Icon name="cart" className="h-4 w-4" stroke={2.6} />
            </span>
            <span className="h-2 w-16 rounded-full bg-white/70" />
            <Icon name="check" className="h-4 w-4 text-brand-orange" stroke={3.2} />
          </span>
        </JourneyStep>
      </ol>
    </div>
  );
}

function LookedAndLeft() {
  return (
    <section className="relative isolate overflow-hidden py-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-[center_60%]" style={{ backgroundImage: `url('${IMG}/how-we-work-bg.webp')` }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,rgba(247,249,252,0.8)_35%,rgba(247,249,252,0.82)_75%,#f7f9fc_100%)]" />
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10`}>
        <RevealOnView>
          <Tile icon="return" tone={TILE_NAVY} />
          <Heading size="md" top="What About People" accent={<span className="whitespace-nowrap max-md:whitespace-normal">Who Looked and Left?</span>} className="mt-6" />
          <p className={`${BODY} mt-7`}>
            <span className="font-display text-[1.35rem] font-extrabold text-brand-navy">That&rsquo;s where retargeting can help.</span> A shopper who looked at a
            product may still be wondering whether it fits their space.{' '}
            <Mark>A second ad showing its actual dimensions or a customer using it gives them a reason to come back.</Mark> Seeing the same product photo for the
            fifth time probably won&rsquo;t settle the question.
          </p>
        </RevealOnView>
        <RevealOnView delay={150} from="right">
          <Retargeting />
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ closing: what customers need to see */

function BeforeTheyBuy() {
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
            What Do Customers{' '}
            <br />
            Need to See{' '}
            <br />
            <span className="text-brand-orange">Before They Buy?</span>
          </h2>
          <p className="mt-5 max-w-[92%] font-sans text-[1.1rem] leading-relaxed text-paper/85">
            Tell us what you&rsquo;re trying to sell and show us the photo or video you&rsquo;d send a customer who was on the fence. Already running ads? Bring one
            you thought would work and tell us what happened.
          </p>
          <p className="mt-4 font-display text-[1.25rem] font-bold leading-snug text-white">That&rsquo;s a good place to start.</p>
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

export default function MetaAdsPage() {
  return (
    <>
      <SmoothScroll />
      <FloatingHeader standalone />
      <main className="bg-white font-sans text-brand-ink">
        <Banner />
        <Intro />
        <FromYourTeam />
        <WhoSees />
        <WhichAd />
        <CheaperLead />
        <LookedAndLeft />
        <BeforeTheyBuy />
      </main>
      <Footer />
    </>
  );
}
