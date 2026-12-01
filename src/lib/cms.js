// Read-only access to the staff-editable content (weekly flyer, store hours) in Supabase.
// Uses the REST endpoint directly so the public site ships no Supabase library.
import { useEffect, useState } from 'react';

const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const cmsEnabled = Boolean(URL && KEY);

async function rest(path) {
  const res = await fetch(`${URL}/rest/v1/${path}`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } });
  if (!res.ok) throw new Error(`CMS ${res.status}`);
  return res.json();
}

export const flyerUrl = (path) => `${URL}/storage/v1/object/public/flyers/${path}`;

const cache = {};
function useCms(name, path) {
  const [state, setState] = useState(() => cache[name] ?? { loading: cmsEnabled, data: null, error: null });
  useEffect(() => {
    if (!cmsEnabled || cache[name]) return;
    let live = true;
    rest(path)
      .then((data) => { cache[name] = { loading: false, data, error: null }; if (live) setState(cache[name]); })
      .catch((error) => { if (live) setState({ loading: false, data: null, error }); });
    return () => { live = false; };
  }, [name, path]);
  return state;
}

/** Latest published flyer per store. */
export const useFlyers = () =>
  useCms('flyers', 'specials?select=*&published=eq.true&order=created_at.desc&limit=10');

/** Opening hours rows: { store_id, label, hours, sort }. */
export const useHours = () => useCms('hours', 'store_hours?select=*&order=sort.asc');

/** Site settings: { whatsapp, email }. */
export const useSettings = () => useCms('settings', 'site_settings?select=*&id=eq.1');
