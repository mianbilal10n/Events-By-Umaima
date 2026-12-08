import { SITE_CONFIG } from '../config/siteConfig';

/**
 * Analytics-ready hook triggered on every WhatsApp interaction.
 * Owners can listen to `ebu:whatsapp_click` or connect gtag / fbq directly.
 */
export function trackWhatsAppClick(
  context: string,
  metadata?: Record<string, unknown>
): void {
  if (typeof window === 'undefined') return;

  window.dispatchEvent(
    new CustomEvent('ebu:whatsapp_click', {
      detail: {
        context,
        timestamp: new Date().toISOString(),
        ...metadata,
      },
    })
  );

  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  };

  if (typeof w.gtag === 'function') {
    w.gtag('event', 'whatsapp_inquiry', {
      event_category: 'engagement',
      event_label: context,
      ...metadata,
    });
  }

  if (typeof w.fbq === 'function') {
    w.fbq('track', 'Contact', { content_name: context, ...metadata });
  }
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function buildCallUrl(): string {
  return `tel:+${SITE_CONFIG.whatsappNumber}`;
}

export function openWhatsAppWithTracking(
  message: string,
  context: string,
  metadata?: Record<string, unknown>
): void {
  trackWhatsAppClick(context, metadata);
  const url = buildWhatsAppUrl(message);
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Generates and downloads a valid RFC 5545 .ics calendar reminder file
 * for the selected celebration date.
 */
export function downloadIcsCalendarFile(params: {
  dateStr: string; // YYYY-MM-DD
  eventType: string;
  clientName?: string;
  styleMood?: string;
}): void {
  const { dateStr, eventType, clientName, styleMood } = params;
  if (!dateStr) return;

  const cleanDate = dateStr.replace(/-/g, '');
  const nowStamp =
    new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  // Calculate next day for all-day DTEND
  const parsed = new Date(`${dateStr}T00:00:00`);
  const nextDay = new Date(parsed);
  nextDay.setDate(parsed.getDate() + 1);
  const nextDateStr = [
    nextDay.getFullYear(),
    String(nextDay.getMonth() + 1).padStart(2, '0'),
    String(nextDay.getDate()).padStart(2, '0'),
  ].join('');

  const summary = `${eventType || 'Celebration'} — ${SITE_CONFIG.brandName}`;
  const descriptionParts = [
    `Save the Date with ${SITE_CONFIG.brandName}`,
    eventType ? `Event: ${eventType}` : '',
    styleMood ? `Preferred Aesthetic: ${styleMood}` : '',
    clientName ? `Host: ${clientName}` : '',
    `WhatsApp Concierge: https://wa.me/${SITE_CONFIG.whatsappNumber}`,
  ].filter(Boolean);

  const location =
    SITE_CONFIG.address && SITE_CONFIG.address.trim()
      ? `${SITE_CONFIG.address}, ${SITE_CONFIG.city}, ${SITE_CONFIG.country}`
      : `${SITE_CONFIG.city}, ${SITE_CONFIG.country}`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Events By Umaima//Save The Date//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:ebu-${cleanDate}-${Date.now()}@eventsbyumaima`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `DTEND;VALUE=DATE:${nextDateStr}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${descriptionParts.join('\\n')}`,
    `LOCATION:${location}`,
    'STATUS:TENTATIVE',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `save-the-date-${cleanDate}-events-by-umaima.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
