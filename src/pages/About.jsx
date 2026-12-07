import { Link } from 'react-router';
import { values } from '../lib/data.js';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import PageHead from '../components/PageHead.jsx';
import Picture from '../components/Picture.jsx';

export default function About() {
  return (
    <>
      <Seo title="Our story" path="/about" description="Meat Good is a family business, over 30 years in Ga-Rankuwa, making cold meats in our own factory and serving the community." />
      <section className="band soft">
        <div className="wrap hero">
          <div className="stack">
            <PageHead eyebrow="Our story" title={<>Family owned, <em className="accent">over 30</em> years</>} lead="A family business making cold meats in our own factory and serving the Ga-Rankuwa community." />
            <div className="row"><Link className="btn btn-o" to="/factory">How it's made</Link><Link className="btn btn-o" to="/franchise">Franchise</Link></div>
          </div>
          <div className="photo hero-photo" style={{ maxWidth: 520, width: "100%", justifySelf: "center" }}><Picture img={{ src: 'platter', w: [480, 960], ratio: '3/4', alt: 'A cold meat platter with polony, ham, viennas, Russians, cheese and rolls' }} eager /></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap stack">
          <h2>What we <em className="accent">stand</em> for</h2>
          <div className="features">{values.map((v) => <div key={v.title} className="feature"><h3>{v.title}</h3><p className="muted">{v.text}</p></div>)}</div>
        </div>
      </section>
    </>
  );
}
