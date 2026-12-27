import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { translations, type Lang } from '../data/translations';

interface CraftSectionProps {
  lang: Lang;
  onOpenBooking: (serviceId?: string) => void;
}

export const CraftSection: React.FC<CraftSectionProps> = ({ lang, onOpenBooking }) => {
  const t = translations[lang].craft;
  const isRtl = lang === 'ar';
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Dramatic scroll-driven metallic shears glide & subtle rotation (Video Frame 00:04)
  const shearsRotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const shearsY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const shearsScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.05, 0.98]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-[88vh] w-full flex items-center overflow-hidden bg-[#060606] py-24 sm:py-32"
    >
      {/* Dramatic Macro Barber Shears on Pitch-Black Void */}
      <motion.div
        style={{ rotate: shearsRotate, y: shearsY, scale: shearsScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/images/craft-shears.jpg"
          alt="Precision Forged Barber Shears"
          className={`w-full h-full object-cover object-center ${
            isRtl ? 'scale-x-[-1]' : ''
          }`}
        />
        <div
          className={`absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-[#060606] via-[#060606]/72 to-transparent'
              : 'bg-gradient-to-r from-[#060606] via-[#060606]/72 to-transparent'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060606] via-transparent to-[#060606]" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg"
        >
          <span className="inline-block text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#D4AF72] uppercase mb-4">
            {t.eyebrow}
          </span>

          <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white uppercase leading-[1.06]">
            {t.title}
          </h2>

          <p className="mt-5 text-sm sm:text-base text-white/65 leading-relaxed">
            {t.description}
          </p>

          {/* Luxury Craft Micro-Metrics */}
          <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/10 py-5">
            {t.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display font-bold text-xl sm:text-2xl text-[#E5C68E]">
                  {stat.value}
                </div>
                <div className="text-[11px] text-white/55 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-gold px-7 py-3.5 rounded-md text-xs sm:text-sm font-semibold cursor-pointer"
            >
              {t.ctaPrimary}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
