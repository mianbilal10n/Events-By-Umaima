export interface ImageAsset {
  id: string;
  src: string;
  alt: string;
  altUr: string;
  objectPosition?: string;
}

/**
 * SINGLE SOURCE OF TRUTH — OWNER CONFIGURATION
 * Edit any field below to customize Events By Umaima.
 * Leave optional fields as "" (empty string) to hide them cleanly from the site.
 */
export const SITE_CONFIG = {
  // Core Brand Identity
  brandName: 'Events By Umaima',
  tagline: 'WEDDINGS & CELEBRATIONS',
  city: '[CITY]',
  country: 'Pakistan',

  // Leave "" to hide the address block and map completely
  address: '[ADD ADDRESS]',

  // Single WhatsApp & Call Source of Truth (digits only with country code, no +)
  whatsappNumber: '923239656321',
  displayPhone: '0323 9656321',

  // Leave "" to hide the Instagram profile link
  instagramHandle: '',

  // Optional Stats — ONLY displayed when filled in. Never invented.
  stats: {
    foundedYear: '',
    yearsOfExperience: '',
    eventsDelivered: '',
  },

  /**
   * CENTRAL IMAGE ARRAY
   * Swap the `src` values below with your own studio photography or hosted URLs.
   */
  images: [
    {
      id: 'barat-stage',
      src: '/src/assets/images/hero_barat_mandap_1796727969875.jpg',
      alt: 'Grand Pakistani Barat wedding stage with rose-gold Mughal arches, ivory jasmine garlands, and crystal chandeliers',
      altUr: 'گلاب سنہری محرابوں اور چنبیلی کے پھولوں سے سجا شاندار بارات اسٹیج',
      objectPosition: 'center center',
    },
    {
      id: 'mehndi-courtyard',
      src: '/src/assets/images/hero_mehndi_celebration_1796727969859.jpg',
      alt: 'Luxury Pakistani Mehndi courtyard adorned with marigold canopy, brass lanterns, and warm fairy lights',
      altUr: 'گیندے کے پھولوں، پیتل کے فانوسوں اور روشنیوں سے سجی مہندی کی تقریب',
      objectPosition: 'center center',
    },
    {
      id: 'walima-dining',
      src: '/src/assets/images/hero_walima_candlelight_1796727970049.jpg',
      alt: 'Candlelit Pakistani Walima banquet table with blush peonies, champagne silk runners, and rose-gold tableware',
      altUr: 'شمعوں اور گلابی پھولوں سے آراستہ ولیمہ عشائیہ میز',
      objectPosition: 'center center',
    },
    {
      id: 'floral-arch',
      src: '/src/assets/images/arch_editorial_floral_1796727970100.jpg',
      alt: 'Sculpted rose-gold entrance arch draped with blush garden roses, jasmine strands, and sheer ivory organza',
      altUr: 'گلابوں اور موتیا کی لڑیوں سے سجا گلاب سنہری استقبالیہ محراب',
      objectPosition: 'center top',
    },
    {
      id: 'venue-before',
      src: '/src/assets/images/before_empty_hall_1796727971079.jpg',
      alt: 'Empty undecorated banquet marquee interior prior to Events By Umaima styling',
      altUr: 'سجاوٹ سے قبل خالی شادی ہال کا منظر',
      objectPosition: 'center center',
    },
    {
      id: 'venue-after',
      src: '/src/assets/images/after_royal_stage_1796727971826.jpg',
      alt: 'Transformed royal Mughal wedding stage with latticework arches, mirrored runway, and tiered floral walls',
      altUr: 'شاہی مغل طرز کے پھولوں اور شیشے کی روش سے سجا مکمل اسٹیج',
      objectPosition: 'center center',
    },
  ] satisfies ImageAsset[],

  services: [
    {
      id: 'wedding-planning',
      num: '01',
      title: 'Full Wedding Planning',
      titleUr: 'مکمل شادی کی منصوبہ بندی',
      subtitle: 'End-to-End Curation',
      subtitleUr: 'ابتدا سے اختتام تک مکمل اہتمام',
      description:
        'Comprehensive timeline architecture, vendor orchestration, hospitality concierge, and calm behind-the-scenes direction from Dholki to Walima.',
      descriptionUr:
        'ڈھولکی سے لے کر ولیمے تک مکمل شیڈول، معیاری وینڈرز کی ہم آہنگی اور ہر لمحے کی پرسکون نگرانی۔',
      imageId: 'barat-stage',
      span: 'lg:col-span-7',
      aspect: 'aspect-[16/10]',
    },
    {
      id: 'mehndi-barat-walima',
      num: '02',
      title: 'Mehndi, Barat & Walima Styling',
      titleUr: 'مہندی، بارات اور ولیمہ ڈیزائن',
      subtitle: 'Signature Ceremonies',
      subtitleUr: 'ہر تقریب کا منفرد مزاج',
      description:
        'Distinct visual worlds for each wedding chapter—vibrant courtyard Mehndis, regal Barat stages, and serene candlelit Walima receptions.',
      descriptionUr:
        'ہر رسم کے لیے جداگانہ ماحول: رنگا رنگ مہندی، شاہانہ بارات اور شمعوں سے روشن پُرسکون ولیمہ۔',
      imageId: 'mehndi-courtyard',
      span: 'lg:col-span-5',
      aspect: 'aspect-[4/3]',
    },
    {
      id: 'stage-floral',
      num: '03',
      title: 'Stage & Floral Architecture',
      titleUr: 'اسٹیج اور پھولوں کا فنِ تعمیر',
      subtitle: 'Bespoke Botanicals',
      subtitleUr: 'تازہ پھولوں کی دلکش آرائش',
      description:
        'Custom-sculpted stages layered with fresh imported blooms, hand-strung mogra curtains, brass vessels, and intricate architectural backdrop work.',
      descriptionUr:
        'تازہ گلاب، موتیا کی لڑیاں، اور منفرد اسٹیج بیک ڈراپ جو آپ کی تقریب کا مرکزِ نگاہ بنیں۔',
      imageId: 'venue-after',
      span: 'lg:col-span-4',
      aspect: 'aspect-[4/5]',
    },
    {
      id: 'entrance-lighting',
      num: '04',
      title: 'Entrance & Lighting Design',
      titleUr: 'داخلی محراب اور روشنیوں کی ترتیب',
      subtitle: 'Atmospheric Drama',
      subtitleUr: 'پہلا تاثر اور جادوئی روشنیاں',
      description:
        'Grand floral walkways, mirrored aisles, warm pin-spot table illumination, and fairy-light canopies that flatter every photograph.',
      descriptionUr:
        'خوبصورت استقبالیہ گزرگاہیں، فانوس، فیری لائٹس اور ایسی روشنی جو ہر تصویر کو یادگار بنا دے۔',
      imageId: 'floral-arch',
      span: 'lg:col-span-4',
      aspect: 'aspect-[4/5]',
    },
    {
      id: 'birthday-engagement',
      num: '05',
      title: 'Birthdays, Nikkah & Engagements',
      titleUr: 'نکاح، منگنی اور سالگرہ کی تقریبات',
      subtitle: 'Intimate Milestones',
      subtitleUr: 'خاندانی خوشیوں کے نجی لمحات',
      description:
        'Refined home or boutique venue transformations for intimate Nikkah ceremonies, Baat Pakki dinners, bridal showers, and milestone birthdays.',
      descriptionUr:
        'گھر یا بوتیک وینیو پر نکاح، بات پکی، برائیڈل شاور اور سالگرہ کی نفیس اور پُروقار سجاوٹ۔',
      imageId: 'walima-dining',
      span: 'lg:col-span-4',
      aspect: 'aspect-[4/5]',
    },
    {
      id: 'corporate-events',
      num: '06',
      title: 'Corporate Galas & Brand Launches',
      titleUr: 'کارپوریٹ ایونٹس اور برانڈ لانچ',
      subtitle: 'Executive Precision',
      subtitleUr: 'پروفیشنل معیار اور وقار',
      description:
        'Elevated stagecraft, hospitality lounges, custom branding touchpoints, and disciplined execution for executive summits and luxury launches.',
      descriptionUr:
        'اعلیٰ سطحی کارپوریٹ گالاز، برانڈ لانچ اور استقبالیہ تقریبات کے لیے منظم اور باوقار انتظامات۔',
      imageId: 'venue-after',
      span: 'lg:col-span-6',
      aspect: 'aspect-[16/10]',
    },
    {
      id: 'full-management',
      num: '07',
      title: 'Complete On-Site Event Management',
      titleUr: 'ایونٹ کے دن کی مکمل نگرانی',
      subtitle: 'Calm Execution',
      subtitleUr: 'بے فکر میزبانی کی ضمانت',
      description:
        'Dedicated floor directors, bride & groom entourage coordination, guest seating management, and seamless cueing so families simply celebrate.',
      descriptionUr:
        'ماہر فلور ڈائریکٹرز، مہمانوں کی رہنمائی اور بروقت انتظامات تاکہ آپ اور آپ کا خاندان بے فکر ہو کر خوشیاں منائیں۔',
      imageId: 'barat-stage',
      span: 'lg:col-span-6',
      aspect: 'aspect-[16/10]',
    },
  ],

  signatureStyles: [
    {
      id: 'royal-mughal',
      name: 'Royal Mughal',
      nameUr: 'شاہی مغل انداز',
      kicker: 'Heritage Opulence',
      kickerUr: 'تاریخی شاہانہ وقار',
      description:
        'Carved rose-gold jali arches, cascading ivory mogra curtains, antique brass lanterns, velvet bolster lounges, and mirrored bridal walkways rooted in subcontinental grandeur.',
      descriptionUr:
        'نقش و نگار والی گلاب سنہری محرابیں، موتیا کے پردے، پیتل کے فانوس اور مخملی نشستیں جو شاہی روایت کی یاد دلاتی ہیں۔',
      palette: ['#2A1620', '#B76E79', '#E8D5B5', '#FBF7F2'],
      imageId: 'venue-after',
    },
    {
      id: 'modern-minimal',
      name: 'Modern Minimal',
      nameUr: 'جدید نفیس انداز',
      kicker: 'Sculptural Restraint',
      kickerUr: 'سادگی میں کمالِ حسن',
      description:
        'Clean architectural monoliths, monochromatic ivory & blush florals, brushed metallic accents, linen-draped long tables, and gallery-grade warm lighting.',
      descriptionUr:
        'صاف ستھرے جیومیٹرک اسٹرکچر، ہم رنگ سفید و گلابی پھول، اور جدید آرکیٹیکچرل لائٹنگ کا حسین امتزاج۔',
      palette: ['#FBF7F2', '#E9DDD5', '#6F6262', '#B76E79'],
      imageId: 'walima-dining',
    },
    {
      id: 'floral-garden',
      name: 'Floral Garden',
      nameUr: 'پھولوں کا باغیچہ',
      kicker: 'Romantic Botanicals',
      kickerUr: 'قدرتی پھولوں کی بہار',
      description:
        'Abundant English roses, peonies, baby’s breath clouds, and lush greenery woven into soaring entrance arches and sunlit courtyard pergolas.',
      descriptionUr:
        'تازہ گلابوں، پیونیز اور سبز بیلوں سے بنے دلکش محراب اور کھلی فضا میں رومانوی باغات کا تاثر۔',
      palette: ['#F3E3DD', '#B76E79', '#5A6B5C', '#FBF7F2'],
      imageId: 'floral-arch',
    },
    {
      id: 'fairy-light-evening',
      name: 'Fairy-Light Evening',
      nameUr: 'ستاروں بھری شام',
      kicker: 'Twilight Enchantment',
      kickerUr: 'شمعوں اور روشنیوں کا جادو',
      description:
        'Canopies of warm micro-lights suspended above open-air lawns, glowing glass hurricanes, crystal candelabras, and intimate fireside seating.',
      descriptionUr:
        'کھلے آسمان تلے فیری لائٹس کی چھت، شیشے کی قندیلیں اور نیم تاریک شام میں چمکتی شمعوں کی دلکشی۔',
      palette: ['#2A1620', '#E8D5B5', '#E6B8A2', '#B76E79'],
      imageId: 'mehndi-courtyard',
    },
  ],

  portfolioItems: [
    {
      id: 'port-1',
      title: 'Rose-Gold Filigree Barat Pavilion',
      titleUr: 'گلاب سنہری بارات پویلین',
      category: 'Barat',
      categoryUr: 'بارات',
      style: 'Royal Mughal',
      styleUr: 'شاہی مغل',
      imageId: 'barat-stage',
      caption: 'Custom carved metallic archways, crystal chandeliers & mirrored aisle.',
      captionUr: 'نقش و نگار والے محراب، کرسٹل فانوس اور شیشے کی روش۔',
    },
    {
      id: 'port-2',
      title: 'Courtyard Marigold & Lantern Mehndi',
      titleUr: 'گیندے اور فانوسوں والی مہندی',
      category: 'Mehndi',
      categoryUr: 'مہندی',
      style: 'Fairy-Light Evening',
      styleUr: 'ستاروں بھری شام',
      imageId: 'mehndi-courtyard',
      caption: 'Suspended floral strands, antique brass lanterns & velvet diwan seating.',
      captionUr: 'لٹکتے پھولوں کی چادر، پیتل کے فانوس اور مخملی دیوان۔',
    },
    {
      id: 'port-3',
      title: 'Candlelit Peony Walima Banquet',
      titleUr: 'شمعوں سے روشن ولیمہ عشائیہ',
      category: 'Walima',
      categoryUr: 'ولیمہ',
      style: 'Modern Minimal',
      styleUr: 'جدید نفیس',
      imageId: 'walima-dining',
      caption: 'Champagne silk runners, brass compotes & tapered crystal candlelight.',
      captionUr: 'شیمپین سلک ٹیبل رنر اور کرسٹل شمع دان۔',
    },
    {
      id: 'port-4',
      title: 'Blush Rose & Mogra Entrance Walk',
      titleUr: 'گلاب اور موتیا کی استقبالیہ روش',
      category: 'Walima',
      categoryUr: 'ولیمہ',
      style: 'Floral Garden',
      styleUr: 'پھولوں کا باغیچہ',
      imageId: 'floral-arch',
      caption: 'Sunlit organza drapes framing an asymmetrical garden rose archway.',
      captionUr: 'اورگنزا کے پردے اور تازہ گلابوں کی محراب۔',
    },
    {
      id: 'port-5',
      title: 'Imperial Ballroom Stage Transformation',
      titleUr: 'شاہی بال روم اسٹیج ڈیزائن',
      category: 'Corporate',
      categoryUr: 'کارپوریٹ',
      style: 'Royal Mughal',
      styleUr: 'شاہی مغل',
      imageId: 'venue-after',
      caption: 'Full architectural wrap with tiered ivory roses & warm pin-spot lighting.',
      captionUr: 'مکمل ہال کی تبدیلی، سفید گلاب اور خصوصی لائٹنگ۔',
    },
    {
      id: 'port-6',
      title: 'Twilight Garden Milestone Soirée',
      titleUr: 'شامِ بہار سالگرہ اور تقریب',
      category: 'Birthdays',
      categoryUr: 'سالگرہ',
      style: 'Fairy-Light Evening',
      styleUr: 'ستاروں بھری شام',
      imageId: 'mehndi-courtyard',
      caption: 'Intimate courtyard lounges under warm canopy lights & fresh garlands.',
      captionUr: 'روشنیوں کے سائے تلے پُروقار خاندانی تقریب۔',
    },
  ],

  trustPillars: [
    {
      num: '01',
      title: 'Personal Attention',
      titleUr: 'ذاتی توجہ اور خلوص',
      description:
        'We accept a curated calendar of celebrations each season so Umaima and her senior directors remain personally invested in every sketch, flower, and cue.',
      descriptionUr:
        'ہم ہر سیزن میں محدود تقریبات قبول کرتے ہیں تاکہ امیمہ اور ان کی ٹیم ہر جزئیات پر ذاتی توجہ دے سکیں۔',
    },
    {
      num: '02',
      title: 'Custom Themes, Never Templates',
      titleUr: 'ہر تقریب کے لیے منفرد تصور',
      description:
        'Every couple and host receives an original design language built around their attire, venue proportions, and family traditions.',
      descriptionUr:
        'آپ کے ملبوسات، وینیو اور خاندانی روایات کے مطابق ہر بار بالکل نیا اور منفرد ڈیزائن تیار کیا جاتا ہے۔',
    },
    {
      num: '03',
      title: 'On-Time Precision Setup',
      titleUr: 'وقت کی پابندی اور مکمل تیاری',
      description:
        'Our fabrication, floral, and lighting crews complete structural handovers well ahead of your first guest’s arrival and portrait hour.',
      descriptionUr:
        'ہماری ٹیم مہمانوں کی آمد اور فوٹو شوٹ سے کافی پہلے اسٹیج اور تمام انتظامات مکمل کر لیتی ہے۔',
    },
    {
      num: '04',
      title: 'End-to-End Coordination',
      titleUr: 'ابتدا سے اختتام تک مکمل ذمہ داری',
      description:
        'From moodboard approvals and venue floorplans to vendor timing and bride-groom entry cues, one calm point of contact orchestrates it all.',
      descriptionUr:
        'تھیم کے انتخاب سے لے کر وینیو پلاننگ اور دلہا دلہن کی انٹری تک ہر کام ایک ہی ذمہ دار ٹیم سنبھالتی ہے۔',
    },
  ],

  packages: [
    {
      id: 'essential',
      name: 'Essential',
      nameUr: 'ایسینشل کلیکشن',
      tagline: 'Intimate & Home Celebrations',
      taglineUr: 'نجی اور گھریلو تقریبات کے لیے',
      highlighted: false,
      features: [
        'Bespoke theme & colour consultation',
        'Signature focal stage or Nikkah backdrop',
        'Coordinated entrance floral styling',
        'Ambient lighting & candle accents',
        'Dedicated on-site setup supervision',
      ],
      featuresUr: [
        'تھیم اور رنگوں کی خصوصی مشاورت',
        'نکاح یا تقریب کا دلکش مرکزی بیک ڈراپ',
        'استقبالیہ محراب اور پھولوں کی سجاوٹ',
        'نفیس روشنیوں اور شمعوں کا اہتمام',
        'تیاری کے دوران موقع پر مکمل نگرانی',
      ],
    },
    {
      id: 'signature',
      name: 'Signature',
      nameUr: 'سگنیچر کلیکشن',
      highlighted: true,
      tagline: 'Most Requested for Barat & Walima',
      taglineUr: 'بارات اور ولیمے کے لیے مقبول ترین انتخاب',
      features: [
        'Custom architectural stage & floral design',
        'Grand entrance walkway & mirrored aisle',
        'Full guest table centerpieces & styling',
        'Chandelier, fairy-light & pin-spot lighting',
        '3D layout preview & dedicated floor director',
        'Day-of timeline & vendor coordination',
      ],
      featuresUr: [
        'منفرد آرکیٹیکچرل اسٹیج اور پھولوں کی سجاوٹ',
        'شاندار استقبالیہ گزرگاہ اور شیشے کی روش',
        'مہمانوں کی تمام میزوں کی مکمل آرائش',
        'فانوس، فیری لائٹس اور فوکس لائٹنگ',
        'تھری ڈی لے آؤٹ اور خصوصی فلور ڈائریکٹر',
        'تقریب کے دن تمام وینڈرز کی مکمل ہم آہنگی',
      ],
    },
    {
      id: 'royal',
      name: 'Royal',
      nameUr: 'رائل کلیکشن',
      highlighted: false,
      tagline: 'Multi-Day Complete Wedding Curation',
      taglineUr: 'شادی کی تمام تقریبات کی مکمل شاہانہ منصوبہ بندی',
      features: [
        'Multi-event direction (Mehndi, Barat & Walima)',
        'Bespoke structural fabrication & imported florals',
        'Custom lounge furniture, rugs & brass accents',
        'Complete hospitality desk & VIP guest flow',
        'Full creative & production team on site',
        'White-glove family concierge throughout',
      ],
      featuresUr: [
        'مہندی، بارات اور ولیمے سمیت مکمل منصوبہ بندی',
        'کسٹم اسٹرکچر اور امپورٹڈ تازہ پھول',
        'شاہی لاؤنج فرنیچر، قالین اور پیتل کے فن پارے',
        'مہمانوں کے استقبال اور وی آئی پی نشستوں کا نظام',
        'مکمل تخلیقی اور پروڈکشن ٹیم کی موجودگی',
        'خاندان کے لیے مکمل نجی معاونت',
      ],
    },
  ],

  processSteps: [
    {
      num: '01',
      title: 'Private Consultation',
      titleUr: 'ابتدائی مشاورت',
      description:
        'Share your dates, venue, and vision on WhatsApp or in our studio so we understand the soul of your celebration.',
      descriptionUr:
        'واٹس ایپ یا ملاقات کے ذریعے اپنی تاریخ، وینیو اور خوابوں کی تفصیلات شیئر کریں۔',
    },
    {
      num: '02',
      title: 'Moodboard & Floorplan',
      titleUr: 'تھیم اور نقشہ سازی',
      description:
        'We craft a cohesive palette, floral recipe, architectural stage sketch, and scaled venue layout.',
      descriptionUr:
        'آپ کے ذوق کے مطابق رنگوں، پھولوں اور اسٹیج کا مکمل خاکہ اور وینیو پلان تیار کیا جاتا ہے۔',
    },
    {
      num: '03',
      title: 'Artisanal Fabrication',
      titleUr: 'ماہرانہ تیاری',
      description:
        'Our artisans build custom metalwork, source fresh blooms at dawn, and calibrate every lighting cue.',
      descriptionUr:
        'ہمارے کاریگر خصوصی اسٹرکچر تیار کرتے ہیں اور تازہ پھولوں و روشنیوں کی باریک بینی سے جانچ کرتے ہیں۔',
    },
    {
      num: '04',
      title: 'Effortless Celebration',
      titleUr: 'بے فکر اور یادگار تقریب',
      description:
        'Step into your transformed venue on schedule while our floor directors guide every entrance and moment.',
      descriptionUr:
        'وقت سے پہلے مکمل تیار وینیو میں قدم رکھیں اور اپنے پیاروں کے ساتھ ہر لمحے کا لطف اٹھائیں۔',
    },
  ],

  testimonials: [
    {
      id: 'rev-1',
      quote: '[Add real client review]',
      quoteUr: '[یہاں کلائنٹ کے حقیقی تاثرات شامل کریں]',
      clientLabel: '[Client Name · Event Type]',
      clientLabelUr: '[کلائنٹ کا نام · تقریب کی نوعیت]',
    },
    {
      id: 'rev-2',
      quote: '[Add real client review]',
      quoteUr: '[یہاں کلائنٹ کے حقیقی تاثرات شامل کریں]',
      clientLabel: '[Client Name · Event Type]',
      clientLabelUr: '[کلائنٹ کا نام · تقریب کی نوعیت]',
    },
    {
      id: 'rev-3',
      quote: '[Add real client review]',
      quoteUr: '[یہاں کلائنٹ کے حقیقی تاثرات شامل کریں]',
      clientLabel: '[Client Name · Event Type]',
      clientLabelUr: '[کلائنٹ کا نام · تقریب کی نوعیت]',
    },
  ],

  faqs: [
    {
      q: 'How far in advance should we reserve Events By Umaima?',
      qUr: 'ہمیں تقریب سے کتنا عرصہ پہلے بکنگ کروانی چاہیے؟',
      a: 'We recommend reaching out 4 to 8 months ahead for peak winter and spring wedding dates. For intimate Nikkah ceremonies, birthdays, or shorter timelines, message us directly on WhatsApp to check studio availability.',
      aUr: 'شادی کے مصروف سیزن کے لیے 4 سے 8 ماہ پہلے رابطہ کرنا بہتر ہے، تاہم نکاح یا مختصر وقت کی تقریبات کے لیے آپ واٹس ایپ پر دستیابی معلوم کر سکتے ہیں۔',
    },
    {
      q: 'Which venues do you work with?',
      qUr: 'آپ کن وینیوز یا شادی ہالز میں کام کرتے ہیں؟',
      a: 'Our team designs across all premier marquees, five-star hotel ballrooms, heritage courtyards, and private farmhouses or residences in [CITY] and surrounding areas.',
      aUr: 'ہم شہر کے تمام بڑے مارکیز، فائیو اسٹار ہوٹل بال رومز، فارم ہاؤسز اور نجی گھروں میں سجاوٹ و انتظامات کرتے ہیں۔',
    },
    {
      q: 'Can we request a custom theme or colour palette?',
      qUr: 'کیا ہم اپنی مرضی کا تھیم اور رنگ منتخب کر سکتے ہیں؟',
      a: 'Absolutely. Every design begins from scratch around your bridal or formal attire, venue architecture, and personal aesthetic—never recycled package templates.',
      aUr: 'جی بالکل، ہر ایونٹ کا ڈیزائن آپ کے لباس، وینیو اور ذاتی پسند کے مطابق بالکل نئے سرے سے تیار کیا جاتا ہے۔',
    },
    {
      q: 'Do you travel outside [CITY] for destination celebrations?',
      qUr: 'کیا آپ دوسرے شہروں میں ڈیسٹینیشن ویڈنگز کے لیے سفر کرتے ہیں؟',
      a: 'Yes. Our creative direction, floral stylists, and production leads travel nationwide across Pakistan for destination weddings and multi-day family celebrations.',
      aUr: 'جی ہاں، ہماری تخلیقی اور پروڈکشن ٹیم پاکستان بھر میں ڈیسٹینیشن ویڈنگز اور خاندانی تقریبات کے لیے خدمات فراہم کرتی ہے۔',
    },
    {
      q: 'How do bookings and payment milestones work?',
      qUr: 'بکنگ اور ادائیگی کا طریقہ کار کیا ہے؟',
      a: 'Once we align on your moodboard and scope via WhatsApp or consultation, dates are reserved with a booking retainer, followed by clear staged milestones prior to event week.',
      aUr: 'تھیم اور تفصیلات طے ہونے کے بعد ایڈوانس بکنگ کے ذریعے تاریخ محفوظ کی جاتی ہے، اور بقیہ ادائیگی واضح مراحل میں تقریب سے قبل مکمل ہوتی ہے۔',
    },
  ],

  socialTiles: [
    {
      id: 'soc-1',
      imageId: 'floral-arch',
      label: 'Entrance Florals',
      labelUr: 'استقبالیہ پھول',
      caption: 'Blush roses & hand-strung mogra',
      captionUr: 'گلابی گلاب اور موتیا کی لڑیاں',
    },
    {
      id: 'soc-2',
      imageId: 'barat-stage',
      label: 'Barat Stage',
      labelUr: 'بارات اسٹیج',
      caption: 'Rose-gold filigree & crystal glow',
      captionUr: 'گلاب سنہری محراب اور فانوس',
    },
    {
      id: 'soc-3',
      imageId: 'mehndi-courtyard',
      label: 'Mehndi Night',
      labelUr: 'مہندی کی شام',
      caption: 'Marigolds under twilight canopies',
      captionUr: 'گیندے کے پھول اور روشنیاں',
    },
    {
      id: 'soc-4',
      imageId: 'walima-dining',
      label: 'Walima Tablescape',
      labelUr: 'ولیمہ ٹیبل سیٹنگ',
      caption: 'Candlelight, peonies & silk',
      captionUr: 'شمعیں، پیونیز اور ریشم',
    },
    {
      id: 'soc-5',
      imageId: 'venue-after',
      label: 'Royal Ballroom',
      labelUr: 'شاہی بال روم',
      caption: 'Architectural stage transformation',
      captionUr: 'مکمل ہال کی تبدیلی',
    },
  ],
};

export function getImageById(id: string): ImageAsset {
  return (
    SITE_CONFIG.images.find((img) => img.id === id) ?? SITE_CONFIG.images[0]
  );
}
