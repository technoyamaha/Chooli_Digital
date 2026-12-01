'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { STATS } from '@/lib/animation/config';

/* small line icons for the tiles (24 x 24) */
const ICON = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const ICONS: Record<string, ReactNode> = {
  briefcase: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2M3 12.5h18" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.3l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" {...ICON}>
      <path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 6.6 4.5 4.5 0 0 1 20 9.5c0 6.1-8 11-8 11Z" />
    </svg>
  ),
};

/** counts a number up from 0 once `run` turns true (instant for reduced-motion users) */
function useCountUp(target: number, run: boolean, ms = 1400) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setV(target);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      setV(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, ms]);
  return v;
}

/** the Google "G" in a white circle with a small blue verified check (for the Google rating tile) */
function GoogleBadge() {
  return (
    <span aria-hidden className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white shadow-[0_6px_16px_-8px_rgba(23,55,106,0.45)] ring-1 ring-[#e1e9f2]">
      <svg viewBox="0 0 48 48" className="h-6 w-6">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
      {/* verified check */}
      <span className="absolute -right-0.5 -top-0.5 grid h-[18px] w-[18px] place-items-center rounded-full bg-[#1a73e8] ring-2 ring-white">
        <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 text-white" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      </span>
    </span>
  );
}

function Stat({ stat, run, index }: { stat: (typeof STATS)[number]; run: boolean; index: number }) {
  const decimals = 'decimals' in stat ? (stat.decimals ?? 0) : 0;
  const v = useCountUp(stat.value, run);
  const isGoogle = stat.icon === 'google';
  return (
    <li
      className={`group relative flex flex-col items-start gap-3 overflow-hidden sm:flex-row sm:items-center sm:gap-4 rounded-[20px] border border-[#e1e9f2] bg-white px-5 py-4 shadow-[0_18px_44px_-34px_rgba(23,55,106,0.4)] transition-[transform,box-shadow,opacity] duration-700 ease-out hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-30px_rgba(23,55,106,0.45)] ${run ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`}
      style={{ transitionDelay: run ? `${index * 90}ms` : '0ms' }}
    >
      {/* orange accent along the top */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand-orange transition-transform duration-500 group-hover:scale-x-100" />
      {isGoogle ? (
        <GoogleBadge />
      ) : (
        <span
          aria-hidden
          className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-brand-orange/12 text-brand-orange ring-1 ring-inset ring-brand-orange/30 [&>svg]:h-6 [&>svg]:w-6"
        >
          {ICONS[stat.icon]}
        </span>
      )}
      <div className="min-w-0">
        <p className="flex items-center gap-2.5 font-display text-[clamp(1.6rem,2.2vw,2.1rem)] font-extrabold leading-none tracking-[-0.03em] text-brand-navy">
          {/* the final value for screen readers; the counting number is visual only */}
          <span className="sr-only">
            {stat.value.toFixed(decimals)}
            {isGoogle ? ' out of 5 on Google' : stat.suffix}
          </span>
          <span aria-hidden>
            {v.toFixed(decimals)}
            {!isGoogle && <span className="text-brand-orange">{stat.suffix}</span>}
          </span>
          {/* Google: five gold stars beside the rating */}
          {isGoogle && (
            <span aria-hidden className="flex gap-[2px]">
              {[0, 1, 2, 3, 4].map((s) => (
                <svg key={s} viewBox="0 0 24 24" className="h-[17px] w-[17px] text-[#f5a623]">
                  <path fill="currentColor" d="m12 2.8 2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.3l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" />
                </svg>
              ))}
            </span>
          )}
        </p>
        <p className="mt-1.5 font-sans text-[0.82rem] font-semibold leading-snug text-brand-ink/65">{stat.label}</p>
      </div>
    </li>
  );
}

/**
 * Compact stats row under the case-study slider: four white tiles (icon, number, label).
 * Tiles rise in and the numbers count up the first time the row scrolls into view.
 * Numbers come from STATS (config.ts); those marked `sample: true` are placeholders to replace.
 */
export function StatsRow() {
  const root = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className="relative">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {STATS.map((s, i) => (
          <Stat key={s.label} stat={s} run={run} index={i} />
        ))}
      </ul>
    </div>
  );
}
