/* ==========================================================================
   THE UNSOLVED — Game Engine
   Plain JavaScript, no dependencies. All case content lives in cases.js.
   The engine reads window.CASES (campaign), optional window.DAILY_CASES
   (daily pool) and optional window.GAME_CONFIG.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ CONFIG */
  const CONFIG = Object.assign({
    dailyLaunchDate: '2026-11-30',   // YYYY-MM-DD — Daily Mystery #1 goes live on this date
    startingLives: 3,
    challengeAttempts: 2,            // attempts per analytical challenge (never costs lives)
    integritySalt: 'the-unsolved::noir-ledger::v1'
  }, window.GAME_CONFIG || {});

  const CASES = (Array.isArray(window.CASES) ? window.CASES : []).slice().sort((a, b) => a.id - b.id);
  const DAILY_POOL = (Array.isArray(window.DAILY_CASES) && window.DAILY_CASES.length) ? window.DAILY_CASES : CASES;

  const TIERS = [
    { name: 'Beginner', from: 1, to: 5, rating: 1, blurb: 'Learn the trade: read alibis closely and spot the obvious contradiction.' },
    { name: 'Easy', from: 6, to: 10, rating: 2, blurb: 'More suspects. Verify every alibi against the evidence.' },
    { name: 'Intermediate', from: 11, to: 20, rating: 3, blurb: 'Red herrings and conflicting statements. Rebuild timelines.' },
    { name: 'Advanced', from: 21, to: 30, rating: 4, blurb: 'Hidden relationships, several motives, tangled timelines.' },
    { name: 'Expert', from: 31, to: 40, rating: 5, blurb: 'Deceptive alibis and statements that are true — yet built to mislead.' },
    { name: 'Master Detective', from: 41, to: 50, rating: 6, blurb: 'Layered conspiracies demanding chains of deduction.' }
  ];

  const SKILL_ICONS = {
    'Contradiction Detection': 'zigzag', 'Alibi Verification': 'clock', 'Timeline Reconstruction': 'compass',
    'Evidence Matching': 'thread', 'Logical Elimination': 'scissors', 'Motive Analysis': 'scale',
    'Pattern Recognition': 'puzzle', 'Misleading Statement': 'mask'
  };

  const RANKS = [
    { min: 0, title: 'Rookie' }, { min: 5, title: 'Constable' }, { min: 10, title: 'Sergeant' },
    { min: 20, title: 'Inspector' }, { min: 30, title: 'Detective Inspector' },
    { min: 40, title: 'Chief Inspector' }, { min: 50, title: 'Master Detective' }
  ];

  /* ----------------------------------------------------------------- UTILITIES */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ESC_MAP[ch]);
  const pad = (n, l = 2) => String(n).padStart(l, '0');

  function cyrb53(str, seed = 0) {
    let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (let i = 0, ch; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const numSeed = s => (parseInt(cyrb53(String(s)).slice(0, 8), 36) >>> 0);
  function seededShuffle(arr, seed) {
    const a = arr.slice(), r = mulberry32(numSeed(seed));
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  /** Shuffled index order that is guaranteed not to be the identity (for timeline puzzles). */
  function shuffledOrder(n, seed) {
    const base = [...Array(n).keys()];
    let out = seededShuffle(base, seed), k = 0;
    while (n > 1 && out.every((v, i) => v === i) && k < 10) { out = seededShuffle(base, seed + ':' + (++k)); }
    if (n > 1 && out.every((v, i) => v === i)) out.push(out.shift());
    return out;
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
  }
  const paragraphs = txt => String(txt || '').split(/\n\s*\n/).map(p => `<p>${esc(p.trim())}</p>`).join('');
  const starStr = (n, max = 3) => '★'.repeat(n) + '☆'.repeat(Math.max(0, max - n));
  const ratingDots = r => `<span class="rating" aria-label="Difficulty ${r} of 6">${'<i class="on"></i>'.repeat(r)}${'<i></i>'.repeat(6 - r)}</span>`;

  /* ------------------------------------------------------------ ICON SET
     Hand-drawn line icons (24×24, stroke = currentColor). Case authors can give a
     clue/scene either one of these names (e.g. icon: "phone") or an emoji —
     emojis are mapped to the closest drawn icon by EMOJI_ICON below. */
  const ICON = {
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 15h6M9 18h4"/>',
    scroll: '<path d="M7 4h11a2 2 0 0 1 0 4h-1v10a3 3 0 0 1-3 3H6a2 2 0 0 1 0-4h1V4z"/><path d="M7 17h7a2 2 0 0 0 0 4M10 9h4M10 12h4"/>',
    letter: '<rect x="3" y="6" width="18" height="12" rx="1"/><path d="M3 7l9 6 9-6"/>',
    phone: '<path d="M5 4h3l2 5-2 1.5a11 11 0 0 0 5.5 5.5L15 14l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mobile: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    camera: '<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    video: '<rect x="3" y="7" width="13" height="10" rx="1.5"/><path d="M16 11l5-3v8l-5-3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
    stopwatch: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.5M10 2.5h4M12 2.5v3.5"/>',
    key: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>',
    unlock: '<rect x="5" y="11" width="14" height="10" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 7.6-1.7M12 15v2"/>',
    footprint: '<path d="M7 3.5c2.2 0 3 2.4 3 5.2 0 2.4-.8 4.3-3 4.3S4 11.1 4 8.7C4 5.9 4.8 3.5 7 3.5z"/><path d="M5 15.5h4V18a2 2 0 0 1-4 0zM17 6.5c2.2 0 3 2.4 3 5.2 0 2.4-.8 4.3-3 4.3s-3-1.9-3-4.3c0-2.8.8-5.2 3-5.2zM15 18.5h4V21h-4z"/>',
    shoe: '<path d="M3 15V9h4l2 3h5l6 2a2 2 0 0 1 1 1.8V17H3zM3 17v2h18v-2"/>',
    rain: '<path d="M7 16a4 4 0 0 1 .5-8A5.5 5.5 0 0 1 18 9a3.5 3.5 0 0 1-.5 7z"/><path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5L12 6.5l2.5-2M9.5 19.5L12 17.5l2.5 2"/>',
    wave: '<path d="M2.5 9c2.4-2 4.6-2 7 0s4.6 2 7 0 4-2 5 0M2.5 14c2.4-2 4.6-2 7 0s4.6 2 7 0 4-2 5 0M2.5 19c2.4-2 4.6-2 7 0s4.6 2 7 0 4-2 5 0"/>',
    money: '<rect x="2.5" y="6.5" width="19" height="11" rx="1"/><circle cx="12" cy="12" r="2.8"/><path d="M5.5 9.5v5M18.5 9.5v5"/>',
    bank: '<path d="M3 9l9-5 9 5zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3 10h18M6.5 15h4"/>',
    speech: '<path d="M4 5h16v10H10l-4 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    flask: '<path d="M9.5 3h5M10.5 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2l-5.5-10V3M7.5 15h9"/>',
    magnifier: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l6 6"/>',
    map: '<path d="M3 6l6-2.5 6 2.5 6-2.5V18l-6 2.5-6-2.5-6 2.5zM9 3.5V18M15 6v14.5"/>',
    pin: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    car: '<path d="M4 15.5v-2.5l2-5h12l2 5v2.5M3 15.5h18V18H3z"/><circle cx="7.5" cy="18.5" r="1.6"/><circle cx="16.5" cy="18.5" r="1.6"/>',
    train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M8 20l1.5-3M16 20l-1.5-3"/><circle cx="8.5" cy="13.5" r=".8"/><circle cx="15.5" cy="13.5" r=".8"/>',
    ship: '<path d="M3 15h18l-2.5 5h-13zM6 15V9h12v6M10 9V5h4v4"/>',
    passport: '<rect x="5.5" y="3" width="13" height="18" rx="1.5"/><circle cx="12" cy="10.5" r="3"/><path d="M9 16.5h6"/>',
    building: '<path d="M4 21V5l8-2.5L20 5v16M8 8h2M14 8h2M8 12h2M14 12h2M8 16h2M14 16h2M3 21h18"/>',
    house: '<path d="M3.5 11L12 4l8.5 7M5.5 9.5V20h13V9.5M10 20v-5h4v5"/>',
    church: '<path d="M12 2.5v4M10 4.5h4M6 21V11l6-4.5 6 4.5v10M10.5 21v-4a1.5 1.5 0 0 1 3 0v4M3.5 21h17"/>',
    door: '<path d="M6 21V3.5h12V21M4 21h16"/><circle cx="15" cy="12.5" r=".9"/>',
    cup: '<path d="M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c0 1.5 1 1.5 1 3M11.5 3.5c0 1.5 1 1.5 1 3"/>',
    glass: '<path d="M7.5 3h9l-.5 5a4 4 0 0 1-8 0zM12 12v7M8.5 21h7"/>',
    tool: '<path d="M14.5 4.5a4.5 4.5 0 0 0-5.6 5.8L3.5 15.7a1.8 1.8 0 0 0 2.6 2.6l5.4-5.4a4.5 4.5 0 0 0 5.8-5.6l-2.6 2.6-2.4-.4-.4-2.4z"/>',
    book: '<path d="M4 4.5h6a2 2 0 0 1 2 2V20a1.5 1.5 0 0 0-1.5-1.5H4zM20 4.5h-6a2 2 0 0 0-2 2V20a1.5 1.5 0 0 1 1.5-1.5H20z"/>',
    jewel: '<path d="M6 4h12l3 5-9 11L3 9zM3 9h18M9 4L7.5 9 12 20l4.5-11L15 4"/>',
    ring: '<circle cx="12" cy="14.5" r="6"/><path d="M9.5 5L12 2.5 14.5 5 12 8.5z"/>',
    crown: '<path d="M3.5 8l4 4L12 5.5 16.5 12l4-4-1.5 11h-14zM5.5 21h13"/>',
    computer: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8.5 20h7M12 16v4"/>',
    signal: '<circle cx="12" cy="12" r="1.5"/><path d="M12 13.5V21M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9 9 0 0 0 0 13M18.5 5.5a9 9 0 0 1 0 13"/>',
    medical: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M12 8v8M8 12h8"/>',
    pill: '<path d="M10.2 5.7a4 4 0 0 1 5.7 5.7l-5.3 5.3a4 4 0 0 1-5.7-5.7zM7.6 8.3l5.7 5.7"/>',
    thermometer: '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0zM12 9v7"/>',
    chart: '<path d="M4 4v16h16M7.5 15l3.5-4 3 2.5 5-6"/>',
    list: '<rect x="5" y="4" width="14" height="17" rx="1.5"/><path d="M9 2.5h6v3H9zM8.5 10h7M8.5 13.5h7M8.5 17h4"/>',
    cabinet: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M5 9h14M5 15h14M10.5 6h3M10.5 12h3M10.5 18h3"/>',
    receipt: '<path d="M6 3h12v18l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3L6 21zM9 8h6M9 11.5h6M9 15h3"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4M8 13h2M12 13h2M16 13h1M8 16.5h2M12 16.5h2"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',
    light: '<path d="M9 17h6M10 20.5h4M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3z"/>',
    pen: '<path d="M15 4l5 5L9 20H4v-5zM13 6l5 5"/>',
    nib: '<path d="M12 21v-6M12 15l-4-3 4-9 4 9z"/><circle cx="12" cy="11" r="1.2"/>',
    candle: '<path d="M12 3c2 2.5 3 4 3 5.5a3 3 0 0 1-6 0C9 7 10 5.5 12 3z"/><rect x="9" y="12" width="6" height="9" rx="1"/>',
    fire: '<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-1 2.5-2.5 3.5-3.5 5.5C9.5 9 9 8 8.5 7 7 9 6 11.5 6 15a6 6 0 0 0 6 6z"/>',
    animal: '<circle cx="7" cy="9" r="1.8"/><circle cx="11" cy="6.5" r="1.8"/><circle cx="15" cy="7" r="1.8"/><circle cx="18" cy="10.5" r="1.8"/><path d="M12.5 11.5c3 0 5 3.5 5 6a2.5 2.5 0 0 1-3 2.2c-1-.3-2-.7-2.5-.7s-1.5.4-2.5.7a2.5 2.5 0 0 1-3-2.2c0-2.5 2-6 5-6z"/>',
    frame: '<rect x="3.5" y="4" width="17" height="16" rx="1"/><rect x="6.5" y="7" width="11" height="10"/><path d="M6.5 15l3.5-3.5 2.5 2.5 2-2 3 3"/>',
    palette: '<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15 15h2.5A3.5 3.5 0 0 0 21 11.5C21 6.8 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
    mask: '<path d="M3 7c3-1.5 6-1.5 9 0 3-1.5 6-1.5 9 0 0 6-3 10-6 10-2 0-2.5-2-3-2s-1 2-3 2c-3 0-6-4-6-10zM6.5 11c1-.8 2.3-.8 3.3 0M14.2 11c1-.8 2.3-.8 3.3 0"/>',
    hanger: '<path d="M12 7a2 2 0 1 1 2-2M12 7v1.5L3 15.5h18L12 8.5"/>',
    chess: '<circle cx="12" cy="6" r="2.5"/><path d="M10 8.5h4l-1 6h-2zM8 18l1.5-3.5h5L16 18zM6.5 21h11v-3h-11z"/>',
    scale: '<path d="M12 3v17M7 20.5h10M5 6.5h14M5 6.5L2.5 12a2.5 2.5 0 0 0 5 0zM19 6.5L16.5 12a2.5 2.5 0 0 0 5 0z"/>',
    thread: '<path d="M9.5 14.5l5-5M11 6.5L12.5 5a3.5 3.5 0 0 1 5 5L16 11.5M13 17.5L11.5 19a3.5 3.5 0 0 1-5-5L8 12.5"/>',
    fingerprint: '<path d="M7 19c-1-2-1.5-4-1.5-7a6.5 6.5 0 0 1 13 0M9.5 20c-.8-2-1-4-1-8a3.5 3.5 0 0 1 7 0c0 3-.3 5.5-1 7.5M12 12c0 3 0 6-1 8.5M18.5 15c0 1.5-.3 3-.8 4"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.4"/><path d="M15 14a4.5 4.5 0 0 1 6 4.5"/>',
    person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20.5a7 7 0 0 1 14 0"/>',
    sprig: '<path d="M12 21V10M12 14c-3 0-5-2-5-5 3 0 5 2 5 5zM12 11c0-3 2-5 5-5 0 3-2 5-5 5z"/>',
    bin: '<path d="M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5l1 14h9l1-14"/>',
    bag: '<rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M8.5 7V4.5h7V7M3 12.5h18"/>',
    package: '<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5zM3.5 7.5L12 12l8.5-4.5M12 12v9"/>',
    smoke: '<rect x="2.5" y="14" width="16" height="3.5" rx=".5"/><path d="M14 14v3.5M20.5 14v3.5M17 11c0-2 2-2 2-4s-1.5-2.5-1.5-4"/>',
    bed: '<path d="M3 18V7M3 13h18v5M21 18v-3M11 10h7a3 3 0 0 1 3 3"/><circle cx="7.5" cy="10" r="1.8"/>',
    ball: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5l3.5 2.5-1.3 4h-4.4L8.5 10z"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.4"/>',
    check: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
    warning: '<path d="M12 3.5l9 16H3zM12 9.5V14M12 16.8v.4"/>',
    mountain: '<path d="M2.5 20l7-12 4 6 2.5-3.5 5.5 9.5zM8 10.5l1.5 1.5 1.5-1.5"/>',
    telescope: '<path d="M3 13l12-6 2 4-12 6zM15 7l3-1.5 2 4-3 1.5M9 15l-3 6M10 14.5l3 6.5"/>',
    dna: '<path d="M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9M9 6h6M9 18h6M10.5 12h3"/>',
    urn: '<path d="M9 3h6M9.5 3c0 2-3 3-3 7 0 4 2.5 6 2.5 8h6c0-2 2.5-4 2.5-8 0-4-3-5-3-7M8 21h8M9 18h6"/>',
    fedora: '<path d="M2.5 16c2.5 2 16.5 2 19 0M6.5 15.5C6.5 10 8.5 6 12 6s5.5 4 5.5 9.5M6.6 12.5h10.8"/><path d="M10 6.5c1 .8 3 .8 4 0"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8.5 20.5h7M9.5 20.5l.5-3.5h4l.5 3.5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    brokenheart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M12 7.4l-1.5 4 3 2-1.5 3"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2.5 2.5 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
    puzzle: '<path d="M5 8h3.5a2 2 0 1 1 4 0H16v3.5a2 2 0 1 1 0 4V19H5z"/>',
    newspaper: '<path d="M4 5h13v14H5.5A1.5 1.5 0 0 1 4 17.5zM17 9h3v8.5a1.5 1.5 0 0 1-3 0"/><path d="M7 8.5h7M7 12h7M7 15.5h4"/>',
    folder: '<path d="M3 6.5h6l2 2h10V19H3z"/>',
    cards: '<rect x="4" y="5" width="11" height="15" rx="1.5"/><path d="M9 3.5h9.5A1.5 1.5 0 0 1 20 5v13"/>',
    zigzag: '<path d="M13 2.5L5 13h6l-1 8.5 8-11h-6z"/>',
    scissors: '<circle cx="6.5" cy="7" r="2.5"/><circle cx="6.5" cy="17" r="2.5"/><path d="M8.7 8.3L20 18M8.7 15.7L20 6"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    hourglass: '<path d="M6.5 3h11M6.5 21h11M7.5 3c0 5 9 5 9 9s-9 4-9 9M16.5 3c0 5-9 5-9 9"/>',
    speaker: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    speakerOff: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
    musicOff: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/><path d="M3 3l18 18"/>'
  };
  const EMOJI_ICON = {
    '📞': 'phone', '☎️': 'phone', '📱': 'mobile', '📸': 'camera', '📷': 'camera', '📽️': 'video', '📹': 'video', '🎥': 'video', '🎬': 'video', '📺': 'computer',
    '🕰️': 'clock', '⏱️': 'stopwatch', '⌚': 'stopwatch', '🗝️': 'key', '🔑': 'key', '🔒': 'lock', '🔐': 'lock', '🔢': 'lock', '🔓': 'unlock',
    '👣': 'footprint', '🚶': 'footprint', '🥾': 'shoe', '👢': 'shoe', '👞': 'shoe', '👟': 'shoe',
    '🌧️': 'rain', '☂️': 'rain', '💧': 'rain', '🌨️': 'snow', '❄️': 'snow', '🧊': 'snow', '🎿': 'snow', '🏖️': 'sun', '🌞': 'sun', '🌊': 'wave',
    '💳': 'card', '🪪': 'card', '📇': 'card', '💷': 'money', '💸': 'money', '💰': 'money', '🏦': 'bank', '🏛️': 'bank',
    '🗣️': 'speech', '📢': 'speech', '💬': 'speech', '😨': 'speech', '👀': 'eye', '👁️': 'eye', '👓': 'eye',
    '🧪': 'flask', '🍬': 'flask', '🔍': 'magnifier', '🔎': 'magnifier', '🔬': 'magnifier', '☢️': 'magnifier', '🪑': 'magnifier',
    '🗺️': 'map', '📌': 'pin', '📍': 'pin', '🚗': 'car', '🚛': 'car', '🚕': 'car', '🚚': 'car', '🚌': 'train', '🚆': 'train', '🚂': 'train', '⛴️': 'ship', '🚢': 'ship',
    '🛂': 'passport', '✈️': 'passport', '🏨': 'building', '🏭': 'building', '🏢': 'building', '🏠': 'house', '🏘️': 'house', '🛋️': 'house', '⛪': 'church', '🚪': 'door', '🔁': 'door',
    '🍰': 'cup', '☕': 'cup', '🍽️': 'cup', '🥄': 'cup', '🍝': 'cup', '🫖': 'cup', '🍮': 'cup', '🥐': 'cup', '🍺': 'glass', '🍷': 'glass', '🍸': 'glass', '🍾': 'glass', '🍻': 'glass', '🥂': 'glass',
    '🔪': 'tool', '🛠️': 'tool', '🧽': 'tool', '🔩': 'tool', '🛢️': 'tool', '🔧': 'tool', '🧰': 'tool',
    '📒': 'book', '📓': 'book', '📚': 'book', '📖': 'book', '📕': 'book', '🎓': 'book',
    '💎': 'jewel', '🦚': 'jewel', '🥚': 'jewel', '💍': 'ring', '📿': 'ring', '👑': 'crown',
    '⌨️': 'computer', '🖥️': 'computer', '🖨️': 'computer', '💾': 'computer', '💻': 'computer', '🌐': 'signal', '📡': 'signal', '📻': 'signal',
    '🩺': 'medical', '🏥': 'medical', '🦷': 'medical', '💊': 'pill', '🌡️': 'thermometer',
    '📊': 'chart', '📏': 'chart', '📈': 'chart', '📉': 'chart', '📋': 'list', '🗄️': 'cabinet', '🗂️': 'cabinet', '📂': 'cabinet', '🗃️': 'cabinet', '📁': 'cabinet',
    '🧾': 'receipt', '🎟️': 'receipt', '🔖': 'receipt', '🗓️': 'calendar', '📅': 'calendar', '📆': 'calendar',
    '🎸': 'music', '🎶': 'music', '🎷': 'music', '🎻': 'music', '🛎️': 'bell', '🔔': 'bell', '🔊': 'bell', '🎤': 'mic', '🎙️': 'mic', '🎧': 'headphones',
    '🔦': 'light', '💡': 'light', '🎚️': 'light', '✏️': 'pen', '🖋️': 'nib', '✒️': 'nib', '✍️': 'pen', '🟣': 'pen', '🖍️': 'pen', '🖊️': 'pen', '🖌️': 'palette', '🎨': 'palette',
    '🕯️': 'candle', '🟦': 'candle', '🔥': 'fire', '🐕': 'animal', '🐄': 'animal', '🐎': 'animal',
    '🖼️': 'frame', '🎭': 'mask', '🃏': 'mask', '🧥': 'hanger', '🦺': 'hanger', '♟️': 'chess', '⚖️': 'scale', '🔨': 'scale', '🧵': 'thread', '🧶': 'thread',
    '🔵': 'fingerprint', '🖐️': 'fingerprint', '🎪': 'people', '⭕': 'people', '🤝': 'people', '💃': 'people', '👪': 'people', '👻': 'people',
    '🏋️': 'person', '🦳': 'person', '🧒': 'person', '🙅': 'person', '👷': 'person', '👵': 'person',
    '🌿': 'sprig', '🌷': 'sprig', '🌸': 'sprig', '🗑️': 'bin', '💼': 'bag', '🧳': 'bag', '👜': 'bag', '🛍️': 'bag', '📦': 'package',
    '🚬': 'smoke', '😴': 'bed', '🛏️': 'bed', '🎱': 'ball', '⚽': 'ball', 'ℹ️': 'info', '✔️': 'check', '🛡️': 'shield', '🚨': 'warning',
    '🏔️': 'mountain', '🔭': 'telescope', '🧬': 'dna', '🪲': 'urn', '🐉': 'urn', '🗿': 'urn', '🕵️': 'fedora',
    '✉️': 'letter', '📮': 'letter', '📬': 'letter', '💌': 'letter', '📧': 'letter',
    '📜': 'scroll', '📝': 'doc', '📑': 'doc', '🗒️': 'doc', '📄': 'doc', '📰': 'newspaper', '🪧': 'doc', '🔤': 'doc'
  };
  const stripVS = s => String(s || '').replace(/️/g, '').trim();
  const EMOJI_NORM = {};
  Object.keys(EMOJI_ICON).forEach(k => { EMOJI_NORM[stripVS(k)] = EMOJI_ICON[k]; });
  const iconKey = v => (ICON[v] ? v : EMOJI_NORM[stripVS(v)] || 'doc');
  const ico = (v, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[iconKey(v)]}</svg>`;

  /* ------------------------------------------------------------ PORTRAITS
     Every suspect gets a generated noir silhouette portrait (SVG). Traits are
     inferred from the suspect's `avatar` hint and seeded by name, so a suspect
     always looks the same. A case author can override with `portrait: "img/x.jpg"`. */
  const PORTRAIT_BG = [['#9a7a44', '#2b1f14'], ['#8a3040', '#22100f'], ['#6a7a80', '#171d20'], ['#86744c', '#241e14'], ['#7a5a6a', '#1f1419'], ['#5f7258', '#151b13']];
  function portraitSvg(s) {
    const e = String(s.avatar || ''), seed = numSeed('portrait:' + s.name), r = mulberry32(seed), id = 'pg' + seed.toString(36);
    const has = re => re.test(e);
    const bio = ' ' + [s.background, s.motive, s.personality].join(' ').toLowerCase() + ' ';
    const herCount = (bio.match(/\b(she|her|hers|herself|woman|widow|mrs|miss|lady)\b/g) || []).length;
    const hisCount = (bio.match(/\b(he|him|his|himself|man|mr|sir|lord)\b/g) || []).length;
    const fem = s.look ? s.look === 'f' : (has(/👩|👵|💃|👒|🧕|💇‍♀️|👸|🤱|♀/) || (!has(/👨|👴|🧔|♂/) && herCount > hisCount));
    const old = has(/👴|👵|🧓|🦳/);
    const curly = has(/🦱/), red = has(/🦰/);
    const bald = has(/🦲/) || (!fem && old && r() < 0.35);
    const beard = has(/🧔/) || (!fem && !bald && r() < 0.14);
    let hat = has(/🎩/) ? 'top' : has(/👒/) ? 'wide' : has(/👮|💂|👷|⚓|✈️|🚚|🏇/) ? 'cap' : has(/🤠|🕵|🕴/) ? 'fedora' : (!fem && r() < 0.16 ? 'fedora' : null);
    const glasses = has(/🧐|🤓|🔬|🏫|⚖️/) || r() < 0.18;
    const [bg1, bg2] = PORTRAIT_BG[seed % PORTRAIT_BG.length];
    const hair = old ? '#8f877a' : red ? '#6e2c1c' : '#0b0807';
    const face = '#4a3b30', cloth = '#15100d', accent = ['#8f1d30', '#c9a24a', '#3b4f6b', '#5a3a1a'][Math.floor(r() * 4)];
    const outfit = Math.floor(r() * 4);
    let p = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><radialGradient id="${id}" cx="62%" cy="30%" r="80%"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></radialGradient>
      <radialGradient id="${id}v" cx="50%" cy="45%" r="60%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>
      <rect width="100" height="100" fill="url(#${id})"/>`;
    // long hair falls behind the shoulders
    const fStyle = fem ? (curly ? 'curly' : ['long', 'bob', 'bun', 'long'][Math.floor(r() * 4)]) : (curly ? 'curly' : 'short');
    if (fem && fStyle === 'long' && !hat) p += `<path d="M33 44 C31 22 44 18 50 18 C57 18 69 22 67 44 L69 70 C63 74 57 70 59 60 L59 38 C56 31 44 31 41 38 L41 60 C43 70 37 74 31 70 Z" fill="${hair}"/>`;
    p += `<path d="M12 100 C14 77 30 69 50 69 C70 69 86 77 88 100 Z" fill="${cloth}"/>`;
    p += `<rect x="43.5" y="54" width="13" height="18" rx="4" fill="${face}"/>`;
    if (outfit === 0) p += `<path d="M43 70 L50 84 L57 70 Z" fill="#d9ccb0" opacity=".55"/><path d="M49 72 L51 72 L52.6 86 L50 90 L47.4 86 Z" fill="${accent}"/><path d="M36 74 L44 70 L50 90 Z M64 74 L56 70 L50 90 Z" fill="#1d1612"/>`;
    else if (outfit === 1) p += `<rect x="41" y="63" width="18" height="10" rx="4" fill="#1e1814"/>`;
    else if (outfit === 2) p += `<path d="M37 76 L44 62 L49 77 Z M63 76 L56 62 L51 77 Z" fill="#1f1813"/>`;
    else p += `<path d="M44 70 L50 78 L56 70 Z" fill="#d9ccb0" opacity=".45"/><circle cx="50" cy="82" r="1.3" fill="${accent}"/><circle cx="50" cy="90" r="1.3" fill="${accent}"/>`;
    p += `<ellipse cx="50" cy="42" rx="14.5" ry="17.5" fill="${face}"/>`;
    p += `<path d="M60 29 C66.5 37 66.5 48 60.5 56" stroke="rgba(255,226,165,.38)" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    if (beard) p += `<path d="M36.5 44 C37.5 61 45 63.5 50 63.5 C55 63.5 62.5 61 63.5 44 C60 52 55 54.5 50 54.5 C45 54.5 40 52 36.5 44 Z" fill="${hair}"/>`;
    if (!hat || hat === 'wide') {
      if (bald) p += `<path d="M35.7 46 C35 40 35.5 37 37 35 L38.4 46 Z M64.3 46 C65 40 64.5 37 63 35 L61.6 46 Z" fill="${hair}"/>`;
      else if (fStyle === 'curly') { for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * 0.11); p += `<circle cx="${(50 + Math.cos(a) * 15).toFixed(1)}" cy="${(39 + Math.sin(a) * 17).toFixed(1)}" r="${fem ? 6 : 5}" fill="${hair}"/>`; } }
      else if (fStyle === 'bob') p += `<path d="M34 52 C30 26 44 21 50 21 C56 21 70 26 66 52 C63 54 61.5 49 61.5 45 L61 36 C57 30 43 30 39 36 L38.5 45 C38.5 49 37 54 34 52 Z" fill="${hair}"/>`;
      else if (fem) p += `<path d="M35.4 42 C34 24 44 21 50 21 C57 21 66 24 64.6 42 C62 33 57 29.5 50 29.5 C43 29.5 38 33 35.4 42 Z" fill="${hair}"/>`;
      else p += `<path d="M35.6 40 C35 25 43 22.5 50 22.5 C58 22.5 65 25 64.4 40 C62 32.5 57 29.5 50 29.5 C43 29.5 38 32.5 35.6 40 Z" fill="${hair}"/>`;
      if (fem && fStyle === 'bun' && !hat) p += `<circle cx="50" cy="19" r="7" fill="${hair}"/>`;
    }
    if (hat === 'fedora') p += `<path d="M35.5 30 C35.5 17 40 12.5 50 12.5 C60 12.5 64.5 17 64.5 30 Z" fill="#0c0908"/><rect x="35.5" y="25.5" width="29" height="3.5" fill="${accent}"/><ellipse cx="50" cy="30" rx="24" ry="4.6" fill="#0c0908"/>`;
    if (hat === 'top') p += `<rect x="38" y="5" width="24" height="23" rx="1.5" fill="#0c0908"/><rect x="38" y="23" width="24" height="3" fill="${accent}"/><ellipse cx="50" cy="28.5" rx="21" ry="4" fill="#0c0908"/>`;
    if (hat === 'wide') p += `<path d="M38 29 C38 18 42 14.5 50 14.5 C58 14.5 62 18 62 29 Z" fill="#0c0908"/><rect x="38" y="24.5" width="24" height="3.5" fill="${accent}"/><ellipse cx="50" cy="29.5" rx="31" ry="5" fill="#0c0908"/>`;
    if (hat === 'cap') p += `<path d="M35 33 C35 20 42 16.5 50 16.5 C58 16.5 65 20 65 33 Z" fill="#0c0908"/><path d="M34.5 33 L65.5 33 L72 36.5 L34.5 36.5 Z" fill="#0c0908"/><circle cx="50" cy="25" r="2.2" fill="${accent}"/>`;
    if (glasses) p += `<g fill="rgba(232,199,111,.14)" stroke="rgba(232,199,111,.75)" stroke-width="1.3"><circle cx="44.3" cy="43" r="4.4"/><circle cx="55.7" cy="43" r="4.4"/></g><path d="M48.7 43 L51.3 43" stroke="rgba(232,199,111,.75)" stroke-width="1.3"/>`;
    p += `<rect width="100" height="100" fill="url(#${id}v)"/></svg>`;
    return p;
  }
  // A photo (if the case gives one) sits on top of the drawn portrait; if it fails to load it removes itself.
  const portrait = (s, size = '') => `<span class="avatar portrait ${size}">${portraitSvg(s)}${s.portrait ? `<img src="${esc(s.portrait)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ''}</span>`;

  /** Crime-scene photo (optional `sceneImage`); sits over the drawn icon and removes itself if it fails to load. */
  const sceneImg = c => c.sceneImage ? `<img class="scene-img" src="${esc(c.sceneImage)}" alt="" decoding="async" onerror="this.remove()">` : '';

  /** Suspects are always displayed in a fixed, shuffled order per case, so data order never hints at the culprit. */
  const suspectOrder = c => seededShuffle(c.suspects, 'suspects-' + c.id);

  function tierOf(c) {
    return TIERS.find(t => t.name === c.tier) || TIERS.find(t => c.id >= t.from && c.id <= t.to) || TIERS[TIERS.length - 1];
  }

  /* ------------------------------------------------------------------ STORAGE
     Saves are wrapped with a signature. Editing localStorage by hand breaks the
     signature, and the save falls back to the last valid backup. This deters
     casual tampering only — a determined player can always edit client data. */
  const SAVE_KEY = 'theUnsolved.save.v1';
  const BACKUP_KEY = 'theUnsolved.backup.v1';
  let pendingNotice = null;

  function freshSave() {
    return {
      v: 1,
      created: Date.now(),
      levels: {},          // caseId -> { started, completed, stars, bestTime, solves, fails, forfeit }
      sessions: {},        // "L<id>" | "D<num>" -> investigation in progress / finished
      daily: {},           // dailyNum -> { status, stars, time, lives, caseId }
      stats: {
        solved: 0, failed: 0, streak: 0, bestStreak: 0, livesLost: 0,
        perfectSolves: 0, dailySolved: 0, dailyStreak: 0, dailyBest: 0, lastDailySolved: 0
      },
      achievements: {},
      settings: { sound: true, music: true, hints: true, volume: 0.8, seenIntro: false },
      lastResult: null,
      profile: { name: '' },
      finale: { seenAt: null, certId: '' }
    };
  }
  const sign = json => cyrb53(json + '|' + CONFIG.integritySalt, 1337);

  function readSlot(key) {
    let raw;
    try { raw = localStorage.getItem(key); } catch (e) { return null; }
    if (!raw) return null;
    try {
      const w = JSON.parse(raw);
      if (!w || typeof w.d !== 'string' || w.s !== sign(w.d)) return { tampered: true };
      return { data: JSON.parse(w.d) };
    } catch (e) { return { tampered: true }; }
  }
  function mergeSave(d) {
    const f = freshSave();
    return Object.assign(f, d, {
      stats: Object.assign(f.stats, d.stats || {}),
      settings: Object.assign(f.settings, d.settings || {}),
      levels: d.levels || {}, sessions: d.sessions || {}, daily: d.daily || {}, achievements: d.achievements || {}
    });
  }
  function loadSave() {
    const main = readSlot(SAVE_KEY);
    if (main && main.data) return mergeSave(main.data);
    const backup = readSlot(BACKUP_KEY);
    if (backup && backup.data) {
      if (main && main.tampered) pendingNotice = 'Your case files failed an integrity check. Restored the last verified backup.';
      return mergeSave(backup.data);
    }
    if (main && main.tampered) pendingNotice = 'Your case files failed an integrity check and could not be verified, so a new casebook was opened.';
    return freshSave();
  }
  let storageWarned = false;
  function persist() {
    try {
      const d = JSON.stringify(S);
      const prev = localStorage.getItem(SAVE_KEY);
      if (prev && readSlot(SAVE_KEY) && readSlot(SAVE_KEY).data) localStorage.setItem(BACKUP_KEY, prev);
      localStorage.setItem(SAVE_KEY, JSON.stringify({ d, s: sign(d) }));
    } catch (e) {
      if (!storageWarned) { storageWarned = true; toast('Progress cannot be saved in this browser (storage is blocked).', 'bad'); }
    }
  }

  let S = loadSave();

  /* ------------------------------------------------------------------- AUDIO
     Everything is synthesised with the Web Audio API — no sound files to load.
     Two channels: short action effects (S.settings.sound) and the background
     music score (S.settings.music), both scaled by S.settings.volume. */
  let actx = null, master = null, sfxBus = null, musicBus = null, noiseBuf = null;
  function audio() {
    if (actx) { if (actx.state === 'suspended' && !document.hidden) actx.resume().catch(() => { }); return actx; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      actx = new AC();
      master = actx.createGain(); master.gain.value = S.settings.volume; master.connect(actx.destination);
      sfxBus = actx.createGain(); sfxBus.connect(master);
      noiseBuf = actx.createBuffer(1, actx.sampleRate * 2, actx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      // music bus with a small smoky-club reverb
      musicBus = actx.createGain(); musicBus.gain.value = 0;
      const dry = actx.createGain(); dry.gain.value = .85; musicBus.connect(dry); dry.connect(master);
      const rev = actx.createConvolver(), len = actx.sampleRate * 2.4, ir = actx.createBuffer(2, len, actx.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const b = ir.getChannelData(ch); for (let i = 0; i < len; i++) b[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
      rev.buffer = ir; const wet = actx.createGain(); wet.gain.value = .32; musicBus.connect(rev); rev.connect(wet); wet.connect(master);
    } catch (e) { actx = null; }
    return actx;
  }
  function setVolume(v) { S.settings.volume = v; if (master) master.gain.setTargetAtTime(v, actx.currentTime, 0.05); }
  function env(g, t, peak, attack, dur) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }
  /** A pitched note. */
  function tone(freq, dur = .15, type = 'sine', vol = .05, delay = 0, dest, glideTo) {
    const c = audio(); if (!c) return;
    const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
    env(g, t, vol, Math.min(.02, dur / 3), dur);
    o.connect(g); g.connect(dest || sfxBus); o.start(t); o.stop(t + dur + .05);
  }
  /** A filtered burst of noise — paper, knocks, glass, breath. */
  function burst(dur = .1, type = 'bandpass', freq = 2000, q = 1, vol = .1, delay = 0, dest, sweepTo) {
    const c = audio(); if (!c) return;
    const t = c.currentTime + delay, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = noiseBuf; f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
    env(g, t, vol, .005, dur);
    s.connect(f); f.connect(g); g.connect(dest || sfxBus);
    s.start(t, Math.random() * 1.5); s.stop(t + dur + .05);
  }
  const sfxOn = () => S.settings.sound && audio();
  const SFX = {
    tick() { if (sfxOn()) burst(.025, 'highpass', 4500, .7, .05); },
    tab() { if (sfxOn()) burst(.14, 'bandpass', 1400, 1.2, .07, 0, null, 3200); },
    mark() { if (sfxOn()) { burst(.09, 'bandpass', 3000, 2, .05); burst(.07, 'bandpass', 2600, 2, .04, .08); } },
    reveal() { // evidence slides out of its envelope, then a soft "discovery" chime
      if (!sfxOn()) return;
      burst(.26, 'bandpass', 2400, .9, .07, 0, null, 650);
      burst(.03, 'highpass', 3000, 1, .05, .02);
      tone(880, .7, 'triangle', .035, .14); tone(1318.5, .9, 'sine', .028, .24);
      tone(1760, .6, 'sine', .012, .24);
    },
    select() { // picking an answer option: soft click with a felt-piano note
      if (!sfxOn()) return;
      burst(.022, 'highpass', 5000, .7, .045);
      tone(1046.5, .16, 'triangle', .02, .005);
    },
    deselect() { if (sfxOn()) { burst(.02, 'highpass', 4200, .7, .035); tone(784, .12, 'triangle', .014); } },
    next() { // moving forward to the next step: page swish and a rising two-note cue
      if (!sfxOn()) return;
      burst(.16, 'bandpass', 1100, 1, .05, 0, null, 2800);
      tone(587.3, .16, 'sine', .035, .03); tone(880, .3, 'sine', .035, .12);
    },
    link() { // red string pulled taut
      if (!sfxOn()) return;
      tone(196, .7, 'triangle', .06, 0, null, 190); tone(294, .55, 'triangle', .035, .04);
      burst(.05, 'bandpass', 1800, 3, .05);
    },
    stamp() { // deduction stamped into the notebook
      if (!sfxOn()) return;
      tone(95, .22, 'sine', .16, 0, null, 45); burst(.08, 'lowpass', 900, .7, .14);
      tone(784, .35, 'sine', .035, .15); tone(1175, .5, 'sine', .03, .25);
    },
    good() { if (sfxOn()) { tone(523, .15, 'sine', .05); tone(784, .3, 'sine', .05, .1); } },
    bad() { if (sfxOn()) { tone(140, .18, 'square', .03); tone(132, .25, 'square', .03, .2); } },
    heartbeat() { // tension before an accusation
      if (!sfxOn()) return;
      [0, .22, .9, 1.12].forEach((d, i) => tone(i % 2 ? 48 : 58, .18, 'sine', .22, d, null, 38));
    },
    lifeLost() { // glass cracks, low boom
      if (!sfxOn()) return;
      tone(70, .9, 'sine', .25, 0, null, 35);
      [0, .03, .07, .12, .18].forEach((d, i) => burst(.05 + i * .01, 'highpass', 3500 - i * 300, .8, .12 - i * .015, d));
      tone(1900, .4, 'triangle', .02, .02, null, 900);
    },
    gavel() { // wooden knock, twice
      if (!sfxOn()) return;
      [0, .32].forEach(d => { tone(190, .14, 'sine', .2, d, null, 120); burst(.06, 'bandpass', 1100, 2, .16, d); });
    },
    unlock() { // heavy lock turning
      if (!sfxOn()) return;
      burst(.03, 'bandpass', 3800, 4, .1); burst(.05, 'bandpass', 2100, 3, .1, .12); tone(140, .2, 'sine', .1, .12, null, 90);
    },
    win() { // small victory: one gavel knock, then the theme's D minor resolves to D major
      if (!sfxOn()) return;
      tone(190, .14, 'sine', .18, 0, null, 120); burst(.06, 'bandpass', 1100, 2, .14);
      [62, 66, 69, 74].forEach((n, i) => tone(mtof(n), .9, 'triangle', .045, .35 + i * .14));
      [50, 62, 66, 69, 74, 78].forEach(n => tone(mtof(n), 2.2, 'sine', n < 60 ? .05 : .028, .35 + 4 * .14 + .05));
      tone(mtof(81), 1.6, 'triangle', .02, 1.25);
    },
    finale() { // the whole campaign closed: a longer, fuller version of the victory cue
      if (!sfxOn()) return;
      [0, .4].forEach(d => { tone(190, .14, 'sine', .18, d, null, 120); burst(.06, 'bandpass', 1100, 2, .14, d); });
      [50, 54, 57, 62, 66, 69, 74].forEach((n, i) => tone(mtof(n), 1.1, 'triangle', .04, .9 + i * .12));
      [38, 50, 62, 66, 69, 74, 78, 81].forEach(n => tone(mtof(n), 3.6, 'sine', n < 50 ? .06 : .026, 1.85));
      [86, 90, 93].forEach((n, i) => tone(mtof(n), 1.4, 'triangle', .012, 2.3 + i * .18));
    },
    lose() {
      if (!sfxOn()) return;
      [330, 311, 262, 196].forEach((f, i) => tone(f, .6, 'sine', .05, i * .25));
      tone(55, 2.2, 'sawtooth', .03, .2, null, 41);
    }
  };

  /* -- Haptics ---------------------------------------------------------------
     Every sound cue gets a matching vibration on phones that support it
     (Android browsers; iPhones ignore it). Light taps for small actions,
     stronger patterns for verdicts. Works even when sound is off; it has its
     own switch in Settings. */
  const HAPTIC = {
    tick: 6, tab: 8, mark: 10, select: 10, deselect: 6, next: 12, link: 14,
    reveal: [10, 40, 18], stamp: [18, 40, 30], good: 15, bad: [35, 45, 35],
    heartbeat: [25, 90, 25], lifeLost: [90, 50, 160], gavel: [30, 70, 30],
    unlock: [15, 40, 50], win: [30, 60, 30, 60, 90], finale: [40, 60, 40, 60, 40, 60, 140], lose: [120, 80, 220]
  };
  let lastHaptic = 0;
  function haptic(name) {
    if (S.settings.haptics === false || !navigator.vibrate) return;
    const p = HAPTIC[name]; if (p == null) return;
    const now = Date.now();
    if (typeof p === 'number' && p < 10 && now - lastHaptic < 40) return;   // don't buzz continuously during fast drags
    lastHaptic = now;
    try { navigator.vibrate(p); } catch (_) { }
  }
  Object.keys(SFX).forEach(k => { const play = SFX[k]; SFX[k] = (...a) => { haptic(k); return play.apply(SFX, a); }; });

  /* -- Music: "The Unsolved" theme ------------------------------------------
     A composed, calm investigative piece in D minor (no randomness):
     a quiet piano arpeggio that ticks along like a mind working through
     clues, soft sustained strings, a plucked bass on the strong beats and,
     in the second half of each 16-bar cycle, a gentle clarinet melody.
     'calm' plays while investigating; 'tension' plays on the Accuse tab. */
  const MUSIC = { on: false, mode: 'calm', timer: null, nextTime: 0, step: 0 };
  const mtof = n => 440 * Math.pow(2, (n - 69) / 12);
  // One entry per bar: bass root, sustained string chord, four arpeggio notes.
  const CH = {
    Dm:   { bass: 38, pad: [50, 53, 57], arp: [62, 65, 69, 72] },
    Bb:   { bass: 34, pad: [46, 50, 53], arp: [58, 62, 65, 69] },
    Gm:   { bass: 43, pad: [43, 50, 55], arp: [55, 58, 62, 65] },
    Asus: { bass: 45, pad: [45, 50, 52], arp: [57, 62, 64, 69] },
    A7:   { bass: 45, pad: [45, 49, 52], arp: [57, 61, 64, 67] },
    F:    { bass: 41, pad: [41, 48, 53], arp: [60, 64, 65, 69] },
    C:    { bass: 36, pad: [48, 52, 55], arp: [60, 64, 67, 72] },
    Gm6:  { bass: 43, pad: [43, 50, 52], arp: [55, 58, 62, 64] }
  };
  const BARS = ['Dm', 'Dm', 'Bb', 'Bb', 'Gm', 'Gm', 'Asus', 'A7', 'Dm', 'Dm', 'F', 'C', 'Bb', 'Gm6', 'Asus', 'A7'];
  const ARP_PATTERN = [0, 2, 3, 2, 1, 2, 3, 2];   // eighth notes across a bar
  // Clarinet theme for bars 9–16: [midi note or null for rest, length in beats]
  const THEME = [
    [[69, 2], [74, 1], [72, 1]], [[69, 3], [null, 1]],
    [[72, 1], [69, 1], [65, 2]], [[67, 3], [null, 1]],
    [[65, 1], [67, 1], [69, 1], [70, 1]], [[74, 2], [70, 2]],
    [[69, 2], [76, 1], [74, 1]], [[73, 4]]
  ];
  function pluck(freq, t, dur, vol) {   // soft plucked double bass
    const c = actx, o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), g2 = c.createGain();
    o.type = 'triangle'; o.frequency.value = freq; o2.type = 'sine'; o2.frequency.value = freq * 2; g2.gain.value = .4;
    f.type = 'lowpass'; f.frequency.setValueAtTime(800, t); f.frequency.exponentialRampToValueAtTime(240, t + dur);
    env(g, t, vol, .015, dur);
    o.connect(f); o2.connect(g2); g2.connect(f); f.connect(g); g.connect(musicBus);
    o.start(t); o2.start(t); o.stop(t + dur + .05); o2.stop(t + dur + .05);
  }
  function piano(n, t, dur, vol) {   // felt-piano note
    const c = actx, o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), g2 = c.createGain();
    o.type = 'triangle'; o.frequency.value = mtof(n); o2.type = 'sine'; o2.frequency.value = mtof(n) * 2; g2.gain.value = .12;
    f.type = 'lowpass'; f.frequency.value = 2200;
    env(g, t, vol, .008, dur);
    o.connect(f); o2.connect(g2); g2.connect(f); f.connect(g); g.connect(musicBus);
    o.start(t); o2.start(t); o.stop(t + dur + .05); o2.stop(t + dur + .05);
  }
  function clarinet(n, t, dur, vol) {   // warm, breathy lead
    const c = actx, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), vib = c.createOscillator(), vg = c.createGain();
    o.type = 'square'; o.frequency.value = mtof(n);
    vib.frequency.value = 4.8; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(mtof(n) * .006, t + Math.min(dur, .8));
    vib.connect(vg); vg.connect(o.frequency);
    f.type = 'lowpass'; f.frequency.value = 1100; f.Q.value = .7;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .12);
    g.gain.setValueAtTime(vol, t + dur * .75); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + .3);
    o.connect(f); f.connect(g); g.connect(musicBus);
    o.start(t); vib.start(t); o.stop(t + dur + .35); vib.stop(t + dur + .35);
  }
  function strings(midiNotes, t, dur, vol, tremolo) {   // sustained string section
    midiNotes.forEach(n => [-.05, .05].forEach(det => {
      const c = actx, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
      o.type = 'sawtooth'; o.frequency.value = mtof(n) * (1 + det / 12);
      f.type = 'lowpass'; f.frequency.value = tremolo ? 700 : 900;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(1.2, dur * .35));
      g.gain.setValueAtTime(vol, t + dur * .7); g.gain.linearRampToValueAtTime(0.0001, t + dur);
      if (tremolo) { const tr = c.createOscillator(), tg = c.createGain(); tr.frequency.value = 6; tg.gain.value = vol * .4; tr.connect(tg); tg.connect(g.gain); tr.start(t); tr.stop(t + dur + .05); }
      o.connect(f); f.connect(g); g.connect(musicBus); o.start(t); o.stop(t + dur + .05);
    }));
  }
  function scheduleBeat(step, t, beat) {
    const b = step % 4, bar = Math.floor(step / 4), d = t - actx.currentTime;
    if (MUSIC.mode === 'tension') {
      // Accusation: pulsing low bass, a slow heartbeat and dark tremolo strings.
      const root = bar % 4 < 2 ? 38 : 34;
      pluck(mtof(root), t, beat * .45, .15); pluck(mtof(root), t + beat / 2, beat * .4, .11);
      if (b === 0) { tone(52, .25, 'sine', .12, d, musicBus, 40); tone(52, .22, 'sine', .08, d + .24, musicBus, 40); }
      if (b === 0 && bar % 2 === 0) strings(bar % 4 < 2 ? [50, 53, 57] : [46, 50, 53], t, beat * 8, .016, true);
      if (b === 2) piano(bar % 4 < 2 ? 74 : 70, t, beat * 1.5, .02);
      return;
    }
    const barIdx = bar % BARS.length, ch = CH[BARS[barIdx]];
    // strings: one soft chord per bar
    if (b === 0) strings(ch.pad, t, beat * 4.4, .011, false);
    // bass: root on beat 1, fifth on beat 3
    if (b === 0) pluck(mtof(ch.bass), t, beat * 1.8, .15);
    if (b === 2) pluck(mtof(ch.bass + 7), t, beat * 1.6, .1);
    // piano arpeggio: two eighth notes per beat
    [0, 1].forEach(h => piano(ch.arp[ARP_PATTERN[b * 2 + h]], t + h * beat / 2, beat * 1.1, h ? .022 : .028));
    // clarinet theme on the second half of the cycle
    if (b === 0 && barIdx >= 8) {
      let tt = t;
      THEME[barIdx - 8].forEach(([n, len]) => { if (n != null) clarinet(n, tt, len * beat * .95, .03); tt += len * beat; });
    }
  }
  function musicTick() {
    if (!actx || !MUSIC.on || actx.state !== 'running') return;
    const beat = 60 / (MUSIC.mode === 'tension' ? 84 : 70);
    if (MUSIC.nextTime < actx.currentTime) MUSIC.nextTime = actx.currentTime + .05;
    while (MUSIC.nextTime < actx.currentTime + .3) { scheduleBeat(MUSIC.step, MUSIC.nextTime, beat); MUSIC.nextTime += beat; MUSIC.step++; }
  }
  const MUSIC_LEVEL = .42;
  function startMusic() {
    if (!S.settings.music || MUSIC.on || !audio()) return;
    MUSIC.on = true; MUSIC.step = 0; MUSIC.nextTime = actx.currentTime + .15;
    const t = actx.currentTime; musicBus.gain.cancelScheduledValues(t); musicBus.gain.setValueAtTime(musicBus.gain.value, t); musicBus.gain.linearRampToValueAtTime(MUSIC_LEVEL, t + 3);
    clearInterval(MUSIC.timer); MUSIC.timer = setInterval(musicTick, 60);
  }
  function stopMusic() {
    if (!MUSIC.on) return;
    MUSIC.on = false; clearInterval(MUSIC.timer);
    if (actx) { const t = actx.currentTime; musicBus.gain.cancelScheduledValues(t); musicBus.gain.setValueAtTime(musicBus.gain.value, t); musicBus.gain.linearRampToValueAtTime(0, t + 1); }
  }
  function setMusicMode(mode) {
    if (MUSIC.mode === mode) return;
    MUSIC.mode = mode; MUSIC.step = 0;
    if (actx && MUSIC.on) MUSIC.nextTime = Math.max(MUSIC.nextTime, actx.currentTime + .2);
  }
  function setMusic(on) {
    S.settings.music = !!on; persist();
    if (on) startMusic(); else stopMusic();
    const b = $('#music-btn');
    if (b) { b.classList.toggle('on', !!on); b.setAttribute('aria-pressed', !!on); b.innerHTML = ico(on ? 'music' : 'musicOff'); }
    const cb = $('[data-act="toggle-music-pref"]'); if (cb) cb.checked = !!on;
  }
  /** Briefly lowers the music so a fanfare or sting can be heard. */
  function duckMusic(seconds) {
    if (!actx || !MUSIC.on) return;
    const t = actx.currentTime; musicBus.gain.cancelScheduledValues(t); musicBus.gain.setValueAtTime(musicBus.gain.value, t);
    musicBus.gain.linearRampToValueAtTime(.08, t + .3); musicBus.gain.linearRampToValueAtTime(MUSIC_LEVEL, t + seconds);
  }

  // Browsers only allow sound after a tap/click, and we pause everything when the tab is hidden.
  ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, () => {
    if (actx && actx.state === 'suspended' && !document.hidden) actx.resume().catch(() => { });
    if (S.settings.music && !MUSIC.on) startMusic();
  }, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!actx) return; if (document.hidden) actx.suspend().catch(() => { }); else actx.resume().catch(() => { }); });
  const vibrate = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { } };

  /* ------------------------------------------------------------- UI HELPERS */
  function toast(html, kind = '') {
    const root = $('#toast-root'); if (!root) return;
    const t = document.createElement('div');
    t.className = 'toast ' + kind; t.innerHTML = html;
    root.appendChild(t);
    setTimeout(() => t.classList.add('out'), 3400);
    setTimeout(() => t.remove(), 3900);
  }
  function modal({ title, body, actions, wide }) {
    return new Promise(resolve => {
      const root = $('#modal-root');
      const prevFocus = document.activeElement;
      root.innerHTML = `<div class="modal-backdrop"><div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h3 id="modal-title">${title}</h3><div class="modal-body">${body}</div>
        <div class="modal-actions">${actions.map((a, i) => `<button class="btn ${a.cls || ''}" data-mi="${i}">${a.label}</button>`).join('')}</div></div></div>`;
      const close = v => {
        document.removeEventListener('keydown', onKey);
        const bd = root.firstElementChild; if (bd) bd.classList.add('closing');
        setTimeout(() => { root.innerHTML = ''; if (prevFocus && prevFocus.focus) prevFocus.focus(); }, 170);
        resolve(v);
      };
      const onKey = e => { if (e.key === 'Escape') close(null); };
      document.addEventListener('keydown', onKey);
      $$('[data-mi]', root).forEach(b => b.addEventListener('click', () => close(actions[+b.dataset.mi].value)));
      $('.modal-backdrop', root).addEventListener('click', e => { if (e.target.classList.contains('modal-backdrop')) close(null); });
      const last = $('.modal-actions .btn:last-child', root); if (last) last.focus();
    });
  }
  function sparks(kind = 'gold', count = 28) {
    const root = $('#fx-root'); if (!root) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'spark ' + kind;
      s.style.left = (10 + Math.random() * 80) + 'vw';
      s.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
      s.style.setProperty('--dur', (1.4 + Math.random() * 1.4) + 's');
      s.style.animationDelay = (Math.random() * .5) + 's';
      root.appendChild(s);
      setTimeout(() => s.remove(), 3600);
    }
  }
  function flash(kind = 'red') {
    const f = $('#flash'); if (!f) return;
    f.className = 'flash ' + kind; void f.offsetWidth; f.classList.add('on');
    setTimeout(() => f.classList.remove('on'), 650);
  }

  /* ------------------------------------------------------------ CASE LOOKUPS */
  const caseIndex = id => CASES.findIndex(c => c.id === id);
  const getCase = id => CASES.find(c => c.id === id);
  const level = id => (S.levels[id] = S.levels[id] || { started: false, completed: false, stars: 0, bestTime: null, solves: 0, fails: 0, forfeit: false });
  const isCompleted = id => !!(S.levels[id] && S.levels[id].completed);
  function isUnlocked(id) {
    const i = caseIndex(id);
    return i === 0 || (i > 0 && isCompleted(CASES[i - 1].id));
  }
  const completedCount = () => CASES.filter(c => isCompleted(c.id)).length;
  function nextPlayable() {
    for (const c of CASES) if (isUnlocked(c.id) && !isCompleted(c.id)) return c;
    return null;
  }
  function caseForSession(sess) {
    const pool = sess.mode === 'daily' ? DAILY_POOL : CASES;
    return pool.find(c => c.id === sess.caseId);
  }

  /* -------------------------------------------------------------- DAILY DATE */
  function parseYMD(s) { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); }
  function todayMidnight() { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function dailyNumber(date = todayMidnight()) {
    return Math.round((date - parseYMD(CONFIG.dailyLaunchDate)) / 86400000) + 1;
  }
  function dailyCaseFor(num) {
    if (!DAILY_POOL.length || num < 1) return null;
    const n = num - 1, len = DAILY_POOL.length;
    const order = seededShuffle([...Array(len).keys()], 'daily-cycle-' + Math.floor(n / len));
    return DAILY_POOL[order[n % len]];
  }
  function msToNextMidnight() {
    const n = new Date(), t = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1);
    return t - n;
  }
  function countdownStr(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return (d ? d + 'd ' : '') + `${pad(h)}:${pad(m)}:${pad(sec)}`;
  }

  /* --------------------------------------------------------------- SESSIONS */
  function newSession(c, mode, dailyNum) {
    return {
      caseId: c.id, mode, dailyNum: dailyNum || null,
      lives: CONFIG.startingLives, revealed: [], challenges: {}, marks: {},
      draft: { culprit: null, motive: null, method: null },
      wrong: [], status: 'active', elapsed: 0, startedAt: Date.now()
    };
  }
  function startCampaign(id) {
    const c = getCase(id);
    if (!c || !isUnlocked(id)) { toast('This case file is still sealed.'); return; }
    const key = 'L' + id;
    let sess = S.sessions[key];
    if (!sess || sess.status !== 'active') { sess = S.sessions[key] = newSession(c, 'campaign'); }
    level(id).started = true;
    persist();
    go('case', { key });
  }
  function startDaily() {
    const num = dailyNumber(), c = dailyCaseFor(num);
    if (!c) return;
    const key = 'D' + num;
    if (S.daily[num]) { go('daily'); return; }
    if (!S.sessions[key]) S.sessions[key] = newSession(c, 'daily', num);
    // keep storage tidy — drop stale daily sessions
    Object.keys(S.sessions).forEach(k => { if (k[0] === 'D' && +k.slice(1) < num - 1 && S.sessions[k].status !== 'active') delete S.sessions[k]; });
    persist();
    go('case', { key });
  }

  /* ---------------------------------------------------------- ACHIEVEMENTS */
  const ACHIEVEMENTS = [
    { id: 'first_case', icon: 'magnifier', name: 'First Case Solved', desc: 'Solve your first campaign case.', test: () => completedCount() >= 1 },
    { id: 'no_lives_lost', icon: 'shield', name: 'No Lives Lost', desc: 'Solve a case without a single wrong accusation.', test: () => S.stats.perfectSolves >= 1 },
    { id: 'five_cases', icon: 'folder', name: 'Five Cases Completed', desc: 'Complete 5 campaign cases.', test: () => completedCount() >= 5 },
    { id: 'ten_cases', icon: 'cabinet', name: 'Ten Cases Completed', desc: 'Complete 10 campaign cases.', test: () => completedCount() >= 10 },
    { id: 'perfect_detective', icon: 'star', name: 'Perfect Detective', desc: 'Earn three stars on 10 different cases.', test: () => CASES.filter(c => (S.levels[c.id] || {}).stars === 3).length >= 10 },
    { id: 'sharp_mind', icon: 'brain', name: 'Sharp Mind', desc: 'Resolve every analytical challenge in a case on the first attempt.', test: () => !!S.achievements.sharp_mind },
    { id: 'last_breath', icon: 'candle', name: 'Last Breath', desc: 'Solve a case on your final life.', test: () => !!S.achievements.last_breath },
    { id: 'streak_five', icon: 'fire', name: 'Hot Trail', desc: 'Solve 5 investigations in a row without failing.', test: () => S.stats.bestStreak >= 5 },
    { id: 'spotless', icon: 'jewel', name: 'Spotless Record', desc: 'Three-star every case in a difficulty tier.', test: () => TIERS.some(t => { const cs = CASES.filter(c => tierOf(c) === t); return cs.length && cs.every(c => (S.levels[c.id] || {}).stars === 3); }) },
    { id: 'expert_reached', icon: 'fedora', name: 'Hardened Investigator', desc: 'Unlock the Expert case files.', test: () => CASES.some(c => tierOf(c).name === 'Expert' && isUnlocked(c.id)) },
    { id: 'daily_first', icon: 'calendar', name: 'Morning Edition', desc: 'Solve a Daily Mystery.', test: () => S.stats.dailySolved >= 1 },
    { id: 'daily_streak3', icon: 'newspaper', name: 'Regular Reader', desc: 'Solve the Daily Mystery 3 days in a row.', test: () => S.stats.dailyBest >= 3 },
    { id: 'master_investigator', icon: 'crown', name: 'Master Investigator', desc: 'Complete every case in the campaign.', test: () => CASES.length > 0 && completedCount() === CASES.length }
  ];
  function checkAchievements() {
    const fresh = [];
    ACHIEVEMENTS.forEach(a => {
      if (!S.achievements[a.id] && a.test()) { S.achievements[a.id] = Date.now(); fresh.push(a); }
    });
    return fresh;
  }
  function grant(id) { if (!S.achievements[id]) S.achievements[id] = Date.now(); }

  /* ----------------------------------------------------------------- ROUTER */
  const app = $('#app');
  let current = { view: 'landing', params: {} };
  let viewTimers = [];
  let justUnlocked = null;
  const VIEWS = {};

  function clearViewTimers() { viewTimers.forEach(t => clearInterval(t)); viewTimers = []; }
  function go(view, params = {}, opts = {}) {
    if (!VIEWS[view]) view = 'landing';
    leaveCase();
    clearViewTimers();
    current = { view, params };
    try {
      if (opts.replace) history.replaceState({ view, params }, '', '#' + view);
      else if (!opts.noHistory) history.pushState({ view, params }, '', '#' + view);
    } catch (e) { }
    const render = () => {
      app.classList.remove('leaving');
      app.innerHTML = '';
      VIEWS[view](params);
      window.scrollTo(0, 0);
      updateNav();
      try { app.focus({ preventScroll: true }); } catch (e) { }
    };
    if (opts.instant) render(); else { app.classList.add('leaving'); setTimeout(render, 150); }
  }
  function updateNav() {
    $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.nav === current.view || (current.view === 'case' && b.dataset.nav === 'levels' && !(current.params.key || '').startsWith('D')) || (current.view === 'case' && b.dataset.nav === 'daily' && (current.params.key || '').startsWith('D'))));
    document.body.dataset.view = current.view;
  }
  window.addEventListener('popstate', e => {
    const st = e.state;
    if (st && VIEWS[st.view]) go(st.view, st.params || {}, { noHistory: true });
    else go('landing', {}, { noHistory: true });
  });

  /* ================================================================ LANDING */
  VIEWS.landing = function () {
    const next = nextPlayable(), done = completedCount(), dn = dailyNumber();
    const dRec = S.daily[dn];
    const started = Object.values(S.levels).some(l => l.started);
    app.innerHTML = `
    <section class="view landing">
      <div class="hero">
        <div class="hero-lamp" aria-hidden="true"></div>
        <p class="eyebrow">Case Files · Volume I</p>
        <h1 class="title-xl">The <span>Unsolved</span></h1>
        <p class="tagline">Fifty cases. Three lives. One truth hidden in every file.</p>
        <div class="hero-actions">
          ${next ? `<button class="btn primary big" data-act="play" data-id="${next.id}">${started ? `Continue · Case ${pad(next.id)}` : 'Begin Your First Case'}</button>`
        : `<button class="btn primary big" data-act="open-finale">All Cases Closed · Your Certificate</button>`}
          <button class="btn gold big" data-nav="daily">Daily Mystery ${dn >= 1 ? '#' + dn : ''}${dRec ? (dRec.status === 'solved' ? ' · Solved' : ' · Closed') : ''}</button>
          <button class="btn ghost" data-act="howto">How to Investigate</button>
        </div>
        <div class="hero-stats">
          <div><b>${done}</b><span>of ${CASES.length} solved</span></div>
          <div><b>${avgStars().toFixed(1)}</b><span>avg stars</span></div>
          <div><b>${S.stats.streak}</b><span>win streak</span></div>
        </div>
      </div>
      <div class="pillars">
        <div class="pillar">${ico('eye', 'pillar-ico')}<h3>Observe</h3><p>Every suspect has a story. Every story has a seam. Examine sealed evidence and read between the lines.</p></div>
        <div class="pillar">${ico('puzzle', 'pillar-ico')}<h3>Deduce</h3><p>Rebuild timelines, verify alibis, match evidence and expose statements that are true but built to mislead.</p></div>
        <div class="pillar">${ico('scale', 'pillar-ico')}<h3>Accuse</h3><p>Name the culprit, the motive and the method. A wrong accusation costs a life. Lose three and the case goes cold.</p></div>
      </div>
    </section>`;
  };

  /* ================================================================= LEVELS */
  VIEWS.levels = function () {
    const done = completedCount(), pct = CASES.length ? Math.round(done / CASES.length * 100) : 0;
    let html = `<section class="view levels-view">
      <div class="page-head"><p class="eyebrow">Case Archive</p><h2>Case Files</h2>
        <p class="muted">Solve a case to unseal the next. Solved files can be reopened at any time.</p>
        <div class="progress-wide"><div class="bar"><span style="width:${pct}%"></span></div><span>${done}/${CASES.length} solved · ${pct}%</span></div>
      </div>`;
    TIERS.forEach(t => {
      const cs = CASES.filter(c => tierOf(c) === t);
      if (!cs.length) return;
      const tDone = cs.filter(c => isCompleted(c.id)).length;
      html += `<div class="tier-block">
        <div class="tier-head"><h3>${t.name}</h3>${ratingDots(t.rating)}<span class="tier-count">${tDone}/${cs.length}</span></div>
        <p class="tier-blurb">${t.blurb}</p><div class="level-grid">`;
      cs.forEach(c => {
        const L = S.levels[c.id] || {}, unlocked = isUnlocked(c.id), done = isCompleted(c.id);
        const sess = S.sessions['L' + c.id];
        const active = sess && sess.status === 'active';
        const failed = !done && sess && sess.status === 'failed';
        const state = done ? 'completed' : !unlocked ? 'locked' : failed ? 'failed' : 'unlocked';
        const foot = done ? `<span class="lc-stars">${starStr(L.stars)}</span>`
          : !unlocked ? '<span class="lc-status">Sealed</span>'
            : failed ? '<span class="lc-status bad">Case went cold · Retry</span>'
              : active ? `<span class="lc-status live">In progress · ${'♥'.repeat(sess.lives)}</span>` : '<span class="lc-status live">Open file</span>';
        html += `<button class="level-card ${state} ${justUnlocked === c.id ? 'unlock-anim' : ''}" data-act="open-level" data-id="${c.id}" ${!unlocked ? 'aria-disabled="true"' : ''} aria-label="Case ${c.id}${unlocked ? ': ' + esc(c.title) : ' (locked)'}">
          <span class="lc-num">${pad(c.id)}</span>
          <span class="lc-icon">${ico(unlocked ? c.scene : 'lock')}</span>
          <span class="lc-title">${unlocked ? esc(c.title) : 'Sealed File'}</span>
          <span class="lc-cat">${unlocked ? esc(c.category) : '&nbsp;'}</span>
          ${foot}
        </button>`;
      });
      html += `</div></div>`;
    });
    html += `</section>`;
    app.innerHTML = html;
    if (justUnlocked) {
      const el = $(`.level-card[data-id="${justUnlocked}"]`);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
      justUnlocked = null;
    }
  };

  /* ================================================================ PROFILE */
  function avgStars() {
    const done = CASES.filter(c => isCompleted(c.id));
    return done.length ? done.reduce((a, c) => a + (S.levels[c.id].stars || 0), 0) / done.length : 0;
  }
  function rankFor(n) { let r = RANKS[0]; RANKS.forEach(x => { if (n >= x.min) r = x; }); return r; }

  VIEWS.profile = function () {
    const done = completedCount(), attempted = CASES.filter(c => (S.levels[c.id] || {}).started).length;
    const pct = CASES.length ? Math.round(done / CASES.length * 100) : 0;
    const rank = rankFor(done), nextRank = RANKS.find(r => r.min > done);
    const st = S.stats;
    const stat = (v, l, icon) => `<div class="stat"><span class="stat-ico">${ico(icon)}</span><b>${v}</b><span>${l}</span></div>`;
    const tierRows = TIERS.map(t => {
      const cs = CASES.filter(c => tierOf(c) === t); if (!cs.length) return '';
      const d = cs.filter(c => isCompleted(c.id)).length;
      const stars = cs.reduce((a, c) => a + ((S.levels[c.id] || {}).stars || 0), 0);
      return `<div class="tier-row"><span class="tr-name">${t.name}</span><div class="bar"><span style="width:${d / cs.length * 100}%"></span></div><span class="tr-val">${d}/${cs.length} · ${stars}★</span></div>`;
    }).join('');
    const ach = ACHIEVEMENTS.map(a => {
      const got = S.achievements[a.id];
      return `<div class="ach ${got ? 'got' : ''}"><span class="ach-ico">${ico(got ? a.icon : 'lock')}</span><div><b>${a.name}</b><p>${a.desc}</p>${got ? `<small>Earned ${new Date(got).toLocaleDateString()}</small>` : ''}</div></div>`;
    }).join('');
    const earned = ACHIEVEMENTS.filter(a => S.achievements[a.id]).length;
    app.innerHTML = `
    <section class="view profile-view">
      <div class="badge-card">
        <div class="badge-emblem">${ico('shield')}</div>
        <div class="badge-info"><p class="eyebrow">Detective Record</p><h2>${rank.title}</h2>
          <p class="muted">${nextRank ? `${nextRank.min - done} more case${nextRank.min - done === 1 ? '' : 's'} to ${nextRank.title}` : 'The highest rank in the bureau.'}</p>
          <div class="progress-wide"><div class="bar"><span style="width:${pct}%"></span></div><span>${pct}% complete</span></div>
        </div>
      </div>
      <h3 class="section-title">Investigation Statistics</h3>
      <div class="stat-grid">
        ${stat(attempted, 'Levels attempted', 'folder')}
        ${stat(done, 'Levels completed', 'check')}
        ${stat(st.solved, 'Mysteries solved', 'magnifier')}
        ${stat(st.failed, 'Failed investigations', 'snow')}
        ${stat(st.streak, 'Current streak', 'fire')}
        ${stat(st.bestStreak, 'Best streak', 'trophy')}
        ${stat(st.livesLost, 'Lives lost', 'brokenheart')}
        ${stat(avgStars().toFixed(2), 'Average stars', 'star')}
        ${stat(pct + '%', 'Completion', 'chart')}
        ${stat(st.dailySolved, 'Dailies solved', 'calendar')}
        ${stat(st.dailyStreak, 'Daily streak', 'newspaper')}
        ${stat(st.perfectSolves, 'Flawless solves', 'shield')}
      </div>
      <h3 class="section-title">Progress by Difficulty</h3>
      <div class="tier-rows">${tierRows}</div>
      <h3 class="section-title">Achievements <small>${earned}/${ACHIEVEMENTS.length}</small></h3>
      <div class="ach-grid">${ach}</div>
      ${done === CASES.length ? `<div class="finale-call"><p class="eyebrow">Master Detective</p><h3>Every case is closed.</h3><button class="btn gold" data-act="open-finale">${ico('trophy')} Your final file &amp; certificate</button></div>` : ''}
      <h3 class="section-title">Settings</h3>
      <div class="settings">
        <label class="switch"><input type="checkbox" data-act="toggle-sound" ${S.settings.sound ? 'checked' : ''}><span class="slider"></span> Sound effects</label>
        <label class="switch"><input type="checkbox" data-act="toggle-hints" ${S.settings.hints !== false ? 'checked' : ''}><span class="slider"></span> Detective's nudges</label>
        ${'vibrate' in navigator ? `<label class="switch"><input type="checkbox" data-act="toggle-haptics" ${S.settings.haptics !== false ? 'checked' : ''}><span class="slider"></span> Vibration</label>` : ''}
        <label class="switch"><input type="checkbox" data-act="toggle-music-pref" ${S.settings.music ? 'checked' : ''}><span class="slider"></span> Background music</label>        <label class="vol">${ico('speaker')}<input type="range" min="0" max="100" step="5" value="${Math.round(S.settings.volume * 100)}" data-act="volume" aria-label="Volume"><span id="vol-val">${Math.round(S.settings.volume * 100)}%</span></label>
        <button class="btn ghost" data-act="howto">How to Investigate</button>
        <button class="btn danger-ghost" data-act="reset">Reset all progress</button>
      </div>
      <p class="fine">Progress is stored in this browser only (localStorage). Clearing site data will erase it.</p>
    </section>`;
  };

  /* ================================================================== DAILY */
  VIEWS.daily = function () {
    const num = dailyNumber();
    if (num < 1) {
      const launch = parseYMD(CONFIG.dailyLaunchDate);
      app.innerHTML = `<section class="view daily-view"><div class="daily-card">
        <p class="eyebrow">Daily Mystery</p><h2>Opening Soon</h2>
        <p class="muted">The first Daily Mystery opens on ${launch.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.</p>
        <div class="countdown"><span>Opens in</span><b id="cd">${countdownStr(launch - new Date())}</b></div>
      </div></section>`;
      viewTimers.push(setInterval(() => { const el = $('#cd'); if (el) el.textContent = countdownStr(launch - new Date()); if (launch - new Date() <= 0) go('daily', {}, { replace: true, instant: true }); }, 1000));
      return;
    }
    const c = dailyCaseFor(num), rec = S.daily[num], sess = S.sessions['D' + num];
    const t = tierOf(c);
    const dateStr = todayMidnight().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    let action;
    if (rec) {
      action = `<div class="daily-result ${rec.status}">
          <div class="dr-stamp">${rec.status === 'solved' ? 'SOLVED' : 'CASE COLD'}</div>
          <div class="dr-stars">${rec.status === 'solved' ? starStr(rec.stars) : '—'}</div>
          <div class="dr-meta">${fmtTime(rec.time)} · ${'♥'.repeat(rec.lives)}${'♡'.repeat(CONFIG.startingLives - rec.lives)}</div>
        </div>
        <div class="row-actions"><button class="btn gold" data-act="share-daily">Share result</button><button class="btn ghost" data-act="daily-review">Review the case</button></div>
        <p class="fine">One attempt per day. Come back tomorrow for a new mystery.</p>`;
    } else if (sess && sess.status === 'active') {
      action = `<button class="btn primary big" data-act="daily-start">Resume Investigation · ${'♥'.repeat(sess.lives)} · ${fmtTime(sess.elapsed)}</button>`;
    } else {
      action = `<button class="btn primary big" data-act="daily-start">Open Today's Case</button><p class="fine">You get one investigation per day — the timer starts when you open the case.</p>`;
    }
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const n = num - i; if (n < 1) continue;
      const r = S.daily[n];
      days.push(`<div class="dh-day ${r ? r.status : (n === num ? 'today' : 'missed')}"><span>#${n}</span><b>${r ? (r.status === 'solved' ? '★' + r.stars : '✕') : (n === num ? '•' : '–')}</b></div>`);
    }
    app.innerHTML = `<section class="view daily-view">
      <div class="daily-card">
        <p class="eyebrow">Daily Mystery · ${esc(dateStr)}</p>
        <h2>Mystery #${num}</h2>
        <div class="daily-preview">
          <div class="dp-scene">${ico(c.scene)}${sceneImg(c)}</div>
          <div><h3>${esc(c.title)}</h3><p class="muted">${esc(c.category)} · ${esc(c.location)}</p>${ratingDots(t.rating)} <span class="tier-chip">${t.name}</span></div>
        </div>
        ${action}
        <div class="countdown"><span>Next mystery in</span><b id="cd">${countdownStr(msToNextMidnight())}</b></div>
      </div>
      <div class="daily-side">
        <h3 class="section-title">This Week</h3><div class="daily-history">${days.join('')}</div>
        <div class="stat-grid small">
          <div class="stat"><b>${S.stats.dailySolved}</b><span>Solved</span></div>
          <div class="stat"><b>${S.stats.dailyStreak}</b><span>Streak</span></div>
          <div class="stat"><b>${S.stats.dailyBest}</b><span>Best streak</span></div>
        </div>
        <p class="fine">Everyone receives the same mystery on the same date. Daily cases don't affect your campaign progress.</p>
      </div>
    </section>`;
    viewTimers.push(setInterval(() => {
      const el = $('#cd'); if (el) el.textContent = countdownStr(msToNextMidnight());
      if (dailyNumber() !== num) go('daily', {}, { replace: true, instant: true });
    }, 1000));
  };

  function shareDaily(num) {
    const rec = S.daily[num]; if (!rec) return;
    const hearts = '❤️'.repeat(rec.lives) + '🖤'.repeat(CONFIG.startingLives - rec.lives);
    const url = location.origin && location.origin !== 'null' ? location.origin + location.pathname : '';
    const text = rec.status === 'solved'
      ? `The Unsolved — Daily Mystery #${num} 🕵️ Solved!\n${'⭐'.repeat(rec.stars)}\n⏱️ ${fmtTime(rec.time)}\n${hearts}\nCan you solve today's mystery?`
      : `The Unsolved — Daily Mystery #${num} 🕵️ The case went cold…\n❌\n⏱️ ${fmtTime(rec.time)}\n${hearts}\nCan you crack today's mystery?`;
    const full = url ? text + '\n' + url : text;
    if (navigator.share) {
      navigator.share({ text: full }).catch(() => { });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full).then(() => toast('Result copied — paste it anywhere.'), () => fallbackCopy(full));
    } else fallbackCopy(full);
  }
  function fallbackCopy(text) {
    modal({ title: 'Share your result', body: `<textarea class="share-box" readonly rows="7">${esc(text)}</textarea>`, actions: [{ label: 'Done', value: true, cls: 'primary' }] });
    setTimeout(() => { const t = $('.share-box'); if (t) { t.focus(); t.select(); } }, 60);
  }

  /* ============================================================ CASE VIEW */
  let caseUI = null;   // { key, tab, tickTimer, lastTick, order:{}, match:{} }

  function leaveCase() {
    if (caseUI) {
      clearInterval(caseUI.tickTimer);
      const sess = S.sessions[caseUI.key];
      if (sess && sess.status === 'active') tickTime(sess);
      persist();
      caseUI = null;
    }
    clearTimeout(nudgeTimer); clearNudge();
    setMusicMode('calm');
  }
  function tickTime(sess) {
    const now = Date.now();
    if (caseUI && caseUI.lastTick && !document.hidden) sess.elapsed += Math.min(5, (now - caseUI.lastTick) / 1000);
    if (caseUI) caseUI.lastTick = now;
  }
  document.addEventListener('visibilitychange', () => {
    if (!caseUI) return;
    const sess = S.sessions[caseUI.key];
    if (document.hidden) { if (sess) tickTime(sess); persist(); }
    else caseUI.lastTick = Date.now();
  });
  window.addEventListener('pagehide', () => { if (caseUI) { const s = S.sessions[caseUI.key]; if (s && s.status === 'active') tickTime(s); } persist(); });

  VIEWS.case = function (params) {
    const sess = S.sessions[params.key];
    if (!sess) { go('levels', {}, { replace: true, instant: true }); return; }
    if (sess.status !== 'active') {
      if (S.lastResult && S.lastResult.key === params.key) go('results', {}, { replace: true, instant: true });
      else go(sess.mode === 'daily' ? 'daily' : 'levels', {}, { replace: true, instant: true });
      return;
    }
    const c = caseForSession(sess);
    if (!c) { go('levels', {}, { replace: true, instant: true }); return; }
    const t = tierOf(c);
    caseUI = { key: params.key, tab: params.tab || (sess.revealed.length ? 'evidence' : 'brief'), lastTick: Date.now(), order: {}, match: {} };
    const label = sess.mode === 'daily' ? `Daily Mystery #${sess.dailyNum}` : `Case #${pad(c.id, 3)}`;
    app.innerHTML = `
    <section class="view case-view">
      <div class="case-head">
        <div class="ch-top">
          <button class="btn back" data-act="leave-case">← ${sess.mode === 'daily' ? 'Daily' : 'Case Files'}</button>
          <div class="case-hud">
            <div class="lives" id="lives" aria-label="Lives remaining">${livesHtml(sess.lives)}</div>
            <div class="timer" id="timer" aria-label="Time elapsed">${ico('stopwatch')}<span>${fmtTime(sess.elapsed)}</span></div>          </div>
        </div>
        <div class="case-meta"><span class="case-no">${label}</span><span class="tier-chip">${t.name}</span>${ratingDots(t.rating)}<span class="cat-chip">${esc(c.category)}</span></div>
        <h2 class="case-title">${esc(c.title)}</h2>
      </div>
      <nav class="case-tabs" role="tablist" id="case-tabs"></nav>
      <div class="case-panel" id="panel" role="tabpanel"></div>
    </section>`;
    renderTabs(); renderPanel();
    setMusicMode(caseUI.tab === 'accuse' ? 'tension' : 'calm');
    maybeIntroduceInterviews(c);
    caseUI.visited = new Set([caseUI.tab]); resetNudge();
    caseUI.tickTimer = setInterval(() => {
      const s = S.sessions[caseUI && caseUI.key]; if (!s || s.status !== 'active') return;
      tickTime(s);
      const el = $('#timer span'); if (el) el.textContent = fmtTime(s.elapsed);
      if (Math.floor(s.elapsed) % 10 === 0) persist();
    }, 1000);
  };

  function livesHtml(n) {
    let h = '';
    for (let i = 0; i < CONFIG.startingLives; i++) h += `<span class="life ${i < n ? 'full' : 'empty'}" data-life="${i}">♥</span>`;
    return h;
  }
  function curSession() { return caseUI && S.sessions[caseUI.key]; }

  function renderTabs() {
    const sess = curSession(), c = caseForSession(sess);
    const chDone = (c.challenges || []).filter((ch, i) => { const st = sess.challenges[i]; return st && (st.solved || st.failed); }).length;
    const tabs = [
      ['brief', '📜', 'Briefing', ''],
      ['suspects', '👥', 'Suspects', c.suspects.length],
      ['evidence', '🔎', 'Evidence', `${sess.revealed.length}/${c.clues.length}`],
      ['analysis', '🧠', 'Analysis', `${chDone}/${(c.challenges || []).length}`],
      ['accuse', '⚖️', 'Accuse', '']
    ];
    $('#case-tabs').innerHTML = tabs.map(([id, ico, name, badge]) =>
      `<button role="tab" class="ctab ${caseUI.tab === id ? 'active' : ''} ${id === 'accuse' ? 'accuse-tab' : ''}" data-act="tab" data-tab="${id}" aria-selected="${caseUI.tab === id}">
        <span class="ctab-name">${name}</span>${badge !== '' ? `<span class="ctab-badge">${badge}</span>` : ''}</button>`).join('');
  }
  function setTab(tab, viaNextButton) {
    if (!caseUI) return;
    if (caseUI.tab !== tab) { if (viaNextButton) SFX.next(); else SFX.tab(); }
    caseUI.tab = tab;
    if (caseUI.visited) caseUI.visited.add(tab);
    setMusicMode(tab === 'accuse' ? 'tension' : 'calm');
    try { history.replaceState({ view: 'case', params: { key: caseUI.key, tab } }, '', '#case'); } catch (e) { }
    renderTabs(); renderPanel();
    const p = $('#case-tabs'); if (p) { const top = p.getBoundingClientRect().top + window.scrollY - 70; if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' }); }
  }
  function renderPanel() {
    const sess = curSession(), c = caseForSession(sess), panel = $('#panel');
    const fn = { brief: panelBrief, suspects: panelSuspects, evidence: panelEvidence, analysis: panelAnalysis, accuse: panelAccuse }[caseUI.tab] || panelBrief;
    panel.innerHTML = `<div class="panel-inner tab-${caseUI.tab}">${fn(c, sess)}</div>`;
    if (caseUI.tab === 'analysis') requestAnimationFrame(drawAllMatchLines);
  }

  /* ---- Briefing */
  function panelBrief(c) {
    const t = tierOf(c);
    return `<div class="brief">
      <div class="brief-visual">
        <div class="scene-photo"><span class="tape t1"></span><span class="tape t2"></span>
          <div class="scene-emoji">${ico(c.scene, 'scene-ico')}${sceneImg(c)}<span class="scene-tag">EXHIBIT · ${pad(c.id, 3)}</span></div><div class="scene-caption">${esc(c.location)}</div></div>
        <dl class="incident">
          <div><dt>Location</dt><dd>${esc(c.location)}</dd></div>
          <div><dt>Time</dt><dd>${esc(c.time)}</dd></div>
          <div><dt>Incident</dt><dd>${esc(c.incident)}</dd></div>
          <div><dt>Difficulty</dt><dd>${t.name} ${ratingDots(t.rating)}</dd></div>
        </dl>
      </div>
      <div class="story">${paragraphs(c.story)}</div>
      <div class="procedure">
        <h4>Investigation procedure</h4>
        <ol><li><b>Suspects</b> — read every motive and alibi.</li><li><b>Evidence</b> — examine every sealed clue. It's free.</li>
        <li><b>Analysis</b> — work the deduction challenges (${CONFIG.challengeAttempts} attempts each, no life cost).</li>
        <li><b>Accuse</b> — culprit, motive and method. A wrong accusation costs a life.</li></ol>
      </div>
      <button class="btn primary" data-act="tab" data-tab="suspects">Interview the suspects →</button>
    </div>`;
  }

  /* ---- Suspects */
  /* ---- Interrogation: unlimited questions per suspect (optional `questions: [[q, a], ...]`) */
  const hasInterviews = c => c.suspects.some(s => Array.isArray(s.questions) && s.questions.length);
  function interviewHtml(s, sess) {
    if (!Array.isArray(s.questions) || !s.questions.length) return '';
    const asked = (sess.asked && sess.asked[s.id]) || [];
    const last = sess.lastAnswer && sess.lastAnswer.sid === s.id ? sess.lastAnswer.qi : null;
    return `<div class="interview">
      <div class="iv-head">${ico('speech')} Interrogate</div>
      <div class="iv-questions">${s.questions.map(([q], qi) => `<button class="iv-q ${asked.includes(qi) ? 'asked' : ''} ${last === qi ? 'current' : ''}" data-act="ask" data-sid="${s.id}" data-qi="${qi}">${esc(q)}</button>`).join('')}</div>
      <div class="iv-answer" id="iv-${s.id}">${last != null ? `<span class="iv-who">${esc(s.name.split(' ').slice(-1)[0])}:</span> “${esc(s.questions[last][1])}”` : ''}</div>
    </div>`;
  }
  let typeTimer = null;
  function askQuestion(sid, qi) {
    const sess = curSession(); if (!sess) return;
    const c = caseForSession(sess), s = c.suspects.find(x => x.id === sid); if (!s || !s.questions || !s.questions[qi]) return;
    sess.asked = sess.asked || {}; const a = sess.asked[sid] = sess.asked[sid] || [];
    if (!a.includes(qi)) a.push(qi);
    sess.lastAnswer = { sid, qi }; persist(); SFX.select();
    const card = $(`.dossier[data-sid="${sid}"] .interview`);
    if (card) $$('.iv-q', card).forEach(b => { const n = +b.dataset.qi; b.classList.toggle('current', n === qi); if (a.includes(n)) b.classList.add('asked'); });
    // only one answer bubble shows at a time
    $$('.iv-answer').forEach(el => { if (el.id !== 'iv-' + sid) el.innerHTML = ''; });
    $$('.dossier .iv-q.current').forEach(b => { if (b.dataset.sid !== sid) b.classList.remove('current'); });
    const box = $('#iv-' + sid); if (!box) return;
    const full = s.questions[qi][1], who = `<span class="iv-who">${esc(s.name.split(' ').slice(-1)[0])}:</span> `;
    clearInterval(typeTimer); let n = 0;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { box.innerHTML = who + '“' + esc(full) + '”'; return; }
    box.innerHTML = who + '“<span class="iv-typed"></span>”';
    const span = $('.iv-typed', box);
    typeTimer = setInterval(() => { n += 2; span.textContent = full.slice(0, n); if (n >= full.length) clearInterval(typeTimer); }, 18);
  }
  /* ---- Detective's nudge: after a quiet spell, point at the next useful step.
     It only ever suggests WHAT TO DO next (open evidence, question someone,
     try the analysis, accuse) — never who did it. Switchable in Profile. */
  const NUDGE_FIRST = 40000, NUDGE_REPEAT = 60000;
  let nudgeTimer = null;
  function clearNudge() {
    $$('.nudge-glow').forEach(e => e.classList.remove('nudge-glow'));
    const b = $('#nudge-bubble'); if (b) b.remove();
  }
  function resetNudge() {
    clearNudge(); clearTimeout(nudgeTimer);
    if (caseUI && S.settings.hints !== false) nudgeTimer = setTimeout(showNudge, caseUI.nudged ? NUDGE_REPEAT : NUDGE_FIRST);
  }
  function nextStep(c, sess) {
    const unrevealed = c.clues.filter(cl => !sess.revealed.includes(cl.id));
    const chs = c.challenges || [];
    const openCh = chs.findIndex((_, i) => { const s = sess.challenges[i]; return !(s && (s.solved || s.failed)); });
    const unasked = hasInterviews(c) ? suspectOrder(c).find(s => s.questions && !((sess.asked || {})[s.id] || []).length) : null;
    if (caseUI.tab === 'brief' && !caseUI.visited.has('suspects'))
      return { tab: 'suspects', text: 'Start with the suspects: read each motive and alibi before you look at the evidence.' };
    if (unrevealed.length)
      return { tab: 'evidence', sel: `.clue[data-cid="${unrevealed[0].id}"] .clue-front`, text: `${unrevealed.length} sealed exhibit${unrevealed.length > 1 ? 's are' : ' is'} still waiting.` };
    if (unasked)
      return { tab: 'suspects', sel: `.dossier[data-sid="${unasked.id}"] .iv-q`, text: `You haven't questioned ${unasked.name} yet. Ask as often as you like.` };
    if (openCh >= 0)
      return { tab: 'analysis', sel: `.challenge[data-ch="${openCh}"]`, text: 'A deduction is waiting on the analysis desk. Working it through often exposes the key contradiction.' };
    return { tab: 'accuse', text: 'You have everything you need. Re-read any exhibit that clashes with an alibi, then make your accusation when you are sure.' };
  }
  function showNudge() {
    if (!caseUI || S.settings.hints === false) return;
    if ($('#modal-root').children.length || document.hidden) { resetNudge(); return; }
    const sess = curSession(); if (!sess || sess.status !== 'active') return;
    const step = nextStep(caseForSession(sess), sess);
    clearNudge();
    if (caseUI.tab !== step.tab) { const t = $(`.ctab[data-tab="${step.tab}"]`); if (t) t.classList.add('nudge-glow'); }
    else if (step.sel) { const el = $(step.sel); if (el) el.classList.add('nudge-glow'); }
    const b = document.createElement('div');
    b.id = 'nudge-bubble'; b.className = 'nudge-bubble'; b.setAttribute('role', 'status');
    b.innerHTML = `${ico('magnifier')}<div><small>Detective's nudge</small><p>${esc(step.text)}</p></div>`;
    document.body.appendChild(b);
    SFX.tick(); caseUI.nudged = true;
    clearTimeout(nudgeTimer); nudgeTimer = setTimeout(showNudge, NUDGE_REPEAT + 15000);
  }
  ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(ev => document.addEventListener(ev, () => { if (caseUI) resetNudge(); }, { passive: true }));

  function maybeIntroduceInterviews(c) {
    S.settings.toolsSeen = S.settings.toolsSeen || {};
    if (!hasInterviews(c) || S.settings.toolsSeen.interview) return;
    S.settings.toolsSeen.interview = Date.now(); persist();
    setTimeout(() => modal({
      title: 'New tool unlocked: Interrogation',
      body: `<p>From this case on, you can question every suspect. Open the <b>Suspects</b> tab and tap a question under any suspect.</p>
        <p>Ask as many questions as you like, as often as you like — it never costs a life. Listen carefully: some answers fit the evidence, and some don't.</p>`,
      actions: [{ label: 'Start questioning', value: true, cls: 'primary' }]
    }), 600);
  }

  function panelSuspects(c, sess) {
    return `<p class="panel-lead">${hasInterviews(c) ? 'Question suspects as often as you like, and mark them as you reason.' : 'Mark suspects as you reason. Your notes are only for you.'}</p>
    <div class="suspect-grid">${suspectOrder(c).map(s => {
      const m = sess.marks[s.id] || '';
      return `<article class="dossier ${m}" data-sid="${s.id}">
        <header>${portrait(s)}<div><h4>${esc(s.name)}</h4><p class="role">${esc(s.background)}</p></div>
        ${m ? `<span class="dossier-stamp">${m === 'cleared' ? 'CLEARED' : 'SUSPECT'}</span>` : ''}</header>
        <dl>
          <dt>Possible motive</dt><dd>${esc(s.motive)}</dd>
          <dt>Alibi / statement</dt><dd class="quote">“${esc(s.alibi)}”</dd>
          <dt>Personality</dt><dd>${esc(s.personality)}</dd>
        </dl>
        ${interviewHtml(s, sess)}
        <div class="mark-row">
          <button class="chip ${m === 'suspect' ? 'on bad' : ''}" data-act="mark" data-sid="${s.id}" data-mark="suspect">Suspicious</button>
          <button class="chip ${m === 'cleared' ? 'on good' : ''}" data-act="mark" data-sid="${s.id}" data-mark="cleared">Cleared</button>
        </div>
      </article>`;
    }).join('')}</div>
    <div class="panel-next"><button class="btn primary" data-act="tab" data-tab="evidence">Examine the evidence →</button></div>`;
  }

  /* ---- Evidence */
  function discoveredLinks(c, sess) {
    const out = [], seen = new Set();
    c.clues.forEach(cl => (cl.links || []).forEach(to => {
      const k = [cl.id, to].sort().join('|');
      if (seen.has(k)) return; seen.add(k);
      if (sess.revealed.includes(cl.id) && sess.revealed.includes(to)) out.push([cl.id, to]);
    }));
    return out;
  }
  /* Evidence is drawn as the kind of document it is. A clue may set `doc`
     (receipt | log | report | statement | letter | news | object) — otherwise it is
     inferred from its icon. An optional `photo` shows an evidence photograph. */
  const DOC_BY_ICON = {
    receipt: 'receipt', card: 'report',
    letter: 'letter', nib: 'letter', pen: 'letter',
    list: 'log', book: 'log', calendar: 'log', chart: 'log', door: 'log', light: 'log',
    stopwatch: 'log', signal: 'log', scale: 'log', thermometer: 'log', lock: 'log', video: 'log', computer: 'log',
    doc: 'report', scroll: 'report', medical: 'report', flask: 'report', magnifier: 'report', passport: 'report', bank: 'report', money: 'report',
    speech: 'statement', people: 'statement', person: 'statement', bed: 'statement', check: 'statement', info: 'statement', mic: 'statement',
    newspaper: 'news'
  };
  const DOC_LABEL = { receipt: 'Receipt', log: 'Log entry', report: 'Report', statement: 'Witness statement', letter: 'Correspondence', news: 'Press cutting', object: 'Physical evidence' };
  const DOC_BY_TITLE = [
    ['report', /bank statement|statement of account/i],
    ['statement', /statement|account|remark|remembers|memory|observation|complaint|accusation|outburst|says|words at|recording|detail\b|waiter|attendant|footman|bartender|bell-ringer|neighbour|quarrel|secretary|the others|elsewhere|everyone else|other alibis/i],
    ['receipt', /receipt|ticket|bar tab|\btill\b|stub|call slip|prepaid/i],
    ['news', /advert|conviction|scandal|cutting|newspaper|gazette/i],
    ['letter', /letter|e-?mail|note\b|note in|message|postmark|private note|invitation/i],
    ['log', /log\b|logs\b|register|records?\b|rota|sheet|book\b|ledger|minutes|diary|manifest|sign-?(out|in)|timetable|schedule|list|inventory|stamps|order book|head-count|directory|attendance/i],
    ['report', /report|analysis|notice|file\b|papers|paperwork|certificate|lab\b|x-ray|toxicology|records|rules|threshold|statement of|brief|proof|watermark|surgeon|policy|seating plan|contract|lease|copies|passport|holiday|account\b|bank/i]
  ];
  function docType(cl) {
    if (cl.doc && DOC_LABEL[cl.doc]) return cl.doc;
    for (const [t, re] of DOC_BY_TITLE) if (re.test(cl.title)) return t;
    return DOC_BY_ICON[iconKey(cl.icon)] || 'object';
  }
  function clueBack(cl, i) {
    const t = docType(cl);
    return `<span class="pin"></span><div class="clue-tag">Exhibit ${String.fromCharCode(65 + i)} · ${DOC_LABEL[t]}</div>
      ${cl.photo ? `<div class="clue-photo"><img src="${esc(cl.photo)}" alt="" loading="lazy" decoding="async" onerror="this.parentNode.remove()"></div>` : `<div class="clue-icon">${ico(cl.icon)}</div>`}
      <h4>${esc(cl.title)}</h4><p>${esc(cl.text)}</p>`;
  }
  const clueCard = (cl, i) => `<div class="clue-card doc-${docType(cl)}">${clueBack(cl, i)}</div>`;
  function panelEvidence(c, sess) {
    const n = sess.revealed.length, total = c.clues.length;
    const links = discoveredLinks(c, sess);
    const title = id => esc((c.clues.find(x => x.id === id) || {}).title || id);
    return `<div class="evidence-head">
        <p class="panel-lead">Look for clues that contradict a statement, fix a time, or connect to each other.</p>
        <div class="progress-wide"><div class="bar"><span style="width:${n / total * 100}%"></span></div><span>${n}/${total} examined</span></div>
      </div>
      <div class="board">${c.clues.map((cl, i) => {
      const open = sess.revealed.includes(cl.id);
      return `<div class="clue ${open ? 'open' : 'sealed'}" data-cid="${cl.id}">
          ${open ? clueCard(cl, i)
          : `<button class="clue-card clue-front" data-act="reveal" data-cid="${cl.id}" aria-label="Examine sealed evidence ${i + 1}">
              <span class="seal">SEALED</span><span class="clue-n">Exhibit ${String.fromCharCode(65 + i)}</span><span class="hint">Tap to examine</span></button>`}
        </div>`;
    }).join('')}</div>
      <div class="connections" id="connections">
        <h4>${ico('thread')} Connected evidence</h4>
        ${links.length ? `<ul>${links.map(([a, b]) => `<li data-link="${a}|${b}"><span>${title(a)}</span><i class="thread"></i><span>${title(b)}</span></li>`).join('')}</ul>`
        : `<p class="muted small">No connections yet. Some exhibits only make sense together.</p>`}
      </div>
      ${n === total ? `<div class="panel-next"><button class="btn primary" data-act="tab" data-tab="analysis">All evidence examined — begin analysis →</button></div>` : ''}`;
  }
  function revealClue(cid) {
    const sess = curSession(); if (!sess || sess.status !== 'active') return;
    const c = caseForSession(sess);
    if (sess.revealed.includes(cid)) return;
    const before = discoveredLinks(c, sess).map(l => l.join('|'));
    sess.revealed.push(cid);
    persist();
    SFX.reveal();
    const wrap = $(`.clue[data-cid="${cid}"]`);
    const i = c.clues.findIndex(x => x.id === cid);
    if (wrap) {
      wrap.classList.remove('sealed'); wrap.classList.add('open', 'revealing');
      wrap.innerHTML = clueCard(c.clues[i], i);
    }
    const after = discoveredLinks(c, sess).map(l => l.join('|'));
    const fresh = after.filter(k => !before.includes(k));
    // refresh connections + progress without re-rendering cards
    const tmp = document.createElement('div'); tmp.innerHTML = panelEvidence(c, sess);
    const newConn = $('#connections', tmp), oldConn = $('#connections');
    if (oldConn && newConn) oldConn.replaceWith(newConn);
    const pw = $('.evidence-head .progress-wide'), npw = $('.evidence-head .progress-wide', tmp);
    if (pw && npw) pw.replaceWith(npw);
    const nextOld = $('.tab-evidence .panel-next'), nextNew = $('.panel-next', tmp);
    if (!nextOld && nextNew) $('.tab-evidence').appendChild(nextNew);
    if (fresh.length) {
      setTimeout(() => {
        SFX.link();
        fresh.forEach(k => {
          const li = $(`#connections li[data-link="${k}"]`); if (li) li.classList.add('new');
          k.split('|').forEach(id => { const cw = $(`.clue[data-cid="${id}"]`); if (cw) { cw.classList.remove('linked'); void cw.offsetWidth; cw.classList.add('linked'); } });
        });
        toast('New connection between exhibits discovered.', 'gold');
      }, 450);
    }
    renderTabs();
  }

  /* ---- Analysis */
  function panelAnalysis(c, sess) {
    const chs = c.challenges || [];
    if (!chs.length) return `<p class="panel-lead">This case has no formal analysis. Trust your reasoning.</p>`;
    if (sess.revealed.length < c.clues.length) {
      return `<div class="locked-panel"><div class="lp-ico">${ico('lock')}</div><h3>Analysis desk locked</h3>
        <p>Examine every exhibit before drawing conclusions. <b>${c.clues.length - sess.revealed.length}</b> sealed exhibit(s) remain.</p>
        <button class="btn primary" data-act="tab" data-tab="evidence">Back to the evidence →</button></div>`;
    }
    return `<p class="panel-lead">Each deduction has <b>${CONFIG.challengeAttempts} attempts</b> and never costs a life. Resolved deductions are written into your notebook.</p>
      <div class="challenges">${chs.map((ch, i) => challengeHtml(c, sess, ch, i)).join('')}</div>
      <div class="panel-next"><button class="btn danger" data-act="tab" data-tab="accuse">Proceed to accusation →</button></div>`;
  }
  function challengeHtml(c, sess, ch, i) {
    const st = sess.challenges[i] || { attempts: 0 };
    const done = st.solved || st.failed;
    const skill = ch.skill || 'Deduction';
    const left = CONFIG.challengeAttempts - (st.attempts || 0);
    let body = '';
    const seed = `${sess.mode}-${c.id}-ch${i}`;
    if (done) {
      body = st.solved
        ? `<div class="insight"><span class="stamp good">DEDUCED</span><p>${esc(ch.insight)}</p></div>`
        : `<div class="insight failed"><span class="stamp bad">UNRESOLVED</span><p>This line of reasoning stays open. Its explanation will appear in the case report.</p></div>`;
    } else if (ch.type === 'choice' || ch.type === 'multi') {
      const order = seededShuffle(ch.options.map((_, k) => k), seed);
      const inputType = ch.type === 'choice' ? 'radio' : 'checkbox';
      body = `${ch.type === 'multi' ? '<p class="ch-hint">Select all that apply.</p>' : ''}<div class="opt-list">${order.map(k =>
        `<label class="opt"><input type="${inputType}" name="ch${i}" value="${k}"><span>${esc(ch.options[k])}</span></label>`).join('')}</div>`;
    } else if (ch.type === 'order') {
      const ord = caseUI.order[i] || (caseUI.order[i] = shuffledOrder(ch.items.length, seed));
      body = `<p class="ch-hint">Press and hold a card, then drag it into place, earliest at the top.</p><ol class="order-list" data-ch="${i}">${ord.map((k, pos) =>
        `<li class="order-item" data-k="${k}" data-ch="${i}" data-pos="${pos}" tabindex="0" aria-label="${esc(ch.items[k])}, position ${pos + 1}. Use arrow keys to move."><span class="oi-n">${pos + 1}</span><span class="oi-t">${esc(ch.items[k])}</span>
          <span class="oi-grip" aria-hidden="true"><i></i><i></i><i></i></span></li>`).join('')}</ol>`;
    } else if (ch.type === 'match') {
      const m = caseUI.match[i] || (caseUI.match[i] = { pairs: {}, sel: null });
      const rOrder = seededShuffle(ch.right.map((_, k) => k), seed + 'r');
      const usedR = Object.values(m.pairs);
      body = `<p class="ch-hint">Tap an item on the left, then its match on the right. Tap a pair again to undo.</p>
        <div class="match-board" data-ch="${i}"><svg class="match-svg" aria-hidden="true"></svg>
          <div class="match-col left">${ch.left.map((l, k) => `<button class="m-item ${m.sel === k ? 'sel' : ''} ${m.pairs[k] != null ? 'paired' : ''}" data-act="match-left" data-ch="${i}" data-k="${k}">${esc(l)}</button>`).join('')}</div>
          <div class="match-col right">${rOrder.map(k => `<button class="m-item ${usedR.includes(k) ? 'paired' : ''}" data-act="match-right" data-ch="${i}" data-k="${k}">${esc(ch.right[k])}</button>`).join('')}</div>
        </div>`;
    }
    return `<article class="challenge ${done ? (st.solved ? 'solved' : 'failed') : ''}" data-ch="${i}">
      <header><span class="skill">${ico(SKILL_ICONS[skill] || 'puzzle')} ${esc(skill)}</span>
</header>
      <h4>${esc(ch.prompt)}</h4>
      ${body}
      ${done ? '' : `<div class="ch-actions"><button class="btn gold" data-act="check" data-ch="${i}">Submit deduction</button><span class="ch-feedback" aria-live="polite"></span></div>`}
    </article>`;
  }
  function rerenderChallenge(i) {
    const sess = curSession(), c = caseForSession(sess);
    const el = $(`.challenge[data-ch="${i}"]`); if (!el) return;
    const tmp = document.createElement('div'); tmp.innerHTML = challengeHtml(c, sess, c.challenges[i], i);
    const n = tmp.firstElementChild; el.replaceWith(n);
    requestAnimationFrame(() => drawMatchLines(i));
    return n;
  }
  function checkChallenge(i) {
    const sess = curSession(), c = caseForSession(sess), ch = c.challenges[i];
    const st = sess.challenges[i] = sess.challenges[i] || { attempts: 0 };
    if (st.solved || st.failed) return;
    const card = $(`.challenge[data-ch="${i}"]`);
    const fb = $('.ch-feedback', card);
    let correct = false;
    if (ch.type === 'choice') {
      const p = $(`input[name="ch${i}"]:checked`, card);
      if (!p) { fb.textContent = 'Choose an answer first.'; return; }
      correct = +p.value === ch.answer;
    } else if (ch.type === 'multi') {
      const picked = $$(`input[name="ch${i}"]:checked`, card).map(x => +x.value).sort();
      if (!picked.length) { fb.textContent = 'Select at least one option.'; return; }
      const ans = ch.answer.slice().sort();
      correct = picked.length === ans.length && picked.every((v, k) => v === ans[k]);
      // Everything picked is right but something is missing: guide, don't punish.
      if (!correct && picked.every(v => ans.includes(v))) {
        const missing = ans.length - picked.length;
        SFX.tick();
        card.classList.remove('nudge-ok'); void card.offsetWidth; card.classList.add('nudge-ok');
        fb.className = 'ch-feedback partial';
        fb.textContent = `On the right track: ${picked.length === 1 ? 'that one holds' : `all ${picked.length} hold`}. ${missing === 1 ? 'One more option also applies' : `${missing} more options also apply`}. No attempt used.`;
        return;
      }
    } else if (ch.type === 'order') {
      correct = caseUI.order[i].every((v, k) => v === k);
    } else if (ch.type === 'match') {
      const m = caseUI.match[i];
      if (Object.keys(m.pairs).length < ch.left.length) { fb.textContent = 'Connect every item first.'; return; }
      correct = ch.left.every((_, k) => m.pairs[k] === ch.answer[k]);
    }
    st.attempts++;
    if (correct) {
      st.solved = true; st.firstTry = st.attempts === 1;
      SFX.stamp(); persist();
      const n = rerenderChallenge(i); if (n) n.classList.add('just-solved');
      toast('Deduction recorded in your notebook.', 'good');
    } else if (st.attempts >= CONFIG.challengeAttempts) {
      st.failed = true; SFX.bad(); persist();
      const n = rerenderChallenge(i); if (n) n.classList.add('shake');
      toast('This deduction remains unresolved. No life lost.', '');
    } else {
      SFX.bad(); persist();
      card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
      fb.className = 'ch-feedback';
      fb.textContent = ch.type === 'multi' ? `At least one of your picks doesn't hold up. ${CONFIG.challengeAttempts - st.attempts} attempt left. Re-read the exhibits.` : `That doesn't hold up. ${CONFIG.challengeAttempts - st.attempts} attempt left — re-read the exhibits.`;    }
    renderTabs();
  }
  function moveOrder(i, pos, dir) {
    const ord = caseUI.order[i]; const np = pos + dir;
    if (np < 0 || np >= ord.length) return;
    [ord[pos], ord[np]] = [ord[np], ord[pos]];
    SFX.tick();
    const n = rerenderChallenge(i);
    if (n) { const li = $$('.order-item', n)[np]; if (li) { li.classList.add('moved'); li.focus(); } }
  }

  /* ---- Timeline cards: press, hold and drag ----
     Mouse: drag starts after a few pixels of movement.
     Touch/pen: hold ~220 ms to lift the card (so normal swipes still scroll the page). */
  const drag = { el: null, list: null, ch: -1, startY: 0, y: 0, timer: 0, pid: null, armed: false, sx: 0, sy: 0, type: '' };
  function dragLift() {
    const d = drag; if (!d.el) return;
    d.armed = true; d.startY = d.sy;   // measure from where the card was pressed
    d.el.classList.add('dragging'); d.list.classList.add('is-dragging');
    SFX.select();   // sound + a short buzz as the card lifts
  }
  function dragReset() {
    clearTimeout(drag.timer);
    Object.assign(drag, { el: null, list: null, ch: -1, armed: false, pid: null });
  }
  document.addEventListener('pointerdown', e => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const el = e.target.closest && e.target.closest('.order-item'); if (!el) return;
    const list = el.parentElement;
    Object.assign(drag, { el, list, ch: +el.dataset.ch, pid: e.pointerId, sx: e.clientX, sy: e.clientY, y: e.clientY, armed: false, type: e.pointerType });
    if (e.pointerType !== 'mouse') drag.timer = setTimeout(dragLift, 220);
    else e.preventDefault();   // no text selection while dragging with a mouse
  });
  document.addEventListener('pointermove', e => {
    const d = drag; if (!d.el || e.pointerId !== d.pid) return;
    d.y = e.clientY;
    if (!d.armed) {
      const moved = Math.hypot(e.clientX - d.sx, e.clientY - d.sy);
      if (d.type === 'mouse') { if (moved > 4) dragLift(); else return; }
      else { if (moved > 10) dragReset(); return; }   // finger moved before the hold finished: it's a scroll
    }
    e.preventDefault();
    let swapped = false;
    for (let guard = 0; guard < 20; guard++) {             // a fast drag can pass several cards at once
      const dy = d.y - d.startY;
      const centre = d.el.offsetTop + dy + d.el.offsetHeight / 2;
      const prev = d.el.previousElementSibling, next = d.el.nextElementSibling;
      let target = null, after = false;
      if (next && centre > next.offsetTop + next.offsetHeight / 2) { target = next; after = true; }
      else if (prev && centre < prev.offsetTop + prev.offsetHeight / 2) { target = prev; }
      if (!target) break;
      const before = d.el.offsetTop;
      d.list.insertBefore(d.el, after ? target.nextElementSibling : target);
      d.startY += d.el.offsetTop - before;               // keep the card under the pointer
      target.classList.remove('moved'); void target.offsetWidth; target.classList.add('moved');
      swapped = true;
    }
    d.el.style.transform = `translateY(${d.y - d.startY}px)`;
    if (swapped) {
      $$('.order-item', d.list).forEach((li, k) => { const n = $('.oi-n', li); if (n) n.textContent = k + 1; });
      SFX.tick();
    }
  }, { passive: false });
  // While a card is lifted, stop the page from scrolling under the finger.
  document.addEventListener('touchmove', e => { if (drag.armed) e.preventDefault(); }, { passive: false });
  function dragEnd(e) {
    const d = drag; if (!d.el || (e && e.pointerId !== d.pid)) return;
    clearTimeout(d.timer);
    if (d.armed && caseUI && caseUI.order[d.ch]) {
      caseUI.order[d.ch] = $$('.order-item', d.list).map(li => +li.dataset.k);
      const i = d.ch, k = +d.el.dataset.k;
      dragReset();
      const n = rerenderChallenge(i);
      const li = n && $(`.order-item[data-k="${k}"]`, n); if (li) li.classList.add('dropped');
      return;
    }
    dragReset();
  }
  document.addEventListener('pointerup', dragEnd);
  document.addEventListener('pointercancel', dragEnd);
  document.addEventListener('contextmenu', e => { if (drag.el) e.preventDefault(); });   // long-press menu on mobile
  function matchTap(i, side, k) {
    const m = caseUI.match[i];
    if (side === 'left') {
      if (m.pairs[k] != null) { delete m.pairs[k]; m.sel = null; }
      else { m.sel = m.sel === k ? null : k; if (m.sel != null) SFX.select(); else SFX.deselect(); }
    } else {
      const owner = Object.keys(m.pairs).find(l => m.pairs[l] === k);
      if (owner != null && m.sel == null) { delete m.pairs[owner]; }
      else if (m.sel != null) {
        if (owner != null) delete m.pairs[owner];
        m.pairs[m.sel] = k; m.sel = null; SFX.link();
        caseUI.lastPair = { i, k };
      }
    }
    rerenderChallenge(i);
  }
  const PAIR_COLORS = ['#c9a24a', '#b3364a', '#7fa7c9', '#8fbf7f', '#d08a4c', '#b38ad6'];
  function drawMatchLines(i) {
    const board = $(`.match-board[data-ch="${i}"]`); if (!board || !caseUI) return;
    const m = caseUI.match[i]; if (!m) return;
    const svg = $('.match-svg', board), br = board.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${br.width} ${br.height}`);
    let out = '';
    Object.keys(m.pairs).forEach((l, idx) => {
      const le = $(`.match-col.left [data-k="${l}"]`, board), re = $(`.match-col.right [data-k="${m.pairs[l]}"]`, board);
      if (!le || !re) return;
      const a = le.getBoundingClientRect(), b = re.getBoundingClientRect();
      const x1 = a.right - br.left, y1 = a.top + a.height / 2 - br.top, x2 = b.left - br.left, y2 = b.top + b.height / 2 - br.top;
      const col = PAIR_COLORS[+l % PAIR_COLORS.length];
      const fresh = caseUI.lastPair && caseUI.lastPair.i === i && caseUI.lastPair.k === m.pairs[l];
      const mx = (x1 + x2) / 2;
      out += `<path class="string ${fresh ? 'fresh' : ''}" d="M${x1},${y1} C${mx},${y1 + 18} ${mx},${y2 + 18} ${x2},${y2}" stroke="${col}"/>
        <circle cx="${x1}" cy="${y1}" r="4" fill="${col}"/><circle cx="${x2}" cy="${y2}" r="4" fill="${col}"/>`;
      le.style.setProperty('--pc', col); re.style.setProperty('--pc', col);
    });
    svg.innerHTML = out;
    caseUI.lastPair = null;
  }
  function drawAllMatchLines() { $$('.match-board').forEach(b => drawMatchLines(+b.dataset.ch)); }
  let resizeT; window.addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(drawAllMatchLines, 120); });

  /* ---- Accusation */
  function panelAccuse(c, sess) {
    const d = sess.draft;
    const ready = d.culprit != null && d.motive != null && d.method != null;
    const mOrder = seededShuffle(c.motives.map((_, k) => k), `${c.id}-motives`);
    const hOrder = seededShuffle(c.methods.map((_, k) => k), `${c.id}-methods`);
    const nameOf = id => (c.suspects.find(s => s.id === id) || {}).name || '?';
    return `<div class="accuse">
      <div class="warn-banner">${ico('warning')}<div><b>A wrong accusation costs a life.</b> You have ${sess.lives} ${sess.lives === 1 ? 'life' : 'lives'} remaining. Changing your selections is free — only submitting counts.</div></div>
      <h4 class="step-h"><span>1</span> Who is responsible?</h4>
      <div class="culprit-grid">${suspectOrder(c).map(s => `<button class="culprit ${d.culprit === s.id ? 'sel' : ''} ${sess.marks[s.id] || ''}" data-act="pick" data-field="culprit" data-val="${s.id}">
        ${portrait(s)}<span class="cn">${esc(s.name)}</span></button>`).join('')}</div>
      <h4 class="step-h"><span>2</span> Why did they do it?</h4>
      <div class="opt-list">${mOrder.map(k => `<button class="opt pick ${d.motive === k ? 'sel' : ''}" data-act="pick" data-field="motive" data-val="${k}"><span>${esc(c.motives[k])}</span></button>`).join('')}</div>
      <h4 class="step-h"><span>3</span> How was it done?</h4>
      <div class="opt-list">${hOrder.map(k => `<button class="opt pick ${d.method === k ? 'sel' : ''}" data-act="pick" data-field="method" data-val="${k}"><span>${esc(c.methods[k])}</span></button>`).join('')}</div>
      ${sess.wrong.length ? `<div class="rejected"><h4>Rejected theories</h4><ul>${sess.wrong.map(w => `<li>✕ ${esc(nameOf(w.culprit))} — ${esc(c.motives[w.motive])} — ${esc(c.methods[w.method])}</li>`).join('')}</ul></div>` : ''}
      <button class="btn danger big accuse-btn" data-act="accuse" ${ready ? '' : 'disabled'}>Make the formal accusation</button>
      ${ready ? '' : '<p class="fine center">Choose a culprit, a motive and a method.</p>'}
    </div>`;
  }
  function pick(field, val) {
    const sess = curSession(); if (!sess || sess.status !== 'active') return;
    sess.draft[field] = field === 'culprit' ? val : +val;
    persist(); SFX.tick();
    const y = window.scrollY; renderPanel(); window.scrollTo(0, y);
  }
  async function accuse() {
    const sess = curSession(); if (!sess || sess.status !== 'active') return;
    const c = caseForSession(sess), d = sess.draft, sol = c.solution;
    if (d.culprit == null || d.motive == null || d.method == null) return;
    const dup = sess.wrong.some(w => w.culprit === d.culprit && w.motive === d.motive && w.method === d.method);
    const s = c.suspects.find(x => x.id === d.culprit);
    SFX.heartbeat();
    const ok = await modal({
      title: 'Formal Accusation',
      body: `<div class="accuse-summary">${portrait(s, 'big')}<div><p>You accuse <b>${esc(s.name)}</b>.</p>
        <p><small>Motive</small><br>${esc(c.motives[d.motive])}</p><p><small>Method</small><br>${esc(c.methods[d.method])}</p></div></div>
        ${dup ? '<p class="warn-text">This exact theory has already been rejected.</p>' : ''}
        <p class="warn-text">If you are wrong you lose a life (${sess.lives} remaining).</p>`,
      actions: [{ label: 'Keep investigating', value: false, cls: 'ghost' }, { label: 'Accuse', value: true, cls: 'danger' }]
    });
    if (!ok || !curSession()) return;
    const correct = d.culprit === sol.culprit && d.motive === sol.motive && d.method === sol.method;
    if (correct) { finishCase(true); return; }
    // wrong accusation — a life is lost
    sess.lives--; S.stats.livesLost++;
    sess.wrong.push({ culprit: d.culprit, motive: d.motive, method: d.method });
    persist();
    loseLifeFx(sess.lives);
    if (sess.lives <= 0) {
      setTimeout(() => finishCase(false), 1500);
    } else {
      const keys = sol.keyClues || [];
      const nudgeClue = keys.length ? c.clues.find(x => x.id === keys[(sess.wrong.length - 1) % keys.length]) : null;
      setTimeout(() => {
        modal({
          title: 'The accusation collapses',
          body: `<p>Your theory doesn't survive scrutiny — at least one part of it is wrong. You have <b>${sess.lives}</b> ${sess.lives === 1 ? 'life' : 'lives'} left.</p>
            ${nudgeClue ? `<p class="nudge">${ico('magnifier')} Re-examine: <b>“${esc(nudgeClue.title)}”</b></p>` : ''}`,
          actions: [{ label: 'Continue investigating', value: true, cls: 'primary' }]
        });
        if (caseUI && caseUI.tab === 'accuse') { const y = window.scrollY; renderPanel(); window.scrollTo(0, y); }
      }, 900);
    }
  }
  function loseLifeFx(remaining) {
    SFX.lifeLost(); flash('red');
    document.body.classList.remove('quake'); void document.body.offsetWidth; document.body.classList.add('quake');
    setTimeout(() => document.body.classList.remove('quake'), 600);
    const life = $(`.life[data-life="${remaining}"]`);
    if (life) { life.classList.add('breaking'); setTimeout(() => { life.classList.remove('full', 'breaking'); life.classList.add('empty'); }, 900); }
    const hud = $('#lives'); if (hud) { hud.classList.remove('hit'); void hud.offsetWidth; hud.classList.add('hit'); }
  }

  /* ---- Finishing a case */
  function finishCase(solved) {
    const sess = curSession(); if (!sess || sess.status !== 'active') return;
    tickTime(sess);
    const c = caseForSession(sess);
    const key = caseUI.key;
    sess.status = solved ? 'solved' : 'failed';
    const time = Math.round(sess.elapsed);
    const chs = c.challenges || [];
    const result = {
      key, mode: sess.mode, caseId: c.id, dailyNum: sess.dailyNum, solved, time,
      livesLeft: sess.lives, stars: solved ? sess.lives : 0, wrong: sess.wrong.slice(),
      challenges: JSON.parse(JSON.stringify(sess.challenges)), newUnlock: null, firstSolve: false,
      showSolution: solved || sess.mode === 'daily', capped: false, achievements: []
    };
    if (sess.mode === 'campaign') {
      const L = level(c.id), wasDone = L.completed;
      if (solved) {
        let stars = sess.lives;
        if (L.forfeit && !wasDone) { stars = Math.min(stars, 1); result.capped = true; }
        result.stars = stars;
        L.completed = true; L.stars = Math.max(L.stars || 0, stars); L.solves = (L.solves || 0) + 1;
        L.bestTime = L.bestTime == null ? time : Math.min(L.bestTime, time);
        if (!wasDone) {
          result.firstSolve = true;
          const nx = CASES[caseIndex(c.id) + 1];
          if (nx) { result.newUnlock = nx.id; justUnlocked = nx.id; }
          if (completedCount() === CASES.length) result.finale = true;   // the whole campaign is closed
        }
      } else L.fails = (L.fails || 0) + 1;
    } else {
      S.daily[sess.dailyNum] = { status: solved ? 'solved' : 'failed', stars: result.stars, time, lives: sess.lives, caseId: c.id };
      if (solved) {
        S.stats.dailySolved++;
        S.stats.dailyStreak = S.stats.lastDailySolved === sess.dailyNum - 1 ? S.stats.dailyStreak + 1 : 1;
        S.stats.lastDailySolved = sess.dailyNum;
        S.stats.dailyBest = Math.max(S.stats.dailyBest, S.stats.dailyStreak);
      } else S.stats.dailyStreak = 0;
    }
    if (solved) {
      S.stats.solved++; S.stats.streak++; S.stats.bestStreak = Math.max(S.stats.bestStreak, S.stats.streak);
      if (sess.lives === CONFIG.startingLives) S.stats.perfectSolves++;
      if (sess.lives === 1) grant('last_breath');
      if (chs.length && chs.every((_, i) => sess.challenges[i] && sess.challenges[i].solved && sess.challenges[i].firstTry)) grant('sharp_mind');
    } else {
      S.stats.failed++; S.stats.streak = 0;
    }
    const pre = Object.assign({}, S.achievements);
    checkAchievements();
    result.achievements = Object.keys(S.achievements).filter(k => !pre[k]);
    S.lastResult = result;
    persist();
    go('results');
  }

  /* ================================================================ RESULTS */
  VIEWS.results = function () {
    const r = S.lastResult;
    if (!r) { go('levels', {}, { replace: true, instant: true }); return; }
    const c = r.mode === 'daily' ? DAILY_POOL.find(x => x.id === r.caseId) : getCase(r.caseId);
    if (!c) { go('levels', {}, { replace: true, instant: true }); return; }
    const sol = c.solution, culprit = c.suspects.find(s => s.id === sol.culprit);
    const label = r.mode === 'daily' ? `Daily Mystery #${r.dailyNum}` : `Case #${pad(c.id, 3)}`;
    const nx = r.mode === 'campaign' ? CASES[caseIndex(c.id) + 1] : null;
    const nextOpen = nx && isUnlocked(nx.id);

    let actions = '';
    if (r.mode === 'daily') {
      actions = `<button class="btn gold" data-act="share-daily" data-num="${r.dailyNum}">Share result</button><button class="btn ghost" data-nav="daily">Daily overview</button><button class="btn ghost" data-nav="levels">Case Files</button>`;
    } else if (r.solved) {
      actions = `${nextOpen ? `<button class="btn primary big" data-act="play" data-id="${nx.id}">Next case: #${pad(nx.id)} →</button>` : ''}
        <button class="btn ghost" data-act="play" data-id="${c.id}">Replay case</button><button class="btn ghost" data-nav="levels">Case Files</button>`;
    } else {
      actions = `<button class="btn primary big" data-act="play" data-id="${c.id}">Retry the investigation</button>
        ${!r.showSolution ? `<button class="btn danger-ghost" data-act="forfeit">Reveal the solution</button>` : ''}
        <button class="btn ghost" data-nav="levels">Case Files</button>`;
    }

    let solutionHtml = '';
    if (r.showSolution) {
      const keyClues = (sol.keyClues || []).map(id => c.clues.find(x => x.id === id)).filter(Boolean);
      const mistakes = [];
      r.wrong.forEach(w => {
        const ws = c.suspects.find(s => s.id === w.culprit);
        if (w.culprit !== sol.culprit) mistakes.push(`You accused <b>${esc(ws.name)}</b>. ${esc((sol.innocent || {})[w.culprit] || 'The evidence clears them.')}`);
        else {
          const parts = [];
          if (w.motive !== sol.motive) parts.push(`the motive (“${esc(c.motives[w.motive])}”)`);
          if (w.method !== sol.method) parts.push(`the method (“${esc(c.methods[w.method])}”)`);
          mistakes.push(`You had the right culprit, but ${parts.join(' and ')} didn't match the evidence.`);
        }
      });
      (c.challenges || []).forEach((ch, i) => {
        const st = r.challenges[i];
        if (!st || !st.solved) mistakes.push(`${st && st.failed ? 'Unresolved' : 'Skipped'} ${esc(ch.skill || 'deduction')}: ${esc(ch.insight)}`);
      });
      (sol.pitfalls || []).forEach(p => mistakes.push(`Common trap: ${esc(p)}`));
      solutionHtml = `
        <div class="reveal-grid">
          <div class="culprit-reveal">${portrait(culprit, 'huge')}<p class="eyebrow">The culprit</p><h3>${esc(culprit.name)}</h3><p class="muted">${esc(culprit.background)}</p></div>
          <div class="mm"><div><p class="eyebrow">Motive</p><p>${esc(c.motives[sol.motive])}</p></div><div><p class="eyebrow">Method</p><p>${esc(c.methods[sol.method])}</p></div></div>
        </div>
        <div class="report-block"><h3>${ico('scroll')} What really happened</h3>${paragraphs(sol.summary)}</div>
        <div class="report-block"><h3>${ico('people')} Why the others are innocent</h3><ul class="innocent-list">${c.suspects.filter(s => s.id !== sol.culprit).map(s => `<li>${portrait(s, 'sm')}<div><b>${esc(s.name)}</b><p>${esc((sol.innocent || {})[s.id] || '')}</p></div></li>`).join('')}</ul></div>
        <div class="report-block"><h3>${ico('key')} The evidence that cracked it</h3><ul class="key-list">${keyClues.map(k => `<li><span>${ico(k.icon)}</span><div><b>${esc(k.title)}</b><p>${esc(k.text)}</p></div></li>`).join('')}</ul></div>
        <div class="report-block"><h3>${ico('brain')} Analytical review</h3>${mistakes.length ? `<ul class="mistake-list">${mistakes.map(m => `<li>${m}</li>`).join('')}</ul>` : '<p>A flawless investigation — no wrong accusations and every deduction resolved.</p>'}</div>`;
    } else {
      solutionHtml = `<div class="report-block sealed-report"><h3>${ico('lock')} Solution sealed</h3>
        <p>The truth of this case is still out there. Retry with three fresh lives — your earlier exhibits will need re-examining.</p>
        <p class="fine">Revealing the solution lets you study the case, but your first successful solve afterwards earns at most one star.</p></div>`;
    }

    const achHtml = r.achievements.length ? `<div class="ach-unlocks">${r.achievements.map(id => { const a = ACHIEVEMENTS.find(x => x.id === id); return a ? `<div class="ach-pop"><span>${ico(a.icon)}</span><div><small>Achievement unlocked</small><b>${a.name}</b></div></div>` : ''; }).join('')}</div>` : '';

    app.innerHTML = `<section class="view results-view ${r.solved ? 'win' : 'loss'}">
      <div class="result-hero">
        <p class="eyebrow">${label} · ${esc(c.title)}</p>
        <div class="big-stamp ${r.solved ? 'good' : 'bad'}">${r.solved ? 'CASE SOLVED' : 'CASE FAILED'}</div>
        <div class="stars-row">${[0, 1, 2].map(k => `<span class="big-star ${k < r.stars ? 'on' : ''}" style="animation-delay:${0.6 + k * 0.28}s">★</span>`).join('')}</div>
        <p class="rating-line">${r.solved ? ['', 'One star — solved on your final life.', 'Two stars — solved after one wrong accusation.', 'Three stars — a flawless investigation.'][r.stars] : 'All three lives were lost. The trail has gone cold.'}${r.capped ? ' (Capped at one star — solution was revealed earlier.)' : ''}</p>
        <div class="result-meta"><span>${fmtTime(r.time)}</span><span>${'♥'.repeat(r.livesLeft)}${'♡'.repeat(CONFIG.startingLives - r.livesLeft)}</span><span>${r.wrong.length} wrong</span></div>
        ${r.newUnlock ? `<div class="unlock-banner"><span class="lock-ico">${ico('unlock')}</span> Case #${pad(r.newUnlock)} unsealed</div>` : ''}
        ${achHtml}
        ${r.finale ? `<div class="finale-call"><p class="eyebrow">All ${CASES.length} cases closed</p><h3>The archive has one final file — and it's about you.</h3>
          <button class="btn gold big" data-act="open-finale">Open the final file →</button></div>` : ''}
        <div class="row-actions">${actions}</div>
      </div>
      ${solutionHtml}
    </section>`;
    if (r.solved) { setTimeout(() => { SFX.win(); sparks('gold', 34); }, 350); }
    else { setTimeout(() => SFX.lose(), 250); }
    duckMusic(6);
    if (r.newUnlock) setTimeout(() => SFX.unlock(), 1650);
    if (r.achievements.length) setTimeout(() => toast(`${r.achievements.length} achievement${r.achievements.length > 1 ? 's' : ''} unlocked!`, 'gold'), 1600);
  };

  /* ================================================================ FINALE
     Opens once every campaign case is closed: an epilogue, a career summary
     and a personalised Master Detective certificate (drawn on a canvas so it
     can be downloaded as an image, shared or printed). */
  function careerStats() {
    const done = CASES.filter(c => isCompleted(c.id));
    const L = id => S.levels[id] || {};
    const stars = done.reduce((a, c) => a + (L(c.id).stars || 0), 0);
    const flawless = done.filter(c => L(c.id).stars === 3).length;
    const time = done.reduce((a, c) => a + (L(c.id).bestTime || 0), 0);
    let toughest = null;
    CASES.forEach(c => { const f = L(c.id).fails || 0; if (f && (!toughest || f >= toughest.fails)) toughest = { c, fails: f }; });
    return { stars, max: CASES.length * 3, flawless, time, toughest, livesLost: S.stats.livesLost, bestStreak: S.stats.bestStreak, dailies: S.stats.dailySolved };
  }
  function fmtLong(sec) {
    sec = Math.round(sec || 0); const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60);
    return h ? `${h}h ${m}m` : `${m} min`;
  }
  function svgPathsOf(name) { return (ICON[name].match(/ d="[^"]+"/g) || []).map(s => s.slice(4, -1)); }
  function wrapText(ctx, text, x, y, maxW, lineH) {
    const words = text.split(' '); let line = '';
    words.forEach((w, i) => {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, y); line = w; y += lineH; } else line = test;
      if (i === words.length - 1) ctx.fillText(line, x, y);
    });
  }
  async function drawCertificate(cv) {
    try { await Promise.race([Promise.all(['700 80px "Playfair Display"', 'italic 600 40px "Playfair Display"', '30px "Special Elite"', '600 24px Inter'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 1500))]); } catch (e) { }
    const ctx = cv.getContext('2d'), W = cv.width, H = cv.height, st = careerStats();
    const name = (S.profile.name || '').trim() || 'Your Name Here';
    const serif = '"Playfair Display", Georgia, serif', type = '"Special Elite", "Courier New", monospace', sans = 'Inter, "Segoe UI", sans-serif';
    // parchment
    const bg = ctx.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, W * .7);
    bg.addColorStop(0, '#f6eed8'); bg.addColorStop(1, '#ddc9a0'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const rnd = mulberry32(numSeed(S.finale.certId || 'x'));
    for (let i = 0; i < 2600; i++) { ctx.fillStyle = `rgba(90,60,20,${rnd() * .05})`; ctx.fillRect(rnd() * W, rnd() * H, 2, 2); }
    // borders
    ctx.strokeStyle = '#6e4f17'; ctx.lineWidth = 7; ctx.strokeRect(34, 34, W - 68, H - 68);
    ctx.strokeStyle = '#b8933f'; ctx.lineWidth = 2; ctx.strokeRect(54, 54, W - 108, H - 108);
    ctx.fillStyle = '#b8933f';
    [[54, 54], [W - 54, 54], [54, H - 54], [W - 54, H - 54]].forEach(([x, y]) => { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillRect(-11, -11, 22, 22); ctx.restore(); });
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    // header
    ctx.fillStyle = '#7a1a2a'; ctx.font = `600 24px ${sans}`;
    ctx.fillText('T H E   U N S O L V E D   ·   D E T E C T I V E   B U R E A U', W / 2, 140);
    ctx.fillStyle = '#2a1d10'; ctx.font = `italic 700 88px ${serif}`; ctx.fillText('Certificate of Merit', W / 2, 250);
    ctx.fillStyle = '#7a1a2a'; ctx.font = `34px ${type}`; ctx.fillText('M A S T E R   D E T E C T I V E', W / 2, 310);
    ctx.strokeStyle = '#b8933f'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(W / 2 - 260, 345); ctx.lineTo(W / 2 + 260, 345); ctx.stroke();
    // name
    ctx.fillStyle = '#4a3a26'; ctx.font = `italic 32px ${serif}`; ctx.fillText('This certifies that', W / 2, 420);
    ctx.fillStyle = '#1e140a'; let size = 86; ctx.font = `700 ${size}px ${serif}`;
    while (ctx.measureText(name).width > 1150 && size > 40) { size -= 4; ctx.font = `700 ${size}px ${serif}`; }
    ctx.fillText(name, W / 2, 525);
    ctx.strokeStyle = '#6e4f17'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(W / 2 - 420, 555); ctx.lineTo(W / 2 + 420, 555); ctx.stroke();
    ctx.fillStyle = '#3a2c1c'; ctx.font = `30px Georgia, serif`;
    wrapText(ctx, `has closed all ${CASES.length} cases of The Unsolved — breaking every alibi, exposing every lie and naming every culprit — and is hereby admitted to the rank of Master Detective.`, W / 2, 615, 1080, 44);
    // stats
    const cols = [[`★ ${st.stars} / ${st.max}`, 'STARS EARNED'], [String(st.flawless), 'FLAWLESS CASES'], [String(st.bestStreak), 'BEST WIN STREAK']];
    cols.forEach(([v, l], i) => {
      const x = W / 2 + (i - 1) * 340;
      ctx.fillStyle = '#7a1a2a'; ctx.font = `700 46px ${serif}`; ctx.fillText(v, x, 790);
      ctx.fillStyle = '#6b5a40'; ctx.font = `600 18px ${sans}`; ctx.fillText(l, x, 822);
    });
    // date and signature
    const date = new Date(S.finale.seenAt || Date.now()).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
    ctx.fillStyle = '#2a1d10'; ctx.font = `30px ${type}`; ctx.fillText(date, 330, 960);
    ctx.fillStyle = '#2a1d10'; ctx.font = `italic 600 46px ${serif}`; ctx.fillText('Harriet Locke', W - 330, 955);
    ctx.strokeStyle = '#6e4f17'; ctx.lineWidth = 1.5;
    [[330], [W - 330]].forEach(([x]) => { ctx.beginPath(); ctx.moveTo(x - 190, 980); ctx.lineTo(x + 190, 980); ctx.stroke(); });
    ctx.fillStyle = '#6b5a40'; ctx.font = `600 18px ${sans}`;
    ctx.fillText('DATE OF AWARD', 330, 1008); ctx.fillText('SUPT. (RET.) · CHIEF OF THE BUREAU', W - 330, 1008);
    // wax seal
    const sx = W / 2, sy = 925, R = 92;
    ctx.save(); ctx.shadowColor = 'rgba(60,10,15,.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
    const wax = ctx.createRadialGradient(sx - 30, sy - 30, 10, sx, sy, R);
    wax.addColorStop(0, '#c23a50'); wax.addColorStop(1, '#6a1222');
    ctx.fillStyle = wax; ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2 + .01; a += Math.PI / 24) { const rr = R + (Math.round(a / (Math.PI / 24)) % 2 ? 5 : 0); ctx.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); }
    ctx.fill(); ctx.restore();
    // two thin rings framing the lettering
    ctx.strokeStyle = 'rgba(243,217,160,.75)'; ctx.lineWidth = 1.6;
    [R - 14, R - 40].forEach(rad => { ctx.beginPath(); ctx.arc(sx, sy, rad, 0, Math.PI * 2); ctx.stroke(); });
    // lettering spaced evenly by each letter's real width, read clockwise from the top
    ctx.fillStyle = '#f3d9a0'; ctx.font = `700 13px ${sans}`; ctx.textBaseline = 'middle';
    const ring = [...'THE UNSOLVED · CASE CLOSED · '], rr = R - 27;
    const widths = ring.map(ch => ctx.measureText(ch).width);
    const gap = (2 * Math.PI * rr - widths.reduce((a, b) => a + b, 0)) / ring.length;
    let ang = -Math.PI / 2;
    ring.forEach((ch, i) => {
      const mid = ang + (widths[i] / 2) / rr;
      ctx.save(); ctx.translate(sx + Math.cos(mid) * rr, sy + Math.sin(mid) * rr); ctx.rotate(mid + Math.PI / 2); ctx.fillText(ch, 0, 0); ctx.restore();
      ang += (widths[i] + gap) / rr;
    });
    ctx.textBaseline = 'alphabetic';
    // detective-hat emblem in the centre
    const k = 2.9;
    ctx.save(); ctx.translate(sx - 12 * k, sy - 12.5 * k); ctx.scale(k, k); ctx.strokeStyle = '#f3d9a0'; ctx.lineWidth = 1.7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    svgPathsOf('fedora').forEach(d => ctx.stroke(new Path2D(d))); ctx.restore();
    // certificate number
    ctx.fillStyle = '#8a7656'; ctx.font = `20px ${type}`; ctx.fillText(`Certificate No. ${S.finale.certId}`, W / 2, H - 70);
  }

  VIEWS.finale = function () {
    const done = completedCount();
    if (done < CASES.length) {
      app.innerHTML = `<section class="view finale-view"><div class="locked-panel"><div class="lp-ico">${ico('lock')}</div><h3>The final file is sealed</h3>
        <p>Close all ${CASES.length} cases to open it. You have closed <b>${done}</b>.</p><button class="btn primary" data-nav="levels">Back to the Case Files →</button></div></section>`;
      return;
    }
    const first = !S.finale.seenAt;
    if (first) { S.finale.seenAt = Date.now(); S.finale.certId = 'TU-' + cyrb53(String(S.created) + ':' + S.finale.seenAt).slice(0, 8).toUpperCase(); persist(); }
    const st = careerStats();
    const stat = (v, l, icon) => `<div class="stat"><span class="stat-ico">${ico(icon)}</span><b>${v}</b><span>${l}</span></div>`;
    app.innerHTML = `<section class="view finale-view">
      <div class="finale-hero">
        <p class="eyebrow">Final File · All ${CASES.length} Cases Closed</p>
        <h1 class="title-xl finale-title">Case <span>Closed.</span></h1>
        <div class="epilogue">
          <p>The last file is closed. ${CASES.length} times you walked into a room where everyone had a story, and ${CASES.length} times you found the one that didn't hold. A clock that ran fast. A bell rung by a dead man's candle. A tide that refused to keep a secret.</p>
          <p>You learned what every great detective learns: people lie, but evidence doesn't — only careless readers do. You doubted the perfect alibi, questioned the convenient witness, and never mistook a motive for a crime.</p>
          <p>The Bureau has added a new name to its wall. Somewhere in the city the rain is still falling, and a new mystery is being written. But tonight, every case is solved.</p>
        </div>
      </div>
      <h3 class="section-title">Your Career</h3>
      <div class="stat-grid">
        ${stat(`${st.stars}/${st.max}`, 'Stars earned', 'star')}
        ${stat(st.flawless, 'Flawless cases', 'shield')}
        ${stat(fmtLong(st.time), 'Time investigating', 'stopwatch')}
        ${stat(st.livesLost, 'Lives lost', 'brokenheart')}
        ${stat(st.bestStreak, 'Best win streak', 'fire')}
        ${stat(st.dailies, 'Dailies solved', 'calendar')}
      </div>
      <p class="toughest">${st.toughest ? `${ico('folder')} Toughest file: <b>#${pad(st.toughest.c.id)} ${esc(st.toughest.c.title)}</b> — it went cold ${st.toughest.fails} time${st.toughest.fails > 1 ? 's' : ''} before you cracked it.` : `${ico('shield')} Not a single case went cold. Remarkable.`}</p>
      <h3 class="section-title">Your Certificate</h3>
      <label class="cert-name">Name on certificate <input id="cert-name" type="text" maxlength="40" autocomplete="name" placeholder="Type your name" value="${esc(S.profile.name || '')}"></label>
      <div class="cert-wrap"><canvas id="cert" width="1600" height="1130" aria-label="Master Detective certificate"></canvas></div>
      <div class="row-actions">
        <button class="btn gold" data-act="cert-download">${ico('package')} Download image</button>
        <button class="btn primary" data-act="cert-share">Share</button>
        <button class="btn ghost" data-act="cert-print">Print</button>
        <button class="btn ghost" data-nav="levels">Case Files</button>
      </div>
      <p class="fine center">Your certificate is created on this device. Nothing is uploaded anywhere.</p>
    </section>`;
    drawCertificate($('#cert'));
    if (first) { setTimeout(() => { SFX.finale(); sparks('gold', 60); }, 400); duckMusic(7); }
    else setTimeout(() => SFX.win(), 300);
    if (!S.profile.name) setTimeout(() => { const i = $('#cert-name'); if (i) i.focus({ preventScroll: true }); }, 600);
  };
  let certTimer;
  function certBlob() { return new Promise(res => $('#cert').toBlob(res, 'image/png')); }
  async function certAction(kind) {
    const cv = $('#cert'); if (!cv) return;
    if (!(S.profile.name || '').trim()) { toast('Add your name to the certificate first.'); const i = $('#cert-name'); if (i) i.focus(); return; }
    await drawCertificate(cv);
    const fname = 'the-unsolved-master-detective.png';
    if (kind === 'download') {
      const b = await certBlob(), url = URL.createObjectURL(b), a = document.createElement('a');
      a.href = url; a.download = fname; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast('Certificate saved.', 'gold');
    } else if (kind === 'share') {
      const b = await certBlob(), file = new File([b], fname, { type: 'image/png' });
      const url = location.origin && location.origin !== 'null' ? location.origin + location.pathname : '';
      const text = `I closed all ${CASES.length} cases of The Unsolved and became a Master Detective. 🕵️ Can you?${url ? '\n' + url : ''}`;
      if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], text }).catch(() => { });
      else { certAction('download'); }
    } else if (kind === 'print') {
      const w = window.open('', '_blank');
      if (!w) { toast('Allow pop-ups to print, or download the image instead.'); return; }
      w.document.write(`<title>Master Detective Certificate</title><style>@page{size:landscape;margin:0}body{margin:0}img{width:100%;display:block}</style><img src="${cv.toDataURL('image/png')}" onload="setTimeout(()=>{print();},200)">`);
      w.document.close();
    }
  }

  /* ================================================================ HOW TO */
  function howTo() {
    return modal({
      title: 'How to Investigate', wide: true,
      body: `<ol class="howto">
        <li><b>Read the briefing.</b> The story sets the scene — but it never names the culprit.</li>
        <li><b>Interview the suspects.</b> Each has a motive and an alibi. Having a motive is not proof of guilt.</li>
        <li><b>Examine the evidence.</b> Open every sealed exhibit. Some contradict alibis, some fix the timeline, some are red herrings. Linked exhibits are flagged with a red thread.</li>
        <li><b>Work the analysis desk.</b> Timeline, alibi, contradiction and matching challenges. Two attempts each — they never cost lives, and solved ones become notebook deductions.</li>
        <li><b>Accuse.</b> Name the culprit, the motive and the method. All three must be right. A wrong accusation costs one of your three lives.</li>
        <li><b>Stars.</b> ★★★ no lives lost · ★★ one lost · ★ two lost. Lose all three and you must retry the case.</li>
      </ol>
      <p class="fine">Your progress, lives and open investigations are saved automatically — refreshing the page will not restore lost lives.</p>`,
      actions: [{ label: 'Got it', value: true, cls: 'primary' }]
    });
  }

  /* ========================================================= EVENT WIRING */
  document.addEventListener('click', async e => {
    const nav = e.target.closest('[data-nav]');
    if (nav) { e.preventDefault(); go(nav.dataset.nav); return; }
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const act = el.dataset.act, d = el.dataset;
    switch (act) {
      case 'play': SFX.next(); startCampaign(+d.id); break;
      case 'open-level':
        if (!isUnlocked(+d.id)) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); toast('Solve the previous case to unseal this file.'); }
        else { SFX.next(); startCampaign(+d.id); }
        break;
      case 'howto': howTo(); break;
      case 'tab': setTab(d.tab, el.classList.contains('btn')); break;
      case 'leave-case': go(curSession() && curSession().mode === 'daily' ? 'daily' : 'levels'); break;
      case 'reveal': revealClue(d.cid); break;
      case 'ask': askQuestion(d.sid, +d.qi); break;
      case 'mark': {
        const sess = curSession(); if (!sess) break;
        sess.marks[d.sid] = sess.marks[d.sid] === d.mark ? '' : d.mark;
        SFX.mark();
        persist(); const y = window.scrollY; renderPanel(); window.scrollTo(0, y); break;
      }
      case 'open-finale': SFX.next(); go('finale'); break;
      case 'cert-download': certAction('download'); break;
      case 'cert-share': certAction('share'); break;
      case 'cert-print': certAction('print'); break;
      case 'toggle-music': setMusic(!S.settings.music); toast(S.settings.music ? 'Music on' : 'Music off'); break;
      case 'check': checkChallenge(+d.ch); break;
      case 'order-move': moveOrder(+d.ch, +d.pos, +d.dir); break;
      case 'match-left': matchTap(+d.ch, 'left', +d.k); break;
      case 'match-right': matchTap(+d.ch, 'right', +d.k); break;
      case 'pick': pick(d.field, d.val); break;
      case 'accuse': accuse(); break;
      case 'daily-start': SFX.next(); startDaily(); break;
      case 'share-daily': shareDaily(d.num ? +d.num : dailyNumber()); break;
      case 'daily-review': {
        const num = dailyNumber(), rec = S.daily[num]; if (!rec) break;
        const sess = S.sessions['D' + num];
        S.lastResult = { key: 'D' + num, mode: 'daily', caseId: rec.caseId, dailyNum: num, solved: rec.status === 'solved', time: rec.time, livesLeft: rec.lives, stars: rec.stars, wrong: sess ? sess.wrong : [], challenges: sess ? sess.challenges : {}, newUnlock: null, showSolution: true, achievements: [] };
        go('results'); break;
      }
      case 'forfeit': {
        const r = S.lastResult; if (!r) break;
        const ok = await modal({ title: 'Reveal the solution?', body: '<p>You will see the full explanation. Your next successful solve of this case will earn <b>at most one star</b>.</p>', actions: [{ label: 'Keep it sealed', value: false, cls: 'ghost' }, { label: 'Reveal', value: true, cls: 'danger' }] });
        if (!ok) break;
        if (!isCompleted(r.caseId)) level(r.caseId).forfeit = true;
        r.showSolution = true; r.achievements = []; persist(); go('results', {}, { replace: true, instant: true }); break;
      }
      case 'reset': {
        const ok = await modal({ title: 'Reset all progress?', body: '<p>This permanently erases every solved case, statistic, achievement and daily result stored in this browser. It cannot be undone.</p>', actions: [{ label: 'Cancel', value: false, cls: 'ghost' }, { label: 'Erase everything', value: true, cls: 'danger' }] });
        if (!ok) break;
        S = freshSave(); S.settings.seenIntro = true; persist(); toast('Casebook wiped clean.'); go('landing'); break;
      }
    }
  });
  document.addEventListener('change', e => {
    if (e.target.matches('[data-act="toggle-sound"]')) { S.settings.sound = e.target.checked; persist(); if (S.settings.sound) SFX.good(); }
    if (e.target.matches('[data-act="volume"]')) { persist(); SFX.good(); }
    if (e.target.matches('[data-act="toggle-music-pref"]')) setMusic(e.target.checked);
    if (e.target.matches('[data-act="toggle-haptics"]')) { S.settings.haptics = e.target.checked; persist(); if (S.settings.haptics) haptic('good'); toast(S.settings.haptics ? 'Vibration on' : 'Vibration off'); }
    if (e.target.matches('[data-act="toggle-hints"]')) { S.settings.hints = e.target.checked; persist(); toast(S.settings.hints ? "Detective's nudges on" : "Detective's nudges off"); }
    if (e.target.matches('.challenge input')) { if (e.target.checked) SFX.select(); else SFX.deselect(); }
  });
  document.addEventListener('input', e => {
    if (e.target.matches('[data-act="volume"]')) { setVolume(+e.target.value / 100); const o = $('#vol-val'); if (o) o.textContent = e.target.value + '%'; }
    if (e.target.id === 'cert-name') {
      S.profile.name = e.target.value.replace(/\s+/g, ' ').slice(0, 40);
      clearTimeout(certTimer); certTimer = setTimeout(() => { persist(); const cv = $('#cert'); if (cv) drawCertificate(cv); }, 250);
    }
  });
  document.addEventListener('keydown', e => {
    if (!caseUI || $('#modal-root').children.length) return;
    if (!e.target || !e.target.matches || e.target.matches('input, textarea')) return;
    if (e.target.matches('.order-item') && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      moveOrder(+e.target.dataset.ch, +e.target.dataset.pos, e.key === 'ArrowUp' ? -1 : 1);
      return;
    }
    const map ={ '1': 'brief', '2': 'suspects', '3': 'evidence', '4': 'analysis', '5': 'accuse' };
    if (map[e.key] && !e.ctrlKey && !e.metaKey && !e.altKey) setTab(map[e.key]);
  });

  /* ====================================================== CASE VALIDATION
     Runs on start-up and reports authoring mistakes in the browser console. */
  function validateCases(list, label) {
    const problems = [], ids = new Set();
    list.forEach(c => {
      const P = m => problems.push(`[${label} #${c.id} "${c.title}"] ${m}`);
      if (ids.has(c.id)) P('duplicate id'); ids.add(c.id);
      ['title', 'tier', 'category', 'scene', 'location', 'time', 'incident', 'story'].forEach(f => { if (!c[f]) P('missing ' + f); });
      const sIds = (c.suspects || []).map(s => s.id), cIds = (c.clues || []).map(x => x.id);
      if (sIds.length < 4 || sIds.length > 5) P(`expected 4–5 suspects, found ${sIds.length}`);
      if (cIds.length < 6 || cIds.length > 10) P(`expected 6–10 clues, found ${cIds.length}`);
      (c.clues || []).forEach(cl => (cl.links || []).forEach(l => { if (!cIds.includes(l)) P(`clue ${cl.id} links to unknown ${l}`); }));
      const sol = c.solution || {};
      if (!sIds.includes(sol.culprit)) P('solution.culprit is not a suspect id');
      if (!(c.motives || [])[sol.motive]) P('solution.motive index invalid');
      if (!(c.methods || [])[sol.method]) P('solution.method index invalid');
      if ((c.motives || []).length < 3 || (c.motives || []).length > 4) P('expected 3–4 motives');
      // Accusation options must not hint at the culprit's gender.
      const GENDERED = /\b(he|she|him|her|his|hers|himself|herself)\b/i;
      (c.motives || []).forEach((m, i) => { if (GENDERED.test(m)) P(`motive ${i} uses a gendered pronoun: "${m}"`); });
      (c.methods || []).forEach((m, i) => { if (GENDERED.test(m)) P(`method ${i} uses a gendered pronoun: "${m}"`); });
      sIds.filter(id => id !== sol.culprit).forEach(id => { if (!(sol.innocent || {})[id]) P(`no innocence explanation for ${id}`); });
      (sol.keyClues || []).forEach(k => { if (!cIds.includes(k)) P(`keyClue ${k} unknown`); });
      (c.challenges || []).forEach((ch, i) => {
        const Q = m => P(`challenge ${i}: ${m}`);
        if (ch.type === 'choice' && !(ch.options || [])[ch.answer]) Q('answer index invalid');
        if (ch.type === 'multi' && (!Array.isArray(ch.answer) || ch.answer.some(a => !(ch.options || [])[a]))) Q('answer indices invalid');
        if (ch.type === 'order' && !(ch.items && ch.items.length > 1)) Q('order needs items');
        if (ch.type === 'match' && (!ch.left || !ch.right || !Array.isArray(ch.answer) || ch.answer.length !== ch.left.length || ch.answer.some(a => !ch.right[a]))) Q('match answer invalid');
        if (!['choice', 'multi', 'order', 'match'].includes(ch.type)) Q('unknown type ' + ch.type);
        if (!ch.insight) Q('missing insight');
      });
    });
    if (problems.length) console.warn(`The Unsolved: ${problems.length} case data issue(s)\n` + problems.join('\n'));
    else console.info(`The Unsolved: ${list.length} ${label} case(s) validated ✔`);
    return problems;
  }
  window.TheUnsolved = { validate: () => validateCases(CASES, 'campaign'), config: CONFIG, dailyNumber, dailyCaseFor, iconKey, icons: Object.keys(ICON), docType };

  /* ================================================================== BOOT */
  function boot() {
    if (!CASES.length) { app.innerHTML = '<section class="view"><h2>No cases found</h2><p>cases.js did not load.</p></section>'; return; }
    validateCases(CASES, 'campaign');
    const mb = $('#music-btn');
    if (mb) { mb.classList.toggle('on', !!S.settings.music); mb.setAttribute('aria-pressed', !!S.settings.music); mb.innerHTML = ico(S.settings.music ? 'music' : 'musicOff'); }
    if (DAILY_POOL !== CASES) validateCases(DAILY_POOL, 'daily');
    const st = history.state;
    if (st && VIEWS[st.view] && st.view !== 'landing') go(st.view, st.params || {}, { replace: true, instant: true });
    else go('landing', {}, { replace: true, instant: true });
    if (pendingNotice) setTimeout(() => toast(pendingNotice, 'bad'), 400);
    if (!S.settings.seenIntro) { S.settings.seenIntro = true; persist(); setTimeout(howTo, 700); }
    const fresh = checkAchievements(); if (fresh.length) persist();
  }
  boot();
})();
