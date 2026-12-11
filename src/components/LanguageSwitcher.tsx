import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const { lang, setLang } = useLanguage();

  const borderClass =
    variant === 'light' ? 'border-[#FAF8F3]/25 text-[#FAF8F3]' : 'border-[#E5E2DA] text-[#0A0A0A]';
  const inactiveClass =
    variant === 'light' ? 'text-[#FAF8F3]/70 hover:text-[#FAF8F3]' : 'text-[#6B6B6B] hover:text-[#0A0A0A]';

  return (
    <div
      className={`inline-flex items-center border ${borderClass} p-0.5 shrink-0 ${className}`}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2.5 py-1 text-xs tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E] ${
          lang === 'en'
            ? 'bg-[#B8963E] text-white font-medium'
            : inactiveClass
        }`}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ur')}
        className={`px-2.5 py-1 text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E] ${
          lang === 'ur'
            ? 'bg-[#B8963E] text-white font-medium'
            : inactiveClass
        }`}
        aria-pressed={lang === 'ur'}
        style={{ fontFamily: '"Noto Nastaliq Urdu", serif', lineHeight: 1.5 }}
      >
        اردو
      </button>
    </div>
  );
};
