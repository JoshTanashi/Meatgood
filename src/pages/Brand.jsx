import { Link, useParams } from 'react-router';
import { brandBySlug, products } from '../lib/data.js';
import { Seo } from '../lib/seo.jsx';
import PageHead from '../components/PageHead.jsx';
import Scene from '../components/Scene.jsx';
import Picture from '../components/Picture.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { WaButton } from '../components/Fab.jsx';
import { Stamp } from '../components/Deco.jsx';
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
            <span className="tag">{b.tag}</span>
            <PageHead blob={false} title={b.line} lead={b.sub} />
            <div className="row">
              <WaButton text={`Hi Meat Good, I would like to order ${b.name} products.`} />
              <Link className="btn btn-o" to={`/products?brand=${b.key}`}>See all {b.name}</Link>
            </div>
          </div>
          <div className="collage" style={{ aspectRatio: '1 / 1.05' }}>
            <div className="c-arch" style={{ left: '8%', width: '74%', height: '92%' }}>
              {b.hero
                ? <Picture img={{ ...b.hero, ratio: 'auto' }} eager />
                : <Scene plain tall icons={[b.icon, ps[1]?.icon || b.icon, b.icon]} label={`${b.name} products on a butcher's block`} />}
            </div>
            <Stamp text={`${b.name} · ${b.short} · `} center="★" />
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap stack">
          <h2>The <em className="accent">{b.name}</em> range</h2>
          <div className="grid">{ps.map((p) => <ProductCard key={p.id} p={p} />)}</div>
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
