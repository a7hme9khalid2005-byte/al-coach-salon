import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { translations, type Lang } from '../data/translations';

interface HeroSectionProps {
  lang: Lang;
  onOpenBooking: (serviceId?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenBooking }) => {
  const t = translations[lang].hero;
  const isRtl = lang === 'ar';
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#060606] pt-24 pb-16"
    >
      {/* Parallax Studio Hero Image */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/images/hero-chair.jpg"
          alt="The Coach Luxury Barbershop Chair"
          className={`w-full h-full object-cover object-center transition-transform duration-700 ${
            isRtl ? 'scale-x-[-1]' : ''
          }`}
        />

        {/* Seamless Obsidian Directional Gradient Scrim */}
        <div
          className={`absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-[#060606] via-[#060606]/82 to-[#060606]/10'
              : 'bg-gradient-to-r from-[#060606] via-[#060606]/82 to-[#060606]/10'
          }`}
        />
        {/* Top & Bottom Obsidian Vignette for seamless transitions */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060606]/65 via-transparent to-[#060606]" />
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-xl lg:max-w-2xl">
          {/* Gold Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-[1px] w-8 bg-[#D4AF72]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#D4AF72] uppercase">
              {t.eyebrow}
            </span>
          </motion.div>

          {/* Commanding 3-Line Display Headline (Video Exact Structure) */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`font-display font-extrabold text-white uppercase ${
              isRtl
                ? 'text-5xl sm:text-6xl lg:text-7xl leading-[1.15]'
                : 'text-5xl sm:text-6xl lg:text-[74px] leading-[1.02] tracking-[-0.02em]'
            }`}
          >
            <span className="block">{t.line1}</span>
            <span className="block">{t.line2}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F4E1BC] to-[#D4AF72]">
              {t.line3}
            </span>
          </motion.h1>

          {/* Refined Subcopy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-sm sm:text-base text-white/70 max-w-md leading-relaxed"
          >
            {t.description}
          </motion.p>

          {/* Dual CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-gold px-7 py-3.5 rounded-md text-xs sm:text-sm font-semibold tracking-[0.04em] cursor-pointer"
            >
              {t.ctaPrimary}
            </button>

            <a
              href="#services"
              className="btn-outline-dark px-7 py-3.5 rounded-md text-xs sm:text-sm font-medium tracking-[0.04em]"
            >
              {t.ctaSecondary}
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Subtle Scroll Indicator (Bottom Start, matching Video Frame 00:00) */}
      <motion.a
        href="#experience"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.8 }}
        className="absolute bottom-8 inset-x-0 z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center gap-3 text-white/45 hover:text-[#D4AF72] transition-colors group"
      >
        <span className="w-5 h-8 rounded-full border border-white/25 group-hover:border-[#D4AF72]/70 flex items-start justify-center p-1.5 transition-colors">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 rounded-full bg-[#D4AF72]"
          />
        </span>
        <span className="text-[11px] tracking-[0.18em] uppercase">{t.scrollHint}</span>
      </motion.a>
    </section>
  );
};
