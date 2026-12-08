import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COPY, Language } from '../i18n/translations';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = COPY[lang];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'planner', label: t.nav.planner },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'reviews', label: t.nav.reviews },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  const whatsappBookingHref = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${SITE_CONFIG.brandName}! I would like to inquire about booking an event in ${SITE_CONFIG.city}.`
  );

  return (
    <>
      {/* Thin scroll-progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-rose-metallic pointer-events-none"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FBF7F2]/88 backdrop-blur-md border-b border-[#E9DDD5] shadow-[0_8px_30px_rgba(42,22,32,0.04)]'
            : 'bg-[#FBF7F2]/95 border-b border-[#E9DDD5]/70'
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-[74px] max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          {/* Zone 1: Isolated BrandLogo */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            aria-label={SITE_CONFIG.brandName}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-[#B76E79]"
          >
            <BrandLogo variant="header" tone="dark" />
          </a>

          {/* Zone 2: Horizontal Desktop Nav */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-[13px] font-normal tracking-[0.12em] uppercase text-[#524545]"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#2A1620] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#B76E79] after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switch + Rose Gold CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch to Urdu' : 'Switch to English'}
              className="px-3 py-2 text-xs font-normal tracking-[0.08em] text-[#2A1620] border border-[#E9DDD5] hover:border-[#B76E79] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              {lang === 'en' ? 'EN / اردو' : 'اردو / EN'}
            </button>

            <a
              href={whatsappBookingHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('navbar_book')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-normal tracking-[0.12em] uppercase text-[#FBF7F2] bg-rose-metallic hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 min-h-[40px]"
            >
              {t.nav.bookCta}
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#2A1620] border border-[#E9DDD5]"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t border-[#E9DDD5] bg-[#FBF7F2] px-6 py-6 shadow-lg"
            >
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="py-2 text-sm tracking-[0.14em] uppercase text-[#2A1620] border-b border-[#E9DDD5]/60"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={whatsappBookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackWhatsAppClick('mobile_drawer_book');
                    setMobileOpen(false);
                  }}
                  className="mt-2 inline-flex items-center justify-center py-3.5 px-6 text-xs tracking-[0.14em] uppercase text-[#FBF7F2] bg-rose-metallic"
                >
                  {t.nav.bookCta}
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
