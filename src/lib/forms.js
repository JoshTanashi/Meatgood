// Forms post to Formspree. Set VITE_FORMSPREE_ENDPOINT (e.g. https://formspree.io/f/abcdwxyz).
const ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;

export async function sendForm(kind, form) {
  if (!ENDPOINT) throw new Error('not-configured');
  const data = new FormData(form);
  if (data.get('_gotcha')) return; // bot filled the hidden field: pretend success
  data.append('form', kind);
  data.append('_subject', `Meat Good website: ${kind}`);
  const res = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error('failed');
}
