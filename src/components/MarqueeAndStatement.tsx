import React, { useRef } from 'react';
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { COPY, Language } from '../i18n/translations';
import { getImageById } from '../config/siteConfig';
import { FloralDivider, LuxuryImage } from './MotionPrimitives';

interface MarqueeAndStatementProps {
  lang: Language;
}

const WordReveal: React.FC<{
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block me-[0.24em]">
      {word}
    </motion.span>
  );
};

export const MarqueeAndStatement: React.FC<MarqueeAndStatementProps> = ({
  lang,
}) => {
  const t = COPY[lang];
  const statementRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ['start 0.85', 'center 0.4'],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [28, -28]
  );

  const words = t.statement.text.split(' ');
  const archImage = getImageById('floral-arch');

  return (
    <>
      {/* 3. Infinite Outlined Italic Marquee Strip */}
      <section
        aria-label="Celebration categories"
        className="border-y border-[#E9DDD5] bg-[#FBF7F2] py-6 sm:py-8 overflow-hidden select-none"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {t.marquee.map((item, idx) => (
                <React.Fragment key={`${dup}-${idx}`}>
                  <span className="font-display italic font-normal text-3xl sm:text-5xl lg:text-[54px] tracking-wide text-outline-rose px-6 sm:px-10 whitespace-nowrap">
                    {item}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-rose-gold/60 text-xl select-none"
                  >
                    ✦
                  </span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 4. Editorial Brand Statement + Arch-Masked Image */}
      <section
        id="about"
        ref={statementRef}
        className="relative bg-[#FBF7F2] py-20 sm:py-28 lg:py-36"
      >
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16 px-5 sm:px-8 lg:px-12">
          {/* Left Editorial Paragraph with Progressive Scroll Word Highlight */}
          <div className="lg:col-span-7">
            <p className="mb-5 text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#B76E79]">
              {t.statement.kicker}
            </p>

            <p
              className={`font-display font-normal text-[#2A1620] leading-[1.34] ${
                lang === 'ur'
                  ? 'font-urdu text-2xl sm:text-3xl leading-[2.2]'
                  : 'text-2xl sm:text-4xl lg:text-[42px]'
              }`}
            >
              {prefersReducedMotion || lang === 'ur' ? (
                t.statement.text
              ) : (
                words.map((word, idx) => {
                  const start = idx / words.length;
                  const end = start + 1 / words.length;
                  return (
                    <WordReveal
                      key={`${word}-${idx}`}
                      word={word}
                      progress={scrollYProgress}
                      range={[start * 0.85, Math.min(1, end * 0.9 + 0.08)]}
                    />
                  );
                })
              )}
            </p>

            <FloralDivider className="mt-10 justify-start max-w-sm" />

            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[#6F6262]">
              {t.statement.caption}
            </p>
          </div>

          {/* Right Arch-Masked Parallax Portrait */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Soft Glow Behind Arch */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-[#B76E79]/10 blur-3xl pointer-events-none"
            />
            <motion.div
              style={{ y: imageY }}
              className="relative w-full max-w-[440px] p-3 border border-[#B76E79]/35 rounded-t-[999px] bg-[#FBF7F2]"
            >
              <LuxuryImage
                src={archImage.src}
                alt={lang === 'ur' ? archImage.altUr : archImage.alt}
                objectPosition={archImage.objectPosition}
                cursorLabel={t.portfolio.viewLabel}
                className="aspect-[3/4] w-full rounded-t-[999px]"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};
