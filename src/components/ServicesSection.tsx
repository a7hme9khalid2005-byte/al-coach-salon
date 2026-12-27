import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Crown, Droplets, Scissors, Sparkles, Wind } from 'lucide-react';
import { salonConfig, type ServiceItem } from '../config/salonConfig';
import { translations, type Lang } from '../data/translations';

interface ServicesSectionProps {
  lang: Lang;
  onOpenBooking: (serviceId?: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  haircut: <Scissors className="w-5 h-5" />,
  'beard-sculpting': <Sparkles className="w-5 h-5" />,
  'premium-styling': <Wind className="w-5 h-5" />,
  'vip-package': <Crown className="w-5 h-5" />,
  'skin-care': <Droplets className="w-5 h-5" />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onOpenBooking,
}) => {
  const t = translations[lang].services;
  const isRtl = lang === 'ar';

  const coreServices = salonConfig.services.slice(0, 3);
  const specialtyServices = salonConfig.services.slice(3);

  const renderCard = (service: ServiceItem, index: number, large = false) => {
    const isVip = Boolean(service.featured);
    return (
      <motion.div
        key={service.id}
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.65,
          delay: index * 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`${
          isVip ? 'glass-card-vip' : 'glass-card'
        } relative rounded-xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden group`}
      >
        {/* Subtle Gold Top Highlight Line */}
        <div
          className={`absolute top-0 inset-x-0 h-[1.5px] ${
            isVip
              ? 'bg-gradient-to-r from-transparent via-[#E5C68E] to-transparent opacity-90'
              : 'bg-gradient-to-r from-transparent via-[#D4AF72]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500'
          }`}
        />

        <div>
          {/* Top Bar: Icon + Badge / Duration */}
          <div className="flex items-start justify-between gap-3 mb-5">
            <div
              className={`w-11 h-11 rounded-lg flex items-center justify-center border ${
                isVip
                  ? 'bg-[#D4AF72]/18 border-[#D4AF72]/50 text-[#F1D6A0]'
                  : 'bg-white/[0.04] border-white/10 text-[#D4AF72] group-hover:border-[#D4AF72]/40'
              } transition-colors`}
            >
              {iconMap[service.id] ?? <Scissors className="w-5 h-5" />}
            </div>

            <div className="flex flex-col items-end gap-1.5">
              {service.badge && (
                <span
                  className={`text-[10px] font-bold tracking-[0.16em] uppercase px-2.5 py-1 rounded-full ${
                    isVip
                      ? 'bg-[#D4AF72] text-[#090909]'
                      : 'bg-[#D4AF72]/15 text-[#E5C68E] border border-[#D4AF72]/30'
                  }`}
                >
                  {service.badge[lang]}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-[11px] text-white/50">
                <Clock className="w-3 h-3 text-[#D4AF72]/80" />
                {service.duration[lang]}
              </span>
            </div>
          </div>

          {/* Service Title & Subtitle */}
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF72]/85 mb-1.5">
            {service.subtitle[lang]}
          </p>
          <h3
            className={`font-display font-bold text-white uppercase tracking-[0.04em] ${
              large ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
            }`}
          >
            {service.title[lang]}
          </h3>

          {/* Description */}
          <p className="mt-3 text-xs sm:text-[13.5px] text-white/62 leading-relaxed">
            {service.description[lang]}
          </p>
        </div>

        {/* Bottom Price + Book Now Button */}
        <div className="mt-7 pt-5 border-t border-white/[0.08] flex items-center justify-between gap-4">
          <div>
            <span className="font-display font-bold text-lg sm:text-xl text-[#E5C68E]">
              {service.price[lang]}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking(service.id)}
            className={`px-5 py-2.5 rounded-md text-xs font-semibold tracking-[0.04em] transition-all cursor-pointer ${
              isVip
                ? 'btn-gold'
                : 'bg-white/[0.06] hover:bg-[#D4AF72] text-white hover:text-[#090909] border border-white/15 hover:border-[#D4AF72]'
            }`}
          >
            {t.bookNow}
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="services"
      className="relative w-full py-24 sm:py-32 overflow-hidden bg-[#060606]"
    >
      {/* Dedicated Luxury Grooming Ritual Background (Unique to Services Section) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-45">
        <img
          src="/images/services-bg.jpg"
          alt="Luxury Hot Towels, Straight Razor & Grooming Oils"
          className={`w-full h-full object-cover object-center ${
            isRtl ? 'scale-x-[-1]' : ''
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060606] via-[#060606]/70 to-[#060606]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Services Header (Matching Video Frame 00:03) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-16"
        >
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#D4AF72] uppercase">
            {t.eyebrow}
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl text-white uppercase tracking-[0.08em]">
            {t.title}
          </h2>
          <div className="mt-4 mx-auto w-14 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF72] to-transparent" />
          <p className="mt-4 text-sm sm:text-base text-white/60 leading-relaxed">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Row 1: The 3 Core Signature Services (Haircut, Beard Sculpting, Premium Styling) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {coreServices.map((service, idx) => renderCard(service, idx))}
        </div>

        {/* Row 2: Featured Additions (VIP Package + Skin Care & Facial) */}
        <div className="mt-5 sm:mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-5xl mx-auto">
          {specialtyServices.map((service, idx) => renderCard(service, idx + 3, true))}
        </div>
      </div>
    </section>
  );
};
