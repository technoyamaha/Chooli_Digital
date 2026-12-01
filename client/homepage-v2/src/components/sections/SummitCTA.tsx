import { LINKS } from '@/lib/animation/config';
import styles from './SummitCTA.module.css';
import { BrandButton } from '@/components/ui/BrandButton';

export function SummitCTA() {
  return (
    <section aria-labelledby="summit-cta-heading" className={styles.section}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Summit Your Market</p>

        <h2 id="summit-cta-heading" className={styles.heading}>
          Ready To Climb Higher
          <br />
          Together?
        </h2>

        <p className={styles.description}>
          Tell us about your business, your goals, and what&apos;s holding
          <br />
          you back. We&apos;ll help you figure out the next step.
        </p>

        <BrandButton href={LINKS.contact} icon="up-right" className={styles.ctaSlot}>
          Talk About Your Business
        </BrandButton>
      </div>
    </section>
  );
}