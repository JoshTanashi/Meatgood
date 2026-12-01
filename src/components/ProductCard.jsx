import { Link } from 'react-router';
import Art from './Art.jsx';
import { brandByKey } from '../lib/data.js';
import { beat } from '../lib/motion.js';

export default function ProductCard({ p, i = 0 }) {
  return (
    <Link className="card wz" style={beat(i)} to={`/products/${p.id}`}>
      <Art product={p} />
      <span className="note">{brandByKey[p.brand].name} · {p.category}</span>
      <h3>{p.name}</h3>
      <span className="muted small">{p.sizes.join(' · ')}</span>
    </Link>
  );
}
