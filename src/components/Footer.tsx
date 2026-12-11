import React from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { EmanFlowersLogo } from './EmanFlowersLogo';
import { WhatsAppButton } from './WhatsAppButton';

export const Footer: React.FC = () => {
  const { lang } = useLanguage();
  const confirmedServices = BUSINESS_CONFIG.services
    .filter((s) => s.confirmed)
    .slice(0, 6);

  const quickLinks = [
    { href: '#home', en: 'Home', ur: 'ہوم' },
    { href: '#about', en: 'About', ur: 'ہمارے بارے میں' },
    { href: '#services', en: 'Services', ur: 'خدمات' },
    { href: '#collections', en: 'Floral Collections', ur: 'کلیکشنز' },
    { href: '#portfolio', en: 'Portfolio', ur: 'پورٹ فولیو' },
    { href: '#plan-event', en: 'Plan Your Event', ur: 'تقریب پلان کریں' },
    { href: '#faq', en: 'FAQ', ur: 'سوالات' },
    { href: '#contact', en: 'Contact', ur: 'رابطہ' },
  ];

  const { instagram, facebook, tiktok } = BUSINESS_CONFIG.socialLinks;
  const hasSocials = Boolean(instagram || facebook || tiktok);

  return (
    <footer className="bg-[#0A0A0A] text-[#FAF8F3] border-t border-[#B8963E]/35">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        {/* Top Wordmark & Tagline */}
        <div className="pb-12 border-b border-[#FAF8F3]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <EmanFlowersLogo variant="light" size="lg" showTagline />
            <p className="mt-5 font-display text-3xl sm:text-4xl tracking-[0.14em] text-[#D4B45C] uppercase">
              {BUSINESS_CONFIG.businessName}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href={BUSINESS_CONFIG.callUrl}
              dir="ltr"
              className="inline-flex items-center gap-2 text-sm text-[#FAF8F3]/85 hover:text-[#D4B45C] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#B8963E]" />
              <span>{BUSINESS_CONFIG.displayPhone}</span>
            </a>
            <WhatsAppButton
              contextKey="general"
              variant="gold"
              size="md"
              label={lang === 'ur' ? 'واٹس ایپ پر رابطہ کریں' : 'Inquire on WhatsApp'}
            />
          </div>
        </div>

        {/* Links Grid */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-[#FAF8F3]/12">
          <div>
            <h3 className="text-xs uppercase tracking-[0.24em] text-[#D4B45C] mb-5">
              {lang === 'ur' ? 'فوری لنکس' : 'Quick Navigation'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/75">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#D4B45C] transition-colors"
                  >
                    {lang === 'ur' ? link.ur : link.en}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.24em] text-[#D4B45C] mb-5">
              {lang === 'ur' ? 'نمایاں خدمات' : 'Featured Services'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/75">
              {confirmedServices.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#services"
                    className="hover:text-[#D4B45C] transition-colors"
                  >
                    {lang === 'ur' ? srv.titleUr : srv.titleEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.24em] text-[#D4B45C] mb-5">
              {lang === 'ur' ? 'رابطہ تفصیلات' : 'Direct Contact'}
            </h3>
            <div className="space-y-2.5 text-sm text-[#FAF8F3]/75">
              <p>
                <span className="text-[#FAF8F3]/50">
                  {lang === 'ur' ? 'فون:' : 'Phone:'}
                </span>{' '}
                <a
                  href={BUSINESS_CONFIG.callUrl}
                  dir="ltr"
                  className="hover:text-[#D4B45C] tabular-nums"
                >
                  {BUSINESS_CONFIG.displayPhone}
                </a>
              </p>
              <p>
                <span className="text-[#FAF8F3]/50">
                  {lang === 'ur' ? 'واٹس ایپ:' : 'WhatsApp:'}
                </span>{' '}
                <a
                  href={BUSINESS_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="hover:text-[#D4B45C] tabular-nums"
                >
                  {BUSINESS_CONFIG.whatsappDisplay}
                </a>
              </p>
              {BUSINESS_CONFIG.completeAddress && (
                <p>{BUSINESS_CONFIG.completeAddress}</p>
              )}
              {BUSINESS_CONFIG.email && (
                <p>
                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}`}
                    className="hover:text-[#D4B45C]"
                  >
                    {BUSINESS_CONFIG.email}
                  </a>
                </p>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.24em] text-[#D4B45C] mb-5">
              {lang === 'ur' ? 'خوبصورت پیغام' : 'Closing Note'}
            </h3>
            <p
              className="text-lg text-[#D4B45C] urdu-text leading-loose"
              dir="rtl"
              lang="ur"
            >
              آپ کی خوشیوں کے ہر لمحے کو خوبصورت بنائیں
            </p>
            {hasSocials && (
              <div className="mt-5 flex flex-wrap gap-4 text-xs uppercase tracking-[0.18em] text-[#FAF8F3]/70">
                {instagram && (
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D4B45C]"
                  >
                    Instagram
                  </a>
                )}
                {facebook && (
                  <a
                    href={facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D4B45C]"
                  >
                    Facebook
                  </a>
                )}
                {tiktok && (
                  <a
                    href={tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D4B45C]"
                  >
                    TikTok
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F3]/55">
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.businessName}.{' '}
            {lang === 'ur' ? 'جملہ حقوق محفوظ ہیں۔' : 'All rights reserved.'}
          </p>
          <p className="tracking-[0.2em] uppercase text-[10px] text-[#D4B45C]/80">
            {BUSINESS_CONFIG.taglineEn}
          </p>
        </div>
      </div>
    </footer>
  );
};
