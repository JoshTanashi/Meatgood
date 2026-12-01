// The waltz: items enter on the beat (0.4s). Index is capped at 5 so long lists never wait.
export const beat = (i = 0) => ({ '--i': Math.min(i, 5) });
export const reducedMotion = () =>
  typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
