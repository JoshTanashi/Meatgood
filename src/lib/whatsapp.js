import { site } from './data.js';

/**
 * WhatsApp link with the message filled in. With no number configured yet,
 * wa.me opens the contact picker with the text ready, so it still works.
 */
export function waLink(text, number = site.whatsapp) {
  const n = String(number || '').replace(/\D/g, '').replace(/^0/, '27');
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
}
