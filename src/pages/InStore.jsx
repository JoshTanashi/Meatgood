import { Link } from 'react-router';
import { departments } from '../lib/data.js';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import Art from '../components/Art.jsx';
import PageHead from '../components/PageHead.jsx';

export default function InStore() {
  return (
    <>
      <Seo title="In store" path="/in-store" description="Butchery, bakery, groceries, fruit and veg, liquor store and take away: everything at the Meat Good Cash N Carry in Ga-Rankuwa." />
      <section className="band soft"><div className="wrap"><PageHead eyebrow="Ga-Rankuwa Cash N Carry" title="Everything in one place" lead="All your household needs in one store, at low prices." /></div></section>
      <section className="band">
        <div className="wrap grid">
          {departments.map((d, i) => {
            const body = <><Art icon={d.icon} /><h2 style={{ fontSize: 22 }}>{d.name}</h2><p className="muted">{d.text}</p></>;
            return d.link
              ? <Link key={d.name} to={d.link} className="card wz" style={beat(i)}>{body}</Link>
              : <div key={d.name} className="card wz" style={beat(i)}>{body}</div>;
          })}
        </div>
      </section>
    </>
  );
}
