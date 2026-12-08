import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Check,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  ArrowUpRight,
} from 'lucide-react';
import { COPY, Language } from '../i18n/translations';
import { getImageById, SITE_CONFIG } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';
import { LuxuryImage, MagneticAction } from './MotionPrimitives';
import {
  buildCallUrl,
  buildWhatsAppUrl,
  trackWhatsAppClick,
} from '../utils/whatsapp';

interface SocialContactFooterProps {
  lang: Language;
  onToggleLang: () => void;
  onNavigate: (id: string) => void;
}

export const SocialContactFooter: React.FC<SocialContactFooterProps> = ({
  lang,
  onToggleLang,
  onNavigate,
}) => {
  const t = COPY[lang];
  const [copied, setCopied] = useState(false);

  const hasInstagram = Boolean(
    SITE_CONFIG.instagramHandle && SITE_CONFIG.instagramHandle.trim()
  );
  const instagramClean = SITE_CONFIG.instagramHandle.replace(/^@/, '');
  const hasAddress = Boolean(SITE_CONFIG.address && SITE_CONFIG.address.trim());

  const mainWhatsAppUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${SITE_CONFIG.brandName}! I would like to inquire about planning an event in ${SITE_CONFIG.city}.`
  );

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.displayPhone);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2800);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2800);
    }
  };

  const mapQuery = encodeURIComponent(
    `${SITE_CONFIG.address}, ${SITE_CONFIG.city}, ${SITE_CONFIG.country}`
  );
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <>
      {/* 15. Social Proof Strip */}
      <section className="bg-[#FBF7F2] py-20 sm:py-24 border-b border-[#E9DDD5]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#B76E79] mb-2">
                {t.social.kicker}
              </p>
              <h2
                className="font-display font-normal text-[#2A1620] leading-[1.1]"
                style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)' }}
              >
                {t.social.headingStart}{' '}
                <em className="italic text-[#B76E79]">
                  {t.social.headingAccent}
                </em>
              </h2>
            </div>

            {hasInstagram ? (
              <a
                href={`https://instagram.com/${instagramClean}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#2A1620] hover:text-[#B76E79] transition-colors"
              >
                <Instagram size={16} className="text-[#B76E79]" />
                <span>
                  {t.social.followLabel} ({SITE_CONFIG.instagramHandle})
                </span>
                <ArrowUpRight size={14} />
              </a>
            ) : (
              <a
                href={mainWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('social_lookbook')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#2A1620] hover:text-[#B76E79] transition-colors"
              >
                <span>{t.social.requestLookbook}</span>
                <ArrowUpRight size={14} className="text-[#B76E79]" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {SITE_CONFIG.socialTiles.map((tile) => {
              const img = getImageById(tile.imageId);
              return (
                <a
                  key={tile.id}
                  href={
                    hasInstagram
                      ? `https://instagram.com/${instagramClean}`
                      : buildWhatsAppUrl(
                          `Assalam-o-Alaikum ${SITE_CONFIG.brandName}! Could you share more photos of your "${tile.label}" setups?`
                        )
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    !hasInstagram &&
                    trackWhatsAppClick('social_tile', { tile: tile.label })
                  }
                  className="group relative aspect-square overflow-hidden border border-[#E9DDD5]"
                >
                  <LuxuryImage
                    src={img.src}
                    alt={lang === 'ur' ? tile.labelUr : tile.label}
                    cursorLabel={t.portfolio.viewLabel}
                    className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A1620]/85 via-[#2A1620]/20 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <span className="font-display text-lg text-[#FBF7F2]">
                      {lang === 'ur' ? tile.labelUr : tile.label}
                    </span>
                    <span className="text-[11px] text-[#E8D5B5]">
                      {lang === 'ur' ? tile.captionUr : tile.caption}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 16. Contact Section (Copy Number + Call + QR Code + Optional Address) */}
      <section
        id="contact"
        className="bg-[#F3E3DD] py-20 sm:py-28 lg:py-32 border-b border-[#E9DDD5]"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info & Actions */}
            <div className="lg:col-span-7">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#B76E79] mb-3">
                {t.contact.kicker}
              </p>
              <h2
                className="font-display font-normal text-[#2A1620] leading-[1.1]"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}
              >
                {t.contact.headingStart}{' '}
                <em className="italic text-[#B76E79]">
                  {t.contact.headingAccent}
                </em>
              </h2>
              <p className="mt-4 max-w-xl text-sm sm:text-base text-[#524545] leading-relaxed">
                {t.contact.subtitle}
              </p>

              {/* Direct Number + Copy Toast + Call */}
              <div className="mt-9 p-6 sm:p-8 bg-[#FBF7F2] border border-[#E9DDD5]">
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#6F6262] mb-2">
                  {t.contact.phoneLabel}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span
                    dir="ltr"
                    className="font-display text-3xl sm:text-4xl text-[#2A1620] tabular-nums tracking-wide"
                  >
                    {SITE_CONFIG.displayPhone}
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyNumber}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.14em] border border-[#E9DDD5] text-[#2A1620] hover:border-[#B76E79] transition-colors min-h-[42px]"
                    >
                      {copied ? (
                        <>
                          <Check size={15} className="text-[#B76E79]" />
                          <span>{t.contact.copiedToast}</span>
                        </>
                      ) : (
                        <>
                          <Copy size={15} className="text-[#B76E79]" />
                          <span>{t.contact.copyBtn}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={buildCallUrl()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.14em] border border-[#2A1620] text-[#2A1620] hover:bg-[#2A1620] hover:text-[#FBF7F2] transition-colors min-h-[42px]"
                    >
                      <Phone size={15} />
                      <span>{t.contact.callBtn}</span>
                    </a>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-[#E9DDD5] flex flex-wrap items-center gap-4">
                  <MagneticAction
                    variant="primary"
                    href={mainWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('contact_section_cta')}
                  >
                    <MessageCircle size={16} />
                    <span>{t.contact.chatBtn}</span>
                  </MagneticAction>

                  {hasAddress && (
                    <MagneticAction
                      variant="outline-rose"
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MapPin size={16} />
                      <span>{t.contact.directionsBtn}</span>
                    </MagneticAction>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Desktop-Only QR Code + Optional Address Block */}
            <div className="lg:col-span-5 space-y-6">
              {/* QR Code Card (Hidden on mobile as requested) */}
              <div className="hidden md:flex items-center gap-6 p-7 bg-[#FBF7F2] border border-[#E9DDD5]">
                <div className="p-3 bg-white border border-[#E9DDD5] shrink-0">
                  <QRCodeSVG
                    value={mainWhatsAppUrl}
                    size={124}
                    fgColor="#2A1620"
                    bgColor="#FFFFFF"
                    level="M"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-[#2A1620]">
                    {t.contact.qrTitle}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#524545] leading-relaxed">
                    {t.contact.qrHint}
                  </p>
                </div>
              </div>

              {/* Optional Address & Map Preview — Completely hidden if empty */}
              {hasAddress && (
                <div className="p-7 bg-[#FBF7F2] border border-[#E9DDD5]">
                  <div className="flex items-start gap-3 mb-4">
                    <MapPin size={18} className="text-[#B76E79] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-[#6F6262]">
                        {t.contact.addressLabel}
                      </div>
                      <p className="mt-1 font-display text-xl text-[#2A1620]">
                        {SITE_CONFIG.address}, {SITE_CONFIG.city},{' '}
                        {SITE_CONFIG.country}
                      </p>
                    </div>
                  </div>

                  {/* Lightweight Embedded Map Frame */}
                  <div className="aspect-[16/9] w-full overflow-hidden border border-[#E9DDD5] bg-[#EFE3DB]">
                    <iframe
                      title={`${SITE_CONFIG.brandName} Location`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                      className="h-full w-full border-0 grayscale-[25%] contrast-[95%]"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 17. Footer: Deep Espresso Plum + Giant Outlined Wordmark + Urdu Blessing */}
      <footer className="bg-[#2A1620] text-[#FBF7F2] pt-20 pb-10 overflow-hidden">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#E8D5B5]/15">
            <div className="md:col-span-5">
              <BrandLogo variant="footer" tone="light" />
              <p
                dir="rtl"
                className="mt-6 font-urdu text-lg sm:text-xl text-[#E8D5B5] leading-[2.2]"
              >
                {t.footer.blessing}
              </p>
            </div>

            <div className="md:col-span-3">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#E6B8A2] mb-4">
                {t.footer.quickLinks}
              </div>
              <ul className="space-y-2.5 text-sm text-[#E8D5B5]/80">
                {[
                  ['about', t.nav.about],
                  ['services', t.nav.services],
                  ['planner', t.nav.planner],
                  ['gallery', t.nav.gallery],
                  ['reviews', t.nav.reviews],
                  ['contact', t.nav.contact],
                ].map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(id);
                      }}
                      className="hover:text-[#FBF7F2] transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#E6B8A2] mb-4">
                {t.footer.directLine}
              </div>
              <p dir="ltr" className="font-display text-2xl text-[#FBF7F2] tabular-nums">
                {SITE_CONFIG.displayPhone}
              </p>
              <p className="text-sm text-[#E8D5B5]/80">
                {hasAddress ? `${SITE_CONFIG.address}, ` : ''}
                {SITE_CONFIG.city}, {SITE_CONFIG.country}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={mainWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('footer_chat')}
                  className="text-xs uppercase tracking-[0.16em] text-[#E6B8A2] underline underline-offset-4 hover:text-[#FBF7F2]"
                >
                  {t.contact.chatBtn}
                </a>
                <span aria-hidden="true" className="text-[#E8D5B5]/30">
                  ·
                </span>
                <button
                  type="button"
                  onClick={onToggleLang}
                  className="text-xs uppercase tracking-[0.16em] text-[#E8D5B5]/80 hover:text-[#FBF7F2]"
                >
                  {lang === 'en' ? 'اردو ورژن' : 'English'}
                </button>
              </div>
            </div>
          </div>

          {/* Giant Architectural Outlined Wordmark */}
          <div className="py-10 sm:py-14 text-center select-none overflow-hidden">
            <div
              className="font-display italic font-normal uppercase tracking-[0.06em] text-outline-champagne leading-none whitespace-nowrap"
              style={{ fontSize: 'clamp(2.4rem, 7.2vw, 6.8rem)' }}
            >
              {SITE_CONFIG.brandName}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#E8D5B5]/10 text-xs text-[#E8D5B5]/60">
            <span>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName}. {t.footer.rights}
            </span>
            <span>
              {SITE_CONFIG.city}, {SITE_CONFIG.country}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
