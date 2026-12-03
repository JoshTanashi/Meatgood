/** The butcher's block: drawn products on a wooden board. Static. */
export default function Scene({ icons, label = "Meat Good products on a butcher's block", plain = false, tall = false }) {
  if (tall) return <TallScene icons={icons} label={label} plain={plain} />;
  return (
    <svg className="scene" viewBox={tall ? '0 -40 500 500' : '0 0 500 400'} preserveAspectRatio="xMidYMax slice" role="img" aria-label={label}>
      {!plain && <rect y="-40" width="500" height="500" fill="var(--soft)" style={{ transition: 'fill .6s' }} />}
      <g fill="none" stroke="#9A8A7A" strokeWidth="5" strokeLinecap="round" opacity=".45">
        <path d="M150 170c-10-20 10-30 0-50" /><path d="M250 160c-10-20 10-30 0-50" /><path d="M350 170c-10-20 10-30 0-50" />
      </g>
      <ellipse cx="250" cy="352" rx="210" ry="18" fill="#000" opacity=".14" />
      <rect x="40" y="250" width="420" height="96" rx="22" fill="#8B5A34" />
      <rect x="40" y="250" width="420" height="22" rx="11" fill="#A87146" />
      <path d="M80 300h340M100 322h300" stroke="#7A4C2A" strokeWidth="3" />
      {icons.map((ic, i) => (
        <use key={i} href={`#${ic}`} x={50 + i * 110} y={170 - (i % 2) * 14} width={i === 1 ? 170 : 140} height={i === 1 ? 113 : 93} />
      ))}
    </svg>
  );
}

/** Portrait version for arched frames: a pile of products on the block, steam above. */
function TallScene({ icons, label, plain }) {
  const [a, b = a, c] = icons;
  return (
    <svg className="scene" viewBox="0 0 300 400" preserveAspectRatio="xMidYMax slice" role="img" aria-label={label}>
      {!plain && <rect width="300" height="400" fill="var(--soft)" style={{ transition: 'fill .6s' }} />}
      <g fill="none" stroke="#9A8A7A" strokeWidth="4.5" strokeLinecap="round" opacity=".45">
        <path d="M110 120c-9-18 9-27 0-45" /><path d="M150 108c-9-18 9-27 0-45" /><path d="M190 120c-9-18 9-27 0-45" />
      </g>
      <ellipse cx="150" cy="372" rx="140" ry="12" fill="#000" opacity=".14" />
      <rect x="14" y="290" width="272" height="78" rx="20" fill="#8B5A34" />
      <rect x="14" y="290" width="272" height="18" rx="9" fill="#A87146" />
      <path d="M44 330h212M60 350h180" stroke="#7A4C2A" strokeWidth="3" />
      <use href={`#${b}`} x="66" y="138" width="190" height="127" />
      <use href={`#${a}`} x="24" y="170" width="230" height="153" />
      {c && <use href={`#${c}`} x="150" y="222" width="140" height="93" />}
    </svg>
  );
}
