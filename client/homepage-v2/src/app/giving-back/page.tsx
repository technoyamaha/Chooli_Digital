import type { Metadata } from 'next';
import { FloatingHeader } from '@/components/ui/FloatingHeader';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { Footer } from '@/components/sections/Footer';
import { GivingBackStory } from '@/components/giving/GivingBackStory';
import { LINKS } from '@/lib/animation/config';

/**
 * Giving Back, at /homepage-v2/giving-back/ (copy-export.mjs puts it in the giving-back/ folder).
 * Its final home is /giving-back. A 3D opening (Gus on a snowy summit above the clouds at golden
 * hour), editorial sections that fall from afternoon light to dusk (the monthly retainer as a
 * stream of light, its 10% rising into a lantern), and a 3D dusk finale (see components/giving).
 * Copy: the live page, word for word.
 */
const URL = `${LINKS.site}/homepage-v2/giving-back/`;
const TITLE = 'Giving Back | Chooli Digital Marketing';
const DESCRIPTION = 'Chooli Digital Marketing gives back to the community';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: ['/homepage-v2/images/giving-back-poster.webp'] },
};

export default function GivingBackPage() {
  return (
    <>
      <SmoothScroll />
      <FloatingHeader standalone />
      <main className="font-sans text-brand-ink">
        <GivingBackStory />
      </main>
      <Footer />
    </>
  );
}
