'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { LINKS } from '@/lib/animation/config';
import { BrandButton } from '@/components/ui/BrandButton';

/** choices for "What do you need help with?" - the services in the main menu */
const NEEDS = [
  'SEO',
  'PPC / Google Ads',
  'Web Design & Development',
  'E-Commerce Store Management',
  'E-Commerce Ads',
  'White Label Support',
  'Not sure yet',
];

/** the site's contact endpoint (server/routes/contactRoutes.js); Vite proxies /api in development */
const ENDPOINT = '/api/contact';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'h-12 w-full rounded-[12px] border border-white/15 bg-white/[0.07] px-4 font-sans text-[0.95rem] text-paper placeholder:text-paper/40 outline-none transition-[border-color,background-color,box-shadow] duration-200 hover:border-white/25 focus:border-brand-orange focus:bg-white/[0.1] focus:shadow-[0_0_0_3px_rgba(245,134,42,0.22)]';
const label = 'mb-1.5 block font-sans text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-paper/70';
/** orange asterisk for required fields */
const Req = () => <span className="text-brand-orange"> *</span>;

/**
 * Compact lead form under "A Simple, No-Nonsense Approach": a brand-navy card (same look as the
 * Giving Back band) with the pitch and direct contacts on the left, five fields on the right.
 * Posts to the existing /api/contact endpoint, which emails the team and thanks the visitor.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus('sending');
    setError('');
    // the endpoint takes name / email / message: phone, website and the need go in the message
    const message = [
      `What do they need help with: ${data.need || 'Not selected'}`,
      `Phone: ${data.phone || 'Not provided'}`,
      `Website: ${data.website || 'Not provided'}`,
      '',
      'Sent from the homepage form.',
    ].join('\n');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.name, email: data.email, phone: data.phone, message }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error(json.message || 'Something went wrong.');
      setStatus('sent');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error && err.message !== 'Failed to fetch' ? err.message : 'Your message could not be sent.');
    }
  }

  return (
    <section id="get-in-touch" aria-labelledby="contact-heading" className="relative z-10 scroll-mt-24 bg-white px-4 py-16 md:px-10 md:py-20">
      <div className="relative mx-auto grid max-w-[1480px] gap-10 overflow-hidden rounded-[24px] border border-[rgba(96,160,204,0.32)] bg-[linear-gradient(120deg,#10366d_0%,#17376a_55%,#0d2a55_100%)] px-6 py-9 text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_30px_70px_-40px_rgba(16,54,109,0.75)] md:rounded-[28px] md:px-10 md:py-10 lg:grid-cols-[minmax(20rem,0.55fr)_minmax(0,1.45fr)] lg:gap-10">
        {/* faint mountain photograph + an orange glow, as on the Giving Back band */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-0 bg-[url('/homepage-v2/images/how-we-work-bg.png')] bg-cover bg-[center_62%] opacity-10 mix-blend-screen"
        />
        <span aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,134,42,0.22),rgba(245,134,42,0)_65%)]" />

        {/* left: the pitch + direct contacts */}
        <div className="relative flex flex-col justify-center">
          <p className="inline-flex items-center gap-2 font-sans text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-brand-orange">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
            Let&apos;s talk
          </p>
          <h2 id="contact-heading" className="mt-3 font-display text-[clamp(1.9rem,3vw,2.8rem)] font-extrabold leading-[1.1] tracking-[-0.025em]">
            Talk About <span className="text-brand-orange">Your Business</span>
          </h2>
          <p className="mt-4 max-w-[26rem] font-sans text-[1rem] leading-relaxed text-paper/80">
            Tell us a little about your business and what you need. No pressure, no jargon, just a real conversation.
          </p>
          <ul className="mt-7 space-y-3 font-sans text-[0.98rem] font-medium lg:text-[0.9rem] xl:text-[0.98rem]">
            <li>
              <a href={LINKS.phone} className="inline-flex items-center gap-3 transition-colors hover:text-brand-orange">
                <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full bg-brand-orange/15 text-brand-orange ring-1 ring-inset ring-brand-orange/30">
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                  </svg>
                </span>
                812-987-7007
              </a>
            </li>
            <li>
              <a href={LINKS.email} className="inline-flex items-center gap-3 transition-colors hover:text-brand-orange">
                <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full bg-brand-orange/15 text-brand-orange ring-1 ring-inset ring-brand-orange/30">
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>
                support@choolidigitalmarketing.com
              </a>
            </li>
          </ul>
        </div>

        {/* right: the form (five fields) */}
        <div className="relative self-center rounded-[20px] bg-white/[0.04] p-5 ring-1 ring-inset ring-white/10 md:p-6">
          {status === 'sent' ? (
            <div role="status" className="flex min-h-[18rem] flex-col items-center justify-center text-center">
              <span aria-hidden className="grid h-14 w-14 place-items-center rounded-full bg-brand-orange text-brand-navy">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              </span>
              <p className="mt-5 font-display text-[1.5rem] font-extrabold">Thanks, we got it!</p>
              <p className="mt-2 max-w-[22rem] font-sans text-paper/75">
                We&apos;ll be in touch soon. Check your inbox for a confirmation email.
              </p>
              <button type="button" onClick={() => setStatus('idle')} className="mt-5 font-sans text-[0.9rem] font-semibold text-brand-orange underline underline-offset-4 hover:text-paper">
                Send another message
              </button>
            </div>
          ) : (
            /* 1280px+: name / email / phone on one row, website + need on the next, then the button
               (6-column grid); smaller desktops and tablets: two per row; phones: one per row */
            <form onSubmit={submit} className="grid gap-x-4 gap-y-4 sm:grid-cols-2 xl:grid-cols-6">
              <div className="xl:col-span-2">
                <label htmlFor="cf-name" className={label}>Name<Req /></label>
                <input id="cf-name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
              </div>
              <div className="xl:col-span-2">
                <label htmlFor="cf-email" className={label}>Email<Req /></label>
                <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
              </div>
              <div className="xl:col-span-2">
                <label htmlFor="cf-phone" className={label}>Phone</label>
                <input id="cf-phone" name="phone" type="tel" autoComplete="tel" placeholder="(812) 555-0123" className={field} />
              </div>
              <div className="xl:col-span-2">
                <label htmlFor="cf-website" className={label}>Website</label>
                <input id="cf-website" name="website" type="text" inputMode="url" autoComplete="url" placeholder="yourbusiness.com" className={field} />
              </div>
              <div className="sm:col-span-2 xl:col-span-4">
                <label htmlFor="cf-need" className={label}>What do you need help with?<Req /></label>
                <div className="relative">
                  <select id="cf-need" name="need" required defaultValue="" className={`${field} appearance-none pr-11 [&>option]:bg-brand-navy [&>option]:text-paper`}>
                    <option value="" disabled>Choose one…</option>
                    {NEEDS.map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                  <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-orange" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 pt-1 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between xl:col-span-6">
                <BrandButton type="submit" disabled={status === 'sending'} className={status === 'sending' ? 'pointer-events-none opacity-70' : ''}>
                  {status === 'sending' ? 'Sending…' : 'Talk About Your Business'}
                </BrandButton>
                <p className="font-sans text-[0.8rem] text-paper/55">
                  <span className="text-brand-orange">*</span> Required
                </p>
              </div>
              {status === 'error' && (
                <p role="alert" className="font-sans text-[0.9rem] text-[#ffb27a] sm:col-span-2 xl:col-span-6">
                  {error} Please try again, or call us at{' '}
                  <a href={LINKS.phone} className="font-semibold underline underline-offset-2">812-987-7007</a>.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
