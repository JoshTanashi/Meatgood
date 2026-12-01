import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';
import { HeadContext } from './lib/seo.jsx';
import { PREPAINT } from './lib/brand.jsx';
import { brandForPath, products, recipes, brands } from './lib/data.js';

export { PREPAINT, brandForPath };

export function render(url) {
  const head = {};
  const html = renderToString(
    <StrictMode><HeadContext.Provider value={head}><StaticRouter location={url}><App /></StaticRouter></HeadContext.Provider></StrictMode>,
  );
  return { html, head };
}

export const routes = [
  '/', '/welcome', '/products', '/specials', '/trade', '/stores', '/in-store', '/take-away', '/recipes', '/factory',
  '/food-safety', '/about', '/franchise', '/contact',
  ...brands.map((b) => `/brands/${b.slug}`),
  ...products.map((p) => `/products/${p.id}`),
  ...recipes.map((r) => `/recipes/${r.id}`),
];
