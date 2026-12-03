import { useHours } from '../lib/cms.js';

export const mapsUrl = (s) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.maps)}`;

export function useStoreHours(store) {
  const { data, loading } = useHours();
  const rows = (data || []).filter((r) => r.store_id === store.id);
  return { rows: rows.length ? rows : store.hours, loading };
}

export default function StoreCard({ store, h = 'h3' }) {
  const H = h;
  const { rows, loading } = useStoreHours(store);
  return (
    <article className="receipt">
      <p className="eyebrow">{store.short}</p>
      <H>{store.name}</H>
      <hr className="rule" />
      <dl className="kv">
        <dt>Address</dt><dd>{store.street}, {store.locality}, {store.postcode}</dd>
        <dt>Phone</dt><dd><a href={`tel:${store.tel}`}>{store.phone}</a></dd>
        <dt>Hours</dt>
        <dd>
          {rows.length ? (
            <span style={{ display: 'grid', gap: 2 }}>
              {rows.map((r) => <span key={r.label}><b style={{ fontWeight: 600 }}>{r.label}:</b> {r.hours}</span>)}
            </span>
          ) : (
            <span className="muted">{loading ? 'Loading…' : 'Being confirmed with the store. Please call ahead.'}</span>
          )}
        </dd>
        <dt>Inside</dt><dd>{store.inside}</dd>
      </dl>
      <hr className="rule" />
      <div className="row">
        <a className="btn btn-k" href={mapsUrl(store)} target="_blank" rel="noopener">Directions</a>
        <a className="btn btn-o" href={`tel:${store.tel}`}>Call {store.phone}</a>
      </div>
    </article>
  );
}
