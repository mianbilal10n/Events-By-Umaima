/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { useLanguage, COPY } from './i18n/translations';
import { CustomCursor } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeAndStatement } from './components/MarqueeAndStatement';
import { ServicesAndStyles } from './components/ServicesAndStyles';
import { EventPlanner } from './components/EventPlanner';
import { PortfolioGallery } from './components/PortfolioGallery';
import { BeforeAfterAndTrust } from './components/BeforeAfterAndTrust';
import { PackagesAndProcess } from './components/PackagesAndProcess';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { SocialContactFooter } from './components/SocialContactFooter';
import { WhatsAppFloating } from './components/WhatsAppFloating';

export default function App() {
  const { lang, toggleLang } = useLanguage();
  const lenisRef = useRef<Lenis | null>(null);
  const t = COPY[lang];

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -70 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FBF7F2] text-[#2A1620]">
        {/* Very subtle global film-grain overlay */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[85]"
        />

        {/* Desktop-only custom soft cursor */}
        <CustomCursor viewText={t.portfolio.viewLabel} />

        {/* 1. Sticky Navbar + Scroll Progress */}
        <Navbar
          lang={lang}
          onToggleLang={toggleLang}
          onNavigate={scrollToSection}
        />

        <main>
          {/* 2. Cinematic Hero */}
          <HeroSection
            lang={lang}
            onPlanClick={() => scrollToSection('planner')}
          />

          {/* 3. Event Types Marquee + 4. Brand Statement */}
          <MarqueeAndStatement lang={lang} />

          {/* 5. Services Bento Grid + 6. Signature Styles */}
          <ServicesAndStyles lang={lang} />

          {/* 7. Interactive 5-Step Event Planner */}
          <EventPlanner lang={lang} />

          {/* 8. Pinned Horizontal Portfolio & Lightbox */}
          <PortfolioGallery lang={lang} />

          {/* 9. Before/After Transformation Slider + 10. Why Choose Us */}
          <BeforeAfterAndTrust lang={lang} />

          {/* 11. 3-Tier Packages + 12. How It Works Timeline */}
          <PackagesAndProcess lang={lang} />

          {/* 13. Testimonials Carousel + 14. FAQ Accordion */}
          <TestimonialsAndFaq lang={lang} />

          {/* 15. Social Proof Strip + 16. Contact + 17. Footer */}
          <SocialContactFooter
            lang={lang}
            onToggleLang={toggleLang}
            onNavigate={scrollToSection}
          />
        </main>

        {/* Always-present Floating WhatsApp Button + Greeting Bubble */}
        <WhatsAppFloating lang={lang} />
      </div>
    </MotionConfig>
  );
}
