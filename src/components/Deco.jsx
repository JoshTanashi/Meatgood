import { useId } from 'react';

/** Hand-drawn wavy rule. */
export const Squiggle = ({ center }) => (
  <svg className={`squiggle${center ? ' center' : ''}`} viewBox="0 0 220 14" preserveAspectRatio="none" aria-hidden="true">
    <path d="M2 7c12-8 24 8 36 0s24-8 36 0 24 8 36 0 24-8 36 0 24 8 36 0 24-8 36 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** Round rubber stamp with text around the edge. */
export function Stamp({ text = 'Family owned · Over 30 years · Ga-Rankuwa · ', center = 'MG', className = '' }) {
  const id = useId().replace(/:/g, '');
  return (
    <div className={`stamp ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs><path id={`c${id}`} d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
        <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
        <text><textPath href={`#c${id}`} textLength="286" lengthAdjust="spacing">{text}</textPath></text>
        <text x="60" y="68" textAnchor="middle" style={{ font: "italic 600 26px Fraunces, Georgia, serif", letterSpacing: 0, textTransform: 'none' }}>{center}</text>
      </svg>
    </div>
  );
}

/** Soft organic blob, coloured by the current brand. */
export const Blob = () => (
  <svg className="blob" viewBox="0 0 200 200" aria-hidden="true">
    <path fill="currentColor" d="M45.6,-58.5C58.6,-47.4,68.1,-32.6,72.1,-16.1C76.1,0.4,74.5,18.6,66.1,33C57.7,47.4,42.5,58,25.9,64.9C9.3,71.8,-8.7,73,-26.1,68.1C-43.5,63.2,-60.3,52.2,-69.3,36.5C-78.3,20.8,-79.5,0.4,-73.2,-16.5C-66.9,-33.4,-53.1,-46.8,-38.1,-57.4C-23.1,-68,-6.9,-75.8,8.7,-79.6C24.3,-83.4,32.6,-69.6,45.6,-58.5Z" transform="translate(100 100)" />
  </svg>
);
