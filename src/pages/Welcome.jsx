import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { brands } from '../lib/data.js';
import { setBrand } from '../lib/brand.jsx';
import { beat, reducedMotion } from '../lib/motion.js';
import { Seo } from '../lib/seo.jsx';

// Themed photo for each brand card. Juiceland is not offered here.
const PICK = { meat: 1, cheese: 1, sauce: 1 };

export default function Welcome({ overlay = false, onDone }) {
  const navigate = useNavigate();
  const [sel, setSel] = useState('meat');
  const [leaving, setLeaving] = useState(false);
  const box = useRef();
  useEffect(() => {
    try { localStorage.setItem('mg-welcomed', '1'); } catch { /* fine */ }
    if (!overlay) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const behind = document.querySelectorAll('.site-header, #main, .site-footer, .fab');
    behind.forEach((el) => { el.inert = true; });
    box.current?.querySelector('button')?.focus({ preventScroll: true });
    const onKey = (e) => { if (e.key === 'Escape') onDone(); };
    document.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = '';
      behind.forEach((el) => { el.inert = false; });
      document.removeEventListener('keydown', onKey);
    };
  }, [overlay]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = (to, brand) => {
    if (brand) { setSel(brand); setBrand(brand); }
    const finish = () => { if (overlay) onDone(); if (!(overlay && to === '/')) navigate(to); };
    if (reducedMotion()) return finish();
    setLeaving(true);
    setTimeout(finish, 550);
  };
  return (
    <div ref={box} className={`welcome${overlay ? ' overlay' : ''}${leaving ? ' leave' : ''}`}
      {...(overlay ? { role: 'dialog', 'aria-modal': true, 'aria-labelledby': 'welcome-h' } : {})}>
      {!overlay && <Seo title="Welcome" path="/welcome" description="Meat Good, Mr Cheeze and Master Sauce: choose a brand to start." />}
      <div className="wrap stack" style={{ maxWidth: 900, gap: 22, width: '100%' }}>
        <div className="row wz">
          <img src="/images/logo.webp" width="208" height="139" style={{ width: 96, height: 'auto' }} alt="Meat Good, Freezeland Foods" />
        </div>
        <div className="wz stack-s" style={beat(1)}>
          <p className="eyebrow">Family recipe · Ga-Rankuwa</p>
          <h1 id="welcome-h">What would you like today?</h1>
        </div>
        <div className="pick" role="group" aria-label="Choose a brand">
          {brands.filter((b) => PICK[b.key]).map((b, i) => (
            <button key={b.key} type="button" className="wz" style={{ ...beat(i + 2), '--bc': b.color }}
              aria-pressed={sel === b.key} onClick={() => go(`/brands/${b.slug}`, b.key)}
              onPointerEnter={() => setSel(b.key)} onFocus={() => setSel(b.key)}>
              <img src={`/images/pick-${b.key}-720.webp`} srcSet={`/images/pick-${b.key}-360.webp 360w, /images/pick-${b.key}-720.webp 720w`}
                sizes="(max-width: 600px) 31vw, 280px" alt="" decoding="async" />
              <span><b>{b.name}</b><small>{b.short}</small></span>
            </button>
          ))}
        </div>
        <div className="row wz" style={beat(6)}>
          <button type="button" className="btn btn-k" onClick={() => go('/')}>Just browsing</button>
          <button type="button" className="btn btn-o" onClick={() => go('/specials')}>This week's specials</button>
        </div>
      </div>
    </div>
  );
}
