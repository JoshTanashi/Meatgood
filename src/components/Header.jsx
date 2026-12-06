import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { brands } from '../lib/data.js';
import { cartCount, useCart } from '../lib/cart.js';
import { setBrand } from '../lib/brand.jsx';

export const TOP = [
  ['/products', 'Products'], ['/specials', 'Specials'], ['/stores', 'Stores'], ['/recipes', 'Recipes'],
  ['/food-safety', 'Food safety'], ['/about', 'Our story'], ['/contact', 'Contact'],
];
const ALL = [
  ['/', 'Home'], ['/products', 'Products'], ['/specials', 'Specials'], ['/trade', 'Bulk and trade'], ['/stores', 'Stores'],
  ['/in-store', 'In store'], ['/take-away', 'Take Away'], ['/recipes', 'Recipes'], ['/factory', "How it's made"],
  ['/food-safety', 'Food safety'], ['/about', 'Our story'], ['/franchise', 'Franchise'], ['/contact', 'Contact'],
];

const Chevron = () => (
  <svg className="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
);

function useDismiss(open, close, refs) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (!refs.some((r) => r.current?.contains(e.target))) close(false); };
    const onKey = (e) => { if (e.key === 'Escape') close(true); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
}

export default function Header() {
  const [pop, setPop] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const btn = useRef(); const popRef = useRef(); const menuBtn = useRef(); const closeBtn = useRef(); const drawerRef = useRef();
  const { pathname } = useLocation();
  const count = cartCount(useCart());
  const home = pathname === '/';
  const [solid, setSolid] = useState(false);
  // Home: the nav floats over the hero and turns solid charcoal after 60px of scroll.
  useEffect(() => {
    if (!home) return undefined;
    const on = () => setSolid(scrollY > 60);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, [home]);

  useEffect(() => { setPop(false); setDrawer(false); }, [pathname]);
  useDismiss(pop, (refocus) => { setPop(false); if (refocus) btn.current?.focus(); }, [btn, popRef]);
  useDismiss(drawer, (refocus) => { setDrawer(false); if (refocus) menuBtn.current?.focus(); }, [drawerRef, menuBtn]);
  useEffect(() => {
    document.documentElement.style.overflow = drawer ? 'hidden' : '';
    if (drawer) setTimeout(() => closeBtn.current?.focus(), 50);
  }, [drawer]);
  useEffect(() => { if (pop) popRef.current?.querySelector('a')?.focus({ preventScroll: true }); }, [pop]);

  return (
    <header className={`site-header${home ? ' over' : ''}${home && (solid || pop) ? ' solid' : ''}`}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="hd">
        <button ref={btn} className="logo-btn" aria-expanded={pop} aria-controls="brand-pop"
          onClick={() => setPop((o) => !o)}>
          <img src="/images/logo.webp" width="208" height="139" alt="" />
          <span className="word">
            <span className="w-meat">Meat Good</span><span className="w-cheese">Mr Cheeze</span>
            <span className="w-juice">Juiceland</span><span className="w-sauce">Master Sauce</span>
          </span>
          <span className="sr">: choose a brand</span>
          <Chevron />
        </button>
        <div ref={popRef} id="brand-pop" className={`pop${pop ? ' open' : ''}`}>
          {brands.map((b) => (
            <Link key={b.key} to={`/brands/${b.slug}`} style={{ background: b.soft }} onClick={() => setBrand(b.key)}>
              <span className="dot" style={{ background: b.color }} /><b>{b.name}</b><small>{b.short}</small>
            </Link>
          ))}
          <hr />
          <Link className="plain" to="/">Home</Link>
          <Link className="plain" to="/welcome">Start again</Link>
        </div>

        <nav className="top-nav" aria-label="Main">
          {TOP.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>

        <div className="hd-right">
          <Link className="btn btn-p hide-s" to="/trade">
            Bulk order{count > 0 && <span className="count" aria-label={`${count} items`}>{count}</span>}
          </Link>
          <button ref={menuBtn} className="btn btn-o menu-btn" aria-controls="drawer" aria-expanded={drawer} onClick={() => setDrawer(true)}>
            Menu{count > 0 && <span className="count" style={{ background: 'var(--ac)', color: '#fff' }} aria-label={`, ${count} items in bulk order`}>{count}</span>}
          </button>
        </div>
      </div>

      <div ref={drawerRef} id="drawer" className={`drawer${drawer ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="row between">
          <span className="word" style={{ fontSize: 22 }}>Menu</span>
          <button ref={closeBtn} className="btn btn-o" onClick={() => { setDrawer(false); menuBtn.current?.focus(); }}>Close</button>
        </div>
        <nav aria-label="All pages" style={{ marginTop: 12 }}>
          {ALL.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}{to === '/trade' && count > 0 ? ` (${count})` : ''}</NavLink>)}
        </nav>
        <nav className="brands" aria-label="Brands" style={{ marginTop: 18 }}>
          {brands.map((b) => (
            <Link key={b.key} to={`/brands/${b.slug}`} onClick={() => setBrand(b.key)}>
              <span className="dot" style={{ background: b.color }} />{b.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
