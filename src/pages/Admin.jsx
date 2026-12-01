// Staff page: weekly flyer, valid-until date, store hours and the WhatsApp number.
// Staff log in with the email and password created for them in Supabase (Authentication > Users).
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { stores } from '../lib/data.js';
import { cmsEnabled } from '../lib/cms.js';

const sb = cmsEnabled ? createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY) : null;

function useMeta() {
  useEffect(() => {
    let m = document.querySelector('meta[name=robots]');
    if (!m) { m = document.createElement('meta'); m.name = 'robots'; document.head.append(m); }
    m.content = 'noindex';
    document.title = 'Staff admin | Meat Good';
    return () => m.remove();
  }, []);
}

/** Shrink a phone photo of the flyer to max 1600px WebP before upload: saves staff data and visitor data. */
async function shrink(file) {
  if (!file.type.startsWith('image/')) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, 'image/webp', 0.8));
    return blob && blob.size < file.size ? new File([blob], 'flyer.webp', { type: 'image/webp' }) : file;
  } catch { return file; }
}

function Status({ s }) {
  if (!s) return null;
  return <p className={`status ${s.ok ? 'ok' : 'err'}`} role="status">{s.msg}</p>;
}

function Login() {
  const [s, setS] = useState(null);
  const submit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setS({ ok: true, msg: 'Signing in…' });
    const { error } = await sb.auth.signInWithPassword({ email: f.get('email'), password: f.get('password') });
    if (error) setS({ ok: false, msg: 'That email and password did not work. Ask the manager to check your staff login.' });
  };
  return (
    <form className="form" onSubmit={submit}>
      <label>Staff email<input name="email" type="email" required autoComplete="username" /></label>
      <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
      <button className="btn btn-p">Sign in</button>
      <Status s={s} />
    </form>
  );
}

function FlyerForm() {
  const [s, setS] = useState(null);
  const [busy, setBusy] = useState(false);
  const [list, setList] = useState([]);
  const load = () => sb.from('specials').select('*').order('created_at', { ascending: false }).limit(8).then(({ data }) => setList(data || []));
  useEffect(() => { load(); }, []);
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setBusy(true); setS({ ok: true, msg: 'Uploading…' });
    try {
      const file = await shrink(f.get('flyer'));
      const ext = file.type === 'image/webp' ? 'webp' : (file.name.split('.').pop() || 'jpg').toLowerCase();
      const path = `${f.get('store')}/${Date.now()}.${ext}`;
      const up = await sb.storage.from('flyers').upload(path, file, { contentType: file.type, cacheControl: '31536000' });
      if (up.error) throw up.error;
      const ins = await sb.from('specials').insert({ store_id: f.get('store'), title: f.get('title'), valid_until: f.get('valid_until'), image_path: path, published: true });
      if (ins.error) throw ins.error;
      form.reset(); setS({ ok: true, msg: 'Done. The new flyer is live on the Specials page.' }); load();
    } catch (err) {
      setS({ ok: false, msg: `Upload failed: ${err.message}. Try again, or use a smaller photo.` });
    } finally { setBusy(false); }
  };
  const unpublish = async (id) => { await sb.from('specials').update({ published: false }).eq('id', id); load(); };
  return (
    <div className="split">
      <form className="form" onSubmit={submit}>
        <label>Store<select name="store">{stores.map((x) => <option key={x.id} value={x.id}>{x.short}</option>)}</select></label>
        <label>Title<input name="title" defaultValue="Weekly specials" required /></label>
        <label>Valid until<input name="valid_until" type="date" required /></label>
        <label>Flyer image (photo or JPG/PNG)<input name="flyer" type="file" accept="image/*" required /></label>
        <button className="btn btn-p" disabled={busy}>{busy ? 'Uploading…' : 'Publish flyer'}</button>
        <Status s={s} />
      </form>
      <div className="stack-s">
        <b>Recent flyers</b>
        <ul className="list">
          {list.map((x) => (
            <li key={x.id} className="card line-item">
              <span><b>{stores.find((st) => st.id === x.store_id)?.short}</b> · {x.title}<br /><span className="muted small">until {x.valid_until} · {x.published ? 'live' : 'hidden'}</span></span>
              {x.published && <button type="button" className="link-btn" onClick={() => unpublish(x.id)}>Hide</button>}
            </li>
          ))}
          {!list.length && <li className="muted">No flyers yet.</li>}
        </ul>
      </div>
    </div>
  );
}

const DEFAULT_ROWS = [{ label: 'Monday to Friday', hours: '' }, { label: 'Saturday', hours: '' }, { label: 'Sunday and public holidays', hours: '' }];

function HoursForm({ store }) {
  const [rows, setRows] = useState(null);
  const [s, setS] = useState(null);
  useEffect(() => {
    sb.from('store_hours').select('*').eq('store_id', store.id).order('sort').then(({ data }) => setRows(data?.length ? data.map(({ label, hours }) => ({ label, hours })) : DEFAULT_ROWS));
  }, [store.id]);
  if (!rows) return <p className="muted">Loading…</p>;
  const edit = (i, k, v) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  const save = async (e) => {
    e.preventDefault();
    const clean = rows.filter((r) => r.label.trim() && r.hours.trim()).map((r, sort) => ({ store_id: store.id, label: r.label.trim(), hours: r.hours.trim(), sort }));
    const del = await sb.from('store_hours').delete().eq('store_id', store.id);
    const ins = del.error ? del : clean.length ? await sb.from('store_hours').insert(clean) : { error: null };
    setS(ins.error ? { ok: false, msg: `Not saved: ${ins.error.message}` } : { ok: true, msg: 'Saved. The new hours show on the site now.' });
  };
  return (
    <form className="form card" onSubmit={save} style={{ maxWidth: 'none' }}>
      <h3>{store.name}</h3>
      {rows.map((r, i) => (
        <div key={i} className="split" style={{ gap: 8, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))' }}>
          <label>Days<input value={r.label} onChange={(e) => edit(i, 'label', e.target.value)} /></label>
          <label>Hours<input value={r.hours} placeholder="07:00 to 19:00, or Closed" onChange={(e) => edit(i, 'hours', e.target.value)} /></label>
        </div>
      ))}
      <div className="row">
        <button type="button" className="btn btn-o" onClick={() => setRows([...rows, { label: '', hours: '' }])}>Add a row</button>
        <button className="btn btn-p">Save hours</button>
      </div>
      <Status s={s} />
    </form>
  );
}

function SettingsForm() {
  const [wa, setWa] = useState('');
  const [s, setS] = useState(null);
  useEffect(() => { sb.from('site_settings').select('whatsapp').eq('id', 1).maybeSingle().then(({ data }) => setWa(data?.whatsapp || '')); }, []);
  const save = async (e) => {
    e.preventDefault();
    const { error } = await sb.from('site_settings').upsert({ id: 1, whatsapp: wa.trim() });
    setS(error ? { ok: false, msg: error.message } : { ok: true, msg: 'Saved. All WhatsApp buttons now go to this number.' });
  };
  return (
    <form className="form" onSubmit={save}>
      <label>WhatsApp number for orders and questions<input type="tel" value={wa} onChange={(e) => setWa(e.target.value)} placeholder="071 234 5678" /></label>
      <button className="btn btn-p">Save number</button>
      <Status s={s} />
    </form>
  );
}

export default function Admin() {
  useMeta();
  const [session, setSession] = useState(undefined);
  useEffect(() => {
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = sb.auth.onAuthStateChange((_e, sess) => setSession(sess));
    return () => data.subscription.unsubscribe();
  }, []);
  return (
    <section className="band">
      <div className="wrap stack" style={{ gap: 28 }}>
        <div className="row between">
          <h1 style={{ fontSize: 36 }}>Staff admin</h1>
          {session && <button type="button" className="btn btn-o" onClick={() => sb.auth.signOut()}>Sign out</button>}
        </div>
        {!sb ? <p className="status err">The admin isn't connected yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Vercel (see README).</p>
          : session === undefined ? <p className="muted">Loading…</p>
          : !session ? <Login />
          : (<>
              <div className="stack"><h2>Weekly flyer</h2><FlyerForm /></div>
              <div className="stack"><h2>Opening hours</h2><div className="split">{stores.map((st) => <HoursForm key={st.id} store={st} />)}</div></div>
              <div className="stack"><h2>WhatsApp number</h2><SettingsForm /></div>
            </>)}
      </div>
    </section>
  );
}
