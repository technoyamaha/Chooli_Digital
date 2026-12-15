'use client';

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export interface ExplorerItem {
  title: string;
  /** the tile beside the title in the list */
  icon: ReactNode;
  /** the service's own diagram, shown at the top of its panel (decorative) */
  visual: ReactNode;
  body: ReactNode;
  cta?: ReactNode;
}

/**
 * Service-page explorer: the services as a vertical list of tabs (each title is the H3), and one
 * large panel for the chosen service with its diagram, copy and link.
 *
 * Every panel is in the HTML at all times (stacked in one grid cell, the inactive ones faded out),
 * so search engines and no-JS visitors get all the copy, and the panel height never jumps.
 * Click or arrow keys to switch.
 */
export function ServicesExplorer({ items }: { items: ExplorerItem[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLDivElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>, i: number) => {
    const n = items.length;
    let next = -1;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % n;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActive(i);
      return;
    }
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-[400px_minmax(0,1fr)] items-start gap-10 max-lg:grid-cols-1 max-lg:gap-6">
      {/* the list */}
      <div role="tablist" aria-orientation="vertical" className="relative flex flex-col gap-2">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <div
              key={it.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={on}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`group relative flex cursor-pointer items-center gap-4 rounded-[20px] py-4 pl-5 pr-4 outline-none transition-[background-color,box-shadow,transform] duration-300 focus-visible:ring-2 focus-visible:ring-brand-orange ${
                on ? 'bg-white shadow-[0_26px_50px_-30px_rgba(16,54,109,0.6)] ring-1 ring-inset ring-[#e3ebf4]' : 'hover:bg-white/70'
              }`}
            >
              {/* orange marker on the chosen one */}
              <span
                aria-hidden
                className={`absolute bottom-4 left-0 top-4 w-[4px] origin-center rounded-r-full bg-[linear-gradient(180deg,#ff9a45,#e0661a)] transition-transform duration-300 ${on ? 'scale-y-100' : 'scale-y-0'}`}
              />
              <span aria-hidden className={`w-7 shrink-0 font-display text-[0.95rem] font-extrabold transition-colors duration-300 ${on ? 'text-brand-orange' : 'text-brand-navy/30'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={`shrink-0 transition-transform duration-300 ${on ? 'scale-100' : 'scale-90 opacity-80 group-hover:scale-95 group-hover:opacity-100'}`}>{it.icon}</span>
              <h3 className={`flex-1 font-display text-[1.08rem] font-extrabold leading-snug transition-colors duration-300 ${on ? 'text-brand-navy' : 'text-brand-navy/70 group-hover:text-brand-navy'}`}>
                {it.title}
              </h3>
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className={`h-5 w-5 shrink-0 transition-[transform,color] duration-300 ${on ? 'translate-x-0 text-brand-orange' : '-translate-x-1 text-brand-navy/25 group-hover:translate-x-0'}`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 6 6 6-6 6" />
              </svg>
            </div>
          );
        })}
      </div>

      {/* the panels: all in the page, one shown */}
      <div className="grid">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <div
              key={it.title}
              role="tabpanel"
              id={`${base}-panel-${i}`}
              aria-labelledby={`${base}-tab-${i}`}
              data-active={on}
              className={`group/panel col-start-1 row-start-1 overflow-hidden rounded-[30px] bg-white shadow-[0_44px_80px_-48px_rgba(16,54,109,0.7)] ring-1 ring-inset ring-[#e3ebf4] transition-[opacity,transform] duration-500 ease-out ${
                on ? 'visible translate-y-0 opacity-100' : 'pointer-events-none invisible translate-y-3 opacity-0'
              }`}
            >
              <div aria-hidden className="relative h-[250px] overflow-hidden max-md:h-[190px] bg-[linear-gradient(160deg,#f2f7fc,#e6eff8)]">
                <span className="absolute inset-x-0 top-0 h-[4px] bg-[linear-gradient(90deg,#ff9a45,#f5862a,#e0661a)]" />
                {it.visual}
              </div>
              <div className="px-11 pb-10 pt-8 max-md:px-6 max-md:pb-8 max-md:pt-6">
                <p aria-hidden className="font-display text-[0.9rem] font-extrabold uppercase tracking-[0.14em] text-brand-orange">
                  {String(i + 1).padStart(2, '0')} &middot; {it.title}
                </p>
                <div className="mt-4 font-sans text-[1.14rem] leading-[1.8] max-md:text-[1.04rem] text-brand-ink/75">{it.body}</div>
                {it.cta}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
