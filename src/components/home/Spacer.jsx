import { useEffect, useRef } from 'react';

/** Adds `.in-view` once the element scrolls into view, so its drips and droplets play once. */
export function usePop(ref, threshold = 0.3) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in-view'); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
}

// The client's spacers, kept exactly as in the approved homepage prototype.
const ART = {
  cheese: {
    vb: '0 0 1440 120', bg: '#241D19',
    body: (
      <>
        <rect width="1440" height="120" fill="#241D19" />
        <path d="M0 0 H1440 V34 Q1400 34 1392 60 Q1384 34 1300 34 H1120 Q1104 34 1098 96 Q1092 34 1060 34 H820 Q806 34 800 70 Q794 34 760 34 H520 Q502 34 496 104 Q490 34 450 34 H230 Q214 34 208 66 Q202 34 170 34 H0Z" fill="#F2C14E" />
        <path d="M0 4 H1440" stroke="#FFE7A3" strokeWidth="6" />
        <g fill="#F2C14E">
          <rect className="drip" x="1093" y="40" width="10" height="70" rx="5" />
          <rect className="drip" x="491" y="40" width="10" height="76" rx="5" />
          <rect className="drip" x="795" y="40" width="10" height="50" rx="5" />
        </g>
      </>
    ),
  },
  juice: {
    vb: '0 0 1440 110', bg: '#241D19',
    body: (
      <>
        <path d="M0 40 C180 0 320 90 520 50 S880 0 1060 54 S1320 100 1440 46 V110 H0Z" fill="#F29A2E" />
        <path d="M0 64 C200 26 340 110 540 74 S900 24 1080 78 S1330 120 1440 72 V110 H0Z" fill="var(--bg)" />
        <circle className="drop" cx="300" cy="30" r="8" fill="#F29A2E" />
        <circle className="drop" cx="980" cy="22" r="6" fill="#F29A2E" />
      </>
    ),
  },
  sauce: {
    vb: '0 0 1440 160', bg: 'var(--bg)',
    body: (
      <>
        <path d="M0 160 V90 C60 90 70 40 120 52 C170 64 150 110 220 96 C300 80 300 20 380 34 C440 44 420 100 500 92 C600 82 590 10 690 22 C780 32 760 96 850 90 C940 84 930 30 1010 40 C1090 50 1060 110 1150 98 C1230 88 1240 36 1320 48 C1380 56 1400 86 1440 80 V160Z" fill="#B3261E" />
        <circle className="drop" cx="420" cy="14" r="10" fill="#B3261E" />
        <circle className="drop" cx="640" cy="-2" r="7" fill="#B3261E" />
        <circle className="drop" cx="1100" cy="20" r="12" fill="#B3261E" />
        <circle className="drop" cx="180" cy="22" r="6" fill="#B3261E" />
      </>
    ),
  },
};

export default function Spacer({ variant }) {
  const ref = useRef(null);
  usePop(ref);
  const a = ART[variant];
  return (
    <svg ref={ref} className={`edge edge-${variant}`} viewBox={a.vb} preserveAspectRatio="none" aria-hidden="true" style={{ background: a.bg }}>
      {a.body}
    </svg>
  );
}
