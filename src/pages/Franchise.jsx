import { Seo } from '../lib/seo.jsx';
import Form from '../components/Form.jsx';
import PageHead from '../components/PageHead.jsx';

export default function Franchise() {
  return (
    <>
      <Seo title="Franchise" path="/franchise" description="Interested in owning a Meat Good? Tell us about yourself and the area you have in mind." />
      <section className="band soft"><div className="wrap"><PageHead eyebrow="Grow with us" title={<>Own a <em className="accent">Meat Good</em></>} lead="Interested in a Meat Good franchise? Tell us about you and we will be in touch." /></div></section>
      <section className="band">
        <div className="wrap">
          <Form kind="Franchise enquiry" submit="Send enquiry" success="Thank you. Your enquiry is with the family and we'll be in touch.">
            <label>Full name<input name="name" required autoComplete="name" /></label>
            <label>Phone<input name="phone" type="tel" inputMode="tel" required autoComplete="tel" /></label>
            <label>Email (optional)<input name="email" type="email" autoComplete="email" /></label>
            <label>Area you are interested in<input name="area" /></label>
            <label>Tell us about your experience<textarea name="experience" rows="4" /></label>
          </Form>
        </div>
      </section>
    </>
  );
}
