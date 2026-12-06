import { useRef } from 'react';
import { Link } from 'react-router';
import { products, stores } from '../lib/data.js';
import { Seo } from '../lib/seo.jsx';
import { storesLd } from '../lib/schema.js';
import { useWa } from '../lib/useWhatsapp.js';
import FilmCanvas from '../components/home/FilmCanvas.jsx';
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

// The four brand chapters of the film zone. Text sits on the side opposite the meal.
const CHAPTERS = [
  { key: 'meat', id: 'meat-good', side: 'R', n: '01', label: 'Meat Good', em: 'Meat', rest: ' Good', col: '#F08A80',
    text: 'Our family-recipe French Polony, cut thick, with a smoked Russian sizzling on top. Made in our own factory in Ga-Rankuwa.' },
  { key: 'cheese', id: 'mr-cheeze', side: 'L', n: '02', label: 'Mr Cheeze', em: 'Mr', rest: ' Cheeze', col: '#F2C14E',
    text: 'Processed cheddar that drapes right over the edge. Slices in 24, 40 and 60 packs, plus cheese spread.' },
  { key: 'sauce', id: 'master-sauce', side: 'R', n: '03', label: 'Master Sauce', em: 'Master', rest: ' Sauce', col: '#9FD6A4',
    text: 'Dip Some More, drizzled and dripping. Sauces from 700ml bottles to 20L for take-away kitchens.' },
  { key: 'juice', id: 'juiceland', side: 'L', n: '04', label: 'Juiceland', em: 'Juice', rest: 'land', col: '#FFC58A',
    text: 'A cold 5L pour to wash it all down. Mango, Mango Orange, Guava and Tropical.' },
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
    <div className="vz" id="brands" ref={zone}>
      <div className="filmwrap" aria-hidden="true">
        <div className="film"><FilmCanvas zone={zone} /><div className="vign" /></div>
      </div>
      <section className="cp" data-a="C" style={{ minHeight: '110svh' }} aria-labelledby="film-h">
        <div className="bt center-t">
          <span className="lab" style={{ color: '#F0A39C' }}>Four brands, one family</span>
          <h2 id="film-h" className="big">Four Brands.<br />One Proper Meal.</h2>
          <p>Keep scrolling. Every brand brings something to the plate.</p>
        </div>
      </section>
      {CHAPTERS.map((c, ci) => (
        <section key={c.key} className="cp" id={c.id} data-a={c.side} aria-labelledby={`${c.id}-h`}>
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
      <section className="cp" data-a="F" style={{ minHeight: '110svh' }} aria-labelledby="finale-h">
        <div className="bt">
          <h2 id="finale-h" className="big">That's a <em>Meat Good</em> Meal.</h2>
          <Link className="btn red" to="/specials">Get this week's specials</Link>
        </div>
      </section>
    </div>
  );
}

const CARDS = [
  { h: 'For Home', p: 'Sandwiches, lunchboxes and suppers. Polony, viennas, cheese slices and 5L juice for the whole house.', cta: 'Shop the range', to: '/products?col=lunchbox',
    art: <svg viewBox="0 0 400 300" role="img" aria-label="Family meal with polony sandwiches"><rect width="400" height="300" fill="#F2E8DA" /><ellipse cx="200" cy="200" rx="150" ry="50" fill="#fff" /><rect x="120" y="140" width="160" height="50" rx="10" fill="#E9C38A" /><rect x="120" y="128" width="160" height="16" rx="6" fill="#E59A8B" /><rect x="120" y="118" width="160" height="14" rx="6" fill="#F2C14E" /><rect x="120" y="96" width="160" height="26" rx="10" fill="#E9C38A" /></svg> },
  { h: 'For Take-Aways', p: '5kg Russians and viennas, 3kg polony, 5L sauces and 20L pan oil. Order in bulk on WhatsApp.', cta: 'Bulk order', to: '/trade',
    art: <svg viewBox="0 0 400 300" role="img" aria-label="Take-away kota with chips, polony and a Russian"><rect width="400" height="300" fill="#2A1A12" /><rect x="110" y="110" width="180" height="140" rx="16" fill="#D9A25E" /><rect x="128" y="96" width="144" height="40" rx="10" fill="#F2D27E" /><path d="M128 120 C180 70 230 70 272 120" stroke="url(#mg-rus)" strokeWidth="22" strokeLinecap="round" fill="none" /><ellipse cx="200" cy="138" rx="70" ry="14" fill="#E59A8B" /></svg> },
  { h: 'For Stokvels and Events', p: 'Braai packs, wors and burger loaf for big groups. Ask the store about stokvel packs.', cta: 'Ask the store', wa: 'Hi Meat Good, I would like to ask about stokvel and event packs.',
    art: <svg viewBox="0 0 400 300" role="img" aria-label="Braai for a stokvel or event"><rect width="400" height="300" fill="#1F1714" /><rect x="60" y="180" width="280" height="16" rx="8" fill="#555" /><g stroke="#777" strokeWidth="4"><path d="M80 180v-50M120 180v-50M160 180v-50M200 180v-50M240 180v-50M280 180v-50M320 180v-50" /></g><g stroke="#8E3420" strokeWidth="18" strokeLinecap="round"><path d="M90 150h80M190 150h80" /></g><g fill="#F26B1D" opacity=".7"><circle cx="120" cy="220" r="12" /><circle cx="200" cy="226" r="14" /><circle cx="280" cy="220" r="12" /></g></svg> },
];

export default function Home() {
  const wa = useWa();
  return (
    <div className="home">
      <Seo path="/" image="/images/og-meal.jpg"
        description="Polony, Russians and viennas made in our own Ga-Rankuwa factory, plus Mr Cheeze, Juiceland and Master Sauce. Family owned for over 30 years."
        jsonLd={storesLd()} />
      <Defs />

      <section className="hm-hero" aria-labelledby="hero-h">
        <img className="hm-shot" src="/images/hero-meal-1280.webp"
          srcSet="/images/hero-meal-720.webp 720w, /images/hero-meal-1280.webp 1280w"
          sizes="(max-width: 760px) 100vw, 70vw" width="1280" height="1280" fetchPriority="high" decoding="async"
          alt="Toasted bread with a thick slice of French Polony and a smoked Russian, steam rising" />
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
          <div className="pbrands"><span style={{ color: '#F08A80' }}>Meat Good</span><span>Mr Cheeze</span><span>Juiceland</span><span>Master Sauce</span></div>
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
                {c.art}
                <div className="cb">
                  <h3>{c.h}</h3><p>{c.p}</p>
                  {c.to
                    ? <Link className="btn red" to={c.to}>{c.cta}</Link>
                    : <a className="btn red" href={wa(c.wa)} target="_blank" rel="noopener">{c.cta}</a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Spacer variant="juice" />
      <section className="hband" id="story" aria-labelledby="story-h">
        <div className="wrap">
          <div className="center-t">
            <span className="lab" style={{ color: 'var(--ac-text)' }}>Our recipe</span>
            <h2 id="story-h">The Recipe Speaks for Itself.</h2>
            <p className="lead">Our French Polony is a family recipe, made to stay whole through every slice. Every batch is smoked in our ovens, cooled, and <Link to="/food-safety">stamped with its production date</Link> before it leaves our cold room.</p>
          </div>
          <div className="rcollage">
            <svg viewBox="0 0 400 300" role="img" aria-label="Russians coming out of the smoker"><rect width="400" height="300" fill="#2A1A12" /><g filter="url(#mg-soft)" opacity=".5"><circle cx="300" cy="60" r="40" fill="#E58A4A" /></g><g stroke="#5A3A26" strokeWidth="6"><path d="M30 80h340M30 170h340" /></g><g stroke="#8E3420" strokeWidth="22" strokeLinecap="round"><path d="M60 80v70" /><path d="M110 80v76" /><path d="M160 80v70" /><path d="M210 80v76" /><path d="M260 80v70" /><path d="M310 80v76" /><path d="M60 170v70" /><path d="M110 170v76" /><path d="M160 170v70" /><path d="M210 170v76" /><path d="M260 170v70" /><path d="M310 170v76" /></g></svg>
            <svg viewBox="0 0 400 300" role="img" aria-label="French Polony being sliced"><rect width="400" height="300" fill="#E9DCCB" /><rect x="0" y="190" width="400" height="110" fill="#8A5732" /><rect x="60" y="120" width="280" height="90" rx="45" fill="#B3352A" /><ellipse cx="300" cy="165" rx="26" ry="45" fill="url(#mg-slice)" /><ellipse cx="350" cy="200" rx="22" ry="42" fill="url(#mg-slice)" stroke="#A92F25" strokeWidth="4" transform="rotate(14 350 200)" /><path d="M318 40 L290 170" stroke="#C9CED2" strokeWidth="10" strokeLinecap="round" /><path d="M318 40 L340 20" stroke="#1F1A17" strokeWidth="16" strokeLinecap="round" /></svg>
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
