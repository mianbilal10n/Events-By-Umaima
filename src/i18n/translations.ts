import { useEffect, useState } from 'react';

export type Language = 'en' | 'ur';

const STORAGE_KEY = 'ebu_language_pref';

export function useLanguage() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'ur' ? 'ur' : 'en';
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'ur' ? 'ur' : 'en';
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  const isUrdu = lang === 'ur';

  return { lang, setLang, toggleLang, isUrdu };
}

export const COPY = {
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      planner: 'Planner',
      gallery: 'Gallery',
      reviews: 'Reviews',
      contact: 'Contact',
      bookCta: 'Book on WhatsApp',
    },
    hero: {
      eyebrow: 'Bespoke Wedding & Event Atelier',
      headlineStart: 'Where Your Dreams Become',
      headlineAccent: 'Celebrations',
      urduLine: 'جہاں آپ کے خواب خوشیوں کی تقریب بنتے ہیں',
      intro:
        'Art-directed wedding planning, poetic floral architecture, and seamless hospitality crafted for unforgettable Pakistani celebrations.',
      ctaPlan: 'Plan My Event',
      ctaChat: 'Chat on WhatsApp',
      scrollCue: 'Scroll to explore',
      statsFounded: 'Founded',
      statsYears: 'Years of Craft',
      statsEvents: 'Celebrations Curated',
    },
    marquee: [
      'Mehndi',
      'Barat',
      'Walima',
      'Nikkah',
      'Engagement',
      'Milestone Birthdays',
      'Corporate Galas',
    ],
    statement: {
      kicker: '01 / Philosophy',
      text: 'Every celebration carries the quiet poetry of a family’s legacy. From hand-strung jasmine at dusk to grand rose-gold stages illuminated by candlelight, we compose atmospheres that feel deeply personal, unhurried, and timeless.',
      caption: 'Sculpted Florals · Bespoke Hospitality',
    },
    services: {
      kicker: '02 / Services',
      headingStart: 'Curated Disciplines of',
      headingAccent: 'Celebration',
      inquire: 'Inquire on WhatsApp',
    },
    styles: {
      kicker: '03 / Signature Aesthetics',
      headingStart: 'Atmospheric Worlds,',
      headingAccent: 'Tailored to You',
      paletteLabel: 'Signature Palette',
      cta: 'Explore This Aesthetic on WhatsApp',
    },
    planner: {
      kicker: '04 / Interactive Planner',
      headingStart: 'Plan My',
      headingAccent: 'Event',
      subtitle:
        'Compose your celebration in five effortless steps and send your tailored brief directly to our creative desk on WhatsApp.',
      stepOf: 'Step',
      of: 'of',
      steps: ['Event Type', 'Celebration Date', 'Guest Count', 'Style Mood', 'Your Details'],
      eventTypes: [
        'Mehndi',
        'Barat',
        'Walima',
        'Nikkah / Engagement',
        'Full Wedding Series',
        'Milestone Birthday',
        'Corporate Gala',
      ],
      guestRanges: ['Intimate (Under 100)', 'Classic (100 – 250)', 'Grand (250 – 500)', 'Royal (500+)'],
      datePrompt: 'Select your anticipated celebration date',
      saveDateBtn: 'Save the Date (.ics)',
      savedNotice: 'Calendar reminder downloaded',
      nameLabel: 'Your Full Name',
      namePlaceholder: 'e.g. Ayesha & Hamza',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: 'e.g. 03XX XXXXXXX',
      notesLabel: 'Venue, City or Special Wishes (Optional)',
      notesPlaceholder: 'Share your venue, colour inspiration, or any special requests...',
      back: 'Back',
      next: 'Continue',
      submit: 'Send Plan on WhatsApp',
      summaryTitle: 'Your Event Brief',
      validationError: 'Please enter your name and phone number before sending.',
    },
    portfolio: {
      kicker: '05 / Portfolio',
      headingStart: 'Curated',
      headingAccent: 'Transformations',
      filters: ['All', 'Mehndi', 'Barat', 'Walima', 'Birthdays', 'Corporate'],
      inquireItem: 'Inquire About This Look',
      viewLabel: 'View',
      close: 'Close',
      prev: 'Previous',
      next: 'Next',
    },
    beforeAfter: {
      kicker: '06 / Transformation',
      headingStart: 'From Blank Canvas to',
      headingAccent: 'Royal Stage',
      subtitle:
        'Drag the slider to reveal how our architectural framing, floral craft, and warm lighting transform an empty hall into a living celebration.',
      before: 'Before · Empty Venue',
      after: 'After · Styled Stage',
    },
    whyUs: {
      kicker: '07 / The Atelier Promise',
      headingStart: 'Why Families Entrust Us With Their',
      headingAccent: 'Finest Hours',
    },
    packages: {
      kicker: '08 / Collections',
      headingStart: 'Thoughtful Tiers,',
      headingAccent: 'Bespoke Scope',
      subtitle:
        'Every proposal is tailored to your venue scale and floral density. Select a collection to receive a customized quote on WhatsApp.',
      recommended: 'Most Popular',
      cta: 'Get Quote on WhatsApp',
    },
    process: {
      kicker: '09 / How It Works',
      headingStart: 'From First Sketch to',
      headingAccent: 'First Dance',
    },
    testimonials: {
      kicker: '10 / Kind Words',
      headingStart: 'Notes From Our',
      headingAccent: 'Hosts',
    },
    faq: {
      kicker: '11 / Inquiries',
      headingStart: 'Frequently Asked',
      headingAccent: 'Questions',
    },
    social: {
      kicker: '12 / Studio Journal',
      headingStart: 'Moments Behind the',
      headingAccent: 'Curtain',
      followLabel: 'Follow on Instagram',
      requestLookbook: 'Request Full Lookbook on WhatsApp',
    },
    contact: {
      kicker: '13 / Concierge',
      headingStart: 'Begin the',
      headingAccent: 'Conversation',
      subtitle:
        'Speak directly with Umaima’s planning desk for date availability, venue walkthroughs, and bespoke decor proposals.',
      phoneLabel: 'Direct WhatsApp & Studio Line',
      copyBtn: 'Copy Number',
      copiedToast: 'Number copied to clipboard',
      callBtn: 'Call Now',
      chatBtn: 'Chat on WhatsApp',
      qrTitle: 'Scan to Chat on WhatsApp',
      qrHint: 'Point your phone camera here to start an instant inquiry',
      addressLabel: 'Studio Location',
      directionsBtn: 'Get Directions',
    },
    footer: {
      blessing: 'اللہ آپ کی خوشیوں میں برکت عطا فرمائے',
      rights: 'All rights reserved.',
      quickLinks: 'Navigation',
      directLine: 'Concierge',
    },
    whatsappWidget: {
      bubble: 'Assalam-o-Alaikum! Planning an event? Chat with us 👋',
      ariaOpen: 'Chat with Events By Umaima on WhatsApp',
      ariaDismiss: 'Dismiss greeting',
    },
  },
  ur: {
    nav: {
      about: 'تعارف',
      services: 'خدمات',
      planner: 'پلانر',
      gallery: 'گیلری',
      reviews: 'آراء',
      contact: 'رابطہ',
      bookCta: 'واٹس ایپ پر بکنگ',
    },
    hero: {
      eyebrow: 'لگژری ویڈنگ اور ایونٹ اسٹوڈیو',
      headlineStart: 'جہاں آپ کے خواب بنتے ہیں یادگار',
      headlineAccent: 'تقریبات',
      urduLine: 'شادی، سجاوٹ اور میزبانی کا حسین امتزاج',
      intro:
        'پاکستانی روایات اور جدید نفاست کے ساتھ شادیوں کی منصوبہ بندی، پھولوں کی دلکش سجاوٹ اور مکمل ایونٹ مینجمنٹ۔',
      ctaPlan: 'اپنا ایونٹ پلان کریں',
      ctaChat: 'واٹس ایپ پر بات کریں',
      scrollCue: 'مزید دیکھنے کے لیے اسکرول کریں',
      statsFounded: 'آغاز',
      statsYears: 'سالہ تجربہ',
      statsEvents: 'کامیاب تقریبات',
    },
    marquee: [
      'مہندی',
      'بارات',
      'ولیمہ',
      'نکاح',
      'منگنی',
      'سالگرہ',
      'کارپوریٹ ایونٹس',
    ],
    statement: {
      kicker: '01 / فلسفہ',
      text: 'ہر تقریب ایک خاندان کی محبت اور روایت کی داستان ہوتی ہے۔ شام کے موتیا کے گجروں سے لے کر شمعوں سے روشن شاہی اسٹیج تک، ہم ایسا ماحول تخلیق کرتے ہیں جو ذاتی، پُرسکون اور لازوال ہو۔',
      caption: 'تازہ پھولوں کا فن · باوقار میزبانی',
    },
    services: {
      kicker: '02 / خدمات',
      headingStart: 'تقریبات کی تمام',
      headingAccent: 'خدمات',
      inquire: 'واٹس ایپ پر تفصیلات پوچھیں',
    },
    styles: {
      kicker: '03 / خاص انداز',
      headingStart: 'آپ کے ذوق کے مطابق',
      headingAccent: 'منفرد ماحول',
      paletteLabel: 'منتخب رنگ',
      cta: 'واٹس ایپ پر اس انداز کی تفصیل لیں',
    },
    planner: {
      kicker: '04 / ایونٹ پلانر',
      headingStart: 'اپنا ایونٹ',
      headingAccent: 'پلان کریں',
      subtitle:
        'پانچ آسان مراحل میں اپنی تقریب کی تفصیلات منتخب کریں اور براہِ راست واٹس ایپ پر ہماری ٹیم کو بھیجیں۔',
      stepOf: 'مرحلہ',
      of: 'از',
      steps: ['تقریب کی نوعیت', 'تاریخ کا انتخاب', 'مہمانوں کی تعداد', 'ڈیکور کا انداز', 'آپ کی تفصیلات'],
      eventTypes: [
        'مہندی',
        'بارات',
        'ولیمہ',
        'نکاح / منگنی',
        'مکمل شادی پیکیج',
        'سالگرہ کی تقریب',
        'کارپوریٹ ایونٹ',
      ],
      guestRanges: ['مختصر (100 سے کم)', 'معیاری (100 – 250)', 'بڑی تقریب (250 – 500)', 'شاہانہ (500 سے زائد)'],
      datePrompt: 'اپنی متوقع تقریب کی تاریخ منتخب کریں',
      saveDateBtn: 'تاریخ محفوظ کریں (.ics)',
      savedNotice: 'کیلنڈر یاددہانی ڈاؤن لوڈ ہو گئی',
      nameLabel: 'آپ کا مکمل نام',
      namePlaceholder: 'مثلاً عائشہ اور حمزہ',
      phoneLabel: 'فون / واٹس ایپ نمبر',
      phonePlaceholder: '03XX XXXXXXX',
      notesLabel: 'وینیو، شہر یا خاص فرمائش (اختیاری)',
      notesPlaceholder: 'وینیو یا رنگوں کے بارے میں اپنی پسند لکھیں...',
      back: 'واپس',
      next: 'اگلا مرحلہ',
      submit: 'واٹس ایپ پر پلان بھیجیں',
      summaryTitle: 'آپ کے ایونٹ کا خلاصہ',
      validationError: 'براہ کرم بھیجنے سے پہلے اپنا نام اور فون نمبر درج کریں۔',
    },
    portfolio: {
      kicker: '05 / پورٹ فولیو',
      headingStart: 'ہماری تخلیقی',
      headingAccent: 'سجاوٹیں',
      filters: ['تمام', 'مہندی', 'بارات', 'ولیمہ', 'سالگرہ', 'کارپوریٹ'],
      inquireItem: 'اس ڈیزائن کے بارے میں پوچھیں',
      viewLabel: 'دیکھیں',
      close: 'بند کریں',
      prev: 'پچھلی',
      next: 'اگلی',
    },
    beforeAfter: {
      kicker: '06 / تبدیلی کا سفر',
      headingStart: 'خالی ہال سے',
      headingAccent: 'شاہی اسٹیج تک',
      subtitle:
        'سلائیڈر کو دائیں بائیں گھما کر دیکھیں کہ کس طرح ہماری ڈیزائن ٹیم ایک سادہ ہال کو خوابوں کے منظر میں بدل دیتی ہے۔',
      before: 'پہلے · خالی وینیو',
      after: 'بعد میں · سجا ہوا اسٹیج',
    },
    whyUs: {
      kicker: '07 / ہمارا عہد',
      headingStart: 'خاندان اپنی خاص خوشیوں کے لیے ہم پر',
      headingAccent: 'بھروسہ کیوں کرتے ہیں',
    },
    packages: {
      kicker: '08 / کلیکشنز',
      headingStart: 'معیاری پیکیجز،',
      headingAccent: 'آپ کی ضرورت کے مطابق',
      subtitle:
        'ہر پیکیج آپ کے وینیو اور پھولوں کے انتخاب کے مطابق ترتیب دیا جاتا ہے۔ واٹس ایپ پر تفصیلی تخمینہ حاصل کریں۔',
      recommended: 'مقبول ترین',
      cta: 'واٹس ایپ پر قیمت معلوم کریں',
    },
    process: {
      kicker: '09 / طریقہ کار',
      headingStart: 'پہلے خاکے سے',
      headingAccent: 'یادگار لمحوں تک',
    },
    testimonials: {
      kicker: '10 / کلائنٹس کی آراء',
      headingStart: 'میزبانوں کے',
      headingAccent: 'تأثرات',
    },
    faq: {
      kicker: '11 / سوالات',
      headingStart: 'اکثر پوچھے گئے',
      headingAccent: 'سوالات',
    },
    social: {
      kicker: '12 / اسٹوڈیو جھلکیاں',
      headingStart: 'پردے کے پیچھے کی',
      headingAccent: 'خوبصورتی',
      followLabel: 'انسٹاگرام پر فالو کریں',
      requestLookbook: 'واٹس ایپ پر مکمل لک بک منگوائیں',
    },
    contact: {
      kicker: '13 / رابطہ',
      headingStart: 'آج ہی',
      headingAccent: 'رابطہ کریں',
      subtitle:
        'تاریخ کی دستیابی، وینیو کے معائنے اور ذاتی مشاورت کے لیے براہِ راست امیمہ کی ٹیم سے بات کریں۔',
      phoneLabel: 'واٹس ایپ اور اسٹوڈیو نمبر',
      copyBtn: 'نمبر کاپی کریں',
      copiedToast: 'نمبر کاپی ہو گیا',
      callBtn: 'فون کریں',
      chatBtn: 'واٹس ایپ پر چیٹ کریں',
      qrTitle: 'واٹس ایپ کے لیے اسکین کریں',
      qrHint: 'فوری پیغام کے لیے اپنے فون کا کیمرہ یہاں رکھیں',
      addressLabel: 'اسٹوڈیو کا پتہ',
      directionsBtn: 'راستہ دیکھیں',
    },
    footer: {
      blessing: 'اللہ آپ کی خوشیوں میں برکت عطا فرمائے',
      rights: 'جملہ حقوق محفوظ ہیں۔',
      quickLinks: 'معلومات',
      directLine: 'فوری رابطہ',
    },
    whatsappWidget: {
      bubble: 'السلام علیکم! کیا آپ کوئی تقریب پلان کر رہے ہیں؟ ہم سے بات کریں 👋',
      ariaOpen: 'واٹس ایپ پر رابطہ کریں',
      ariaDismiss: 'پیغام بند کریں',
    },
  },
} as const;
