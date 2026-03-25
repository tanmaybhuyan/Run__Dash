import { Hero } from '../components/Hero';
import { StartPlayingSection } from '../components/StartPlayingSection';
import { Features } from '../components/Features';
import { AgeGroups } from '../components/AgeGroups';
import { HowItWorks } from '../components/HowItWorks';
import { UploadSection } from '../components/UploadSection';
import { Testimonials } from '../components/Testimonials';
import { Footer } from '../components/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <StartPlayingSection />
      <Features />
      <AgeGroups />
      <HowItWorks />
      <UploadSection />
      <Testimonials />
      <Footer />
    </>
  );
}
