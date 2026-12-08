import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, MessageCircle } from 'lucide-react';
import { COPY, Language } from '../i18n/translations';
import { SITE_CONFIG } from '../config/siteConfig';
import { MagneticAction } from './MotionPrimitives';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface PackagesAndProcessProps {
  lang: Language;
}

export const PackagesAndProcess: React.FC<PackagesAndProcessProps> = ({
  lang,
}) => {
  const t = COPY[lang];
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* 11. Packages: 3 Tiers (No Prices, Middle Highlighted) */}
      <section className="bg-[#FBF7F2] py-20 sm:py-28 lg:py-32 border-b border-[#E9DDD5]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#B76E79] mb-3">
              {t.packages.kicker}
            </p>
            <h2
              className="font-display font-normal text-[#2A1620] leading-[1.1]"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)',
                textWrap: 'balance',
              }}
            >
              {t.packages.headingStart}{' '}
              <em className="italic text-[#B76E79]">
                {t.packages.headingAccent}
              </em>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#524545]">
              {t.packages.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {SITE_CONFIG.packages.map((pkg) => {
              const isHighlighted = pkg.highlighted;
              const features = lang === 'ur' ? pkg.featuresUr : pkg.features;
              const waUrl = buildWhatsAppUrl(
                `Assalam-o-Alaikum ${SITE_CONFIG.brandName}! Please share a custom quote and availability for the "${pkg.name}" collection in ${SITE_CONFIG.city}.`
              );

              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between p-8 sm:p-10 border transition-transform duration-300 ${
                    isHighlighted
                      ? 'bg-[#2A1620] text-[#FBF7F2] border-[#B76E79] lg:-my-3 shadow-[0_24px_60px_rgba(42,22,32,0.12)]'
                      : 'bg-[#F3E3DD]/35 text-[#2A1620] border-[#E9DDD5]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span
                        className={`text-[11px] uppercase tracking-[0.22em] ${
                          isHighlighted ? 'text-[#E6B8A2]' : 'text-[#B76E79]'
                        }`}
                      >
                        {lang === 'ur' ? pkg.taglineUr : pkg.tagline}
                      </span>
                      {isHighlighted && (
                        <span className="text-[11px] uppercase tracking-[0.16em] text-[#E8D5B5]">
                          ✦ {t.packages.recommended}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-normal">
                      {lang === 'ur' ? pkg.nameUr : pkg.name}
                    </h3>

                    <div
                      className={`my-6 h-px ${
                        isHighlighted ? 'bg-[#E8D5B5]/20' : 'bg-[#E9DDD5]'
                      }`}
                    />

                    <ul className="space-y-3.5 text-sm leading-relaxed">
                      {features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <Check
                            size={16}
                            className={`mt-0.5 shrink-0 ${
                              isHighlighted ? 'text-[#E6B8A2]' : 'text-[#B76E79]'
                            }`}
                          />
                          <span
                            className={
                              isHighlighted ? 'text-[#FBF7F2]/90' : 'text-[#524545]'
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9">
                    <MagneticAction
                      variant={isHighlighted ? 'secondary' : 'primary'}
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick('package_quote', { package: pkg.name })
                      }
                      className={`w-full ${
                        isHighlighted ? '!bg-[#FBF7F2] !text-[#2A1620]' : ''
                      }`}
                    >
                      <MessageCircle size={15} />
                      <span>{t.packages.cta}</span>
                    </MagneticAction>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. How It Works: 4 Animated Steps Connected by Scroll-Drawn Rose-Gold Line */}
      <section className="bg-[#F3E3DD] py-20 sm:py-28 lg:py-32 border-b border-[#E9DDD5]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#B76E79] mb-3">
              {t.process.kicker}
            </p>
            <h2
              className="font-display font-normal text-[#2A1620] leading-[1.1]"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)',
                textWrap: 'balance',
              }}
            >
              {t.process.headingStart}{' '}
              <em className="italic text-[#B76E79]">{t.process.headingAccent}</em>
            </h2>
          </div>

          <div className="relative">
            {/* Desktop Scroll-Drawn Connecting Line */}
            <svg
              aria-hidden="true"
              className="hidden lg:block absolute top-8 left-0 w-full h-6 pointer-events-none"
              viewBox="0 0 1200 24"
              preserveAspectRatio="none"
            >
              <motion.line
                x1="60"
                y1="12"
                x2="1140"
                y2="12"
                stroke="#B76E79"
                strokeWidth="1.2"
                strokeOpacity="0.65"
                initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {SITE_CONFIG.processSteps.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-[#FBF7F2] lg:bg-transparent p-6 lg:p-0 border lg:border-0 border-[#E9DDD5]"
                >
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#B76E79] bg-[#FBF7F2] font-display text-2xl text-[#B76E79] tabular-nums mb-6">
                    {step.num}
                  </div>
                  <h3 className="font-display text-2xl sm:text-[26px] text-[#2A1620]">
                    {lang === 'ur' ? step.titleUr : step.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#524545] leading-relaxed">
                    {lang === 'ur' ? step.descriptionUr : step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
