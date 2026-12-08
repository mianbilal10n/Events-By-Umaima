import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { COPY, Language } from '../i18n/translations';
import { SITE_CONFIG } from '../config/siteConfig';
import { FloralDivider } from './MotionPrimitives';

interface TestimonialsAndFaqProps {
  lang: Language;
}

export const TestimonialsAndFaq: React.FC<TestimonialsAndFaqProps> = ({
  lang,
}) => {
  const t = COPY[lang];
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const reviews = SITE_CONFIG.testimonials;
  const activeQuote = reviews[quoteIdx] ?? reviews[0];

  return (
    <>
      {/* 13. Testimonials: Large-Quote Carousel (Editable Placeholders) */}
      <section
        id="reviews"
        className="bg-[#FBF7F2] py-20 sm:py-28 lg:py-32 border-b border-[#E9DDD5]"
      >
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12 text-center">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#B76E79] mb-3">
            {t.testimonials.kicker}
          </p>
          <h2
            className="font-display font-normal text-[#2A1620] leading-[1.1] mb-10"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)' }}
          >
            {t.testimonials.headingStart}{' '}
            <em className="italic text-[#B76E79]">
              {t.testimonials.headingAccent}
            </em>
          </h2>

          <FloralDivider className="mb-10" />

          <div className="min-h-[190px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeQuote.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-display italic text-2xl sm:text-4xl text-[#2A1620] leading-[1.38]">
                  “{lang === 'ur' ? activeQuote.quoteUr : activeQuote.quote}”
                </p>
                <footer className="mt-6 text-xs uppercase tracking-[0.22em] text-[#6F6262]">
                  {lang === 'ur'
                    ? activeQuote.clientLabelUr
                    : activeQuote.clientLabel}
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() =>
                setQuoteIdx((i) => (i - 1 + reviews.length) % reviews.length)
              }
              aria-label="Previous review"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#E9DDD5] text-[#2A1620] hover:border-[#B76E79] hover:text-[#B76E79] transition-colors"
            >
              <ChevronLeft size={18} className="rtl:rotate-180" />
            </button>

            <div className="flex items-center gap-2">
              {reviews.map((rev, idx) => (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setQuoteIdx(idx)}
                  aria-label={`View review ${idx + 1}`}
                  className={`h-2 transition-all ${
                    idx === quoteIdx
                      ? 'w-7 bg-[#B76E79]'
                      : 'w-2 bg-[#E9DDD5] hover:bg-[#B76E79]/50'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setQuoteIdx((i) => (i + 1) % reviews.length)}
              aria-label="Next review"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#E9DDD5] text-[#2A1620] hover:border-[#B76E79] hover:text-[#B76E79] transition-colors"
            >
              <ChevronRight size={18} className="rtl:rotate-180" />
            </button>
          </div>
        </div>
      </section>

      {/* 14. FAQ Accordion */}
      <section className="bg-[#F3E3DD]/55 py-20 sm:py-28 lg:py-32 border-b border-[#E9DDD5]">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#B76E79] mb-3">
              {t.faq.kicker}
            </p>
            <h2
              className="font-display font-normal text-[#2A1620] leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)' }}
            >
              {t.faq.headingStart}{' '}
              <em className="italic text-[#B76E79]">{t.faq.headingAccent}</em>
            </h2>
          </div>

          <div className="border-t border-[#E9DDD5]">
            {SITE_CONFIG.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-[#E9DDD5]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-start"
                  >
                    <span className="font-display text-xl sm:text-2xl text-[#2A1620]">
                      {lang === 'ur' ? item.qUr : item.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#B76E79] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-sm sm:text-base text-[#524545] leading-relaxed">
                          {lang === 'ur' ? item.aUr : item.a}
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
    </>
  );
};
