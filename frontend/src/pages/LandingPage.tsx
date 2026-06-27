import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { FeatureSection } from '../components/sections/FeatureSection';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { Statistics } from '../components/sections/Statistics';
import { Testimonials } from '../components/sections/Testimonials';
import { CTASection } from '../components/sections/CTASection';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <FeatureSection />
        <WhyChooseUs />
        <Statistics />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
