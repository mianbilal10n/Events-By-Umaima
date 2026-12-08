import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { COPY, Language } from '../i18n/translations';
import { getImageById, SITE_CONFIG } from '../config/siteConfig';
import { FloralDivider } from './MotionPrimitives';

interface BeforeAfterAndTrustProps {
  lang: Language;
}

export const BeforeAfterAndTrust: React.FC<BeforeAfterAndTrustProps> = ({
  lang,
}) => {
  const t = COPY[lang];
  const [sliderPos, setSliderPos] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const beforeImg = getImageById('venue-before');
  const afterImg = getImageById('venue-after');

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, pct)));
  };

  return (
    <>
      {/* 9. Before/After Transformation Drag Slider */}
      <section className="bg-[#F3E3DD] py-20 sm:py-28 lg:py-32 border-b border-[#E9DDD5]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#B76E79] mb-3">
              {t.beforeAfter.kicker}
            </p>
            <h2
              className="font-display font-normal text-[#2A1620] leading-[1.1]"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)',
                textWrap: 'balance',
              }}
            >
              {t.beforeAfter.headingStart}{' '}
              <em className="italic text-[#B76E79]">
                {t.beforeAfter.headingAccent}
              </em>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#524545]">
              {t.beforeAfter.subtitle}
            </p>
          </div>

          <div
            ref={containerRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (draggingRef.current) updateFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden border border-[#B76E79]/40 select-none touch-pan-y cursor-ew-resize"
          >
            {/* Bottom Layer: After (Styled Stage) */}
            <img
              src={afterImg.src}
              alt={lang === 'ur' ? afterImg.altUr : afterImg.alt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover pointer-events-none"
            />

            {/* Top Clipped Layer: Before (Empty Venue) */}
            <div
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              className="absolute inset-0 pointer-events-none"
            >
              <img
                src={beforeImg.src}
                alt={lang === 'ur' ? beforeImg.altUr : beforeImg.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Measured Corner Labels */}
            <div className="pointer-events-none absolute top-4 left-4 bg-[#2A1620]/82 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#FBF7F2]">
              {t.beforeAfter.before}
            </div>
            <div className="pointer-events-none absolute top-4 right-4 bg-[#2A1620]/82 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#E8D5B5]">
              {t.beforeAfter.after}
            </div>

            {/* Vertical Hairline & Drag Handle */}
            <div
              style={{ left: `${sliderPos}%` }}
              className="pointer-events-none absolute inset-y-0 -translate-x-1/2 flex items-center justify-center"
            >
              <div className="h-full w-[1.5px] bg-[#E8D5B5]" />
              <div className="absolute flex h-11 w-11 items-center justify-center rounded-full border border-[#E8D5B5] bg-[#2A1620] text-[#E8D5B5] shadow-lg">
                <MoveHorizontal size={18} />
              </div>
            </div>

            {/* Keyboard Accessibility Range Input */}
            <input
              type="range"
              min={4}
              max={96}
              value={Math.round(sliderPos)}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Compare empty venue and decorated stage"
              className="sr-only"
            />
          </div>
        </div>
      </section>

      {/* 10. Why Choose Us Trust Grid (Deep Espresso Plum) */}
      <section className="bg-[#2A1620] text-[#FBF7F2] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#E6B8A2] mb-3">
                {t.whyUs.kicker}
              </p>
              <h2
                className="font-display font-normal text-[#FBF7F2] leading-[1.12]"
                style={{
                  fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)',
                  textWrap: 'balance',
                }}
              >
                {t.whyUs.headingStart}{' '}
                <em className="italic text-[#E6B8A2]">
                  {t.whyUs.headingAccent}
                </em>
              </h2>
            </div>
            <FloralDivider tone="champagne" className="lg:w-64" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E8D5B5]/20">
            {SITE_CONFIG.trustPillars.map((pillar) => (
              <div
                key={pillar.num}
                className="p-7 sm:p-8 border-r border-b border-[#E8D5B5]/20 flex flex-col justify-between bg-[#2A1620] hover:bg-[#351C29] transition-colors"
              >
                <div>
                  <span className="font-display text-3xl text-[#E6B8A2] tabular-nums">
                    {pillar.num}
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-[#FBF7F2]">
                    {lang === 'ur' ? pillar.titleUr : pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#E8D5B5]/80 leading-relaxed font-light">
                    {lang === 'ur' ? pillar.descriptionUr : pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
