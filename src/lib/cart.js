import { useSyncExternalStore } from 'react';
import { productById } from './data.js';

// Bulk order cart: { "productId|size": qty }, kept in localStorage so it survives a reload.
const KEY = 'mg-cart';
const listeners = new Set();
let cache = null;

function read() {
  if (cache) return cache;
  try { cache = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { cache = {}; }
  // Drop anything that no longer exists in the catalogue.
  cache = Object.fromEntries(Object.entries(cache).filter(([k, q]) => productById[k.split('|')[0]] && q > 0));
  return cache;
}
function write(next) {
  cache = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* keeps working for this visit */ }
  listeners.forEach((l) => l());
}
const EMPTY = {};
const subscribe = (l) => {
  listeners.add(l);
  const onStorage = (e) => { if (e.key === KEY) { cache = null; l(); } };
  window.addEventListener('storage', onStorage);
  return () => { listeners.delete(l); window.removeEventListener('storage', onStorage); };
};

export function useCart() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
export const cartKey = (id, size) => `${id}|${size}`;
export function addToCart(key, n = 1) {
  const c = { ...read() };
  c[key] = (c[key] || 0) + n;
  if (c[key] <= 0) delete c[key];
  write(c);
}
export const clearCart = () => write({});
export const cartCount = (c) => Object.values(c).reduce((a, b) => a + b, 0);

export function cartLines(c) {
  return Object.entries(c).map(([k, qty]) => {
    const [id, size] = k.split('|');
    return { key: k, qty, size, product: productById[id] };
  });
}

export function orderMessage(c, { business = '', fulfil = '', store = '' } = {}) {
  const lines = cartLines(c);
  return [
    'Hi Meat Good, bulk order request:',
    ...(lines.length ? lines.map((l) => `- ${l.qty} x ${l.product.name} (${l.size})`) : ['(no items yet)']),
    '',
    `Business name: ${business}`,
    `Collect or delivery: ${fulfil}`,
    `Store: ${store}`,
  ].join('\n');
}
