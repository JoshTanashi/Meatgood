import { site } from './data.js';
import { useSettings } from './cms.js';
import { waLink } from './whatsapp.js';

/** WhatsApp link builder using the staff-set number from the CMS, else site.json. */
export function useWa() {
  const { data } = useSettings();
  const number = data?.[0]?.whatsapp || site.whatsapp;
  return (text) => waLink(text, number);
}
