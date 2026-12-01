import { createContext, useContext, useEffect } from 'react';
import { site } from './data.js';

// During prerender the context collects head tags; in the browser the effect updates them.
export const HeadContext = createContext(null);

const DEFAULT_IMG = '/images/og-default.jpg';

export function Seo({ title, description, image = DEFAULT_IMG, path = '', jsonLd }) {
  const full = title ? `${title} | ${site.name}` : `${site.name}: cold meats made in our own factory`;
  const collect = useContext(HeadContext);
  const url = site.url + path;
  if (collect) Object.assign(collect, { title: full, description, image: site.url + image, url });
  useEffect(() => {
    document.title = full;
    const set = (sel, attr, val) => { const el = document.head.querySelector(sel); if (el) el.setAttribute(attr, val); };
    set('meta[name=description]', 'content', description);
    set('meta[property="og:title"]', 'content', full);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:url"]', 'content', url);
    set('meta[property="og:image"]', 'content', site.url + image);
    set('link[rel=canonical]', 'href', url);
  }, [full, description, image, url]);
  return jsonLd ? (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
  ) : null;
}
