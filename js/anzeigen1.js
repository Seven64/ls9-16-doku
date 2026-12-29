/* Displaybildschirme, Teil 1: Kanalansicht, Sends, Patch, EQ, Dynamik, Library, Tastatur */
'use strict';

/* Näherungsweise EQ-Kurve aus Bändern [{f,g,q,t}] ; t: 'ls','hs','lpf','hpf' */
function eqKurve(bd, x, y, w, h, ein = true, hpf) {
  const lg = f => Math.log10(f / 20) / 3; let pts = [];
  for (let i = 0; i <= 48; i++) {
    const u = i / 48; let g = 0;
    bd.forEach(b => {
      const d = (u - lg(b.f)) * 3;
      if (b.t === 'ls') g += b.g / (1 + Math.exp(d * 7)); else if (b.t === 'hs') g += b.g / (1 + Math.exp(-d * 7));
      else if (b.t === 'lpf') g += d > 0 ? -d * 40 : 0; else if (b.t === 'hpf') g += d < 0 ? d * 40 : 0;
      else g += b.g * Math.exp(-d * d * (4 + 10 * (b.q || .7)));
    });
    if (hpf) { const d = (u - lg(hpf)) * 3; if (d < 0) g += d * 40; }
    pts.push([x + u * w, y + h / 2 - Math.max(-18, Math.min(18, g)) / 18 * h / 2]);
  }
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  let s = R(x, y, w, h, '#050505', '#888', 1, 0);
  for (let i = 1; i < 4; i++) s += L(x, y + h * i / 4, x + w, y + h * i / 4, '#444'); for (let i = 1; i < 6; i++) s += L(x + w * i / 6, y, x + w * i / 6, y + h, '#444');
  return s + (ein ? `<path d="${d}L${x + w} ${y + h / 2}L${x} ${y + h / 2}Z" fill="#5fbf4a" opacity=".75"/>` : '') + `<path d="${d}" fill="none" stroke="${ein ? '#8df07a' : '#777'}" stroke-width="2"/>`;
}
const EQ0 = [{ f: 125, g: 0, q: .7 }, { f: 1000, g: 0, q: .7 }, { f: 4000, g: 0, q: .7 }, { f: 10000, g: 0, q: .7 }];
const hz = f => f >= 1000 ? (f / 1000).toFixed(f >= 10000 ? 1 : 2) + 'k' : String(f);
const vz = g => (g > 0 ? '+' : '') + g.toFixed(1);
const BUSF = ['#9c2f66', '#9c2f66', '#3c6fc0', '#3c6fc0', '#37a8dc', '#37a8dc', '#8a4a98', '#8a4a98'];

/* ---------- SELECTED CH VIEW ---------- */
function view(o = {}) {
  const ch = o.ch || 'CH 1', ein = /^(CH|STIN)/.test(ch), mtx = /^MTRX/.test(ch), sends = o.sends || {}, pre = o.pre || {};
  let s = kopf(o) + R(2, 46, 157, 376, '#2b3c66', '#fff') + chip(o, 'send', 5, 49, 54, 'SEND') + T(104, 63, ein ? 'To MIX' : mtx ? 'From MIX' : 'To MTRX', 18, '#cfd8ff');
  const n = ein || mtx ? 16 : 8;
  for (let i = 0; i < 16; i++) {
    const x = i % 2 ? 118 : 42, y = 84 + Math.floor(i / 2) * 43.5;
    if (i >= n) { s += C(x, y, 11, 'none', '#7a86b0', 1.5); continue; }
    const l = sends[i + 1] || 0;
    s += dial(o, 'send' + (i + 1), x, y, 11, (o.aus || {})[i + 1] ? '#777' : BUSF[Math.floor(i / 2)], l) + T(x + (i % 2 ? -21 : 21), y + 5, i + 1, 17) + T(x, y + 26, db(l), 16);
    if (ein && pre[i + 1] !== false) s += R(i % 2 ? 133 : 4, y - 7, 24, 13, '#fff', 'none', 0, 1) + T(i % 2 ? 145 : 16, y + 4, 'PRE', 14, '#000');
  }
  /* HA / PATCH */
  s += R(161, 46, 112, 82, '#000', '#fff') + chip(o, ein ? 'ha' : 'patch', 163, 49, ein ? 44 : 62, ein ? 'HA' : 'PATCH');
  const port = o.port || (ein ? 'IN|1' : mtx || /MONO/.test(ch) ? '----' : /^ST/.test(ch) ? 'OMNI|7' : 'OMNI|1');
  s += B(o, 'port', 165, 68, 52, 32, port, 'g', 17);
  if (ein) s += R(165, 106, 26, 16, o.v48 ? '#d22' : '#1d2670', o.v48 ? '#f99' : '#556') + T(178, 119, '48V', 15, o.v48 ? '#fff' : '#889') + R(194, 106, 22, 16, o.ph ? '#e8841e' : '#1d2670', '#556') + T(205, 119, 'ø', 16, o.ph ? '#fff' : '#889') + dial(o, 'gain', 246, 84, 17, '#8d8885', o.gain == null ? .55 : o.gain) + T(246, 120, o.gaint || '-17', 17);
  else s += C(249, 95, 16, 'none', '#3c4cc0', 2);
  /* PAN */
  s += R(161, 130, 112, 80, '#000', '#fff') + chip(o, 'panp', 163, 133, 48, 'PAN');
  if (mtx || ch === 'MONO') s += C(217, 178, 16, 'none', '#3c4cc0', 2);
  else {
    if (!/^ST /.test(ch)) s += o.lcr ? B(o, 'lcr', 166, 156, 50, 19, 'LCR', 'k') + T(191, 196, 'CSR 50', 15) : B(o, 'st', 166, 155, 50, 18, 'ST', o.st === false ? 'd' : 'p') + B(o, 'mono', 166, 180, 50, 18, 'MONO', o.mono ? 'y' : 'd');
    s += T(245, 158, /^ST/.test(ch) ? 'BAL' : 'PAN', 16) + dial(o, 'pan', 245, 178, 16, '#d05a68', o.pan == null ? .5 : o.pan) + T(245, 207, o.pant || 'C', 17);
  }
  /* DYNA 1 */
  s += R(275, 46, 285, 82, '#000', '#fff') + chip(o, 'dyna1', 277, 49, 62, 'DYNA1') + B(o, 'dyna1on', 350, 49, 54, 15, 'ON', o.d1 ? 'w' : 'd', 16) + R(425, 50, 130, 12, '#000', '#aaa') + (o.d1 ? R(427, 52, 40, 4, '#5fbf4a') + R(500, 57, 52, 4, '#e8641e') : '');
  (ein ? [['THRESH', '-26'], ['RANGE', '-56'], ['ATK', '0'], ['HOLD', '2.33m'], ['DECAY', '304m']] : [['THRESH', '-8'], ['RATIO', '2.5:1'], ['ATK', '30'], ['REL', '229m'], ['GAIN', '0.0'], ['KNEE', '2']]).forEach((p, i, a) => {
    const x = 304 + i * (a.length > 5 ? 46 : 54); s += T(x, i ? 78 : 80, p[0], 15) + dial(i ? null : o, 'thr1', x, 97, i ? 11 : 14, i ? '#2c2c2c' : '#77716e', i ? .3 : (o.thr == null ? .5 : o.thr)) + (i ? C(x, 97, 11, 'none', '#ddd') : '') + T(x, 124, i ? p[1] : (o.thrt || p[1]), 16);
  });
  /* DYNA 2 */
  s += R(275, 130, 285, 80, '#000', '#fff') + chip(o, 'dyna2', 277, 133, 62, 'DYNA2');
  if (ein) {
    s += B(o, 'dyna2on', 350, 133, 54, 15, 'ON', o.d2 ? 'w' : 'd', 16) + R(425, 134, 130, 12, '#000', '#aaa');
    [['THRESH', '-8'], ['RATIO', '2.5:1'], ['ATK', '30'], ['REL', '229m'], ['GAIN', '0.0'], ['KNEE', '2']].forEach((p, i) => { const x = 304 + i * 46; s += T(x, i ? 162 : 164, p[0], 15) + dial(null, '', x, 180, i ? 11 : 13, i ? '#2c2c2c' : '#77716e', .4) + (i ? C(x, 180, 11, 'none', '#ddd') : '') + T(x, 206, p[1], 16); });
  } else s += C(304, 178, 16, 'none', '#3c4cc0', 2) + R(425, 134, 130, 14, 'none', '#aaa');
  /* EQ */
  const eq = o.eq || EQ0, on = o.eqon !== false;
  s += R(161, 212, 267, 210, '#000', '#fff') + chip(o, 'eq', 163, 215, 48, 'EQ') + B(o, 'eqon', 166, 235, 54, 15, 'ON', on ? 'w' : 'd', 16) + eqKurve(eq, 235, 214, 191, 54, on, o.hpfon ? (o.hpf || 80) : 0);
  s += R(163, 270, 58, 150, '#241c38') + (ein ? dial(o, 'hpf', 192, 330, 14, '#8fc7c2', .35) + T(192, 362, (o.hpf || 80).toFixed(1), 17) + B(o, 'hpfon', 168, 374, 48, 16, 'HPF', o.hpfon ? 'w' : 'd', 16) : C(192, 348, 15, 'none', '#3c4cc0', 2));
  s += R(222, 270, 14, 150, '#3a2c66') + T(229, 303, 'Q', 17) + T(229, 345, 'F', 17) + T(229, 391, 'G', 17);
  ['LOW', 'L-MID', 'H-MID', 'HIGH'].forEach((l, i) => {
    const x = 260 + i * 47, e = eq[i], akt = (o.band == null ? 3 : o.band) === i, lp = e.t === 'lpf' || e.t === 'hpf';
    if (akt) s += R(x - 23, 270, 46, 14, '#9fe0e0') + R(x - 23, 270, 46, 150, 'none', '#9fe0e0');
    s += T(x, 282, l, 16, akt ? '#000' : '#fff') + dial(o, 'q' + i, x, 298, 12, '#3c9a94', .6) + T(x, 325, e.t === 'lpf' ? 'LPF' : e.t === 'hpf' ? 'HPF' : e.t ? 'SHELF' : (e.q || .7).toFixed(2), 16, e.t ? '#ffd21f' : '#fff');
    s += dial(o, 'f' + i, x, 340, 12, '#3c9a94', Math.log10(e.f / 20) / 3) + T(x, 366, hz(e.f), 17) + dial(o, 'g' + i, x, 386, 15, '#3c9a94', .5 + (e.g || 0) / 36) + T(x, 416, lp ? 'ON' : vz(e.g || 0), 17);
  });
  /* INSERT, SAFE, DIRECT, FADER, MUTE */
  s += R(430, 212, 64, 36, '#000', '#fff') + chip(o, 'insert', 432, 214, 60, 'INSERT', 14) + B(o, 'inson', 436, 231, 52, 13, 'ON', o.ins ? 'w' : 'd', 15);
  s += R(496, 212, 64, 36, '#000', '#fff') + chip(o, 'safe', 498, 214, 60, 'SAFE', 14) + B(o, 'safeon', 502, 231, 52, 13, 'ON', o.safe ? 'w' : 'd', 15);
  s += R(430, 250, 64, 34, '#000', '#fff') + (ein ? chip(o, 'direct', 432, 252, 60, 'DIRECT', 14) + B(o, 'diron', 436, 268, 52, 13, 'ON', o.dir ? 'w' : 'd', 15) : T(462, 272, 'DIRECT', 15, '#667'));
  s += R(430, 286, 64, 136, '#000', '#fff'); const fl = o.fader == null ? .75 : o.fader, fy = 384 - fl * 88;
  s += R(451, 293, 5, 92, '#222', '#999') + ['10', '0', '-10', '-30', '-∞'].map((v, i) => T(480, 299 + i * 21.5, v, 15)).join(''); merke(o, 'fader', 440, fy - 5, 27, 11);
  s += R(440, fy - 5, 27, 11, '#fff', '#000') + R(437, 389, 50, 14, '#000', '#aaa') + T(462, 401, db(fl), 16) + B(o, 'chon', 436, 406, 52, 13, 'ON', o.on === false ? 'd' : 'w', 15);
  s += R(496, 250, 64, 172, '#000', '#fff') + chip(o, 'mute', 498, 253, 60, 'MUTE', 14) + (o.msafe ? R(500, 270, 56, 12, '#5fbf4a') + T(528, 281, 'SAFE', 14, '#052') : '');
  for (let i = 0; i < 8; i++) s += B(o, 'mute' + (i + 1), 506, 284 + i * 17, 44, 14, i + 1, (o.mutes || []).includes(i + 1) ? 'r' : 'x', 15);
  return voll(o, s);
}

/* ---------- 8-Kanal-Fenster ---------- */
const KANAL8 = (art, i) => art === 'in' ? ['CH ' + (i + 1), 'ch ' + (i + 1)] : art === 'mix' ? ['MIX ' + (i + 1), 'MX ' + (i + 1)] : ['MTRX' + (i + 1), 'MT ' + (i + 1)];
function kopf8(o, art, y = 21, sel = 0) {
  let s = ''; for (let i = 0; i < 8; i++) { const [a, b2] = KANAL8(art, i), x = 3 + i * 58, on = i === sel; s += R(x, y, 57, 15, on ? '#fff' : '#111') + T(x + 28, y + 12, a, 16, on ? '#000' : '#fff') + R(x, y + 15, 57, 15, art === 'in' ? '#2b36a8' : '#d9622b') + T(x + 28, y + 27, b2, 16) + (i ? L(x - .5, y, x - .5, 218, '#9a9492') : ''); }
  return s;
}
/* SEND [to MIX n] mit CH 1–8 oder SEND [from X] mit MTRX1–8 */
function sendFenster(o) {
  const zu = o.art !== 'from', K = o.k || {}; let c = '', dy = zu ? 36 : 0;
  if (zu) c += B(o, 'allpre', 300, 4, 66, 16, 'ALL PRE', 'g') + B(o, 'allpost', 370, 4, 72, 16, 'ALL POST', 'g') + R(130, 23, 214, 32, '#1c1a19') + T(178, 45, '↑ SEND TO', 17) + R(228, 25, 112, 28, '#c8603a') + T(233, 37, 'MIX ' + (o.nr || 1), 16, '#fff', 'start') + T(233, 50, 'MX ' + (o.nr || 1), 17, '#fff', 'start');
  c += kopf8(o, zu ? 'in' : 'mtx', 21 + dy);
  for (let i = 0; i < 8; i++) {
    const x = 3 + i * 58, k = { pre: true, on: true, l: 0, ...(K.alle || {}), ...(K[i + 1] || {}) }, y = 57 + dy;
    c += B(o, i ? '' : 'pre', x + 8, y, 40, 17, 'PRE', k.pre ? 'k' : 'd', 16);
    if (o.fixed) { c += B(o, i ? '' : 'on', x + 8, y + 28, 40, 24, 'ON', k.on ? 'w' : 'd'); continue; }
    c += B(o, i ? '' : 'on', x + 8, y + 23, 40, 19, 'ON', k.on ? 'w' : 'd') + T(x + 28, y + (zu ? 66 : 114), 'LEVEL', 16) + dial(o, i ? '' : 'level', x + 28, y + (zu ? 88 : 135), 15, k.on ? '#a0306a' : '#777', k.l) + T(x + 28, y + (zu ? 116 : 161), db(k.l), 16);
  }
  if (!zu) c += R(130, 224, 214, 38, '#1c1a19') + T(178, 248, '↑ SEND FROM', 16) + R(228, 227, 112, 32, '#c8603a') + T(233, 241, o.von || 'MIX 1', 17, '#fff', 'start') + T(233, 256, o.vonn || 'MX 1', 18, '#fff', 'start');
  c += B(o, 'close', 205, 267, 60, 17, 'CLOSE', 'c');
  return pop(o, view({ ch: zu ? 'CH 1' : (o.von || 'MIX 1') }), 12, 56, 1.15, 470, 290, zu ? `SEND [to MIX ${o.nr || 1}]` : `SEND [from ${o.von || 'MIX 1'}]`, 'grau', c);
}
/* HA / PATCH */
function haPatch(o) {
  const ein = o.art !== 'out'; let c = kopf8(o, ein ? 'in' : (o.gr || 'mix'), 21, o.sel || 0), K = o.k || {};
  for (let i = 0; i < 8; i++) {
    const x = 3 + i * 58, k = { p: ein ? 'IN|' + (i + 1) : o.gr === 'mtx' ? '----' : 'OMNI|' + (i + 1), v: 0, g: .5, gt: '+10', ph: 0, ...(K[i + 1] || {}) };
    c += B(o, i ? '' : 'port', x + 5, 55, 46, 32, k.p, 'g', 17);
    if (ein) c += B(o, i ? '' : 'v48', x + 7, 94, 42, 18, '+48V', k.v ? 'r' : 'd') + T(x + 28, 132, 'GAIN', 16) + dial(o, i ? '' : 'gain', x + 24, 154, 15, '#8d8885', k.g) + meter(x + 45, 126, 8, 46, i ? 0 : (o.pegel || 0)) + T(x + 28, 184, k.gt, 17) + B(o, i ? '' : 'ph', x + 9, 192, 38, 18, 'ø', k.ph ? 'o' : 'd');
  }
  c += B(o, 'close', 205, 226, 60, 17, 'CLOSE', 'c');
  return pop(o, view({ ch: ein ? 'CH 1' : o.gr === 'mtx' ? 'MTRX1' : 'MIX 1' }), 12, 70, 1.15, 470, 250, 'HA / PATCH', 'grau', c);
}
/* TO STEREO / MONO */
function zuStereo(o) {
  let c = kopf8(o, 'in'), K = o.k || {};
  for (let i = 0; i < 8; i++) {
    const x = 3 + i * 58, k = { lcr: 0, st: 1, mono: 0, pan: .5, pt: 'C', csr: 50, ...(K[i + 1] || {}) };
    c += T(x + 14, 64, '◆', 11, k.lcr ? '#333' : '#5fe04a') + T(x + 36, 65, 'ST', 15) + T(x + 14, 77, '◆', 11, k.lcr ? '#5fe04a' : '#333') + T(x + 36, 78, 'LCR', 15) + B(o, i ? '' : 'mode', x + 6, 82, 45, 17, 'MODE', 'g');
    c += k.lcr ? B(o, i ? '' : 'lcr', x + 8, 106, 42, 18, 'LCR', k.st ? 'k' : 'd') + dial(o, i ? '' : 'csr', x + 16, 140, 10, '#8d8885', k.csr / 100) + T(x + 40, 138, 'CSR', 14) + T(x + 40, 150, k.csr, 15)
      : B(o, i ? '' : 'st', x + 8, 106, 42, 18, 'ST', k.st ? 'p' : 'd') + B(o, i ? '' : 'mono', x + 8, 131, 42, 18, 'MONO', k.mono ? 'y' : 'd');
    c += T(x + 28, 172, 'PAN', 16) + dial(o, i ? '' : 'pan', x + 28, 190, 14, '#d05a68', k.pan) + T(x + 28, 217, k.pt, 16);
  }
  c += B(o, 'close', 205, 228, 60, 17, 'CLOSE', 'c');
  return pop(o, view({}), 12, 70, 1.15, 470, 252, 'TO STEREO / MONO', 'grau', c);
}
/* INSERT und DIRECT OUT */
function kette(akt) {
  let s = R(8, 24, 454, 30, '#4c4846', '#999') + L(14, 39, 456, 39, '#aaa', 2);
  [['HPF', 60], ['ATT', 150], ['EQ', 195], ['DYNA1', 245], ['DYNA2', 305], ['FADER', 380], ['ON', 430]].forEach(a => s += R(a[1] - 20, 31, 40, 16, '#222', '#aaa') + TF(a[1], 44, a[0], 40, 15));
  return s + `<path d="M${akt - 6} 24h12l-6 9z" fill="#ffd21f"/>` + `<path d="M${akt - 6} 54h12l-6-9z" fill="#ffd21f"/>`;
}
function einschleifen(o) {
  const ins = o.art !== 'direct', K = o.k || {}, pt = (K[1] || {}).pt || (ins ? 'PRE EQ' : 'PRE HPF'); let c = kette({ 'PRE EQ': 172, 'PRE FADER': 345, 'POST ON': 455, 'PRE HPF': 28 }[pt]) + kopf8(o, 'in', 57);
  for (let i = 0; i < 8; i++) {
    const x = 3 + i * 58, k = { pt: ins ? 'PRE EQ' : 'PRE HPF', a: '----', e: '----', on: 0, l: .75, ...(K[i + 1] || {}) };
    c += B(o, i ? '' : 'punkt', x + 6, 92, 45, 28, k.pt.replace(' ', '|'), 'x', 16);
    if (ins) c += B(o, i ? '' : 'aus', x + 4, 126, 49, 26, k.a, 'g', 16) + B(o, i ? '' : 'on', x + 8, 158, 41, 24, 'ON', k.on ? 'w' : 'd') + B(o, i ? '' : 'ein', x + 4, 188, 49, 26, k.e, 'g', 16);
    else c += B(o, i ? '' : 'on', x + 8, 126, 41, 24, 'ON', k.on ? 'w' : 'd') + B(o, i ? '' : 'aus', x + 4, 156, 49, 24, k.a, 'g', 16) + dial(o, i ? '' : 'level', x + 28, 194, 11, '#8d8885', k.l) + T(x + 28, 218, db(k.l), 15);
  }
  c += B(o, 'close', 205, 228, 60, 17, 'CLOSE', 'c');
  return pop(o, view({}), 12, 66, 1.15, 470, 252, ins ? 'INSERT' : 'DIRECT OUT', 'grau', c);
}
/* Grünes Auswahlfenster für Ports und Kanäle */
function auswahl(o) {
  let c = R(8, 24, 454, 18, '#6d6866') + T(14, 38, o.zeile, 17, '#fff', 'start');
  o.tabs.forEach((t, i) => c += B(o, 'tab' + i, 12 + i * 66, 50, 60, 26, t, i === (o.tab || 0) ? 'w' : 'd', 16));
  c += R(8, 80, 454, 164, '#6d6866', '#cfcac8');
  o.felder.forEach((f, i) => { if (f == null) return; const x = 15 + (i % 8) * 55.4, y = 96 + Math.floor(i / 8) * 38; c += T(x + 25, y - 2, '◆', 9, (o.belegt || []).includes(i) ? '#5fe04a' : '#111') + B(o, 'f' + i, x, y, 50, 26, f, (o.sel || []).includes(i) ? 'k' : 'd', 16); });
  c += B(o, 'close', 205, 250, 60, 17, 'CLOSE', 'c');
  return pop(o, o.basis || view({ ch: o.ch }), 12, 54, 1.15, 470, 274, o.titel, 'gruen', c);
}
const REIHE = (p, a, n) => Array.from({ length: n }, (_, i) => p + '|' + (a + i));
const OMNI = [...REIHE('OMNI', 1, 8), null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, '2TR|OUT L', '2TR|OUT R'];
const outPort = o => auswahl({ titel: 'OUTPUT PORT SELECT', tabs: ['OMNI/|2TR OUT', 'SLOT', 'RACK', 'REC IN'], felder: o.tab === 1 ? REIHE('SLOT', 1, 16) : OMNI, ...o });
const inPort = o => auswahl({ titel: 'INPUT PORT SELECT', tabs: ['IN1-16', 'SLOT', 'RACK', '2TR IN/|PB OUT'], felder: o.tab === 1 ? REIHE('SLOT', 1, 16) : REIHE('IN', 1, 16), ...o });

/* PATCH / NAME */
const TAST = [`'1234567890-=\\`, 'qwertyuiop[]', `asdfghjkl;'`, 'zxcvbnm,./'];
function tastenfeld(o, y, farbe = 'g') {
  let c = ''; ['COPY', 'PASTE', 'CLEAR', '←', '→', 'INS', 'DEL', 'BS'].forEach((l, i) => c += B(o, 'k' + l, 14 + i * 56, y, 50, 19, l, 'c', 16));
  TAST.forEach((z, j) => [...z].forEach((k, i) => c += B(o, 'k' + k, 14 + i * 32 + j * 9, y + 25 + j * 27, 28, 23, k, farbe, 19)));
  return c + B(o, 'kshift', 14, y + 135, 88, 20, 'SHIFT LOCK', 'c', 16) + B(o, 'kspace', 130, y + 135, 200, 20, 'SPACE', farbe, 17);
}
function patchName(o) {
  const ch = o.ch || 'MIX 1', ein = /^CH/.test(ch), lang = ch.replace('MTRX', 'MATRIX '); let c = '';
  c += R(133, 26, 53, 44, o.farbe || (ein ? '#2b36a8' : '#d9622b')); merke(o, 'symbol', 133, 26, 53, 44); c += mikro(160, 47);
  c += T(197, 39, lang, 18, '#fff', 'start') + feld(o, 'name', 197, 46, 146, 23, (o.name || KNAME(ch)) + '|', '#fff', 'start') + T(362, 54, '▶', 20) + R(380, 24, 82, 46, '#2a2624', '#fff') + T(421, 39, 'PATCH', 17) + B(o, 'port', 384, 46, 74, 19, (o.port || '----').replace('|', ' '), 'g', 17);
  if (o.tast) c += tastenfeld(o, 78);
  else if (o.symbole) { c += T(14, 92, 'ICON SELECT', 17, '#fff', 'start');['#2b36a8', '#d9622b', '#5fbf4a', '#c03a8a', '#8a4a98', '#b89a1c', '#37a8dc', '#777'].forEach((f, i) => { c += R(16 + i * 55, 98, 48, 22, f, o.wahlf === i ? '#fff' : '#333', o.wahlf === i ? 3 : 1); merke(o, 'farbe' + i, 16 + i * 55, 98, 48, 22); });['Vocal', 'Kick', 'Snare', 'Tom', 'HiHat', 'Drum', 'Bass', 'E.Guitar', 'A.Guitar', 'Piano', 'Keys', 'Strings', 'Brass', 'Choir', 'Monitor', 'Main'].forEach((l, i) => c += B(o, 'muster' + i, 16 + (i % 8) * 55, 132 + Math.floor(i / 8) * 34, 48, 26, l, 'c', 16)); }
  else {
    c += T(20, 89, 'PORT SELECT', 17, '#fff', 'start') + T(150, 89, `[${ch.replace(' ', '')}] : ` + (o.port || '----').replace('|', ''), 17, '#fff', 'start');
    (ein ? ['IN1-16', 'SLOT', 'RACK', '2TR IN/|PB OUT'] : ['OMNI/|2TR OUT', 'SLOT', 'RACK', 'REC IN']).forEach((t, i) => c += B(o, 'tab' + i, 15 + i * 72, 96, 62, 26, t, i ? 'd' : 'w', 16));
    c += R(10, 126, 450, 132, 'none', '#cfcac8'); (ein ? REIHE('IN', 1, 16) : OMNI).slice(0, ein ? 16 : 8).forEach((f, i) => c += B(o, 'f' + i, 15 + (i % 8) * 55.5, 138 + Math.floor(i / 8) * 40, 50, 29, f, o.port === f ? 'k' : 'd', 16));
    if (!ein) c += B(o, 'f24', 15, 218, 50, 29, '2TR|OUT L', 'd', 16) + B(o, 'f25', 71, 218, 50, 29, '2TR|OUT R', 'd', 16);
  }
  c += B(o, 'close', 205, 264, 60, 17, 'CLOSE', 'c');
  return pop(o, view({ ch }), 12, 50, 1.15, 470, 288, 'PATCH / NAME', 'grau', c);
}
/* Bildschirmtastatur */
function tastatur(o) {
  let c = R(8, 24, 454, 44, '#2a2624', '#999') + (o.vor ? T(110, 42, o.vort || '', 16) + T(110, 60, o.vor, 19) : '') + T(270, 40, o.label, 17) + feld(o, 'text', 190, 44, 190, 21, (o.wert || '') + '|', '#fff', 'start');
  c += tastenfeld(o, 78) + B(o, 'cancel', 130, 242, 80, 21, o.nein || 'CANCEL', 'c') + B(o, 'ok', 260, 242, 80, 21, o.ja || 'OK', 'c');
  return pop(o, o.basis || view({}), 12, 60, 1.15, 470, 272, o.titel, 'gruen', c);
}
/* Rückfrage */
function dialog(o) {
  let c = frage(28, 60, o.text, o.text2, 290);
  (o.knoepfe || ['CANCEL', 'OK']).forEach((k, i, a) => c += B(o, k.toLowerCase(), 180 - a.length * 50 + i * 100 + 10, 104, 80, 22, k, 'c'));
  return pop(o, o.basis || view({}), 88, 136, 1.1, 360, 140, o.titel, 'gruen', c);
}
/* Werkzeugleiste in der Titelzeile */
const werkzeug = (o, x, puffer) => B(o, 'lib', x, 4, 38, 15, 'LIB', 'g', 15) + B(o, 'def', x + 42, 4, 38, 15, 'DEF', 'g', 15) + B(o, 'copy', x + 84, 4, 42, 15, 'COPY', 'g', 15) + B(o, 'paste', x + 130, 4, 46, 15, 'PASTE', puffer ? 'g' : 'd', 15) + B(o, 'compare', x + 180, 4, 60, 15, 'COMPARE', puffer ? 'g' : 'd', 15);

/* Kleine Filtersymbole im EQ-Fenster */
const filt = (o, n, x, art, an) => B(o, n, x, 166, 22, 14, '', an ? 'k' : 'd') + `<path transform="translate(${x + 3},169)" d="${{ ls: 'M0 1h5l5 6h6', hs: 'M0 7h5l5-6h6', hpf: 'M0 8q4-7 8-7h8', lpf: 'M0 1h8q4 0 8 7' }[art]}" fill="none" stroke="${an ? '#7a1fa0' : '#aaa'}" stroke-width="2"/>`;
/* ATT / HPF / EQ */
function eqFenster(o) {
  const eq = o.eq || EQ0, on = o.eqon !== false, aus = o.aus; let c = werkzeug(o, 200, o.puffer) + R(6, 24, 388, 136, '#111', '#aaa') + B(o, 'type1', 10, 27, 52, 16, 'TYPE I', o.typ === 2 ? 'd' : 'k', 16) + B(o, 'type2', 64, 27, 56, 16, 'TYPE II', o.typ === 2 ? 'k' : 'd', 16) + B(o, 'flat', 330, 27, 56, 16, 'FLAT', 'g', 16);
  c += eqKurve(eq, 30, 48, 358, 96, on, o.hpfon ? (o.hpf || 80) : 0) + ['+20', '+10', '0', '-10', '-20'].map((v, i) => T(18, 54 + i * 23, v, 13)).join('') + T(118, 156, '100', 14) + T(238, 156, '1k', 14) + T(352, 156, '10k', 14);
  eq.forEach((b2, i) => c += C(30 + Math.log10(b2.f / 20) / 3 * 358, 96 - Math.max(-18, Math.min(18, b2.g || 0)) / 18 * 48, 3.5, '#ffd21f'));
  c += R(398, 24, 66, 136, '#111', '#aaa') + T(416, 38, 'IN', 14) + T(446, 38, 'OUT', 14) + meter(410, 44, 12, 110, o.pegel || .5) + meter(440, 44, 12, 110, (o.pegel || .5) * 1.05);
  c += R(6, 164, 70, 100, '#3a3634', '#aaa') + dial(o, 'att', 22, 182, 11, '#d08ac0', o.att == null ? .8 : o.att) + T(54, 178, 'ATT', 15) + T(54, 192, o.attt || '0.0', 16);
  if (!aus) c += dial(o, 'hpf', 22, 210, 11, '#8fc7c2', .35) + T(54, 206, 'FREQ', 15) + T(54, 220, (o.hpf || 80).toFixed(1), 16) + B(o, 'hpfon', 14, 226, 54, 14, 'HPF', o.hpfon ? 'w' : 'd', 15);
  c += B(o, 'eqon', 14, 244, 54, 17, 'ON', on ? 'w' : 'd', 17);
  ['LOW', 'LOW MID', 'HIGH MID', 'HIGH'].forEach((l, i) => {
    const x = 80 + i * 97, e = eq[i], lp = /pf/.test(e.t || ''), a = o.band === i; c += R(x, 164, 94, 100, '#241c38', '#aaa') + (a ? R(x + 2, 166, 40, 13, '#9fe0e0') : '') + TF(x + 22, 177, l, 46, 15, a ? '#000' : '#fff');
    if (i === 0) c += filt(o, 'lshelf', x + 44, 'ls', e.t === 'ls') + (aus ? filt(o, 'lhpf', x + 69, 'hpf', e.t === 'hpf') : '');
    if (i === 3) c += filt(o, 'hshelf', x + 44, 'hs', e.t === 'hs') + filt(o, 'lpf', x + 69, 'lpf', e.t === 'lpf');
    [['Q', e.t ? '' : (e.q || .7).toFixed(2), .6, 'q'], ['F', hz(e.f), Math.log10(e.f / 20) / 3, 'f'], ['G', lp ? 'ON' : vz(e.g || 0), .5 + (e.g || 0) / 36, 'g']].forEach((p, j) => { const y = 193 + j * 26; c += T(x + 8, y + 5, p[0], 15) + (p[1] ? dial(o, p[3] + i, x + 28, y, 11, '#3c9a94', p[2]) : C(x + 28, y, 10, 'none', '#3c4cc0', 2)) + R(x + 45, y - 8, 46, 16, '#000', '#777') + T(x + 68, y + 5, p[1], 16); });
  });
  c += B(o, 'close', 205, 268, 60, 16, 'CLOSE', 'c');
  return pop(o, view({ ch: o.ch }), 12, 56, 1.15, 470, 290, 'ATT / HPF / EQ', 'grau', c);
}
/* DYNAMICS 1/2 */
function dynFenster(o) {
  const nr = o.nr || 1, typen = nr === 1 && !o.aus ? ['GATE', 'DUCKING', 'COMPRESSOR', 'EXPANDER'] : o.aus ? ['COMPRESSOR', 'EXPANDER', 'COMPANDER-H', 'COMPANDER-S'] : ['COMPRESSOR', 'COMPANDER-H', 'COMPANDER-S', 'DE-ESSER'];
  const typ = o.typ || typen[0], th = o.thr == null ? (typ === 'GATE' ? .45 : .7) : o.thr; let c = werkzeug(o, 200, o.puffer) + R(6, 24, 92, 118, '#4c4846', '#aaa');
  typen.forEach((t, i) => c += B(o, 'typ' + i, 10, 29 + i * 28, 84, 23, t, t === typ ? 'k' : 'd', 17));
  c += R(102, 24, 216, 118, '#050505', '#aaa'); for (let i = 1; i < 6; i++) c += L(130 + i * 30, 28, 130 + i * 30, 138, '#333') + L(130, 28 + i * 18, 310, 28 + i * 18, '#333');
  c += ['+10', '0', '-20', '-40', '-60'].map((v, i) => T(116, 36 + i * 25, v, 13)).join(''); const x0 = 130, y0 = 138, W = 180, H = 108, tx = x0 + th * W, ty = y0 - th * H;
  const k = { GATE: `M${tx} ${y0}V${ty}L${x0 + W} ${y0 - H}`, EXPANDER: `M${x0 + th * W * .55} ${y0}L${tx} ${ty}L${x0 + W} ${y0 - H}`, DUCKING: `M${x0} ${y0}L${x0 + W} ${y0 - H}` }[typ] || (typ.startsWith('COMPANDER') ? `M${x0 + 20} ${y0}L${x0 + 50} ${y0 - 34}L${tx} ${ty}L${x0 + W} ${ty - (x0 + W - tx) * .12}` : `M${x0} ${y0}L${tx} ${ty}L${x0 + W} ${ty - (x0 + W - tx) * .24}`);
  c += `<path d="${k}" fill="none" stroke="${o.on === false ? '#777' : '#ffd21f'}" stroke-width="2.5"/>`;
  c += R(322, 24, 142, 118, '#111', '#aaa') + T(345, 38, 'GR', 14) + T(395, 38, 'IN', 14) + T(440, 38, 'OUT', 14) + R(339, 44, 12, 92, '#000', '#555') + R(340, 45, 10, 90 * (o.gr || 0), '#e8641e') + meter(389, 44, 12, 92, o.pegel || .6) + meter(434, 44, 12, 92, (o.pegel || .6) * (1 - (o.gr || 0) * .5));
  c += B(o, 'on', 14, 150, 70, 20, 'ON', o.on === false ? 'd' : 'w') + T(170, 156, 'KEY IN SOURCE', 15) + feld(o, 'key', 104, 160, 132, 18, o.key || 'SELF POST EQ');
  if (/GATE|DUCKING/.test(typ)) c += T(272, 156, 'FILTER', 15) + feld(o, 'filter', 244, 160, 54, 18, o.filter || '----') + dial(o, 'fq', 322, 166, 9, '#8d8885', .5) + T(340, 171, 'Q', 14) + dial(o, 'ff', 364, 166, 9, '#8d8885', .4) + T(386, 171, 'FREQ', 13) + B(o, 'kcue', 408, 150, 54, 28, 'KEY IN|CUE', o.kcue ? 'w' : 'd', 15);
  const ps = { GATE: [['RANGE', '-56'], ['ATTACK', '0'], ['HOLD', '2.33m'], ['DECAY', '304m']], DUCKING: [['RANGE', '-20'], ['ATTACK', '93'], ['HOLD', '1.20S'], ['DECAY', '6.32S']], 'DE-ESSER': [['FREQ', '4.00k'], ['TYPE', 'BPF'], ['Q', '1.0']] }[typ] || [['RATIO', '2.5:1'], ['ATTACK', '30'], ['RELEASE', '229m'], ['OUT GAIN', '0.0'], ['KNEE', '2']];
  c += R(6, 184, 458, 78, '#241c38', '#aaa') + T(46, 200, 'THRESHOLD', 15) + dial(o, 'thr', 46, 220, 15, '#77716e', th) + feld(null, '', 22, 240, 48, 17, o.thrt || (typ === 'GATE' ? '-26' : '-8'));
  ps.forEach((p, i) => { const x = 120 + i * (ps.length > 4 ? 76 : 80); c += T(x, 200, p[0], 15) + dial(o, 'p' + i, x, 220, 13, '#4b505a', [.3, .2, .45, .55, .3][i]) + feld(null, '', x - 28, 240, 56, 17, (o.werte || {})[i] || p[1]); });
  c += B(o, 'close', 205, 267, 60, 16, 'CLOSE', 'c');
  return pop(o, view({ ch: o.ch, d1: 1 }), 12, 56, 1.15, 470, 288, 'DYNAMICS ' + nr, 'grau', c);
}
/* Library-Fenster */
function library(o) {
  let c = R(8, 24, 314, 178, '#2a2624', '#ddd'); const e = o.eintraege || [['000', 'Initial Data', 'R', ''], ['001', 'Monitor01', '', '31BandGEQ'], ['002', 'Monitor02', '', 'Flex15GEQ'], ['003', 'Stage01', '', 'Flex15GEQ'], ['004', ''], ['005', ''], ['006', ''], ['007', '']], w = o.wahl || 0;
  e.forEach((z, i) => { const y = 30 + i * 21, a = i === w; c += T(28, y + 14, z[0], a ? 19 : 16, a ? '#ffd21f' : '#888') + R(48, y, 146, 18, a ? '#b8962a' : '#6d6866', '#999') + T(54, y + 14, z[1], 17, '#fff', 'start') + T(206, y + 14, z[2] || '', 16) + T(268, y + 14, z[3] || '', 15); if (a) merke(o, 'zeile', 48, y, 146, 18); });
  c += B(o, 'store', 46, 208, 62, 19, 'STORE', 'g') + B(o, 'recall', 114, 208, 62, 19, 'RECALL', 'g') + B(o, 'clear', 236, 208, 62, 19, 'CLEAR', 'g') + B(o, 'close', 135, 233, 60, 16, 'CLOSE', 'c');
  return pop(o, o.basis || view({}), 88, 58, 1.2, 330, 254, o.titel || 'GEQ LIBRARY', 'gold', c);
}
