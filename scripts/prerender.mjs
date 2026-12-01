// Renders every route to static HTML after `vite build`, so phones get a full page
// before any JS runs, and search engines see real titles, descriptions and schema.org data.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = 'dist';
const SITE = 'https://www.meatgood.co.za';
let template = await readFile(join(DIST, 'index.html'), 'utf8');
// Inline the (small) stylesheet: one less render-blocking request on slow connections.
template = await (async () => {
  const m = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
  if (!m) return template;
  const css = await readFile(join(DIST, m[1]), 'utf8');
  return template.replace(m[0], () => `<style>${css}</style>`);
})();
const { render, routes, PREPAINT, brandForPath } = await import(pathToFileURL('dist-ssr/entry-server.js').href);

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function page(url, html, head) {
  let out = template.replace('<!--PREPAINT-->', PREPAINT).replace('<!--APP-->', html);
  if (head?.title) {
    const desc = esc(head.description);
    out = out
      .replace(/<title>.*?<\/title>/, `<title>${esc(head.title)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, `$1${desc}`)
      .replace(/(<link rel="canonical" href=")[^"]*/, `$1${esc(head.url)}`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(head.title)}`)
      .replace(/(<meta property="og:description" content=")[^"]*/, `$1${desc}`)
      .replace(/(<meta property="og:url" content=")[^"]*/, `$1${esc(head.url)}`)
      .replace(/(<meta property="og:image" content=")[^"]*/, `$1${esc(head.image)}`);
  }
  // Brand and product pages carry their own theme; other pages keep the visitor's last brand.
  const forced = brandForPath(url);
  if (forced) out = out.replace('<html lang="en-ZA" data-brand="meat">', `<html lang="en-ZA" data-brand="${forced}" data-fixed>`);
  if (url === '/welcome' || url === '/admin' || url === '/404') out = out.replace('<meta name="description"', '<meta name="robots" content="noindex"><meta name="description"');
  return out;
}

async function write(file, content) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
}

for (const url of routes) {
  const { html, head } = render(url);
  // Flat files (/stores -> stores.html) match Vercel's cleanUrls.
  await write(url === '/' ? join(DIST, 'index.html') : join(DIST, `${url.slice(1)}.html`), page(url, html, head));
}

// 404 page (served with a real 404 status by Vercel) and the client-only admin shell.
const nf = render('/this-page-does-not-exist');
await write(join(DIST, '404.html'), page('/404', nf.html, nf.head));
await write(join(DIST, 'admin.html'), page('/admin', '', { title: 'Staff admin | Meat Good', description: 'Staff only.', url: SITE + '/admin', image: SITE + '/images/og-default.jpg' }));

const today = new Date().toISOString().slice(0, 10);
const indexable = routes.filter((r) => r !== '/welcome');
await write(join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable
    .map((r) => `  <url><loc>${SITE}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
await write(join(DIST, 'robots.txt'), `User-agent: *\nDisallow: /admin\nDisallow: /welcome\n\nSitemap: ${SITE}/sitemap.xml\n`);

await rm('dist-ssr', { recursive: true, force: true });
console.log(`prerendered ${routes.length} routes + 404 + admin shell, sitemap.xml, robots.txt`);
