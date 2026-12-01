import { useSearchParams } from 'react-router';
import { brands, collectionByKey, collections, products } from '../lib/data.js';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import PageHead from '../components/PageHead.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function Products() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const brand = params.get('brand') || 'all';
  const col = params.get('col') || 'all';
  const set = (k, v) => {
    const next = new URLSearchParams(params);
    if (!v || v === 'all') next.delete(k); else next.set(k, v);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = products.filter((p) =>
    (brand === 'all' || p.brand === brand) &&
    (col === 'all' || p.collections.includes(col)) &&
    words.every((w) => `${p.name} ${p.category} ${p.blurb}`.toLowerCase().includes(w)));

  return (
    <section className="band">
      <Seo title="All products" path="/products" description={`${products.length} products across Meat Good, Mr Cheeze, Juiceland and Master Sauce: polony, Russians, viennas, cheese, 5L juice and sauces.`} />
      <div className="wrap stack">
        <PageHead eyebrow="All products" title="The full range" lead={`${products.length} products across four brands. Pack sizes as listed by the factory.`} />
        <form role="search" className="wz" style={{ ...beat(1), maxWidth: 520 }} onSubmit={(e) => e.preventDefault()}>
          <label>Search products
            <input type="search" value={q} placeholder="Polony, Russians, sauce" onChange={(e) => set('q', e.target.value)} enterKeyHint="search" />
          </label>
        </form>
        <div className="chips wz" style={beat(1)} role="group" aria-label="Filter by brand">
          {[['all', 'All brands'], ...brands.map((b) => [b.key, b.name])].map(([v, l]) => (
            <button key={v} type="button" className="chip" aria-pressed={brand === v} onClick={() => set('brand', v)}>{l}</button>
          ))}
        </div>
        <div className="chips wz" style={beat(2)} role="group" aria-label="Filter by collection">
          {[['all', 'Every collection'], ...collections.map((c) => [c.key, c.label])].map(([v, l]) => (
            <button key={v} type="button" className="chip" aria-pressed={col === v} onClick={() => set('col', v)}>{l}</button>
          ))}
        </div>
        {col !== 'all' && collectionByKey[col] && <p className="muted">{collectionByKey[col].description}</p>}
        <h2 className="sr" aria-live="polite">{list.length} products shown</h2>
        <div className="grid">
          {list.length
            ? list.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)
            : <div className="stack-s"><p className="muted">Nothing matches that search. Try "polony", or</p>
                <button type="button" className="btn btn-o" style={{ justifySelf: 'start' }} onClick={() => setParams({}, { replace: true })}>Clear the filters</button></div>}
        </div>
      </div>
    </section>
  );
}
