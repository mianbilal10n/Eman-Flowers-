import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const ITEMS_EN = [
  'WEDDINGS',
  'FLOWERS',
  'MEHNDI',
  'NIKKAH',
  'ENGAGEMENT',
  'BIRTHDAYS',
  'RECEPTIONS',
  'CELEBRATIONS',
];

const ITEMS_UR = [
  'شادیاں',
  'تازہ پھول',
  'مہندی',
  'نکاح',
  'منگنی',
  'سالگرہ',
  'ولیمہ و استقبالیہ',
  'خوشیاں و تقریبات',
];

export const MarqueeSection: React.FC = () => {
  const { lang } = useLanguage();
  const items = lang === 'ur' ? ITEMS_UR : ITEMS_EN;

  const renderTrack = (prefix: string) =>
    items.map((word, index) => (
      <span key={`${prefix}-${index}`} className="inline-flex items-center">
        <span
          className={`font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.14em] px-6 sm:px-8 ${
            index % 2 === 0 ? 'text-[#0A0A0A]' : 'text-stroke-gold'
          }`}
        >
          {word}
        </span>
        <span className="text-[#B8963E] text-sm" aria-hidden="true">
          ✦
        </span>
      </span>
    ));

  return (
    <section
      aria-label={lang === 'ur' ? 'تقریبات کی فہرست' : 'Celebration Occasions'}
      className="bg-[#F6F4EF] border-y border-[#E5E2DA] py-6 sm:py-8 overflow-hidden marquee-wrapper"
    >
      <div className="animate-marquee items-center">
        <div className="flex items-center">{renderTrack('a')}</div>
        <div className="flex items-center" aria-hidden="true">
          {renderTrack('b')}
        </div>
      </div>
    </section>
  );
};
