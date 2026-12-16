'use client';

/**
 * A blog post's reading page.
 * - Hero: the blog's snowy summit (its loading still, slowly drifting), the title with its last word
 *   in the warm shimmer and a brush stroke, the post's subtitle, its facts as glass pills, and the
 *   post's drawing (components/blog/covers) in a pane of glass that tilts toward the pointer.
 * - The article (lib/article dresses the post's own HTML): a large opening with a drop cap,
 *   numbered sections, the Quick Answer card, pull quotes, checklists, report-style tables and the
 *   post's calls to action as the brand button. Blocks rise in as they are reached.
 * - Beside it, the trail: the sections as waypoints on a mountain path, an orange line that climbs
 *   with the reading, the current waypoint lit; a flag at the summit (the end of the article).
 * - Then the FAQ, "Leave A Reply" (the live page's comment form: POST /api/comments) and three
 *   more posts.
 * Copy: the post's own words and the live page's labels.
 */

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { BrandButton } from '@/components/ui/BrandButton';
import { ServiceFaq } from '@/components/service/ServiceFaq';
import { scrollPageTo } from '@/components/ui/SmoothScroll';
import { postDate, type BlogPost, type FullPost, type PostComment } from '@/lib/blog';
import type { Article } from '@/lib/article';
import { PostArt } from './covers';
import { Card } from './BlogStory';

/** the blog's summit without Gus (a still of its scene), behind the hero */
const POSTER = '/homepage-v2/images/blog-post-bg.webp';
const WRAP = 'relative mx-auto w-full max-w-[1320px] px-12 max-lg:px-8 max-md:px-5';

/* ------------------------------------------------------------------ styles */

const CSS = `
@keyframes pa-word { from { transform: translateY(40%) rotate(3deg); opacity: 0; filter: blur(8px); } to { transform: none; opacity: 1; filter: none; } }
@keyframes pa-shine { to { background-position: 200% 50%; } }
@keyframes pa-draw { to { stroke-dashoffset: 0; } }
@keyframes pa-drift { from { transform: scale(1.06) translate3d(0, 0, 0); } to { transform: scale(1.14) translate3d(-1.5%, -1%, 0); } }
@keyframes pa-pulse { 0% { box-shadow: 0 0 0 0 rgba(245,134,42,0.55); } 100% { box-shadow: 0 0 0 12px rgba(245,134,42,0); } }
@keyframes pa-gleam { 0% { left: -45%; } 30%, 100% { left: 130%; } }

.pa-rim {
  position: absolute; inset: 0; border-radius: inherit; padding: 1.5px; pointer-events: none;
  background: linear-gradient(140deg, rgba(255,255,255,0.95), rgba(255,255,255,0.3) 22%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.18) 78%, rgba(255,255,255,0.65));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}

/* ---- the article ---- */
.pa-body { color: rgba(36,51,73,0.86); font-size: 1.13rem; line-height: 1.85; }
.pa-body > * + * { margin-top: 1.15em; }
.pa-body p { text-wrap: pretty; }
.pa-body strong { color: var(--color-brand-navy); font-weight: 700; }
.pa-body a:not(.cb-btn) {
  color: var(--color-brand-navy); font-weight: 650; text-decoration: none;
  background: linear-gradient(rgba(245,134,42,0.22), rgba(245,134,42,0.22)) no-repeat 0 100% / 100% 0.36em;
  transition: background-size 0.35s ease, color 0.35s ease;
}
.pa-body a:not(.cb-btn):hover { background-size: 100% 100%; color: #0f2a55; }

.pa-lede { font-size: 1.42rem; line-height: 1.6; color: var(--color-brand-navy); font-weight: 500; }
.pa-lede::first-letter {
  float: left; font-family: var(--font-display); font-weight: 800; font-size: 4.3em; line-height: 0.82; margin: 0.06em 0.12em 0 0;
  background: linear-gradient(160deg, #ffb067, #f5862a 55%, #d9621a); -webkit-background-clip: text; background-clip: text; color: transparent;
}

/* section headings, numbered like trail waypoints */
.pa-h { position: relative; scroll-margin-top: 120px; margin-top: 2.6em !important; padding-top: 1.3em; display: flex; align-items: flex-start; gap: 0.85rem;
  font-family: var(--font-display); font-weight: 800; font-size: 1.95rem; line-height: 1.18; letter-spacing: -0.02em; color: var(--color-brand-navy); text-transform: capitalize; }
.pa-h::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, rgba(245,134,42,0.55), rgba(225,233,242,1) 30%, rgba(225,233,242,0)); }
.pa-h__n { flex: none; margin-top: 0.2em; display: grid; place-items: center; height: 2.1rem; min-width: 2.1rem; padding: 0 0.55rem; border-radius: 999px;
  font-family: var(--font-display); font-size: 0.82rem; font-weight: 800; letter-spacing: 0.04em; color: #fff;
  background: linear-gradient(150deg, #ffb067, #f5862a 60%, #e0681a); box-shadow: 0 8px 18px -8px rgba(245,134,42,0.9); }
.pa-h__n--go { background: var(--color-brand-navy); box-shadow: 0 8px 18px -8px rgba(23,55,106,0.8); }
.pa-h__n--go svg { width: 0.95rem; height: 0.95rem; }
.pa-body h2:not(.pa-h), .pa-body h3:not(.pa-h):not(.pa-quick__title) { scroll-margin-top: 120px; margin-top: 2.2em; font-family: var(--font-display); font-weight: 800; font-size: 1.4rem; line-height: 1.25; letter-spacing: -0.015em; color: var(--color-brand-navy); text-transform: capitalize; }
.pa-body h4 { margin-top: 1.8em; font-family: var(--font-display); font-weight: 800; font-size: 1.12rem; color: var(--color-brand-navy); text-transform: capitalize; }

/* Quick Answer */
.pa-quick { position: relative; overflow: hidden; margin: 2.4em 0 !important; padding: 2rem 2.2rem 2.1rem 6.1rem; border-radius: 26px; color: rgba(255,255,255,0.88);
  background: radial-gradient(120% 140% at 100% 0%, rgba(245,134,42,0.28), rgba(245,134,42,0) 45%), linear-gradient(150deg, #1f4a8a, #17376a 55%, #10284f);
  box-shadow: 0 34px 60px -38px rgba(16,40,79,0.95), inset 0 1px 0 rgba(255,255,255,0.14); }
.pa-quick::after { content: ''; position: absolute; inset: auto -10% -40% 30%; height: 70%; background: url('/homepage-v2/images/how-we-work-bg.webp') center 30% / cover; opacity: 0.12; mix-blend-mode: screen; pointer-events: none; -webkit-mask-image: radial-gradient(closest-side, #000 55%, transparent); mask-image: radial-gradient(closest-side, #000 55%, transparent); }
.pa-quick__icon { position: absolute; left: 1.9rem; top: 2rem; display: grid; place-items: center; width: 2.9rem; height: 2.9rem; border-radius: 14px; color: #fff;
  background: linear-gradient(150deg, #ffb067, #f5862a 60%, #e0681a); box-shadow: 0 12px 24px -10px rgba(245,134,42,0.95); }
.pa-quick__icon svg { width: 1.35rem; height: 1.35rem; }
.pa-quick__label { margin: 0 !important; font-size: 0.74rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; color: #ffc58a; }
.pa-quick__title { margin-top: 0.35rem !important; font-family: var(--font-display); font-weight: 800; font-size: 1.5rem; line-height: 1.2; color: #fff; text-transform: capitalize; }
.pa-quick p:last-child { position: relative; margin-top: 0.85rem; font-size: 1.16rem; line-height: 1.75; }

/* pull quotes */
.pa-punch { position: relative; margin: 2.3em 0 !important; padding: 0.6em 0 0.6em 1.5em; border-left: 4px solid; border-image: linear-gradient(#ffb067, #f5862a, rgba(245,134,42,0.15)) 1; }
.pa-punch::before { content: '\\201C'; position: absolute; left: 0.35em; top: -0.55em; font-family: var(--font-display); font-weight: 800; font-size: 5rem; line-height: 1; color: rgba(245,134,42,0.16); pointer-events: none; }
.pa-punch p { position: relative; font-family: var(--font-display); font-weight: 800; font-size: 2.05rem; line-height: 1.18; letter-spacing: -0.025em; color: var(--color-brand-navy); text-wrap: balance; }
.pa-punch p + p { margin-top: 0.15em; }
.pa-punch p:nth-child(2n) { background: linear-gradient(90deg, #f5862a, #ff7a4a); -webkit-background-clip: text; background-clip: text; color: transparent; }

/* checklists */
.pa-list { list-style: none; padding: 0; }
.pa-list li { position: relative; padding-left: 2.1em; }
.pa-list li + li { margin-top: 0.55em; }
.pa-list li::before { content: ''; position: absolute; left: 0; top: 0.32em; width: 1.3em; height: 1.3em; border-radius: 999px;
  background: rgba(245,134,42,0.14) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23e0681a' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4 8-9'/%3E%3C/svg%3E") center / 62% no-repeat; }
.pa-list--grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.65rem 0.9rem; }
.pa-list--grid li + li { margin-top: 0; }
.pa-list--grid li { padding: 0.72em 1em 0.72em 2.85em; border-radius: 14px; background: #fff; border: 1px solid #e1e9f2; font-size: 1.02rem; line-height: 1.45; color: var(--color-brand-navy); font-weight: 600;
  box-shadow: 0 14px 30px -26px rgba(23,55,106,0.6); transition: transform 0.3s ease, border-color 0.3s ease; }
.pa-list--grid li:hover { transform: translateY(-2px); border-color: rgba(245,134,42,0.45); }
.pa-list--grid li::before { left: 0.95em; top: 50%; transform: translateY(-50%); }
.pa-body ol { list-style: none; padding: 0; counter-reset: pa-step; }
.pa-body ol li { counter-increment: pa-step; position: relative; padding: 0.15em 0 0.9em 3.2em; }
.pa-body ol li::before { content: counter(pa-step); position: absolute; left: 0; top: 0; display: grid; place-items: center; width: 2.2em; height: 2.2em; border-radius: 999px; font-family: var(--font-display); font-weight: 800; font-size: 0.9em; color: #fff; background: var(--color-brand-navy); }
.pa-body ol li:not(:last-child)::after { content: ''; position: absolute; left: 1.08em; top: 2.2em; bottom: 0; width: 2px; background: linear-gradient(#f5862a, rgba(245,134,42,0.1)); }

/* tables */
.pa-table { margin: 2em 0 !important; overflow-x: auto; border-radius: 20px; border: 1px solid #e1e9f2; background: #fff; box-shadow: 0 26px 50px -38px rgba(23,55,106,0.6); }
.pa-table table { width: 100%; border-collapse: collapse; font-size: 1rem; line-height: 1.5; }
.pa-table thead th { padding: 1.05rem 1.25rem; text-align: left; font-family: var(--font-display); font-weight: 800; font-size: 0.82rem; letter-spacing: 0.08em; text-transform: uppercase; color: #fff; background: var(--color-brand-navy); }
.pa-table thead th *, .pa-quick strong { color: inherit; }
.pa-table thead th:nth-child(2) { background: linear-gradient(150deg, #f79a46, #f5862a 60%, #e0681a); }
.pa-table thead th:nth-child(3) { background: #1f4a8a; }
.pa-table tbody th, .pa-table tbody td { padding: 1rem 1.25rem; text-align: left; vertical-align: top; border-top: 1px solid #edf2f8; }
.pa-table tbody th { font-family: var(--font-display); font-weight: 800; font-size: 0.95rem; color: var(--color-brand-navy); }
.pa-table tbody td { color: rgba(36,51,73,0.82); }
.pa-table tbody tr:nth-child(even) { background: #f9fbfd; }
.pa-table tbody tr { transition: background-color 0.25s ease; }
.pa-table tbody tr:hover { background: rgba(245,134,42,0.06); }

.pa-cta { margin: 2.2em 0 !important; }

/* blocks rise in as they are reached (only once the script runs, so the page reads without it) */
.pa-js .pa-body > * { opacity: 0; transform: translateY(22px); transition: opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1); }
.pa-js .pa-body > .pa-in { opacity: 1; transform: none; }
.pa-h.pa-in::before { animation: pa-grow 1.2s cubic-bezier(0.65,0,0.35,1) both; transform-origin: left; }
@keyframes pa-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* tablets and phones */
@media (max-width: 1023.98px) {
  .pa-h { scroll-margin-top: 170px; }
  .pa-body h2:not(.pa-h), .pa-body h3:not(.pa-h):not(.pa-quick__title) { scroll-margin-top: 170px; }
}
@media (max-width: 767.98px) {
  .pa-body { font-size: 1.04rem; line-height: 1.78; }
  .pa-lede { font-size: 1.2rem; }
  .pa-h { font-size: 1.45rem; gap: 0.65rem; margin-top: 2.2em !important; padding-top: 1.1em; }
  .pa-h__n { height: 1.8rem; min-width: 1.8rem; font-size: 0.72rem; margin-top: 0.05em; }
  .pa-body h2:not(.pa-h), .pa-body h3:not(.pa-h):not(.pa-quick__title) { font-size: 1.22rem; }
  .pa-quick { padding: 1.4rem 1.3rem 1.5rem; border-radius: 20px; }
  .pa-quick__icon { position: static; margin-bottom: 0.9rem; width: 2.5rem; height: 2.5rem; }
  .pa-quick__title { font-size: 1.25rem; }
  .pa-quick p:last-child { font-size: 1.02rem; }
  .pa-punch { padding-left: 1.1em; }
  .pa-punch p { font-size: 1.55rem; }
  .pa-list--grid { grid-template-columns: minmax(0, 1fr); gap: 0.5rem; }
  .pa-list--grid li { font-size: 0.98rem; }
  .pa-table { border-radius: 16px; }
  .pa-table table { min-width: 560px; font-size: 0.92rem; }
  .pa-table thead th, .pa-table tbody th, .pa-table tbody td { padding: 0.8rem 0.9rem; }
  .pa-cta .cb-btn { max-width: 100%; }
  .pa-cta .cb-btn__label { white-space: normal; line-height: 1.25; }
}

@media (prefers-reduced-motion: reduce) {
  .pa-anim { animation: none !important; }
  .pa-js .pa-body > * { opacity: 1; transform: none; transition: none; }
}
`;

/* ------------------------------------------------------------------ small pieces */

const Icon = {
  calendar: 'M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 3.5',
  chat: 'M4 5h16v11H9l-5 4z',
  mountain: 'M3 19 9.5 8l3.5 6 2-3 6 8z',
  flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
  chevron: 'M9 6l6 6-6 6',
};
function Svg({ d, className = 'h-4 w-4' }: { d: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-4 inline-flex items-center gap-2.5 font-sans text-[0.76rem] font-extrabold uppercase tracking-[0.2em] ${light ? 'text-[#ffc58a]' : 'text-[#b9510f]'}`}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-orange shadow-[0_0_0_4px_rgba(245,134,42,0.18)]" />
      {children}
    </p>
  );
}

/** a heading word that rises in out of a blur; warm ones carry the slow shimmer */
function Word({ on, i, warm, children }: { on: boolean; i: number; warm?: boolean; children: ReactNode }) {
  return (
    <span className="inline-block">
      <span className={`inline-block ${on ? 'pa-anim [animation:pa-word_1100ms_cubic-bezier(0.16,1,0.3,1)_both]' : 'opacity-0'}`} style={on ? { animationDelay: `${i * 90}ms` } : undefined}>
        {warm ? (
          <span className="pa-anim inline-block bg-[linear-gradient(90deg,#ffd59a,#ffb067_25%,#ff7a4a_50%,#ffb067_75%,#ffd59a)] bg-[length:200%_100%] bg-clip-text text-transparent [animation:pa-shine_6s_linear_infinite] [filter:drop-shadow(0_6px_28px_rgba(255,130,50,0.35))]">
            {children}
          </span>
        ) : (
          children
        )}
      </span>
    </span>
  );
}

function Pill({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 font-sans text-[0.82rem] max-md:px-3 max-md:py-1.5 max-md:text-[0.74rem] font-semibold text-white/90 ring-1 ring-inset ring-white/25 backdrop-blur-md">
      <span className="text-[#ffc58a]">
        <Svg d={icon} />
      </span>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ hero */

function Hero({ post, dek, comments }: { post: FullPost; dek: string; comments: number }) {
  const [on, setOn] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 150);
    return () => clearTimeout(t);
  }, []);
  // the glass pane leans toward the pointer
  const tilt = (e: React.PointerEvent) => {
    const el = frame.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${x * 9}deg`);
    el.style.setProperty('--rx', `${-y * 7}deg`);
  };
  const reset = () => {
    frame.current?.style.setProperty('--ry', '-6deg');
    frame.current?.style.setProperty('--rx', '3deg');
  };

  const words = post.title.split(/\s+/);
  const last = words.pop() ?? '';

  return (
    <section aria-labelledby="post-title" className="relative h-[86svh] min-h-[700px] overflow-clip bg-[#17376a] max-lg:h-auto max-lg:min-h-0">
      <div aria-hidden className="absolute inset-0 overflow-clip">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={POSTER} alt="" fetchPriority="high" className="pa-anim absolute inset-0 h-full w-full object-cover [animation:pa-drift_26s_ease-in-out_infinite_alternate]" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(13,30,66,0.86),rgba(16,36,78,0.62)_45%,rgba(16,36,78,0.18)_80%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,rgba(10,22,52,0.55),rgba(10,22,52,0))]" />
        <div className="absolute inset-x-0 bottom-0 h-[22%] bg-[linear-gradient(to_bottom,rgba(247,249,252,0),rgba(247,249,252,0.85)_72%,#f7f9fc)]" />
      </div>

      {/* phones and tablets: the story, then the drawing below it */}
      <div className={`${WRAP} grid h-full grid-cols-12 items-center gap-x-10 pb-[12svh] pt-[110px] max-lg:flex max-lg:flex-col max-lg:items-stretch max-lg:pb-20 max-lg:pt-[128px] max-md:pb-16 max-md:pt-[108px]`}>
        <div className="col-span-7">
          <nav aria-label="Breadcrumb" className={`mb-7 flex items-center gap-2 font-sans text-[0.78rem] max-md:mb-5 max-md:text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/70 transition-opacity duration-700 ${on ? 'opacity-100' : 'opacity-0'}`}>
            <a href="/homepage-v2/blog/" className="rounded-full bg-white/10 px-3 py-1.5 text-[#ffc58a] ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/20">
              Blog
            </a>
            <Svg d={Icon.chevron} className="h-3.5 w-3.5 text-white/45" />
            <span className="truncate capitalize">{post.title}</span>
          </nav>

          <h1 id="post-title" className="relative font-display text-[clamp(3rem,4.4vw,4.6rem)] max-lg:text-[clamp(2.35rem,8.4vw,4.2rem)] font-extrabold capitalize leading-[1.03] tracking-[-0.045em] text-white [text-shadow:0_6px_40px_rgba(10,16,50,0.45)]">
            {words.map((w, i) => (
              <span key={i}>
                <Word on={on} i={i}>
                  {w}
                </Word>{' '}
              </span>
            ))}
            <span className="relative inline-block">
              <Word on={on} i={words.length} warm>
                {last}
              </Word>
              {/* a brush stroke draws itself under the last word */}
              <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[0.1em] left-[1%] h-[0.2em] w-[98%] overflow-visible">
                <defs>
                  <linearGradient id="pa-brush" x1="0" x2="1">
                    <stop offset="0" stopColor="#ffd59a" />
                    <stop offset="0.55" stopColor="#ffb067" />
                    <stop offset="1" stopColor="#ff7a4a" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 16C60 7 130 5 200 9s80 6 96 3"
                  pathLength={1}
                  fill="none"
                  stroke="url(#pa-brush)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  className={on ? 'pa-anim [animation:pa-draw_1100ms_cubic-bezier(0.65,0,0.35,1)_900ms_forwards]' : ''}
                  style={{ filter: 'drop-shadow(0 0 8px rgba(255,150,70,0.6))' }}
                />
              </svg>
            </span>
          </h1>

          {dek && (
            <p className={`mt-7 max-w-[34ch] font-display text-[1.5rem] font-bold max-md:mt-5 max-md:text-[1.18rem] capitalize leading-[1.3] text-white/88 transition-[opacity,transform] delay-[600ms] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              {dek}
            </p>
          )}

          <div className={`mt-9 flex flex-wrap gap-2.5 max-md:mt-6 max-md:gap-2 transition-[opacity,transform] delay-[850ms] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            <Pill icon={Icon.calendar}>
              <time dateTime={post.date}>{postDate(post.date)}</time>
            </Pill>
            <Pill icon={Icon.user}>{post.author}</Pill>
            <Pill icon={Icon.clock}>
              <span className="uppercase tracking-[0.12em] text-[0.74rem] font-extrabold">Read Time</span>
              <span aria-hidden className="h-1 w-1 rounded-full bg-brand-orange" />
              {post.readTime}
            </Pill>
            <Pill icon={Icon.chat}>
              {comments} Comment{comments !== 1 ? 's' : ''}
            </Pill>
          </div>
        </div>

        {/* the post's drawing, in a pane of glass that leans toward the pointer */}
        <div className="col-span-5 [perspective:1400px] max-lg:mt-12 max-lg:w-full max-lg:max-w-[560px] max-md:mt-10" onPointerMove={tilt} onPointerLeave={reset}>
          <div
            ref={frame}
            style={{ ['--rx' as string]: '3deg', ['--ry' as string]: '-6deg' }}
            className={`relative rounded-[30px] transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] [transform:rotateX(var(--rx))_rotateY(var(--ry))] ${on ? 'opacity-100' : 'opacity-0'}`}
          >
            <span aria-hidden className="pointer-events-none absolute inset-x-8 -bottom-8 top-12 rounded-[40px] bg-[rgba(6,16,44,0.55)] blur-3xl" />
            <div className="relative overflow-clip rounded-[30px] bg-[linear-gradient(160deg,rgba(255,255,255,0.24),rgba(255,255,255,0.06)_45%,rgba(255,255,255,0.12))] p-4 shadow-[inset_0_0_14px_rgba(255,255,255,0.22),inset_0_-12px_24px_-14px_rgba(10,24,60,0.4)] backdrop-blur-[12px] backdrop-brightness-[1.1] backdrop-saturate-[1.6]">
              <span aria-hidden className="pa-anim pointer-events-none absolute -top-1/4 left-[-45%] z-10 h-[150%] w-[22%] rotate-[18deg] bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.32),rgba(255,255,255,0))] [animation:pa-gleam_7s_ease-in-out_2s_infinite]" />
              <div className="relative overflow-clip rounded-[20px] shadow-[0_18px_36px_-20px_rgba(8,20,50,0.8)]">
                <div className="aspect-[16/10]">
                  <PostArt slug={post.slug} />
                </div>
              </div>
              <span aria-hidden className="pa-rim" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the trail (contents) */

function Trail({ article, readTime, progress, active, onGo }: { article: Article; readTime: string; progress: number; active: number; onGo: (id: string) => void }) {
  const done = progress >= 0.995;
  const list = useRef<HTMLDivElement>(null);
  // a long post's trail scrolls inside the card, keeping the current waypoint in view
  useEffect(() => {
    const box = list.current;
    const item = box?.querySelectorAll('li')[active] as HTMLElement | undefined;
    if (!box || !item) return;
    const target = item.offsetTop - box.clientHeight / 2 + item.offsetHeight / 2;
    box.scrollTo({ top: Math.max(0, target), behavior: 'smooth' });
  }, [active]);
  return (
    <nav aria-label="On This Page" className="relative overflow-clip rounded-[24px] border border-[#e1e9f2] bg-white/80 p-6 shadow-[0_30px_60px_-44px_rgba(23,55,106,0.65)] backdrop-blur-md">
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 font-sans text-[0.74rem] font-extrabold uppercase tracking-[0.2em] text-[#b9510f]">
          <Svg d={Icon.mountain} className="h-4 w-4 text-brand-orange" />
          On This Page
        </p>
        <span className="font-display text-[0.8rem] font-extrabold tabular-nums text-brand-navy/60">{Math.round(progress * 100)}%</span>
      </div>

      <div ref={list} data-lenis-prevent className="relative -mx-2 max-h-[calc(100svh-330px)] overflow-y-auto px-2 [mask-image:linear-gradient(to_bottom,transparent,#000_14px,#000_calc(100%-22px),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <ol className="relative py-2">
        {/* the path, and the climbed part of it */}
        <span aria-hidden className="absolute bottom-3 left-[11px] top-3 w-[2px] rounded-full bg-[repeating-linear-gradient(to_bottom,#d6e0ec_0_5px,transparent_5px_10px)]" />
        <span aria-hidden className="absolute left-[11px] top-3 w-[2px] rounded-full bg-[linear-gradient(#ffb067,#f5862a)] transition-[height] duration-300" style={{ height: `calc((100% - 24px) * ${progress})` }} />
        {article.toc.map((t, i) => {
          const state = i < active ? 'past' : i === active ? 'now' : 'next';
          return (
            <li key={t.id} className="relative">
              <button
                type="button"
                onClick={() => onGo(t.id)}
                aria-current={state === 'now' ? 'location' : undefined}
                className="group flex w-full cursor-pointer items-start gap-3.5 rounded-[12px] py-1.5 pr-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              >
                <span
                  aria-hidden
                  className={`relative z-10 mt-[3px] grid h-6 w-6 shrink-0 place-items-center rounded-full text-[0.6rem] font-extrabold transition-[background-color,color,transform] duration-300 ${
                    state === 'now'
                      ? 'pa-anim scale-110 bg-brand-orange text-white [animation:pa-pulse_1.6s_ease-out_infinite]'
                      : state === 'past'
                        ? 'bg-[#ffe2c6] text-[#b9510f]'
                        : 'bg-white text-brand-navy/45 ring-2 ring-inset ring-[#d6e0ec]'
                  }`}
                >
                  {t.n || <Svg d="M5 12h14M13 6l6 6-6 6" className="h-3 w-3" />}
                </span>
                <span
                  className={`line-clamp-2 font-sans text-[0.9rem] leading-[1.4] capitalize transition-colors duration-300 ${
                    state === 'now' ? 'font-bold text-brand-navy' : state === 'past' ? 'font-medium text-brand-navy/60' : 'font-medium text-brand-ink/55 group-hover:text-brand-navy'
                  }`}
                >
                  {t.text}
                </span>
              </button>
            </li>
          );
        })}
        {/* the summit: the end of the article */}
        <li aria-hidden className="relative flex items-center gap-3.5 pt-2">
          <span className={`relative z-10 grid h-6 w-6 place-items-center rounded-full transition-colors duration-500 ${done ? 'bg-brand-navy text-[#ffc58a]' : 'bg-white text-brand-navy/40 ring-2 ring-inset ring-[#d6e0ec]'}`}>
            <Svg d={Icon.flag} className="h-3.5 w-3.5" />
          </span>
          <span className="font-sans text-[0.74rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy/50">
            Read Time <span className="mx-1 inline-block h-1 w-1 rounded-full bg-brand-orange align-middle" /> {readTime}
          </span>
        </li>
      </ol>
      </div>

      {article.cta && (
        // the post's own call to action, as a small navy card (the label is too long for a pill here)
        <a
          href={article.cta.href}
          className="group relative mt-5 flex items-center gap-4 overflow-clip rounded-[18px] bg-[linear-gradient(150deg,#1f4a8a,#17376a_60%,#10284f)] px-5 py-4 shadow-[0_18px_36px_-22px_rgba(16,40,79,0.95)] outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
        >
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_140%_at_100%_0%,rgba(245,134,42,0.32),rgba(245,134,42,0)_55%)]" />
          <span className="relative font-display text-[0.98rem] font-extrabold capitalize leading-[1.3] text-white">{article.cta.text}</span>
          <span aria-hidden className="relative ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-orange text-white shadow-[0_8px_18px_-8px_rgba(245,134,42,0.95)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1)] group-hover:translate-x-1">
            <Svg d="M5 12h14M13 6l6 6-6 6" />
          </span>
        </a>
      )}
    </nav>
  );
}

/**
 * The trail on phones and tablets: a bar under the header with the current section, the reading
 * share and a fold-out list of the sections.
 */
function PocketTrail({ article, progress, active, onGo }: { article: Article; progress: number; active: number; onGo: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const now = article.toc[active];
  if (!article.toc.length) return null;
  return (
    <nav aria-label="On This Page" className="relative overflow-clip rounded-[18px] border border-[#e1e9f2] bg-white/90 shadow-[0_18px_40px_-28px_rgba(23,55,106,0.65)] backdrop-blur-md">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-orange">
        <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-orange text-[0.62rem] font-extrabold text-white">{now?.n || <Svg d="M5 12h14M13 6l6 6-6 6" className="h-3.5 w-3.5" />}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-sans text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-[#b9510f]">On This Page</span>
          <span className="block truncate font-sans text-[0.9rem] font-bold capitalize text-brand-navy">{now?.text}</span>
        </span>
        <span className="font-display text-[0.78rem] font-extrabold tabular-nums text-brand-navy/55">{Math.round(progress * 100)}%</span>
        <span aria-hidden className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-orange/12 text-brand-orange transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>
          <Svg d="M6 9l6 6 6-6" />
        </span>
      </button>
      {/* how far along: a line along the bar's foot */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[linear-gradient(90deg,#ffb067,#f5862a)]" style={{ transform: `scaleX(${progress})` }} />
      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <ol data-lenis-prevent className="max-h-[55svh] overflow-y-auto border-t border-[#e1e9f2] px-2 py-2">
            {article.toc.map((t, i) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onGo(t.id);
                  }}
                  className={`flex w-full cursor-pointer items-start gap-3 rounded-[10px] px-2 py-2 text-left capitalize ${i === active ? 'bg-brand-orange/10 font-bold text-brand-navy' : 'text-brand-ink/70'}`}
                >
                  <span className={`mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full text-[0.55rem] font-extrabold ${i <= active ? 'bg-brand-orange text-white' : 'bg-[#eef2f7] text-brand-navy/50'}`}>{t.n || <Svg d="M5 12h14M13 6l6 6-6 6" className="h-2.5 w-2.5" />}</span>
                  <span className="text-[0.9rem] leading-[1.35]">{t.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ comments */

function Comments({ postId, comments }: { postId: number; comments: PostComment[] }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return setNote({ ok: false, text: 'Comment cannot be empty' });
    if (!name.trim()) return setNote({ ok: false, text: 'Name is required' });
    setBusy(true);
    setNote(null);
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId, content, guestName: name, guestEmail: email }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.message || 'Failed to submit comment');
      setName('');
      setEmail('');
      setContent('');
      setNote({ ok: true, text: 'Comment submitted! It will appear after approval.' });
    } catch (err) {
      setNote({ ok: false, text: err instanceof Error && err.message !== 'Failed to fetch' ? err.message : 'Failed to submit comment' });
    } finally {
      setBusy(false);
    }
  };

  const field =
    'w-full rounded-[14px] border border-[#dbe4ef] bg-white px-5 py-4 font-sans text-[1rem] text-brand-navy outline-none transition-[border-color,box-shadow] placeholder:text-brand-ink/45 focus:border-brand-orange/60 focus:shadow-[0_0_0_4px_rgba(245,134,42,0.14)]';

  return (
    <div className="grid grid-cols-12 gap-x-14 max-lg:grid-cols-1 max-lg:gap-y-10">
      <div className="col-span-5 max-lg:col-span-1">
        <h2 className="font-display text-[2.6rem] font-extrabold max-md:text-[2rem] leading-[1.08] tracking-[-0.03em] text-brand-navy">
          Leave A <span className="text-brand-orange">Reply</span>
        </h2>
        <p className="mt-4 max-w-[36ch] text-[1.05rem] leading-[1.7] text-brand-ink/70">Your email address will not be published. Required fields are marked *</p>

        {comments.length > 0 && (
          <div className="mt-10">
            <h3 className="font-display text-[1.15rem] font-extrabold text-brand-navy">Comments ({comments.length})</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {comments.map((c) => (
                <li key={c.id} className="rounded-[16px] border border-[#e1e9f2] bg-white p-5">
                  <p className="text-[0.9rem]">
                    <strong className="font-bold text-brand-orange">{c.name}</strong>
                    <span className="text-brand-ink/50"> • {postDate(c.date)}</span>
                  </p>
                  <p className="mt-2 leading-[1.65] text-brand-ink/80">{c.content}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <form onSubmit={submit} className="relative col-span-7 rounded-[26px] border border-[#e1e9f2] bg-white/85 p-8 max-lg:col-span-1 max-md:p-5 shadow-[0_34px_70px_-48px_rgba(23,55,106,0.7)] backdrop-blur-md">
        <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1 max-md:gap-3">
          <input className={field} type="text" placeholder="Name *" aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className={field} type="email" placeholder="Email" aria-label="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
          <textarea className={`${field} col-span-2 min-h-[170px] resize-y max-md:col-span-1`} placeholder="Comment *" aria-label="Message" value={content} onChange={(e) => setContent(e.target.value)} required />
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <BrandButton type="submit" disabled={busy} icon="up-right">
            {busy ? 'Posting...' : 'Post Comment'}
          </BrandButton>
          {note && (
            <p role="status" className={`text-[0.95rem] font-semibold ${note.ok ? 'text-[#1f7a4d]' : 'text-[#c2410c]'}`}>
              {note.text}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

/* ------------------------------------------------------------------ the page */

export function PostStory({ post, article, faq, more }: { post: FullPost; article: Article; faq: { q: string; a: string }[]; more: BlogPost[] }) {
  const body = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  const [comments, setComments] = useState(post.comments);

  // the live comments, read again in the browser on the live site
  useEffect(() => {
    let off = false;
    fetch(`/api/public/posts/slug/${encodeURIComponent(post.slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const list = json?.post?.comments as { id: number; content: string; status?: string; createdAt?: string; guestName?: string; author?: { name?: string } | null }[] | undefined;
        if (!off && list)
          setComments(list.filter((c) => c.status === 'approved').map((c) => ({ id: c.id, name: c.author?.name || c.guestName || 'Anonymous', content: c.content, date: c.createdAt || '' })));
      })
      .catch(() => {});
    return () => {
      off = true;
    };
  }, [post.slug]);

  // reading progress and the current section
  useEffect(() => {
    const el = body.current;
    if (!el) return;
    const heads = article.toc.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const update = () => {
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight * 0.55;
      setProgress(Math.min(1, Math.max(0, (window.innerHeight * 0.3 - r.top) / Math.max(1, span))));
      let a = 0;
      heads.forEach((h, i) => {
        if (h.getBoundingClientRect().top < window.innerHeight * 0.35) a = i;
      });
      setActive(a);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [article.toc]);

  // the article's blocks rise in as they are reached
  useEffect(() => {
    const el = body.current;
    if (!el) return;
    document.documentElement.classList.add('pa-js');
    const blocks = Array.from(el.querySelectorAll(':scope > .pa-body > *'));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('pa-in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    blocks.forEach((b) => {
      // anything already above the screen (a reload part-way down) shows at once
      if (b.getBoundingClientRect().top < window.innerHeight) b.classList.add('pa-in');
      else io.observe(b);
    });
    return () => {
      io.disconnect();
      document.documentElement.classList.remove('pa-js');
    };
  }, []);

  const go = useCallback((id: string) => {
    const h = document.getElementById(id);
    // below desktop the contents bar sits under the header, so stop further down
    if (h) scrollPageTo(h.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 1024 ? 168 : 110), 1.2);
  }, []);

  return (
    <>
      <style>{CSS}</style>
      {/* reading progress along the top of the screen */}
      <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent">
        <div className="h-full origin-left bg-[linear-gradient(90deg,#ffb067,#f5862a,#ff7a4a)] shadow-[0_0_12px_rgba(245,134,42,0.7)]" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <Hero post={post} dek={article.dek} comments={comments.length} />

      {/* the article and its trail */}
      <section aria-label="Article" className="relative bg-[#f7f9fc] pb-24 pt-6 max-md:pb-16">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_85%_0%,rgba(245,134,42,0.10),rgba(245,134,42,0)_55%),radial-gradient(ellipse_at_0%_30%,rgba(96,160,204,0.10),rgba(96,160,204,0)_55%)]" />
        {/* phones and tablets: the trail folds into a bar that stays at the top while reading */}
        <div className="sticky top-[86px] z-30 mb-6 lg:hidden max-md:top-[78px]">
          <div className={WRAP}>
            <PocketTrail article={article} progress={progress} active={active} onGo={go} />
          </div>
        </div>
        <div className={`${WRAP} grid grid-cols-[300px_minmax(0,1fr)] gap-16 max-lg:grid-cols-1 max-lg:gap-0`}>
          <aside className="relative max-lg:hidden">
            <div className="sticky top-28">
              <Trail article={article} readTime={post.readTime} progress={progress} active={active} onGo={go} />
            </div>
          </aside>
          <div ref={body} className="min-w-0 max-w-[780px] max-lg:mx-auto max-lg:w-full">
            <div className="pa-body" dangerouslySetInnerHTML={{ __html: article.html }} />
          </div>
        </div>
      </section>

      {faq.length > 0 && (
        <section aria-labelledby="post-faq" className="relative border-t border-[#e1e9f2] bg-white py-24 max-md:py-16">
          <div className={WRAP}>
            <ServiceFaq
              items={faq}
              heading={
                <>
                  <Eyebrow>FAQ</Eyebrow>
                  <h2 id="post-faq" className="font-display text-[clamp(2.4rem,3.4vw,3.4rem)] max-md:text-[2.1rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-brand-navy">
                    Frequently Asked <br />
                    <span className="text-brand-orange">Questions</span>
                  </h2>
                </>
              }
            />
          </div>
        </section>
      )}

      <section aria-label="Leave A Reply" className="relative overflow-clip bg-[#f7f9fc] py-24 max-md:py-16">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[url('/homepage-v2/images/how-we-work-bg.webp')] bg-cover bg-[center_40%] opacity-[0.35]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#f7f9fc,rgba(247,249,252,0.6)_40%,#f7f9fc)]" />
        <div className={WRAP}>
          <Comments postId={post.id} comments={comments} />
        </div>
      </section>

      {more.length > 0 && (
        <section aria-labelledby="post-more" className="relative bg-[#f7f9fc] pb-28 pt-6 max-md:pb-20">
          <div className={WRAP}>
            <div className="mb-10 flex items-end justify-between gap-8 max-md:mb-7">
              <div>
                <Eyebrow>Blog</Eyebrow>
                <h2 id="post-more" className="font-display text-[clamp(2.4rem,3.4vw,3.4rem)] max-md:text-[2.1rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-brand-navy">
                  Latest News &amp; <br />
                  <span className="text-brand-orange">Marketing Tips</span>
                </h2>
              </div>
            </div>
            {/* tablets show two, phones stack all three */}
            <div className="grid grid-cols-3 gap-7 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-5">
              {more.map((p, i) => (
                <div key={p.id} className={i === 2 ? 'md:max-lg:hidden' : ''}>
                  <Card post={p} size="large" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
