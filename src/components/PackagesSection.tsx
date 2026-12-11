import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

export const PackagesSection: React.FC = () => {
  const { lang } = useLanguage();
  const confirmedPackages = BUSINESS_CONFIG.packages.filter((p) => p.confirmed);

  if (confirmedPackages.length === 0) return null;

  return (
    <section className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-3">
            {lang === 'ur' ? 'پیکیجز اور کسٹم کوٹیشن' : 'Packages & Custom Quotations'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.14] text-balance">
            {lang === 'ur' ? (
              <span className="urdu-text block leading-[1.75]">
                آپ کی تقریب کے مطابق{' '}
                <em className="italic text-[#B8963E] font-normal">
                  مخصوص کوٹیشن
                </em>
              </span>
            ) : (
              <>
                Tailored Styling Scopes &amp;{' '}
                <em className="italic text-[#B8963E] font-normal">
                  Custom Quotations
                </em>
              </>
            )}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
            {lang === 'ur'
              ? 'حتمی کوٹیشن آپ کی تقریب کی تصدیق شدہ ضروریات، منتخب پھولوں، وینیو کے حجم اور سجاوٹ کے دائرہ کار پر منحصر ہوتی ہے۔'
              : 'Final quotations depend on your confirmed event requirements, selected seasonal flowers, venue scale, and decoration scope.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {confirmedPackages.map((pkg, idx) => {
            const name = lang === 'ur' ? pkg.nameUr : pkg.nameEn;
            const desc = lang === 'ur' ? pkg.descUr : pkg.descEn;
            const inclusions = lang === 'ur' ? pkg.inclusionsUr : pkg.inclusionsEn;
            const isMiddle = idx === 1;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`flex flex-col justify-between p-7 sm:p-9 border ${
                  isMiddle
                    ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#B8963E]'
                    : 'bg-white text-[#0A0A0A] border-[#E5E2DA]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="text-[11px] uppercase tracking-[0.24em] text-[#B8963E]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`text-[11px] uppercase tracking-[0.18em] ${
                        isMiddle ? 'text-[#D4B45C]' : 'text-[#6B6B6B]'
                      }`}
                    >
                      {lang === 'ur' ? 'حسبِ منشا' : 'Bespoke Quote'}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl leading-tight mb-3">
                    {name}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed pb-6 border-b ${
                      isMiddle
                        ? 'text-[#FAF8F3]/80 border-[#FAF8F3]/15'
                        : 'text-[#6B6B6B] border-[#E5E2DA]'
                    }`}
                  >
                    {desc}
                  </p>

                  <ul className="my-6 space-y-3.5">
                    {inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 text-[#B8963E] shrink-0 mt-0.5" />
                        <span
                          className={
                            isMiddle ? 'text-[#FAF8F3]/90' : 'text-[#0A0A0A]'
                          }
                        >
                          {inc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <WhatsAppButton
                    contextKey="package"
                    itemLabel={name}
                    variant={isMiddle ? 'ivory' : 'dark'}
                    size="md"
                    className="w-full"
                    label={
                      lang === 'ur'
                        ? 'کسٹم کوٹیشن کی درخواست کریں'
                        : 'Request a Custom Quote'
                    }
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
