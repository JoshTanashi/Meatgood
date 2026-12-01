import { useEffect, useRef, useState } from 'react';
import { site } from '../lib/data.js';
import { reducedMotion } from '../lib/motion.js';
import Scene from './Scene.jsx';

// Hero video rules: the poster always shows. The video only loads by itself when the
// visitor is not saving data and not on mobile data; otherwise it waits for a tap.
function canAutoload() {
  if (reducedMotion()) return false;
  const c = navigator.connection;
  if (!c) return window.matchMedia('(min-width: 900px)').matches; // no API (iOS, Firefox): desktop only
  if (c.saveData) return false;
  if (c.type === 'cellular') return false;
  return !['slow-2g', '2g', '3g'].includes(c.effectiveType);
}

export default function HeroMedia({ icons }) {
  const v = site.heroVideo; // { poster, mp4, webm, alt } once the 6s loop is shot
  const [play, setPlay] = useState(false);
  const ref = useRef();
  useEffect(() => { if (v && canAutoload()) setPlay(true); }, [v]);
  useEffect(() => { if (play) ref.current?.play().catch(() => {}); }, [play]);
  if (!v) return <Scene icons={icons} />;
  return (
    <div className="hero-media">
      {play ? (
        <video ref={ref} muted loop playsInline poster={v.poster} aria-label={v.alt} preload="none">
          <source src={v.webm} type="video/webm" />
          <source src={v.mp4} type="video/mp4" />
        </video>
      ) : (
        <>
          <img src={v.poster} alt={v.alt} fetchPriority="high" />
          <button type="button" className="btn btn-k play" onClick={() => setPlay(true)}>▶ Play video</button>
        </>
      )}
    </div>
  );
}
