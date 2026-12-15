import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { BrandButton } from '@/components/ui/BrandButton';
import { LINKS } from '@/lib/animation/config';

/**
 * Google Ads landing page (desktop only, static for now), served at /homepage-v2/landing.
 * The Figma file (dCyvHCeAlfMlzdxU4NpPNb, node 2210:293) is only a wireframe for content and
 * order; the look is homepage-v2's: mountain photography with a navy wash, frosted navy glass,
 * brand cards, Montserrat Title Case headings with an orange second line, Gus, and a short
 * footer (the Figma's compact one, in v2 styling). The consultant's name is always written as "Chooli". Orange dashed tags mark facts
 * the client still has to confirm (no invented numbers).
 */

export const metadata: Metadata = {
  title: 'Google Ads Management for Louisville & Southern Indiana | Chooli',
  description:
    'Book a free 20-minute Google Ads review with Chooli. See where your ad budget is leaking, using your own account data.',
  robots: { index: false, follow: false },
};

const PHONE = '812-987-7007';
const TEL = 'tel:+18129877007';
const IMG = '/homepage-v2/images';
const TOWNS = ['Louisville, KY', 'Jeffersonville, IN', 'New Albany, IN', 'Clarksville, IN', 'Sellersburg, IN'];

/* ------------------------------------------------------------------ icons */

type IconName =
  | 'phone' | 'pin' | 'user' | 'globe' | 'filter' | 'phone-off' | 'home' | 'check' | 'x' | 'star'
  | 'chevron' | 'search' | 'chart' | 'compass' | 'flag' | 'arrow' | 'quote' | 'shield' | 'clock';

const ICONS: Record<IconName, ReactNode> = {
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </>
  ),
  filter: <path d="M4 5h16l-6.2 7.6V19l-3.6-1.8v-4.6Z" />,
  'phone-off': (
    <>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
      <path d="M3 3l18 18" />
    </>
  ),
  home: (
    <>
      <path d="M4 11l8-7 8 7" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  star: <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8Z" />,
  chevron: <path d="M6 9l6 6 6-6" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
  chart: <path d="M4 19.5h16M7 16v-4M12 16V8M17 16v-7" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5Z" />
    </>
  ),
  flag: <path d="M5 21V4M5 4h11l-2 4 2 4H5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  quote: <path d="M10 7H6.5A1.5 1.5 0 0 0 5 8.5V12h4v5H5M19 7h-3.5A1.5 1.5 0 0 0 14 8.5V12h4v5h-4" />,
  shield: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6Z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
};

function Icon({ name, className = 'h-5 w-5', fill = false, stroke = 2 }: { name: IconName; className?: string; fill?: boolean; stroke?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill={fill ? 'currentColor' : 'none'}
      stroke={fill ? 'none' : 'currentColor'}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ shared bits */

/** dashed orange tag for details the client still has to confirm */
function Todo({ children, dark = false, block = false }: { children: ReactNode; dark?: boolean; block?: boolean }) {
  return (
    <span
      className={`${block ? 'flex w-full' : 'inline-flex'} items-center gap-1.5 rounded-md border-[1.5px] border-dashed px-2 py-0.5 align-middle font-sans text-[14px] font-bold leading-snug ${
        dark ? 'border-brand-orange/70 bg-brand-orange/12 text-[#ffc08f]' : 'border-[#c2541a] bg-[#fdf1e9] text-[#8a3a0f]'
      }`}
    >
      {children}
    </span>
  );
}

function Stars({ className = 'h-[18px] w-[18px]' }: { className?: string }) {
  return (
    <span className="flex gap-[3px] text-brand-orange" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" fill className={className} />
      ))}
    </span>
  );
}

function Eyebrow({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <p className={`flex items-center gap-2 font-sans text-[0.82rem] font-extrabold uppercase tracking-[0.18em] text-brand-orange ${center ? 'justify-center' : ''}`}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
      {children}
    </p>
  );
}

/** v2 heading: Title Case, Montserrat 800, second part orange */
function Heading({ top, accent, light = false, className = '' }: { top: ReactNode; accent: ReactNode; light?: boolean; className?: string }) {
  return (
    <h2 className={`mt-3 font-display text-[clamp(2.6rem,3.5vw,3.75rem)] max-md:text-[2.1rem] font-extrabold leading-[1.08] tracking-[-0.03em] ${light ? 'text-white' : 'text-brand-navy'} ${className}`}>
      {top}
      <br />
      <span className="text-brand-orange">{accent}</span>
    </h2>
  );
}

const WRAP = 'mx-auto w-full max-w-[1280px] px-10 max-lg:px-8 max-md:px-5';

/* ------------------------------------------------------------------ content */

const LEAKS: { icon: IconName; title: string; body: string; card: string; tile: string }[] = [
  {
    icon: 'globe',
    title: 'Your Ads Show Outside Your Area',
    body: 'Google’s default location setting includes people “interested in” Louisville, not just people who are here. A Jeffersonville plumber can end up paying for clicks from Ohio.',
    card: 'bg-[linear-gradient(90deg,#ff9a45,#f5862a,#e0661a)]',
    tile: 'bg-[linear-gradient(150deg,#ff9a45,#f5862a_50%,#e0661a)] text-brand-navy',
  },
  {
    icon: 'filter',
    title: 'You Pay For Searches You’d Never Want',
    body: 'Without a negative keyword list, ads show for job hunters, free templates and do-it-yourself questions.',
    card: 'bg-[linear-gradient(90deg,#1f4f8f,#17376a,#0d2a55)]',
    tile: 'bg-[linear-gradient(150deg,#1f4f8f,#17376a_55%,#0d2a55)] text-brand-orange',
  },
  {
    icon: 'phone-off',
    title: 'Phone Calls Aren’t Tracked',
    body: 'If Google can’t see which clicks turned into calls, it can’t learn which searches bring you customers.',
    card: 'bg-[linear-gradient(90deg,#3a78bf,#1f559b,#174580)]',
    tile: 'bg-[linear-gradient(150deg,#3a78bf,#1f559b_55%,#174580)] text-white',
  },
  {
    icon: 'home',
    title: 'Every Ad Goes To Your Homepage',
    body: 'Someone who searched for a specific service wants that service on the first screen, not your company history.',
    card: 'bg-[linear-gradient(90deg,#8cc2e6,#60a0cc,#4a87b5)]',
    tile: 'bg-[linear-gradient(150deg,#8cc2e6,#60a0cc_55%,#4a87b5)] text-white',
  },
];

const REPORT_ROWS = [
  { search: 'roofing jobs louisville', who: 'Job seeker' },
  { search: 'free roof inspection checklist', who: 'Wants a free download' },
  { search: 'how to fix a roof leak myself', who: 'Doing it themselves' },
  { search: 'roofer cincinnati', who: 'Outside your area' },
];

const FIRST_TWO_WEEKS = [
  'A full review of your current account, or a fresh build if you’re new to ads',
  'Tracking for phone calls and form leads',
  'Location targeting limited to the areas you actually serve',
  'Keyword and negative keyword lists built for your services',
  'New ad copy written for each service',
];

const EVERY_MONTH = [
  'Weekly search term reviews to cut wasted spend',
  'Bid and budget adjustments based on what brings calls',
  'Ad testing, so the better message wins',
  'A plain-English report showing what each lead cost',
  'A monthly call with Chooli',
];

const STEPS: { icon: IconName; label: string; title: string; body: string }[] = [
  {
    icon: 'search',
    label: 'Day 1',
    title: 'Free Review Call',
    body: 'Twenty minutes. We look at your account, or your goals if you’re starting fresh, and tell you honestly whether Google Ads makes sense for you.',
  },
  {
    icon: 'compass',
    label: 'Weeks 1–2',
    title: 'Setup & Launch',
    body: 'We build or fix the account, set up call and form tracking, and launch.',
  },
  {
    icon: 'chart',
    label: 'Every month',
    title: 'Monthly Management',
    body: 'You see what you spent, what each lead cost, and what we changed to bring that cost down.',
  },
];

/** real Google reviews from the reference; the consultant's name and pronouns are swapped in [brackets] */
const REVIEWS = [
  {
    quote:
      '[Chooli] is one of the best out there! [They] always [do] what [they say they are] going to do, and [their] follow up is fantastic. Very knowledgeable and does a great job at explaining things in a simple way for a tough industry to understand',
    name: 'Austin Richmer',
  },
  {
    quote:
      'I consider [Chooli] both a friend and business partner. [They are] on the forefront of digital marketing strategies. I have seen first hand the success [they have] brought to [their] clients with solid strategy and the know-how to get it done. If you are looking to grow your business I strongly recommend reaching out to [the team at] Chooli!',
    name: 'Anthony Nicks',
  },
];

const FAQS: { q: string; a: ReactNode; note?: string }[] = [
  {
    q: 'Do I own my Google Ads account if I leave?',
    a: 'Yes. Your account is set up in your business’s name and you keep full access, always.',
    note: 'Account ownership answer: Chooli to confirm before launch',
  },
  { q: 'Is there a long-term contract?', a: <Todo>Chooli&apos;s contract terms (to confirm)</Todo> },
  {
    q: 'How much do I need to spend on ads?',
    a: (
      <>
        We&apos;ll recommend a starting budget on your review call, based on what clicks cost for your services around Louisville. The minimum we work with
        is <Todo>Chooli&apos;s minimum ad spend, to confirm</Todo> a month.
      </>
    ),
  },
  {
    q: 'How soon will I see leads?',
    a: 'Ads can start showing within days of launch. The first four to six weeks are for learning which searches turn into calls, so judge the results at around 90 days.',
  },
  {
    q: 'What will I see in my reports?',
    a: 'One plain-English report a month: what you spent, how many calls and form leads came in, what each lead cost, and what we changed.',
  },
  {
    q: 'Why not let my Google rep or automated campaigns handle it?',
    a: 'Automated campaigns decide on their own where your money goes, and a Google rep won’t check your search terms every week. We do, and we cut the searches that never turn into customers.',
  },
];

/* ------------------------------------------------------------------ sections */

/** fixed header in the v2 style: logo tile + frosted navy pill on the left, phone + CTA on the right */
function LandingHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1480px] items-center justify-between px-10 pt-5 max-lg:px-6 max-md:px-4 max-md:pt-4">
        <div className="flex items-center gap-2.5">
          <a href="/homepage-v2/" aria-label="Chooli Digital Marketing home" className="hdr-logo pointer-events-auto flex h-[44px] w-[52px] items-center overflow-hidden rounded-[10px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/homepage-v2/brand/chooli-logo.svg" alt="" className="h-full w-full object-contain" />
          </a>
          <span className="hdr-menu pointer-events-auto flex h-[44px] items-center gap-2 rounded-[10px] px-4 max-lg:hidden font-sans text-[0.78rem] font-extrabold uppercase tracking-[0.16em] text-paper">
            <Icon name="flag" className="h-4 w-4 text-brand-orange" stroke={2.4} />
            Google Ads Management
          </span>
        </div>
        <div className="pointer-events-auto flex items-center gap-2.5">
          <a
            href={TEL}
            aria-label={`Call ${PHONE}`}
            className="hdr-menu flex h-[46px] items-center gap-2.5 rounded-full pl-1.5 pr-5 max-md:pr-1.5 font-display text-[1.05rem] font-extrabold tracking-[0.02em] text-paper"
          >
            <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-brand-orange text-brand-navy">
              <Icon name="phone" className="h-4 w-4" stroke={2.4} />
            </span>
            <span className="max-md:hidden">{PHONE}</span>
          </a>
          <BrandButton href="#book" size="sm" icon="down">
            Book Free Review
          </BrandButton>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const field =
    'h-11 w-full rounded-[12px] border border-white/15 bg-white/[0.07] px-4 font-sans text-[1.05rem] text-paper placeholder:text-paper/40 outline-none transition-[border-color,background-color,box-shadow] duration-200 hover:border-white/25 focus:border-brand-orange focus:bg-white/[0.1] focus:shadow-[0_0_0_3px_rgba(245,134,42,0.22)]';
  const label = 'mb-1.5 block font-sans text-[0.74rem] font-extrabold uppercase tracking-[0.14em] text-paper/70';
  const select = `${field} appearance-none pr-10 [&>option]:bg-brand-navy [&>option]:text-paper`;

  return (
    <section className="relative isolate overflow-hidden bg-brand-deep text-white">
      {/* mountain photograph + navy wash: strong on the left behind the copy, clear in the middle */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-[center_70%]" style={{ backgroundImage: `url('${IMG}/loader-bg.webp')` }} />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,32,66,0.94)_0%,rgba(16,54,109,0.82)_34%,rgba(23,55,106,0.35)_62%,rgba(23,55,106,0.55)_100%),linear-gradient(180deg,rgba(4,26,53,0.55)_0%,rgba(4,26,53,0)_30%,rgba(4,26,53,0)_70%,rgba(13,42,85,0.95)_100%)]"
      />
      <span aria-hidden className="absolute -left-40 top-1/3 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.22),rgba(245,134,42,0)_65%)]" />

      <div className={`${WRAP} grid min-h-[100svh] grid-cols-[minmax(0,1fr)_460px] items-center gap-16 max-lg:gap-10 pb-28 pt-32 max-lg:min-h-0 max-lg:grid-cols-1 max-lg:pb-12 max-md:pt-28`}>
        {/* pitch */}
        <div>
          <Eyebrow>Louisville &amp; Southern Indiana</Eyebrow>
          <h1 className="mt-5 font-display text-[clamp(3.4rem,4.3vw,4.9rem)] max-md:text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.035em] [text-shadow:0_0.2vw_1.2vw_rgba(6,22,48,0.35)]">
            Google Ads That
            <br />
            Make Your <span className="text-brand-orange">Phone Ring.</span>
          </h1>
          <p className="mt-6 max-w-[38rem] font-sans text-[1.3rem] leading-[1.65] text-paper/85 max-md:text-[1.08rem]">
            If your ads get clicks but your phone stays quiet, something in the setup is costing you money. Book a free 20-minute review and Chooli will show
            you where it&apos;s going, using your own account data.
          </p>

          <div className="mt-9 flex items-center gap-6 max-md:flex-col max-md:items-start max-md:gap-5">
            <BrandButton href="#book" icon="down">
              Book My Free Ads Review
            </BrandButton>
            <a href={TEL} className="group flex items-center gap-3 font-sans text-[1.05rem] font-semibold text-paper/85 hover:text-white">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 ring-1 ring-inset ring-white/25 transition-colors group-hover:bg-brand-orange group-hover:text-brand-navy">
                <Icon name="phone" className="h-[18px] w-[18px]" />
              </span>
              <span>
                <span className="block text-[0.76rem] font-extrabold uppercase tracking-[0.16em] text-paper/60">Or call Chooli</span>
                <span className="font-display text-[1.25rem] font-extrabold">{PHONE}</span>
              </span>
            </a>
          </div>

          {/* glass proof chips */}
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-3 rounded-2xl bg-white/[0.08] px-4 py-3 ring-1 ring-inset ring-white/15 backdrop-blur-md">
              <Stars />
              <span className="font-sans text-[0.98rem] font-semibold">Rated 5.0 on Google by local business owners</span>
            </span>
            <span className="flex items-center gap-2.5 rounded-2xl bg-white/[0.08] px-4 py-3 font-sans text-[0.98rem] font-semibold ring-1 ring-inset ring-white/15 backdrop-blur-md">
              <Icon name="user" className="h-[18px] w-[18px] text-brand-orange" />
              You work with Chooli directly
            </span>
            <Todo dark>Live Google reviews widget</Todo>
          </div>
        </div>

        {/* lead form: the v2 dark glass card */}
        <form
          id="book"
          action="#"
          className="relative scroll-mt-28 overflow-hidden rounded-[26px] border border-[rgba(96,160,204,0.32)] bg-[linear-gradient(150deg,rgba(16,54,109,0.92)_0%,rgba(23,55,106,0.9)_55%,rgba(13,42,85,0.95)_100%)] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_40px_80px_-40px_rgba(4,26,53,0.9)] backdrop-blur-xl"
        >
          <span aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.28),rgba(245,134,42,0)_65%)]" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-orange/15 px-3 py-1 font-sans text-[0.76rem] font-extrabold uppercase tracking-[0.16em] text-brand-orange ring-1 ring-inset ring-brand-orange/40">
              <Icon name="clock" className="h-3.5 w-3.5" stroke={2.4} />
              Free &middot; 20 minutes
            </span>
            <h2 className="mt-4 font-display text-[1.9rem] font-extrabold leading-[1.15] tracking-[-0.02em]">
              Book Your Free <span className="text-brand-orange">Ads Review</span>
            </h2>
            <p className="mt-2.5 font-sans text-[0.98rem] leading-relaxed text-paper/70">
              Chooli will call you back within <Todo dark>response time</Todo> to pick a time.
            </p>

            <div className="mt-6 grid grid-cols-2 max-md:grid-cols-1 gap-x-3.5 gap-y-4">
              <div>
                <label htmlFor="lp-name" className={label}>Your name</label>
                <input id="lp-name" name="name" autoComplete="name" placeholder="Jane Smith" className={field} />
              </div>
              <div>
                <label htmlFor="lp-business" className={label}>Business</label>
                <input id="lp-business" name="business" autoComplete="organization" placeholder="Smith Roofing" className={field} />
              </div>
              <div>
                <label htmlFor="lp-phone" className={label}>Phone</label>
                <input id="lp-phone" name="phone" type="tel" autoComplete="tel" placeholder="(812) 555-0123" className={field} />
              </div>
              <div>
                <label htmlFor="lp-email" className={label}>Email</label>
                <input id="lp-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" className={field} />
              </div>
              <div className="col-span-2">
                <label htmlFor="lp-running" className={label}>Running Google Ads now?</label>
                <div className="relative">
                  <select id="lp-running" name="running" defaultValue="" className={select}>
                    <option value="" disabled>Choose one…</option>
                    <option>Yes</option>
                    <option>No</option>
                    <option>Not sure</option>
                  </select>
                  <Icon name="chevron" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-orange" stroke={2.6} />
                </div>
              </div>
              <div className="col-span-2">
                <label htmlFor="lp-budget" className={label}>Monthly ad budget</label>
                <div className="relative">
                  <select id="lp-budget" name="budget" defaultValue="" className={select}>
                    <option value="" disabled>Choose one…</option>
                    <option>Under $1,000</option>
                    <option>$1,000 – $3,000</option>
                    <option>$3,000 – $10,000</option>
                    <option>Over $10,000</option>
                  </select>
                  <Icon name="chevron" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-orange" stroke={2.6} />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-3">
              <BrandButton type="button" className="!w-full justify-center">
                Book My Free Ads Review
              </BrandButton>
              <p className="flex items-center gap-2 font-sans text-[0.88rem] text-paper/60">
                <Icon name="shield" className="h-4 w-4 text-brand-orange" />
                Free, 20 minutes, no obligation.
              </p>
            </div>
          </div>
        </form>
      </div>

      {/* towns band along the bottom of the hero */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-[rgba(10,32,66,0.55)] backdrop-blur-md max-lg:relative">
        <div className={`${WRAP} flex h-[72px] items-center justify-between gap-6 whitespace-nowrap max-xl:h-auto max-xl:flex-wrap max-xl:gap-y-3 max-xl:py-5`}>
          <p className="flex items-center gap-2.5 font-sans text-[0.78rem] font-extrabold uppercase tracking-[0.16em] text-paper/60">
            <Icon name="pin" className="h-4 w-4 text-brand-orange" />
            Serving
          </p>
          <ul className="flex flex-1 items-center justify-between gap-3 max-xl:basis-full max-xl:flex-wrap max-xl:justify-start max-xl:gap-x-3 max-xl:gap-y-2 max-xl:order-last">
            {TOWNS.map((t, i) => (
              <li key={t} className="flex items-center gap-3 font-display text-[1.02rem] font-bold text-paper/90">
                {i > 0 && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-orange/80" />}
                {t}
              </li>
            ))}
          </ul>
          <Todo dark>Google Partner badge, only if confirmed</Todo>
        </div>
      </div>
    </section>
  );
}

function Leaks() {
  return (
    <section className="relative overflow-hidden bg-white py-28 text-brand-ink">
      <div className={WRAP}>
        <div className="flex items-end justify-between gap-10 max-lg:flex-col max-lg:items-start max-lg:gap-5">
          <div>
            <Eyebrow>Where the money goes</Eyebrow>
            <Heading top="Four Places Local Ad" accent="Budgets Usually Leak." />
          </div>
          <p className="max-w-[30rem] pb-2 font-sans text-[1.15rem] leading-relaxed text-brand-ink/70">
            Most accounts we review lose money in the same few spots. Here&apos;s what we check first.
          </p>
        </div>

        {/* clean white cards: brand colour lives in the top bar and the icon tile, text stays dark on white */}
        <div className="mt-14 grid grid-cols-4 max-xl:grid-cols-2 max-md:grid-cols-1 gap-5">
          {LEAKS.map((l, i) => (
            <article
              key={l.title}
              className="group relative flex flex-col overflow-hidden rounded-[24px] bg-white p-7 pt-8 shadow-[0_24px_50px_-34px_rgba(16,54,109,0.55)] ring-1 ring-inset ring-[#e3ebf4] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-30px_rgba(16,54,109,0.55)] hover:ring-brand-orange/40"
            >
              <span aria-hidden className={`absolute inset-x-0 top-0 h-[5px] ${l.card}`} />
              <div className="flex items-start justify-between">
                <span className={`grid h-14 w-14 place-items-center rounded-2xl shadow-[0_14px_28px_-14px_rgba(16,54,109,0.8)] ${l.tile}`}>
                  <Icon name={l.icon} className="h-7 w-7" />
                </span>
                <span className="font-display text-[1.9rem] font-extrabold leading-none text-[#dbe5f0] transition-colors duration-300 group-hover:text-brand-orange/50">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-7 font-display text-[1.45rem] font-extrabold leading-[1.25] tracking-[-0.01em] text-brand-navy">{l.title}</h3>
              <p className="mt-3 font-sans text-[1.05rem] leading-[1.65] text-brand-ink/70">{l.body}</p>
            </article>
          ))}
        </div>

        {/* Gus points at an example search terms report */}
        <div className="relative mt-24 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] max-lg:grid-cols-1 items-center gap-6 overflow-hidden rounded-[32px] bg-[linear-gradient(180deg,#eef5fb_0%,#f7f9fc_100%)] px-14 max-md:px-5 max-lg:px-8 pt-14 ring-1 ring-inset ring-[#dbe7f2]">
          <div className="self-start">
            <Eyebrow>A real-world example</Eyebrow>
            <h3 className="mt-3 font-display text-[2.6rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-brand-navy max-md:text-[2rem]">
              Who&apos;s Really
              <br />
              <span className="text-brand-orange">Clicking Your Ads?</span>
            </h3>
            <p className="mt-4 max-w-[28rem] font-sans text-[1.12rem] leading-relaxed text-brand-ink/70">
              A search terms report shows the exact words people typed before they clicked. Here&apos;s what one can look like before anyone cleans it up.
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/gus-point.webp`} alt="Gus, the Chooli mascot, pointing at the report" width={755} height={666} loading="lazy" className="-mb-px mt-4 block w-[400px] max-w-full" />
          </div>

          <figure className="mb-14 overflow-hidden rounded-[22px] bg-white shadow-[0_40px_80px_-40px_rgba(16,54,109,0.55)] ring-1 ring-[#dbe7f2]">
            <div className="flex items-center justify-between bg-[linear-gradient(120deg,#10366d_0%,#17376a_60%,#1f559b_100%)] px-7 py-5 text-white">
              <div>
                <p className="font-display text-[1.25rem] font-extrabold">Search Terms Report</p>
                <p className="mt-0.5 font-sans text-[0.92rem] text-paper/70">Example: a roofing company in New Albany</p>
              </div>
              <span className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 font-sans text-[0.76rem] font-extrabold uppercase tracking-[0.14em] ring-1 ring-inset ring-white/20">
                <span className="h-2 w-2 rounded-full bg-brand-orange" />
                Example
              </span>
            </div>
            <div className="flex justify-between bg-[#f2f6fb] px-7 py-3 font-sans text-[0.76rem] font-extrabold uppercase tracking-[0.14em] text-brand-ink/60">
              <span>Search someone typed</span>
              <span>Who it really was</span>
            </div>
            <ul>
              {REPORT_ROWS.map((r) => (
                <li key={r.search} className="flex items-center gap-4 border-t border-[#e8eef5] px-7 py-4 max-md:gap-3 max-md:px-4">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#fdeee4] text-[#c2541a]">
                    <Icon name="x" className="h-3.5 w-3.5" stroke={2.6} />
                  </span>
                  <span className="flex-1 font-sans text-[1.08rem] font-semibold text-brand-ink/55 line-through decoration-[#c2541a]/50">{r.search}</span>
                  <span className="rounded-full bg-[#fdf1e9] px-3 py-1 font-sans text-[0.85rem] font-bold text-[#8a3a0f]">{r.who}</span>
                </li>
              ))}
              <li className="flex items-center gap-4 border-t border-[#e8eef5] bg-[linear-gradient(90deg,rgba(245,134,42,0.12),rgba(245,134,42,0.02))] px-7 py-4 max-md:gap-3 max-md:px-4">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-orange text-brand-navy">
                  <Icon name="check" className="h-4 w-4" stroke={2.8} />
                </span>
                <span className="flex-1 font-sans text-[1.08rem] font-extrabold text-brand-navy">roof repair new albany</span>
                <span className="rounded-full bg-brand-navy px-3 py-1 font-sans text-[0.85rem] font-bold text-white">A real customer</span>
              </li>
            </ul>
            <figcaption className="border-t border-[#e8eef5] px-7 py-4 font-sans text-[0.92rem] leading-relaxed text-brand-ink/60">
              An illustration of what we look for. Your review uses your own account&apos;s searches.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/** what's included, on the v2 mountain photograph with frosted panels */
function Included() {
  const cards = [
    { tag: 'Basecamp', when: 'In the first two weeks', items: FIRST_TWO_WEEKS, icon: 'compass' as IconName },
    { tag: 'The climb', when: 'Every month after that', items: EVERY_MONTH, icon: 'flag' as IconName },
  ];
  return (
    <section className="relative isolate overflow-hidden py-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-[center_40%]" style={{ backgroundImage: `url('${IMG}/how-we-work-bg.webp')` }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.55)_35%,rgba(247,249,252,0.6)_75%,#f7f9fc_100%)]" />

      <div className={WRAP}>
        <div className="text-center">
          <Eyebrow center>What&apos;s included</Eyebrow>
          <Heading top="Everything We Handle" accent="When We Run Your Ads." className="mx-auto" />
        </div>

        <div className="mt-14 grid grid-cols-2 max-md:grid-cols-1 gap-6">
          {cards.map((c, ci) => (
            <div
              key={c.tag}
              className="rounded-[26px] bg-white/80 p-10 max-md:p-6 shadow-[0_30px_70px_-40px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-white backdrop-blur-xl"
            >
              <div className="flex items-center gap-4">
                <span
                  className={`grid h-14 w-14 place-items-center rounded-2xl text-white shadow-[0_14px_30px_-14px_rgba(16,54,109,0.8)] ${
                    ci === 0 ? 'bg-[linear-gradient(150deg,#7db6dc,#60a0cc_42%,#1f559b)]' : 'bg-[linear-gradient(150deg,#ff9a45,#f5862a_50%,#e0661a)]'
                  }`}
                >
                  <Icon name={c.icon} className="h-7 w-7" />
                </span>
                <div>
                  <p className="font-sans text-[0.76rem] font-extrabold uppercase tracking-[0.18em] text-brand-orange">{c.tag}</p>
                  <h3 className="font-display text-[1.75rem] font-extrabold text-brand-navy">{c.when}</h3>
                </div>
              </div>
              <ul className="mt-8 flex flex-col gap-4">
                {c.items.map((it) => (
                  <li key={it} className="flex gap-3.5 font-sans text-[1.12rem] leading-[1.55] text-brand-ink">
                    <span className="mt-[2px] grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-orange text-brand-navy">
                      <Icon name="check" className="h-3.5 w-3.5" stroke={3} />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** three steps on a trail line, in the style of the v2 How We Work icon tiles */
function Steps() {
  return (
    <section className="relative bg-paper py-28">
      <div className={WRAP}>
        <div className="flex items-end justify-between gap-10 max-lg:flex-col max-lg:items-start max-lg:gap-5">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <Heading top="Three Steps." accent="No Runaround." />
          </div>
          <BrandButton href="#book" icon="up-right" tone="light">
            Start With Step One
          </BrandButton>
        </div>

        <ol className="relative mt-16 grid grid-cols-3 max-md:grid-cols-1 gap-6">
          {/* trail: dashed line behind the nodes */}
          <span aria-hidden className="absolute left-[16%] right-[16%] top-[44px] border-t-2 border-dashed border-brand-orange/45" />
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative flex h-full flex-col items-center text-center">
              <span className="relative grid h-[88px] w-[88px] place-items-center rounded-[26px] bg-[linear-gradient(150deg,#7db6dc,#60a0cc_42%,#1f559b)] text-white shadow-[0_24px_40px_-20px_rgba(16,54,109,0.9)] ring-8 ring-paper">
                <Icon name={s.icon} className="h-9 w-9" />
                <span className="absolute -right-2.5 -top-2.5 grid h-9 w-9 place-items-center rounded-full bg-brand-orange font-display text-[1.05rem] font-extrabold text-brand-navy ring-4 ring-paper">
                  {i + 1}
                </span>
              </span>
              <div className="mt-8 w-full flex-1 rounded-[24px] bg-white px-8 pb-9 pt-7 shadow-[0_24px_50px_-36px_rgba(16,54,109,0.55)] ring-1 ring-inset ring-[#e3ebf4]">
                <p className="font-sans text-[0.76rem] font-extrabold uppercase tracking-[0.18em] text-brand-orange">{s.label}</p>
                <h3 className="mt-2 font-display text-[1.6rem] font-extrabold text-brand-navy">{s.title}</h3>
                <p className="mt-3 font-sans text-[1.08rem] leading-[1.6] text-brand-ink/70">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#10366d_0%,#17376a_55%,#0d2a55_100%)] py-28 text-white">
      <span aria-hidden className="absolute inset-0 -z-10 bg-cover bg-[center_62%] opacity-10 mix-blend-screen" style={{ backgroundImage: `url('${IMG}/how-we-work-bg.webp')` }} />
      <span aria-hidden className="absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.22),rgba(245,134,42,0)_65%)]" />

      <div className={WRAP}>
        <div className="flex items-end justify-between gap-10 max-lg:flex-col max-lg:items-start max-lg:gap-5">
          <div>
            <Eyebrow>Google reviews</Eyebrow>
            <Heading top="What Local Owners" accent="Say About Chooli." light />
          </div>
          <div className="flex items-center gap-5 rounded-[20px] bg-white/[0.06] px-6 py-4 ring-1 ring-inset ring-white/12">
            <span className="font-display text-[3rem] font-extrabold leading-none">5.0</span>
            <span>
              <Stars />
              <a
                href="https://www.google.com/search?q=Chooli+Digital+Marketing+reviews"
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 block font-sans text-[0.92rem] font-semibold text-paper/75 underline decoration-brand-orange/60 decoration-2 underline-offset-4 hover:text-brand-orange"
              >
                Read all reviews on Google
              </a>
            </span>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 max-md:grid-cols-1 gap-6">
          {REVIEWS.map((r) => (
            <blockquote
              key={r.name}
              className="relative flex flex-col rounded-[26px] bg-white/[0.06] p-10 max-md:p-6 ring-1 ring-inset ring-white/12 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.09]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-orange text-brand-navy">
                <Icon name="quote" className="h-6 w-6" stroke={2.4} />
              </span>
              <p className="mt-6 font-display text-[1.3rem] font-semibold leading-[1.6] text-paper/95">&ldquo;{r.quote}&rdquo;</p>
              <footer className="mt-auto flex items-center gap-3 pt-8">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[linear-gradient(150deg,#7db6dc,#1f559b)] font-display text-[1.12rem] font-extrabold">
                  {r.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-sans text-[1.08rem] font-bold">{r.name}</span>
                  <span className="flex items-center gap-2 font-sans text-[0.88rem] text-paper/60">
                    <Stars className="h-3.5 w-3.5" /> Google review
                  </span>
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

/** case study: a before -> change -> result path, waiting for one real, approved result */
function CaseStudy() {
  const cols: { label: string; todo: string; icon: IconName; tone: string }[] = [
    { label: 'Before', todo: 'The problem they had', icon: 'phone-off', tone: 'bg-[#eef4fa] text-brand-ridge' },
    { label: 'What we changed', todo: 'The specific fixes', icon: 'compass', tone: 'bg-[#eef4fa] text-brand-ridge' },
    { label: 'Result', todo: 'Cost per lead or lead count, with date range and source', icon: 'chart', tone: 'bg-brand-orange text-brand-navy' },
  ];
  return (
    <section className="bg-white py-28">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] max-lg:grid-cols-1 items-center gap-12 max-lg:gap-8">
          <div>
            <Eyebrow>Case study</Eyebrow>
            <Heading top="How One Local" accent="Account Changed." />
            <div className="mt-6 flex flex-wrap items-center gap-2 font-sans text-[1.12rem] font-semibold text-brand-ink/70">
              <Todo>Business type</Todo> in <Todo>town</Todo>
            </div>
            <div className="mt-5">
              <Todo>Needs one real Google Ads result from Chooli, with written client permission</Todo>
            </div>
          </div>

          <div className="relative grid grid-cols-3 max-md:grid-cols-1 gap-4">
            {cols.map((c, i) => (
              <div key={c.label} className="relative flex flex-col rounded-[22px] bg-white p-6 shadow-[0_24px_50px_-36px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4]">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${c.tone}`}>
                  <Icon name={c.icon} className="h-6 w-6" />
                </span>
                <p className="mt-5 font-sans text-[0.76rem] font-extrabold uppercase tracking-[0.18em] text-brand-navy">{c.label}</p>
                <div className="mt-3">
                  <Todo block>{c.todo}</Todo>
                </div>
                {i < cols.length - 1 && (
                  <span className="absolute -right-[22px] top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 max-md:-bottom-[22px] max-md:right-1/2 max-md:top-auto max-md:translate-x-1/2 max-md:translate-y-0 max-md:rotate-90 place-items-center rounded-full bg-brand-navy text-white ring-4 ring-white">
                    <Icon name="arrow" className="h-4 w-4" stroke={2.6} />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** meet Chooli + the fit check, side by side over paper */
function MeetAndFit() {
  return (
    <section className="bg-paper py-28">
      <div className={WRAP}>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-lg:grid-cols-1 items-center gap-16 max-lg:gap-10">
          <div className="relative">
            <div className="overflow-hidden rounded-[30px] shadow-[0_40px_80px_-44px_rgba(16,54,109,0.8)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}/industries-bar-bg.webp`} alt="" className="block aspect-[5/4] w-full object-cover object-[60%_50%]" loading="lazy" />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 flex items-center justify-between gap-4 rounded-[20px] bg-[linear-gradient(120deg,#10366d_0%,#17376a_100%)] px-6 py-4 text-white shadow-[0_24px_50px_-24px_rgba(4,26,53,0.9)]">
              <span className="flex items-center gap-3 font-sans text-[1.05rem] font-semibold">
                <Icon name="pin" className="h-5 w-5 text-brand-orange" />
                Based in <Todo dark>town or address Chooli wants shown</Todo>
              </span>
            </div>
            <div className="absolute left-5 top-5">
              <Todo>Swap for a real team photo (no stock photos)</Todo>
            </div>
          </div>

          <div>
            <Eyebrow>Meet Chooli</Eyebrow>
            <Heading top="You'll Work With" accent="Chooli Directly." />
            <p className="mt-6 max-w-[38rem] font-sans text-[1.22rem] leading-[1.7] text-brand-ink/75">
              No account managers and no handoffs. Chooli works with businesses across Louisville, Jeffersonville, New Albany, Clarksville and Sellersburg,
              and we&apos;re happy to meet in person.
            </p>
            <ul className="mt-7 grid grid-cols-2 max-md:grid-cols-1 gap-3">
              {['No account managers', 'No handoffs', 'Local to Southern Indiana', 'Happy to meet in person'].map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 font-sans text-[1.05rem] font-semibold text-brand-navy ring-1 ring-inset ring-[#e3ebf4]">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-orange text-brand-navy">
                    <Icon name="check" className="h-3.5 w-3.5" stroke={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <BrandButton href={TEL} icon="phone" ariaLabel={`Call Chooli at ${PHONE}`}>
                Call Chooli at {PHONE}
              </BrandButton>
            </div>
          </div>
        </div>

        {/* fit check */}
        <div className="mt-32 text-center">
          <Eyebrow center>Before you book</Eyebrow>
          <Heading top="Is This A Fit" accent="For Your Business?" className="mx-auto" />
        </div>
        <div className="mt-12 grid grid-cols-2 max-md:grid-cols-1 gap-6">
          <div className="relative overflow-hidden rounded-[26px] bg-[linear-gradient(150deg,#1f4f8f_0%,#17376a_55%,#0d2a55_100%)] p-10 max-md:p-6 text-white shadow-[0_30px_60px_-36px_rgba(16,54,109,0.8)]">
            <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.3),rgba(245,134,42,0)_65%)]" />
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-orange text-brand-navy">
              <Icon name="check" className="h-6 w-6" stroke={3} />
            </span>
            <h3 className="mt-6 font-display text-[1.9rem] font-extrabold">A Good Fit If&hellip;</h3>
            <p className="relative mt-3 font-sans text-[1.18rem] leading-[1.8] text-paper/85">
              You&apos;re a local service business ready to spend at least <Todo dark>Chooli&apos;s minimum ad spend</Todo> a month on ads, and you want to know
              what every dollar returned.
            </p>
          </div>
          <div className="rounded-[26px] bg-white p-10 max-md:p-6 ring-1 ring-inset ring-[#dbe5f0]">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#eef2f7] text-brand-ink/60">
              <Icon name="x" className="h-6 w-6" stroke={2.6} />
            </span>
            <h3 className="mt-6 font-display text-[1.9rem] font-extrabold text-brand-navy">Probably Not A Fit If&hellip;</h3>
            <p className="mt-3 font-sans text-[1.18rem] leading-[1.8] text-brand-ink/70">
              You need results this week, or your budget is under that amount. We&apos;ll tell you on the call, and point you to something that suits you better.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** v2 FAQ layout: heading left, accordion right (native details, no JS) */
function LandingFaq() {
  return (
    <section className="bg-white py-28">
      <div className={`${WRAP} grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] max-lg:grid-cols-1 gap-14 max-lg:gap-10`}>
        <div className="sticky top-28 self-start max-lg:static">
          <Eyebrow>FAQ</Eyebrow>
          <Heading top="Your Questions," accent="Answered." />
          <p className="mt-5 max-w-[26rem] font-sans text-[1.12rem] leading-relaxed text-brand-ink/70">
            Something else on your mind?{' '}
            <a href={TEL} className="whitespace-nowrap font-semibold text-brand-orange underline decoration-brand-orange/50 decoration-2 underline-offset-4 hover:text-brand-warm">
              Call {PHONE}
            </a>
            .
          </p>
        </div>

        <ul className="border-t border-[#e1e9f2]">
          {FAQS.map((f, i) => (
            <li key={f.q} className="border-b border-[#e1e9f2]">
              <details open={i === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="flex-1 font-display text-[1.3rem] font-bold leading-snug text-brand-navy transition-colors group-open:text-brand-orange group-hover:text-brand-orange">
                    {f.q}
                  </span>
                  <span
                    aria-hidden
                    className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-orange/12 text-brand-orange ring-1 ring-inset ring-brand-orange/35 transition-colors duration-300 group-open:bg-brand-orange group-open:text-brand-navy"
                  >
                    <span className="absolute h-[2px] w-3.5 rounded-full bg-current" />
                    <span className="absolute h-3.5 w-[2px] rounded-full bg-current transition-transform duration-300 group-open:rotate-90 group-open:scale-y-0" />
                  </span>
                </summary>
                <div className="max-w-[46rem] pb-6 pr-14 font-sans text-[1.12rem] leading-[1.7] text-brand-ink/75">{f.a}</div>
              </details>
              {f.note && (
                <div className="-mt-2 pb-5">
                  <Todo>{f.note}</Todo>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** closing CTA on the v2 summit artwork (Gus climbing to the Chooli flag) */
function SummitClose() {
  return (
    <section className="relative isolate aspect-[1946/808] max-lg:aspect-auto w-full overflow-hidden text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: `url('${IMG}/summit-cta-bg-new.webp')` }} />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(48%_34%_at_50%_0%,rgba(23,55,106,0.55)_0%,rgba(23,55,106,0)_100%),linear-gradient(180deg,rgba(29,61,108,0)_72%,rgba(29,61,108,0.55)_90%,#1d3d6c_100%),linear-gradient(90deg,rgba(14,40,80,0.92)_0%,rgba(23,55,106,0.8)_28%,rgba(23,55,106,0.38)_46%,rgba(23,55,106,0)_62%)] max-lg:bg-[linear-gradient(180deg,rgba(14,40,80,0.9)_0%,rgba(23,55,106,0.84)_100%)]"
      />
      <div className="absolute left-[12%] top-[14%] w-[36%]">
        <Eyebrow>Free 20-minute review</Eyebrow>
        <h2 className="mt-4 font-display text-[3.5vw] max-lg:text-[clamp(1.9rem,5.6vw,2.7rem)] max-md:whitespace-normal font-extrabold leading-[1.12] tracking-[-0.025em] [text-shadow:0_0.2vw_1.2vw_rgba(6,22,48,0.35)]">
          Find Out What Your
          <br />
          Ad Budget Is
          <br />
          <span className="text-brand-orange">Really Buying.</span>
        </h2>
        <p className="mt-5 max-w-[34rem] font-sans text-[1.25rem] leading-relaxed text-paper/85">
          Twenty minutes with Chooli, your own account on screen, and a straight answer.
        </p>
        <div className="mt-8 flex flex-col items-start gap-4">
          <BrandButton href="#book" icon="up-right">
            Book My Free Ads Review
          </BrandButton>
          <a href={TEL} className="font-sans text-[1.12rem] font-bold text-white underline decoration-brand-orange/70 decoration-2 underline-offset-4 hover:text-brand-orange">
            or call {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}

/** short footer from the wireframe (logo, copyright, phone, email, privacy) in v2 styling;
 *  continues the summit section's navy so the page ends on one dark band */
function LandingFooter() {
  const pill =
    'group flex items-center gap-3 rounded-full bg-white/[0.06] py-2 pl-2 pr-5 ring-1 ring-inset ring-white/12 transition-colors duration-300 hover:bg-white/[0.1] hover:ring-brand-orange/50';
  return (
    <footer className="relative bg-[linear-gradient(180deg,#1d3d6c_0%,#10366d_100%)] text-paper">
      <div className={`${WRAP} flex items-center justify-between gap-10 border-t border-white/10 py-8 max-lg:flex-col max-lg:items-start max-lg:gap-6`}>
        <div className="flex items-center gap-4">
          <a href="/homepage-v2/" aria-label="Chooli Digital Marketing home" className="block h-[56px] w-[58px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/homepage-v2/brand/chooli-logo.svg" alt="" className="h-full w-full object-contain" />
          </a>
          <div>
            <p className="font-display text-[1.12rem] font-extrabold">Chooli Digital Marketing</p>
            <p className="mt-0.5 font-sans text-[0.9rem] text-paper/55">&copy; 2026 Chooli Digital Marketing. All rights reserved.</p>
          </div>
        </div>

        <nav aria-label="Contact" className="flex items-center gap-3 max-md:flex-col max-md:items-start">
          <a href={TEL} className={pill}>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-orange text-brand-navy">
              <Icon name="phone" className="h-4 w-4" stroke={2.4} />
            </span>
            <span className="font-display text-[1.05rem] font-extrabold tracking-[0.02em]">{PHONE}</span>
          </a>
          <a href={LINKS.email} className={pill}>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-brand-orange ring-1 ring-inset ring-white/15">
              <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </span>
            <span className="font-sans text-[1rem] font-semibold">support@choolidigitalmarketing.com</span>
          </a>
          <a
            href={`${LINKS.site}/privacy-policy`}
            className="ml-3 font-sans text-[0.95rem] font-semibold text-paper/70 underline decoration-brand-orange/60 decoration-2 underline-offset-4 transition-colors hover:text-brand-orange"
          >
            Privacy Policy
          </a>
        </nav>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ page */

export default function LandingPage() {
  return (
    <div className="bg-white font-sans text-brand-ink">
      <LandingHeader />
      <main>
        <Hero />
        <Leaks />
        <Included />
        <Steps />
        <Reviews />
        <CaseStudy />
        <MeetAndFit />
        <LandingFaq />
        <SummitClose />
      </main>
      <LandingFooter />
    </div>
  );
}
