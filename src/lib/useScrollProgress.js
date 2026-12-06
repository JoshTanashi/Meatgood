import { useEffect, useRef } from 'react';

const clamp = (v) => Math.min(1, Math.max(0, v));

/**
 * Raw scroll progress through an element: 0 when its top reaches the top of the screen,
 * 1 when its bottom reaches the bottom. The value is kept in a ref (read it inside a rAF loop),
 * so scrolling never re-renders React.
 */
export function useScrollProgress(ref) {
  const p = useRef(0);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      p.current = clamp(-r.top / Math.max(1, el.offsetHeight - innerHeight));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [ref]);
  return p;
}
