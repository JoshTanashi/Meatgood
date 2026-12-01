import { stores } from '../lib/data.js';
import { Seo } from '../lib/seo.jsx';
import { storesLd } from '../lib/schema.js';
import PageHead from '../components/PageHead.jsx';
import StoreCard from '../components/StoreCard.jsx';

export default function Stores() {
  return (
    <>
      <Seo title="Our stores" path="/stores" description="Meat Good Cash N Carry in Ga-Rankuwa Zone 15 and Meat Good Xpress in Cosmo City: address, phone, hours and directions." jsonLd={storesLd()} />
      <section className="band soft"><div className="wrap"><PageHead eyebrow="Visit us" title="Our stores" lead="Two stores, one family." /></div></section>
      <section className="band"><div className="wrap split">{stores.map((s, i) => <StoreCard key={s.id} store={s} i={i} h="h2" />)}</div></section>
    </>
  );
}
