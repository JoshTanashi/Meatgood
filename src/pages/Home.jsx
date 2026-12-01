import { Link } from 'react-router';
import { brands, collections, stores } from '../lib/data.js';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import { storesLd } from '../lib/schema.js';
import PageHead from '../components/PageHead.jsx';
import HeroMedia from '../components/HeroMedia.jsx';
import StoreCard from '../components/StoreCard.jsx';
import Picture from '../components/Picture.jsx';

export default function Home() {
  return (
    <>
      <Seo path="/" description="Polony, Russians and viennas made in our own Ga-Rankuwa factory, plus Mr Cheeze, Juiceland and Master Sauce. Family owned for over 30 years." jsonLd={storesLd()} />
      <section className="band soft">
        <div className="wrap hero">
          <div className="stack">
            <PageHead eyebrow="Family owned · Over 30 years" title="Made in our factory. Priced for our community."
              lead="Polony, Russians and viennas from the Meat Good factory, plus everything for your household at our Ga-Rankuwa Cash N Carry." />
            <div className="row wz" style={beat(1)}>
              <Link className="btn btn-p" to="/specials">This week's specials</Link>
              <Link className="btn btn-o" to="/products">Shop the range</Link>
            </div>
          </div>
          <div className="wz" style={beat(1)}><HeroMedia icons={['i-polony', 'i-russian', 'i-cheese', 'i-sauce']} /></div>
        </div>
      </section>

      <section className="band" aria-labelledby="brands-h">
        <div className="wrap stack">
          <h2 id="brands-h" className="wz">Four brands, one family</h2>
          <div className="grid fit">
            {brands.map((b, i) => (
              <Link key={b.key} className="card wz" style={beat(i)} to={`/brands/${b.slug}`}>
                <div className="art" style={{ background: b.soft }}>
                  {b.card ? <Picture img={b.card} sizes="(max-width: 520px) 92vw, 300px" /> : <svg viewBox="0 0 120 80" aria-hidden="true"><use href={`#${b.icon}`} /></svg>}
                </div>
                <span className="row" style={{ gap: 8 }}><span className="dot" style={{ background: b.color }} /><h3>{b.name}</h3></span>
                <span className="muted small">{b.sub}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band board" aria-labelledby="col-h">
        <div className="wrap split">
          <div className="stack-s">
            <h2 id="col-h">Shop by collection</h2>
            <p className="muted">Ready-made picks for how you actually use our products.</p>
          </div>
          <div className="grid fit">
            {collections.map((c, i) => (
              <Link key={c.key} className="card wz" style={beat(i)} to={`/products?col=${c.key}`}>
                <h3>{c.label}</h3><span className="muted small">{c.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div className="card wz" style={{ gap: 14 }}>
            <span className="tag">Trust</span>
            <h2>Dated, checked, safe</h2>
            <p className="muted">Every polony is cooled and stamped with its production date before it leaves our cold room. See the eight steps and how we keep it safe.</p>
            <div className="row"><Link className="btn btn-k" to="/food-safety">Food safety</Link><Link className="btn btn-o" to="/factory">How it's made</Link></div>
          </div>
          <div className="card wz" style={{ ...beat(1), gap: 14 }}>
            <span className="tag">Trade</span>
            <h2>Feeding a take-away?</h2>
            <p className="muted">5kg Russians and viennas, 3kg polony, 5L sauces and 20L pan oil. Build your bulk order and send it on WhatsApp.</p>
            <div className="row"><Link className="btn btn-p" to="/trade">Build a bulk order</Link></div>
          </div>
        </div>
      </section>

      <section className="band soft" aria-label="Our stores">
        <div className="wrap split">{stores.map((s, i) => <StoreCard key={s.id} store={s} i={i} h="h2" />)}</div>
      </section>
    </>
  );
}
