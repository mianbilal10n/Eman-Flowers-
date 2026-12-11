import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { BUSINESS_CONFIG, type PortfolioItem } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';
import { WhatsAppButton } from './WhatsAppButton';

const CATEGORY_LABELS_UR: Record<string, string> = {
  All: 'تمام',
  Weddings: 'شادیاں',
  'Floral Arrangements': 'پھولوں کی آرائش',
  'Stage Decoration': 'اسٹیج ڈیکوریشن',
  Mehndi: 'مہندی',
  Nikkah: 'نکاح',
  Engagement: 'منگنی',
  Birthdays: 'سالگرہ',
  Reception: 'ولیمہ و استقبالیہ',
  'Other Events': 'دیگر تقریبات',
};

export const PortfolioGallery: React.FC = () => {
  const { lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? BUSINESS_CONFIG.portfolioItems
      : BUSINESS_CONFIG.portfolioItems.filter(
          (item) => item.category === selectedCategory
        );

  const openLightbox = (idx: number) => {
    setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem: PortfolioItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="portfolio"
      className="bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-3">
              {lang === 'ur' ? 'بصری گیلری' : 'Portfolio & Style Inspiration'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.14] text-balance">
              {lang === 'ur' ? (
                <span className="urdu-text block leading-[1.75]">
                  فلورل اسٹائلنگ{' '}
                  <em className="italic text-[#B8963E] font-normal">
                    ریفرنس گیلری
                  </em>
                </span>
              ) : (
                <>
                  Curated Floral{' '}
                  <em className="italic text-[#B8963E] font-normal">
                    Styling References
                  </em>
                </>
              )}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#6B6B6B] max-w-md leading-relaxed">
            {lang === 'ur'
              ? 'نیچے دی گئی تصاویر جمالیاتی انداز اور سجاوٹ کے تصورات کی نمائندگی کرتی ہیں تاکہ آپ اپنی تقریب کے لیے موضوع منتخب کر سکیں۔'
              : 'Visual styling references presented for inspiration and design discussions. Select any frame to inspect details or share a reference via WhatsApp.'}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#E5E2DA]"
          role="tablist"
          aria-label="Portfolio categories"
        >
          {BUSINESS_CONFIG.portfolioCategories.map((cat) => {
            const active = selectedCategory === cat;
            const label = lang === 'ur' ? CATEGORY_LABELS_UR[cat] || cat : cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs tracking-wide border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E] ${
                  active
                    ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#0A0A0A]'
                    : 'bg-white text-[#6B6B6B] border-[#E5E2DA] hover:border-[#B8963E] hover:text-[#0A0A0A]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Desktop: Horizontal Editorial Strip Experience + Quick Grid */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-12 gap-6">
            {filteredItems.map((item, idx) => {
              const title = lang === 'ur' ? item.titleUr : item.titleEn;
              const caption = lang === 'ur' ? item.captionUr : item.captionEn;
              const catLabel =
                lang === 'ur'
                  ? CATEGORY_LABELS_UR[item.category] || item.category
                  : item.category;

              const spanClass =
                idx % 5 === 0
                  ? 'col-span-7 aspect-[16/10]'
                  : idx % 5 === 1
                    ? 'col-span-5 aspect-[4/3]'
                    : 'col-span-4 aspect-[4/3]';

              return (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className={`group relative overflow-hidden bg-white border border-[#E5E2DA] ${spanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(idx)}
                    className="w-full h-full block text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E]"
                    aria-label={`Open ${title} in lightbox`}
                  >
                    <SafeImage
                      src={item.image}
                      alt={title}
                      objectPosition={item.imagePosition}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                    <div className="absolute top-4 right-4 w-9 h-9 bg-white/90 text-[#0A0A0A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                    <figcaption className="absolute bottom-0 inset-x-0 p-5 text-[#FAF8F3]">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4B45C]">
                        {catLabel}
                      </span>
                      <p className="font-display text-2xl leading-snug mt-0.5">
                        {title}
                      </p>
                      <p className="text-xs text-[#FAF8F3]/75 mt-1">{caption}</p>
                    </figcaption>
                  </button>
                </motion.figure>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet: Vertical Masonry */}
        <div className="lg:hidden columns-1 sm:columns-2 gap-5 space-y-5">
          {filteredItems.map((item, idx) => {
            const title = lang === 'ur' ? item.titleUr : item.titleEn;
            const caption = lang === 'ur' ? item.captionUr : item.captionEn;
            const catLabel =
              lang === 'ur'
                ? CATEGORY_LABELS_UR[item.category] || item.category
                : item.category;

            return (
              <figure
                key={item.id}
                className="break-inside-avoid bg-white border border-[#E5E2DA] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  className="w-full block text-start cursor-pointer"
                >
                  <div
                    className={
                      item.aspect === 'tall' ? 'aspect-[3/4]' : 'aspect-[4/3]'
                    }
                  >
                    <SafeImage
                      src={item.image}
                      alt={title}
                      objectPosition={item.imagePosition}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="p-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#B8963E]">
                      {catLabel}
                    </span>
                    <p className="font-display text-xl text-[#0A0A0A] mt-0.5">
                      {title}
                    </p>
                    <p className="text-xs text-[#6B6B6B] mt-1">{caption}</p>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>

        {/* Portfolio WhatsApp CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[#E5E2DA]">
          <p className="text-sm text-[#6B6B6B]">
            {lang === 'ur'
              ? 'کیا آپ کے ذہن میں کوئی خاص تصویر یا تھیم ہے؟ ہم سے واٹس ایپ پر شیئر کریں۔'
              : 'Have an inspiration reference in mind? Share it directly with us on WhatsApp.'}
          </p>
          <WhatsAppButton
            contextKey="portfolio"
            variant="dark"
            size="md"
            label={
              lang === 'ur'
                ? 'واٹس ایپ پر اسٹائل پر بات کریں'
                : 'Discuss Styling on WhatsApp'
            }
          />
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/94 flex flex-col justify-between p-4 sm:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={
              lang === 'ur' ? activeItem.titleUr : activeItem.titleEn
            }
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between text-[#FAF8F3]"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs uppercase tracking-[0.22em] text-[#D4B45C] tabular-nums">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="w-11 h-11 border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div
              className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="hidden sm:flex w-12 h-12 items-center justify-center border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] transition-colors cursor-pointer shrink-0 mr-4"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0.4, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="max-h-[72vh] max-w-4xl w-full flex items-center justify-center"
              >
                <SafeImage
                  src={activeItem.image}
                  alt={
                    lang === 'ur' ? activeItem.titleUr : activeItem.titleEn
                  }
                  className="max-h-[70vh] w-auto max-w-full object-contain border border-[#FAF8F3]/15"
                />
              </motion.div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="hidden sm:flex w-12 h-12 items-center justify-center border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] transition-colors cursor-pointer shrink-0 ml-4"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Caption & Controls */}
            <div
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#FAF8F3]/15 pt-4 text-[#FAF8F3]"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h3 className="font-display text-2xl text-[#FAF8F3]">
                  {lang === 'ur' ? activeItem.titleUr : activeItem.titleEn}
                </h3>
                <p className="text-xs text-[#FAF8F3]/75 mt-0.5">
                  {lang === 'ur' ? activeItem.captionUr : activeItem.captionEn}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="w-10 h-10 border border-[#FAF8F3]/25 flex items-center justify-center"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="w-10 h-10 border border-[#FAF8F3]/25 flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <WhatsAppButton
                  contextKey="portfolio"
                  itemLabel={
                    lang === 'ur' ? activeItem.titleUr : activeItem.titleEn
                  }
                  variant="gold"
                  size="sm"
                  label={
                    lang === 'ur'
                      ? 'اس اسٹائل کے لیے واٹس ایپ کریں'
                      : 'Inquire This Reference'
                  }
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
