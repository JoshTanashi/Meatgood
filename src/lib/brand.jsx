import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { brandForPath } from './data.js';

const KEY = 'mg-brand';

/** Re-theme the whole site: sets data-brand on <html>. CSS animates the colour wash. */
export function setBrand(key) {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.brand = key;
  try { localStorage.setItem(KEY, key); } catch { /* storage blocked: theme still applies */ }
}

/** Brand and product routes force their brand; other pages keep the last brand chosen. */
export function useRouteBrand() {
  const { pathname } = useLocation();
  useEffect(() => {
    const forced = brandForPath(pathname);
    if (forced) setBrand(forced);
  }, [pathname]);
}

/** Inline script for <head>: applies the remembered brand before first paint, no flash. */
export const PREPAINT = `(function(){try{var d=document.documentElement;if(!d.hasAttribute('data-fixed')){var b=localStorage.getItem('${KEY}');if(/^(meat|cheese|juice|sauce)$/.test(b))d.dataset.brand=b}}catch(e){}})()`;
