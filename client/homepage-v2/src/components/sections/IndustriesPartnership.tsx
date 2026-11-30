import { LINKS } from '@/lib/animation/config';
import { BrandButton } from '@/components/ui/BrandButton';
import styles from './IndustriesPartnership.module.css';

/** an inline text link: brand orange + underline, so it reads as a link and never as a button */
function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="whitespace-nowrap font-semibold text-brand-orange underline decoration-brand-orange/50 decoration-2 underline-offset-4 transition-colors hover:decoration-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
    >
      {children}
    </a>
  );
}

/**
 * "You Know Your Business. We Know the Internet." - the many-industries / partnership story.
 * Sits between the services section and the case studies. Background: the five clients at the
 * bar (lawyer, pool guy, dentist, LEGO builder, metal worker); the copy sits over the lake on
 * the left under a brand-navy wash, the people stay clear on the right.
 * "See Our Case Studies" is the only button; Gus (from the logo) points at it.
 */
export function IndustriesPartnership() {
  return (
    <section aria-labelledby="industries-heading" className={styles.section}>
      <div className="relative z-10 mx-auto max-w-[1480px] px-6 py-20 md:px-[4vw] md:py-28">
        <div className="max-w-[40rem] text-paper">
          <p className="font-sans text-[0.8rem] font-extrabold uppercase tracking-[0.04em] text-brand-orange">
            Who we work with
          </p>
          <h2
            id="industries-heading"
            className="text-legible mt-3 font-display text-[clamp(2rem,3.6vw,3.3rem)] font-extrabold leading-[1.12] tracking-[-0.025em]"
          >
            You Know Your Business. <span className="text-brand-orange">We Know the Internet.</span>
          </h2>

          {/* the joke set-up, larger, then the punchline */}
          <p className="text-legible mt-7 font-display text-[clamp(1.15rem,1.5vw,1.4rem)] font-bold leading-snug">
            A lawyer, a pool guy, a dentist, a LEGO builder, and a metal worker walk into a bar…
          </p>
          <p className="mt-2 text-[1.02rem] italic leading-relaxed text-paper/80">Sounds like the start of a bad joke, right?</p>

          <div className="mt-5 space-y-4 text-[1.02rem] leading-relaxed text-paper/90">
            <p>
              Nope. That&apos;s just a handful of the different industries we&apos;ve worked with (
              <TextLink href={LINKS.industries}>see the full list →</TextLink>).
            </p>
            <p>
              We don&apos;t specialize in one industry because we&apos;re not going to pretend we know your business
              better than you do.
            </p>
          </div>

          {/* the partnership, side by side: what you bring / what we bring */}
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="glass-panel rounded-[18px] px-5 py-4">
              <p className="font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-brand-orange">You know</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-paper/90">
                You know the terminology, the little nuances, and the things your customers ask for that we&apos;d
                probably never think of ourselves.
              </p>
            </div>
            <div className="glass-panel rounded-[18px] px-5 py-4">
              <p className="font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-brand-orange">We know</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-paper/90">
                We know Google, how people search, and how to turn that knowledge into actual business.
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-4 text-[1.02rem] leading-relaxed text-paper/90">
            <p>
              That&apos;s why working with Chooli is always a partnership.{' '}
              <span className="font-semibold text-paper">
                You bring the industry expertise. We bring the digital marketing expertise.
              </span>{' '}
              Together, we figure out what works.
            </p>
            <p>
              We&apos;re based in Charlestown, Indiana, working with businesses throughout Louisville, Southern
              Indiana, and across the country (<TextLink href={LINKS.locations}>see where we work →</TextLink>).
            </p>
          </div>

          <p className="text-legible mt-8 font-display text-[clamp(1.1rem,1.4vw,1.3rem)] font-bold">
            Don&apos;t believe us? <span className="text-brand-orange">Good.</span> See for yourself.
          </p>

          {/* the one button; Gus points at it */}
          <div className="mt-5 flex items-center gap-1">
            <span aria-hidden className={styles.gus}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/homepage-v2/brand/chooli-logo.svg" alt="" width={168} height={166} className="h-auto w-full" />
              <svg viewBox="0 0 60 40" className={styles.pointer} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 30C18 34 34 30 50 16" />
                <path d="M40 15.5 50.5 15.5 49 26" />
              </svg>
            </span>
            <BrandButton href="#cases-heading">See Our Case Studies</BrandButton>
          </div>
        </div>
      </div>
    </section>
  );
}
