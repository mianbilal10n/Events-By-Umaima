import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { COPY, Language } from '../i18n/translations';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

interface WhatsAppFloatingProps {
  lang: Language;
}

/**
 * Fixed bottom-right WhatsApp widget present on every screen:
 * - Official green circle (#25D366) with white WhatsApp SVG icon
 * - Red notification badge showing "1"
 * - Soft pulsing ring & gentle bounce every 6 seconds
 * - Dismissible greeting bubble appearing after 3 seconds
 */
export const WhatsAppFloating: React.FC<WhatsAppFloatingProps> = ({ lang }) => {
  const t = COPY[lang];
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowBubble(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const waHref = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${SITE_CONFIG.brandName}! I am planning an upcoming event in ${SITE_CONFIG.city} and would love to chat with your team.`
  );

  return (
    <div
      dir="ltr"
      style={{
        bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
        right: 'max(1.25rem, env(safe-area-inset-right))',
      }}
      className="fixed z-[70] flex items-end gap-3"
    >
      {/* Dismissible Greeting Bubble after 3s */}
      <AnimatePresence>
        {showBubble && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-[230px] sm:max-w-[270px] bg-[#FBF7F2] text-[#2A1620] border border-[#E9DDD5] shadow-[0_14px_34px_rgba(42,22,32,0.16)] px-4 py-3 pe-8 rounded-2xl rounded-br-sm"
          >
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label={t.whatsappWidget.ariaDismiss}
              className="absolute top-2 right-2 text-[#6F6262] hover:text-[#2A1620] p-1"
            >
              <X size={13} />
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_bubble')}
              dir={lang === 'ur' ? 'rtl' : 'ltr'}
              className="block text-xs sm:text-[13px] leading-snug text-[#2A1620] hover:text-[#B76E79] transition-colors"
            >
              {t.whatsappWidget.bubble}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Official Green Circular WhatsApp Button */}
      <div className="relative h-[60px] w-[60px] shrink-0">
        {/* Soft Pulsing Ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-wa-ring pointer-events-none"
        />

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.whatsappWidget.ariaOpen}
          onClick={() => trackWhatsAppClick('floating_button')}
          className="animate-wa-bounce relative flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] hover:scale-105 transition-transform"
        >
          {/* Official WhatsApp Glyph */}
          <svg
            width="30"
            height="30"
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.616 4.648 1.787 6.672L2.667 29.333l6.829-1.792a13.28 13.28 0 0 0 6.508 1.701h.005c7.36 0 13.324-5.972 13.324-13.333 0-3.562-1.387-6.912-3.904-9.43a13.255 13.255 0 0 0-9.425-3.812Zm7.768 18.96c-.325.917-1.915 1.755-2.64 1.861-.677.101-1.536.144-2.48-.155-.57-.181-1.307-.427-2.256-.837-3.968-1.712-6.56-5.712-6.757-5.974-.197-.261-1.616-2.149-1.616-4.096 0-1.947 1.019-2.907 1.381-3.301.363-.395.789-.496 1.051-.496.261 0 .528.005.757.016.245.011.571-.091.896.688.325.784 1.115 2.72 1.211 2.917.096.197.16.427.032.688-.128.261-.192.427-.389.656-.197.229-.411.512-.587.688-.197.197-.4.411-.171.805.229.395 1.019 1.68 2.187 2.72 1.504 1.339 2.773 1.755 3.168 1.952.395.197.624.165.853-.096.229-.261.987-1.152 1.248-1.547.261-.395.528-.325.885-.197.357.128 2.288 1.077 2.683 1.275.395.197.656.293.752.459.096.165.096.955-.229 1.872Z" />
          </svg>

          {/* Red Notification Badge Showing "1" */}
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#E53935] text-[11px] font-medium text-white ring-2 ring-[#FBF7F2]"
          >
            1
          </span>
        </a>
      </div>
    </div>
  );
};
