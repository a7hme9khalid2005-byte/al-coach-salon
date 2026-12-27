import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { translations, type Lang } from '../data/translations';

interface SignatureExperienceSectionProps {
  lang: Lang;
  onOpenBooking: (serviceId?: string) => void;
}

export const SignatureExperienceSection: React.FC<SignatureExperienceSectionProps> = ({
  lang,
  onOpenBooking,
}) => {
  const t = translations[lang].signature;
  const isRtl = lang === 'ar';
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Floating tools parallax glide & subtle rotation on scroll
  const toolsY = useTransform(scrollYProgress, [0, 1], ['8%', '-10%']);
  const toolsRotate = useTransform(scrollYProgress, [0, 1], [-2.5, 2.5]);
  const toolsScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.03, 0.98]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative min-h-[88vh] w-full flex items-center overflow-hidden bg-[#060606] py-24 sm:py-32"
    >
      {/* Floating Luxury Grooming Tools Studio Visual */}
      <motion.div
        style={{ y: toolsY, rotate: toolsRotate, scale: toolsScale }}
        className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center"
      >
        <div className="w-full h-full animate-slow-float">
          <img
            src="/images/tools-floating.jpg"
            alt="Floating Luxury Barber Tools"
            className={`w-full h-full object-cover object-center ${
              isRtl ? 'scale-x-[-1]' : ''
            }`}
          />
        </div>
        {/* Edge Feathering into Pure Obsidian */}
        <div
          className={`absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-[#060606] via-[#060606]/70 to-transparent'
              : 'bg-gradient-to-r from-[#060606] via-[#060606]/70 to-transparent'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060606] via-transparent to-[#060606]" />
      </motion.div>

      {/* Ambient Warm Gold Glow Accent */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[#D4AF72]/[0.05] blur-[120px] ${
          isRtl ? 'left-12' : 'right-12'
        }`}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg"
        >
          <span className="inline-block text-[11px] sm:text-xs font-semibold tracking-[0.24em] text-[#D4AF72] uppercase mb-4">
            {t.eyebrow}
          </span>

          <h2
            className={`font-display font-extrabold text-white uppercase ${
              isRtl
                ? 'text-4xl sm:text-5xl lg:text-6xl leading-[1.2]'
                : 'text-4xl sm:text-5xl lg:text-[58px] leading-[1.04] tracking-[-0.015em]'
            }`}
          >
            <span className="block">{t.titleLine1}</span>
            <span className="block">{t.titleLine2}</span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-white/65 leading-relaxed max-w-md">
            {t.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-gold px-6 py-3 rounded-md text-xs sm:text-sm font-semibold cursor-pointer"
            >
              {t.ctaPrimary}
            </button>
            <a
              href="#services"
              className="btn-outline-dark px-6 py-3 rounded-md text-xs sm:text-sm font-medium"
            >
              {t.ctaSecondary}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
