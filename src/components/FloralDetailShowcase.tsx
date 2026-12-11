import React from 'react';
import { motion } from 'motion/react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

export const FloralDetailShowcase: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-3">
            {lang === 'ur' ? 'تفصیلات کا حسن' : 'Floral Craftsmanship'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.14] text-balance">
            {lang === 'ur' ? (
              <span className="urdu-text block leading-[1.75]">
                خوبصورتی{' '}
                <em className="italic text-[#B8963E] font-normal">
                  چھوٹی چھوٹی تفصیلات
                </em>{' '}
                میں بستی ہے
              </span>
            ) : (
              <>
                Beauty Lives in the{' '}
                <em className="italic text-[#B8963E] font-normal">
                  Smallest Details
                </em>
              </>
            )}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {BUSINESS_CONFIG.detailShowcase.map((item, idx) => {
            const title = lang === 'ur' ? item.titleUr : item.titleEn;
            const caption = lang === 'ur' ? item.captionUr : item.captionEn;

            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group"
              >
                <div className="overflow-hidden border border-[#E5E2DA] bg-white p-2.5">
                  <div className="aspect-[16/11] overflow-hidden bg-[#F6F4EF]">
                    <SafeImage
                      src={item.image}
                      alt={title}
                      objectPosition={item.imagePosition}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                </div>
                <figcaption className="mt-4 pt-3 border-t border-[#B8963E]/45 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-display text-2xl text-[#0A0A0A]">
                    {title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B6B6B]">{caption}</p>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};
