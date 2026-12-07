import { Link, useParams } from 'react-router';
import { collectionByKey, productById, recipeById } from '../lib/data.js';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import { recipeLd } from '../lib/schema.js';
import PageHead from '../components/PageHead.jsx';
import Picture from '../components/Picture.jsx';
import Scene from '../components/Scene.jsx';
import NotFound from './NotFound.jsx';

export default function Recipe() {
  const r = recipeById[useParams().id];
  if (!r) return <NotFound />;
  const icons = r.ingredients.map((x) => productById[x.product]?.icon).filter(Boolean).slice(0, 3);
  return (
    <>
      <Seo title={r.title} path={`/recipes/${r.id}`} image={r.image ? `/images/${r.image.src}-960.webp` : undefined} description={r.summary} jsonLd={recipeLd(r)} />
      <section className="band soft">
        <div className="wrap hero">
          <div className="stack">
            <PageHead eyebrow={collectionByKey[r.collection].label} title={r.title} lead={r.summary} />
            <p className="note">Serves {r.serves} · {r.time}</p>
            <Link className="btn btn-o" style={{ justifySelf: 'start' }} to="/recipes">All recipes</Link>
          </div>
          <div className="photo hero-photo" style={{ maxWidth: 520, width: "100%", justifySelf: "center" }}>{r.image ? <Picture img={r.image} eager /> : <Scene tall icons={icons.length ? icons : [r.icon]} label={`Ingredients for ${r.title}`} />}</div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split prose">
          <div className="card"><h2 style={{ fontSize: 24 }}>You need</h2>
            <ul>{r.ingredients.map((x) => <li key={x.text}>{x.product ? <Link to={`/products/${x.product}`}>{x.text}</Link> : x.text}</li>)}</ul>
          </div>
          <div className="card"><h2 style={{ fontSize: 24 }}>Method</h2><ol>{r.method.map((m) => <li key={m}>{m}</li>)}</ol></div>
        </div>
      </section>
    </>
  );
}
