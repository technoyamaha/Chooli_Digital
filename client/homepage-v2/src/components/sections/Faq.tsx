'use client';

import { useState } from 'react';
import { LINKS } from '@/lib/animation/config';

/** four of the six FAQs on the live homepage (choolidigitalmarketing.com), word for word */
const FAQS = [
  {
    q: 'What does Chooli Digital Marketing do?',
    a: 'Chooli helps local businesses grow through SEO, Local SEO, paid ads, and conversion-focused web development.',
  },
  {
    q: 'What is the difference between SEO and Local SEO?',
    a: 'SEO helps improve website visibility in organic search results. Local SEO focuses more on Google Maps, local search rankings, Google Business Profile optimization, reviews, and location-based searches.',
  },
  {
    q: 'Should I start with SEO or paid ads?',
    a: 'It depends on your goals. SEO is better for long-term visibility, while paid ads can generate faster traffic. In many cases, both work best when the website is already clear, trustworthy, and conversion-focused.',
  },
  {
    q: 'Can Chooli help improve an existing website?',
    a: 'Yes. Chooli can rewrite website copy, improve page structure, strengthen calls-to-action, and make the site more focused on generating leads.',
  },
];

/**
 * Compact FAQ under "Business That Gives Back": heading on the left, a one-open-at-a-time
 * accordion on the right (the first answer starts open). Answers slide open with a grid-rows
 * transition; the orange "+" turns into a "−".
 */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-heading" className="relative z-10 bg-white px-4 pb-16 md:px-10 md:pb-20">
      <div className="mx-auto grid max-w-[1480px] gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-14">
        <div>
          <p className="inline-flex items-center gap-2 font-sans text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-[#b9510f]">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
            FAQ
          </p>
          <h2 id="faq-heading" className="mt-3 font-display text-[clamp(1.8rem,2.8vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-brand-navy">
            Frequently Asked <span className="text-brand-orange">Questions</span>
          </h2>
          <p className="mt-4 max-w-[24rem] font-sans text-[0.98rem] leading-relaxed text-brand-ink/70">
            Still wondering about something?{' '}
            <a
              href={LINKS.contact}
              className="font-semibold text-brand-orange underline decoration-brand-orange/50 decoration-2 underline-offset-4 transition-colors hover:text-brand-warm hover:decoration-brand-warm"
            >
              Ask us directly
            </a>
            .
          </p>
        </div>

        <ul className="border-t border-[#e1e9f2]">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-b border-[#e1e9f2]">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center gap-4 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange md:py-5"
                  >
                    <span
                      className={`font-display text-[1.02rem] font-bold leading-snug transition-colors md:text-[1.12rem] ${isOpen ? 'text-brand-orange' : 'text-brand-navy group-hover:text-brand-orange'}`}
                    >
                      {f.q}
                    </span>
                    {/* "+" that turns into "−" */}
                    <span
                      aria-hidden
                      className={`relative ml-auto grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${isOpen ? 'bg-brand-orange text-brand-navy' : 'bg-brand-orange/12 text-brand-orange ring-1 ring-inset ring-brand-orange/35 group-hover:bg-brand-orange/20'}`}
                    >
                      <span className="absolute h-[2px] w-3.5 rounded-full bg-current" />
                      <span className={`absolute h-3.5 w-[2px] rounded-full bg-current transition-transform duration-300 ${isOpen ? 'rotate-90 scale-y-0' : ''}`} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[46rem] pb-5 pr-12 font-sans text-[0.98rem] leading-relaxed text-brand-ink/75">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
