import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { BUSINESS_CONFIG, type ServiceItem } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';
import { WhatsAppButton } from './WhatsAppButton';

export const ServicesSection: React.FC = () => {
  const { lang } = useLanguage();
  const confirmedServices = BUSINESS_CONFIG.services.filter((s) => s.confirmed);
  const [showAll, setShowAll] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  if (confirmedServices.length === 0) return null;

  const visibleServices = showAll ? confirmedServices : confirmedServices.slice(0, 7);

  return (
    <section id="services" className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-3">
              {lang === 'ur' ? 'ہماری خدمات' : 'Our Services'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.14] text-balance">
              {lang === 'ur' ? (
                <span className="urdu-text block leading-[1.75]">
                  ہر تقریب کے لیے{' '}
                  <em className="italic text-[#B8963E] font-normal">
                    تخلیقی اور نفیس آرائش
                  </em>
                </span>
              ) : (
                <>
                  Curated Floral &amp; Event{' '}
                  <em className="italic text-[#B8963E] font-normal">
                    Styling Services
                  </em>
                </>
              )}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#6B6B6B] max-w-md leading-relaxed">
            {lang === 'ur'
              ? 'اپنی تقریب کی نوعیت کے مطابق سروس منتخب کریں اور واٹس ایپ پر براہِ راست مشاورت حاصل کریں۔'
              : 'Explore our floral and celebration styling services and connect directly on WhatsApp with your chosen occasion.'}
          </p>
        </div>

        {/* Asymmetrical Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleServices.map((service, idx) => {
            const isFeatured = idx === 0;
            const title = lang === 'ur' ? service.titleUr : service.titleEn;
            const desc = lang === 'ur' ? service.descUr : service.descEn;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25) }}
                className={`group bg-white border border-[#E5E2DA] flex flex-col justify-between transition-colors duration-300 hover:border-[#B8963E]/65 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div
                    className={`overflow-hidden bg-[#F6F4EF] ${
                      isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={service.image}
                      alt={title}
                      objectPosition={service.imagePosition}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.22em] text-[#B8963E] mb-2">
                      <span className="tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="h-[1px] flex-1 bg-[#E5E2DA]" />
                    </div>
                    <h3 className="font-display text-2xl sm:text-[26px] text-[#0A0A0A] leading-snug">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#6B6B6B] leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-[0.14em] border border-[#E5E2DA] text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E]"
                  >
                    <span>
                      {lang === 'ur' ? 'تفصیل دیکھیں' : 'Explore Service'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                  <WhatsAppButton
                    contextKey={service.whatsappContextKey}
                    itemLabel={title}
                    variant="gold"
                    size="sm"
                    label={lang === 'ur' ? 'واٹس ایپ استفسار' : 'WhatsApp Inquiry'}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Toggle Remaining Services */}
        {confirmedServices.length > 7 && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-8 py-3.5 border border-[#B8963E] text-[#0A0A0A] text-xs uppercase tracking-[0.2em] hover:bg-[#B8963E] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              {showAll
                ? lang === 'ur'
                  ? 'کم خدمات دکھائیں'
                  : 'Show Fewer Services'
                : lang === 'ur'
                  ? `تمام ${confirmedServices.length} خدمات دیکھیں`
                  : `View All ${confirmedServices.length} Services`}
            </button>
          </div>
        )}
      </div>

      {/* Explore Service Detail Drawer/Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/75 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.25 }}
              className="bg-[#FAF8F3] border border-[#E5E2DA] max-w-2xl w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/9] bg-[#F6F4EF]">
                <SafeImage
                  src={selectedService.image}
                  alt={
                    lang === 'ur'
                      ? selectedService.titleUr
                      : selectedService.titleEn
                  }
                  objectPosition={selectedService.imagePosition}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="absolute top-3 right-3 w-10 h-10 bg-white/90 border border-[#E5E2DA] text-[#0A0A0A] flex items-center justify-center hover:bg-[#B8963E] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#B8963E] mb-2">
                  {lang === 'ur' ? 'سروس کی تفصیل' : 'Service Overview'}
                </p>
                <h3
                  id="service-modal-title"
                  className="font-display text-3xl text-[#0A0A0A]"
                >
                  {lang === 'ur'
                    ? selectedService.titleUr
                    : selectedService.titleEn}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                  {lang === 'ur'
                    ? selectedService.detailUr
                    : selectedService.detailEn}
                </p>
                <div className="mt-6 pt-5 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-4">
                  <WhatsAppButton
                    contextKey={selectedService.whatsappContextKey}
                    itemLabel={
                      lang === 'ur'
                        ? selectedService.titleUr
                        : selectedService.titleEn
                    }
                    variant="gold"
                    size="md"
                    label={
                      lang === 'ur'
                        ? 'اس سروس کے لیے واٹس ایپ کریں'
                        : 'Inquire About This Service'
                    }
                  />
                  <a
                    href="#plan-event"
                    onClick={() => setSelectedService(null)}
                    className="text-xs uppercase tracking-[0.16em] text-[#0A0A0A] border-b border-[#B8963E] pb-1 hover:text-[#B8963E] transition-colors"
                  >
                    {lang === 'ur'
                      ? 'ایونٹ پلانر میں شامل کریں'
                      : 'Open Event Planner'}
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
