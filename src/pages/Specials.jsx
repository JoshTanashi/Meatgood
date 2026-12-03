import { Link } from 'react-router';
import { productById, site, stores } from '../lib/data.js';
import { flyerUrl, useFlyers } from '../lib/cms.js';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import Art from '../components/Art.jsx';
import Form from '../components/Form.jsx';
import PageHead from '../components/PageHead.jsx';
import Picture from '../components/Picture.jsx';

const fmt = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long' });
const today = () => new Date().toISOString().slice(0, 10);

function Flyer({ f }) {
  const expired = f.valid_until && f.valid_until < today();
  return (
    <article className="card flyer" style={{ gap: 12 }}>
      <div className="row between">
        <h2 style={{ fontSize: 24 }}>{f.title || 'Weekly flyer'}</h2>
        {f.valid_until && <span className="tag">{expired ? 'Ended' : `Valid until ${fmt(f.valid_until)}`}</span>}
      </div>
      {expired && <p className="status err">This flyer has ended. The new one is on its way: ask in store or on WhatsApp.</p>}
      <a href={flyerUrl(f.image_path)} target="_blank" rel="noopener">
        <img src={flyerUrl(f.image_path)} alt={`${f.title || 'Weekly specials flyer'}${f.valid_until ? `, valid until ${fmt(f.valid_until)}` : ''}`} loading="lazy" />
      </a>
      <p className="note">Tap the flyer to open it full size. While stocks last; prices as marked in store.</p>
    </article>
  );
}

function SampleFlyer() {
  return (
    <div className="card wz" style={{ ...beat(1), gap: 12 }}>
      <div className="row between"><h2 style={{ fontSize: 24 }}>Ga-Rankuwa weekly flyer</h2><span className="tag">Valid until: set by the store</span></div>
      <div className="grid">
        {['smoked-russians', 'french-polony', 'cheddar-slices', 'dip-some-more'].map((id) => {
          const p = productById[id];
          return (
            <Link key={id} to={`/products/${id}`} className="card paper" style={{ color: 'inherit' }}>
              <Art product={p} /><b>{p.name}</b><span className="tag" style={{ font: '600 18px Oswald, sans-serif' }}>Price on flyer</span>
            </Link>
          );
        })}
      </div>
      <p className="note">The new flyer is posted here every week. Until then, ask in store or on WhatsApp for this week's prices.</p>
    </div>
  );
}

export default function Specials() {
  const { data, loading } = useFlyers();
  // One flyer per store: the newest.
  const flyers = Object.values((data || []).reduce((acc, f) => { acc[f.store_id] ??= f; return acc; }, {}));
  return (
    <>
      <Seo title="Weekly specials" path="/specials" description="This week's Meat Good specials flyer, Pensioner Wednesdays, stokvel packs and the Bonsella card. Get the flyer on WhatsApp." />
      <section className="band soft">
        <div className="wrap stack">
          <PageHead eyebrow="Updated weekly" title={<>This week's <em className="accent">specials</em></>} lead="A new flyer every week, in store, here and on WhatsApp." />
          {loading ? <p className="muted">Loading this week's flyer…</p>
            : flyers.length ? <div className="split">{flyers.map((f) => <Flyer key={f.id} f={f} />)}</div>
            : <SampleFlyer />}
        </div>
      </section>
      <section className="band">
        <div className="wrap features">
          {site.offers.map((o, i) => (
            <div key={o.title} className="feature">
              {o.image && <div className="photo" style={{ borderRadius: 14 }}><Picture img={o.image} sizes="(max-width: 520px) 92vw, 380px" /></div>}
              <h3>{o.title}</h3><p className="muted">{o.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="band board" id="optin">
        <div className="wrap split">
          <div className="stack-s"><h2>Get specials on WhatsApp</h2><p className="muted">One message a week with the new flyer. Reply STOP any time.</p></div>
          <Form kind="Specials opt-in" submit="Sign me up" success="You're on the list. The next flyer comes to your WhatsApp.">
            <label>Your WhatsApp number<input name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="071 234 5678" required pattern="[0-9 +()-]{9,}" /></label>
            <label>Nearest store<select name="store">{stores.map((s) => <option key={s.id}>{s.short}</option>)}</select></label>
            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontWeight: 400 }}>
              <input type="checkbox" name="consent" required style={{ width: 22, minHeight: 22, marginTop: 2 }} />
              I agree to get one WhatsApp message a week from Meat Good. (POPIA: we only use your number for this.)
            </label>
          </Form>
        </div>
      </section>
    </>
  );
}
