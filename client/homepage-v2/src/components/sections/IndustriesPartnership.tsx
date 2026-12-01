import { LINKS } from '@/lib/animation/config';
import { BrandButton } from '@/components/ui/BrandButton';
import styles from './IndustriesPartnership.module.css';
import { PointingGusSlot } from './PointingGusSlot';
import { SearchDemo } from './SearchDemo';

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
 *         (desktop: the real 3D Gus, PointingGusSlot; phones: the drawing)
 *   right (desktop): SearchDemo - a search card types what customers of the joke's industries
 *          search for, and "Your Business" rises to the top. Phones keep the bar-scene banner.
 *
 * "See Our Case Studies" is the only button, so Gus's pointing marks the main action.
 */
export function IndustriesPartnership() {
  return (
    <section aria-labelledby="industries-heading" className={styles.section}>
      {/* the bar scene: a banner on phones only (desktop: the search demo on the right) */}
      <div aria-hidden className={styles.scene} />

      <div className="relative z-10 mx-auto max-w-[1480px] px-6 pb-16 pt-10 md:px-[4vw] lg:py-20">
        {/* desktop right side: "We Know the Internet." shown as a live search */}
        <SearchDemo />
        <div className={styles.copy}>
          {/* allowed wider than the paragraphs, so it stays on two lines */}
          <h2
            id="industries-heading"
            className="font-display text-[clamp(2rem,3.1vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-brand-navy lg:w-[max-content]"
          >
            You Know Your Business.
            <br />
            We Know the Internet.
          </h2>

          {/* the joke set-up on an orange brush stroke */}
          <p className={styles.brush}>
            A lawyer, a pool guy, a dentist, a LEGO builder, and a metal worker walk into a bar…
          </p>

          <div className="mt-5 space-y-2.5 font-sans text-[clamp(0.95rem,1vw,1.03rem)] leading-[1.55] text-brand-ink">
            <p>Sounds like the start of a bad joke, right?</p>
            <p>
              Nope. That&apos;s just a handful of the different industries we&apos;ve worked with (
              <TextLink href={LINKS.industries}>see the full list</TextLink>).
            </p>
            <p>
              We don&apos;t specialize in one industry because we&apos;re not going to pretend we know your business
              better than you do.
            </p>
            <p>
              You know the terminology, the little nuances, and the things your customers ask for that we&apos;d
              probably never think of ourselves.
            </p>
            <p>We know Google, how people search, and how to turn that knowledge into actual business.</p>
            <p>
              That&apos;s why working with Chooli is always a partnership.{' '}
              <strong className="font-semibold text-brand-navy">
                You bring the industry expertise. We bring the digital marketing expertise.
              </strong>{' '}
              Together, we figure out what works.
            </p>
            <p>
              We&apos;re based in Charlestown, Indiana, working with businesses throughout Louisville, Southern
              Indiana, and across the country (<TextLink href={LINKS.locations}>see where we work</TextLink>).
            </p>
          </div>

          {/* Gus points at the one button; the closing line sits above the button, beside him */}
          <div className={styles.closer}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/homepage-v2/images/gus-pointing.png" alt="" width={229} height={196} className={`${styles.gus} lg:hidden`} />
            {/* desktop: the real 3D Gus pointing at the button */}
            <PointingGusSlot className={styles.gus3d} />
            <div>
              <p className="font-display text-[clamp(1.05rem,1.3vw,1.22rem)] font-extrabold italic tracking-[-0.01em] text-brand-navy xl:whitespace-nowrap">
                Don&apos;t believe us? Good. See for yourself.
              </p>
              <BrandButton href="#cases-heading" className="mt-4">
                See Our Case Studies
              </BrandButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
