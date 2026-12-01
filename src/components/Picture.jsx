/** Responsive WebP from /public/images: name-<width>.webp. Lazy unless `eager`. */
export default function Picture({ img, sizes = '(max-width: 760px) 92vw, 46vw', eager = false, className }) {
  const { src, w, ratio, alt } = img;
  const largest = w[w.length - 1];
  return (
    <img
      className={className}
      src={`/images/${src}-${largest}.webp`}
      srcSet={w.map((x) => `/images/${src}-${x}.webp ${x}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      style={{ aspectRatio: ratio }}
    />
  );
}
