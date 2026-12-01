import { IntroSequence } from '@/components/sections/IntroSequence';
import { NextSection } from '@/components/sections/NextSection';
import { IndustriesPartnership } from '@/components/sections/IndustriesPartnership';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { HowWeWork } from '@/components/sections/HowWeWork';
import { ContactForm } from '@/components/sections/ContactForm';
import { MountainWordmark } from '@/components/sections/MountainWordmark';
import { Community } from '@/components/sections/Community';
import { Faq } from '@/components/sections/Faq';
import { WhiteLabel } from '@/components/sections/WhiteLabel';
import { SummitCTA } from '@/components/sections/SummitCTA';
import { Footer } from '@/components/sections/Footer';
import { FloatingHeader } from '@/components/ui/FloatingHeader';
import { SmoothScroll } from '@/components/ui/SmoothScroll';

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <FloatingHeader />
      <main>
        <IntroSequence />
        <NextSection />
        <IndustriesPartnership />
        <CaseStudies />
        <WhiteLabel />
        <HowWeWork />
        <ContactForm />
        <MountainWordmark />
        <Community />
        <Faq />
        <SummitCTA />
      </main>
      <Footer />
    </>
  );
}
