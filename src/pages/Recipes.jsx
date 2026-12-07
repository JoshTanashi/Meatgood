import { Link } from 'react-router';
import { collectionByKey, recipes } from '../lib/data.js';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import Art from '../components/Art.jsx';
import PageHead from '../components/PageHead.jsx';

export default function Recipes() {
  return (
    <>
      <Seo title={<>Cook it <em className="accent">our</em> way</>} path="/recipes" description="Simple meals built around Meat Good products: the proper kota, braai burgers, vienna toasties and pap with Russians." />
      <section className="band soft"><div className="wrap"><PageHead eyebrow="Cook with Meat Good" title={<>Cook it <em className="accent">our</em> way</>} lead="Simple meals built around our products." /></div></section>
      <section className="band">
        <div className="wrap grid">
          {recipes.map((r, i) => (
            <Link key={r.id} className="tile" to={`/recipes/${r.id}`}>
              <Art icon={r.icon} product={r.image ? { image: { ...r.image, ratio: undefined } } : undefined} />
              <span className="note">{collectionByKey[r.collection].label} · {r.time}</span>
              <h2 style={{ fontSize: 22 }}>{r.title}</h2>
              <span className="muted small">{r.summary}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
