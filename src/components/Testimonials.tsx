import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export const Testimonials: React.FC = () => {
  const { lang } = useLanguage();
  const items = BUSINESS_CONFIG.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);

  // Strictly hide section until genuine testimonials are provided by the owner
  if (!items || items.length === 0) {
    return null;
  }

  const current = items[activeIndex];

  return (
    <section className="bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-3">
          {lang === 'ur' ? 'معزز صارفین کے تاثرات' : 'Client Reflections'}
        </p>

        <div className="bg-white border border-[#E5E2DA] p-8 sm:p-12">
          <div
            className="flex items-center justify-center gap-1 text-[#B8963E] mb-6"
            aria-label={`${current.rating} out of 5 stars`}
          >
            {Array.from({ length: Math.min(5, Math.max(1, current.rating)) }).map(
              (_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#B8963E]" />
              )
            )}
          </div>

          <blockquote className="font-display text-2xl sm:text-3xl text-[#0A0A0A] leading-relaxed italic">
            “{current.review}”
          </blockquote>

          <div className="mt-6 text-xs uppercase tracking-[0.2em] text-[#6B6B6B]">
            <span className="text-[#0A0A0A] font-medium">
              {current.customerName}
            </span>
            <span className="mx-2 text-[#B8963E]" aria-hidden="true">
              ·
            </span>
            <span>{current.eventType}</span>
          </div>

          {items.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
                }
                aria-label="Previous testimonial"
                className="w-10 h-10 border border-[#E5E2DA] flex items-center justify-center hover:border-[#B8963E] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % items.length)
                }
                aria-label="Next testimonial"
                className="w-10 h-10 border border-[#E5E2DA] flex items-center justify-center hover:border-[#B8963E] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
