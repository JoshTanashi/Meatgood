import { useState } from 'react';
import { Link } from 'react-router';
import { products, stores } from '../lib/data.js';
import { addToCart, cartLines, clearCart, orderMessage, useCart } from '../lib/cart.js';
import { useWa } from '../lib/useWhatsapp.js';
import { Seo } from '../lib/seo.jsx';
import PageHead from '../components/PageHead.jsx';
import SizeChips from '../components/SizeChips.jsx';
import { Icon } from '../components/Sprite.jsx';
import { WaIcon } from '../components/Fab.jsx';

const BIG = /^(3kg|5kg|5L|20L)$/;
const bulkList = products.filter((p) => p.collections.includes('bulk') || p.sizes.some((s) => BIG.test(s)));

export default function Trade() {
  const cart = useCart();
  const lines = cartLines(cart);
  const wa = useWa();
  const [business, setBusiness] = useState('');
  const [fulfil, setFulfil] = useState('Collect');
  const [store, setStore] = useState(stores[0].short);
  const [copied, setCopied] = useState('');
  const msg = orderMessage(cart, { business, fulfil, store });
  const copy = () => navigator.clipboard.writeText(msg).then(() => setCopied('Copied. Paste it into WhatsApp.'), () => setCopied('Copy is blocked here. Select the text above instead.'));

  return (
    <>
      <Seo title="Bulk and trade orders" path="/trade" description="Bulk orders for take-aways, spazas and caterers: 5kg Russians and viennas, 3kg polony, 5L sauces and 20L pan oil. Build your list and send it on WhatsApp." />
      <section className="band soft">
        <div className="wrap"><PageHead eyebrow="For take-aways, spazas and caterers" title={<>Build a <em className="accent">bulk</em> order</>} lead="Pick your products and pack sizes, then send the list to us on WhatsApp. We confirm prices and stock." /></div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div className="stack sticky-col" style={{ gap: 14 }}>
            <h2>Your order</h2>
            {lines.length ? (
              <ul className="list">
                {lines.map((l) => (
                  <li key={l.key} className="card line-item">
                    <span><b>{l.product.name}</b><br /><span className="muted">{l.size}</span></span>
                    <span className="qty">
                      <button type="button" aria-label={`One less ${l.product.name} ${l.size}`} onClick={() => addToCart(l.key, -1)}>−</button>
                      <output aria-live="polite">{l.qty}</output>
                      <button type="button" aria-label={`One more ${l.product.name} ${l.size}`} onClick={() => addToCart(l.key, 1)}>+</button>
                    </span>
                  </li>
                ))}
              </ul>
            ) : <p className="muted">Nothing added yet. Tap a pack size to start.</p>}
            <div className="split" style={{ gap: 12 }}>
              <label>Business name<input value={business} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" /></label>
              <label>Collect or delivery<select value={fulfil} onChange={(e) => setFulfil(e.target.value)}><option>Collect</option><option>Delivery (ask about areas)</option></select></label>
              <label>Store<select value={store} onChange={(e) => setStore(e.target.value)}>{stores.map((s) => <option key={s.id}>{s.short}</option>)}</select></label>
            </div>
            <b>Message to send</b>
            <div className="msg">{msg}</div>
            <div className="row">
              {lines.length
                ? <a className="btn btn-p" href={wa(msg)} target="_blank" rel="noopener"><WaIcon />Send on WhatsApp</a>
                : <button type="button" className="btn btn-p" disabled>Send on WhatsApp</button>}
              <button type="button" className="btn btn-o" onClick={copy}>Copy message</button>
              {lines.length > 0 && <button type="button" className="link-btn" onClick={clearCart}>Clear order</button>}
            </div>
            <p className="note" aria-live="polite">{copied || 'Your list is saved on this phone, so you can come back to it later.'}</p>
          </div>
          <div className="stack" style={{ gap: 14 }}>
            <h2>Add products</h2>
            <ul className="list">
              {bulkList.map((p) => (
                <li key={p.id} className="card pick-item">
                  <Icon id={p.icon} />
                  <div className="stack-s" style={{ flex: 1, gap: 6 }}>
                    <Link to={`/products/${p.id}`} style={{ color: 'inherit', fontWeight: 700 }}>{p.name}</Link>
                    <SizeChips product={p} />
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/products">Need something else? Browse all products</Link>
          </div>
        </div>
      </section>
    </>
  );
}
