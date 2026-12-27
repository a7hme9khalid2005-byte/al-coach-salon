import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  Scissors,
  User,
  X,
} from 'lucide-react';
import { salonConfig } from '../config/salonConfig';
import { translations, type Lang } from '../data/translations';

interface BookingModalProps {
  isOpen: boolean;
  initialServiceId?: string;
  lang: Lang;
  onClose: () => void;
}

function getNext7Days(lang: Lang) {
  const days: { iso: string; dayLabel: string; dateNum: string; fullLabel: string }[] = [];
  const locale = lang === 'ar' ? 'ar-SA' : 'en-US';
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    const dayLabel =
      i === 0
        ? lang === 'ar'
          ? 'اليوم'
          : 'Today'
        : d.toLocaleDateString(locale, { weekday: 'short' });
    const dateNum = d.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
    const fullLabel = d.toLocaleDateString(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    days.push({ iso, dayLabel, dateNum, fullLabel });
  }
  return days;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialServiceId,
  lang,
  onClose,
}) => {
  const t = translations[lang].modal;
  const days = useMemo(() => getNext7Days(lang), [lang]);

  const [selectedServiceId, setSelectedServiceId] = useState(
    initialServiceId || salonConfig.services[0].id
  );
  const [selectedBarberId, setSelectedBarberId] = useState(salonConfig.barbers[0].id);
  const [selectedDateIso, setSelectedDateIso] = useState(days[0].iso);
  const [selectedTime, setSelectedTime] = useState(salonConfig.timeSlots[3]);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialServiceId) {
        setSelectedServiceId(initialServiceId);
      }
      setBookingRef(null);
      setError('');
    }
  }, [isOpen, initialServiceId]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  const selectedService =
    salonConfig.services.find((s) => s.id === selectedServiceId) ||
    salonConfig.services[0];
  const selectedBarber =
    salonConfig.barbers.find((b) => b.id === selectedBarberId) ||
    salonConfig.barbers[0];
  const selectedDayObj = days.find((d) => d.iso === selectedDateIso) || days[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim() || !selectedTime) {
      setError(t.errorRequired);
      return;
    }
    setError('');
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setBookingRef(`COACH-${randomCode}`);
  };

  const buildWhatsAppUrl = () => {
    const ref = bookingRef || 'NEW';
    const msg =
      lang === 'ar'
        ? `مرحباً صالون الكوتش 👋\nأرغب بتأكيد حجزي:\n• رقم الحجز: ${ref}\n• الخدمة: ${selectedService.title.ar} (${selectedService.price.ar})\n• الخبير: ${selectedBarber.name.ar}\n• التاريخ: ${selectedDayObj.fullLabel}\n• الوقت: ${selectedTime}\n• الاسم: ${clientName}\n• الجوال: ${clientPhone}${
            notes.trim() ? `\n• ملاحظات: ${notes.trim()}` : ''
          }`
        : `Hello The Coach Salon 👋\nI would like to confirm my appointment:\n• Ref: ${ref}\n• Service: ${selectedService.title.en} (${selectedService.price.en})\n• Specialist: ${selectedBarber.name.en}\n• Date: ${selectedDayObj.fullLabel}\n• Time: ${selectedTime}\n• Name: ${clientName}\n• Phone: ${clientPhone}${
            notes.trim() ? `\n• Notes: ${notes.trim()}` : ''
          }`;

    return `https://wa.me/${salonConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      msg
    )}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Shell */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D0D0D] border border-[#D4AF72]/30 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Top Gold Line */}
            <div className="sticky top-0 z-20 bg-[#0D0D0D]/95 backdrop-blur-xl border-b border-white/[0.08] px-6 py-5 flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-semibold tracking-[0.25em] text-[#D4AF72] uppercase">
                  {bookingRef ? t.confirmedBadge : t.eyebrow}
                </span>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-1">
                  {bookingRef ? t.confirmedTitle : t.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-9 h-9 rounded-lg border border-white/12 bg-white/[0.04] hover:border-[#D4AF72]/50 hover:text-[#E5C68E] flex items-center justify-center text-white/70 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              {bookingRef ? (
                /* Confirmation View */
                <div className="text-center py-4">
                  <div className="w-16 h-16 rounded-full bg-[#D4AF72]/15 border border-[#D4AF72]/50 flex items-center justify-center mx-auto mb-5 text-[#E5C68E]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <p className="text-sm text-white/70 max-w-md mx-auto leading-relaxed">
                    {t.confirmedDesc}
                  </p>

                  {/* Summary Receipt Card */}
                  <div className="mt-6 rounded-xl bg-white/[0.03] border border-white/10 p-5 text-start space-y-3 text-xs sm:text-sm">
                    <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                      <span className="text-white/50">{t.refLabel}</span>
                      <span className="font-display font-bold text-[#E5C68E] tracking-wider">
                        {bookingRef}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/50">{t.serviceLabel}</span>
                      <span className="text-white font-medium">
                        {selectedService.title[lang]} — {selectedService.price[lang]}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/50">{t.barberLabel}</span>
                      <span className="text-white">{selectedBarber.name[lang]}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/50">{t.dateTimeLabel}</span>
                      <span className="text-white">
                        {selectedDayObj.dateNum} • {selectedTime}
                      </span>
                    </div>
                  </div>

                  {/* WhatsApp & Close Actions */}
                  <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-gold w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md text-xs sm:text-sm font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.whatsappBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="btn-outline-dark w-full sm:w-auto px-6 py-3.5 rounded-md text-xs sm:text-sm font-medium cursor-pointer"
                    >
                      {t.doneBtn}
                    </button>
                  </div>
                </div>
              ) : (
                /* Booking Form */
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* 1. Service Selection */}
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF72] mb-3">
                      <Scissors className="w-3.5 h-3.5" />
                      <span>{t.stepService}</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {salonConfig.services.map((service) => {
                        const active = service.id === selectedServiceId;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => setSelectedServiceId(service.id)}
                            className={`text-start p-3.5 rounded-xl border transition-all cursor-pointer ${
                              active
                                ? 'bg-[#D4AF72]/14 border-[#D4AF72] shadow-[0_0_20px_rgba(212,175,114,0.14)]'
                                : 'bg-white/[0.025] border-white/10 hover:border-white/25'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display font-bold text-xs sm:text-[13px] text-white">
                                {service.title[lang]}
                              </span>
                              <span className="text-xs font-semibold text-[#E5C68E]">
                                {service.price[lang]}
                              </span>
                            </div>
                            <span className="block text-[11px] text-white/50 mt-1">
                              {service.duration[lang]} • {service.subtitle[lang]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Specialist Selection */}
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF72] mb-3">
                      <User className="w-3.5 h-3.5" />
                      <span>{t.stepBarber}</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {salonConfig.barbers.map((barber) => {
                        const active = barber.id === selectedBarberId;
                        return (
                          <button
                            key={barber.id}
                            type="button"
                            onClick={() => setSelectedBarberId(barber.id)}
                            className={`text-start p-3 rounded-xl border transition-all cursor-pointer ${
                              active
                                ? 'bg-[#D4AF72]/14 border-[#D4AF72]'
                                : 'bg-white/[0.025] border-white/10 hover:border-white/25'
                            }`}
                          >
                            <div className="text-xs sm:text-[13px] font-semibold text-white">
                              {barber.name[lang]}
                            </div>
                            <div className="text-[11px] text-white/50 mt-0.5">
                              {barber.role[lang]}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Date & Time Selection */}
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF72] mb-3">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{t.stepDateTime}</span>
                    </label>

                    {/* 7-Day Horizontal Strip */}
                    <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mb-3.5">
                      {days.map((day) => {
                        const active = day.iso === selectedDateIso;
                        return (
                          <button
                            key={day.iso}
                            type="button"
                            onClick={() => setSelectedDateIso(day.iso)}
                            className={`py-2.5 px-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                              active
                                ? 'bg-[#D4AF72] border-[#D4AF72] text-[#090909] font-bold'
                                : 'bg-white/[0.03] border-white/10 text-white/75 hover:border-white/30'
                            }`}
                          >
                            <span className="block text-[10px] uppercase opacity-80">
                              {day.dayLabel}
                            </span>
                            <span className="block text-xs mt-0.5">{day.dateNum}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Time Slots */}
                    <div className="flex items-center gap-1.5 text-[11px] text-white/55 mb-2">
                      <Clock className="w-3 h-3 text-[#D4AF72]" />
                      <span>{t.timeLabel}</span>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {salonConfig.timeSlots.map((slot) => {
                        const active = slot === selectedTime;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            dir="ltr"
                            className={`py-2 px-2 rounded-lg border text-xs transition-all cursor-pointer ${
                              active
                                ? 'bg-[#D4AF72]/20 border-[#D4AF72] text-[#F1D6A0] font-semibold'
                                : 'bg-white/[0.025] border-white/10 text-white/70 hover:border-white/25'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4. Client Contact Info */}
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF72] mb-3">
                      <Phone className="w-3.5 h-3.5" />
                      <span>{t.stepDetails}</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-white/60 mb-1.5">
                          {t.nameLabel} *
                        </label>
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder={t.namePlaceholder}
                          className="w-full rounded-lg bg-white/[0.04] border border-white/12 focus:border-[#D4AF72] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-white/30"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-white/60 mb-1.5">
                          {t.phoneLabel} *
                        </label>
                        <input
                          type="tel"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder={t.phonePlaceholder}
                          dir="ltr"
                          className="w-full rounded-lg bg-white/[0.04] border border-white/12 focus:border-[#D4AF72] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-white/30"
                        />
                      </div>
                    </div>

                    <div className="mt-3">
                      <label className="block text-[11px] text-white/60 mb-1.5">
                        {t.notesLabel}
                      </label>
                      <input
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={t.notesPlaceholder}
                        className="w-full rounded-lg bg-white/[0.04] border border-white/12 focus:border-[#D4AF72] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-white/30"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/25 rounded-lg px-3.5 py-2.5">
                      {error}
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="btn-gold w-full py-3.5 rounded-lg text-sm font-semibold tracking-[0.04em] cursor-pointer"
                  >
                    {t.submitBtn} — {selectedService.price[lang]}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
