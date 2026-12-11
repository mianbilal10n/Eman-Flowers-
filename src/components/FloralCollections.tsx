import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { BUSINESS_CONFIG, type FloralCollectionItem } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';
import { WhatsAppButton } from './WhatsAppButton';

export const FloralCollections: React.FC = () => {
  const { lang } = useLanguage();
  const [activeCollection, setActiveCollection] = useState<FloralCollectionItem | null>(null);

  return (
    <section
      id="collections"
      className="bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-3">
            {lang === 'ur' ? 'فلورل کلیکشنز' : 'Floral Collections'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.14] text-balance">
            {lang === 'ur' ? (
              <span className="urdu-text block leading-[1.75]">
                چار نفیس{' '}
                <em className="italic text-[#B8963E] font-normal">
                  فلورل اسٹائلنگ انداز
                </em>
              </span>
            ) : (
              <>
                Four Signature{' '}
                <em className="italic text-[#B8963E] font-normal">
                  Floral Styles
                </em>
              </>
            )}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
            {lang === 'ur'
              ? 'یہ انداز آپ کی تقریب کے لیے ابتدائی تخلیقی رہنمائی فراہم کرتے ہیں جنہیں آپ کی پسند کے مطابق مکمل طور پر ڈھالا جا سکتا ہے۔'
              : 'Explore curated visual directions designed as an editable starting point—every floral palette and arrangement is customized in consultation with you.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BUSINESS_CONFIG.collections.map((item, idx) => {
            const title = lang === 'ur' ? item.titleUr : item.titleEn;
            const subtitle = lang === 'ur' ? item.subtitleUr : item.subtitleEn;
            const desc = lang === 'ur' ? item.descUr : item.descEn;
            const note = lang === 'ur' ? item.paletteNoteUr : item.paletteNoteEn;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group bg-white border border-[#E5E2DA] hover:border-[#B8963E]/70 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="overflow-hidden aspect-[16/10] bg-[#FAF8F3]">
                    <SafeImage
                      src={item.image}
                      alt={title}
                      objectPosition={item.imagePosition}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>

                  <div className="p-6 sm:p-8">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#B8963E] mb-2">
                      {subtitle}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#0A0A0A]">
                      {title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                      {desc}
                    </p>
                    <p className="mt-4 text-xs text-[#6B6B6B]/90 border-t border-[#E5E2DA] pt-3">
                      {note}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveCollection(item)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs uppercase tracking-[0.14em] border border-[#E5E2DA] text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>
                      {lang === 'ur' ? 'انداز دیکھیں' : 'Explore Collection'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                  <WhatsAppButton
                    contextKey="collection"
                    itemLabel={title}
                    variant="gold"
                    size="sm"
                    label={lang === 'ur' ? 'واٹس ایپ پر بات کریں' : 'Inquire Style'}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeCollection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/75 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveCollection(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="collection-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="bg-white border border-[#E5E2DA] max-w-2xl w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/9] bg-[#F6F4EF]">
                <SafeImage
                  src={activeCollection.image}
                  alt={
                    lang === 'ur'
                      ? activeCollection.titleUr
                      : activeCollection.titleEn
                  }
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveCollection(null)}
                  aria-label="Close collection details"
                  className="absolute top-3 right-3 w-10 h-10 bg-white/95 border border-[#E5E2DA] text-[#0A0A0A] flex items-center justify-center hover:bg-[#B8963E] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B8963E] mb-2">
                  {lang === 'ur'
                    ? activeCollection.subtitleUr
                    : activeCollection.subtitleEn}
                </p>
                <h3
                  id="collection-modal-title"
                  className="font-display text-3xl text-[#0A0A0A]"
                >
                  {lang === 'ur'
                    ? activeCollection.titleUr
                    : activeCollection.titleEn}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                  {lang === 'ur'
                    ? activeCollection.descUr
                    : activeCollection.descEn}
                </p>
                <p className="mt-4 text-xs text-[#6B6B6B]">
                  {lang === 'ur'
                    ? activeCollection.paletteNoteUr
                    : activeCollection.paletteNoteEn}
                </p>
                <div className="mt-6 pt-5 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-4">
                  <WhatsAppButton
                    contextKey="collection"
                    itemLabel={
                      lang === 'ur'
                        ? activeCollection.titleUr
                        : activeCollection.titleEn
                    }
                    variant="gold"
                    size="md"
                    label={
                      lang === 'ur'
                        ? 'واٹس ایپ پر اس انداز پر بات کریں'
                        : 'Discuss This Collection'
                    }
                  />
                  <a
                    href="#plan-event"
                    onClick={() => setActiveCollection(null)}
                    className="text-xs uppercase tracking-[0.16em] text-[#0A0A0A] border-b border-[#B8963E] pb-1 hover:text-[#B8963E]"
                  >
                    {lang === 'ur' ? 'تقریب پلان کریں' : 'Plan Your Event'}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
