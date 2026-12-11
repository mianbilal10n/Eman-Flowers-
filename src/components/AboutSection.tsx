import React from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';
import { WhatsAppButton } from './WhatsAppButton';

export const AboutSection: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section id="about" className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Arched Image Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative p-3 sm:p-4 border border-[#B8963E]/60 bg-white">
              <div className="overflow-hidden rounded-t-[180px] sm:rounded-t-[240px] aspect-[4/5] bg-[#F6F4EF]">
                <SafeImage
                  src={IMAGES.bridalBouquet}
                  alt={
                    lang === 'ur'
                      ? 'ایمان فلاورز کی جانب سے تازہ پھولوں کا خوبصورت گلدستہ'
                      : 'Hand-tied ivory garden rose and sweet pea bouquet crafted for refined celebrations'
                  }
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            </div>
            {/* Delicate botanical SVG corner motif */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              fill="none"
              className="hidden sm:block w-20 h-20 text-[#B8963E]/55 absolute -bottom-6 -right-4 pointer-events-none"
            >
              <path
                d="M10 70C30 58 48 40 66 14M32 54C26 42 26 30 30 18M48 38C58 38 66 42 74 48"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          {/* Editorial Storytelling Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-4">
              {lang === 'ur' ? 'ایمان فلاورز کا تعارف' : 'About Eman Flowers'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.15] text-balance">
              {lang === 'ur' ? (
                <span className="urdu-text block leading-[1.75]">
                  خوبصورت تفصیلات۔{' '}
                  <em className="italic text-[#B8963E] font-normal">
                    بامعنی تقریبات۔
                  </em>
                </span>
              ) : (
                <>
                  Beautiful Details.{' '}
                  <em className="italic text-[#B8963E] font-normal">
                    Meaningful Celebrations.
                  </em>
                </>
              )}
            </h2>

            <div className="w-16 h-[1px] bg-[#B8963E] my-7" />

            <div className="space-y-5 text-[#6B6B6B] text-base leading-relaxed max-w-xl">
              <p>
                {lang === 'ur'
                  ? 'ایمان فلاورز کا یقین ہے کہ ہر تقریب اپنی ایک الگ فضا اور احساس رکھتی ہے۔ سوچ سمجھ کر کی گئی پھولوں کی آرائش نہ صرف کسی جگہ کی خوبصورتی نکھارتی ہے بلکہ پورے ماحول کو وقار اور گرمجوشی عطا کرتی ہے۔'
                  : 'At Eman Flowers, we believe every celebration deserves an atmosphere shaped with care. Thoughtful floral arrangements do more than decorate a venue—they set an unforgettable mood of warmth, grace, and quiet celebration.'}
              </p>
              <p>
                {lang === 'ur'
                  ? 'چاہے وہ نکاح کی پُرسکون تقریب ہو، مہندی کی رنگا رنگ شام ہو یا استقبالیہ کا باوقار ماحول، ہم آپ کے خیالات، وینیو اور ذاتی پسند کے مطابق منفرد ایونٹ اسٹائلنگ ترتیب دیتے ہیں۔'
                  : 'From intimate Nikkah settings and joyful Mehndi lounges to formal reception halls, our approach centers on personalized styling, natural floral textures, and attentive coordination tailored to your vision.'}
              </p>
            </div>

            <p
              className="mt-6 font-script text-3xl text-[#B8963E]"
              aria-hidden="true"
            >
              Crafted with Grace
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                contextKey="general"
                variant="dark"
                size="md"
                label={lang === 'ur' ? 'اپنی تقریب پر بات کریں' : 'Discuss Your Celebration'}
              />
              <a
                href="#collections"
                className="text-xs uppercase tracking-[0.18em] text-[#0A0A0A] border-b border-[#B8963E] pb-1 hover:text-[#B8963E] transition-colors whitespace-nowrap"
              >
                {lang === 'ur' ? 'اسٹائل کلیکشنز دیکھیں' : 'View Style Directions'}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
