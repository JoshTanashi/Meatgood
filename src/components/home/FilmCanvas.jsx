import { useEffect, useRef } from 'react';
import film from '../../data/film.json';
import { useScrollProgress } from '../../lib/useScrollProgress.js';

/*
 * The brand film: a locked-off square film of the meal being built, scrubbed by scroll.
 * The camera (position, zoom, flip and colour field) is done here, per HOMEPAGE.md section 2.
 */
export const KP = [0, 0.2, 0.4, 0.6, 0.8, 1];
export const K = [
  { x: 0.5, y: 0.56, s: 1, spin: 0, bg: [18, 14, 12] }, // intro
  { x: 0.3, y: 0.6, s: 1.8, spin: 360, bg: [92, 22, 16] }, // Meat Good, deep red
  { x: 0.7, y: 0.5, s: 2.1, spin: 720, bg: [110, 74, 14] }, // Mr Cheeze, gold
  { x: 0.32, y: 0.52, s: 2, spin: 1080, bg: [26, 54, 30] }, // Master Sauce, dark green
  { x: 0.68, y: 0.55, s: 1.35, spin: 1440, bg: [122, 48, 10] }, // Juiceland, burnt orange
  { x: 0.5, y: 0.46, s: 1.3, spin: 1440, bg: [30, 16, 12] }, // finale, no spin
];
// Film time at each camera key, so every brand lands on a finished layer rather than mid-drop:
// K2 polony settled, K3 cheese draped, K4 sauce on, K5 the splash at its peak (film README checkpoints).
const FILM_AT = [0, 0.16, 0.34, 0.52, 0.78, 1];
// Where each keyframe still sits in the film (Save-Data mode shows these only).
const STILL_AT = [0, 0.17, 0.35, 0.53, 0.7, 0.79, 1];


const clamp = (v) => Math.min(1, Math.max(0, v));
const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a, b, t) => a + (b - a) * t;
const pad = (n) => String(n).padStart(3, '0');

function filmTime(p) {
  let i = 0;
  while (i < KP.length - 2 && p > KP[i + 1]) i++;
  return lerp(FILM_AT[i], FILM_AT[i + 1], clamp((p - KP[i]) / (KP[i + 1] - KP[i])));
}

function camera(p) {
  let i = 0;
  while (i < KP.length - 2 && p > KP[i + 1]) i++;
  const t = smoother(clamp((p - KP[i]) / (KP[i + 1] - KP[i])));
  const a = K[i]; const b = K[i + 1];
  return {
    x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), s: lerp(a.s, b.s, t), spin: lerp(a.spin, b.spin, t),
    bg: a.bg.map((v, j) => Math.round(lerp(v, b.bg[j], t))),
    juice: Math.max(0, 1 - Math.abs(p - KP[4]) / 0.12), // weight of the Juiceland extras
  };
}

/** A soft round bokeh sprite, drawn once (canvas blur filters are slow on phones). */
function bokehSprite() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,211,160,1)'); gr.addColorStop(0.55, 'rgba(255,211,160,.55)'); gr.addColorStop(1, 'rgba(255,211,160,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return c;
}

/** Radial feather so the film's black backdrop melts into the colour field. */
function featherMask(size) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'); const h = size / 2;
  const gr = g.createRadialGradient(h, h, size * 0.3, h, h, size * 0.5);
  gr.addColorStop(0, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, size, size);
  return c;
}

const BOKEH = Array.from({ length: 14 }, (_, i) => ({ x: (i * 97 % 100) / 100, y: (i * 53 % 100) / 100, r: 18 + (i * 37 % 46), sp: 0.2 + (i % 5) * 0.08 }));

export default function FilmCanvas({ zone }) {
  const cv = useRef(null);
  const progress = useScrollProgress(zone);

  useEffect(() => {
    const canvas = cv.current;
    const ctx = canvas.getContext('2d');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean(navigator.connection?.saveData);
    const mobile = innerWidth < 700;
    const set = mobile ? film.mobile : film.desktop;
    const srcs = saveData
      ? STILL_AT.map((_, i) => `/film/stills/k${i + 1}-${mobile ? 540 : 960}.webp`)
      : Array.from({ length: set.count }, (_, i) => `/film/${mobile ? 'mobile' : 'desktop'}/f${pad(i + 1)}.webp`);
    const N = srcs.length;
    const frames = new Array(N).fill(null); // loaded <img> or null
    const size = set.size;
    const off = document.createElement('canvas'); off.width = off.height = size;
    const octx = off.getContext('2d');
    const mask = featherMask(size);
    const bokeh = bokehSprite();
    let W = 0, H = 0, cur = progress.current, raf = 0, visible = false, lastKey = '';

    const load = (i) => new Promise((done) => {
      if (frames[i]) return done();
      const img = new Image(); img.decoding = 'async'; img.src = srcs[i];
      img.onload = () => { frames[i] = img; done(); }; img.onerror = done;
    });
    // Poster straight away (below); the rest coarse-to-fine once the zone is near, so scrubbing works early.
    let started = false;
    const preload = async () => {
      if (started) return; started = true;
      const order = [];
      for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < N; i += step) if (!order.includes(i)) order.push(i);
      if (!order.includes(N - 1)) order.splice(1, 0, N - 1);
      let k = 0;
      const worker = async () => { while (k < order.length) await load(order[k++]); };
      await Promise.all(Array.from({ length: 6 }, worker));
    };

    const afterLoad = (fn) => {
      const idle = () => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 300));
      if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true });
    };

    const nearest = (i) => {
      for (let d = 0; d < N; d++) {
        if (frames[i - d]) return frames[i - d];
        if (frames[i + d]) return frames[i + d];
      }
      return null;
    };

    function frameFor(cp) {
      const p = filmTime(cp);
      if (saveData) {
        let i = 0; let best = 1;
        STILL_AT.forEach((s, j) => { const d = Math.abs(s - p); if (d < best) { best = d; i = j; } });
        return { a: nearest(i), b: null, f: 0, key: `s${i}${frames[i] ? 1 : 0}` };
      }
      const pos = p * (N - 1); const i = Math.floor(pos); const f = pos - i;
      const a = frames[i] || nearest(i); const b = f > 0.03 && frames[i + 1] ? frames[i + 1] : null;
      return { a, b, f, key: `${i}:${a?.src}:${b ? f.toFixed(2) : ''}` };
    }

    function resize() {
      const d = Math.min(devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * d); canvas.height = Math.round(H * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      lastKey = '';
    }

    function draw(p, t) {
      const c = camera(p); const mob = W < 700;
      ctx.globalAlpha = 1;
      ctx.fillStyle = `rgb(${c.bg})`; ctx.fillRect(0, 0, W, H);
      const sx = W * (mob ? lerp(0.5, c.x, 0.35) : c.x);
      const sy = H * (mob ? 0.33 : c.y);
      const base = mob ? Math.min(W * 0.62, H * 0.36) * 1.15 : Math.min(W * 0.34, H * 0.5) * 1.3;
      const D = base * c.s;

      // Warm light behind the meal.
      const g = ctx.createRadialGradient(sx, sy, 10, sx, sy, Math.max(W, H) * 0.7);
      g.addColorStop(0, 'rgba(255,190,120,.26)'); g.addColorStop(1, 'rgba(0,0,0,.45)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // Bokeh drifting with the scroll.
      ctx.globalAlpha = 0.16;
      for (const b of BOKEH) {
        const bx = ((b.x + p * b.sp) % 1.1) * W; const by = ((b.y - p * b.sp * 0.6 + 1) % 1) * H;
        ctx.drawImage(bokeh, bx - b.r, by - b.r, b.r * 2, b.r * 2);
      }
      ctx.globalAlpha = 1;

      // The film frame, feathered at source size (cheap), then placed by the camera.
      const fr = frameFor(p);
      if (fr.a) {
        if (fr.key !== lastKey) {
          octx.globalCompositeOperation = 'source-over';
          octx.clearRect(0, 0, size, size);
          octx.globalAlpha = 1; octx.drawImage(fr.a, 0, 0, size, size);
          if (fr.b) { octx.globalAlpha = fr.f; octx.drawImage(fr.b, 0, 0, size, size); octx.globalAlpha = 1; }
          octx.globalCompositeOperation = 'destination-in'; octx.drawImage(mask, 0, 0);
          octx.globalCompositeOperation = 'source-over';
          lastKey = fr.key;
        }
        const rad = reduced ? 0 : (c.spin * Math.PI) / 180;
        const flip = Math.cos(rad); const tilt = (Math.sin(rad) * 4 * Math.PI) / 180;
        ctx.save(); ctx.translate(sx, sy); ctx.rotate(tilt); ctx.scale(Math.max(0.04, Math.abs(flip)), 1);
        ctx.drawImage(off, -D / 2, -D / 2, D, D);
        ctx.restore();
      }

      // Juiceland: a glass beside the meal, filling as you arrive.
      if (c.juice > 0) {
        const S = D * 0.5; const gw = S * 0.3; const gh = S * 0.56;
        const gx = Math.min(sx + S * (mob ? 0.3 : 0.55), W - gw - 12); const gy = sy - S * 0.05;
        ctx.save(); ctx.globalAlpha = c.juice;
        ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + gw * 0.08, gy + gh); ctx.lineTo(gx + gw * 0.92, gy + gh); ctx.lineTo(gx + gw, gy); ctx.closePath(); ctx.fill(); ctx.stroke();
        const lvl = gh * (0.25 + 0.6 * c.juice);
        ctx.fillStyle = '#F29A2E'; ctx.beginPath();
        ctx.moveTo(gx + gw * 0.06, gy + gh - lvl); ctx.lineTo(gx + gw * 0.09, gy + gh - 3); ctx.lineTo(gx + gw * 0.91, gy + gh - 3); ctx.lineTo(gx + gw * 0.94, gy + gh - lvl); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#F29A2E'; ctx.lineWidth = Math.max(4, S * 0.035); ctx.lineCap = 'round';
        const wob = reduced ? 0 : Math.sin(t / 300) * 2;
        ctx.beginPath(); ctx.moveTo(gx + gw * 0.5 + wob, Math.max(0, gy - S * 0.9)); ctx.lineTo(gx + gw * 0.5, gy + gh - lvl); ctx.stroke();
        ctx.restore();
      }
    }

    function loop(t) {
      raf = 0;
      const p = progress.current;
      cur = reduced ? p : cur + (p - cur) * 0.14;
      if (Math.abs(p - cur) < 0.0005) cur = p;
      draw(cur, t);
      if (visible) raf = requestAnimationFrame(loop);
    }

    const io = new IntersectionObserver(([e]) => {
      // Within one screen of the zone: start preloading (once the page itself has loaded,
      // so frames never compete with the hero) and keep drawing; otherwise rest.
      if (e.isIntersecting) afterLoad(preload);
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    }, { rootMargin: '100% 0px', threshold: [0, 0.001] });
    io.observe(zone.current);
    // Draw the poster as soon as it arrives, even before the zone is in view.
    const first = new Image(); first.src = srcs[0];
    first.onload = () => { frames[0] = frames[0] || first; if (!raf) draw(cur, 0); };

    resize();
    addEventListener('resize', resize);
    return () => { io.disconnect(); removeEventListener('resize', resize); cancelAnimationFrame(raf); visible = false; };
  }, [zone, progress]);

  return <canvas ref={cv} />;
}
