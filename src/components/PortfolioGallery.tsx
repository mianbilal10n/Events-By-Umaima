import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { COPY, Language } from '../i18n/translations';
import { getImageById, SITE_CONFIG } from '../config/siteConfig';
import { LuxuryImage } from './MotionPrimitives';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface PortfolioGalleryProps {
  lang: Language;
}

const FILTER_KEYS = ['All', 'Mehndi', 'Barat', 'Walima', 'Birthdays', 'Corporate'] as const;

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({ lang }) => {
  const t = COPY[lang];
  const [activeFilterIndex, setActiveFilterIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeCategoryKey = FILTER_KEYS[activeFilterIndex];
  const filteredItems =
    activeCategoryKey === 'All'
      ? SITE_CONFIG.portfolioItems
      : SITE_CONFIG.portfolioItems.filter(
          (item) => item.category === activeCategoryKey
        );

  const pinSectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: pinSectionRef,
    offset: ['start start', 'end end'],
  });

  // Translate horizontal strip smoothly based on item count
  const maxShiftPct =
    filteredItems.length <= 2 ? 0 : Math.min(58, (filteredItems.length - 2) * 18);
  const xTransform = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion
      ? ['0%', '0%']
      : lang === 'ur'
        ? ['0%', `${maxShiftPct}%`]
        : ['0%', `-${maxShiftPct}%`]
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);
  const nextLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, prevLightbox, nextLightbox]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section id="gallery" className="bg-[#FBF7F2] border-b border-[#E9DDD5]">
      {/* Desktop Pinned Horizontal Strip */}
      <div
        ref={pinSectionRef}
        className={`hidden lg:block relative ${
          filteredItems.length > 2 ? 'h-[210vh]' : 'py-24'
        }`}
      >
        <div
          className={`${
            filteredItems.length > 2
              ? 'sticky top-0 h-screen flex flex-col justify-center overflow-hidden'
              : ''
          }`}
        >
          <div className="mx-auto w-full max-w-[1320px] px-12 mb-8">
            <div className="flex items-end justify-between gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-[#B76E79] mb-2">
                  {t.portfolio.kicker}
                </p>
                <h2
                  className="font-display font-normal text-[#2A1620] leading-[1.08]"
                  style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.4rem)' }}
                >
                  {t.portfolio.headingStart}{' '}
                  <em className="italic text-[#B76E79]">
                    {t.portfolio.headingAccent}
                  </em>
                </h2>
              </div>

              {/* Filter Bar */}
              <div
                role="tablist"
                aria-label="Portfolio categories"
                className="flex items-center gap-1.5 border border-[#E9DDD5] bg-[#F3E3DD]/50 p-1"
              >
                {t.portfolio.filters.map((label, idx) => {
                  const active = idx === activeFilterIndex;
                  return (
                    <button
                      key={FILTER_KEYS[idx]}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveFilterIndex(idx);
                        setLightboxIndex(null);
                      }}
                      className={`px-3.5 py-2 text-xs uppercase tracking-[0.12em] whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#2A1620] text-[#FBF7F2]'
                          : 'text-[#524545] hover:text-[#2A1620]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Horizontal Moving Gallery Track */}
          <div className="w-full overflow-hidden ps-12">
            <motion.div
              style={{ x: filteredItems.length > 2 ? xTransform : '0%' }}
              className="flex gap-7 pe-16"
            >
              {filteredItems.map((item, idx) => {
                const img = getImageById(item.imageId);
                return (
                  <article
                    key={item.id}
                    className="w-[420px] xl:w-[460px] shrink-0 group border border-[#E9DDD5] bg-[#F3E3DD]/30"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="w-full text-start focus-visible:outline-2 focus-visible:outline-[#B76E79]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <LuxuryImage
                          src={img.src}
                          alt={lang === 'ur' ? item.titleUr : item.title}
                          cursorLabel={t.portfolio.viewLabel}
                          className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#6F6262]">
                          <span className="text-[#B76E79]">
                            {lang === 'ur' ? item.categoryUr : item.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{lang === 'ur' ? item.styleUr : item.style}</span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl text-[#2A1620]">
                          {lang === 'ur' ? item.titleUr : item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#524545] line-clamp-2">
                          {lang === 'ur' ? item.captionUr : item.caption}
                        </p>
                      </div>
                    </button>
                  </article>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Masonry Grid */}
      <div className="lg:hidden py-16 sm:py-20 px-5 sm:px-8">
        <div className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#B76E79] mb-2">
            {t.portfolio.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-[#2A1620]">
            {t.portfolio.headingStart}{' '}
            <em className="italic text-[#B76E79]">{t.portfolio.headingAccent}</em>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {t.portfolio.filters.map((label, idx) => {
            const active = idx === activeFilterIndex;
            return (
              <button
                key={FILTER_KEYS[idx]}
                type="button"
                onClick={() => {
                  setActiveFilterIndex(idx);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs uppercase tracking-[0.12em] border transition-colors min-h-[40px] ${
                  active
                    ? 'bg-[#2A1620] text-[#FBF7F2] border-[#2A1620]'
                    : 'bg-[#F3E3DD]/40 text-[#524545] border-[#E9DDD5]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredItems.map((item, idx) => {
            const img = getImageById(item.imageId);
            return (
              <article
                key={item.id}
                className="border border-[#E9DDD5] bg-[#F3E3DD]/30"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="w-full text-start"
                >
                  <LuxuryImage
                    src={img.src}
                    alt={lang === 'ur' ? item.titleUr : item.title}
                    className={idx % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[4/5]'}
                  />
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#6F6262]">
                      <span className="text-[#B76E79]">
                        {lang === 'ur' ? item.categoryUr : item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{lang === 'ur' ? item.styleUr : item.style}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl text-[#2A1620]">
                      {lang === 'ur' ? item.titleUr : item.title}
                    </h3>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal with Keyboard Navigation */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#2A1620]/94 p-4 sm:p-8 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ur' ? activeItem.titleUr : activeItem.title}
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#FBF7F2] border border-[#E8D5B5]/40 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={t.portfolio.close}
                className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center bg-[#2A1620]/90 text-[#FBF7F2] hover:bg-[#B76E79] transition-colors"
              >
                <X size={18} />
              </button>

              <div className="lg:col-span-8 bg-[#2A1620]">
                <img
                  src={getImageById(activeItem.imageId).src}
                  alt={lang === 'ur' ? activeItem.titleUr : activeItem.title}
                  referrerPolicy="no-referrer"
                  className="h-full max-h-[65vh] lg:max-h-[78vh] w-full object-cover"
                />
              </div>

              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#6F6262]">
                    <span className="text-[#B76E79]">
                      {lang === 'ur' ? activeItem.categoryUr : activeItem.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{lang === 'ur' ? activeItem.styleUr : activeItem.style}</span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl text-[#2A1620]">
                    {lang === 'ur' ? activeItem.titleUr : activeItem.title}
                  </h3>
                  <p className="mt-4 text-sm text-[#524545] leading-relaxed">
                    {lang === 'ur' ? activeItem.captionUr : activeItem.caption}
                  </p>
                </div>

                <div className="mt-8 space-y-4">
                  <a
                    href={buildWhatsAppUrl(
                      `Assalam-o-Alaikum ${SITE_CONFIG.brandName}! I saw "${activeItem.title}" (${activeItem.category}) in your portfolio and would love to inquire about a similar design.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick('portfolio_lightbox', {
                        item: activeItem.title,
                        category: activeItem.category,
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-xs uppercase tracking-[0.14em] bg-rose-metallic text-[#FBF7F2] hover:opacity-95 transition-opacity"
                  >
                    <span>{t.portfolio.inquireItem}</span>
                    <ArrowUpRight size={15} />
                  </a>

                  <div className="flex items-center justify-between pt-3 border-t border-[#E9DDD5]">
                    <button
                      type="button"
                      onClick={prevLightbox}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#2A1620] hover:text-[#B76E79] py-2"
                    >
                      <ChevronLeft size={16} className="rtl:rotate-180" />
                      <span>{t.portfolio.prev}</span>
                    </button>
                    <span className="text-xs text-[#6F6262] tabular-nums">
                      {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
                    </span>
                    <button
                      type="button"
                      onClick={nextLightbox}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#2A1620] hover:text-[#B76E79] py-2"
                    >
                      <span>{t.portfolio.next}</span>
                      <ChevronRight size={16} className="rtl:rotate-180" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
