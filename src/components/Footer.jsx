import { Link, useLocation } from 'react-router';
import Grill from './home/Grill.jsx';
import { brands, site, stores } from '../lib/data.js';

export default function Footer() {
  const home = useLocation().pathname === '/';
  return (
    <footer className={`band board site-footer${home ? ' grill-foot' : ''}`}>
      {home && <Grill />}
      <div className="wrap stack" style={{ gap: 36 }}>
        <p className="footer-big">Good meat.<br />Good <em className="accent">people.</em></p>
        <div className="cols">
          <div className="stack-s">
            <img src="/images/logo.webp" width="208" height="139" alt="Meat Good, Freezeland Foods" loading="lazy" style={{ background: '#FBF6EE', borderRadius: 16, padding: 6, width: 120, height: 'auto' }} />
            <p className="muted">Family owned. Cold meats made in our own factory, sold at our Cash N Carry. {site.legal}.</p>
          </div>
          <nav className="stack-s" aria-label="Brands" style={{ gap: 2 }}>
            <b>Brands</b>
            {brands.map((b) => <Link key={b.key} to={`/brands/${b.slug}`}>{b.name}</Link>)}
          </nav>
          <nav className="stack-s" aria-label="Shop" style={{ gap: 2 }}>
            <b>Shop</b>
            <Link to="/products">All products</Link><Link to="/specials">Specials</Link><Link to="/trade">Bulk and trade</Link>
            <Link to="/recipes">Recipes</Link><Link to="/in-store">In store</Link><Link to="/take-away">Take Away</Link>
          </nav>
          <nav className="stack-s" aria-label="Company" style={{ gap: 2 }}>
            <b>Company</b>
            <Link to="/about">Our story</Link><Link to="/factory">How it's made</Link><Link to="/food-safety">Food safety</Link>
            <Link to="/franchise">Franchise</Link><Link to="/contact">Contact</Link>
          </nav>
          <div className="stack-s" style={{ gap: 6 }}>
            <b>Stores</b>
            {stores.map((s) => (
              <span key={s.id} className="muted small">{s.street}, {s.short} · <a href={`tel:${s.tel}`}>{s.phone}</a></span>
            ))}
            <Link to="/stores">Hours and directions</Link>
            <span className="row small" style={{ gap: 14 }}>
              <a href={site.social.facebook} rel="noopener" target="_blank">Facebook</a>
              <a href={site.social.instagram} rel="noopener" target="_blank">Instagram</a>
              <a href={site.social.twitter} rel="noopener" target="_blank">X (Twitter)</a>
            </span>
          </div>
        </div>
        <p className="note">© {site.legal}. No prices are shown online: prices and stock are confirmed in store or on WhatsApp.</p>
      </div>
    </footer>
  );
}
