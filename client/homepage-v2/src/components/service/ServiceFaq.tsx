'use client';

import { useState, type ReactNode } from 'react';

export interface FaqItem {
  q: string;
  a: string;
  /** a small icon for the question's topic (decorative) */
  icon?: ReactNode;
}

/**
 * Service-page FAQ. Left (sticky): the heading and an optional aside (the page passes Gus, pointing
 * at the questions). Right: each question its own card, numbered; the open one lifts, with an orange
 * rule beside the answer. One open at a time; the first starts open. Questions are H3s, and answers stay in the
 * DOM (and so in the static HTML) when closed.
 */
export function ServiceFaq({ items, heading, aside }: { items: FaqItem[]; heading?: ReactNode; aside?: ReactNode }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="grid grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] items-start gap-16 max-lg:grid-cols-1 max-lg:gap-8">
      <div className="sticky top-32 max-lg:static">
        {heading}
        {aside}
      </div>

      <ul className="flex flex-col gap-4">
        {items.map((f, i) => {
          const isOpen = open === i;
          return (
            <li
              key={f.q}
              className={`relative overflow-hidden rounded-[24px] transition-[background-color,box-shadow,transform] duration-300 ${
                isOpen
                  ? 'bg-white shadow-[0_34px_64px_-40px_rgba(16,54,109,0.7)] ring-1 ring-inset ring-brand-orange/35'
                  : 'bg-white/70 ring-1 ring-inset ring-[#e1e9f2] hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_24px_44px_-34px_rgba(16,54,109,0.6)]'
              }`}
            >
              <h3>
                <button
                  type="button"
                  id={`svc-faq-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`svc-faq-a-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full cursor-pointer items-center gap-5 px-6 py-5 text-left max-md:gap-3.5 max-md:px-4 max-md:py-4 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-orange"
                >
                  <span
                    aria-hidden
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-[14px] transition-colors duration-300 [&_svg]:h-[22px] [&_svg]:w-[22px] ${
                      isOpen ? 'bg-[linear-gradient(150deg,#7db6dc,#60a0cc_42%,#1f559b)] text-white shadow-[0_12px_24px_-12px_rgba(31,85,155,0.9)]' : 'bg-brand-sky/12 text-brand-sky'
                    }`}
                  >
                    {f.icon ?? <span className="font-display text-[1rem] font-extrabold">{String(i + 1).padStart(2, '0')}</span>}
                  </span>
                  <span className={`font-display text-[1.18rem] font-extrabold leading-snug transition-colors max-md:text-[1.02rem] ${isOpen ? 'text-brand-navy' : 'text-brand-navy/85 group-hover:text-brand-navy'}`}>
                    {f.q}
                  </span>
                  {/* "+" that turns into "−" */}
                  <span
                    aria-hidden
                    className={`relative ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-300 ${
                      isOpen ? 'rotate-180 bg-brand-orange text-brand-navy' : 'bg-brand-orange/12 text-brand-orange ring-1 ring-inset ring-brand-orange/35 group-hover:bg-brand-orange/20'
                    }`}
                  >
                    <span className="absolute h-[2px] w-3.5 rounded-full bg-current" />
                    <span className={`absolute h-3.5 w-[2px] rounded-full bg-current transition-transform duration-300 ${isOpen ? 'scale-y-0' : ''}`} />
                  </span>
                </button>
              </h3>
              <div
                id={`svc-faq-a-${i}`}
                role="region"
                aria-labelledby={`svc-faq-q-${i}`}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="overflow-hidden">
                  <p className="mb-6 ml-[92px] mr-16 border-l-[3px] max-md:mx-4 max-md:text-[1rem] border-brand-orange pl-5 font-sans text-[1.08rem] leading-[1.75] text-brand-ink/75">{f.a}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
