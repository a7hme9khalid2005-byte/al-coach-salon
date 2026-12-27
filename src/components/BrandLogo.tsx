import React from 'react';
import { salonConfig } from '../config/salonConfig';
import type { Lang } from '../data/translations';

interface BrandLogoProps {
  lang: Lang;
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ lang, size = 'md' }) => {
  const iconSize = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';

  return (
    <div className="flex items-center gap-3 select-none group">
      {/* Ornate Luxury Monogram Crest inspired by the video */}
      <div
        className={`${iconSize} relative flex items-center justify-center rounded-full border border-[#D4AF72]/45 bg-[#0D0B08] shadow-[0_0_20px_rgba(212,175,114,0.12)] transition-all duration-300 group-hover:border-[#E5C68E] group-hover:shadow-[0_0_26px_rgba(212,175,114,0.28)]`}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7"
        >
          {/* Outer subtle ring */}
          <circle
            cx="24"
            cy="24"
            r="20.5"
            stroke="url(#goldGrad)"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          {/* Crossed minimalist shears emblem */}
          <path
            d="M16 15L32 31M32 15L16 31"
            stroke="url(#goldGrad)"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="15.5" cy="33.5" r="2.7" stroke="url(#goldGrad)" strokeWidth="1.5" />
          <circle cx="32.5" cy="33.5" r="2.7" stroke="url(#goldGrad)" strokeWidth="1.5" />
          {/* Crown accent at top */}
          <path
            d="M19.5 12.5L21.5 9.5L24 11.5L26.5 9.5L28.5 12.5H19.5Z"
            fill="url(#goldGrad)"
          />
          <defs>
            <linearGradient id="goldGrad" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F1D6A0" />
              <stop offset="0.5" stopColor="#D4AF72" />
              <stop offset="1" stopColor="#9E773C" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col leading-none">
        <span className="font-display font-bold tracking-[0.14em] text-sm sm:text-[15px] text-white uppercase">
          {lang === 'ar' ? salonConfig.brand.nameAr : salonConfig.brand.nameEn}
        </span>
        <span className="text-[9px] sm:text-[10px] tracking-[0.22em] text-[#D4AF72]/90 uppercase mt-1">
          {lang === 'ar' ? salonConfig.brand.subNameAr : salonConfig.brand.subNameEn}
        </span>
      </div>
    </div>
  );
};
