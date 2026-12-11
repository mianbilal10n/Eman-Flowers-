import React from 'react';
import { motion } from 'motion/react';
import { Compass, Eye, Flower2, Layers, MessageCircle, SlidersHorizontal } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

const ICON_MAP: Record<string, React.ReactNode> = {
  flower: <Flower2 className="w-5 h-5 text-[#B8963E]" strokeWidth={1.4} />,
  compass: <Compass className="w-5 h-5 text-[#B8963E]" strokeWidth={1.4} />,
  eye: <Eye className="w-5 h-5 text-[#B8963E]" strokeWidth={1.4} />,
  layers: <Layers className="w-5 h-5 text-[#B8963E]" strokeWidth={1.4} />,
  sliders: <SlidersHorizontal className="w-5 h-5 text-[#B8963E]" strokeWidth={1.4} />,
  message: <MessageCircle className="w-5 h-5 text-[#B8963E]" strokeWidth={1.4} />,
};

export const WhyChooseUs: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-3">
            {lang === 'ur' ? 'ہمارا معیار' : 'Why Choose Eman Flowers'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.14] text-balance">
            {lang === 'ur' ? (
              <span className="urdu-text block leading-[1.75]">
                ہر تقریب میں{' '}
                <em className="italic text-[#B8963E] font-normal">
                  توجہ، نفاست اور خلوص
                </em>
              </span>
            ) : (
              <>
                Guided by Taste, Craft &amp;{' '}
                <em className="italic text-[#B8963E] font-normal">
                  Thoughtful Care
                </em>
              </>
            )}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E5E2DA]">
          {BUSINESS_CONFIG.whyChooseUs.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="p-7 sm:p-9 bg-white border-r border-b border-[#E5E2DA] flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 border border-[#E5E2DA] bg-[#FAF8F3] flex items-center justify-center mb-6">
                  {ICON_MAP[item.icon] || ICON_MAP.flower}
                </div>
                <h3 className="font-display text-2xl text-[#0A0A0A] mb-2.5">
                  {lang === 'ur' ? item.titleUr : item.titleEn}
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  {lang === 'ur' ? item.descUr : item.descEn}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
