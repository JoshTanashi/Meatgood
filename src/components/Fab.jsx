import { useWa } from '../lib/useWhatsapp.js';

export const WaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-5A8 8 0 1 1 21 12z" /></svg>
);

export function WaButton({ text, children = 'Ask on WhatsApp', className = 'btn btn-p' }) {
  const wa = useWa();
  return <a className={className} href={wa(text)} target="_blank" rel="noopener"><WaIcon />{children}</a>;
}

export default function Fab() {
  return <WaButton className="btn fab" text="Hi Meat Good, ">WhatsApp us</WaButton>;
}
