import { useEffect, useRef } from 'react';

const clamp = (v) => Math.min(1, Math.max(0, v));
function bounce(t) {
  const n = 7.5625, d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
}
const ROT = [-35, 25, -20];

/**
 * The grill at the foot of the homepage: as it scrolls in, a Russian, a wors and the finished
 * toastie drop onto the grate with a bounce, take grill marks, and the smoke starts.
 */
export default function Grill() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const meats = [...el.querySelectorAll('.meat')];
    const sizzle = el.querySelector('.sizzle');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = reduced ? 1 : clamp((innerHeight - r.top) / (r.height * 0.95));
      meats.forEach((m, i) => {
        const t = clamp((p - 0.2 - i * 0.14) / 0.4); const e = bounce(t);
        m.style.transform = `translateY(${-(1 - e) * innerHeight * 0.55}px) rotate(${ROT[i] * (1 - e)}deg)`;
        m.style.opacity = t > 0 ? 1 : 0;
        m.classList.toggle('down', t >= 1);
      });
      sizzle.classList.toggle('on', p > 0.75);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={ref} className="grill" aria-hidden="true">
      <div className="coals" />
      <div className="grate">
        <svg className="sizzle" viewBox="0 0 1200 200" preserveAspectRatio="none">
          <g fill="none" stroke="#E9DCCB" strokeWidth="12" strokeLinecap="round" opacity=".35">
            <path className="g-smoke" d="M260 200 c-30 -50 30 -80 0 -150" />
            <path className="g-smoke" style={{ animationDelay: '1.2s' }} d="M560 200 c-30 -50 30 -80 0 -150" />
            <path className="g-smoke" style={{ animationDelay: '2.4s' }} d="M880 200 c-30 -50 30 -80 0 -150" />
          </g>
        </svg>
        <div className="meat" style={{ left: '10%', width: '24%' }}>
          <svg viewBox="0 0 300 80"><path d="M20 50 C80 18 220 18 280 50" stroke="url(#mg-rus)" strokeWidth="40" strokeLinecap="round" fill="none" /><g className="marks" stroke="#2A0E07" strokeWidth="7" strokeLinecap="round"><path d="M90 26l-14 40M150 22l-14 40M210 26l-14 40" /></g></svg>
        </div>
        <div className="meat" style={{ left: '38%', width: '22%' }}>
          <svg viewBox="0 0 260 130"><ellipse cx="130" cy="70" rx="120" ry="50" fill="none" stroke="#8E3A26" strokeWidth="22" /><ellipse cx="130" cy="70" rx="68" ry="26" fill="none" stroke="#8E3A26" strokeWidth="20" /><ellipse cx="130" cy="70" rx="22" ry="8" fill="#8E3A26" /><g className="marks" stroke="#2A0E07" strokeWidth="6" strokeLinecap="round"><path d="M70 30l-10 80M130 20l-10 100M190 30l-10 80" /></g></svg>
        </div>
        <div className="meat" style={{ left: '64%', width: '22%' }}>
          <svg viewBox="0 0 260 120"><rect x="10" y="64" width="240" height="40" rx="16" fill="#E0A85A" stroke="#9C5E25" strokeWidth="6" /><rect x="16" y="54" width="228" height="12" rx="6" fill="#E59A8B" /><path d="M14 52 H246 V60 Q236 60 232 76 Q228 60 200 60 H120 Q112 60 108 80 Q104 60 60 60 H14Z" fill="#F2C14E" /><path d="M16 54 Q10 14 60 8 H200 Q250 14 244 54Z" fill="#E0A85A" stroke="#9C5E25" strokeWidth="6" /><g className="marks" stroke="#5A2E12" strokeWidth="7" strokeLinecap="round"><path d="M60 20l-14 30M120 14l-14 36M180 14l-14 36" /></g></svg>
        </div>
        <div className="bars" />
      </div>
    </div>
  );
}
