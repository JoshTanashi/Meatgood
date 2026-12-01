import { Link } from 'react-router';
import { values } from '../lib/data.js';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import PageHead from '../components/PageHead.jsx';
import Scene from '../components/Scene.jsx';

export default function About() {
  return (
    <>
      <Seo title="Our story" path="/about" description="Meat Good is a family business, over 30 years in Ga-Rankuwa, making cold meats in our own factory and serving the community." />
      <section className="band soft">
        <div className="wrap hero">
          <div className="stack">
            <PageHead eyebrow="Our story" title="Family owned, over 30 years" lead="A family business making cold meats in our own factory and serving the Ga-Rankuwa community." />
            <div className="row wz" style={beat(1)}><Link className="btn btn-o" to="/factory">How it's made</Link><Link className="btn btn-o" to="/franchise">Franchise</Link></div>
          </div>
          <div className="wz" style={beat(1)}><Scene icons={['i-polony', 'i-ham', 'i-vienna']} /></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap stack">
          <h2>What we stand for</h2>
          <div className="grid">{values.map((v, i) => <div key={v.title} className="card wz" style={beat(i)}><h3>{v.title}</h3><p className="muted">{v.text}</p></div>)}</div>
        </div>
      </section>
    </>
  );
}
