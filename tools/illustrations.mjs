// simple-portal-ui — built-in flat illustrations (140 × 140 viewBox).
// Purely decorative vector art used on empty states, sidebar promo, auth pages
// and the "Icons & Illustrations" showcase. Original artwork for this project.

const wrap = (inner, bg = '#ecf2ff') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140" width="140" height="140" fill="none" role="img" aria-hidden="true">` +
  `<circle cx="70" cy="70" r="66" fill="${bg}"/>` + inner + `</svg>`;

export const illustrations = {
  basket: wrap(`
    <path d="M36 58h68l-7 44a8 8 0 0 1-8 7H51a8 8 0 0 1-8-7Z" fill="#1e5eff"/>
    <path d="M36 58h68l-2 12H38Z" fill="#4f81ff"/>
    <path d="M50 58 62 30M90 58 78 30" stroke="#131523" stroke-width="5" stroke-linecap="round"/>
    <rect x="54" y="76" width="8" height="20" rx="4" fill="#fff" opacity=".9"/>
    <rect x="66" y="76" width="8" height="20" rx="4" fill="#fff" opacity=".9"/>
    <rect x="78" y="76" width="8" height="20" rx="4" fill="#fff" opacity=".9"/>
    <circle cx="104" cy="42" r="12" fill="#ffd613"/><path d="m99 42 3.5 3.5L108 39" stroke="#131523" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),

  'credit-card': wrap(`
    <rect x="20" y="42" width="100" height="66" rx="10" fill="#1e5eff"/>
    <rect x="20" y="42" width="100" height="18" rx="9" fill="#131523"/>
    <rect x="30" y="72" width="26" height="18" rx="4" fill="#ffd613"/>
    <rect x="70" y="76" width="38" height="6" rx="3" fill="#fff" opacity=".9"/>
    <rect x="70" y="88" width="24" height="6" rx="3" fill="#fff" opacity=".5"/>
    <circle cx="104" cy="36" r="11" fill="#06a561"/><path d="M104 30v12M100 36h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),

  ribbon: wrap(`
    <path d="M44 62 28 104l22-10 10 20 10-42Z" fill="#4f81ff"/>
    <path d="M96 62 112 104l-22-10-10 20-10-42Z" fill="#336dff"/>
    <circle cx="70" cy="56" r="30" fill="#ffd613"/>
    <circle cx="70" cy="56" r="20" fill="#fff4c9"/>
    <path d="m70 40 4.6 9.4 10.4 1.5-7.5 7.3 1.8 10.3L70 63.6l-9.3 4.9 1.8-10.3-7.5-7.3 10.4-1.5Z" fill="#f99600"/>`, '#fff4c9'),

  devices: wrap(`
    <rect x="22" y="34" width="72" height="50" rx="6" fill="#131523"/>
    <rect x="28" y="40" width="60" height="38" rx="2" fill="#4f81ff"/>
    <rect x="44" y="86" width="28" height="6" rx="3" fill="#131523"/>
    <rect x="82" y="52" width="36" height="58" rx="6" fill="#1e5eff"/>
    <rect x="87" y="58" width="26" height="42" rx="2" fill="#b6cbff"/>
    <circle cx="38" cy="58" r="9" fill="#ffd613"/>`),

  pages: wrap(`
    <rect x="36" y="22" width="58" height="76" rx="6" fill="#89abff" transform="rotate(-8 65 60)"/>
    <rect x="44" y="30" width="58" height="80" rx="6" fill="#fff"/>
    <rect x="54" y="42" width="30" height="6" rx="3" fill="#1e5eff"/>
    <rect x="54" y="56" width="38" height="4" rx="2" fill="#d7dbec"/>
    <rect x="54" y="66" width="38" height="4" rx="2" fill="#d7dbec"/>
    <rect x="54" y="76" width="26" height="4" rx="2" fill="#d7dbec"/>
    <circle cx="94" cy="96" r="18" fill="#06a561"/><path d="m86 96 6 6 11-12" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),

  gift: wrap(`
    <rect x="28" y="58" width="84" height="54" rx="8" fill="#1e5eff"/>
    <rect x="22" y="46" width="96" height="20" rx="6" fill="#4f81ff"/>
    <rect x="62" y="46" width="16" height="66" fill="#ffd613"/>
    <path d="M70 46c-8-18-30-22-30-6 0 6 10 8 30 6Zm0 0c8-18 30-22 30-6 0 6-10 8-30 6Z" fill="#ffd613"/>
    <circle cx="104" cy="38" r="7" fill="#f0142f"/>`),

  calendar: wrap(`
    <rect x="24" y="32" width="92" height="82" rx="12" fill="#fff"/>
    <path d="M24 44a12 12 0 0 1 12-12h68a12 12 0 0 1 12 12v14H24Z" fill="#1e5eff"/>
    <rect x="42" y="22" width="8" height="20" rx="4" fill="#131523"/>
    <rect x="90" y="22" width="8" height="20" rx="4" fill="#131523"/>
    <g fill="#d9e4ff">
      <rect x="36" y="68" width="14" height="12" rx="3"/><rect x="56" y="68" width="14" height="12" rx="3"/>
      <rect x="76" y="68" width="14" height="12" rx="3"/><rect x="36" y="88" width="14" height="12" rx="3"/>
      <rect x="56" y="88" width="14" height="12" rx="3"/>
    </g>
    <rect x="76" y="88" width="24" height="16" rx="5" fill="#06a561"/>
    <path d="m83 96 3 3 6-6" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`),

  wallet: wrap(`
    <rect x="22" y="38" width="96" height="68" rx="10" fill="#1e5eff"/>
    <path d="M22 52a10 10 0 0 1 10-10h70l-8 14Z" fill="#4f81ff"/>
    <rect x="84" y="64" width="40" height="26" rx="8" fill="#fff"/>
    <circle cx="102" cy="77" r="5" fill="#ffd613"/>
    <rect x="36" y="70" width="30" height="6" rx="3" fill="#fff" opacity=".8"/>
    <rect x="36" y="82" width="20" height="6" rx="3" fill="#fff" opacity=".5"/>`),

  folder: wrap(`
    <path d="M20 40a8 8 0 0 1 8-8h26l10 12h48a8 8 0 0 1 8 8v48a8 8 0 0 1-8 8H28a8 8 0 0 1-8-8Z" fill="#4f81ff"/>
    <path d="M20 56h100v44a8 8 0 0 1-8 8H28a8 8 0 0 1-8-8Z" fill="#1e5eff"/>
    <rect x="54" y="70" width="32" height="24" rx="6" fill="#fff"/>
    <rect x="62" y="78" width="16" height="4" rx="2" fill="#89abff"/>
    <circle cx="104" cy="44" r="11" fill="#ffd613"/><path d="M104 38v12M98 44h12" stroke="#131523" stroke-width="3" stroke-linecap="round"/>`),

  cup: wrap(`
    <path d="M34 48h58v44a16 16 0 0 1-16 16H50a16 16 0 0 1-16-16Z" fill="#1e5eff"/>
    <path d="M92 58h10a14 14 0 0 1 0 28H92v-10h10a4 4 0 0 0 0-8H92Z" fill="#4f81ff"/>
    <path d="M48 34c0-6 6-8 6-14M66 34c0-6 6-8 6-14" stroke="#131523" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <rect x="34" y="86" width="58" height="8" fill="#ffd613"/>
    <circle cx="104" cy="36" r="9" fill="#06a561"/>`),

  favorite: wrap(`
    <circle cx="70" cy="68" r="44" fill="#fde7ea"/>
    <path d="M70 96c-22-14-34-25-34-38a17 17 0 0 1 34-6 17 17 0 0 1 34 6c0 13-12 24-34 38Z" fill="#f0142f"/>
    <path d="M54 58a10 10 0 0 1 9-7" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <circle cx="106" cy="36" r="8" fill="#ffd613"/>`, '#fcd5d9'),

  distance: wrap(`
    <path d="M26 100 C44 56 96 56 114 100" stroke="#89abff" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"/>
    <path d="M70 104s-26-20-26-40a26 26 0 1 1 52 0c0 20-26 40-26 40Z" fill="#1e5eff"/>
    <circle cx="70" cy="62" r="11" fill="#fff"/>
    <circle cx="100" cy="42" r="9" fill="#06a561"/>`),

  chat: wrap(`
    <path d="M24 42a10 10 0 0 1 10-10h56a10 10 0 0 1 10 10v34a10 10 0 0 1-10 10H58L38 104V86h-4a10 10 0 0 1-10-10Z" fill="#1e5eff"/>
    <rect x="38" y="50" width="48" height="6" rx="3" fill="#fff" opacity=".9"/>
    <rect x="38" y="64" width="32" height="6" rx="3" fill="#fff" opacity=".55"/>
    <path d="M100 70h12a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-2v12l-12-12h-14a8 8 0 0 1-8-8v-4" fill="#4f81ff"/>
    <circle cx="108" cy="84" r="5" fill="#ffd613"/>`),

  secure: wrap(`
    <path d="M70 18 110 32v32c0 28-24 44-40 52-16-8-40-24-40-52V32Z" fill="#1e5eff"/>
    <path d="M70 18 110 32v32c0 28-24 44-40 52Z" fill="#4f81ff"/>
    <rect x="54" y="64" width="32" height="26" rx="6" fill="#ffd613"/>
    <path d="M60 64v-8a10 10 0 0 1 20 0v8" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <circle cx="70" cy="76" r="4" fill="#131523"/>`, '#d9e4ff'),

  box: wrap(`
    <path d="M26 50 70 30l44 20v48L70 118 26 98Z" fill="#4f81ff"/>
    <path d="M26 50 70 70l44-20M70 70v48" stroke="#1e5eff" stroke-width="5" stroke-linejoin="round"/>
    <path d="M70 30 26 50v14l44 20Z" fill="#1e5eff" opacity=".85"/>
    <path d="m91 40 14 6v14l-14-6Z" fill="#ffd613"/>
    <circle cx="34" cy="30" r="7" fill="#06a561"/>`),

  users: wrap(`
    <circle cx="54" cy="52" r="20" fill="#1e5eff"/>
    <path d="M20 110a34 34 0 0 1 68 0Z" fill="#1e5eff"/>
    <circle cx="96" cy="58" r="16" fill="#4f81ff"/>
    <path d="M76 110a26 26 0 0 1 44-18v18Z" fill="#4f81ff"/>
    <circle cx="98" cy="38" r="8" fill="#ffd613"/>`),

  statistics: wrap(`
    <rect x="24" y="28" width="92" height="84" rx="12" fill="#fff"/>
    <rect x="36" y="72" width="12" height="28" rx="4" fill="#89abff"/>
    <rect x="56" y="56" width="12" height="44" rx="4" fill="#1e5eff"/>
    <rect x="76" y="64" width="12" height="36" rx="4" fill="#4f81ff"/>
    <rect x="96" y="44" width="12" height="56" rx="4" fill="#06a561"/>
    <path d="M38 58 60 44l22 10 22-18" stroke="#131523" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="104" cy="36" r="7" fill="#ffd613"/>`),

  delivery: wrap(`
    <rect x="20" y="46" width="60" height="40" rx="6" fill="#1e5eff"/>
    <path d="M80 56h22l16 16v14H80Z" fill="#4f81ff"/>
    <rect x="88" y="60" width="14" height="12" rx="2" fill="#d9e4ff"/>
    <circle cx="42" cy="94" r="11" fill="#131523"/><circle cx="42" cy="94" r="4" fill="#fff"/>
    <circle cx="98" cy="94" r="11" fill="#131523"/><circle cx="98" cy="94" r="4" fill="#fff"/>
    <path d="M28 56h34M28 66h20" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    <circle cx="112" cy="34" r="8" fill="#ffd613"/>`),

  invoice: wrap(`
    <path d="M42 20h44a8 8 0 0 1 8 8v84l-10-6-10 6-10-6-10 6-10-6-10 6V28a8 8 0 0 1 8-8Z" fill="#fff"/>
    <path d="M42 20h44a8 8 0 0 1 8 8v10H34V28a8 8 0 0 1 8-8Z" fill="#1e5eff"/>
    <rect x="46" y="52" width="36" height="5" rx="2.5" fill="#d7dbec"/>
    <rect x="46" y="64" width="28" height="5" rx="2.5" fill="#d7dbec"/>
    <rect x="46" y="76" width="32" height="5" rx="2.5" fill="#d7dbec"/>
    <rect x="46" y="92" width="24" height="8" rx="4" fill="#06a561"/>`),

  book: wrap(`
    <path d="M22 34a8 8 0 0 1 8-8h34a8 8 0 0 1 8 8v76a8 8 0 0 0-8-8H30a8 8 0 0 1-8-8Z" fill="#1e5eff"/>
    <path d="M118 34a8 8 0 0 0-8-8H76a8 8 0 0 0-8 8v76a8 8 0 0 1 8-8h34a8 8 0 0 0 8-8Z" fill="#4f81ff"/>
    <path d="M34 42h24M34 54h18M82 42h24M82 54h18" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    <circle cx="104" cy="92" r="10" fill="#ffd613"/>`),

  mail: wrap(`
    <rect x="18" y="38" width="104" height="70" rx="12" fill="#1e5eff"/>
    <path d="m22 46 48 36 48-36" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="m22 102 34-28M118 102 84 74" stroke="#89abff" stroke-width="5" stroke-linecap="round"/>
    <circle cx="108" cy="34" r="12" fill="#ffd613"/>
    <path d="m103 34 3.5 3.5L111 31" stroke="#131523" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),

  cloud: wrap(`
    <path d="M44 98a24 24 0 0 1-4-47.7A32 32 0 0 1 102 56a20 20 0 0 1 2 42Z" fill="#1e5eff"/>
    <path d="M70 82V54M58 64l12-12 12 12" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="104" cy="36" r="8" fill="#ffd613"/>`),

  travel: wrap(`
    <path d="M16 84 124 42l-18 40-34 6-14 28-10-26-32-6Z" fill="#1e5eff"/>
    <path d="m72 88 34-6L124 42Z" fill="#4f81ff"/>
    <circle cx="42" cy="40" r="10" fill="#ffd613"/>
    <circle cx="106" cy="100" r="8" fill="#06a561"/>`),

  pin: wrap(`
    <circle cx="70" cy="70" r="46" fill="#fff"/>
    <path d="M70 106s-28-24-28-46a28 28 0 1 1 56 0c0 22-28 46-28 46Z" fill="#1e5eff"/>
    <circle cx="70" cy="60" r="12" fill="#fff"/>
    <circle cx="70" cy="60" r="5" fill="#ffd613"/>
    <circle cx="104" cy="34" r="8" fill="#f0142f"/>`),

  phone: wrap(`
    <rect x="42" y="16" width="56" height="108" rx="14" fill="#131523"/>
    <rect x="48" y="28" width="44" height="78" rx="4" fill="#1e5eff"/>
    <rect x="62" y="22" width="16" height="4" rx="2" fill="#5a607f"/>
    <circle cx="70" cy="114" r="4" fill="#5a607f"/>
    <rect x="56" y="42" width="24" height="6" rx="3" fill="#fff" opacity=".9"/>
    <rect x="56" y="56" width="28" height="5" rx="2.5" fill="#fff" opacity=".55"/>
    <circle cx="100" cy="28" r="10" fill="#ffd613"/>`),

  empty: wrap(`
    <ellipse cx="70" cy="112" rx="46" ry="8" fill="#d9e4ff"/>
    <path d="M34 56 70 38l36 18v42L70 116 34 98Z" fill="#89abff"/>
    <path d="M34 56 70 74l36-18M70 74v42" stroke="#1e5eff" stroke-width="4" stroke-linejoin="round"/>
    <path d="M34 56 70 38l36 18-36 18Z" fill="#d9e4ff"/>
    <path d="M22 34h20M32 24v20" stroke="#ffd613" stroke-width="4" stroke-linecap="round"/>
    <circle cx="110" cy="36" r="7" fill="#06a561"/>`),

  success: wrap(`
    <circle cx="70" cy="70" r="44" fill="#06a561"/>
    <path d="m50 71 14 14 27-30" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="112" cy="30" r="6" fill="#ffd613"/><circle cx="26" cy="44" r="5" fill="#4f81ff"/><circle cx="106" cy="108" r="5" fill="#4f81ff"/>`, '#daf9ec'),

  rocket: wrap(`
    <path d="M48 92c-10-6-14-20-12-32C44 42 62 28 84 20c4 14 2 30-8 46 10 4 14 6 18 12-14 6-30 8-46 14Z" fill="#1e5eff"/>
    <circle cx="74" cy="56" r="10" fill="#fff"/><circle cx="74" cy="56" r="5" fill="#4f81ff"/>
    <path d="M40 82 26 96l18-2M58 102l-8 18-4-16" fill="#4f81ff" stroke="#4f81ff" stroke-width="4" stroke-linejoin="round"/>
    <path d="M44 106c4 8 10 12 20 12-2-8-8-12-14-14Z" fill="#ffd613"/>`),

  search: wrap(`
    <circle cx="60" cy="60" r="32" fill="#fff" stroke="#1e5eff" stroke-width="8"/>
    <path d="m86 86 26 26" stroke="#1e5eff" stroke-width="10" stroke-linecap="round"/>
    <path d="M48 60h24M60 48v24" stroke="#ffd613" stroke-width="6" stroke-linecap="round"/>`),

  upload: wrap(`
    <rect x="28" y="70" width="84" height="40" rx="10" fill="#1e5eff"/>
    <path d="M70 78V34M52 50l18-18 18 18" stroke="#1e5eff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="46" y="88" width="48" height="6" rx="3" fill="#fff" opacity=".8"/>`),

  bag: wrap(`
    <path d="M32 48h76l-8 62a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8Z" fill="#1e5eff"/>
    <path d="M50 48V36a20 20 0 0 1 40 0v12" stroke="#131523" stroke-width="7" stroke-linecap="round"/>
    <rect x="56" y="66" width="28" height="22" rx="6" fill="#ffd613"/>
    <circle cx="104" cy="30" r="8" fill="#06a561"/>`)
};
