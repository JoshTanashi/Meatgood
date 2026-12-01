// Local static server that behaves like Vercel with cleanUrls: /stores -> stores.html, unknown -> 404.html (status 404).
// Usage: npm run build && npm run serve
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { brotliCompressSync, constants } from 'node:zlib';

const ROOT = 'dist';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.xml': 'application/xml', '.txt': 'text/plain', '.svg': 'image/svg+xml' };
const isFile = (p) => stat(p).then((s) => s.isFile(), () => false);

createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  const tries = path === '/' ? ['index.html'] : [path, `${path.replace(/\/$/, '')}.html`];
  for (const t of tries) {
    const file = join(ROOT, t);
    if (await isFile(file)) {
      const type = TYPES[extname(file)] || 'application/octet-stream';
      let body = await readFile(file);
      const headers = { 'Content-Type': type };
      // Compress text like Vercel does, so local Lighthouse runs are representative.
      if (/text|javascript|xml/.test(type) && /\bbr\b/.test(req.headers['accept-encoding'] || '')) {
        body = brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 9 } });
        headers['Content-Encoding'] = 'br';
      }
      res.writeHead(200, headers);
      return res.end(body);
    }
  }
  res.writeHead(404, { 'Content-Type': TYPES['.html'] });
  res.end(await readFile(join(ROOT, '404.html')));
}).listen(process.env.PORT || 4173, () => console.log(`http://localhost:${process.env.PORT || 4173}`));
