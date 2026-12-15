import type { Metadata } from 'next';
import { FloatingHeader } from '@/components/ui/FloatingHeader';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { Footer } from '@/components/sections/Footer';
import { ContactStory } from '@/components/contact/ContactStory';
import { LINKS } from '@/lib/animation/config';

/**
 * Contact, at /homepage-v2/contact/ (copy-export.mjs puts it in the contact/ folder); its final
 * home is /contact. Gus on the snowy summit at dusk, waving hello, with the copy and the contacts
 * on one side and the message form on the other (see components/contact). Copy: the live page,
 * word for word; the form posts to the same /api/contact endpoint.
 */
const URL = `${LINKS.site}/homepage-v2/contact/`;
const TITLE = 'Contact Chooli Digital Marketing | Louisville';
const DESCRIPTION = 'Contact Chooli Digital Marketing to discuss SEO, paid ads, web development, Local SEO, and lead-generation strategy.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: ['/homepage-v2/images/contact-poster.webp'] },
};

export default function ContactPage() {
  return (
    <>
      <SmoothScroll />
      <FloatingHeader standalone />
      <main className="font-sans text-brand-ink">
        <ContactStory />
      </main>
      <Footer />
    </>
  );
}
