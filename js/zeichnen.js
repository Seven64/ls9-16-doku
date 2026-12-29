/* Zeichenbausteine und Bedienfeld. Alles sind reine Funktionen, die SVG-Text liefern. */
'use strict';

const R = (x, y, w, h, f, s = 'none', sw = 1, r = 2, id = '') =>
  `<rect ${id ? `id="${id}" ` : ''}x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const T = (x, y, s, sz = 18, c = '#fff', a = 'middle') =>
  `<text x="${x}" y="${y}" font-size="${sz}" fill="${c}" text-anchor="${a}">${s}</text>`;
const P = (x, y, s, sz = 12, c = '#dde2e8', a = 'middle') =>
  `<text class="pf" x="${x}" y="${y}" font-size="${sz}" fill="${c}" text-anchor="${a}">${s}</text>`;
const C = (x, y, r, f, s = 'none', sw = 1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const L = (x1, y1, x2, y2, c = '#fff', sw = 1) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${sw}"/>`;

/* Schriftgröße so wählen, dass der Text in die Breite passt (VT323 ist 0,4 em breit). */
const passt = (s, w, max = 18) => Math.max(9, Math.min(max, (w - 5) / (0.405 * Math.max(1, String(s).length))));
const TF = (x, y, s, w, max = 18, c = '#fff', a = 'middle') => T(x, y, s, passt(s, w, max), c, a);

const CURSOR = (x, y, w, h) =>
  `<rect class="cur" x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="6" fill="none" stroke="#e05ce8" stroke-width="4"/>`;

/* Merkt sich die Cursorposition, wenn das Element n gerade angewählt ist. */
function merke(o, n, x, y, w, h) { if (n && o && o.cur === n) o._c = CURSOR(x, y, w, h); }

const STIL = {
  g: ['#8f8a88', '#d5d0ce', '#fff'], d: ['#151515', '#777', '#8d8d8d'], w: ['#fff', '#fff', '#e8641e'],
  k: ['#fff', '#fff', '#000'], c: ['#1c1a19', '#bbb', '#eee'], r: ['#d22', '#f99', '#fff'],
  y: ['#f2d21c', '#fff', '#000'], n: ['#5fbf4a', '#d6f5cc', '#052'], o: ['#d9622b', '#f0b090', '#fff'],
  b: ['#2b3bab', '#8f9ae0', '#fff'], x: ['#000', '#ddd', '#fff'], p: ['#c44b57', '#f0b0b6', '#fff']
};
/* Schaltfläche. "|" im Text trennt zwei Zeilen. */
function B(o, n, x, y, w, h, l, st = 'g', max = 18) {
  merke(o, n, x, y, w, h);
  const [f, e, c] = STIL[st], z = String(l).split('|');
  const lang = z.reduce((a, b) => a.length > b.length ? a : b, '');
  const sz = Math.min(passt(lang, w, max), (h - 1) / z.length * (z.length > 1 ? 1.12 : 1.1));
  const lh = sz * 0.78, y0 = y + h / 2 + sz * 0.29 - (z.length - 1) * lh / 2;
  return R(x, y, w, h, f, e, 1, 3) + z.map((t, i) => T(x + w / 2, +(y0 + i * lh).toFixed(1), t, +sz.toFixed(1), c)).join('');
}
/* Blaue Popup-Schaltfläche mit Dreieck. */
function chip(o, n, x, y, w, l, h = 17) {
  merke(o, n, x, y, w, h);
  return R(x, y, w, h, '#2b3bab', '#8f9ae0') + TF(x + w / 2 + 4, y + h - 3, l, w - 8, 17) + `<path d="M${x + 3} ${y + h / 2 - 3}h7l-3.5 5z" fill="#fff"/>`;
}
/* Drehregler, v = 0..1 */
function dial(o, n, x, y, r, col, v = 0) {
  merke(o, n, x - r, y - r, 2 * r, 2 * r);
  const a = (135 + 270 * v) * Math.PI / 180;
  return C(x, y, r, col) + `<line x1="${(x + Math.cos(a) * r * .2).toFixed(1)}" y1="${(y + Math.sin(a) * r * .2).toFixed(1)}" x2="${(x + Math.cos(a) * r).toFixed(1)}" y2="${(y + Math.sin(a) * r).toFixed(1)}" stroke="#fff" stroke-width="${r > 10 ? 3 : 2}"/>`;
}
/* Wertefeld schwarz */
function feld(o, n, x, y, w, h, l, c = '#fff', a = 'middle') {
  merke(o, n, x, y, w, h);
  return R(x, y, w, h, '#000', '#ddd') + TF(a === 'start' ? x + 6 : x + w / 2, y + h / 2 + 6, l, w, Math.min(20, h * .95), c, a);
}
const db = l => l <= 0 ? '-∞' : Math.abs(l - .75) < .001 ? '0.00' : ((l - .75) * 40).toFixed(1);

/* Pegelanzeige senkrecht */
function meter(x, y, w, h, v) {
  let s = R(x, y, w, h, '#000', '#555', 1, 0); const p = Math.max(0, Math.min(1, v)) * (h - 2);
  const g = Math.min(p, (h - 2) * .62); s += R(x + 1, y + h - 1 - g, w - 2, g, '#5fbf4a', 'none', 0, 0);
  if (p > g) s += R(x + 1, y + h - 1 - p, w - 2, p - g, '#f2d21c', 'none', 0, 0); return s;
}

/* Popup-Fenster über einem Grundbild */
function pop(o, basis, x, y, k, w, h, titel, art, inhalt) {
  const K = { grau: ['#6d6866', '#3a3634', '#fff'], gruen: ['#5f8f62', '#2e5a38', '#fff'], blau: ['#6d6866', '#2b3bab', '#fff'], gold: ['#6d6866', '#e0a81c', '#111'] }[art];
  return basis + `<g transform="translate(${x},${y}) scale(${k})">` + R(0, 0, w, h, K[0], '#fff', 2, 5) + R(3, 3, w - 6, 18, K[1]) +
    T(9, 17, titel, 18, K[2], 'start') + T(w - 12, 17, '✕', 15, K[2]) + inhalt + (o._c || '') + '</g>';
}
const voll = (o, s) => s + (o._c || '');

/* Mikrofonsymbol, Mitte x/y */
const mikro = (x, y) => `<g transform="translate(${x},${y}) rotate(40)" fill="none" stroke="#e9e4ff" stroke-width="2"><circle cx="0" cy="-10" r="6.5" fill="#e9e4ff" fill-opacity=".35"/><path d="M-6-6h12M-4-3l2 17h4l2-17z"/></g>`;
/* Kopfzeile, die auf jedem Bildschirm steht */
const KFARBE = n => /^(CH|STIN)/.test(n) ? '#2b36a8' : '#c8603a';
const KNAME = n => ({ 'ST L': 'ST L', 'ST R': 'ST R', MONO: 'MONO' }[n] || n.replace('CH ', 'ch ').replace('CH', 'ch').replace('MIX', 'MX').replace('MTRX', 'MT ').replace('STIN', 'st'));
function kopf(o = {}) {
  const ch = o.ch || 'CH 1';
  let s = R(0, 0, 564, 424, '#000') + R(0, 0, 132, 43, KFARBE(ch)) + T(5, 17, ch, 20, '#fff', 'start') + TF(5, 38, o.name || KNAME(ch), 88, 26, '#fff', 'start');
  s += mikro(114, 21);
  s += R(134, 0, 266, 43, '#2a2422') + T(182, 35, o.sz || '000', 40) + TF(226, 18, o.szn || 'Initial Data', 172, 23, '#fff', 'start');
  s += o.szr === false ? '' : T(226, 38, 'R', 19, '#fff', 'start');
  s += R(238, 26, 13, 14, '#f2d21c') + T(244.5, 38, 'E', 17, '#000') + B(o, 'user', 300, 24, 98, 18, o.user || 'ADMIN', o.userst || 'g');
  s += R(402, 0, 162, 43, '#3a3432');
  for (let i = 0; i < 4; i++) { const x = 427 + i * 37; s += T(x, 14, 'ST' + (i + 1), 16) + dial(0, 0, x, 29, 11, '#8d8885', o.stin || 0); }
  merke(o, 'kanal', 3, 3, 126, 37); merke(o, 'szene', 150, 4, 60, 34);
  return s;
}
const reiter = l => R(0, 44, 564, 380, '#2a2321', 'none', 0, 0) + R(4, 46, Math.max(90, l.length * 9 + 14), 19, '#5a5452', '#aaa') + T(11, 61, l, 18, '#fff', 'start');
const kasten = (x, y, w, h, t, f = '#3a3331') => R(x, y, w, h, f, '#cfcac8') + (t ? T(x + 8, y + 15, t, 17, '#fff', 'start') : '');
const frage = (x, y, a, b2, w = 400) => C(x, y, 13, '#2e9a3c', '#fff', 1) + T(x, y + 7, '?', 21) + TF(x + 24, y - 1, a, w, 18, '#fff', 'start') + (b2 ? TF(x + 24, y + 14, b2, w, 18, '#fff', 'start') : '');

/* ================= BEDIENFELD LS9-16 ================= */
const TASTE = {};
function btn(id, x, y, w, h) {
  TASTE[id] = [x + w / 2, y + h / 2, Math.max(w, h) / 2 + 8];
  return R(x, y, w, h, '#17191d', '#9aa2ae', 1.3, 3, 'b_' + id) + R(x + w / 2 - 7, y + 4, 14, 4, '#000', 'none', 0, 1, 'l_' + id);
}
function knopf(id, x, y, r) {
  TASTE[id] = [x, y, r + 9];
  return C(x, y, r + 3, '#1c1e22') + C(x, y, r, '#4b505a', '#aab2be', 1.5) + L(x, y, x - r * .6, y + r * .6, '#fff', 2.5);
}
const gruppe = (x, y, w, h, t) => R(x, y, w, h, 'none', '#727a87', 1, 7) + P(x + w / 2, y + 13, t, 12, '#c3cad3');

function bedienfeld() {
  let s = gruppe(10, 6, 136, 206, 'DISPLAY ACCESS');
  [['scene', 'SCENE MEMORY'], ['mon', 'MONITOR'], ['setup', 'SETUP'], ['chjob', 'CHANNEL JOB'], ['rec', 'RECORDER'], ['meter', 'METER'], ['r14', 'RACK 1-4'], ['r58', 'RACK 5-8']].forEach((d, i) => {
    const x = 22 + (i % 2) * 66, y = 24 + Math.floor(i / 2) * 47; s += btn(d[0], x + 8, y, 34, 20) + P(x + 25, y + 32, d[1], 8.6);
  });
  s += gruppe(10, 218, 136, 112, 'LAYER') + btn('l1', 28, 238, 38, 20) + P(47, 271, '1-16') + btn('l17', 92, 238, 38, 20) + P(111, 271, '17-32') + btn('master', 28, 284, 38, 20) + P(47, 317, 'MASTER') + btn('custom', 92, 284, 38, 20) + P(111, 315, 'CUSTOM', 9.5) + P(111, 325, 'FADER', 9.5);
  s += gruppe(152, 6, 102, 324, 'MIX/MATRIX');
  for (let i = 0; i < 16; i++) { const x = 163 + (i % 2) * 46, y = 24 + Math.floor(i / 2) * 37; s += btn('mm' + (i + 1), x, y, 34, 20) + P(x + 17, y + 32, i + 1, 11); }
  s += P(276, 20, 'Bedienfeld LS9-16 (nachgezeichnet)', 12, '#aab2be', 'start') + R(266, 28, 296, 240, '#111317', '#8a929e', 5, 6) + '<g id="mini" transform="translate(280,42) scale(.475)"></g>';
  TASTE.display = [414, 148, 110];
  for (let i = 0; i < 24; i++) for (let j = 0; j < 2; j++) s += R(574 + j * 11, 30 + i * 10, 8, 7, i < 2 ? '#5a2222' : i < 6 ? '#57501c' : '#1d4a2e', 'none', 0, 1);
  s += P(584, 284, 'L   R', 11) + btn('cueclr', 571, 293, 26, 18) + P(584, 321, 'CUE', 9) + P(584, 330, 'CLEAR', 9); TASTE.lr = [584, 150, 60];
  s += gruppe(606, 6, 190, 324, 'SELECTED CHANNEL') + P(642, 32, 'HA GAIN', 10.5) + knopf('ha', 642, 52, 13) + P(642, 82, 'PAN', 10.5) + knopf('pan', 642, 102, 13) + P(642, 132, 'SELECTED SEND', 10.5) + knopf('send', 642, 154, 15) + P(738, 32, 'DYNAMICS 1', 10.5) + knopf('dy1', 738, 66, 14) + P(738, 120, 'DYNAMICS 2', 10.5) + knopf('dy2', 738, 154, 14);
  s += R(660, 178, 128, 146, 'none', '#727a87', 1, 6) + P(672, 192, 'EQ', 11) + knopf('q', 704, 204, 12) + P(704, 229, 'Q', 10) + knopf('freq', 684, 250, 12) + P(690, 275, 'FREQUENCY', 8.5) + knopf('gain', 704, 298, 12) + P(704, 322, 'GAIN', 9.5);
  [['high', 'HIGH'], ['hmid', 'HIGH MID'], ['lmid', 'LOW MID'], ['low', 'LOW']].forEach((e, i) => { s += btn(e[0], 744, 188 + i * 34, 32, 17) + P(759, 215 + i * 34, e[1], 9.5); });
  s += btn('home', 616, 296, 36, 18) + P(634, 323, 'HOME', 10);
  s += btn('dec', 822, 44, 36, 20) + P(840, 39, 'DEC') + btn('inc', 934, 44, 36, 20) + P(952, 39, 'INC') + btn('up', 878, 78, 36, 20) + btn('left', 836, 108, 36, 20) + btn('right', 920, 108, 36, 20) + btn('down', 878, 132, 36, 20) + P(896, 123, '◂ ▴▾ ▸', 12, '#9aa4b1');
  TASTE.cursor = [896, 113, 58]; TASTE.wheel = [896, 228, 66];
  s += C(896, 228, 60, '#1c1e22', '#aab2be', 2) + C(896, 228, 50, '#31353d') + C(896, 194, 12, '#15171b', '#666e7a', 1.5).replace('<circle', '<circle id="dimple"') + btn('enter', 806, 292, 40, 20) + P(826, 325, 'ENTER', 11);
  s += R(984, 60, 12, 44, '#0a0b0d', '#aab2be', 1.5, 2) + P(978, 54, 'USB', 10); TASTE.usb = [990, 82, 26];
  for (let i = 0; i < 17; i++) {
    const st = i === 16, x = st ? 820 : 14 + i * 49, n = st ? 'st' : i + 1;
    s += btn('sel' + n, x + 8, 346, 30, 17) + P(x + 23, 374, 'SEL', 9.5) + btn('cue' + n, x + 8, 380, 30, 15) + P(x + 23, 405, 'CUE', 9.5);
    for (let k = 0; k < 6; k++) s += `<rect id="v${n}_${k}" x="${x + 14}" y="${411 + k * 6}" width="8" height="4" rx="1" fill="#1d3a28"/>` + P(x + 31, 415 + k * 6, ['0', '-6', '-12', '-18', '-30', '-60'][k], 6.5, '#9aa2ae');
    s += btn('on' + n, x + 8, 452, 30, 19) + P(x + 23, 482, 'ON', 10) + R(x + 21, 490, 4, 112, '#050608');
    for (let k = 0; k < 6; k++) s += R(x + 8, 498 + k * 19, 9, 1, '#8a929e') + R(x + 29, 498 + k * 19, 9, 1, '#8a929e');
    s += `<g id="f${n}">` + R(x + 11, 0, 24, 30, st ? '#c85050' : '#2a2d33', '#e6e9ee', 1.2, 3) + R(x + 11, 13, 24, 4, '#fff') + '</g>';
    s += R(x + 3, 610, 40, 22, '#f2f4f6', 'none', 0, 2) + `<text class="pf" id="n${n}" x="${x + 23}" y="625" font-size="12" fill="#111" text-anchor="middle">${st ? 'STEREO' : 'CH ' + n}</text>`;
    TASTE['fader' + n] = [x + 23, 545, 34];
  }
  s += gruppe(874, 336, 120, 112, 'ST IN') + gruppe(874, 452, 120, 184, 'USER DEFINED KEYS');
  for (let j = 0; j < 2; j++) {
    const x = 888 + j * 56, n = 'si' + (j + 1);
    s += btn('sel' + n, x, 354, 32, 15) + P(x + 16, 378, 'SEL', 8.5) + btn('on' + n, x, 382, 32, 15) + P(x + 16, 406, 'ON', 8.5) + knopf('enc' + n, x + 16, 424, 9) + P(x + 16, 445, 'ST IN ' + (j + 1), 8);
    for (let k = 0; k < 6; k++) { const nr = k * 2 + j + 1; s += btn('ud' + nr, x, 470 + k * 27, 32, 15) + P(x + 16, 493 + k * 27, nr, 8.5); }
  }
  return s + '<g id="ring2" opacity="0"><circle r="20" fill="none" stroke="#ffb224" stroke-width="4.5"/></g><circle id="ring" r="20" fill="none" stroke="#ffb224" stroke-width="4.5"/><path id="hand" d="M0 0 L0 30 L8 23 L13 36 L20 33 L15 21 L26 20 Z" fill="#fff" stroke="#000" stroke-width="2"/>';
}
const TNAME = {
  scene: '[SCENE MEMORY]', mon: '[MONITOR]', setup: '[SETUP]', chjob: '[CHANNEL JOB]', rec: '[RECORDER]', meter: '[METER]', r14: '[RACK 1-4]', r58: '[RACK 5-8]',
  l1: 'LAYER [1-16]', l17: 'LAYER [17-32]', master: 'LAYER [MASTER]', custom: 'LAYER [CUSTOM FADER]', display: 'Display', lr: 'Stereo-Pegelanzeige', cueclr: 'CUE [CLEAR]',
  ha: 'Regler [HA GAIN]', pan: 'Regler [PAN]', send: 'Regler [SELECTED SEND]', dy1: 'Regler [DYNAMICS 1]', dy2: 'Regler [DYNAMICS 2]', q: 'EQ-Regler [Q]', freq: 'EQ-Regler [FREQUENCY]', gain: 'EQ-Regler [GAIN]',
  high: 'EQ [HIGH]', hmid: 'EQ [HIGH MID]', lmid: 'EQ [LOW MID]', low: 'EQ [LOW]', home: '[HOME]', dec: '[DEC]', inc: '[INC]', cursor: 'Cursor-Tasten', wheel: 'Wählrad', enter: '[ENTER]', usb: 'USB-Anschluss',
  up: 'Cursor hoch', down: 'Cursor runter', left: 'Cursor links', right: 'Cursor rechts'
};
function tname(k) {
  if (TNAME[k]) return TNAME[k];
  const m = k.match(/^(sel|cue|on|fader|enc|mm|ud)(.*)$/); if (!m) return k;
  const z = m[2] === 'st' ? 'STEREO' : m[2].replace(/^si/, 'ST IN ');
  return { sel: `[SEL] ${z}`, cue: `[CUE] ${z}`, on: `[ON] ${z}`, fader: `Fader ${z}`, enc: `Regler ${z}`, mm: `MIX/MATRIX [${z}]`, ud: `USER DEFINED [${z}]` }[m[1]];
}
