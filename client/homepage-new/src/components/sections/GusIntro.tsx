'use client';

import { useEffect, useRef } from 'react';
import { COPY, TEXT, TIMELINE } from '@/lib/animation/config';
import { progress } from '@/lib/animation/progress';
import { applyMask, applyReveal } from '@/lib/animation/reveal';
import { scrollPageTo } from '@/components/ui/SmoothScroll';

/**
 * "It's me, Gus." - the character introduction, shown while Gus stands facing the camera.
 *
 *   left   : headline, his line, and the brand-board line
 *   centre : Gus himself (3D)
 *   right  : a short "Chooli at a glance" card
 *
 * Every piece has a `data-step` (scroll offset after the section starts) and fades/rises in
 * on its own; everything leaves together before the camera turns for the About section.
 */
export function GusIntro() {
  const root = useRef<HTMLDivElement>(null);
  const lineA = useRef<HTMLSpanElement>(null);
  const lineB = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const items = Array.from(root.current?.querySelectorAll<HTMLElement>('[data-step]') ?? []);
    const base = TEXT.gusHeading.in[0];
    const span = TEXT.gusHeading.in[1] - TEXT.gusHeading.in[0];
    return progress.subscribe((p) => {
      applyMask(lineA.current, p, TEXT.gusHeading);
      applyMask(lineB.current, p, { in: [TEXT.gusHeading.in[0] + 0.015, TEXT.gusHeading.in[1] + 0.015], out: TEXT.gusHeading.out });
      for (const item of items) {
        const step = Number(item.dataset.step);
        const rise = Number(item.dataset.rise ?? 16);
        applyReveal(item, p, { in: [base + step, base + step + span], out: TEXT.gusHeading.out }, rise);
      }
    });
  }, []);

  const g = COPY.gus;
  // "Keep exploring": scroll smoothly on to the "Meet Chooli" screen (timeline progress ~0.95)
  const keepExploring = () => {
    const intro = document.getElementById('intro');
    if (!intro) return;
    const target = 0.95;
    const m = TIMELINE.scrollMap;
    let s = 1;
    for (let i = 1; i < m.length; i++) {
      const [s0, p0] = m[i - 1];
      const [s1, p1] = m[i];
      if (target <= p1) {
        s = s0 + ((target - p0) * (s1 - s0)) / Math.max(1e-6, p1 - p0);
        break;
      }
    }
    const range = Math.max(1, intro.offsetHeight - window.innerHeight * 2);
    const top = intro.getBoundingClientRect().top + window.scrollY + s * range;
    scrollPageTo(top);
  };
  return (
    <div ref={root} className="pointer-events-none absolute inset-0">
      {/* left: the introduction */}
      <div className="absolute inset-x-6 bottom-[8svh] text-center md:inset-x-auto md:bottom-auto md:left-[5.5vw] md:top-1/2 md:w-[min(34rem,33vw)] md:-translate-y-1/2 md:text-left">
        <p data-step="0" style={{ opacity: 0 }} className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-sans text-[0.66rem] font-extrabold uppercase tracking-[0.26em] text-brand-orange">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
          {g.eyebrow}
        </p>
        <h2 className="text-legible mt-5 font-display text-[clamp(2.8rem,6vw,6.2rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-paper">
          <span className="block overflow-hidden pb-[0.08em]">
            <span ref={lineA} data-line className="block" style={{ opacity: 0 }}>
              It&rsquo;s me,
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.12em]">
            <span ref={lineB} data-line className="block text-brand-orange" style={{ opacity: 0 }}>
              Gus.
            </span>
          </span>
        </h2>
        <p data-step="0.03" style={{ opacity: 0 }} className="text-legible mt-4 font-display text-[clamp(1.15rem,1.6vw,1.55rem)] font-bold leading-snug text-sky">
          {g.sub}
        </p>
        <div data-step="0.045" style={{ opacity: 0 }} className="mt-5 hidden h-px w-24 bg-gradient-to-r from-brand-orange to-transparent md:block" />
        <p data-step="0.05" style={{ opacity: 0 }} className="text-legible mt-5 max-w-[27rem] text-[clamp(0.95rem,1.1vw,1.1rem)] leading-relaxed text-paper/90">
          {g.body}
        </p>
      </div>

      {/* right column (desktop): a word from Gus */}
      <div className="absolute right-[4.5vw] top-1/2 hidden w-[min(27rem,30vw)] -translate-y-1/2 md:block">
        <div data-step="0.04" data-rise="22" style={{ opacity: 0 }} className="glass-panel rounded-[24px] px-8 py-7">
          <p className="font-sans text-[0.72rem] font-extrabold uppercase tracking-[0.24em] text-brand-orange">{g.note.label}</p>
          <h3 className="mt-3 font-display text-[clamp(1.35rem,1.75vw,1.8rem)] font-extrabold leading-tight text-paper">{g.note.heading}</h3>
          {g.note.body.map((para) => (
            <p key={para} className="mt-3.5 font-sans text-[clamp(0.92rem,1vw,1.05rem)] leading-relaxed text-paper/85">
              {para}
            </p>
          ))}
          <div className="mt-6 flex items-center justify-center gap-3 border-t border-white/15 pt-5">
            {/* twin peaks */}
            <svg aria-hidden viewBox="0 0 32 20" className="h-5 w-8 shrink-0 text-brand-orange" fill="currentColor">
              <path d="M0 20 10 3l4.6 7.8L19 3l13 17h-6.4L19 11.2 15.6 16.6 10 8.2 4.2 20Z" />
            </svg>
            <p className="font-display text-[clamp(0.95rem,1.05vw,1.1rem)] font-bold italic text-paper">{g.note.tagline}</p>
          </div>
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={keepExploring}
              className="pointer-events-auto inline-flex items-center gap-3 rounded-full bg-brand-orange px-8 py-3.5 font-sans text-[0.82rem] font-extrabold uppercase tracking-[0.18em] text-paper shadow-[0_14px_30px_-14px_rgba(245,134,42,0.9)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[#ff9a45] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              {g.note.cta}
              <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
