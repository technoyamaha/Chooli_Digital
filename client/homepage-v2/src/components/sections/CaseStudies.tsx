'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CASES } from '@/lib/animation/config';
import { BrandButton } from '@/components/ui/BrandButton';
import { StatsRow } from './StatsRow';

/**
 * "Real results. No magic." - case-study slider.
 *
 * The active story is a wide brand-blue card (challenge, quote, three results, author and a
 * "Read Story" button); the others are narrow photo cards with the client's logo. Arrows,
 * clicking a card, dragging / swiping, or the keyboard arrows move the slider; the active
 * card stays centred. Custom React slider (no slider library).
 * Desktop layout. Content is placeholder until approved stories are supplied (see CASES).
 */

const GAP = 30;

function sizes(viewport: number) {
  // phones and tablets: the open story takes most of the width (at 55% its copy no longer fits),
  // with slivers of its neighbours either side
  if (viewport < 768) return { active: viewport - 48, inactive: 44 };
  if (viewport < 1024) return { active: viewport * 0.78, inactive: viewport * 0.12 };
  return {
    active: Math.min(870, viewport * 0.55),
    inactive: Math.min(345, viewport * 0.215),
  };
}

/** milliseconds each story stays before the slider moves on by itself */
const AUTOPLAY_MS = 3000;

/**
 * Endless loop: the stories are laid out COPIES times in a row and the slider always works in
 * the middle copy. After a move settles outside it, the track jumps (without animation) to the
 * same story in the middle copy, so there are always cards on both sides.
 */
const COPIES = 5;
const MOVE = '0.85s cubic-bezier(0.45, 0, 0.2, 1)';

export function CaseStudies() {
  const stories = CASES.stories;
  const n = stories.length;
  const mid = Math.floor(COPIES / 2) * n;
  // position along the repeated track; the story shown is pos % n
  const [pos, setPos] = useState(mid + Math.min(2, n - 1));
  const active = pos % n;
  // true for the one render in which the track re-centres without animating
  const [jump, setJump] = useState(false);
  const [vw, setVw] = useState(1600);
  const viewport = useRef<HTMLDivElement>(null);
  // drag / swipe: the track follows the pointer, then snaps to the next / previous story
  const [drag, setDrag] = useState(0);
  const dragState = useRef<{ id: number; x0: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    const measure = () => setVw(viewport.current?.clientWidth ?? window.innerWidth);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const go = useCallback((dir: number) => setPos((p) => p + dir), []);

  // once a move has settled outside the middle copy, swap to the same story inside it
  useEffect(() => {
    if (pos >= mid && pos < mid + n) return;
    const id = window.setTimeout(() => {
      setJump(true);
      setPos(mid + (((pos % n) + n) % n));
    }, 900);
    return () => window.clearTimeout(id);
  }, [pos, mid, n]);
  useEffect(() => {
    if (!jump) return;
    // two frames: let the browser paint the re-centred track before animations come back
    let b = 0;
    const a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() => setJump(false));
    });
    return () => {
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
    };
  }, [jump]);

  // autoplay: next story every AUTOPLAY_MS while the slider is on screen; stops while the pointer
  // is over it (or keyboard focus is inside it) and resumes when it leaves. Any manual move
  // restarts the wait, so a story is never skipped right after you chose it.
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!inView || hovered || focused || drag !== 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) go(1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [pos, inView, hovered, focused, drag, go]);

  const { active: wA, inactive: wI } = sizes(vw);
  const offset = vw / 2 - (pos * (wI + GAP) + wA / 2) + drag;
  const SNAP = 70; // pixels of drag needed to change story

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    dragState.current = { id: e.pointerId, x0: e.clientX, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragState.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x0;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (d.moved) setDrag(dx);
  };
  const endDrag = (e: React.PointerEvent) => {
    const d = dragState.current;
    if (!d || d.id !== e.pointerId) return;
    dragState.current = null;
    if (d.moved) {
      suppressClick.current = true; // a drag is not a click on the card under the pointer
      const dx = e.clientX - d.x0;
      if (dx <= -SNAP) go(1);
      else if (dx >= SNAP) go(-1);
    }
    setDrag(0);
  };

  return (
    <section aria-labelledby="cases-heading" className="relative z-10 overflow-hidden bg-paper py-24 text-brand-ink md:py-28">
      <div className="mx-auto flex max-w-[1480px] items-end justify-between gap-10 px-[4vw]">
        <div>
          <p className="font-sans text-[0.8rem] font-extrabold uppercase tracking-[0.04em] text-brand-orange">{CASES.eyebrow}</p>
          <h2 id="cases-heading" className="mt-3 max-w-[40rem] font-display text-[clamp(2rem,3.6vw,3.3rem)] font-extrabold capitalize leading-[1.12] tracking-[-0.025em] text-brand-navy">
            {CASES.heading}
          </h2>
        </div>
        <div className="flex shrink-0 gap-4 pb-2">
          <button
            type="button"
            aria-label="Previous story"
            onClick={() => go(-1)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-navy text-white shadow-[0_12px_26px_-12px_rgba(23,55,106,0.8)] transition-transform hover:-translate-x-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            aria-label="Next story"
            onClick={() => go(1)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-orange text-white shadow-[0_12px_26px_-12px_rgba(245,134,42,0.9)] transition-transform hover:translate-x-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-navy"
          >
            <Arrow dir="right" />
          </button>
        </div>
      </div>

      <div
        ref={viewport}
        role="region"
        aria-roledescription="carousel"
        aria-label="Case studies"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') go(-1);
          if (e.key === 'ArrowRight') go(1);
        }}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          if (suppressClick.current) {
            e.preventDefault();
            e.stopPropagation();
            suppressClick.current = false;
          }
        }}
        onDragStart={(e) => e.preventDefault()}
        className={`mt-16 w-full touch-pan-y select-none outline-none ${drag !== 0 ? 'cursor-grabbing' : 'cursor-grab'}`}
      >
        <ul
          className="flex h-[40rem] items-center"
          style={{ gap: GAP, transform: `translateX(${offset}px)`, transition: drag !== 0 || jump ? 'none' : `transform ${MOVE}` }}
        >
          {Array.from({ length: COPIES * n }, (_, k) => {
            const i = k % n;
            const s = stories[i];
            const isActive = k === pos;
            // only the middle copy is announced to screen readers; the rest are visual repeats
            const repeat = k < mid || k >= mid + n;
            return (
              <li
                key={k}
                aria-hidden={repeat && !isActive ? true : undefined}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${stories.length}`}
                className="relative shrink-0 overflow-hidden rounded-[26px] bg-brand-navy"
                style={{
                  width: isActive ? wA : wI,
                  height: isActive ? '100%' : '83%',
                  transition: jump ? 'none' : `width ${MOVE}, height ${MOVE}`,
                }}
              >
                {/* photo card (inactive). It stays fully opaque: the story card fades in on top of it
                    and out again, so the page behind never shows through mid-change. */}
                <button
                  type="button"
                  tabIndex={isActive || repeat ? -1 : 0}
                  aria-label={`Show story ${i + 1}`}
                  onClick={() => setPos(k)}
                  className="case-photo absolute inset-0 flex items-center justify-center text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:-outline-offset-4 focus-visible:outline-brand-orange"
                  style={{ pointerEvents: isActive ? 'none' : 'auto' }}
                >
                  {/* placeholder photo (CASES.stories[].photo) under a navy wash, so the mark reads */}
                  {s.photo && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={s.photo}
                        alt=""
                        loading="lazy"
                        draggable={false}
                        className="absolute inset-0 h-full w-full object-cover"
                        style={{ transform: isActive ? 'scale(1.06)' : 'none', transition: jump ? 'none' : `transform ${MOVE}` }}
                      />
                      <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,54,109,0.35)_0%,rgba(16,54,109,0.55)_55%,rgba(8,27,54,0.82)_100%)]" />
                    </>
                  )}
                  <span className="relative h-20 w-20 drop-shadow-[0_6px_20px_rgba(0,0,0,0.4)]">
                    <Mark kind={s.mark} />
                  </span>
                </button>

                {/* story card (active) */}
                <article
                  aria-hidden={!isActive}
                  className="absolute inset-0 bg-brand-sky text-white"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transition: jump ? 'none' : isActive ? 'opacity 0.45s ease 0.25s' : 'opacity 0.3s ease',
                    pointerEvents: isActive ? 'auto' : 'none',
                  }}
                >
                  {/* laid out at the open card's width from the start, so nothing re-wraps while
                      the card widens; it rises in once the card is nearly open */}
                  <div
                    className="absolute inset-y-0 left-1/2 flex flex-col p-[3.6rem] max-lg:p-10 max-md:p-6"
                    style={{
                      width: wA,
                      transform: `translateX(-50%) translateY(${isActive ? 0 : 14}px)`,
                      opacity: isActive ? 1 : 0,
                      transition: jump
                        ? 'none'
                        : isActive
                          ? 'opacity 0.5s ease 0.5s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.5s'
                          : 'opacity 0.2s ease, transform 0.2s ease',
                    }}
                  >
                  <div className="flex items-start justify-between">
                    <span className="h-12 w-12 text-white">
                      <Mark kind={s.mark} />
                    </span>
                    {CASES.placeholder && (
                      <span className="rounded-full bg-white/20 px-3 py-1 font-sans text-[0.62rem] font-extrabold uppercase tracking-[0.2em]">Sample story</span>
                    )}
                  </div>
                  <div className="mt-auto grid grid-cols-[1fr_auto] gap-12 max-md:grid-cols-1 max-md:gap-5">
                    <div>
                      <p className="text-[1.15rem] leading-relaxed text-white/90 max-md:text-[0.98rem]">{s.problem}</p>
                      <blockquote className="mt-7 border-l-[5px] border-white pl-8 font-display text-[1.45rem] font-bold leading-[1.45] max-md:mt-4 max-md:pl-4 max-md:text-[1.05rem]">
                        &ldquo;{s.quote}&rdquo;
                      </blockquote>
                    </div>
                    <dl className="flex flex-col justify-center gap-6 pt-2 max-md:flex-row max-md:flex-wrap max-md:gap-x-6 max-md:gap-y-3">
                      {s.metrics.map((m) => (
                        <div key={m.label}>
                          <dt className="font-display text-[1.6rem] font-extrabold leading-none">{m.value}</dt>
                          <dd className="mt-1.5 text-[0.95rem] text-white/85">{m.label}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="mt-12 flex items-center justify-between max-md:mt-6">
                    <span className="flex items-center gap-4">
                      <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-navy font-display text-[1.3rem] font-bold">
                        {s.author.charAt(0)}
                      </span>
                      <span className="text-[1.3rem]">{s.author}</span>
                    </span>
                      <BrandButton href={s.href} tabIndex={isActive ? 0 : -1} icon="up-right">
                        Read Story
                      </BrandButton>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>

      {/* social proof: a compact row of stats under the slider */}
      <div className="mx-auto mt-14 max-w-[1480px] px-[4vw]">
        <StatsRow />
      </div>
      <p className="sr-only" aria-live="polite">
        Story {active + 1} of {stories.length}
      </p>
    </section>
  );
}

function Arrow({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {dir === 'left' ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
    </svg>
  );
}

/** placeholder client logo marks (to be replaced by real client logos) */
function Mark({ kind }: { kind: string }) {
  const common = { viewBox: '0 0 64 64', className: 'h-full w-full', fill: 'none', stroke: 'currentColor', strokeWidth: 5, strokeLinecap: 'round' as const };
  switch (kind) {
    case 'clover':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="currentColor">
          <path d="M32 4c6 10 6 18 0 28-6-10-6-18 0-28Zm0 56c-6-10-6-18 0-28 6 10 6 18 0 28ZM4 32c10-6 18-6 28 0-10 6-18 6-28 0Zm56 0c-10 6-18 6-28 0 10-6 18-6 28 0Z" />
        </svg>
      );
    case 'wave':
      return (
        <svg {...common}>
          <path d="M8 22c8-8 16 8 24 0s16 8 24 0M8 34c8-8 16 8 24 0s16 8 24 0M8 46c8-8 16 8 24 0s16 8 24 0" />
        </svg>
      );
    case 'step':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="currentColor">
          <path d="M8 12h20l12 14H20zM24 30h20l12 14H36zM8 40h14l10 12H8z" />
        </svg>
      );
    case 'ring':
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="22" />
          <circle cx="32" cy="32" r="9" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M12 52V22a14 14 0 0 1 28 0v30M22 52V24a6 6 0 0 1 12 0v28M40 52V30a12 12 0 0 1 12 12v10" />
        </svg>
      );
  }
}
