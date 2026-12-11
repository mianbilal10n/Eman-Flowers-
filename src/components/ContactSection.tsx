import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';
import { WhatsAppQRCode } from './WhatsAppQRCode';

export const ContactSection: React.FC = () => {
  const { lang } = useLanguage();
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg(null);
    }, 2600);
  };

  const handleCopy = async (text: string, labelEn: string, labelUr: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(
        lang === 'ur' ? `${labelUr} کاپی ہو گیا` : `${labelEn} copied to clipboard`
      );
    } catch {
      showToast(
        lang === 'ur' ? 'کاپی کرنے میں دشواری پیش آئی' : 'Could not copy to clipboard'
      );
    }
  };

  const hasAddress = Boolean(BUSINESS_CONFIG.completeAddress.trim());
  const hasCity = Boolean(BUSINESS_CONFIG.city.trim());
  const hasMap = Boolean(BUSINESS_CONFIG.googleMapsEmbedUrl.trim());
  const { instagram, facebook, tiktok } = BUSINESS_CONFIG.socialLinks;
  const hasSocials = Boolean(instagram || facebook || tiktok);

  return (
    <section id="contact" className="bg-[#F6F4EF] py-20 sm:py-28">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Conversion & Contact */}
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-3">
              {lang === 'ur' ? 'رابطہ اور مقام' : 'Contact & Inquiries'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.14] text-balance">
              {lang === 'ur' ? (
                <span className="urdu-text block leading-[1.75]">
                  آئیے مل کر کچھ{' '}
                  <em className="italic text-[#B8963E] font-normal">
                    خوبصورت تخلیق کریں
                  </em>
                </span>
              ) : (
                <>
                  Let&apos;s Create Something{' '}
                  <em className="italic text-[#B8963E] font-normal">
                    Beautiful Together
                  </em>
                </>
              )}
            </h2>

            <div className="mt-8 bg-white border border-[#E5E2DA] p-6 sm:p-9">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B8963E] font-medium mb-6">
                {BUSINESS_CONFIG.businessName.toUpperCase()}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-7 border-b border-[#E5E2DA]">
                <div>
                  <span className="block text-xs uppercase tracking-[0.18em] text-[#6B6B6B] mb-1.5">
                    {lang === 'ur' ? 'فون نمبر' : 'Phone'}
                  </span>
                  <p
                    className="font-display text-2xl sm:text-3xl text-[#0A0A0A] tabular-nums"
                    dir="ltr"
                  >
                    {BUSINESS_CONFIG.displayPhone}
                  </p>
                </div>

                <div>
                  <span className="block text-xs uppercase tracking-[0.18em] text-[#6B6B6B] mb-1.5">
                    {lang === 'ur' ? 'واٹس ایپ' : 'WhatsApp'}
                  </span>
                  <p
                    className="font-display text-2xl sm:text-3xl text-[#0A0A0A] tabular-nums"
                    dir="ltr"
                  >
                    {BUSINESS_CONFIG.whatsappDisplay}
                  </p>
                </div>
              </div>

              {/* Primary Contact Actions */}
              <div className="pt-7 flex flex-wrap items-center gap-3">
                <WhatsAppButton
                  contextKey="general"
                  variant="gold"
                  size="md"
                  label={lang === 'ur' ? 'واٹس ایپ پر بات کریں' : 'Chat on WhatsApp'}
                />

                <a
                  href={BUSINESS_CONFIG.callUrl}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#0A0A0A] bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#242424] text-xs sm:text-sm tracking-wide transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  <span>{lang === 'ur' ? 'ابھی کال کریں' : 'Call Now'}</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      BUSINESS_CONFIG.displayPhone,
                      'Phone number',
                      'فون نمبر'
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#E5E2DA] bg-[#FAF8F3] text-[#0A0A0A] hover:border-[#B8963E] text-xs sm:text-sm tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Copy className="w-3.5 h-3.5 text-[#B8963E]" />
                  <span>
                    {lang === 'ur' ? 'نمبر کاپی کریں' : 'Copy Phone Number'}
                  </span>
                </button>
              </div>

              {/* Confirmed Address & Optional Details */}
              {(hasAddress || hasCity || BUSINESS_CONFIG.workingHours || BUSINESS_CONFIG.email) && (
                <div className="mt-7 pt-7 border-t border-[#E5E2DA] space-y-4">
                  {(hasAddress || hasCity) && (
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#B8963E] shrink-0 mt-1" />
                        <div>
                          <span className="block text-xs uppercase tracking-[0.16em] text-[#6B6B6B]">
                            {lang === 'ur' ? 'پتہ' : 'Location'}
                          </span>
                          <p className="text-sm text-[#0A0A0A] mt-0.5">
                            {hasAddress ? BUSINESS_CONFIG.completeAddress : BUSINESS_CONFIG.city}
                          </p>
                        </div>
                      </div>

                      {hasAddress && (
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                BUSINESS_CONFIG.completeAddress,
                                'Business address',
                                'کاروباری پتہ'
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E2DA] text-xs text-[#0A0A0A] hover:border-[#B8963E] cursor-pointer"
                          >
                            <Copy className="w-3 h-3 text-[#B8963E]" />
                            <span>
                              {lang === 'ur' ? 'پتہ کاپی کریں' : 'Copy Business Address'}
                            </span>
                          </button>

                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                              BUSINESS_CONFIG.completeAddress
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#B8963E] text-xs text-[#0A0A0A] hover:bg-[#B8963E] hover:text-white transition-colors"
                          >
                            <span>{lang === 'ur' ? 'راستہ دیکھیں' : 'Get Directions'}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  {BUSINESS_CONFIG.workingHours && (
                    <p className="text-xs text-[#6B6B6B]">
                      <strong className="text-[#0A0A0A]">
                        {lang === 'ur' ? 'اوقاتِ کار:' : 'Working Hours:'}
                      </strong>{' '}
                      {BUSINESS_CONFIG.workingHours}
                    </p>
                  )}

                  {BUSINESS_CONFIG.email && (
                    <p className="text-xs text-[#6B6B6B]">
                      <strong className="text-[#0A0A0A]">
                        {lang === 'ur' ? 'ای میل:' : 'Email:'}
                      </strong>{' '}
                      <a
                        href={`mailto:${BUSINESS_CONFIG.email}`}
                        className="hover:text-[#B8963E] underline"
                      >
                        {BUSINESS_CONFIG.email}
                      </a>
                    </p>
                  )}
                </div>
              )}

              {/* Configured Social Links */}
              {hasSocials && (
                <div className="mt-7 pt-6 border-t border-[#E5E2DA] flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.18em]">
                  <span className="text-[#6B6B6B]">
                    {lang === 'ur' ? 'سوشل میڈیا:' : 'Follow:'}
                  </span>
                  {instagram && (
                    <a
                      href={instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0A0A0A] hover:text-[#B8963E] transition-colors"
                    >
                      Instagram
                    </a>
                  )}
                  {facebook && (
                    <a
                      href={facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0A0A0A] hover:text-[#B8963E] transition-colors"
                    >
                      Facebook
                    </a>
                  )}
                  {tiktok && (
                    <a
                      href={tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0A0A0A] hover:text-[#B8963E] transition-colors"
                    >
                      TikTok
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: QR Code & Conditional Google Maps Embed */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-6">
            <WhatsAppQRCode />

            {hasMap && (
              <div className="w-full bg-white border border-[#E5E2DA] p-2">
                <iframe
                  title={`${BUSINESS_CONFIG.businessName} Location Map`}
                  src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-64 border-0"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#0A0A0A] text-[#FAF8F3] border border-[#B8963E] px-5 py-3 shadow-xl flex items-center gap-2.5 text-xs sm:text-sm"
          >
            <Check className="w-4 h-4 text-[#D4B45C]" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
