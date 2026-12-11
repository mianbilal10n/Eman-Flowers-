import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  buildWhatsAppUrl,
  getContextualWhatsAppMessage,
  trackWhatsAppClick,
  type WhatsAppContextKey,
} from '../utils/whatsapp';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.031 2C6.515 2 2.028 6.487 2.028 12.003c0 1.766.461 3.49 1.337 5.011L2 22l5.107-1.339a9.956 9.956 0 0 0 4.924 1.301h.004c5.515 0 10.002-4.487 10.002-10.003C22.037 6.487 17.546 2 12.031 2zm5.825 14.212c-.246.692-1.441 1.326-1.99 1.404-.507.072-1.15.102-1.855-.123-.427-.136-.974-.322-1.674-.624-2.946-1.272-4.87-4.244-5.017-4.441-.147-.196-1.198-1.594-1.198-3.04 0-1.447.759-2.159 1.028-2.453.269-.294.588-.368.784-.368.196 0 .392.002.563.01.181.009.424-.069.662.505.246.588.833 2.034.906 2.181.074.147.123.318.025.514-.098.196-.147.319-.294.49-.147.171-.309.383-.441.514-.147.147-.301.307-.129.601.171.294.763 1.258 1.638 2.038 1.125 1.003 2.074 1.314 2.368 1.461.294.147.465.123.637-.074.171-.196.735-.858.931-1.152.196-.294.392-.245.661-.147.27.098 1.716.809 2.01.956.294.147.49.221.563.343.074.123.074.711-.171 1.403z" />
  </svg>
);

interface WhatsAppButtonProps {
  contextKey?: WhatsAppContextKey | string;
  itemLabel?: string;
  customMessage?: string;
  label?: string;
  variant?: 'gold' | 'dark' | 'outline' | 'ivory';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onBeforeOpen?: () => void;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  contextKey = 'general',
  itemLabel,
  customMessage,
  label,
  variant = 'gold',
  size = 'md',
  className = '',
  onBeforeOpen,
}) => {
  const { lang } = useLanguage();

  const message = customMessage || getContextualWhatsAppMessage(contextKey, lang, itemLabel);
  const href = buildWhatsAppUrl(message);

  const defaultLabel =
    lang === 'ur' ? 'واٹس ایپ پر رابطہ کریں' : 'Inquire on WhatsApp';

  const variantStyles: Record<string, string> = {
    gold: 'bg-[#B8963E] text-white hover:bg-[#D4B45C] border border-[#B8963E] hover:border-[#D4B45C]',
    dark: 'bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#242424] border border-[#0A0A0A]',
    outline:
      'bg-transparent text-[#0A0A0A] border border-[#B8963E] hover:bg-[#B8963E] hover:text-white',
    ivory:
      'bg-[#FAF8F3] text-[#0A0A0A] hover:bg-[#D4B45C] hover:text-white border border-[#FAF8F3]',
  };

  const sizeStyles: Record<string, string> = {
    sm: 'px-3.5 py-2 text-xs',
    md: 'px-5 py-2.5 text-xs sm:text-sm',
    lg: 'px-7 py-3.5 text-sm',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        trackWhatsAppClick(contextKey, itemLabel);
        onBeforeOpen?.();
      }}
      className={`inline-flex items-center justify-center gap-2 tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E] focus-visible:ring-offset-2 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span>{label || defaultLabel}</span>
    </a>
  );
};

export const FloatingWhatsAppButton: React.FC = () => {
  const { lang, isRtl } = useLanguage();
  const [showGreeting, setShowGreeting] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const timer = window.setTimeout(() => {
      setShowGreeting(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  const message = getContextualWhatsAppMessage('general', lang);
  const href = buildWhatsAppUrl(message);

  const greetingText =
    lang === 'ur'
      ? 'السلام علیکم! کوئی خوبصورت تقریب پلان کر رہے ہیں؟ آئیے بات کریں!'
      : "Assalam-o-Alaikum! Planning something beautiful? Let's talk!";

  return (
    <div
      className={`fixed bottom-5 z-50 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)] ${
        isRtl ? 'left-4 sm:left-6 items-start' : 'right-4 sm:right-6 items-end'
      }`}
    >
      <AnimatePresence>
        {showGreeting && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-[260px] sm:max-w-[290px] bg-white border border-[#E5E2DA] shadow-lg p-3.5 pr-8 text-[#0A0A0A]"
          >
            <button
              type="button"
              onClick={() => {
                setShowGreeting(false);
                setDismissed(true);
              }}
              aria-label={lang === 'ur' ? 'پیغام بند کریں' : 'Dismiss greeting'}
              className="absolute top-2 right-2 p-1 text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <p className="text-xs sm:text-sm leading-relaxed text-[#0A0A0A]">
              {greetingText}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-wa-ring pointer-events-none"
        />
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={lang === 'ur' ? 'واٹس ایپ پر بات کریں' : 'Chat on WhatsApp'}
          onClick={() => trackWhatsAppClick('floating-button')}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          className="relative w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2"
        >
          <WhatsAppIcon className="w-7 h-7" />
        </motion.a>
      </div>
    </div>
  );
};
