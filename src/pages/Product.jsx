import { Link, useParams } from 'react-router';
import { brandByKey, collectionByKey, isFoodSafetyBrand, productById, products } from '../lib/data.js';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import { productLd } from '../lib/schema.js';
import Art from '../components/Art.jsx';
import PageHead from '../components/PageHead.jsx';
import ProductCard from '../components/ProductCard.jsx';
import SizeChips from '../components/SizeChips.jsx';
import { WaButton } from '../components/Fab.jsx';
import NotFound from './NotFound.jsx';

function related(p) {
  const score = (x) => (x.category === p.category ? 2 : 0) + x.collections.filter((c) => p.collections.includes(c)).length + (x.brand !== p.brand ? 0.5 : 0);
  return products.filter((x) => x.id !== p.id).map((x) => [score(x), x]).filter(([s]) => s >= 1)
    .sort((a, b) => b[0] - a[0]).slice(0, 4).map(([, x]) => x);
}

export default function Product() {
  const p = productById[useParams().id];
  if (!p) return <NotFound />;
  const b = brandByKey[p.brand];
  const rel = related(p);
  return (
    <>
      <Seo title={p.name} path={`/products/${p.id}`} description={`${b.name} ${p.name}. ${p.blurb} Pack sizes: ${p.sizes.join(', ')}.`}
        image={p.image ? `/images/${p.image.src}-${p.image.w[1]}.webp` : undefined} jsonLd={productLd(p)} />
      <section className="band soft">
        <div className="wrap hero">
          <div className="wz"><Art product={p} tall eager sizes="(max-width: 760px) 92vw, 46vw" /></div>
          <div className="stack" style={{ gap: 14 }}>
            <nav aria-label="Breadcrumb" className="note"><Link to="/products">Products</Link> / <Link to={`/brands/${b.slug}`}>{b.name}</Link> · {p.category}</nav>
            <PageHead title={p.name} lead={p.blurb} i={1} />
            <div className="wz stack-s" style={beat(2)}>
              <b>Pack sizes</b>
              <SizeChips product={p} />
              <p className="note">Tap a size to add it to your bulk order.</p>
            </div>
            <div className="row wz" style={beat(3)}>
              <WaButton text={`Hi Meat Good, do you have ${p.name} in stock?`} />
              <Link className="btn btn-o" to="/trade">View bulk order</Link>
            </div>
            {isFoodSafetyBrand(p.brand) && (
              <p className="note wz" style={beat(3)}>Keep refrigerated. Check the production date stamp. <Link to="/food-safety">How we keep it safe</Link></p>
            )}
            {p.collections.length > 0 && (
              <div className="chips wz" style={beat(4)}>
                {p.collections.map((c) => <Link key={c} className="chip" to={`/products?col=${c}`}>{collectionByKey[c].label}</Link>)}
              </div>
            )}
          </div>
        </div>
      </section>
      {rel.length > 0 && (
        <section className="band">
          <div className="wrap stack">
            <h2>Goes well with</h2>
            <div className="grid">{rel.map((x, i) => <ProductCard key={x.id} p={x} i={i} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
