import { beat } from '../lib/motion.js';

export default function PageHead({ eyebrow, title, lead, i = 0, as: H = 'h1', children }) {
  return (
    <div className="wz stack-s" style={{ ...beat(i), maxWidth: 780 }}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <H>{title}</H>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  );
}
