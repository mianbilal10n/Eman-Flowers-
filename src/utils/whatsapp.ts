import { BUSINESS_CONFIG } from '../config/businessConfig';
import type { Language } from '../context/LanguageContext';

export type WhatsAppContextKey =
  | 'general'
  | 'wedding-decoration'
  | 'floral-arrangements'
  | 'wedding-stage'
  | 'mehndi-decoration'
  | 'nikkah-decoration'
  | 'engagement-decoration'
  | 'birthday-decoration'
  | 'reception-styling'
  | 'custom-event'
  | 'collection'
  | 'package'
  | 'portfolio'
  | 'planner';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `${BUSINESS_CONFIG.whatsappUrl}?text=${encoded}`;
}

export function trackWhatsAppClick(context: string, detail?: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(
      new CustomEvent('eman_whatsapp_click', {
        detail: {
          context,
          detail: detail ?? '',
          timestamp: new Date().toISOString(),
        },
      })
    );
    const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({
        event: 'whatsapp_inquiry_click',
        inquiry_context: context,
        inquiry_detail: detail ?? '',
      });
    }
  } catch {
    // Silent fallback for restricted environments
  }
}

export function getContextualWhatsAppMessage(
  contextKey: WhatsAppContextKey | string,
  lang: Language,
  itemLabel?: string
): string {
  if (lang === 'ur') {
    const urMap: Record<string, string> = {
      'wedding-decoration': `السلام علیکم ایمان فلاورز! میں شادی کی پھولوں والی سجاوٹ (${itemLabel || 'ویڈنگ ڈیکوریشن'}) کے بارے میں معلومات اور دستیابی معلوم کرنا چاہتا/چاہتی ہوں۔`,
      'floral-arrangements': `السلام علیکم ایمان فلاورز! میں تازہ پھولوں کی آرائش (${itemLabel || 'فلاور ارینجمنٹس'}) کے بارے میں بات کرنا چاہتا/چاہتی ہوں۔`,
      'wedding-stage': `السلام علیکم ایمان فلاورز! میں ویڈنگ اسٹیج اسٹائلنگ (${itemLabel || 'اسٹیج ڈیکوریشن'}) کے حوالے سے تفصیلات اور کوٹیشن حاصل کرنا چاہتا/چاہتی ہوں۔`,
      'mehndi-decoration': `السلام علیکم ایمان فلاورز! میں مہندی / مایوں کی سجاوٹ (${itemLabel || 'مہندی ڈیکوریشن'}) کے بارے میں معلومات حاصل کرنا چاہتا/چاہتی ہوں۔`,
      'nikkah-decoration': `السلام علیکم ایمان فلاورز! میں نکاح کی تقریب کی سجاوٹ کے لیے دستیابی اور ڈیزائنز پر بات کرنا چاہتا/چاہتی ہوں۔`,
      'engagement-decoration': `السلام علیکم ایمان فلاورز! میں منگنی کی تقریب کی پھولوں والی سجاوٹ کے حوالے سے رابطہ کر رہا/رہی ہوں۔`,
      'birthday-decoration': `السلام علیکم ایمان فلاورز! میں سالگرہ کی تقریب کی سجاوٹ کے بارے میں بات کرنا چاہتا/چاہتی ہوں۔`,
      'reception-styling': `السلام علیکم ایمان فلاورز! میں استقبالیہ / ولیمے کی سجاوٹ اور میزوں کی آرائش کے بارے میں تفصیلات معلوم کرنا چاہتا/چاہتی ہوں۔`,
      'custom-event': `السلام علیکم ایمان فلاورز! میں اپنی تقریب کے لیے حسبِ منشا سجاوٹ (${itemLabel || 'کسٹم ایونٹ ڈیکوریشن'}) کے بارے میں مشاورت کرنا چاہتا/چاہتی ہوں۔`,
      collection: `السلام علیکم ایمان فلاورز! مجھے "${itemLabel || 'فلورل کلیکشن'}" اسٹائل بے حد پسند آیا۔ برائے مہربانی اس کے حوالے سے رہنمائی فرمائیں۔`,
      package: `السلام علیکم ایمان فلاورز! میں "${itemLabel || 'ایونٹ پیکیج'}" کے لیے اپنی تقریب کے مطابق کسٹم کوٹیشن حاصل کرنا چاہتا/چاہتی ہوں۔`,
      portfolio: `السلام علیکم ایمان فلاورز! میں "${itemLabel || 'آپ کے اسٹائلنگ ریفرنس'}" جیسی سجاوٹ کے بارے میں بات کرنا چاہتا/چاہتی ہوں۔`,
      general: `السلام علیکم ایمان فلاورز! میں اپنی آنے والی تقریب کی پھولوں والی سجاوٹ کے بارے میں بات کرنا چاہتا/چاہتی ہوں۔`,
    };
    return urMap[contextKey] || urMap.general;
  }

  const enMap: Record<string, string> = {
    'wedding-decoration': `Assalam-o-Alaikum Eman Flowers! I would like to inquire about Wedding Floral Decoration${itemLabel ? ` (${itemLabel})` : ''} and check availability for my event.`,
    'floral-arrangements': `Assalam-o-Alaikum Eman Flowers! I would like to inquire about Fresh Flower Arrangements${itemLabel ? ` (${itemLabel})` : ''}.`,
    'wedding-stage': `Assalam-o-Alaikum Eman Flowers! I am interested in Wedding Stage Styling${itemLabel ? ` (${itemLabel})` : ''} and would love to discuss design options.`,
    'mehndi-decoration': `Assalam-o-Alaikum Eman Flowers! I would like to inquire about Mehndi / Mayun floral decoration${itemLabel ? ` (${itemLabel})` : ''}.`,
    'nikkah-decoration': `Assalam-o-Alaikum Eman Flowers! I am planning a Nikkah ceremony and would like to discuss Nikkah floral decoration options.`,
    'engagement-decoration': `Assalam-o-Alaikum Eman Flowers! I would like to inquire about Engagement floral decoration for an upcoming celebration.`,
    'birthday-decoration': `Assalam-o-Alaikum Eman Flowers! I would like to discuss Birthday celebration floral decoration.`,
    'reception-styling': `Assalam-o-Alaikum Eman Flowers! I would like to inquire about Reception Styling & Table Floral Arrangements${itemLabel ? ` (${itemLabel})` : ''}.`,
    'custom-event': `Assalam-o-Alaikum Eman Flowers! I would like to discuss a Customized Event Decoration concept${itemLabel ? ` (${itemLabel})` : ''}.`,
    collection: `Assalam-o-Alaikum Eman Flowers! I really admire the "${itemLabel || 'Floral Collection'}" styling direction and would like to discuss it for my celebration.`,
    package: `Assalam-o-Alaikum Eman Flowers! I would like to request a custom quotation for the "${itemLabel || 'Event Styling'}" package based on my event details.`,
    portfolio: `Assalam-o-Alaikum Eman Flowers! I saw "${itemLabel || 'a styling reference'}" in your gallery and would love to discuss something similar for my event.`,
    general: `Assalam-o-Alaikum Eman Flowers! I am planning a celebration and would love to discuss floral decoration and event styling with you.`,
  };

  return enMap[contextKey] || enMap.general;
}

export interface PlannerInquiryData {
  eventType: string;
  eventDate: string;
  guestCount: string;
  stylePreference: string;
  fullName: string;
  phone: string;
  cityOrVenue: string;
  notes: string;
}

export function buildPlannerWhatsAppMessage(data: PlannerInquiryData, lang: Language): string {
  if (lang === 'ur') {
    return [
      `السلام علیکم ایمان فلاورز!`,
      `میں اپنی تقریب کی سجاوٹ کے حوالے سے تفصیلات شیئر کر رہا/رہی ہوں:`,
      ``,
      `• تقریب کی نوعیت: ${data.eventType}`,
      `• متوقع تاریخ: ${data.eventDate || 'ابھی طے نہیں'}`,
      `• مہمانوں کی تعداد: ${data.guestCount}`,
      `• پسندیدہ انداز: ${data.stylePreference}`,
      `• نام: ${data.fullName}`,
      `• فون نمبر: ${data.phone}`,
      `• شہر / مقام: ${data.cityOrVenue}`,
      data.notes ? `• مزید تفصیلات: ${data.notes}` : '',
      ``,
      `براہِ کرم دستیابی اور کوٹیشن کے حوالے سے رہنمائی فرمائیں۔ شکریہ!`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  return [
    `Assalam-o-Alaikum Eman Flowers!`,
    `I would like to inquire about floral decoration and event styling for my upcoming celebration:`,
    ``,
    `• Event Type: ${data.eventType}`,
    `• Event Date: ${data.eventDate || 'To be confirmed'}`,
    `• Estimated Guests: ${data.guestCount}`,
    `• Style Preference: ${data.stylePreference}`,
    `• Name: ${data.fullName}`,
    `• Phone: ${data.phone}`,
    `• City / Venue: ${data.cityOrVenue}`,
    data.notes ? `• Additional Notes: ${data.notes}` : '',
    ``,
    `Please let me know availability and next steps for a custom quotation. Thank you!`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function downloadEventIcs(params: {
  eventType: string;
  eventDate: string;
  cityOrVenue?: string;
  stylePreference?: string;
}): void {
  if (!params.eventDate) return;
  const cleanDate = params.eventDate.replace(/-/g, '');
  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const nextDayDate = new Date(params.eventDate + 'T00:00:00');
  nextDayDate.setDate(nextDayDate.getDate() + 1);
  const nextDayStr = nextDayDate.toISOString().slice(0, 10).replace(/-/g, '');

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Eman Flowers//Event Planner//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:eman-flowers-${cleanDate}-${Date.now()}@emanflowers`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `DTEND;VALUE=DATE:${nextDayStr}`,
    `SUMMARY:${params.eventType} — Eman Flowers Consultation Reminder`,
    `DESCRIPTION:Planned ${params.eventType}${params.stylePreference ? ` (${params.stylePreference} style)` : ''}. Contact Eman Flowers on WhatsApp: ${BUSINESS_CONFIG.whatsappDisplay}`,
    params.cityOrVenue ? `LOCATION:${params.cityOrVenue}` : '',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
    .filter(Boolean)
    .join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `eman-flowers-${params.eventType.toLowerCase().replace(/\s+/g, '-')}-${cleanDate}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
