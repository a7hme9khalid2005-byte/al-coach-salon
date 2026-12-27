import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { translations, type Lang } from '../data/translations';

interface AtmosphereSectionProps {
  lang: Lang;
  onOpenBooking: (serviceId?: string) => void;
}

export const AtmosphereSection: React.FC<AtmosphereSectionProps> = ({
  lang,
  onOpenBooking,
}) => {
  const t = translations[lang].atmosphere;
  const isRtl = lang === 'ar';
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '8%']);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.0, 1.06]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[88vh] w-full flex items-center overflow-hidden bg-[#060606] py-24 sm:py-32"
    >
      {/* Luxury Grooming Lounge Chair & Marble Station Visual (Video Frames 00:05–00:06) */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/images/experience-chair.jpg"
          alt="Premium Grooming Experience Lounge"
          className={`w-full h-full object-cover object-center ${
            isRtl ? 'scale-x-[-1]' : ''
          }`}
        />
        <div
          className={`absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-[#060606] via-[#060606]/82 to-[#060606]/15'
              : 'bg-gradient-to-r from-[#060606] via-[#060606]/82 to-[#060606]/15'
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
          className="max-w-xl"
        >
          <span className="inline-block text-[11px] sm:text-xs font-semibold tracking-[0.24em] text-[#D4AF72] uppercase mb-4">
            {t.eyebrow}
          </span>

          <h2
            className={`font-display font-extrabold text-white uppercase ${
              isRtl
                ? 'text-4xl sm:text-5xl lg:text-6xl leading-[1.2]'
                : 'text-4xl sm:text-5xl lg:text-[56px] leading-[1.05] tracking-[-0.015em]'
            }`}
          >
            <span className="block">{t.titleLine1}</span>
            <span className="block">{t.titleLine2}</span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-white/68 leading-relaxed max-w-md">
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
