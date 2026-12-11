export interface ServiceItem {
  id: string;
  confirmed: boolean;
  titleEn: string;
  titleUr: string;
  descEn: string;
  descUr: string;
  detailEn: string;
  detailUr: string;
  image: string;
  imagePosition?: string;
  whatsappContextKey: string;
}

export interface FloralCollectionItem {
  id: string;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  descEn: string;
  descUr: string;
  paletteNoteEn: string;
  paletteNoteUr: string;
  image: string;
  imagePosition?: string;
}

export interface PortfolioItem {
  id: string;
  category:
    | 'Weddings'
    | 'Floral Arrangements'
    | 'Stage Decoration'
    | 'Mehndi'
    | 'Nikkah'
    | 'Engagement'
    | 'Birthdays'
    | 'Reception'
    | 'Other Events';
  titleEn: string;
  titleUr: string;
  captionEn: string;
  captionUr: string;
  image: string;
  imagePosition?: string;
  aspect?: 'tall' | 'wide' | 'square';
}

export interface PackageItem {
  id: string;
  confirmed: boolean;
  nameEn: string;
  nameUr: string;
  descEn: string;
  descUr: string;
  inclusionsEn: string[];
  inclusionsUr: string[];
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  eventType: string;
  rating: number;
  review: string;
}

export interface FAQItem {
  id: string;
  questionEn: string;
  questionUr: string;
  answerEn: string;
  answerUr: string;
}

// Generated visual reference assets
export const IMAGES = {
  heroStage: '/src/assets/images/hero_floral_stage_1796985626871.jpg',
  nikkahPavilion: '/src/assets/images/hero_nikkah_floral_1796985627685.jpg',
  receptionTable: '/src/assets/images/hero_floral_centerpiece_1796985627284.jpg',
  mehndiLounge: '/src/assets/images/mehndi_floral_decor_1796985627167.jpg',
  bridalBouquet: '/src/assets/images/bridal_bouquet_detail_1796985627548.jpg',
  emptyVenue: '/src/assets/images/empty_venue_before_1796985627750.jpg',
} as const;

export const BUSINESS_CONFIG = {
  businessName: 'Eman Flowers',
  businessNameUr: 'ایمان فلاورز',
  categoryEn: 'Event Planner · Floral Decoration · Event Styling',
  categoryUr: 'ایونٹ پلانر · پھولوں کی سجاوٹ · ایونٹ اسٹائلنگ',
  taglineEn: 'FLOWERS · EVENTS · BEAUTIFUL MOMENTS',
  taglineUr: 'پھول · تقریبات · خوبصورت لمحات',
  displayPhone: '0320 0000572',
  whatsappNumber: '92320000572',
  whatsappDisplay: '+92 320 0000572',
  whatsappUrl: 'https://wa.me/92320000572',
  callUrl: 'tel:+92320000572',

  // Owner-editable fields — leave empty until confirmed by owner
  city: '',
  completeAddress: '',
  serviceAreas: [] as string[],
  googleMapsEmbedUrl: '',
  email: '',
  workingHours: '',
  yearsOfExperience: '',
  socialLinks: {
    instagram: '',
    facebook: '',
    tiktok: '',
  },

  heroSlides: [
    {
      image: IMAGES.heroStage,
      altEn: 'Luxury floral wedding stage styled in warm ivory and antique gold',
      altUr: 'آئیوری اور قدیم سنہری رنگ میں سجایا گیا خوبصورت شادی اسٹیج',
    },
    {
      image: IMAGES.nikkahPavilion,
      altEn: 'Serene Nikkah ceremony pavilion adorned with white orchids and fresh jasmine garlands',
      altUr: 'سفید آرکڈز اور تازہ موتیا کے پھولوں سے سجایا گیا نکاح پویلین',
    },
    {
      image: IMAGES.receptionTable,
      altEn: 'Elevated antique gold floral centerpiece with ivory peonies and taper candles',
      altUr: 'استقبالیہ میز پر سنہری اسٹینڈ اور آئیوری پھولوں کی دلکش آرائش',
    },
  ],

  services: [
    {
      id: 'wedding-floral-decoration',
      confirmed: true,
      titleEn: 'Wedding Floral Decoration',
      titleUr: 'شادی کی پھولوں والی سجاوٹ',
      descEn: 'Thoughtful fresh floral installations tailored to elevate your ceremony and celebration spaces.',
      descUr: 'آپ کی شادی کی تقریبات کے لیے تازہ پھولوں کی دلکش اور نفیس آرائش۔',
      detailEn: 'Bespoke fresh flower styling designed around your venue proportions, color harmony, and wedding moments.',
      detailUr: 'آپ کے وینیو، رنگوں کے انتخاب اور تقریب کی نوعیت کے مطابق تازہ پھولوں کی خصوصی سجاوٹ۔',
      image: IMAGES.heroStage,
      imagePosition: 'center center',
      whatsappContextKey: 'wedding-decoration',
    },
    {
      id: 'wedding-stage-styling',
      confirmed: true,
      titleEn: 'Wedding Stage Styling',
      titleUr: 'ویڈنگ اسٹیج اسٹائلنگ',
      descEn: 'Architectural backdrops, draped fabrics, and layered floral compositions for a timeless focal stage.',
      descUr: 'خوبصورت بیک ڈراپس، نفیس کپڑوں اور پھولوں کی تہوں کے ساتھ یادگار ویڈنگ اسٹیج۔',
      detailEn: 'Balanced stage framing with curated seating, soft lighting, and lush floral cascades.',
      detailUr: 'متوازن اسٹیج فریم، آرام دہ نشستوں، مدھم روشنی اور پھولوں کی خوبصورت آرائش کا امتزاج۔',
      image: IMAGES.heroStage,
      imagePosition: 'center 35%',
      whatsappContextKey: 'wedding-stage',
    },
    {
      id: 'fresh-flower-arrangements',
      confirmed: true,
      titleEn: 'Fresh Flower Arrangements',
      titleUr: 'تازہ پھولوں کی آرائش',
      descEn: 'Hand-composed arrangements crafted with seasonal blooms, refined foliage, and balanced proportions.',
      descUr: 'موسمی تازہ پھولوں اور خوشنما پتوں سے تیار کردہ نفیس اور متوازن گلدستے۔',
      detailEn: 'Ideal for welcoming lounges, family gatherings, gifting tables, and centerpiece accents.',
      detailUr: 'خوش آمدید لاؤنج، خاندانی تقریبات اور میزوں کی خوبصورتی بڑھانے کے لیے بہترین۔',
      image: IMAGES.bridalBouquet,
      imagePosition: 'center center',
      whatsappContextKey: 'floral-arrangements',
    },
    {
      id: 'bridal-stage-decoration',
      confirmed: true,
      titleEn: 'Bridal Stage Decoration',
      titleUr: 'برائیڈل اسٹیج ڈیکوریشن',
      descEn: 'Soft romantic floral framing designed to complement the bride and groom seating area.',
      descUr: 'دلہا دلہن کی نشست کو نمایاں کرنے کے لیے نرم اور رومانوی پھولوں کی سجاوٹ۔',
      detailEn: 'Delicate florals, warm candlelight, and tailored textures that photograph beautifully from every angle.',
      detailUr: 'نازک پھول، موم بتیوں کی مدھم روشنی اور ہر زاویے سے خوبصورت نظر آنے والی آرائش۔',
      image: IMAGES.nikkahPavilion,
      imagePosition: 'center center',
      whatsappContextKey: 'wedding-stage',
    },
    {
      id: 'mehndi-decoration',
      confirmed: true,
      titleEn: 'Mehndi Decoration',
      titleUr: 'مہندی کی سجاوٹ',
      descEn: 'Warm, celebratory floral lounges with jasmine strands, marigolds, and brass lantern accents.',
      descUr: 'موتیا کی لڑیوں، گیندے کے پھولوں اور پیتل کے فانوسوں کے ساتھ مہندی کی پرمسرت سجاوٹ۔',
      detailEn: 'Inviting floor cushions, woven accents, and layered floral backdrops crafted for joyful evenings.',
      detailUr: 'خوشگوار شام کے لیے روایتی نشستیں اور پھولوں سے سجا دلکش ماحول۔',
      image: IMAGES.mehndiLounge,
      imagePosition: 'center center',
      whatsappContextKey: 'mehndi-decoration',
    },
    {
      id: 'mayun-decoration',
      confirmed: true,
      titleEn: 'Mayun Decoration',
      titleUr: 'مایوں کی سجاوٹ',
      descEn: 'Graceful daytime and evening setups blending traditional warmth with fresh floral elegance.',
      descUr: 'روایتی گرمجوشی اور تازہ پھولوں کی نفاست سے آراستہ مایوں کی تقریب۔',
      detailEn: 'Tasteful floral garlands, cozy seating vignettes, and soft warm accents for intimate family rituals.',
      detailUr: 'خاندانی رسومات کے لیے نفیس پھولوں کے ہار اور آرام دہ نشستوں کی خوبصورت ترتیب۔',
      image: IMAGES.mehndiLounge,
      imagePosition: 'left center',
      whatsappContextKey: 'mehndi-decoration',
    },
    {
      id: 'nikkah-decoration',
      confirmed: true,
      titleEn: 'Nikkah Decoration',
      titleUr: 'نکاح کی سجاوٹ',
      descEn: 'Serene ivory and white floral styling with hanging jasmine strands and graceful partitioning.',
      descUr: 'سفید پھولوں اور موتیا کے پردوں کے ساتھ نکاح کی باوقار اور پرسکون سجاوٹ۔',
      detailEn: 'Quiet sophistication tailored for daytime or evening Nikkah ceremonies with clean architectural lines.',
      detailUr: 'دن یا شام کے نکاح کے لیے سادہ، باوقار اور نفاست سے بھرپور پھولوں کی آرائش۔',
      image: IMAGES.nikkahPavilion,
      imagePosition: 'center top',
      whatsappContextKey: 'nikkah-decoration',
    },
    {
      id: 'engagement-decoration',
      confirmed: true,
      titleEn: 'Engagement Decoration',
      titleUr: 'منگنی کی سجاوٹ',
      descEn: 'Refined floral arches, bespoke seating corners, and thoughtful details for your milestone announcement.',
      descUr: 'آپ کی منگنی کی خوشی کو خاص بنانے کے لیے نفیس پھولوں کی محراب اور دلکش سیٹ اپ۔',
      detailEn: 'Customizable palettes ranging from ivory classics to soft garden-inspired tones.',
      detailUr: 'کلاسک سفید سے لے کر باغیچے کے قدرتی رنگوں تک آپ کی پسند کے مطابق سجاوٹ۔',
      image: IMAGES.heroStage,
      imagePosition: 'right center',
      whatsappContextKey: 'engagement-decoration',
    },
    {
      id: 'birthday-decoration',
      confirmed: true,
      titleEn: 'Birthday Decoration',
      titleUr: 'سالگرہ کی سجاوٹ',
      descEn: 'Elevated floral backdrops, styled dessert tables, and curated accents for memorable milestone birthdays.',
      descUr: 'سالگرہ کی تقریبات کے لیے خوبصورت پھولوں کا بیک ڈراپ اور میز کی خصوصی آرائش۔',
      detailEn: 'Thoughtful table styling and photo-ready floral compositions tailored for intimate or grand gatherings.',
      detailUr: 'مختصر یا بڑی سالگرہ کی تقریب کے لیے نفیس پھولوں اور میزوں کی مکمل سجاوٹ۔',
      image: IMAGES.receptionTable,
      imagePosition: 'center center',
      whatsappContextKey: 'birthday-decoration',
    },
    {
      id: 'floral-entrance-decoration',
      confirmed: true,
      titleEn: 'Floral Entrance Decoration',
      titleUr: 'پھولوں والا استقبالیہ راستہ',
      descEn: 'Welcoming floral arches and walkway arrangements that set the tone from the very first step.',
      descUr: 'تقریب کے آغاز سے ہی خوبصورتی کا احساس دلانے والے پھولوں کے دروازے اور راستے۔',
      detailEn: 'Lush pillar arrangements, petal-lined walkways, and candlelit entry framing.',
      detailUr: 'پھولوں سے سجے ستون اور موم بتیوں سے روشن خوش آمدید راستہ۔',
      image: IMAGES.nikkahPavilion,
      imagePosition: 'left center',
      whatsappContextKey: 'floral-arrangements',
    },
    {
      id: 'reception-styling',
      confirmed: true,
      titleEn: 'Reception Styling',
      titleUr: 'ولیمہ اور استقبالیہ اسٹائلنگ',
      descEn: 'Cohesive venue styling uniting stage architecture, dining tables, and ambient evening lighting.',
      descUr: 'اسٹیج، کھانے کی میزوں اور روشنیوں کے حسین امتزاج کے ساتھ ولیمے کی مکمل سجاوٹ۔',
      detailEn: 'Designed for formal receptions with tall centerpieces, crisp linens, and warm candlelight.',
      detailUr: 'باوقار استقبالیہ کے لیے بلند گلدستے، نفیس دسترخوان اور موم بتیوں کی دلکش روشنی۔',
      image: IMAGES.receptionTable,
      imagePosition: 'center top',
      whatsappContextKey: 'reception-styling',
    },
    {
      id: 'customized-event-decoration',
      confirmed: true,
      titleEn: 'Customized Event Decoration',
      titleUr: 'حسبِ منشا ایونٹ ڈیکوریشن',
      descEn: 'Bespoke event concepts built from your vision, inspiration references, and venue architecture.',
      descUr: 'آپ کے تخیل، پسندیدہ تصاویر اور وینیو کے مطابق مکمل طور پر منفرد سجاوٹ۔',
      detailEn: 'Collaborative concept planning where every floral texture and structural detail is tailored to you.',
      detailUr: 'آپ کی خواہش کے مطابق ہر پھول، رنگ اور سجاوٹ کی تفصیل کی خصوصی منصوبہ بندی۔',
      image: IMAGES.heroStage,
      imagePosition: 'left center',
      whatsappContextKey: 'custom-event',
    },
    {
      id: 'flower-bouquets',
      confirmed: true,
      titleEn: 'Flower Bouquets',
      titleUr: 'پھولوں کے گلدستے',
      descEn: 'Hand-tied bridal and gifting bouquets finished with delicate silk ribbons and seasonal stems.',
      descUr: 'ریشمی ربن اور تازہ موسمی پھولوں سے ہاتھ سے تیار کردہ دلہن اور تحفے کے گلدستے۔',
      detailEn: 'Crafted fresh to order for brides, bridesmaids, and meaningful personal gifting.',
      detailUr: 'دلہن اور خاص مواقع پر تحفہ دینے کے لیے تازہ پھولوں سے خصوصی طور پر تیار کردہ۔',
      image: IMAGES.bridalBouquet,
      imagePosition: 'center 40%',
      whatsappContextKey: 'floral-arrangements',
    },
    {
      id: 'table-floral-styling',
      confirmed: true,
      titleEn: 'Table Floral Styling',
      titleUr: 'میزوں کی پھولوں والی سجاوٹ',
      descEn: 'Elevated centerpieces, low floral runners, and taper candle pairings for refined dining.',
      descUr: 'بلند گلدستوں، پھولوں کی بیلوں اور موم بتیوں کے ساتھ کھانے کی میزوں کی نفیس آرائش۔',
      detailEn: 'Proportionally scaled to preserve guest conversation while filling the room with natural beauty.',
      detailUr: 'ایسی متوازن سجاوٹ جو مہمانوں کی گفتگو میں رکاوٹ نہ بنے اور ہال کی خوبصورتی میں اضافہ کرے۔',
      image: IMAGES.receptionTable,
      imagePosition: 'center bottom',
      whatsappContextKey: 'reception-styling',
    },
  ] as ServiceItem[],

  collections: [
    {
      id: 'classic-white-elegance',
      titleEn: 'Classic White Elegance',
      titleUr: 'کلاسک سفید نفاست',
      subtitleEn: 'Ivory Roses · White Orchids · Brushed Gold',
      subtitleUr: 'آئیوری گلاب · سفید آرکڈز · سنہری فریم',
      descEn: 'Timeless monochromatic white and cream florals paired with clean antique-gold accents for formal Nikkah and reception settings.',
      descUr: 'نکاح اور استقبالیہ کی باوقار تقریبات کے لیے سفید اور کریم پھولوں کے ساتھ سنہری آرائش کا لازوال انداز۔',
      paletteNoteEn: 'Styling direction · Customizable to your event',
      paletteNoteUr: 'اسٹائلنگ کا انداز · آپ کی تقریب کے مطابق قابلِ ترتیب',
      image: IMAGES.nikkahPavilion,
      imagePosition: 'center center',
    },
    {
      id: 'romantic-floral-styling',
      titleEn: 'Romantic Floral Styling',
      titleUr: 'رومانوی پھولوں کی اسٹائلنگ',
      subtitleEn: 'Garden Roses · Draped Silk · Candlelight',
      subtitleUr: 'گارڈن روزز · ریشمی پردے · موم بتیوں کی روشنی',
      descEn: 'Abundant cascading blooms, flowing ivory drapery, and glowing pillar candles crafted for warm evening celebrations.',
      descUr: 'شام کی تقریبات کے لیے گھنے پھولوں کی آرائش، لہرانے والے پردے اور موم بتیوں کی مدھم روشنی۔',
      paletteNoteEn: 'Styling direction · Customizable to your event',
      paletteNoteUr: 'اسٹائلنگ کا انداز · آپ کی تقریب کے مطابق قابلِ ترتیب',
      image: IMAGES.heroStage,
      imagePosition: 'center center',
    },
    {
      id: 'garden-inspired-arrangements',
      titleEn: 'Garden-Inspired Arrangements',
      titleUr: 'باغیچے کے انداز کی آرائش',
      subtitleEn: 'Peonies · Eucalyptus · Organic Foliage',
      subtitleUr: 'پیونیز · یوکلپٹس · قدرتی ہریالی',
      descEn: 'Airy, textured floral compositions blending lush greenery, soft ranunculus, and natural movement.',
      descUr: 'قدرتی ہریالی، تازہ کلیوں اور ہلکے پھلکے پھولوں کا دلکش اور تازگی بخش امتزاج۔',
      paletteNoteEn: 'Styling direction · Customizable to your event',
      paletteNoteUr: 'اسٹائلنگ کا انداز · آپ کی تقریب کے مطابق قابلِ ترتیب',
      image: IMAGES.receptionTable,
      imagePosition: 'center center',
    },
    {
      id: 'modern-minimal-florals',
      titleEn: 'Modern Minimal Florals',
      titleUr: 'جدید سادہ پھولوں کی سجاوٹ',
      subtitleEn: 'Sculptural Stems · Clean Lines · Refined Restraint',
      subtitleUr: 'نفیس تناسب · سادہ خطوط · باوقار انداز',
      descEn: 'Intentional negative space, architectural framing, and carefully selected statement stems for contemporary gatherings.',
      descUr: 'جدید تقریبات کے لیے صاف خطوط، متوازن فضا اور منتخب نمایاں پھولوں کی دلکش ترتیب۔',
      paletteNoteEn: 'Styling direction · Customizable to your event',
      paletteNoteUr: 'اسٹائلنگ کا انداز · آپ کی تقریب کے مطابق قابلِ ترتیب',
      image: IMAGES.bridalBouquet,
      imagePosition: 'center center',
    },
  ] as FloralCollectionItem[],

  portfolioCategories: [
    'All',
    'Weddings',
    'Floral Arrangements',
    'Stage Decoration',
    'Mehndi',
    'Nikkah',
    'Engagement',
    'Birthdays',
    'Reception',
    'Other Events',
  ] as const,

  // Visual reference gallery — note to user that stock/concept photographs represent styling direction
  portfolioItems: [
    {
      id: 'p-1',
      category: 'Stage Decoration',
      titleEn: 'Ivory & Gold Archway Stage',
      titleUr: 'آئیوری اور سنہری محراب اسٹیج',
      captionEn: 'Layered ivory roses and draped silk framing · Visual styling reference',
      captionUr: 'آئیوری گلابوں اور ریشمی پردوں کی آرائش · اسٹائلنگ ریفرنس',
      image: IMAGES.heroStage,
      imagePosition: 'center center',
      aspect: 'wide',
    },
    {
      id: 'p-2',
      category: 'Nikkah',
      titleEn: 'Daylight Jasmine Nikkah Pavilion',
      titleUr: 'موتیا اور سفید پھولوں کا نکاح پویلین',
      captionEn: 'Fresh mogra curtains and white orchids · Visual styling reference',
      captionUr: 'تازہ موتیا کی لڑیاں اور سفید آرکڈز · اسٹائلنگ ریفرنس',
      image: IMAGES.nikkahPavilion,
      imagePosition: 'center center',
      aspect: 'tall',
    },
    {
      id: 'p-3',
      category: 'Reception',
      titleEn: 'Candlelit Banquet Centerpiece',
      titleUr: 'استقبالیہ میز اور شمع دان آرائش',
      captionEn: 'Elevated antique brass stand with peonies · Visual styling reference',
      captionUr: 'بلند سنہری اسٹینڈ اور پیونی پھول · اسٹائلنگ ریفرنس',
      image: IMAGES.receptionTable,
      imagePosition: 'center center',
      aspect: 'wide',
    },
    {
      id: 'p-4',
      category: 'Mehndi',
      titleEn: 'Lantern & Marigold Lounge',
      titleUr: 'فانوس اور پھولوں کا مہندی لاؤنج',
      captionEn: 'Evening seating vignette with hanging jasmine · Visual styling reference',
      captionUr: 'پیتل کے فانوس اور موتیا کی آرائش · اسٹائلنگ ریفرنس',
      image: IMAGES.mehndiLounge,
      imagePosition: 'center center',
      aspect: 'square',
    },
    {
      id: 'p-5',
      category: 'Floral Arrangements',
      titleEn: 'Hand-Tied Bridal Bouquet',
      titleUr: 'دلہن کا ہاتھ سے تیار کردہ گلدستہ',
      captionEn: 'Ivory garden roses, sweet peas, and raw silk · Visual styling reference',
      captionUr: 'آئیوری گلاب، سویٹ پیز اور ریشمی ربن · اسٹائلنگ ریفرنس',
      image: IMAGES.bridalBouquet,
      imagePosition: 'center center',
      aspect: 'tall',
    },
    {
      id: 'p-6',
      category: 'Weddings',
      titleEn: 'Warm Candlelight Stage Approach',
      titleUr: 'موم بتیوں سے سجا شادی کا اسٹیج',
      captionEn: 'Pillar candles and petal-lined steps · Visual styling reference',
      captionUr: 'ستون موم بتیاں اور پھولوں کی پتیاں · اسٹائلنگ ریفرنس',
      image: IMAGES.heroStage,
      imagePosition: 'center bottom',
      aspect: 'square',
    },
    {
      id: 'p-7',
      category: 'Engagement',
      titleEn: 'Intimate Orchid Framing',
      titleUr: 'منگنی کے لیے آرکڈز کی سجاوٹ',
      captionEn: 'Soft neutral floral backdrop · Visual styling reference',
      captionUr: 'نرم اور نفیس پھولوں کا بیک ڈراپ · اسٹائلنگ ریفرنس',
      image: IMAGES.nikkahPavilion,
      imagePosition: 'right center',
      aspect: 'square',
    },
    {
      id: 'p-8',
      category: 'Birthdays',
      titleEn: 'Styled Celebration Dining Table',
      titleUr: 'سالگرہ کی خصوصی میز کی سجاوٹ',
      captionEn: 'Ribbon-tied menus and floral accents · Visual styling reference',
      captionUr: 'نفیس ربن اور پھولوں کے گلدستے · اسٹائلنگ ریفرنس',
      image: IMAGES.receptionTable,
      imagePosition: 'center bottom',
      aspect: 'wide',
    },
    {
      id: 'p-9',
      category: 'Other Events',
      titleEn: 'Evening Courtyard Lanterns',
      titleUr: 'تقریب کے لیے شام کی روشنی اور پھول',
      captionEn: 'Warm floral hospitality setting · Visual styling reference',
      captionUr: 'مہمان نوازی کے لیے پُروقار ماحول · اسٹائلنگ ریفرنس',
      image: IMAGES.mehndiLounge,
      imagePosition: 'right center',
      aspect: 'square',
    },
  ] as PortfolioItem[],

  detailShowcase: [
    {
      id: 'd-1',
      titleEn: 'Hand-Tied Bridal Bouquets',
      titleUr: 'ہاتھ سے بنے دلہن کے گلدستے',
      captionEn: 'Garden roses, ranunculus, and trailing silk ribbon.',
      captionUr: 'گارڈن روزز، ریننکولس اور ریشمی ربن کی نفاست۔',
      image: IMAGES.bridalBouquet,
      imagePosition: 'center center',
    },
    {
      id: 'd-2',
      titleEn: 'Elevated Table Centerpieces',
      titleUr: 'میزوں کے بلند گلدستے',
      captionEn: 'Balanced height, warm taper candles, and organic movement.',
      captionUr: 'متوازن بلندی، موم بتیاں اور قدرتی پھولوں کی ترتیب۔',
      image: IMAGES.receptionTable,
      imagePosition: 'center 25%',
    },
    {
      id: 'd-3',
      titleEn: 'Hanging Jasmine & Orchid Installations',
      titleUr: 'موتیا اور آرکڈز کی آرائش',
      captionEn: 'Delicate overhead floral strands that soften daylight.',
      captionUr: 'روشنی کو نرم کرتی ہوئی پھولوں کی لٹکتی لڑیاں۔',
      image: IMAGES.nikkahPavilion,
      imagePosition: 'center 20%',
    },
    {
      id: 'd-4',
      titleEn: 'Candlelit Stage Approaches',
      titleUr: 'اسٹیج کے روشن راستے',
      captionEn: 'Layered petals and warm glass cylinder candles.',
      captionUr: 'پھولوں کی پتیوں اور شیشے کے فانوسوں کا حسین امتزاج۔',
      image: IMAGES.heroStage,
      imagePosition: 'center 75%',
    },
  ],

  beforeAfter: {
    beforeImage: IMAGES.emptyVenue,
    beforeAltEn: 'Undecorated neutral banquet hall interior before floral styling',
    beforeAltUr: 'پھولوں کی سجاوٹ سے پہلے سادہ اور خالی ایونٹ ہال',
    afterImage: IMAGES.heroStage,
    afterAltEn: 'Fully styled luxury wedding floral stage with ivory roses and warm candlelight',
    afterAltUr: 'پھولوں اور روشنیوں سے سجایا گیا خوبصورت شادی ہال',
  },

  whyChooseUs: [
    {
      id: 'w-1',
      icon: 'flower',
      titleEn: 'Thoughtful Floral Styling',
      titleUr: 'سوچ سمجھ کر کی گئی پھولوں کی سجاوٹ',
      descEn: 'Every bloom and foliage stem is placed with attention to balance, tone, and venue lighting.',
      descUr: 'ہر پھول اور پتے کو وینیو کی روشنی اور توازن کے مطابق سجایا جاتا ہے۔',
    },
    {
      id: 'w-2',
      icon: 'compass',
      titleEn: 'Personalized Event Concepts',
      titleUr: 'ذاتی پسند کے مطابق ایونٹ تصورات',
      descEn: 'Concepts are shaped around your occasion, cultural traditions, and aesthetic preferences.',
      descUr: 'تقریب کی نوعیت، روایات اور آپ کی ذاتی پسند کے عین مطابق ڈیزائن۔',
    },
    {
      id: 'w-3',
      icon: 'eye',
      titleEn: 'Attention to Detail',
      titleUr: 'باریک بینی اور نفاست',
      descEn: 'From ribbon finishes to candle spacing, small refinements define the overall atmosphere.',
      descUr: 'ربن کے انتخاب سے لے کر موم بتیوں کی ترتیب تک ہر چھوٹی تفصیل کا خیال۔',
    },
    {
      id: 'w-4',
      icon: 'layers',
      titleEn: 'Elegant Decoration Ideas',
      titleUr: 'باوقار سجاوٹ کے منفرد خیالات',
      descEn: 'Refined floral compositions that age gracefully in photographs and in memory.',
      descUr: 'ایسی نفیس آرائش جو تصاویر اور یادوں دونوں میں ہمیشہ خوبصورت رہے۔',
    },
    {
      id: 'w-5',
      icon: 'sliders',
      titleEn: 'Customized Arrangements',
      titleUr: 'حسبِ ضرورت پھولوں کی ترتیب',
      descEn: 'Flexible decoration scopes tailored to intimate home gatherings or grand halls.',
      descUr: 'گھر کی مختصر تقریبات سے لے کر بڑے ہالز تک آپ کی ضرورت کے مطابق سجاوٹ۔',
    },
    {
      id: 'w-6',
      icon: 'message',
      titleEn: 'Customer-Focused Communication',
      titleUr: 'تعاون پر مبنی اور واضح رابطہ',
      descEn: 'Direct, attentive WhatsApp coordination from your very first inquiry to event day.',
      descUr: 'پہلی بات چیت سے لے کر تقریب کے دن تک واٹس ایپ پر براہِ راست اور توجہ بھرا رابطہ۔',
    },
  ],

  howItWorks: [
    {
      step: '01',
      titleEn: 'Share Your Occasion',
      titleUr: 'اپنی تقریب کی تفصیل بتائیں',
      descEn: 'Tell us your event type, preferred date, venue setting, and initial ideas on WhatsApp or via our planner.',
      descUr: 'واٹس ایپ یا ایونٹ پلانر کے ذریعے اپنی تقریب کی نوعیت، تاریخ اور بنیادی خیالات شیئر کریں۔',
    },
    {
      step: '02',
      titleEn: 'Discuss Your Ideas',
      titleUr: 'اپنے خیالات پر گفتگو کریں',
      descEn: 'Review floral styles, color palettes, inspiration photos, and decoration scope together.',
      descUr: 'پھولوں کے انداز، رنگوں، پسندیدہ تصاویر اور سجاوٹ کے دائرہ کار پر باہمی مشاورت کریں۔',
    },
    {
      step: '03',
      titleEn: 'Finalize Your Design',
      titleUr: 'اپنا ڈیزائن حتمی شکل دیں',
      descEn: 'Confirm the selected floral arrangements, venue layout details, and agreed quotation.',
      descUr: 'منتخب پھولوں کی سجاوٹ، وینیو کی تفصیلات اور باہمی طے شدہ کوٹیشن کی تصدیق کریں۔',
    },
    {
      step: '04',
      titleEn: 'Enjoy Your Special Day',
      titleUr: 'اپنے خاص دن سے لطف اٹھائیں',
      descEn: 'Arrive to a thoughtfully prepared floral space crafted for your celebration and loved ones.',
      descUr: 'اپنے پیاروں کے ساتھ خوبصورتی سے سجائی گئی تقریب میں یادگار لمحات کا استقبال کریں۔',
    },
  ],

  packages: [
    {
      id: 'essential-florals',
      confirmed: true,
      nameEn: 'Essential Florals',
      nameUr: 'بنیادی پھولوں کی سجاوٹ',
      descEn: 'Focused floral accents suited for intimate ceremonies, home gatherings, or single-focal setups.',
      descUr: 'گھر کی مختصر تقریبات، نکاح یا سادہ اور نفیس سیٹ اپ کے لیے موزوں انتخاب۔',
      inclusionsEn: [
        'Primary floral backdrop or focal seating arrangement',
        'Coordinated fresh flower accents',
        'Custom color palette discussion',
        'Direct WhatsApp design consultation',
      ],
      inclusionsUr: [
        'مرکزی پھولوں کا بیک ڈراپ یا نشست کی سجاوٹ',
        'ہم آہنگ تازہ پھولوں کے گلدستے',
        'پسندیدہ رنگوں کے انتخاب پر مشاورت',
        'واٹس ایپ کے ذریعے براہِ راست رابطہ',
      ],
    },
    {
      id: 'signature-celebration',
      confirmed: true,
      nameEn: 'Signature Celebration',
      nameUr: 'سگنیچر سیلیبریشن',
      descEn: 'Balanced floral decoration uniting stage styling, entrance framing, and guest table florals.',
      descUr: 'اسٹیج، استقبالیہ راستے اور مہمانوں کی میزوں کی متوازن اور دلکش سجاوٹ۔',
      inclusionsEn: [
        'Styled main stage or ceremony pavilion',
        'Welcoming floral entrance framing',
        'Curated guest table centerpieces',
        'Coordinated candlelight & fabric draping',
      ],
      inclusionsUr: [
        'خوبصورتی سے سجایا گیا مرکزی اسٹیج یا پویلین',
        'پھولوں والا استقبالیہ دروازہ',
        'مہمانوں کی میزوں کے لیے نفیس گلدستے',
        'موم بتیوں اور کپڑوں کی ہم آہنگ آرائش',
      ],
    },
    {
      id: 'luxury-event-styling',
      confirmed: true,
      nameEn: 'Luxury Event Styling',
      nameUr: 'لگژری ایونٹ اسٹائلنگ',
      descEn: 'Comprehensive bespoke floral architecture and end-to-end atmospheric styling across your entire venue.',
      descUr: 'پورے وینیو کے لیے مکمل، شاندار اور حسبِ منشا پھولوں کی آرکیٹیکچرل سجاوٹ۔',
      inclusionsEn: [
        'Bespoke multi-layered stage & floral installations',
        'Full entrance walkway & lounge floral styling',
        'Elevated reception table centerpieces & runners',
        'Personalized bouquets & cohesive venue detailing',
      ],
      inclusionsUr: [
        'شاندار کثیر پرتوں والا پھولوں کا اسٹیج',
        'مکمل استقبالیہ راستے اور لاؤنج کی آرائش',
        'میزوں کے بلند گلدستے اور پھولوں کی بیلیں',
        'خصوصی گلدستے اور وینیو کی مکمل تفصیلات',
      ],
    },
  ] as PackageItem[],

  // Keep empty until genuine owner-verified testimonials are provided
  testimonials: [] as TestimonialItem[],

  faqs: [
    {
      id: 'faq-1',
      questionEn: 'How can I book Eman Flowers?',
      questionUr: 'میں ایمان فلاورز کی بکنگ کیسے کروا سکتا ہوں؟',
      answerEn: 'You can contact us directly on WhatsApp at +92 320 0000572, call 0320 0000572, or complete the Plan Your Event inquiry section on this page to send your event details directly to our WhatsApp.',
      answerUr: 'آپ +92 320 0000572 پر واٹس ایپ کے ذریعے براہِ راست رابطہ کر سکتے ہیں، 0320 0000572 پر کال کر سکتے ہیں، یا اس ویب سائٹ پر موجود ایونٹ پلانر کے ذریعے اپنی تفصیلات بھیج سکتے ہیں۔',
    },
    {
      id: 'faq-2',
      questionEn: 'Can I request customized floral arrangements?',
      questionUr: 'کیا میں اپنی پسند کے مطابق پھولوں کی سجاوٹ کی درخواست کر سکتا ہوں؟',
      answerEn: 'Yes. Share your preferred flower varieties, color palette, and occasion details with us on WhatsApp so we can discuss a tailored floral arrangement concept.',
      answerUr: 'جی ہاں۔ آپ واٹس ایپ پر اپنے پسندیدہ پھولوں، رنگوں اور تقریب کی تفصیلات شیئر کر سکتے ہیں تاکہ ہم آپ کے لیے خصوصی آرائش پر بات کر سکیں۔',
    },
    {
      id: 'faq-3',
      questionEn: 'Do you provide wedding floral decoration?',
      questionUr: 'کیا آپ شادی کی تقریبات کے لیے پھولوں کی سجاوٹ فراہم کرتے ہیں؟',
      answerEn: 'Yes, inquiries for weddings, Mehndi, Mayun, Nikkah, engagements, and receptions are warmly welcomed. Please reach out with your event date and venue details to confirm availability.',
      answerUr: 'جی ہاں، شادی، مہندی، مایوں، نکاح، منگنی اور ولیمے کی سجاوٹ کے لیے رابطہ کیا جا سکتا ہے۔ اپنی تاریخ اور وینیو کی دستیابی کی تصدیق کے لیے براہِ کرم رابطہ کریں۔',
    },
    {
      id: 'faq-4',
      questionEn: 'Can I share inspiration photographs?',
      questionUr: 'کیا میں سجاوٹ کے لیے اپنی پسند کی تصاویر شیئر کر سکتا ہوں؟',
      answerEn: 'Certainly. Sending inspiration photos and venue pictures in our WhatsApp chat helps us understand the visual style and mood you envision.',
      answerUr: 'بالکل۔ واٹس ایپ چیٹ میں اپنی پسند کی تصاویر اور وینیو کی جھلکیاں بھیجنے سے ہمیں آپ کے مطلوبہ انداز کو سمجھنے میں مدد ملتی ہے۔',
    },
    {
      id: 'faq-5',
      questionEn: 'Can I request a custom event decoration theme?',
      questionUr: 'کیا میں کسی خاص ایونٹ تھیم کی درخواست کر سکتا ہوں؟',
      answerEn: 'Yes. Whether you envision Classic White Elegance, Garden-Inspired styling, or a completely custom theme, share your ideas with us to explore design possibilities.',
      answerUr: 'جی ہاں۔ چاہے آپ کلاسک سفید نفاست چاہتے ہوں یا کوئی منفرد تھیم، اپنے خیالات ہمارے ساتھ شیئر کریں تاکہ ہم آپ کے مطابق ڈیزائن تجویز کر سکیں۔',
    },
    {
      id: 'faq-6',
      questionEn: 'How early should I book?',
      questionUr: 'بکنگ کتنی جلدی کروانی چاہیے؟',
      answerEn: 'We encourage reaching out as soon as your event date and venue are decided so we can check schedule availability and discuss floral planning comfortably.',
      answerUr: 'جیسے ہی آپ کی تقریب کی تاریخ اور وینیو طے ہو جائے، رابطہ کرنا بہتر ہوتا ہے تاکہ وقت کی دستیابی اور سجاوٹ کی منصوبہ بندی اطمینان سے کی جا سکے۔',
    },
    {
      id: 'faq-7',
      questionEn: 'How can I receive a quotation?',
      questionUr: 'کوٹیشن کیسے حاصل کی جا سکتی ہے؟',
      answerEn: 'Final quotations depend on your confirmed event requirements, selected flowers, venue size, and decoration scope. Send your brief via WhatsApp or the Plan Your Event builder to receive a customized quote.',
      answerUr: 'حتمی کوٹیشن آپ کی تقریب کی ضروریات، منتخب پھولوں، وینیو اور سجاوٹ کے دائرہ کار پر منحصر ہوتی ہے۔ کوٹیشن کے لیے واٹس ایپ یا ایونٹ پلانر کے ذریعے تفصیلات بھیجیں۔',
    },
  ] as FAQItem[],
};
