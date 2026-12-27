/**
 * ============================================================================
 *  إعدادات صالون الكوتش — THE COACH SALON CONFIGURATION
 * ============================================================================
 *  يمكنك تعديل جميع بيانات التواصل، رقم الواتساب، أوقات العمل، الأسعار،
 *  وأسماء الحلاقين من هذا الملف فقط وسيتحدث الموقع بالكامل تلقائياً.
 */

export interface ServiceItem {
  id: string;
  featured?: boolean;
  price: {
    en: string;
    ar: string;
  };
  duration: {
    en: string;
    ar: string;
  };
  title: {
    en: string;
    ar: string;
  };
  subtitle: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  badge?: {
    en: string;
    ar: string;
  };
}

export interface BarberItem {
  id: string;
  name: {
    en: string;
    ar: string;
  };
  role: {
    en: string;
    ar: string;
  };
}

export const salonConfig = {
  brand: {
    nameEn: 'THE COACH',
    subNameEn: 'LUXURY BARBERSHOP',
    nameAr: 'صالون الكوتش',
    subNameAr: 'للحلاقة الرجالية الفاخرة',
    year: '2026',
  },

  /**
   * عدّل بيانات التواصل هنا لاحقاً
   * Edit your contact information here anytime
   */
  contact: {
    // اكتب رقم الواتساب بصيغة دولية بدون + أو مسافات (مثال: 970591234567 أو 972501234567)
    whatsappNumber: '970590000000',
    phoneDisplay: '+970 59 000 0000',
    email: 'info@alcoachsalon.com',
    address: {
      en: 'Add Your Street & City Address Here',
      ar: 'أضف عنوان الصالون والمدينة هنا',
    },
    mapsUrl: 'https://maps.google.com',
    hours: {
      en: 'Daily: 12:00 PM – 12:00 AM',
      ar: 'يومياً: 12:00 ظهراً – 12:00 منتصف الليل',
    },
    socials: {
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
      snapchat: 'https://snapchat.com',
    },
  },

  /**
   * الخدمات (الـ 3 الأساسية من الفيديو + باقة VIP + تنظيف البشرة)
   */
  services: [
    {
      id: 'haircut',
      price: { en: '₪80', ar: '80 شيكل' },
      duration: { en: '40 min', ar: '40 دقيقة' },
      title: { en: 'HAIRCUT', ar: 'قص الشعر الاحترافي' },
      subtitle: { en: 'Tailored Precision', ar: 'قص دقيق ومخصص' },
      description: {
        en: 'Bespoke consultation, precision scissor & fade work, invigorating wash, hot towel finish, and signature styling.',
        ar: 'استشارة خاصة لشكل الوجه، قص وتدريج دقيق بالمقص والماكينة، غسيل منعش، منشفة ساخنة وتصفيف أنيق.',
      },
    },
    {
      id: 'beard-sculpting',
      price: { en: '₪50', ar: '50 شيكل' },
      duration: { en: '30 min', ar: '30 دقيقة' },
      title: { en: 'BEARD SCULPTING', ar: 'نحت وتحديد اللحية' },
      subtitle: { en: 'Razor-Sharp Detail', ar: 'تحديد متقن بالموس' },
      description: {
        en: 'Architectural beard shaping, crisp straight-razor line-up, warm essential oil towel, and nourishing luxury balm.',
        ar: 'نحت متناسق للحية، تحديد دقيق بالموس، منشفة ساخنة بالزيوت العطرية وبلسم فاخر لترطيب اللحية.',
      },
    },
    {
      id: 'premium-styling',
      price: { en: '₪65', ar: '65 شيكل' },
      duration: { en: '30 min', ar: '30 دقيقة' },
      title: { en: 'PREMIUM STYLING', ar: 'التصفيف الفاخر' },
      subtitle: { en: 'Editorial Finish', ar: 'إطلالة متكاملة' },
      description: {
        en: 'Deep cleansing shampoo, relaxing scalp massage, blow-dry sculpting, and matte or high-shine luxury finishing.',
        ar: 'تنظيف عميق للشعر، مساج مريح لفروة الرأس، سشوار احترافي وتصفيف بمنتجات عالمية فاخرة.',
      },
    },
    {
      id: 'vip-package',
      featured: true,
      badge: { en: 'MOST EXCLUSIVE', ar: 'الأكثر فخامة' },
      price: { en: '₪240', ar: '240 شيكل' },
      duration: { en: '90 min', ar: '90 دقيقة' },
      title: { en: 'VIP PACKAGE', ar: 'باقة VIP الملكية' },
      subtitle: { en: 'The Full Coach Ritual', ar: 'التجربة المتكاملة من الكوتش' },
      description: {
        en: 'Our ultimate signature session: tailored haircut, precision beard sculpting, luxury deep facial, hot-towel aromatherapy, scalp massage, and VIP hospitality.',
        ar: 'جلستنا الملكية الشاملة: قص شعر احترافي، نحت وتحديد اللحية، تنظيف بشرة عميق، مناشف ساخنة عطرية، مساج للرأس وضيافة VIP خاصة.',
      },
    },
    {
      id: 'skin-care',
      badge: { en: 'REVITALIZING', ar: 'عناية فائقة' },
      price: { en: '₪120', ar: '120 شيكل' },
      duration: { en: '45 min', ar: '45 دقيقة' },
      title: { en: 'SKIN CARE & FACIAL', ar: 'تنظيف البشرة العميق' },
      subtitle: { en: 'Purify & Renew', ar: 'نقاء وإشراقة' },
      description: {
        en: 'Gentle steam therapy, deep pore cleansing, exfoliating charcoal mask, cold-towel pore tightening, and revitalizing serum hydration.',
        ar: 'جلسة بخار لتفتيح المسام، تنظيف عميق للبشرة، ماسك الفحم المنقّي، منشفة باردة لشد المسام وترطيب بسيروم مغذٍ.',
      },
    },
  ] as ServiceItem[],

  /**
   * الحلاقون المتاحون عند الحجز
   */
  barbers: [
    {
      id: 'any',
      name: { en: 'First Available Master', ar: 'أول خبير متاح' },
      role: { en: 'Fastest Booking', ar: 'أسرع موعد متاح' },
    },
    {
      id: 'coach',
      name: { en: 'The Coach (Founder)', ar: 'الكوتش (المؤسس)' },
      role: { en: 'Master Barber & Stylist', ar: 'كبير خبراء الحلاقة والتصفيف' },
    },
    {
      id: 'senior-1',
      name: { en: 'Senior Barber', ar: 'خبير حلاقة أول' },
      role: { en: 'Fades & Beard Specialist', ar: 'متخصص تدريج ونحت اللحية' },
    },
    {
      id: 'skin-specialist',
      name: { en: 'Grooming & Skin Specialist', ar: 'أخصائي العناية والبشرة' },
      role: { en: 'VIP & Facial Treatments', ar: 'باقات VIP وتنظيف البشرة' },
    },
  ] as BarberItem[],

  /**
   * الأوقات المتاحة للحجز
   */
  timeSlots: [
    '12:30 PM',
    '01:30 PM',
    '02:30 PM',
    '04:00 PM',
    '05:00 PM',
    '06:30 PM',
    '07:30 PM',
    '08:30 PM',
    '09:30 PM',
    '10:30 PM',
  ],
};
