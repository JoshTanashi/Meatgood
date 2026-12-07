import { useEffect, useRef } from 'react';
import film from '../../data/film.json';

/*
 * The brand film, stop and go. The meal stays pinned while the brand text scrolls past.
 * When a brand reaches the middle of the screen, the video plays that brand's part of the film
 * at normal speed and holds on its last frame. Scrolling never drives the frames, so nothing
 * stutters on slow phones.
 *
 * Steps: 0 intro (toast), 1 Meat Good (polony and Russian land), 2 Mr Cheeze (cheese drape),
 * 3 Master Sauce (sauce), 4 finale (top toast, splash, settle).
 */
const C = film.clips; // clip boundaries in seconds
const END = 0.06; // stop a hair before a boundary so the next clip's first frame never flashes
export const SEGMENTS = [
  [0, 0],
  [C[0], C[1] - END],
  [C[1], C[2] - END],
  [C[2], C[3] - END],
  [C[3], C[6] - END],
];
// Keyframe stills that match where each step holds (Save-Data mode shows these instead of video).
const STILL = [1, 2, 3, 4, 7];

export default function FilmStage({ zone }) {
  const video = useRef(null);
  const still = useRef(null);

  useEffect(() => {
    const v = video.current;
    const root = zone.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean(navigator.connection?.saveData);
    const mobile = innerWidth < 700;
    const w = mobile ? 540 : 960;
    let step = 0; let target = 0; let raf = 0; let loaded = false;

    const stopAtTarget = () => {
      raf = 0;
      if (v.paused) return;
      if (v.currentTime >= target) { v.pause(); return; }
      raf = requestAnimationFrame(stopAtTarget);
    };

    const show = (next) => {
      const prev = step; step = next;
      root.dataset.step = String(next);
      if (saveData || !loaded) {
        if (still.current) still.current.src = `/film/stills/k${STILL[next]}-${w}.webp`;
        return;
      }
      const [s, e] = SEGMENTS[next];
      cancelAnimationFrame(raf); raf = 0;
      if (reduced || next === 0 || next < prev) {
        // Going back (or no motion wanted): hold on that brand's finished frame.
        v.pause();
        v.currentTime = next === 0 ? 0 : e;
        return;
      }
      // Going forward: if the film is just behind (the previous brand still playing), let it run on
      // into this brand's part; only jump when it is far behind or already past.
      if (v.currentTime > e || v.currentTime < s - 6) v.currentTime = s;
      target = e;
      const p = v.play();
      if (p) p.then(() => { if (!raf) raf = requestAnimationFrame(stopAtTarget); }).catch(() => { v.currentTime = e; });
    };

    // Which brand is in the middle of the screen.
    const sections = [...root.querySelectorAll('[data-step]')];
    const mid = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) show(Number(e.target.dataset.step));
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach((s) => mid.observe(s));

    // Load the video once the page has loaded and the zone is within a screen.
    let near;
    if (saveData) {
      v.hidden = true;
    } else {
      near = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        const start = () => {
          const set = mobile ? film.mobile : film.desktop;
          v.src = v.canPlayType('video/mp4; codecs="avc1.640028"') ? set.mp4 : set.webm;
          v.addEventListener('loadeddata', () => {
            loaded = true; v.classList.add('ready');
            const cur = step; step = 0; show(cur);
          }, { once: true });
          v.load();
        };
        if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
      }, { rootMargin: '100% 0px' });
      near.observe(root);
    }

    return () => { mid.disconnect(); near?.disconnect(); cancelAnimationFrame(raf); };
  }, [zone]);

  return (
    <>
      <img ref={still} className="meal meal-still" src="/film/stills/k1-960.webp" alt="" decoding="async" />
      <video ref={video} className="meal" muted playsInline preload="none" disablePictureInPicture aria-hidden="true" tabIndex={-1} />
    </>
  );
}
