import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  priority?: boolean;
  cursorLabel?: string;
}

/**
 * Lazy-loaded image with blur-to-sharp reveal and graceful styled fallback
 * ensuring zero broken image frames.
 */
export const LuxuryImage: React.FC<LuxuryImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  priority = false,
  cursorLabel,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`relative overflow-hidden bg-[#EFE3DB] ${className}`}
      data-cursor={cursorLabel}
    >
      {!errored ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          style={{ objectPosition }}
          className={`h-full w-full object-cover transition-all duration-700 ease-out ${
            loaded || prefersReducedMotion
              ? 'opacity-100 blur-0 scale-100'
              : 'opacity-0 blur-md scale-[1.03]'
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F3E3DD] via-[#FBF7F2] to-[#E8D5B5]/45 p-6 text-center">
          <svg
            width="36"
            height="36"
            viewBox="0 0 48 48"
            fill="none"
            className="mb-3 text-[#B76E79]"
            aria-hidden="true"
          >
            <path
              d="M24 8C26 14 30 18 36 20C30 22 26 26 24 32C22 26 18 22 12 20C18 18 22 14 24 8Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="24" cy="24" r="20" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          </svg>
          <p className="font-display text-lg text-[#2A1620]">{alt}</p>
        </div>
      )}
    </div>
  );
};

/**
 * Delicate floral line-art SVG divider that draws itself smoothly on scroll.
 */
export const FloralDivider: React.FC<{
  className?: string;
  tone?: 'rose' | 'champagne';
}> = ({ className = '', tone = 'rose' }) => {
  const strokeColor = tone === 'champagne' ? '#E8D5B5' : '#B76E79';
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div
        className="h-px flex-1 max-w-[160px]"
        style={{
          background: `linear-gradient(to right, transparent, ${strokeColor}55)`,
        }}
      />
      <svg width="72" height="24" viewBox="0 0 72 24" fill="none">
        <motion.path
          d="M4 12C14 12 20 6 28 12C20 18 14 12 4 12Z"
          stroke={strokeColor}
          strokeWidth="1"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 0.9 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
        <motion.path
          d="M68 12C58 12 52 6 44 12C52 18 58 12 68 12Z"
          stroke={strokeColor}
          strokeWidth="1"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 0.9 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
        <motion.path
          d="M36 3C37.6 7.5 39.5 10.4 43 12C39.5 13.6 37.6 16.5 36 21C34.4 16.5 32.5 13.6 29 12C32.5 10.4 34.4 7.5 36 3Z"
          stroke={strokeColor}
          strokeWidth="1.1"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0.5 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.15 }}
        />
      </svg>
      <div
        className="h-px flex-1 max-w-[160px]"
        style={{
          background: `linear-gradient(to left, transparent, ${strokeColor}55)`,
        }}
      />
    </div>
  );
};

interface MagneticActionProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
  variant?: 'primary' | 'secondary' | 'ghost-light' | 'outline-rose';
}

/**
 * Magnetic hover + subtle rose-gold fill wipe button/anchor.
 * Settles within 200ms using compositor-only transforms.
 */
export const MagneticAction: React.FC<MagneticActionProps> = ({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ariaLabel,
  variant = 'primary',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24 });
  const springY = useSpring(y, { stiffness: 320, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    if (window.matchMedia('(hover: none)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden px-6 py-3 text-xs sm:text-sm font-normal tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#B76E79]';

  const variantStyles: Record<NonNullable<MagneticActionProps['variant']>, string> = {
    primary:
      'bg-[#2A1620] text-[#FBF7F2] border border-[#2A1620] hover:text-[#FBF7F2]',
    secondary:
      'bg-[#FBF7F2] text-[#2A1620] border border-[#B76E79]/50 hover:border-[#B76E79] hover:text-[#FBF7F2]',
    'ghost-light':
      'bg-transparent text-[#FBF7F2] border border-[#E8D5B5]/55 hover:border-[#E8D5B5] hover:text-[#2A1620]',
    'outline-rose':
      'bg-transparent text-[#2A1620] border border-[#B76E79]/55 hover:text-[#FBF7F2]',
  };

  const fillWipeColor =
    variant === 'ghost-light' ? 'bg-[#E8D5B5]' : 'bg-rose-metallic';

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out ${fillWipeColor}`}
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
      data-cursor-magnetic="true"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
};

/**
 * Subtle 3D tilt card for desktop editorial cards.
 */
export const TiltCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    if (window.matchMedia('(hover: none)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  const reset = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={className}
    >
      {children}
    </div>
  );
};

/**
 * Desktop-only soft circular cursor that grows into a "View" label over images
 * and softens near interactive buttons. Disabled automatically on touch devices.
 */
export const CustomCursor: React.FC<{ viewText?: string }> = ({ viewText = 'View' }) => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isButtonHover, setIsButtonHover] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 450, damping: 32 });
  const smoothY = useSpring(cursorY, { stiffness: 450, damping: 32 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorNode = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorNode) {
        setLabel(cursorNode.dataset.cursor || viewText);
        setIsButtonHover(false);
        return;
      }

      const btnNode = target.closest('a, button, [data-cursor-magnetic]');
      if (btnNode) {
        setLabel(null);
        setIsButtonHover(true);
        return;
      }

      setLabel(null);
      setIsButtonHover(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
    };
  }, [cursorX, cursorY, prefersReducedMotion, viewText]);

  if (!enabled) return null;

  const size = label ? 76 : isButtonHover ? 42 : 18;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        backgroundColor: label
          ? 'rgba(42, 22, 32, 0.88)'
          : isButtonHover
            ? 'rgba(183, 110, 121, 0.18)'
            : 'rgba(183, 110, 121, 0.25)',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="pointer-events-none fixed top-0 left-0 z-[90] flex items-center justify-center rounded-full border border-[#B76E79]/60 backdrop-blur-[2px]"
    >
      {label && (
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#FBF7F2] font-normal">
          {label}
        </span>
      )}
    </motion.div>
  );
};
