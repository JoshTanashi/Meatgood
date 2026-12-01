import { useRef, useState } from 'react';
import { addToCart, cartKey } from '../lib/cart.js';

/** Tap a pack size to add it to the bulk order. Announces the change for screen readers. */
export default function SizeChips({ product }) {
  const [added, setAdded] = useState(null);
  const t = useRef();
  const add = (size) => {
    addToCart(cartKey(product.id, size));
    setAdded(size);
    clearTimeout(t.current);
    t.current = setTimeout(() => setAdded(null), 1400);
  };
  return (
    <>
      <div className="chips">
        {product.sizes.map((s) => (
          <button key={s} type="button" className={`chip${added === s ? ' added' : ''}`} onClick={() => add(s)}
            aria-label={`Add ${product.name}, ${s}, to bulk order`}>
            {added === s ? 'Added ✓' : <>{s} <span aria-hidden="true">+</span></>}
          </button>
        ))}
      </div>
      <p className="sr" aria-live="polite">{added ? `${product.name}, ${added}, added to your bulk order.` : ''}</p>
    </>
  );
}
