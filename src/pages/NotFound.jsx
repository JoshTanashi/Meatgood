import { Link } from 'react-router';
import { Seo } from '../lib/seo.jsx';
import PageHead from '../components/PageHead.jsx';

export default function NotFound() {
  return (
    <section className="band">
      <Seo title="Page not found" description="That page isn't on the Meat Good site." />
      <div className="wrap stack">
        <PageHead eyebrow="404" title="That page isn't on the shelf" lead="It may have moved. Try the full range, or go back home." />
        <div className="row"><Link className="btn btn-p" to="/products">All products</Link><Link className="btn btn-o" to="/">Home</Link></div>
      </div>
    </section>
  );
}
