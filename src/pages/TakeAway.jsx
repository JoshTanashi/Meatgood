import { site } from '../lib/data.js';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import PageHead from '../components/PageHead.jsx';
import Picture from '../components/Picture.jsx';
import { WaButton } from '../components/Fab.jsx';

export default function TakeAway() {
  return (
    <>
      <Seo title="Take Away and Shisanyama" path="/take-away" description="Chicken, stew, fish, Russians, pap and salad, cooked fresh at the Meat Good Take Away in Ga-Rankuwa." />
      <section className="band board">
        <div className="wrap hero">
          <div className="stack">
            <PageHead blob={false} eyebrow="Take Away and Shisanyama" title={<>Cooked fresh, served <em className="accent">hot</em></>} lead="Rolls from our bakery, salads from our fruit shop, Russians from our factory." />
            <div className="row"><WaButton text="Hi Meat Good, I'd like to order from the Take Away: ">Order ahead on WhatsApp</WaButton></div>
          </div>
          <div className="photo hero-photo" style={{ maxWidth: 520, width: "100%", justifySelf: "center" }}><Picture img={{ src: 'takeaway', w: [480, 960], ratio: '3/4', alt: 'Chips and a Russian roll with sauce from the take-away counter' }} eager /></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap stack" style={{ maxWidth: 760, gap: 14 }}>
          <h2>On the menu</h2>
          <ul className="list">
            {site.takeAwayMenu.map((m, i) => (
              <li key={m} className="card wz line-item" style={beat(i)}><b>{m}</b><span className="muted">Price in store</span></li>
            ))}
          </ul>
          <p className="note">Combos and Shisanyama times change: ask at the counter or on WhatsApp.</p>
        </div>
      </section>
    </>
  );
}
