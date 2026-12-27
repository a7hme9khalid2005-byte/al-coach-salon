import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { translations, type Lang } from '../data/translations';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenBooking: (serviceId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  onOpenBooking,
}) => {
  const t = translations[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { id: 'home', label: t.home, href: '#home' },
    { id: 'services', label: t.services, href: '#services' },
    { id: 'experience', label: t.experience, href: '#experience' },
    { id: 'about', label: t.about, href: '#about' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = ['home', 'experience', 'services', 'about'].map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id, top: Math.abs(rect.top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveSection(offsets[0].id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#070707]/85 backdrop-blur-xl border-b border-white/[0.08] py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
          : 'bg-gradient-to-b from-[#060606]/90 via-[#060606]/45 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="#home" aria-label="The Coach Salon Home" className="shrink-0">
          <BrandLogo lang={lang} />
        </a>

        {/* Center Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative text-[13px] tracking-[0.06em] transition-colors duration-300 py-1 ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-white/65 hover:text-[#E5C68E]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF72] to-transparent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Language Toggle + Outlined Book CTA (Video Style) */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium text-white/80 hover:text-[#E5C68E] border border-white/12 hover:border-[#D4AF72]/45 bg-white/[0.03] transition-all cursor-pointer"
            aria-label="Toggle Language"
          >
            <Globe className="w-3.5 h-3.5 text-[#D4AF72]" />
            <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="px-5 py-2.5 rounded-md text-xs font-medium tracking-[0.06em] text-white border border-white/30 hover:border-[#D4AF72] hover:bg-[#D4AF72]/12 hover:text-[#F3DCAF] transition-all duration-300 cursor-pointer"
          >
            {t.book}
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-white/85 border border-white/15 bg-white/[0.04] cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#D4AF72]" />
            <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-md border border-white/15 bg-white/[0.04] text-white cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-[#0A0A0A]/96 backdrop-blur-2xl border-b border-white/10"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-base py-1.5 border-b border-white/[0.06] ${
                    activeSection === link.id ? 'text-[#D4AF72] font-semibold' : 'text-white/80'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="btn-gold w-full py-3.5 rounded-md text-sm font-semibold mt-2 cursor-pointer"
              >
                {t.book}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
