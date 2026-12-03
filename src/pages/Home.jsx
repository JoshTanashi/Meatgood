import { Link } from 'react-router';
import { brands, collections, stores } from '../lib/data.js';
import { Seo } from '../lib/seo.jsx';
import { storesLd } from '../lib/schema.js';
import { site } from '../lib/data.js';
import HeroMedia from '../components/HeroMedia.jsx';
import StoreCard from '../components/StoreCard.jsx';
import Picture from '../components/Picture.jsx';
import Scene from '../components/Scene.jsx';
import { Squiggle, Stamp } from '../components/Deco.jsx';

const IMG = (src, w, alt) => ({ src, w, ratio: 'auto', alt });

function Collage() {
  if (site.heroVideo) return <HeroMedia icons={[]} />;
  return (
    <div className="collage">
      <div className="c-arch"><Scene plain tall icons={['i-polony', 'i-russian', 'i-vienna']} label="Polony, Russians and viennas on a butcher's block" /></div>
      <div className="c-round"><Picture eager img={IMG('cheddar-slices', [480, 960], 'Mr Cheeze cheddar slices with a toasted sandwich')} sizes="(max-width: 760px) 40vw, 220px" /></div>
      <div className="c-card"><Picture img={IMG('master-sauces-range', [640, 1280], 'Master Sauces bottles with chicken and chips')} sizes="(max-width: 760px) 52vw, 300px" /></div>
      <Stamp />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Seo path="/" description="Polony, Russians and viennas made in our own Ga-Rankuwa factory, plus Mr Cheeze, Juiceland and Master Sauce. Family owned for over 30 years." jsonLd={storesLd()} />

      <section className="band soft">
        <div className="wrap hero">
          <div className="stack" style={{ gap: 18 }}>
            <p className="eyebrow">Family owned, Ga-Rankuwa</p>
            <h1>Made in our <em className="accent">own</em> factory. Priced for our community.</h1>
            <Squiggle />
            <p className="lead">Polony, Russians and viennas from the Meat Good factory, plus everything for your household at our Cash N Carry.</p>
            <div className="row" style={{ marginTop: 6 }}>
              <Link className="btn btn-p" to="/specials">This week's specials</Link>
              <Link className="btn btn-o" to="/products">Shop the range</Link>
            </div>
          </div>
          <Collage />
        </div>
      </section>

      <section className="band" aria-labelledby="brands-h">
        <div className="wrap stack" style={{ gap: 26 }}>
          <div className="row between" style={{ alignItems: 'end' }}>
            <h2 id="brands-h">Four brands, <em className="accent">one</em> family</h2>
            <Link className="arrow-link" to="/products">All 28 products</Link>
          </div>
          <ul className="brand-list">
            {brands.map((b, i) => (
              <li key={b.key}>
                <Link className="brand-row" to={`/brands/${b.slug}`} style={{ '--row-col': b.color }}>
                  <span className="num">0{i + 1}</span>
                  <span>
                    <h3>{b.name}</h3>
                    <p>{b.sub}</p>
                  </span>
                  <span className="thumb" style={{ background: b.soft }}>
                    {b.card || b.hero
                      ? <Picture img={b.card || b.hero} sizes="150px" />
                      : <svg viewBox="0 0 120 80" aria-hidden="true"><use href={`#${b.icon}`} /></svg>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="col-h">
        <div className="wrap split" style={{ alignItems: 'center' }}>
          <div className="stack-s">
            <p className="eyebrow">Shop by collection</p>
            <h2 id="col-h">Picked for how you <em className="accent">really</em> eat</h2>
            <p className="lead">Ready-made lists for kotas, the braai, lunchboxes and big take-away orders.</p>
          </div>
          <div className="tags">
            {collections.map((c) => (
              <Link key={c.key} className="price-tag" to={`/products?col=${c.key}`}>
                <h3>{c.label}</h3><span>{c.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split" style={{ alignItems: 'center' }}>
          <div className="stack" style={{ gap: 16 }}>
            <Stamp text="Dated · Checked · Safe · Dated · Checked · Safe · " center="✓" />
            <h2>Every polony <em className="accent">dated</em> before it leaves</h2>
            <p className="lead">Cooled twice and stamped with its production date in our cold room. See the eight steps from delivery to your table.</p>
            <div className="row"><Link className="btn btn-k" to="/food-safety">Food safety</Link><Link className="arrow-link" to="/factory">How it's made</Link></div>
          </div>
          <div className="board stack" style={{ borderRadius: 40, padding: 'clamp(28px, 4vw, 48px)', gap: 16 }}>
            <span className="tag">Trade</span>
            <h2>Feeding a <em className="accent">take-away?</em></h2>
            <p className="muted">5kg Russians and viennas, 3kg polony, 5L sauces and 20L pan oil. Build your list and send it on WhatsApp.</p>
            <div className="row"><Link className="btn btn-p" to="/trade">Build a bulk order</Link></div>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="stores-h">
        <div className="wrap stack" style={{ gap: 28 }}>
          <h2 id="stores-h">Come <em className="accent">see</em> us</h2>
          <div className="split">{stores.map((s) => <StoreCard key={s.id} store={s} h="h3" />)}</div>
        </div>
      </section>
    </>
  );
}
