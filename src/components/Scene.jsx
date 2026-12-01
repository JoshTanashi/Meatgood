/** The butcher's block: drawn products on a wooden board, three smoke curls drifting up on the beat. */
export default function Scene({ icons, label = "Meat Good products on a butcher's block" }) {
  return (
    <svg className="scene" viewBox="0 0 500 400" role="img" aria-label={label}>
      <rect width="500" height="400" fill="var(--paper)" />
      <circle cx="410" cy="80" r="120" fill="var(--soft)" style={{ transition: 'fill .8s' }} />
      <g fill="none" stroke="#9A8A7A" strokeWidth="5" strokeLinecap="round" opacity=".6">
        <path className="smoke" d="M150 170c-10-20 10-30 0-50" />
        <path className="smoke" style={{ animationDelay: '.4s' }} d="M250 160c-10-20 10-30 0-50" />
        <path className="smoke" style={{ animationDelay: '.8s' }} d="M350 170c-10-20 10-30 0-50" />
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
