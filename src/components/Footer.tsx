import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { salonConfig } from '../config/salonConfig';
import { translations, type Lang } from '../data/translations';

interface FooterProps {
  lang: Lang;
  onOpenBooking: (serviceId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenBooking }) => {
  const t = translations[lang].footer;
  const nav = translations[lang].nav;
  const isRtl = lang === 'ar';
  const { contact, brand } = salonConfig;

  return (
    <footer className="relative bg-[#070707] border-t border-white/[0.08] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* 4-Column Luxury Footer Matching Video Frame 00:09 (Social & Map instead of App Badges) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-14 border-b border-white/[0.07]">
          {/* Column 1: Brand + Social Icons + Map Pill */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <BrandLogo lang={lang} size="sm" />
              <p className="mt-4 text-xs sm:text-[13px] text-white/55 leading-relaxed max-w-xs">
                {t.tagline}
              </p>
            </div>

            <div className="space-y-3">
              {/* Social Media Links */}
              <div className="flex items-center gap-2.5">
                <a
                  href={contact.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-md border border-white/12 bg-white/[0.03] hover:border-[#D4AF72]/60 hover:bg-[#D4AF72]/10 flex items-center justify-center text-white/75 hover:text-[#E5C68E] transition-all"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={`https://wa.me/${contact.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-md border border-white/12 bg-white/[0.03] hover:border-[#D4AF72]/60 hover:bg-[#D4AF72]/10 flex items-center justify-center text-white/75 hover:text-[#E5C68E] transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={contact.socials.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  className="w-9 h-9 rounded-md border border-white/12 bg-white/[0.03] hover:border-[#D4AF72]/60 hover:bg-[#D4AF72]/10 flex items-center justify-center text-white/75 hover:text-[#E5C68E] transition-all text-[11px] font-bold"
                >
                  TT
                </a>
                <a
                  href={contact.socials.snapchat}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Snapchat"
                  className="w-9 h-9 rounded-md border border-white/12 bg-white/[0.03] hover:border-[#D4AF72]/60 hover:bg-[#D4AF72]/10 flex items-center justify-center text-white/75 hover:text-[#E5C68E] transition-all text-[11px] font-bold"
                >
                  SC
                </a>
              </div>

              <a
                href={contact.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#D4AF72] hover:text-[#F0D39C] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{t.mapBtn}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white mb-5">
              {t.navTitle}
            </h4>
            <ul className="space-y-3 text-xs sm:text-[13px] text-white/60">
              <li>
                <a href="#home" className="hover:text-[#D4AF72] transition-colors">
                  {nav.home}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D4AF72] transition-colors">
                  {nav.services}
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#D4AF72] transition-colors">
                  {nav.experience}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D4AF72] transition-colors">
                  {nav.about}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Us (All values easily editable in salonConfig.ts) */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white mb-5">
              {t.contactTitle}
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-[13px] text-white/60">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF72] shrink-0 mt-0.5" />
                <span dir="ltr">{contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF72] shrink-0 mt-0.5" />
                <span dir="ltr">{contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF72] shrink-0 mt-0.5" />
                <span>{contact.address[lang]}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D4AF72] shrink-0 mt-0.5" />
                <span>{contact.hours[lang]}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Book Appointment CTA */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white mb-5">
              {t.bookingTitle}
            </h4>
            <p className="text-xs sm:text-[13px] text-white/55 leading-relaxed mb-6">
              {t.bookingDesc}
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-xs font-semibold cursor-pointer group"
            >
              <span>{t.bookBtn}</span>
              {isRtl ? (
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              )}
            </button>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/40">
          <p>
            © {brand.year} {lang === 'ar' ? brand.nameAr : brand.nameEn}. {t.rights}
          </p>
          <div className="flex items-center gap-6">
            <a href="#home" className="hover:text-white/75 transition-colors">
              {t.privacy}
            </a>
            <a href="#home" className="hover:text-white/75 transition-colors">
              {t.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
