import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { FloralCollections } from './components/FloralCollections';
import { EventPlanner } from './components/EventPlanner';
import { PortfolioGallery } from './components/PortfolioGallery';
import { FloralDetailShowcase } from './components/FloralDetailShowcase';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { PackagesSection } from './components/PackagesSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = window.location.origin + window.location.pathname;
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#0A0A0A]">
          <Navbar />
          <main className="flex-1">
            <HeroSection />
            <MarqueeSection />
            <AboutSection />
            <ServicesSection />
            <FloralCollections />
            <EventPlanner />
            <PortfolioGallery />
            <FloralDetailShowcase />
            <BeforeAfterSlider />
            <WhyChooseUs />
            <HowItWorks />
            <PackagesSection />
            <Testimonials />
            <FAQSection />
            <ContactSection />
          </main>
          <Footer />
          <FloatingWhatsAppButton />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}
