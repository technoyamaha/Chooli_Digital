'use client';

import { useState } from 'react';

/**
 * The homepage-v2 FAQ accordion, for service pages: divider rows, the question turns orange when
 * open, an orange "+" that turns into a "−", and answers that slide open (grid-rows transition).
 * One open at a time; the first starts open. Questions are H3s. Answers stay in the DOM (and so
 * in the static HTML) when closed.
 */
export function ServiceFaq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="border-t border-[#e1e9f2]">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <li key={f.q} className="border-b border-[#e1e9f2]">
            <h3>
              <button
                type="button"
                id={`svc-faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`svc-faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center gap-5 py-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              >
                <span
                  aria-hidden
                  className={`flex h-9 min-w-9 shrink-0 items-center justify-center rounded-[10px] px-2 font-sans text-[0.95rem] font-semibold transition-colors duration-500 ${
                    isOpen ? 'bg-[linear-gradient(150deg,#60A0CC,#1F559B)] text-white' : 'bg-brand-sky/12 text-brand-sky'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className={`font-display text-[1.2rem] font-extrabold leading-snug transition-colors ${
                    isOpen ? 'text-brand-orange' : 'text-brand-navy group-hover:text-brand-orange'
                  }`}
                >
                  {f.q}
                </span>
                {/* "+" that turns into "−" */}
                <span
                  aria-hidden
                  className={`relative ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                    isOpen ? 'bg-brand-orange text-brand-navy' : 'bg-brand-orange/12 text-brand-orange ring-1 ring-inset ring-brand-orange/35 group-hover:bg-brand-orange/20'
                  }`}
                >
                  <span className="absolute h-[2px] w-3.5 rounded-full bg-current" />
                  <span className={`absolute h-3.5 w-[2px] rounded-full bg-current transition-transform duration-300 ${isOpen ? 'rotate-90 scale-y-0' : ''}`} />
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
                <p className="max-w-[48rem] pb-6 pl-14 pr-14 font-sans text-[1.08rem] leading-[1.75] text-brand-ink/75">{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
