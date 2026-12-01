// Drawn product illustrations. Stand-ins until real packshots arrive, and the
// instant-loading fallback and empty state afterwards.
export default function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="i-polony" viewBox="0 0 120 80"><ellipse cx="60" cy="64" rx="50" ry="6" fill="#000" opacity=".12"/><rect x="12" y="24" width="96" height="34" rx="17" fill="#C8463A"/><rect x="20" y="29" width="76" height="6" rx="3" fill="#fff" opacity=".28"/><rect x="4" y="34" width="10" height="14" rx="3" fill="#D9C9A8"/><rect x="106" y="34" width="10" height="14" rx="3" fill="#D9C9A8"/><ellipse cx="96" cy="41" rx="7" ry="15" fill="#F2B3A8"/></symbol>
        <symbol id="i-russian" viewBox="0 0 120 80"><ellipse cx="60" cy="66" rx="48" ry="5" fill="#000" opacity=".12"/><path d="M16 54C32 28 88 28 104 54" stroke="#8E3420" strokeWidth="18" strokeLinecap="round" fill="none"/><path d="M26 44C40 31 80 31 94 44" stroke="#C9653F" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7"/></symbol>
        <symbol id="i-vienna" viewBox="0 0 120 80"><ellipse cx="60" cy="66" rx="46" ry="5" fill="#000" opacity=".12"/><rect x="14" y="22" width="92" height="11" rx="5.5" fill="#D2694A"/><rect x="14" y="36" width="92" height="11" rx="5.5" fill="#C85E40"/><rect x="14" y="50" width="92" height="11" rx="5.5" fill="#D2694A"/><rect x="22" y="24" width="60" height="3" rx="1.5" fill="#fff" opacity=".3"/></symbol>
        <symbol id="i-loaf" viewBox="0 0 120 80"><ellipse cx="60" cy="66" rx="46" ry="5" fill="#000" opacity=".12"/><rect x="16" y="22" width="88" height="40" rx="12" fill="#7A3E26"/><rect x="22" y="27" width="70" height="6" rx="3" fill="#fff" opacity=".18"/><circle cx="40" cy="46" r="2" fill="#5A2C1A"/><circle cx="62" cy="40" r="2" fill="#5A2C1A"/><circle cx="80" cy="50" r="2" fill="#5A2C1A"/></symbol>
        <symbol id="i-ham" viewBox="0 0 120 80"><ellipse cx="60" cy="66" rx="44" ry="5" fill="#000" opacity=".12"/><path d="M20 50C20 26 50 18 76 22C98 26 104 46 96 58C84 66 30 66 20 50Z" fill="#E79A8E"/><path d="M28 50C40 58 80 58 92 52" stroke="#FBE3DC" strokeWidth="5" fill="none" strokeLinecap="round"/></symbol>
        <symbol id="i-wors" viewBox="0 0 120 80"><ellipse cx="60" cy="68" rx="44" ry="5" fill="#000" opacity=".12"/><path d="M60 42m-30 0a30 22 0 1 0 60 0a30 22 0 1 0-60 0M60 42m-18 0a18 12 0 1 0 36 0a18 12 0 1 0-36 0" stroke="#8E3A26" strokeWidth="9" fill="none"/></symbol>
        <symbol id="i-cheese" viewBox="0 0 120 80"><ellipse cx="60" cy="66" rx="44" ry="5" fill="#000" opacity=".12"/><rect x="26" y="26" width="58" height="36" rx="4" fill="#E9A93A"/><rect x="32" y="20" width="58" height="36" rx="4" fill="#F2C14E"/><path d="M90 20L90 40Q84 34 74 38Z" fill="#F7D57E"/><circle cx="48" cy="36" r="3" fill="#E9A93A"/><circle cx="66" cy="44" r="2.5" fill="#E9A93A"/></symbol>
        <symbol id="i-juice" viewBox="0 0 120 80"><ellipse cx="60" cy="72" rx="30" ry="4" fill="#000" opacity=".12"/><path d="M44 18h24v8l10 8v36H40V34l4-8z" fill="#F29A2E"/><rect x="52" y="10" width="10" height="8" rx="2" fill="#2E6B34"/><path d="M78 34h8v20h-8" stroke="#F29A2E" strokeWidth="5" fill="none"/><rect x="44" y="40" width="30" height="16" rx="3" fill="#FFF3E0"/><rect x="46" y="22" width="4" height="40" rx="2" fill="#fff" opacity=".25"/></symbol>
        <symbol id="i-sauce" viewBox="0 0 120 80"><ellipse cx="60" cy="72" rx="20" ry="4" fill="#000" opacity=".12"/><path d="M54 6h12v8h-12z" fill="#1F1A17"/><path d="M50 14h20l6 10v46H44V24z" fill="#C0392B"/><rect x="48" y="36" width="24" height="18" rx="3" fill="#FFF3E0"/><rect x="48" y="18" width="4" height="48" rx="2" fill="#fff" opacity=".25"/></symbol>
        <symbol id="i-oil" viewBox="0 0 120 80"><ellipse cx="60" cy="72" rx="34" ry="4" fill="#000" opacity=".12"/><rect x="30" y="20" width="60" height="50" rx="8" fill="#E0B21B"/><rect x="40" y="12" width="14" height="10" rx="2" fill="#1F1A17"/><path d="M62 20h22v12" stroke="#C79A10" strokeWidth="5" fill="none"/><rect x="38" y="38" width="44" height="18" rx="3" fill="#FFF8E0"/></symbol>
        <symbol id="i-vinegar" viewBox="0 0 120 80"><ellipse cx="60" cy="72" rx="18" ry="4" fill="#000" opacity=".12"/><rect x="54" y="6" width="12" height="10" rx="2" fill="#2E6B34"/><path d="M52 16h16l6 12v42H46V28z" fill="#DCE7E9"/><rect x="48" y="38" width="24" height="16" rx="3" fill="#fff"/></symbol>
      </defs>
    </svg>
  );
}

export const Icon = ({ id, width = 64, height = 44, label }) => (
  <svg width={width} height={height} viewBox="0 0 120 80" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
    <use href={`#${id}`} />
  </svg>
);
