import { Link } from 'react-router';
import { site, stores } from '../lib/data.js';
import { Seo } from '../lib/seo.jsx';
import Form from '../components/Form.jsx';
import PageHead from '../components/PageHead.jsx';
import { WaButton } from '../components/Fab.jsx';

export default function Contact() {
  return (
    <>
      <Seo title={<>Talk to <em className="accent">us</em></>} path="/contact" description="Contact Meat Good: WhatsApp, phone numbers for Ga-Rankuwa and Cosmo City, and email." />
      <section className="band soft"><div className="wrap"><PageHead eyebrow="Talk to us" title={<>Talk to <em className="accent">us</em></>} lead="WhatsApp is the quickest way to reach us." /></div></section>
      <section className="band">
        <div className="wrap split">
          <div className="card" style={{ gap: 16 }}>
            <dl className="kv">
              {stores.map((s) => [<dt key={s.id + 'l'}>{s.short}</dt>, <dd key={s.id}><a href={`tel:${s.tel}`}>{s.phone}</a></dd>])}
              <dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
            </dl>
            <div className="row"><WaButton text="Hi Meat Good, " /><Link className="btn btn-k" to="/stores">Stores and directions</Link></div>
          </div>
          <Form kind="Contact" submit="Send message" success="Thanks, your message is with us. We usually reply within one working day.">
            <label>Name<input name="name" required autoComplete="name" /></label>
            <label>Phone or email<input name="reply_to" required /></label>
            <label>Message<textarea name="message" rows="5" required /></label>
          </Form>
        </div>
      </section>
    </>
  );
}
