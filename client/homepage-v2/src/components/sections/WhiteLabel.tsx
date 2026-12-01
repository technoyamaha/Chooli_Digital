import { LINKS } from '@/lib/animation/config';
import { BrandButton } from '@/components/ui/BrandButton';
import styles from './WhiteLabel.module.css';

/** what we deliver under the agency's brand - the same four services as the main menu */
const SERVICES = ['SEO', 'PPC Management', 'Web Development', 'E-Commerce'];

/**
 * "Agencies: We Offer White Label Support." - a compact band between the case studies and "A
 * Simple, No-Nonsense Approach", same shape as the Giving Back band but on light paper.
 *
 *   [label tag: "Chooli" flips to "Your Agency"] | eyebrow, heading, service chips | button
 *
 * The flipping tag shows the idea at a glance: our work, your name on it. The card lifts and the
 * orange edge glows on hover. Motion stops for reduced-motion users (the tag then reads
 * "Your Agency").
 */
export function WhiteLabel() {
  return (
    <section aria-labelledby="white-label-heading" className="relative z-10 bg-paper pb-16 md:pb-20">
      <div className={styles.card}>
        {/* soft orange glow in the far corner, as on the Giving Back band */}
        <span aria-hidden className={styles.glow} />

        {/* the white label idea: the tag flips from our name to yours */}
        <div aria-hidden className={styles.tagWrap}>
          {/* a pin with a cord running down into the tag's hole */}
          <svg className={styles.string} viewBox="0 0 148 100" fill="none">
            <path d="M34.5 8C30 24 39 44 34.5 63" stroke="#f5862a" strokeWidth="2" strokeLinecap="round" />
            <circle cx="34.5" cy="6.5" r="5" fill="#17376a" />
            <circle cx="33" cy="5" r="1.5" fill="rgba(255,255,255,0.6)" />
          </svg>
          <span className={styles.tag}>
            <span className={styles.hole} />
            <span className={styles.flip}>
              <span className={`${styles.face} ${styles.front}`}>
                <span className={styles.faceSmall}>Built by</span>
                Chooli
              </span>
              <span className={`${styles.face} ${styles.back}`}>
                <span className={styles.faceSmall}>Branded as</span>
                Your Agency
              </span>
            </span>
          </span>
        </div>

        <div className="relative min-w-0 flex-1">
          <p className="inline-flex items-center gap-2 font-sans text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-[#b9510f]">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
            For Agencies
          </p>
          <h2
            id="white-label-heading"
            className="mt-1.5 font-display text-[clamp(1.4rem,2vw,1.95rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-brand-navy"
          >
            Agencies: We Offer <span className="text-brand-orange">White Label Support.</span>
          </h2>
          <p className="mt-2 font-sans text-[0.95rem] leading-relaxed text-brand-ink/75">
            Our team does the work. <strong className="font-semibold text-brand-navy">Your clients see your brand.</strong>
          </p>
          <ul className="mt-3.5 flex flex-wrap gap-2" aria-label="White label services">
            {SERVICES.map((s) => (
              <li
                key={s}
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-navy/10 bg-white/80 px-3 py-1 font-sans text-[0.8rem] font-semibold text-brand-navy shadow-[0_4px_12px_-8px_rgba(23,55,106,0.35)]"
              >
                <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5 text-brand-orange" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
                {s}
              </li>
            ))}
          </ul>
        </div>

        <BrandButton href={LINKS.whiteLabel} icon="up-right" className="relative shrink-0">
          Explore White Label Services
        </BrandButton>
      </div>
    </section>
  );
}
