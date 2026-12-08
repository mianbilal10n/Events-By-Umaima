import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { COPY, Language } from '../i18n/translations';
import { getImageById, SITE_CONFIG } from '../config/siteConfig';
import {
  FloralDivider,
  LuxuryImage,
  MagneticAction,
  TiltCard,
} from './MotionPrimitives';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface ServicesAndStylesProps {
  lang: Language;
}

export const ServicesAndStyles: React.FC<ServicesAndStylesProps> = ({ lang }) => {
  const t = COPY[lang];
  const [activeStyleId, setActiveStyleId] = useState(
    SITE_CONFIG.signatureStyles[0].id
  );
  const [mobileOpenStyle, setMobileOpenStyle] = useState<string>(
    SITE_CONFIG.signatureStyles[0].id
  );

  const activeStyle =
    SITE_CONFIG.signatureStyles.find((s) => s.id === activeStyleId) ??
    SITE_CONFIG.signatureStyles[0];
  const activeStyleImg = getImageById(activeStyle.imageId);

  return (
    <>
      {/* 5. Services: Asymmetrical Bento Grid on Blush */}
      <section
        id="services"
        className="bg-[#F3E3DD] py-20 sm:py-28 lg:py-32 border-y border-[#E9DDD5]"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#B76E79] mb-3">
                {t.services.kicker}
              </p>
              <h2
                className="font-display font-normal text-[#2A1620] leading-[1.12]"
                style={{
                  fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)',
                  textWrap: 'balance',
                }}
              >
                {t.services.headingStart}{' '}
                <em className="italic text-[#B76E79]">
                  {t.services.headingAccent}
                </em>
              </h2>
            </div>
            <FloralDivider className="lg:w-64" />
          </div>

          {/* Asymmetrical 12-Col Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
            {SITE_CONFIG.services.map((service) => {
              const img = getImageById(service.imageId);
              const serviceName =
                lang === 'ur' ? service.titleUr : service.title;
              const waUrl = buildWhatsAppUrl(
                `Assalam-o-Alaikum ${SITE_CONFIG.brandName}! I would like to inquire about "${service.title}" for an upcoming celebration in ${SITE_CONFIG.city}.`
              );

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.55 }}
                  className={service.span}
                >
                  <TiltCard className="h-full bg-[#FBF7F2] border border-[#E9DDD5] flex flex-col justify-between overflow-hidden group">
                    <div>
                      <div className={`w-full ${service.aspect} overflow-hidden`}>
                        <LuxuryImage
                          src={img.src}
                          alt={lang === 'ur' ? img.altUr : img.alt}
                          objectPosition={img.objectPosition}
                          cursorLabel={t.portfolio.viewLabel}
                          className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="p-6 sm:p-7">
                        <div className="flex items-center gap-2 text-xs text-[#6F6262] tracking-[0.16em] uppercase mb-2">
                          <span className="text-[#B76E79] font-medium tabular-nums">
                            {service.num}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {lang === 'ur'
                              ? service.subtitleUr
                              : service.subtitle}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-[28px] font-medium text-[#2A1620] leading-snug">
                          {serviceName}
                        </h3>

                        <p className="mt-3 text-sm text-[#524545] leading-relaxed">
                          {lang === 'ur'
                            ? service.descriptionUr
                            : service.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 pb-6 pt-2 border-t border-[#E9DDD5]/70 flex items-center justify-between">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackWhatsAppClick('service_card', {
                            service: service.title,
                          })
                        }
                        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#2A1620] hover:text-[#B76E79] transition-colors py-1.5"
                      >
                        <span>{t.services.inquire}</span>
                        <ArrowUpRight size={15} className="text-[#B76E79]" />
                      </a>
                    </div>
                  </TiltCard>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Signature Styles: Desktop Tabbed Gallery, Stacked on Mobile */}
      <section className="bg-[#FBF7F2] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#B76E79] mb-3">
              {t.styles.kicker}
            </p>
            <h2
              className="font-display font-normal text-[#2A1620] leading-[1.12]"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)',
                textWrap: 'balance',
              }}
            >
              {t.styles.headingStart}{' '}
              <em className="italic text-[#B76E79]">{t.styles.headingAccent}</em>
            </h2>
          </div>

          {/* Desktop Tabbed Layout */}
          <div className="hidden lg:grid grid-cols-12 gap-10 items-stretch">
            <div className="col-span-5 flex flex-col justify-between border-t border-[#E9DDD5]">
              {SITE_CONFIG.signatureStyles.map((style, idx) => {
                const active = style.id === activeStyleId;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setActiveStyleId(style.id)}
                    className={`w-full text-start py-6 px-5 border-b border-[#E9DDD5] transition-colors flex items-center justify-between gap-4 ${
                      active
                        ? 'bg-[#F3E3DD]/75 text-[#2A1620]'
                        : 'hover:bg-[#F3E3DD]/35 text-[#524545]'
                    }`}
                  >
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-[#B76E79] mb-1">
                        0{idx + 1} · {lang === 'ur' ? style.kickerUr : style.kicker}
                      </div>
                      <div className="font-display text-3xl font-normal">
                        {lang === 'ur' ? style.nameUr : style.name}
                      </div>
                    </div>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-transform ${
                        active ? 'bg-[#B76E79] scale-110' : 'bg-[#E9DDD5]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="col-span-7 bg-[#F3E3DD]/45 border border-[#E9DDD5] p-8 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStyle.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col h-full justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden mb-6">
                      <LuxuryImage
                        src={activeStyleImg.src}
                        alt={lang === 'ur' ? activeStyleImg.altUr : activeStyleImg.alt}
                        objectPosition={activeStyleImg.objectPosition}
                        cursorLabel={t.portfolio.viewLabel}
                        className="h-full w-full"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <h3 className="font-display text-3xl text-[#2A1620]">
                        {lang === 'ur' ? activeStyle.nameUr : activeStyle.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] uppercase tracking-[0.16em] text-[#6F6262] me-1">
                          {t.styles.paletteLabel}:
                        </span>
                        {activeStyle.palette.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            style={{ backgroundColor: hex }}
                            className="h-5 w-5 rounded-full border border-[#2A1620]/15"
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-[#524545] leading-relaxed">
                      {lang === 'ur'
                        ? activeStyle.descriptionUr
                        : activeStyle.description}
                    </p>
                  </div>

                  <div className="mt-7">
                    <MagneticAction
                      variant="primary"
                      href={buildWhatsAppUrl(
                        `Assalam-o-Alaikum ${SITE_CONFIG.brandName}! We love the "${activeStyle.name}" signature aesthetic. Could we discuss this style for our event?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick('signature_style', {
                          style: activeStyle.name,
                        })
                      }
                    >
                      {t.styles.cta}
                    </MagneticAction>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Stacked List */}
          <div className="lg:hidden space-y-4">
            {SITE_CONFIG.signatureStyles.map((style, idx) => {
              const isOpen = mobileOpenStyle === style.id;
              const styleImg = getImageById(style.imageId);
              return (
                <div
                  key={style.id}
                  className="border border-[#E9DDD5] bg-[#F3E3DD]/35"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileOpenStyle(isOpen ? '' : style.id)
                    }
                    className="w-full px-5 py-4 flex items-center justify-between text-start"
                  >
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#B76E79] block">
                        0{idx + 1} · {lang === 'ur' ? style.kickerUr : style.kicker}
                      </span>
                      <span className="font-display text-2xl text-[#2A1620]">
                        {lang === 'ur' ? style.nameUr : style.name}
                      </span>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`text-[#B76E79] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 space-y-4">
                      <LuxuryImage
                        src={styleImg.src}
                        alt={lang === 'ur' ? styleImg.altUr : styleImg.alt}
                        className="aspect-[16/10] w-full"
                      />
                      <p className="text-sm text-[#524545] leading-relaxed">
                        {lang === 'ur' ? style.descriptionUr : style.description}
                      </p>
                      <a
                        href={buildWhatsAppUrl(
                          `Assalam-o-Alaikum ${SITE_CONFIG.brandName}! We love the "${style.name}" signature aesthetic.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackWhatsAppClick('signature_style_mobile', {
                            style: style.name,
                          })
                        }
                        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#2A1620] underline decoration-[#B76E79] underline-offset-4"
                      >
                        {t.styles.cta}
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
