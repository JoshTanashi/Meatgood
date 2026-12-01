import Picture from './Picture.jsx';

/** Product art: the real photo when we have one, else the drawn illustration. */
export default function Art({ product, icon, tall = false, eager = false, sizes }) {
  const img = product?.image;
  return (
    <div className={`art${tall ? ' tall' : ''}`}>
      {img ? (
        <Picture img={img} eager={eager} sizes={sizes || '(max-width: 520px) 92vw, 300px'} />
      ) : (
        <svg viewBox="0 0 120 80" aria-hidden="true"><use href={`#${icon || product.icon}`} /></svg>
      )}
    </div>
  );
}
