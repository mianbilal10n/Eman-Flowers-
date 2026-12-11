import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

export const BeforeAfterSlider: React.FC = () => {
  const { lang } = useLanguage();
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(5, Math.min(95, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(5, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(95, p + 5));
    }
  };

  return (
    <section className="bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-3">
            {lang === 'ur' ? 'تبدیلی کا منظر' : 'Space Transformation'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.14] text-balance">
            {lang === 'ur' ? (
              <span className="urdu-text block leading-[1.75]">
                ایک سادہ جگہ سے{' '}
                <em className="italic text-[#B8963E] font-normal">
                  خوبصورت تقریب
                </em>{' '}
                تک کا سفر
              </span>
            ) : (
              <>
                From an Empty Space to a{' '}
                <em className="italic text-[#B8963E] font-normal">
                  Beautiful Celebration
                </em>
              </>
            )}
          </h2>
          <p className="mt-4 text-sm text-[#6B6B6B]">
            {lang === 'ur'
              ? 'موازنہ دیکھنے کے لیے سلائیڈر کو دائیں یا بائیں کھینچیں۔'
              : 'Drag the handle or use Left / Right arrow keys to compare an undecorated space with full floral styling.'}
          </p>
        </div>

        <div
          ref={containerRef}
          dir="ltr"
          role="slider"
          tabIndex={0}
          aria-label={
            lang === 'ur'
              ? 'سجاوٹ سے پہلے اور بعد کا موازنہ سلائیڈر'
              : 'Before and after floral transformation comparison slider'
          }
          aria-valuemin={5}
          aria-valuemax={95}
          aria-valuenow={Math.round(position)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden border border-[#E5E2DA] bg-[#0A0A0A] select-none touch-none cursor-ew-resize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E]"
        >
          {/* Right / Base Layer: Styled After Space */}
          <SafeImage
            src={BUSINESS_CONFIG.beforeAfter.afterImage}
            alt={
              lang === 'ur'
                ? BUSINESS_CONFIG.beforeAfter.afterAltUr
                : BUSINESS_CONFIG.beforeAfter.afterAltEn
            }
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          {/* Left / Clipped Layer: Undecorated Before Space */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <SafeImage
              src={BUSINESS_CONFIG.beforeAfter.beforeImage}
              alt={
                lang === 'ur'
                  ? BUSINESS_CONFIG.beforeAfter.beforeAltUr
                  : BUSINESS_CONFIG.beforeAfter.beforeAltEn
              }
              className="w-full h-full object-cover"
            />
          </div>

          {/* Corner Labels */}
          <span className="absolute top-4 left-4 px-3 py-1 bg-[#0A0A0A]/75 text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em] pointer-events-none">
            {lang === 'ur' ? 'سجاوٹ سے پہلے' : 'Before'}
          </span>
          <span className="absolute top-4 right-4 px-3 py-1 bg-[#B8963E]/90 text-white text-[11px] uppercase tracking-[0.2em] pointer-events-none">
            {lang === 'ur' ? 'سجاوٹ کے بعد' : 'After'}
          </span>

          {/* Divider Line & Handle */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-[#FAF8F3] shadow-[0_0_12px_rgba(0,0,0,0.45)] pointer-events-none"
            style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border-2 border-[#B8963E] text-[#0A0A0A] shadow-lg flex items-center justify-center">
              <MoveHorizontal className="w-5 h-5 text-[#B8963E]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
