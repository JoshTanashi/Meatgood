import { Link } from 'react-router';
import { factory } from '../lib/data.js';
import { beat } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';
import PageHead from '../components/PageHead.jsx';

export default function Factory() {
  return (
    <>
      <Seo title={<>How it's <em className="accent">made</em></>} path="/factory" description="Eight steps from delivery to your table: how polony, Russians and viennas are made, smoked, dated and crated in the Meat Good factory." />
      <section className="band soft"><div className="wrap"><PageHead eyebrow="The Meat Good factory" title={<>How it's <em className="accent">made</em></>} lead="Eight steps from delivery to your table." /></div></section>
      <section className="band">
        <div className="wrap stack">
          <ol className="steps">
            {factory.map((s, i) => (
              <li key={s.title} className="card wz" style={beat(i)}>
                <span className="step-n" aria-hidden="true">{i + 1}</span>
                <h2 style={{ fontSize: 20 }}><span className="sr">Step {i + 1}: </span>{s.title}</h2>
                <p className="muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <Link className="btn btn-k" style={{ justifySelf: 'start' }} to="/food-safety">How we keep it safe</Link>
        </div>
      </section>
    </>
  );
}
