import { Blob, Squiggle } from './Deco.jsx';

/** Page opening: italic eyebrow, big title (may contain an <em className="accent">), soft brand blob behind. */
export default function PageHead({ eyebrow, title, lead, as: H = 'h1', blob = true, children }) {
  return (
    <div className="page-head stack-s" style={{ maxWidth: 860, gap: 14 }}>
      {blob && <Blob />}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <H>{title}</H>
      <Squiggle />
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  );
}
