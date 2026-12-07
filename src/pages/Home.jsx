import { useRef } from 'react';
import { Link } from 'react-router';
import { products, stores } from '../lib/data.js';
import { Seo } from '../lib/seo.jsx';
import { storesLd } from '../lib/schema.js';
import { useWa } from '../lib/useWhatsapp.js';
import Picture from '../components/Picture.jsx';
import FilmStage from '../components/home/FilmStage.jsx';
import Spacer from '../components/home/Spacer.jsx';

const CALL = stores[0];

// Shared SVG paint for the drawn stand-ins (prefixed so ids never clash with the sprite).
const Defs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="mg-slice" cx="40%" cy="38%" r="65%"><stop offset="0" stopColor="#F7C2B6" /><stop offset=".7" stopColor="#E59A8B" /><stop offset="1" stopColor="#C9705F" /></radialGradient>
      <linearGradient id="mg-rus" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C46A43" /><stop offset=".5" stopColor="#8E3420" /><stop offset="1" stopColor="#4E1A0E" /></linearGradient>
      <filter id="mg-soft"><feGaussianBlur stdDeviation="10" /></filter>
    </defs>
  </svg>
);

// The three brand chapters of the film zone. Text sits on the side opposite the meal.
const CHAPTERS = [
  { key: 'meat', id: 'meat-good', side: 'L', n: '01', label: 'Meat Good', em: 'Meat', rest: ' Good', col: '#F08A80',
    text: 'Our family-recipe French Polony, cut thick, with a smoked Russian sizzling on top. Made in our own factory in Ga-Rankuwa.' },
  { key: 'cheese', id: 'mr-cheeze', side: 'L', n: '02', label: 'Mr Cheeze', em: 'Mr', rest: ' Cheeze', col: '#F2C14E',
    text: 'Processed cheddar that drapes right over the edge. Slices in 24, 40 and 60 packs, plus cheese spread.' },
  { key: 'sauce', id: 'master-sauce', side: 'L', n: '03', label: 'Master Sauce', em: 'Master', rest: ' Sauce', col: '#9FD6A4',
    text: 'Dip Some More, drizzled and dripping. Sauces from 700ml bottles to 20L for take-away kitchens.' },
];

const realSizes = (p) => p.sizes.filter((s) => /\d/.test(s) && s.length < 12);
const chip = (p, i) => {
  const s = realSizes(p);
  return i < 2 && s.length ? `${p.name} · ${s.join(', ')}` : p.name;
};

function FilmZone() {
  const zone = useRef(null);
  const wa = useWa();
  return (
    <div className="vz" id="brands" ref={zone} data-step="0">
      <div className="filmwrap" aria-hidden="true">
        <div className="film"><div className="field" /><FilmStage zone={zone} /><div className="vign" /></div>
      </div>
      <section className="cp" data-a="L" data-step="0" style={{ minHeight: '110svh' }} aria-labelledby="film-h">
        <div className="bt">
          <span className="lab" style={{ color: '#F0A39C' }}>Three brands, one family</span>
          <h2 id="film-h" className="big">Three Brands.<br />One Proper Meal.</h2>
          <p>Keep scrolling. Every brand brings something to the plate.</p>
        </div>
      </section>
      {CHAPTERS.map((c, ci) => (
        <section key={c.key} className="cp" id={c.id} data-a={c.side} data-step={ci + 1} aria-labelledby={`${c.id}-h`}>
          <div className="bt">
            <span className="lab" style={{ color: c.col }}>{c.n} · {c.label}</span>
            <h2 id={`${c.id}-h`} className="big"><em>{c.em}</em>{c.rest}</h2>
            <p>{c.text}</p>
            <div className="pchips">
              {products.filter((p) => p.brand === c.key).map((p, i) => (
                <Link key={p.id} to={`/products/${p.id}`}>{chip(p, i)}</Link>
              ))}
            </div>
            <div className="row">
              <a className={`btn ${ci === 0 ? 'red' : 'ghost'}`} href={wa(`Hi Meat Good, I would like to order ${c.label} products.`)} target="_blank" rel="noopener">Order {c.label}</a>
              <Link className="arrow-link" style={{ color: '#F3E6D6' }} to={`/brands/${c.id}`}>See the range</Link>
            </div>
          </div>
        </section>
      ))}
      <section className="cp" data-a="L" data-step="4" style={{ minHeight: '130svh' }} aria-labelledby="finale-h">
        <div className="bt">
          <h2 id="finale-h" className="big">That's a <em>Meat Good</em> Meal.</h2>
          <Link className="btn red" to="/specials">Get this week's specials</Link>
        </div>
      </section>
    </div>
  );
}

const CARDS = [
  { h: 'For Home', p: 'Sandwiches, lunchboxes and suppers. Polony, viennas, cheese slices and sauces for the whole house.', cta: 'Shop the range', to: '/products?col=lunchbox',
    img: { src: 'card-home', w: [480, 960], ratio: '4/5', alt: 'A lunchbox with a polony and cheese sandwich, viennas and apple' } },
  { h: 'For Take-Aways', p: '5kg Russians and viennas, 3kg polony, 5L sauces and 20L pan oil. Order in bulk on WhatsApp.', cta: 'Bulk order', to: '/trade',
    img: { src: 'card-takeaway', w: [480, 960], ratio: '4/5', alt: 'A take-away prep counter stacked with Russians, viennas, polony and sauces' } },
  { h: 'For Stokvels and Events', p: 'Braai packs, wors and burger loaf for big groups. Ask the store about stokvel packs.', cta: 'Ask the store', wa: 'Hi Meat Good, I would like to ask about stokvel and event packs.',
    img: { src: 'card-events', w: [480, 960], ratio: '4/5', alt: 'A big braai loaded with wors, Russians and patties for an event' } },
];

export default function Home() {
  const wa = useWa();
  return (
    <div className="home">
      <Seo path="/" image="/images/og-meal.jpg"
        description="Polony, Russians and viennas made in our own Ga-Rankuwa factory, plus Mr Cheeze and Master Sauce. Family owned for over 30 years."
        jsonLd={storesLd()} />
      <Defs />

      <section className="hm-hero" aria-labelledby="hero-h">
        <picture>
          <source media="(max-width: 760px)" srcSet="/images/hero-mobile-540.webp 540w, /images/hero-mobile-752.webp 752w" sizes="100vw" width="752" height="1344" />
          <img className="hm-shot" src="/images/hero-board-1344.webp"
            srcSet="/images/hero-board-960.webp 960w, /images/hero-board-1344.webp 1344w"
            sizes="62vw" width="1344" height="752" fetchPriority="high" decoding="async"
            alt="Smoked Russians and sliced French Polony on a wooden board over braai coals" />
        </picture>
        <div className="hc">
          <span className="lab" style={{ color: '#F0A39C' }}>Family owned · Over 30 years · Ga-Rankuwa</span>
          <h1 id="hero-h">Made in Our Factory. Priced for Our Community.</h1>
          <p>Polony, Russians and viennas from our own factory, smoked in our own ovens and sold at our Cash N Carry. Quality you can taste, at prices you can afford.</p>
          <div className="row">
            <a className="btn red" href={wa('Hi Meat Good, I would like to place an order.')} target="_blank" rel="noopener">Order on WhatsApp</a>
            <a className="btn ghost" href={`tel:${CALL.tel}`}>Call {CALL.phone}</a>
          </div>
        </div>
      </section>

      <section className="proof" aria-label="Meat Good in numbers">
        <div className="pf">
          <div className="stat"><b>30+</b><span>years making cold meats</span></div>
          <div className="stat"><b>4</b><span>house brands</span></div>
          <div className="stat"><b>2</b><span>stores</span></div>
          <div className="pbrands"><span style={{ color: '#F08A80' }}>Meat Good</span><span>Mr Cheeze</span><span>Master Sauce</span></div>
        </div>
      </section>

      <FilmZone />

      <Spacer variant="cheese" />
      <section className="hband dark-band" id="for-you" aria-labelledby="feed-h" style={{ paddingTop: 'clamp(90px,10vw,140px)' }}>
        <div className="wrap">
          <div className="center-t">
            <span className="lab" style={{ color: '#F08A80' }}>For everyone we feed</span>
            <h2 id="feed-h">Whatever You're Feeding.</h2>
            <p className="lead">From a family supper to a take-away kitchen running all week, there's a pack size for you.</p>
          </div>
          <div className="feed">
            {CARDS.map((c) => (
              <article key={c.h} className="fcard">
                <Picture img={c.img} sizes="(max-width: 760px) 92vw, 400px" />
                <div className="cb">
                  <h3>{c.h}</h3><p>{c.p}</p>
                  {c.to
                    ? <Link className="btn red arrow" to={c.to}>{c.cta}<i aria-hidden="true">→</i></Link>
                    : <a className="btn red arrow" href={wa(c.wa)} target="_blank" rel="noopener">{c.cta}<i aria-hidden="true">→</i></a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hband" id="story" aria-labelledby="story-h">
        <div className="wrap">
          <div className="center-t">
            <span className="lab" style={{ color: 'var(--ac-text)' }}>Our recipe</span>
            <h2 id="story-h">The Recipe Speaks for Itself.</h2>
            <p className="lead">Our French Polony is a family recipe, made to stay whole through every slice. Every batch is smoked in our ovens, cooled, and <Link to="/food-safety">stamped with its production date</Link> before it leaves our cold room.</p>
          </div>
          <div className="rcollage">
            <Picture img={{ src: 'smokehouse', w: [640, 1200], ratio: '4/3', alt: 'Smoked Russians hanging in a smokehouse' }} sizes="(max-width: 760px) 92vw, 600px" />
            <Picture img={{ src: 'polony-slicing', w: [640, 1200], ratio: '4/3', alt: 'French Polony being sliced on a wooden board' }} sizes="(max-width: 760px) 92vw, 560px" />
            <div className="float">
              <span className="lab" style={{ color: 'var(--ac-text)' }}>From our factory</span>
              <h3>Our Recipe. Our Factory. Your Table.</h3>
              <Link className="btn dark" to="/factory">See how it's made</Link>
            </div>
          </div>
        </div>
      </section>

      <Spacer variant="sauce" />
      <section className="hband close" id="visit" aria-labelledby="visit-h">
        <div className="wrap">
          <div className="center-t">
            <span className="lab">Visit or order</span>
            <h2 id="visit-h">Come Hungry. Leave Happy.</h2>
            <p className="lead">New specials every week. Get the flyer on WhatsApp, or pop in to either store.</p>
            <div className="row" style={{ justifyContent: 'center' }}>
              <a className="btn dark" href={wa('Hi Meat Good, please add me to your weekly specials list.')} target="_blank" rel="noopener">Get specials on WhatsApp</a>
              <a className="btn ghost" href={`tel:${CALL.tel}`}>Call {CALL.phone}</a>
            </div>
          </div>
          <div className="hstores">
            {stores.map((s) => (
              <div key={s.id} className="st">
                <h3>{s.name}</h3>
                <span>{s.street}, {s.short}</span>
                <a href={`tel:${s.tel}`}>{s.phone}</a>
                <span style={{ opacity: 0.85 }}>{s.inside}</span>
                <Link to="/stores">Hours and directions</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
