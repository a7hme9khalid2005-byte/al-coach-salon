export type Lang = 'en' | 'ar';

export const translations = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      experience: 'Experience',
      about: 'About',
      book: 'Book Appointment',
    },
    hero: {
      eyebrow: 'THE COACH • LUXURY GROOMING',
      line1: 'PRECISION.',
      line2: 'STYLE.',
      line3: 'CONFIDENCE.',
      description:
        'Step into a refined sanctuary for modern grooming—engineered for sharp details, timeless style, and effortless confidence.',
      ctaPrimary: 'Book Appointment',
      ctaSecondary: 'Explore Services',
      scrollHint: 'Scroll to Explore',
    },
    signature: {
      eyebrow: 'SIGNATURE EXPERIENCE',
      titleLine1: 'SIGNATURE',
      titleLine2: 'EXPERIENCE',
      description:
        'Engineered tools, artisanal finishes, and unhurried mastery. Every session at The Coach is tailored down to the finest millimeter.',
      ctaPrimary: 'Book Appointment',
      ctaSecondary: 'Explore Services',
    },
    services: {
      eyebrow: 'CURATED MENU',
      title: 'SERVICES',
      subtitle:
        'From razor-sharp classic cuts to royal VIP grooming and revitalizing deep facials.',
      bookNow: 'Book Now',
    },
    craft: {
      eyebrow: 'THE CRAFT',
      title: 'THE CRAFT',
      description:
        'True grooming is an art of discipline. With forged Japanese steel shears, steady hands, and decades of refined technique, we sculpt looks that command presence long after you leave the chair.',
      ctaPrimary: 'Book Appointment',
      stats: [
        { value: '100%', label: 'Precision Tailoring' },
        { value: 'VIP', label: 'Private Rituals' },
        { value: '5★', label: 'Master Craftsmanship' },
      ],
    },
    atmosphere: {
      eyebrow: 'PREMIUM GROOMING EXPERIENCE',
      titleLine1: 'PREMIUM GROOMING',
      titleLine2: 'EXPERIENCE',
      description:
        'Relax in bespoke leather chairs surrounded by warm architectural lighting, aromatic hot towels, and curated luxury skincare. More than a haircut—it is your private retreat.',
      ctaPrimary: 'Book Appointment',
      ctaSecondary: 'Explore Services',
    },
    finalCta: {
      eyebrow: 'RESERVE YOUR CHAIR',
      titleLine1: 'YOUR NEXT LOOK',
      titleLine2: 'STARTS HERE.',
      description:
        'Elevate your grooming ritual at The Coach Salon. Reserve your preferred service and specialist in seconds.',
      ctaPrimary: 'Book Appointment',
    },
    footer: {
      tagline:
        'Where precision craft meets timeless luxury. Crafted for the modern gentleman.',
      navTitle: 'Explore',
      contactTitle: 'Contact Us',
      bookingTitle: 'Book Appointment',
      bookingDesc:
        'Reserve your chair online for an effortless, zero-wait luxury grooming session.',
      bookBtn: 'Book Appointment',
      mapBtn: 'View Location on Map',
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
    modal: {
      eyebrow: 'ONLINE RESERVATION',
      title: 'BOOK YOUR APPOINTMENT',
      subtitle: 'Select your preferred service, specialist, and time.',
      stepService: '1. Select Service',
      stepBarber: '2. Choose Specialist',
      stepDateTime: '3. Date & Time',
      stepDetails: '4. Your Details',
      dateLabel: 'Preferred Date',
      timeLabel: 'Available Time',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your name',
      phoneLabel: 'Mobile Number',
      phonePlaceholder: '+970 59 XXX XXXX',
      notesLabel: 'Special Notes (Optional)',
      notesPlaceholder: 'Any style preference or request...',
      submitBtn: 'Confirm Appointment',
      confirmedBadge: 'APPOINTMENT RESERVED',
      confirmedTitle: 'We Look Forward to Welcoming You',
      confirmedDesc:
        'Your reservation request is ready. You can also send your booking summary directly via WhatsApp for instant salon confirmation.',
      refLabel: 'Booking Ref',
      serviceLabel: 'Service',
      barberLabel: 'Specialist',
      dateTimeLabel: 'Date & Time',
      whatsappBtn: 'Send via WhatsApp',
      doneBtn: 'Back to Website',
      errorRequired: 'Please enter your name, phone number, and select a time.',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      experience: 'التجربة',
      about: 'عن الكوتش',
      book: 'احجز موعدك',
    },
    hero: {
      eyebrow: 'صالون الكوتش • عناية رجالية فاخرة',
      line1: 'الدقّة.',
      line2: 'الأناقة.',
      line3: 'الثقة.',
      description:
        'ادخل إلى عالم متكامل من العناية الرجالية الراقية؛ حيث تجتمع الحرفية العالية والتفاصيل المتقنة لتمنحك حضوراً استثنائياً.',
      ctaPrimary: 'احجز موعدك الآن',
      ctaSecondary: 'استكشف الخدمات',
      scrollHint: 'مرّر للاستكشاف',
    },
    signature: {
      eyebrow: 'تجربة الكوتش الخاصة',
      titleLine1: 'تجربة فاخرة',
      titleLine2: 'تليق بك',
      description:
        'أدوات احترافية متطورة، لمسات فنية دقيقة، واهتمام استثنائي بأدق التفاصيل. كل جلسة في صالون الكوتش مُصمّمة خصيصاً لتعكس شخصيتك.',
      ctaPrimary: 'احجز موعدك الآن',
      ctaSecondary: 'استكشف الخدمات',
    },
    services: {
      eyebrow: 'قائمة العناية المختارة',
      title: 'خدماتنا',
      subtitle:
        'من قصات الشعر العصرية ونحت اللحية بدقة، إلى باقة VIP الملكية وجلسات تنظيف البشرة العميق.',
      bookNow: 'احجز الخدمة',
    },
    craft: {
      eyebrow: 'فن الحلاقة والإتقان',
      title: 'الحرفية والتميّز',
      description:
        'الحلاقة الحقيقية فنٌ يقوم على الدقة والانضباط. بأدوات يابانية فولاذية فائقة الحدة وأيدٍ خبيرة، نصنع لك إطلالة متوازنة تدوم أناقتها طويلاً بعد مغادرتك الكرسي.',
      ctaPrimary: 'احجز موعدك الآن',
      stats: [
        { value: '100%', label: 'دقة وتفصيل خاص' },
        { value: 'VIP', label: 'عناية ملكية متكاملة' },
        { value: '5★', label: 'خبراء معتمدون' },
      ],
    },
    atmosphere: {
      eyebrow: 'أجواء الرفاهية والعناية',
      titleLine1: 'تجربة عناية',
      titleLine2: 'استثنائية',
      description:
        'استرخِ على كراسي الجلد الفاخرة وسط إضاءة معمارية دافئة، ومناشف ساخنة عطرية، ومستحضرات عناية عالمية. صالون الكوتش ليس مجرد حلاقة—بل مساحتك الخاصة للراحة والأناقة.',
      ctaPrimary: 'احجز موعدك الآن',
      ctaSecondary: 'استكشف الخدمات',
    },
    finalCta: {
      eyebrow: 'احجز مقعدك الآن',
      titleLine1: 'إطلالتك القادمة',
      titleLine2: 'تبدأ من هنا.',
      description:
        'ارتقِ بروتين عنايتك في صالون الكوتش. اختر خدمتك المفضلة وحدد موعدك خلال ثوانٍ.',
      ctaPrimary: 'احجز موعدك الآن',
    },
    footer: {
      tagline:
        'حيث تلتقي الحرفية المتقنة بالفخامة المعاصرة. صُمم للرجل الذي يقدّر التفاصيل.',
      navTitle: 'التنقل السريع',
      contactTitle: 'تواصل معنا',
      bookingTitle: 'احجز موعدك',
      bookingDesc:
        'احجز مقعدك إلكترونياً بسهولة واستمتع بتجربة عناية فاخرة بدون انتظار.',
      bookBtn: 'احجز موعدك الآن',
      mapBtn: 'عرض الموقع على الخريطة',
      rights: 'جميع الحقوق محفوظة.',
      privacy: 'سياسة الخصوصية',
      terms: 'الشروط والأحكام',
    },
    modal: {
      eyebrow: 'الحجز الإلكتروني الفوري',
      title: 'احجز موعدك في صالون الكوتش',
      subtitle: 'اختر الخدمة والخبير والوقت المناسب لك.',
      stepService: '١. اختر الخدمة',
      stepBarber: '٢. اختر الخبير',
      stepDateTime: '٣. اليوم والوقت',
      stepDetails: '٤. بياناتك',
      dateLabel: 'التاريخ المفضل',
      timeLabel: 'الأوقات المتاحة',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'اكتب اسمك الكريم',
      phoneLabel: 'رقم الجوال',
      phonePlaceholder: '05X XXX XXXX',
      notesLabel: 'ملاحظات إضافية (اختياري)',
      notesPlaceholder: 'أي تفاصيل أو تفضيلات خاصة...',
      submitBtn: 'تأكيد الحجز',
      confirmedBadge: 'تم استلام حجزك بنجاح',
      confirmedTitle: 'يسعدنا استقبالك في صالون الكوتش',
      confirmedDesc:
        'تم تجهيز ملخص حجزك بنجاح. يمكنك الآن إرسال تفاصيل الموعد مباشرة عبر واتساب لتأكيده فوراً مع الصالون.',
      refLabel: 'رقم الحجز',
      serviceLabel: 'الخدمة',
      barberLabel: 'الخبير',
      dateTimeLabel: 'الموعد',
      whatsappBtn: 'إرسال التأكيد عبر واتساب',
      doneBtn: 'العودة للموقع',
      errorRequired: 'يرجى إدخال الاسم ورقم الجوال واختيار الوقت المناسب.',
    },
  },
} as const;
