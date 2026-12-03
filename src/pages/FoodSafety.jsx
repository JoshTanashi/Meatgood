import { Link } from 'react-router';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import PageHead from '../components/PageHead.jsx';
import { WaButton } from '../components/Fab.jsx';

const POINTS = [
  ['Production date on every polony', 'Polony is cooled a second time and stamped with its production date, so expiry can be tracked from factory to shelf.'],
  ['Kept cold from factory to store', 'Products are packed and crated in our cold room before they leave for the store and our customers.'],
  ['Quality checks', 'From the products we order down to the packaging, quality is checked along the way.'],
];
const HOME = [
  ['Keep it cold', 'Keep cold meats and cheese in the fridge at 4°C or colder. Don\'t leave them out in a hot taxi or car.'],
  ['Check the date', 'Look for the production date stamp and the use-by date before you buy and before you eat.'],
  ['Once it\'s open', 'Wrap opened polony and viennas, keep them in the fridge, and use them within a few days.'],
  ['Separate', 'Keep cooked meats apart from raw meat, and use a clean knife and board.'],
];

export default function FoodSafety() {
  return (
    <>
      <Seo title="Food safety" path="/food-safety" description="How Meat Good keeps polony, Russians, viennas and cheese safe: production date stamps, cold chain from factory to store, and tips for storing cold meats at home." />
      <section className="band board">
        <div className="wrap"><PageHead blob={false} eyebrow="Our promise" title={<>Dated, checked, <em className="accent">safe</em></>} lead="If it's not good enough for us, then it's not good enough for our customers." /></div>
      </section>
      <section className="band">
        <div className="wrap stack">
          <h2>In our factory</h2>
          <div className="features">
            {POINTS.map(([t, x], i) => <div key={t} className="feature"><h3>{t}</h3><p className="muted">{x}</p></div>)}
          </div>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap stack">
          <h2>At home</h2>
          <div className="features">
            {HOME.map(([t, x], i) => <div key={t} className="feature"><h3>{t}</h3><p className="muted">{x}</p></div>)}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div className="stack-s">
            <h2>Something not right?</h2>
            <p className="muted">If a product looks, smells or tastes wrong, stop eating it, keep the pack and the date stamp, and tell us. That way we can trace the batch.</p>
            <div className="row"><WaButton text="Hi Meat Good, I want to report a problem with a product. Product, pack date and store: " >Report on WhatsApp</WaButton><Link className="btn btn-o" to="/contact">Contact us</Link></div>
          </div>
          <div className="stack-s">
            <h2>See every step</h2>
            <p className="muted">Eight steps from delivery to your table.</p>
            <Link className="btn btn-k" style={{ justifySelf: 'start' }} to="/factory">How it's made</Link>
          </div>
        </div>
      </section>
    </>
  );
}
