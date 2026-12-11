import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export const WhatsAppQRCode: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { lang } = useLanguage();
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toString(BUSINESS_CONFIG.whatsappUrl, {
      type: 'svg',
      margin: 1,
      width: 152,
      color: {
        dark: '#0A0A0A',
        light: '#FFFFFF',
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup('');
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className={`hidden sm:inline-flex flex-col items-center bg-white border border-[#E5E2DA] p-4 ${className}`}
    >
      <div className="w-36 h-36 flex items-center justify-center bg-white p-1 border border-[#E5E2DA]">
        {svgMarkup ? (
          <div
            className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
            aria-label={`QR code for ${BUSINESS_CONFIG.whatsappUrl}`}
          />
        ) : (
          <span className="text-xs text-[#6B6B6B]">QR</span>
        )}
      </div>
      <span className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[#B8963E] font-medium">
        {lang === 'ur' ? 'واٹس ایپ اسکین کریں' : 'Scan for WhatsApp'}
      </span>
      <span className="mt-1 text-xs text-[#6B6B6B] tabular-nums" dir="ltr">
        {BUSINESS_CONFIG.whatsappDisplay}
      </span>
    </div>
  );
};
