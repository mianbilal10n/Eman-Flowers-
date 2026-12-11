import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export const FAQSection: React.FC = () => {
  const { lang } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(
    BUSINESS_CONFIG.faqs[0]?.id ?? null
  );

  return (
    <section
      id="faq"
      className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-3">
            {lang === 'ur' ? 'عمومی سوالات' : 'Frequently Asked Questions'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.14] text-balance">
            {lang === 'ur' ? (
              <span className="urdu-text block leading-[1.75]">
                آپ کے{' '}
                <em className="italic text-[#B8963E] font-normal">
                  سوالات اور رہنمائی
                </em>
              </span>
            ) : (
              <>
                Answers to Common{' '}
                <em className="italic text-[#B8963E] font-normal">
                  Planning Questions
                </em>
              </>
            )}
          </h2>
        </div>

        <div className="border-t border-[#E5E2DA]">
          {BUSINESS_CONFIG.faqs.map((item) => {
            const isOpen = openId === item.id;
            const question = lang === 'ur' ? item.questionUr : item.questionEn;
            const answer = lang === 'ur' ? item.answerUr : item.answerEn;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div key={item.id} className="border-b border-[#E5E2DA]">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-6 flex items-center justify-between gap-4 text-start cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E]"
                  >
                    <span className="font-display text-xl sm:text-2xl text-[#0A0A0A] group-hover:text-[#B8963E] transition-colors">
                      {question}
                    </span>
                    <span className="w-8 h-8 border border-[#E5E2DA] group-hover:border-[#B8963E] flex items-center justify-center shrink-0 text-[#B8963E] transition-colors">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-sm sm:text-base text-[#6B6B6B] leading-relaxed max-w-3xl">
                        {answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
