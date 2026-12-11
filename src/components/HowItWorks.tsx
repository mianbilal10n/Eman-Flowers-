import React from 'react';
import { motion } from 'motion/react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export const HowItWorks: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section className="bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-3">
            {lang === 'ur' ? 'طریقہ کار' : 'How It Works'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.14] text-balance">
            {lang === 'ur' ? (
              <span className="urdu-text block leading-[1.75]">
                ابتدائی گفتگو سے{' '}
                <em className="italic text-[#B8963E] font-normal">
                  خاص دن کی تکمیل
                </em>{' '}
                تک
              </span>
            ) : (
              <>
                Four Calm Steps to Your{' '}
                <em className="italic text-[#B8963E] font-normal">
                  Special Day
                </em>
              </>
            )}
          </h2>
        </div>

        <div className="relative">
          {/* Connecting Fine Gold Line (Desktop) */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-[#B8963E]/60 origin-left"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {BUSINESS_CONFIG.howItWorks.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-start lg:items-center lg:text-center bg-white lg:bg-transparent p-6 lg:p-0 border border-[#E5E2DA] lg:border-0"
              >
                <div className="w-16 h-16 bg-[#FAF8F3] border border-[#B8963E] flex items-center justify-center mb-6">
                  <span className="font-display text-2xl text-[#B8963E] tabular-nums">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-[#0A0A0A] mb-2.5">
                  {lang === 'ur' ? item.titleUr : item.titleEn}
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed max-w-xs">
                  {lang === 'ur' ? item.descUr : item.descEn}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
