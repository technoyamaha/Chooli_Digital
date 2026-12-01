import { LINKS } from '@/lib/animation/config';
import { BrandButton } from '@/components/ui/BrandButton';
import styles from './IndustriesPartnership.module.css';
import { SearchDemo } from './SearchDemo';
import { MountainDivider } from '@/components/ui/MountainDivider';

/** an inline text link: brand orange + underline, so it reads as a link and never as a button */
function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="whitespace-nowrap font-semibold text-brand-orange underline decoration-brand-orange/50 decoration-2 underline-offset-4 transition-colors hover:text-brand-warm hover:decoration-brand-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
    >
      {children}
    </a>
  );
}

/**
 * "You Know Your Business. We Know the Internet." - the many-industries / partnership story.
 * Sits between the services section and the case studies, on the same light paper as both.
 *
 *   left: navy headline -> the "walk into a bar" set-up on an orange brush stroke -> short
 *         paragraphs (two orange text links) -> "Don't believe us?" -> Gus pointing at the button
 *         (desktop: the gus-point image, rising from the section's bottom edge; phones: the drawing)
 *   right (desktop): SearchDemo - a search card types what customers of the joke's industries
 *          search for, and "Your Business" rises to the top. Phones keep the bar-scene banner.
 *
 * "See Our Case Studies" is the only button, so Gus's pointing marks the main action.
 */
/** 24 x 24 line icons for the "You know / We know" cards and the location line */
function LineIcon({ d }: { d: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
const ICON = {
  // a storefront: the visitor's own business
  store: 'M4 10v10h16V10M3 10l1.6-5h14.8L21 10M3 10c0 1.4 1.1 2.5 2.5 2.5S8 11.4 8 10c0 1.4 1.1 2.5 2.5 2.5S13 11.4 13 10c0 1.4 1.1 2.5 2.5 2.5S18 11.4 18 10c0 1.4 1.1 2.5 2.5 2.5M10 20v-5h4v5',
  // a magnifier over a rising line: search and results
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM20 20l-4.8-4.8M7.5 12l2-2 1.5 1.5 3-3',
  // a handshake: the partnership
  hands: 'M3 11l3-3 4 1 3-2 3 1 5 3M3 11l5 5 2-1M21 11l-5 5-3-3M10 15l2 2 1-1M8.5 9.5 12 13',
  pin: 'M12 21s-7-6.6-7-11.6A7 7 0 0 1 19 9.4C19 14.4 12 21 12 21ZM12 12a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z',
};

export function IndustriesPartnership() {
  return (
    <section aria-labelledby="industries-heading" className={styles.section}>
      {/* the bar scene: a banner on phones only (desktop: the search demo on the right) */}
      <div aria-hidden className={styles.scene} />
      {/* desktop: mountains and pines along the bottom edge, dividing it from the case studies;
          Gus stands in front of them */}
      <MountainDivider className="absolute inset-x-0 bottom-0 z-0 hidden h-[clamp(120px,10vw,180px)] lg:block" />

      <div className={`relative z-10 mx-auto max-w-[1480px] px-6 pb-16 pt-10 md:px-[4vw] lg:py-24 ${styles.layout}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span aria-hidden className={styles.eyebrowDot} />
            Industries we work with
          </p>
          {/* allowed wider than the paragraphs, so it stays on two lines */}
          <h2
            id="industries-heading"
            className="mt-4 font-display text-[clamp(2rem,3.1vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-brand-navy lg:w-[max-content]"
          >
            You Know Your Business.
            <br />
            <span className="text-brand-orange">We Know the Internet.</span>
          </h2>

          {/* the joke set-up on an orange brush stroke */}
          <p className={styles.brush}>
            A lawyer, a pool guy, a dentist, a LEGO builder, and a metal worker walk into a bar…
          </p>

          {/* the punchline, a little larger */}
          <div className={styles.lead}>
            <p>Sounds like the start of a bad joke, right?</p>
            <p>
              Nope. That&apos;s just a handful of the different industries we&apos;ve worked with (
              <TextLink href={LINKS.industries}>see the full list</TextLink>).
            </p>
          </div>

          <p className={styles.body}>
            We don&apos;t specialize in one industry because we&apos;re not going to pretend we know your business better
            than you do.
          </p>

          {/* you know / we know, side by side */}
          <div className={styles.know}>
            <div className={styles.knowCard}>
              <span className={styles.knowIcon}>
                <LineIcon d={ICON.store} />
              </span>
              <p>
                <strong>You know</strong> the terminology, the little nuances, and the things your customers ask for
                that we&apos;d probably never think of ourselves.
              </p>
            </div>
            <div className={`${styles.knowCard} ${styles.knowCardWe}`}>
              <span className={styles.knowIcon}>
                <LineIcon d={ICON.search} />
              </span>
              <p>
                <strong>We know</strong> Google, how people search, and how to turn that knowledge into actual
                business.
              </p>
            </div>
          </div>

          {/* the partnership, as the section's anchor */}
          <div className={styles.partner}>
            <span className={styles.partnerIcon}>
              <LineIcon d={ICON.hands} />
            </span>
            <p>
              That&apos;s why working with Chooli is always a partnership.{' '}
              <strong>You bring the industry expertise. We bring the digital marketing expertise.</strong> Together,
              we figure out what works.
            </p>
          </div>

          <p className={styles.where}>
            <span className={styles.whereIcon}>
              <LineIcon d={ICON.pin} />
            </span>
            <span>
              We&apos;re based in Charlestown, Indiana, working with businesses throughout Louisville, Southern Indiana,
              and across the country (<TextLink href={LINKS.locations}>see where we work</TextLink>).
            </span>
          </p>

          {/* Gus points at the one button; the closing line sits above the button, beside him */}
          <div className={styles.closer}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/homepage-v2/images/gus-pointing.png" alt="" width={229} height={196} className={`${styles.gus} lg:hidden`} />
            {/* desktop: Gus (half-length) pointing at the button, rising from the section's edge */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/homepage-v2/images/gus-point.webp" alt="" width={755} height={666} loading="lazy" className={styles.gusPoint} />
            <div>
              <p className="font-display text-[clamp(1.05rem,1.3vw,1.22rem)] font-extrabold italic tracking-[-0.01em] text-brand-navy">
                Don&apos;t believe us? Good. See for yourself.
              </p>
              <BrandButton href="#cases-heading" className="mt-4">
                See Our Case Studies
              </BrandButton>
            </div>
          </div>
        </div>

        {/* desktop right side: "We Know the Internet." shown as a live search (stays in view) */}
        <SearchDemo />
      </div>
    </section>
  );
}
