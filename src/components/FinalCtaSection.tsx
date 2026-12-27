import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { translations, type Lang } from '../data/translations';

interface FinalCtaSectionProps {
  lang: Lang;
  onOpenBooking: (serviceId?: string) => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({
  lang,
  onOpenBooking,
}) => {
  const t = translations[lang].finalCta;
  const isRtl = lang === 'ar';
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 0.6, 1], [1.08, 1.0, 1.04]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[85vh] w-full flex items-center overflow-hidden bg-[#060606] py-24 sm:py-32"
    >
      {/* Iconic Circular Halo Mirror & Barber Chair Visual (Video Frames 00:07–00:08) */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/images/cta-halo-chair.jpg"
          alt="Luxury Barber Chair Under Golden Halo Mirror"
          className={`w-full h-full object-cover object-center ${
            isRtl ? 'scale-x-[-1]' : ''
          }`}
        />
        <div
          className={`absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-[#060606] via-[#060606]/78 to-transparent'
              : 'bg-gradient-to-r from-[#060606] via-[#060606]/78 to-transparent'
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
          <span className="inline-block text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#D4AF72] uppercase mb-4">
            {t.eyebrow}
          </span>

          <h2
            className={`font-display font-extrabold text-white uppercase ${
              isRtl
                ? 'text-4xl sm:text-5xl lg:text-6xl leading-[1.2]'
                : 'text-4xl sm:text-5xl lg:text-[62px] leading-[1.03] tracking-[-0.02em]'
            }`}
          >
            <span className="block">{t.titleLine1}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F4E1BC] to-[#D4AF72]">
              {t.titleLine2}
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-white/68 leading-relaxed max-w-md">
            {t.description}
          </p>

          <div className="mt-9">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-gold inline-flex items-center gap-2.5 px-8 py-4 rounded-md text-xs sm:text-sm font-semibold tracking-[0.04em] cursor-pointer group"
            >
              <span>{t.ctaPrimary}</span>
              {isRtl ? (
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              ) : (
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
