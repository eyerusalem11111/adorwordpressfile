import React from 'react';

interface AdorLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'mark' | 'horizontal' | 'badge';
  className?: string;
  textColor?: string;
  whiteBackground?: boolean;
}

export const AdorLogo: React.FC<AdorLogoProps> = ({
  size = 'md',
  variant = 'horizontal',
  className = '',
  textColor = 'text-[#004AAD]',
  whiteBackground = false,
}) => {
  // Pure Blue & White Badge in Light Mode; Translucent White Tint & White Outline with White Typography in Dark Mode
  if (variant === 'badge') {
    const isSm = size === 'sm';
    return (
      <div
        className={`ador-logo-pill inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 w-auto min-w-fit max-w-max bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white rounded-xl shadow-xs border-2 border-[#004AAD] dark:border-white select-none shrink-0 relative z-10 ${className}`}
      >
        <span className="ador-logo-icon-wrap w-5 h-5 sm:w-8 sm:h-8 rounded-lg bg-white p-0.5 flex items-center justify-center shrink-0 text-[#004AAD]">
          <img
            src="/ador-logo-mark.png"
            alt="Ador Logo Emblem"
            width={isSm ? 20 : 28}
            height={isSm ? 20 : 28}
            className="w-full h-full object-contain block"
            loading="eager"
            decoding="async"
            onError={(e) => {
              e.currentTarget.src = '/ador-logo.png';
            }}
          />
        </span>
        <span
          className="ador-logo-wordmark flex flex-col items-center justify-center text-center font-extrabold text-[10px] min-[380px]:text-[11px] sm:text-xs md:text-sm tracking-tight leading-[1.05] text-[#004AAD] dark:text-white whitespace-nowrap shrink-0"
          aria-label="Ador Tutorial Center"
        >
          <span className="block text-center">Ador Tutorial</span>
          <span className="block text-center">Center</span>
        </span>
      </div>
    );
  }

  const markSizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-7 h-7 sm:w-8 sm:h-8',
    lg: 'w-10 h-10',
    xl: 'w-14 h-14 sm:w-16 sm:h-16',
  }[size];

  const fullSizeClasses = {
    sm: 'w-28 max-h-12',
    md: 'w-40 max-h-16',
    lg: 'w-52 max-h-24',
    xl: 'w-64 max-h-32',
  }[size];

  const markPixelSize = size === 'sm' ? 28 : size === 'md' ? 32 : size === 'lg' ? 40 : 64;

  // 1. Pure Emblem Mark
  if (variant === 'mark') {
    return (
      <div
        className={`inline-flex items-center justify-center overflow-hidden ${
          whiteBackground ? 'bg-white dark:bg-[#004AAD] p-1.5 rounded-xl border border-[#004AAD] dark:border-white shadow-xs text-[#004AAD] dark:text-white' : ''
        } ${className}`}
      >
        <img
          src="/ador-logo-mark.png"
          alt="Ador Logo Emblem"
          width={markPixelSize}
          height={markPixelSize}
          className={`${markSizeClasses} object-contain shrink-0 block`}
          loading="eager"
          decoding="async"
          onError={(e) => {
            e.currentTarget.src = '/ador-logo.png';
          }}
        />
      </div>
    );
  }

  // 2. Horizontal lockup: Emblem + Centered Two-Tier Stacked Wordmark ("Ador Tutorial" on line 1, "Center" centered directly underneath on line 2)
  if (variant === 'horizontal') {
    return (
      <div
        className={`ador-logo-pill flex items-center gap-1.5 sm:gap-2 px-1.5 sm:px-2.5 py-1 sm:py-1.5 w-auto min-w-fit max-w-max rounded-xl bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white border-2 border-[#004AAD] dark:border-white shadow-2xs select-none shrink-0 relative z-10 ${className}`}
      >
        <span className="ador-logo-icon-wrap w-5 h-5 sm:w-7 sm:h-7 rounded-lg bg-white p-0.5 flex items-center justify-center shrink-0 text-[#004AAD]">
          <img
            src="/ador-logo-mark.png"
            alt="Ador Logo Emblem"
            width={22}
            height={22}
            className="w-full h-full object-contain block"
            loading="eager"
            decoding="async"
            onError={(e) => {
              e.currentTarget.src = '/ador-logo.png';
            }}
          />
        </span>
        <span
          aria-label="Ador Tutorial Center"
          className={`ador-logo-wordmark flex flex-col items-center justify-center text-center font-extrabold text-[10px] min-[380px]:text-[11px] sm:text-xs md:text-sm tracking-tight leading-[1.05] whitespace-nowrap shrink-0 text-[#004AAD] dark:text-white ${
            textColor || ''
          }`}
        >
          <span className="block text-center">Ador Tutorial</span>
          <span className="block text-center">Center</span>
        </span>
      </div>
    );
  }

  // 3. Full Stacked Variant
  return (
    <div
      className={`inline-flex flex-col items-center justify-center text-center overflow-hidden select-none ${
        whiteBackground ? 'bg-white p-4 rounded-2xl shadow-md border border-[#004AAD] text-[#004AAD]' : ''
      } ${className}`}
    >
      <img
        src="/ador-logo.png"
        alt="Ador Tutorial Center Official Brand Identity"
        width={size === 'sm' ? 112 : size === 'md' ? 160 : size === 'lg' ? 208 : 256}
        height={size === 'sm' ? 64 : size === 'md' ? 96 : size === 'lg' ? 128 : 160}
        className={`${fullSizeClasses} h-auto object-contain block`}
        loading="eager"
        decoding="async"
        onError={(e) => {
          e.currentTarget.src = '/ador-logo.svg';
        }}
      />
    </div>
  );
};
