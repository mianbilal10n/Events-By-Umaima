import React, { useEffect, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { COPY, Language } from '../i18n/translations';
import { getImageById, SITE_CONFIG } from '../config/siteConfig';
import { MagneticAction } from './MotionPrimitives';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface HeroSectionProps {
  lang: Language;
  onPlanClick: () => void;
}

const HERO_SLIDES = ['barat-stage', 'mehndi-courtyard', 'walima-candlelight'];

const DUST_PARTICLES = Array.from({ length: 16 }, (_, idx) => ({
  id: idx,
  left: `${6 + ((idx * 17) % 88)}%`,
  top: `${12 + ((idx * 23) % 76)}%`,
  size: 2 + (idx % 3),
  duration: 7 + (idx % 5) * 1.5,
  delay: (idx % 4) * 0.9,
}));

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onPlanClick,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const t = COPY[lang];

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 110]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0.25]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const headlineWords = t.hero.headlineStart.split(' ');
  const whatsappUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${SITE_CONFIG.brandName}! I would love to discuss planning an upcoming celebration in ${SITE_CONFIG.city}.`
  );

  // Check optional stats — only show strip if owner filled in at least one
  const optionalStats = [
    SITE_CONFIG.stats.foundedYear
      ? { label: t.hero.statsFounded, value: SITE_CONFIG.stats.foundedYear }
      : null,
    SITE_CONFIG.stats.yearsOfExperience
      ? { label: t.hero.statsYears, value: SITE_CONFIG.stats.yearsOfExperience }
      : null,
    SITE_CONFIG.stats.eventsDelivered
      ? { label: t.hero.statsEvents, value: SITE_CONFIG.stats.eventsDelivered }
      : null,
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] lg:min-h-[95vh] pt-20 flex flex-col justify-between overflow-hidden bg-[#2A1620]"
    >
      {/* Layered Parallax 3-Image Crossfade Backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-12 -bottom-12 pointer-events-none"
      >
        {HERO_SLIDES.map((id, idx) => {
          const img = getImageById(id);
          const isActive = idx === slideIndex;
          return (
            <motion.div
              key={id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive && !prefersReducedMotion ? 1.04 : 1,
              }}
              transition={{
                opacity: { duration: 1.6, ease: 'easeInOut' },
                scale: { duration: 7.5, ease: 'easeOut' },
              }}
              className="absolute inset-0"
            >
              <img
                src={img.src}
                alt={lang === 'ur' ? img.altUr : img.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </motion.div>
          );
        })}

        {/* Measured Luxury Scrim & Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2A1620]/75 via-[#2A1620]/55 to-[#2A1620]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(42,22,32,0.68)_100%)]" />
      </motion.div>

      {/* Drifting Rose-Gold Dust Particles */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          {DUST_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [-16, 18, -16],
                x: [-8, 10, -8],
                opacity: [0.15, 0.55, 0.15],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#E6B8A2] blur-[0.5px]"
            />
          ))}
        </div>
      )}

      {/* Main Centered Editorial Composition */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col items-center justify-center px-5 sm:px-8 lg:px-12 py-16 text-center"
      >
        {/* Eyebrow with City */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#E8D5B5]"
        >
          {t.hero.eyebrow} · {SITE_CONFIG.city}, {SITE_CONFIG.country}
        </motion.p>

        {/* Split-text Word-by-Word Reveal Headline */}
        <h1
          className="max-w-4xl font-display font-normal text-[#FBF7F2] leading-[1.08] tracking-[-0.01em]"
          style={{
            fontSize: 'clamp(2.5rem, 5.4vw, 5.2rem)',
            textWrap: 'balance',
          }}
        >
          {headlineWords.map((word, idx) => (
            <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom me-[0.26em]">
              <motion.span
                initial={prefersReducedMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.65,
                  delay: prefersReducedMotion ? 0 : 0.12 + idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
          <span className="inline-block overflow-hidden align-bottom">
            <motion.em
              initial={prefersReducedMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.75,
                delay: prefersReducedMotion ? 0 : 0.12 + headlineWords.length * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block italic font-medium text-[#E6B8A2]"
            >
              {t.hero.headlineAccent}
            </motion.em>
          </span>
        </h1>

        {/* Urdu Calligraphic Accent */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          dir="rtl"
          className="mt-5 font-urdu text-lg sm:text-2xl text-[#E8D5B5]/95 leading-[2.1]"
        >
          {t.hero.urduLine}
        </motion.p>

        {/* Short Editorial Intro */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-4 max-w-2xl text-sm sm:text-base font-light text-[#FBF7F2]/85 leading-relaxed"
        >
          {t.hero.intro}
        </motion.p>

        {/* Two Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticAction
            variant="secondary"
            onClick={onPlanClick}
            className="!bg-[#FBF7F2] !text-[#2A1620]"
          >
            {t.hero.ctaPlan}
          </MagneticAction>

          <MagneticAction
            variant="ghost-light"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('hero_cta')}
          >
            <MessageCircle size={15} />
            <span>{t.hero.ctaChat}</span>
          </MagneticAction>
        </motion.div>

        {/* Optional Owner-Populated Stats (hidden completely if empty) */}
        {optionalStats.length > 0 && (
          <div className="mt-12 grid w-full max-w-2xl grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#E8D5B5]/20 pt-6">
            {optionalStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-2xl sm:text-3xl text-[#E8D5B5] tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#FBF7F2]/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Bottom Scroll Cue + Slide Indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] items-center justify-between px-6 lg:px-12 pb-6 text-[#E8D5B5]/80">
        <div className="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-[0.22em]">
          <span>0{slideIndex + 1}</span>
          <span className="w-8 h-px bg-[#E8D5B5]/40" />
          <span>0{HERO_SLIDES.length}</span>
        </div>

        <button
          type="button"
          onClick={onPlanClick}
          className="mx-auto sm:mx-0 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#E8D5B5]/85 hover:text-[#FBF7F2] transition-colors"
        >
          <span>{t.hero.scrollCue}</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={14} />
          </motion.span>
        </button>
      </div>
    </section>
  );
};
