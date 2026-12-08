import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  tone?: 'dark' | 'light';
}

/**
 * Isolated BrandLogo component for Events By Umaima.
 * Features a rose-gold gradient SVG monogram "U" with floral flourish,
 * Cormorant Garamond wordmark, and wide-spaced tagline.
 * Owners can swap this single component if replacing with a custom logo file.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'header',
  tone = 'dark',
}) => {
  const isLight = tone === 'light';

  return (
    <div className="relative inline-flex items-center gap-3 overflow-hidden group select-none">
      {/* Rose-gold SVG Monogram "U" with delicate floral flourish */}
      <svg
        width={variant === 'header' ? 38 : 46}
        height={variant === 'header' ? 38 : 46}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="ebuRoseGold" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6B8A2" />
            <stop offset="52%" stopColor="#B76E79" />
            <stop offset="100%" stopColor="#8F4B57" />
          </linearGradient>
        </defs>

        {/* Outer delicate arch ring */}
        <circle
          cx="32"
          cy="32"
          r="29"
          stroke="url(#ebuRoseGold)"
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />
        <circle
          cx="32"
          cy="32"
          r="25"
          stroke="url(#ebuRoseGold)"
          strokeWidth="0.6"
          strokeDasharray="2 3"
          strokeOpacity="0.55"
        />

        {/* Monogram U */}
        <path
          d="M22 19V34C22 40.6274 26.4772 45 32 45C37.5228 45 42 40.6274 42 34V19"
          stroke="url(#ebuRoseGold)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M19 19H25M39 19H45"
          stroke="url(#ebuRoseGold)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Floral flourish at crown & base */}
        <path
          d="M32 11C33.4 13.8 35.8 15 38 15C35.8 15.8 33.4 17.2 32 19.5C30.6 17.2 28.2 15.8 26 15C28.2 15 30.6 13.8 32 11Z"
          fill="url(#ebuRoseGold)"
          fillOpacity="0.9"
        />
        <path
          d="M26 48.5C28.5 50.5 30.5 51.5 32 53C33.5 51.5 35.5 50.5 38 48.5"
          stroke="url(#ebuRoseGold)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Wordmark + tiny wide-spaced tagline */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-medium tracking-[0.03em] whitespace-nowrap ${
            variant === 'header' ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
          } ${isLight ? 'text-[#FBF7F2]' : 'text-[#2A1620]'}`}
        >
          {SITE_CONFIG.brandName}
        </span>
        <span
          className={`mt-1 text-[9px] tracking-[0.28em] uppercase font-sans font-normal whitespace-nowrap ${
            isLight ? 'text-[#E8D5B5]/85' : 'text-[#B76E79]'
          }`}
        >
          {SITE_CONFIG.tagline}
        </span>
      </div>

      {/* Subtle soft sheen sweep across logo */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-logo-sheen"
      />
    </div>
  );
};
