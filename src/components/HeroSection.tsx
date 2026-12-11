import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

export const HeroSection: React.FC = () => {
  const { lang } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, 90]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BUSINESS_CONFIG.heroSlides.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center overflow-hidden bg-[#0A0A0A]"
    >
      {/* Crossfading Hero Photography with Gentle Parallax */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-0 -top-8 -bottom-8 pointer-events-none hidden md:block"
      >
        {BUSINESS_CONFIG.heroSlides.map((slide, idx) => (
          <motion.div
            key={slide.image}
            initial={false}
            animate={{
              opacity: activeSlide === idx ? 1 : 0,
              scale: activeSlide === idx ? 1.02 : 1.06,
            }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <SafeImage
              src={slide.image}
              alt={lang === 'ur' ? slide.altUr : slide.altEn}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Mobile Lightweight Crossfade (no heavy parallax) */}
      <div className="absolute inset-0 pointer-events-none md:hidden">
        {BUSINESS_CONFIG.heroSlides.map((slide, idx) => (
          <motion.div
            key={slide.image}
            initial={false}
            animate={{ opacity: activeSlide === idx ? 1 : 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <SafeImage
              src={slide.image}
              alt={lang === 'ur' ? slide.altUr : slide.altEn}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </div>

      {/* Measured Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/65 via-[#0A0A0A]/52 to-[#0A0A0A]/78"
      />

      {/* Subtle Floating Botanical Line-Art (Desktop) */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 120 200"
        fill="none"
        className="hidden lg:block absolute right-10 top-16 w-28 h-48 text-[#D4B45C]/35 pointer-events-none"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M60 190C60 135 58 88 60 20M60 140C42 128 30 112 24 96C42 104 54 118 60 140ZM60 105C78 92 92 78 98 62C78 70 66 84 60 105ZM60 68C46 54 38 42 35 28C48 36 56 50 60 68Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {/* Small Uppercase Labels */}
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D4B45C] font-medium mb-5">
            {lang === 'ur'
              ? 'فلورل ڈیزائن · ایونٹ اسٹائلنگ · خاص تقریبات'
              : 'FLORAL DESIGN · EVENT STYLING · SPECIAL CELEBRATIONS'}
          </p>

          {/* Headline */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] text-[#FAF8F3] font-normal leading-[1.12] text-balance">
            {lang === 'ur' ? (
              <span className="urdu-text block leading-[1.75]">
                جہاں خوبصورت پھول{' '}
                <em className="italic text-[#D4B45C] font-normal">
                  ناقابلِ فراموش تقریبات
                </em>{' '}
                سے ملتے ہیں
              </span>
            ) : (
              <>
                Where Beautiful Flowers Meet{' '}
                <em className="italic text-[#D4B45C] font-normal">
                  Unforgettable Celebrations
                </em>
              </>
            )}
          </h1>

          {/* Supporting Copy */}
          <p className="mt-6 text-base sm:text-lg text-[#FAF8F3]/85 leading-relaxed max-w-2xl font-light">
            {lang === 'ur'
              ? 'نازک پھولوں کی آرائش سے لے کر خوبصورتی سے سجائی گئی تقریبات تک، ایمان فلاورز آپ کے خاص لمحات میں نفاست، تخلیقی انداز اور دلکش تفصیلات لاتا ہے۔'
              : 'From delicate floral arrangements to beautifully styled celebrations, Eman Flowers brings elegance, creativity and thoughtful details to your special moments.'}
          </p>

          {/* Decorative Urdu Line */}
          <p
            className="mt-4 text-lg sm:text-xl text-[#D4B45C] urdu-text"
            dir="rtl"
            lang="ur"
          >
            ہر خوشی کے لمحے کو خوبصورتی سے سجائیں
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="px-7 py-3.5 bg-[#B8963E] text-white text-xs sm:text-sm uppercase tracking-[0.16em] hover:bg-[#D4B45C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B45C]"
            >
              {lang === 'ur' ? 'ہماری خدمات دیکھیں' : 'Explore Our Services'}
            </a>
            <a
              href="#plan-event"
              className="px-7 py-3.5 bg-[#FAF8F3]/10 backdrop-blur-sm border border-[#FAF8F3]/45 text-[#FAF8F3] text-xs sm:text-sm uppercase tracking-[0.16em] hover:bg-[#FAF8F3] hover:text-[#0A0A0A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F3]"
            >
              {lang === 'ur' ? 'اپنی تقریب پلان کریں' : 'Plan Your Event'}
            </a>
          </div>
        </motion.div>

        {/* Slide Indicators + Scroll Cue */}
        <div className="mt-14 pt-6 border-t border-[#FAF8F3]/15 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {BUSINESS_CONFIG.heroSlides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`View hero image ${idx + 1}`}
                className={`h-1.5 transition-all duration-300 cursor-pointer ${
                  activeSlide === idx
                    ? 'w-10 bg-[#D4B45C]'
                    : 'w-4 bg-[#FAF8F3]/35 hover:bg-[#FAF8F3]/65'
                }`}
              />
            ))}
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#FAF8F3]/80 hover:text-[#D4B45C] transition-colors whitespace-nowrap"
          >
            <span>{lang === 'ur' ? 'مزید دیکھیں' : 'Scroll'}</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
