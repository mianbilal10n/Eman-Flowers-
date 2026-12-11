import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, Check, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import {
  buildPlannerWhatsAppMessage,
  buildWhatsAppUrl,
  downloadEventIcs,
  trackWhatsAppClick,
} from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppButton';

const EVENT_TYPES = [
  { id: 'Wedding', en: 'Wedding', ur: 'شادی' },
  { id: 'Mehndi', en: 'Mehndi', ur: 'مہندی' },
  { id: 'Mayun', en: 'Mayun', ur: 'مایوں' },
  { id: 'Nikkah', en: 'Nikkah', ur: 'نکاح' },
  { id: 'Engagement', en: 'Engagement', ur: 'منگنی' },
  { id: 'Birthday', en: 'Birthday', ur: 'سالگرہ' },
  { id: 'Reception', en: 'Reception', ur: 'ولیمہ / استقبالیہ' },
  { id: 'Floral Arrangement', en: 'Floral Arrangement', ur: 'پھولوں کی آرائش' },
  { id: 'Other', en: 'Other', ur: 'دیگر' },
];

const GUEST_COUNTS = [
  { id: 'Under 50', en: 'Under 50', ur: '50 سے کم' },
  { id: '50–100', en: '50–100', ur: '50–100' },
  { id: '100–200', en: '100–200', ur: '100–200' },
  { id: '200–400', en: '200–400', ur: '200–400' },
  { id: '400–600', en: '400–600', ur: '400–600' },
  { id: '600+', en: '600+', ur: '600 سے زائد' },
  { id: 'Not decided yet', en: 'Not decided yet', ur: 'ابھی طے نہیں' },
];

const STYLE_CARDS = [
  {
    id: 'Classic White',
    en: 'Classic White',
    ur: 'کلاسک سفید نفاست',
    descEn: 'Ivory roses, orchids & brushed gold',
    descUr: 'آئیوری گلاب، آرکڈز اور سنہری آرائش',
    image: IMAGES.nikkahPavilion,
  },
  {
    id: 'Romantic Florals',
    en: 'Romantic Florals',
    ur: 'رومانوی پھولوں کی آرائش',
    descEn: 'Cascading blooms, silk drapes & candles',
    descUr: 'گھنے پھول، ریشمی پردے اور موم بتیاں',
    image: IMAGES.heroStage,
  },
  {
    id: 'Garden Inspired',
    en: 'Garden Inspired',
    ur: 'باغیچے کے انداز کی سجاوٹ',
    descEn: 'Organic greenery, peonies & natural flow',
    descUr: 'قدرتی ہریالی اور تازہ پھولوں کی ترتیب',
    image: IMAGES.receptionTable,
  },
  {
    id: 'Modern Minimal',
    en: 'Modern Minimal',
    ur: 'جدید سادہ انداز',
    descEn: 'Architectural stems & refined restraint',
    descUr: 'صاف خطوط اور متوازن نفیس آرائش',
    image: IMAGES.bridalBouquet,
  },
  {
    id: 'Customized Design',
    en: 'Customized Design',
    ur: 'حسبِ منشا ڈیزائن',
    descEn: 'Built around your inspiration photos',
    descUr: 'آپ کے خیالات اور تصاویر کے مطابق',
    image: IMAGES.mehndiLounge,
  },
];

export const EventPlanner: React.FC = () => {
  const { lang } = useLanguage();
  const [step, setStep] = useState(1);

  const [eventType, setEventType] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [stylePref, setStylePref] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityOrVenue, setCityOrVenue] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [icsSaved, setIcsSaved] = useState(false);

  const totalSteps = 5;
  const progressPercent = (step / totalSteps) * 100;

  const todayIso = new Date().toISOString().split('T')[0];

  const stepTitles =
    lang === 'ur'
      ? [
          'تقریب کی نوعیت منتخب کریں',
          'تقریب کی تاریخ منتخب کریں',
          'مہمانوں کی متوقع تعداد',
          'پسندیدہ سجاوٹ کا انداز',
          'رابطہ کی تفصیلات',
        ]
      : [
          'Select Event Type',
          'Choose Event Date',
          'Estimated Guest Count',
          'Select Style Preference',
          'Your Contact Details',
        ];

  const validateCurrentStep = (): boolean => {
    setErrorMsg('');
    if (step === 1 && !eventType) {
      setErrorMsg(
        lang === 'ur'
          ? 'براہِ کرم تقریب کی نوعیت منتخب کریں۔'
          : 'Please select an event type to continue.'
      );
      return false;
    }
    if (step === 2 && !eventDate) {
      setErrorMsg(
        lang === 'ur'
          ? 'براہِ کرم تقریب کی تاریخ منتخب کریں۔'
          : 'Please select your preferred event date.'
      );
      return false;
    }
    if (step === 3 && !guestCount) {
      setErrorMsg(
        lang === 'ur'
          ? 'براہِ کرم مہمانوں کی تعداد کا اندازہ منتخب کریں۔'
          : 'Please choose an estimated guest count.'
      );
      return false;
    }
    if (step === 4 && !stylePref) {
      setErrorMsg(
        lang === 'ur'
          ? 'براہِ کرم پسندیدہ اسٹائل منتخب کریں۔'
          : 'Please select a style preference.'
      );
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(totalSteps, s + 1));
  };

  const handlePrev = () => {
    setErrorMsg('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim()) {
      setErrorMsg(
        lang === 'ur'
          ? 'براہِ کرم اپنا مکمل نام درج کریں۔'
          : 'Please enter your full name.'
      );
      return;
    }
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 7) {
      setErrorMsg(
        lang === 'ur'
          ? 'براہِ کرم درست فون نمبر درج کریں۔'
          : 'Please enter a valid phone number.'
      );
      return;
    }
    if (!cityOrVenue.trim()) {
      setErrorMsg(
        lang === 'ur'
          ? 'براہِ کرم شہر یا تقریب کا مقام درج کریں۔'
          : 'Please enter your city or event venue.'
      );
      return;
    }

    const message = buildPlannerWhatsAppMessage(
      {
        eventType: eventType || 'Event',
        eventDate,
        guestCount: guestCount || 'Not decided yet',
        stylePreference: stylePref || 'Customized Design',
        fullName: fullName.trim(),
        phone: phone.trim(),
        cityOrVenue: cityOrVenue.trim(),
        notes: notes.trim(),
      },
      lang
    );

    trackWhatsAppClick('event-planner', `${eventType} | ${stylePref}`);
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const handleSaveCalendar = () => {
    if (!eventDate) return;
    downloadEventIcs({
      eventType: eventType || 'Celebration',
      eventDate,
      cityOrVenue: cityOrVenue.trim() || undefined,
      stylePreference: stylePref || undefined,
    });
    setIcsSaved(true);
    window.setTimeout(() => setIcsSaved(false), 3000);
  };

  return (
    <section
      id="plan-event"
      className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.26em] text-[#B8963E] font-medium mb-3">
            {lang === 'ur' ? 'اپنی تقریب پلان کریں' : 'Plan Your Event'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.14] text-balance">
            {lang === 'ur' ? (
              <span className="urdu-text block leading-[1.75]">
                اپنی تقریب کی{' '}
                <em className="italic text-[#B8963E] font-normal">
                  ابتدائی تفصیلات
                </em>{' '}
                ترتیب دیں
              </span>
            ) : (
              <>
                Build Your Floral{' '}
                <em className="italic text-[#B8963E] font-normal">
                  Event Brief
                </em>
              </>
            )}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
            {lang === 'ur'
              ? 'پانچ آسان مراحل میں اپنی تقریب کی تفصیلات منتخب کریں اور براہِ راست واٹس ایپ پر کوٹیشن و دستیابی کی درخواست بھیجیں۔'
              : 'Share your occasion, date, guest estimate, and preferred floral direction in five simple steps—then send a structured inquiry straight to WhatsApp.'}
          </p>
        </div>

        <div className="bg-white border border-[#E5E2DA] p-6 sm:p-10 lg:p-12">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between gap-4 mb-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#B8963E] font-medium tabular-nums">
                {lang === 'ur'
                  ? `مرحلہ ${step} از ${totalSteps}`
                  : `Step ${step} of ${totalSteps}`}
              </span>
              <span className="text-xs text-[#6B6B6B]">
                {stepTitles[step - 1]}
              </span>
            </div>
            <div className="w-full h-1 bg-[#E5E2DA] overflow-hidden">
              <motion.div
                className="h-full bg-[#B8963E]"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {/* Step Dots */}
            <div className="mt-4 flex items-center justify-between gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    if (num < step) {
                      setErrorMsg('');
                      setStep(num);
                    }
                  }}
                  disabled={num > step}
                  className={`flex-1 py-1.5 text-[11px] uppercase tracking-[0.14em] border-b-2 transition-colors text-center tabular-nums ${
                    step === num
                      ? 'border-[#B8963E] text-[#0A0A0A] font-medium'
                      : num < step
                        ? 'border-[#D4B45C]/60 text-[#6B6B6B] hover:text-[#0A0A0A] cursor-pointer'
                        : 'border-transparent text-[#6B6B6B]/50 cursor-default'
                  }`}
                >
                  0{num}
                </button>
              ))}
            </div>
          </div>

          {/* Step Body */}
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-display text-2xl sm:text-3xl text-[#0A0A0A] mb-6">
                  {lang === 'ur'
                    ? 'آپ کس تقریب کی منصوبہ بندی کر رہے ہیں؟'
                    : 'What occasion are you celebrating?'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {EVENT_TYPES.map((item) => {
                    const label = lang === 'ur' ? item.ur : item.en;
                    const active = eventType === label;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setEventType(label);
                          setErrorMsg('');
                        }}
                        className={`p-4 text-start border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? 'border-[#B8963E] bg-[#FAF8F3] text-[#0A0A0A]'
                            : 'border-[#E5E2DA] bg-white text-[#0A0A0A] hover:border-[#B8963E]/60'
                        }`}
                      >
                        <span className="text-sm sm:text-base font-medium">
                          {label}
                        </span>
                        {active && (
                          <Check className="w-4 h-4 text-[#B8963E] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-display text-2xl sm:text-3xl text-[#0A0A0A] mb-3">
                  {lang === 'ur'
                    ? 'آپ کی تقریب کی متوقع تاریخ کیا ہے؟'
                    : 'When is your celebration taking place?'}
                </h3>
                <p className="text-sm text-[#6B6B6B] mb-6">
                  {lang === 'ur'
                    ? 'تاریخ منتخب کریں اور چاہیں تو کیلنڈر ریمائنڈر بھی محفوظ کر لیں۔'
                    : 'Select your date below. You can also save this date to your personal calendar.'}
                </p>

                <div className="max-w-md space-y-4">
                  <label className="block">
                    <span className="block text-xs uppercase tracking-[0.18em] text-[#6B6B6B] mb-2">
                      {lang === 'ur' ? 'تقریب کی تاریخ' : 'Event Date'}
                    </span>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-[#B8963E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="date"
                        min={todayIso}
                        value={eventDate}
                        onChange={(e) => {
                          setEventDate(e.target.value);
                          setErrorMsg('');
                        }}
                        dir="ltr"
                        className="w-full pl-10 pr-4 py-3 border border-[#E5E2DA] bg-[#FAF8F3] text-[#0A0A0A] text-sm focus:outline-none focus:border-[#B8963E] tabular-nums"
                      />
                    </div>
                  </label>

                  {eventDate && (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={handleSaveCalendar}
                        className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#B8963E] text-xs uppercase tracking-[0.16em] text-[#0A0A0A] hover:bg-[#B8963E] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>
                          {lang === 'ur'
                            ? 'تقریب کی تاریخ محفوظ کریں (.ICS)'
                            : 'Save Event Date (.ICS)'}
                        </span>
                      </button>
                      {icsSaved && (
                        <span className="text-xs text-[#B8963E]">
                          {lang === 'ur'
                            ? 'کیلنڈر فائل ڈاؤن لوڈ ہو گئی۔'
                            : 'Calendar file downloaded.'}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-display text-2xl sm:text-3xl text-[#0A0A0A] mb-6">
                  {lang === 'ur'
                    ? 'مہمانوں کی متوقع تعداد کتنی ہوگی؟'
                    : 'How many guests do you expect?'}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  {GUEST_COUNTS.map((item) => {
                    const label = lang === 'ur' ? item.ur : item.en;
                    const active = guestCount === label;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setGuestCount(label);
                          setErrorMsg('');
                        }}
                        className={`p-4 border text-center transition-colors cursor-pointer tabular-nums ${
                          active
                            ? 'border-[#B8963E] bg-[#FAF8F3] text-[#0A0A0A] font-medium'
                            : 'border-[#E5E2DA] bg-white text-[#0A0A0A] hover:border-[#B8963E]/60'
                        }`}
                      >
                        <span className="text-sm sm:text-base">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-display text-2xl sm:text-3xl text-[#0A0A0A] mb-6">
                  {lang === 'ur'
                    ? 'آپ کس قسم کا فلورل انداز پسند کریں گے؟'
                    : 'Which floral aesthetic resonates with you?'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {STYLE_CARDS.map((card) => {
                    const title = lang === 'ur' ? card.ur : card.en;
                    const desc = lang === 'ur' ? card.descUr : card.descEn;
                    const active = stylePref === title;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => {
                          setStylePref(title);
                          setErrorMsg('');
                        }}
                        className={`text-start border overflow-hidden transition-colors cursor-pointer flex flex-col ${
                          active
                            ? 'border-[#B8963E] ring-1 ring-[#B8963E] bg-[#FAF8F3]'
                            : 'border-[#E5E2DA] bg-white hover:border-[#B8963E]/60'
                        }`}
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#F6F4EF]">
                          <SafeImage
                            src={card.image}
                            alt={title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4 flex items-start justify-between gap-2">
                          <div>
                            <p className="font-display text-xl text-[#0A0A0A]">
                              {title}
                            </p>
                            <p className="text-xs text-[#6B6B6B] mt-1">{desc}</p>
                          </div>
                          {active && (
                            <Check className="w-4 h-4 text-[#B8963E] shrink-0 mt-1" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step-5"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
              >
                <form onSubmit={handleWhatsAppSubmit} noValidate>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#0A0A0A] mb-2">
                    {lang === 'ur'
                      ? 'آپ کی رابطہ تفصیلات'
                      : 'Complete Your Inquiry Details'}
                  </h3>
                  <p className="text-sm text-[#6B6B6B] mb-6">
                    {lang === 'ur'
                      ? 'دستیابی اور حسبِ ضرورت کوٹیشن صرف آپ کی تفصیلات کی تصدیق کے بعد طے کی جاتی ہے۔'
                      : 'Availability and final quotations are confirmed directly via WhatsApp once we review your venue and floral scope.'}
                  </p>

                  {/* Summary Strip */}
                  <div className="mb-6 p-4 bg-[#FAF8F3] border border-[#E5E2DA] flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#6B6B6B]">
                    <span>
                      <strong className="text-[#0A0A0A]">
                        {lang === 'ur' ? 'تقریب:' : 'Occasion:'}
                      </strong>{' '}
                      {eventType}
                    </span>
                    <span className="tabular-nums">
                      <strong className="text-[#0A0A0A]">
                        {lang === 'ur' ? 'تاریخ:' : 'Date:'}
                      </strong>{' '}
                      {eventDate}
                    </span>
                    <span>
                      <strong className="text-[#0A0A0A]">
                        {lang === 'ur' ? 'مہمان:' : 'Guests:'}
                      </strong>{' '}
                      {guestCount}
                    </span>
                    <span>
                      <strong className="text-[#0A0A0A]">
                        {lang === 'ur' ? 'انداز:' : 'Style:'}
                      </strong>{' '}
                      {stylePref}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block text-xs uppercase tracking-[0.16em] text-[#6B6B6B] mb-1.5">
                        {lang === 'ur' ? 'مکمل نام *' : 'Full Name *'}
                      </span>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={lang === 'ur' ? 'آپ کا نام' : 'Your full name'}
                        className="w-full px-3.5 py-3 border border-[#E5E2DA] bg-[#FAF8F3] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#B8963E]"
                      />
                    </label>
                    <label className="block">
                      <span className="block text-xs uppercase tracking-[0.16em] text-[#6B6B6B] mb-1.5">
                        {lang === 'ur' ? 'فون / واٹس ایپ نمبر *' : 'Phone Number *'}
                      </span>
                      <input
                        type="tel"
                        required
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="03XX XXXXXXX"
                        className="w-full px-3.5 py-3 border border-[#E5E2DA] bg-[#FAF8F3] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#B8963E]"
                      />
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="block text-xs uppercase tracking-[0.16em] text-[#6B6B6B] mb-1.5">
                        {lang === 'ur' ? 'شہر یا تقریب کا مقام *' : 'City or Event Location *'}
                      </span>
                      <input
                        type="text"
                        required
                        value={cityOrVenue}
                        onChange={(e) => setCityOrVenue(e.target.value)}
                        placeholder={
                          lang === 'ur'
                            ? 'مثال: لاہور / وینیو کا نام'
                            : 'e.g. City & venue name'
                        }
                        className="w-full px-3.5 py-3 border border-[#E5E2DA] bg-[#FAF8F3] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#B8963E]"
                      />
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="block text-xs uppercase tracking-[0.16em] text-[#6B6B6B] mb-1.5">
                        {lang === 'ur' ? 'مزید تفصیلات یا خواہشات' : 'Additional Requirements'}
                      </span>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          lang === 'ur'
                            ? 'پسندیدہ رنگ، پھول یا اسٹیج کی کوئی خاص تفصیل...'
                            : 'Preferred flowers, color palette, or special staging notes...'
                        }
                        className="w-full px-3.5 py-3 border border-[#E5E2DA] bg-[#FAF8F3] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#B8963E]"
                      />
                    </label>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="mt-4 text-xs sm:text-sm text-[#8F2D2D] bg-[#8F2D2D]/8 border border-[#8F2D2D]/30 px-3.5 py-2.5"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="mt-7 pt-6 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="inline-flex items-center gap-1.5 px-5 py-3 border border-[#E5E2DA] text-xs uppercase tracking-[0.16em] text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                        <span>{lang === 'ur' ? 'پچھلا مرحلہ' : 'Previous'}</span>
                      </button>

                      {eventDate && (
                        <button
                          type="button"
                          onClick={handleSaveCalendar}
                          className="inline-flex items-center gap-1.5 px-4 py-3 border border-[#B8963E] text-xs uppercase tracking-[0.14em] text-[#0A0A0A] hover:bg-[#B8963E] hover:text-white transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>
                            {lang === 'ur' ? 'تاریخ محفوظ کریں' : 'Save Event Date'}
                          </span>
                        </button>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#B8963E] hover:bg-[#D4B45C] text-white text-xs sm:text-sm uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>
                        {lang === 'ur'
                          ? 'واٹس ایپ پر تفصیلات بھیجیں'
                          : 'Send Inquiry on WhatsApp'}
                      </span>
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error & Navigation Controls for Steps 1–4 */}
          {step < 5 && (
            <>
              {errorMsg && (
                <p
                  role="alert"
                  className="mt-5 text-xs sm:text-sm text-[#8F2D2D] bg-[#8F2D2D]/8 border border-[#8F2D2D]/30 px-3.5 py-2.5"
                >
                  {errorMsg}
                </p>
              )}

              <div className="mt-8 pt-6 border-t border-[#E5E2DA] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={step === 1}
                  className={`inline-flex items-center gap-1.5 px-5 py-3 border text-xs uppercase tracking-[0.16em] transition-colors ${
                    step === 1
                      ? 'border-[#E5E2DA]/60 text-[#6B6B6B]/40 cursor-not-allowed'
                      : 'border-[#E5E2DA] text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                  <span>{lang === 'ur' ? 'واپس' : 'Previous'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-7 py-3 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  <span>{lang === 'ur' ? 'اگلا مرحلہ' : 'Continue'}</span>
                  <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
