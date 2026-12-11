import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { EmanFlowersLogo } from './EmanFlowersLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { WhatsAppButton } from './WhatsAppButton';

export const Navbar: React.FC = () => {
  const { lang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#home', labelEn: 'Home', labelUr: 'ہوم' },
    { href: '#about', labelEn: 'About', labelUr: 'ہمارے بارے میں' },
    { href: '#services', labelEn: 'Services', labelUr: 'خدمات' },
    { href: '#collections', labelEn: 'Collections', labelUr: 'کلیکشنز' },
    { href: '#portfolio', labelEn: 'Portfolio', labelUr: 'پورٹ فولیو' },
    { href: '#plan-event', labelEn: 'Plan Your Event', labelUr: 'تقریب پلان کریں' },
    { href: '#contact', labelEn: 'Contact', labelUr: 'رابطہ' },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#FAF8F3]/90 backdrop-blur-md border-[#E5E2DA] shadow-[0_2px_18px_rgba(10,10,10,0.04)]'
          : 'bg-[#FAF8F3] border-[#E5E2DA]/70'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E] shrink-0"
          aria-label="Eman Flowers Home"
        >
          <EmanFlowersLogo size="sm" variant="dark" />
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          className="hidden xl:flex items-center gap-6 text-[13px] tracking-[0.06em] text-[#0A0A0A]"
          aria-label={lang === 'ur' ? 'مرکزی نیویگیشن' : 'Primary Navigation'}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#0A0A0A]/85 hover:text-[#B8963E] transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B8963E] hover:after:w-full after:transition-all after:duration-200"
            >
              {lang === 'ur' ? link.labelUr : link.labelEn}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & WhatsApp CTA */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <LanguageSwitcher />
          <WhatsAppButton
            contextKey="general"
            variant="gold"
            size="sm"
            label={lang === 'ur' ? 'واٹس ایپ بکنگ' : 'Book on WhatsApp'}
          />
        </div>

        {/* Tablet / Mobile Controls */}
        <div className="flex xl:hidden items-center gap-2.5 shrink-0">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="w-11 h-11 inline-flex items-center justify-center border border-[#E5E2DA] text-[#0A0A0A] hover:border-[#B8963E] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden bg-[#FAF8F3] border-t border-[#E5E2DA] overflow-hidden"
          >
            <nav className="max-w-[1320px] mx-auto px-4 sm:px-6 py-5 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="py-3 px-2 text-base text-[#0A0A0A] hover:text-[#B8963E] border-b border-[#E5E2DA]/60 transition-colors"
                >
                  {lang === 'ur' ? link.labelUr : link.labelEn}
                </a>
              ))}
              <div className="pt-4">
                <WhatsAppButton
                  contextKey="general"
                  variant="gold"
                  size="md"
                  className="w-full"
                  label={lang === 'ur' ? 'واٹس ایپ پر بکنگ کریں' : 'Book on WhatsApp'}
                  onBeforeOpen={handleLinkClick}
                />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
