import { Link, useParams } from 'react-router';
import { brandBySlug, products } from '../lib/data.js';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import PageHead from '../components/PageHead.jsx';
import Scene from '../components/Scene.jsx';
import Picture from '../components/Picture.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { WaButton } from '../components/Fab.jsx';
import NotFound from './NotFound.jsx';

export default function Brand() {
  const b = brandBySlug[useParams().slug];
  if (!b) return <NotFound />;
  const ps = products.filter((p) => p.brand === b.key);
  return (
    <>
      <Seo title={b.name} path={`/brands/${b.slug}`} description={`${b.name}: ${b.sub}`} image={b.hero ? `/images/${b.hero.src}-${b.hero.w[1]}.webp` : undefined} />
      <section className="band soft">
        <div className="wrap hero">
          <div className="stack">
            <span className="tag wz">{b.tag}</span>
            <PageHead title={b.line} lead={b.sub} i={1} />
            <div className="row wz" style={beat(2)}>
              <WaButton text={`Hi Meat Good, I would like to order ${b.name} products.`} />
              <Link className="btn btn-o" to={`/products?brand=${b.key}`}>See all {b.name}</Link>
            </div>
          </div>
          <div className="wz" style={beat(1)}>
            {b.hero
              ? <div className="photo hero-photo"><Picture img={b.hero} eager /></div>
              : <Scene icons={[b.icon, ps[1]?.icon || b.icon, b.icon]} label={`${b.name} products on a butcher's block`} />}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap stack">
          <h2 className="wz">The {b.name} range</h2>
          <div className="grid">{ps.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>
        </div>
      </section>
      <section className="band board">
        <div className="wrap row between">
          <div className="stack-s"><h2>This week's specials</h2><p className="muted">New flyer every week, in store and on WhatsApp.</p></div>
          <Link className="btn btn-p" to="/specials">View specials</Link>
        </div>
      </section>
    </>
  );
}
