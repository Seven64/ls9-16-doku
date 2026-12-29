/* Displaybildschirme, Teil 2: Channel Job, Szenen, Monitor, Meter, Recorder, Racks */
'use strict';

/* Kanalübersicht mit kleinen Fadern; m = {'CH1':farbe,...}, rahmen = 'CH1' */
function kanalraster(x, y, m = {}, rahmen, kb = 62, nurEin) {
  const Z = [[['CH', 1], ['CH', 9], ['STIN', 1, 4]], [['CH', 17], ['CH', 25], ['STIN', 5, 4]], [['MIX', 1], ['MIX', 9], ['MT', 1], ['ST', 1, 3]]];
  const kopfz = { CH: a => `CH${a}-${a + 7}`, STIN: a => a === 1 ? 'STIN1/2' : 'STIN3/4', MIX: a => `MIX${a}-${a + 7}`, MT: () => 'MTRX1-8', ST: () => 'ST/MONO' };
  let s = '';
  Z.slice(0, nurEin ? 2 : 3).forEach((z, j) => z.forEach((c, i) => {
    const px = x + i * kb, py = y + j * 30, n = c[2] || 8; s += R(px, py, kb - 2, 28, '#0a0a0a', '#888') + TF(px + kb / 2, py + 11, kopfz[c[0]](c[1]), kb - 4, 14);
    for (let k = 0; k < n; k++) { const id = c[0] + (c[1] + k), f = m[id]; s += R(px + 4 + k * (kb - 8) / 8, py + 15, 4, 11, f || '#3a3a3a') + (rahmen === id ? R(px + 2 + k * (kb - 8) / 8, py + 13, 8, 15, 'none', '#fff', 1.5) : ''); }
  }));
  return s;
}
const reihe = (p, von, bis, f) => { const m = {}; for (let i = von; i <= bis; i++) m[p + i] = f; return m; };

function muteGruppe(o) {
  const g = o.g || 1, M = o.master || []; let s = kopf(o) + reiter('MUTE GROUP') + frage(28, 88, 'Choose MUTE GROUP number', 'and press SEL of member CHs.');
  s += R(110, 112, 390, 120, '#6d6866', '#ddd') + kanalraster(120, 122, o.m, o.rahmen) + B(o, 'clearall', 436, 190, 54, 30, 'CLEAR|ALL', 'g', 16);
  s += T(68, 254, 'MUTE', 17) + T(68, 268, 'GROUP', 17); for (let i = 1; i <= 8; i++) s += B(o, 'g' + i, 104 + (i - 1) * 42, 242, 38, 28, i, !o.safe && g === i ? 'k' : 'd', 18);
  s += B(o, 'safe', 446, 242, 54, 28, 'SAFE', o.safe ? 'n' : 'd') + R(20, 292, 524, 110, '#6a1a1e', '#c66') + T(60, 316, 'MUTE GROUP MASTER', 19, '#fff', 'start');
  for (let i = 1; i <= 8; i++) s += B(o, 'm' + i, 76 + (i - 1) * 52, 334, 46, 44, i, M.includes(i) ? 'r' : 'd', 22); return voll(o, s);
}
function kanalLink(o) {
  const L2 = o.par || [], S2 = o.send || []; let s = kopf(o) + reiter('CH LINK') + frage(28, 88, 'Hold down SEL or ENTER, and press other SELs', 'after choosing PARAMETERs to link.', 480);
  s += R(110, 112, 340, 118, '#6d6866', '#ddd') + kanalraster(166, 138, o.m, o.rahmen || 'CH1', 76, true) + T(46, 252, 'LINK PARAMETER', 17, '#fff', 'start');
  ['HA', 'EQ', 'DYNA|1', 'DYNA|2', 'MIX|ON', 'MIX|SEND', 'FADER', 'CH ON'].forEach((p, i) => s += B(o, 'p' + i, 46 + i * 59, 260, 54, 36, p, L2.includes(i) ? 'k' : 'd', 18));
  s += R(12, 308, 540, 108, '#111', '#aaa') + T(282, 324, 'SEND PARAMETER', 17) + T(20, 336, 'TO MIX', 16, '#fff', 'start'); for (let i = 1; i <= 16; i++) s += B(o, 's' + i, 24 + ((i - 1) % 8) * 65, 342 + Math.floor((i - 1) / 8) * 34, 58, 28, i, S2.includes(i) ? 'o' : 'g', 19);
  return voll(o, s);
}
/* CH COPY / MOVE / CLEAR */
function kanalJob(o) {
  const a = o.art, tit = { copy: 'CH COPY', move: 'CH MOVE', clear: 'CH CLEAR' }[a]; let s = kopf(o) + reiter(tit);
  if (a === 'clear') return voll(o, s + frage(28, 92, 'Select TARGET CHs with SEL', 'and press CLEAR button.') + R(30, 130, 440, 150, '#6d6866', '#ddd') + kanalraster(50, 150, o.m, o.rahmen, 76) + B(o, 'clearall', 400, 236, 60, 34, 'CLEAR|ALL', 'g') + B(o, 'los', 476, 236, 74, 40, 'CLEAR', 'g', 20));
  s += frage(28, 88, `Select SOURCE CH and DESTINATION CH${a === 'copy' ? 's' : ''} with SEL`, `and press ${a.toUpperCase()} button.`, 480);
  s += T(16, 124, 'SOURCE CH', 17, '#fff', 'start') + R(14, 128, 440, 122, '#6d6866', o.ziel ? '#999' : '#ffd21f', o.ziel ? 1 : 2) + kanalraster(26, 144, o.q, null, 78) + B(o, 'csrc', 386, 212, 62, 32, 'CLEAR|SOURCE', 'g', 16);
  s += T(16, 268, a === 'copy' ? 'DESTINATION CHs (Multiple Selection)' : 'DESTINATION CH', 17, '#fff', 'start') + R(14, 272, 440, 122, '#6d6866', o.ziel ? '#ffd21f' : '#999', o.ziel ? 2 : 1) + kanalraster(26, 288, o.z, null, 78) + B(o, 'cdst', 386, 356, 62, 32, 'CLEAR|DEST', 'g', 16);
  if (a === 'copy') s += R(464, 128, 92, 110, '#6d6866', '#999') + T(510, 146, 'COPY', 17) + T(510, 160, 'TARGET', 17) + B(o, 'modul', 470, 170, 80, 28, 'MODULE|PARAM', o.mix ? 'w' : 'd', 16) + B(o, 'with', 470, 204, 80, 28, 'WITH|MIX SEND', o.with ? 'w' : 'd', 16);
  return voll(o, s + B(o, 'los', 474, 350, 74, 40, a.toUpperCase(), 'g', 20));
}
function recallSafe(o) {
  const ch = o.ch || 'CH 1', P2 = /^(CH|STIN)/.test(ch) ? ['ALL', 'HA', 'EQ', 'DYNA|1', 'DYNA|2', 'MIX|ON', 'MIX|SEND', 'FADER', 'CH ON'] : /^MIX/.test(ch) ? ['ALL', 'EQ', 'DYNA|1', 'MTRX|ON', 'MTRX|SEND', 'FADER', 'CH ON', 'WITH|MIX SEND'] : ['ALL', 'EQ', 'DYNA|1', 'MTRX|ON', 'MTRX|SEND', 'FADER', 'CH ON'];
  let s = kopf(o) + reiter('RECALL SAFE') + B(o, 'clearall', 458, 48, 92, 17, 'CLEAR ALL', 'g', 16) + frage(28, 88, 'Press SEL to select TARGET CH', 'and choose parameters for RECALL SAFE.');
  s += R(20, 114, 360, 118, '#6d6866', '#ddd') + kanalraster(28, 124, o.m, o.rahmen || 'CH1', 70) + B(o, 'setbysel', 318, 186, 54, 38, 'SET BY|SEL', o.sbs ? 'n' : 'd', 16);
  s += kasten(392, 114, 160, 118, '', '#6d6866') + T(472, 129, 'GLOBAL', 16); ['INPUT|PATCH', 'INPUT|NAME', 'OUTPUT|PATCH', 'OUTPUT|NAME'].forEach((l, i) => s += B(o, 'gl' + i, 398 + (i % 2) * 76, 134 + Math.floor(i / 2) * 25, 71, 23, l, (o.gl || []).includes(i) ? 'n' : 'd', 14));
  s += T(472, 196, 'RACK', 15); for (let i = 1; i <= 8; i++) s += B(o, 'rack' + i, 398 + ((i - 1) % 4) * 38, 199 + Math.floor((i - 1) / 4) * 16, 34, 14, i, (o.racks || []).includes(i) ? 'n' : 'd', 15);
  s += R(8, 244, 548, 172, '#24331c', '#8fbf7a') + R(16, 254, 120, 42, KFARBE(ch)) + T(22, 271, ch, 19, '#fff', 'start') + T(22, 291, KNAME(ch), 23, '#fff', 'start') + B(o, 'alle', 230, 256, 110, 36, /^(CH|STIN)/.test(ch) ? 'APPLY TO|ALL INPUT' : 'APPLY TO|ALL OUTPUT', o.alle ? 'n' : 'd', 17) + B(o, 'safe', 466, 256, 76, 38, 'SAFE', o.safe ? 'n' : 'd', 21);
  s += T(18, 318, 'SAFE PARAMETER', 17, '#fff', 'start'); const w = 536 / P2.length; P2.forEach((p, i) => s += B(o, 'p' + i, 14 + i * w, 330, w - 5, 48, p, (o.par || [0]).includes(i) ? 'k' : 'd', 18));
  return voll(o, s);
}

/* ---------- SZENEN ---------- */
const SZ = [['000', 'Initial Data', 'R'], ['001', 'Soundcheck', ''], ['002', 'Umbau', ''], ['003', 'Band 1', '🔒'], ['004', 'Band 2', ''], ['005', '--------', ''], ['006', '--------', ''], ['007', '--------', '']];
function szenen(o) {
  const l = o.liste || SZ, w = o.wahl == null ? 1 : o.wahl, seite = o.seite || 'list'; const z = l[w] || l[0];
  let s = kopf({ sz: z[0], szn: z[1], szr: w === 0, ...o }) + reiter({ list: 'SCENE LIST', focus: 'SCENE FOCUS', fade: 'SCENE FADE TIME' }[seite]);
  ['COPY', 'PASTE', 'CLEAR', 'CUT', 'INSERT', 'UNDO'].forEach((t, i) => s += B(o, 'w' + t.toLowerCase(), 118 + i * 74, 68, 66, 18, t, (o.wz || ['COPY', 'CLEAR', 'CUT']).includes(t) ? 'g' : 'd', 16));
  s += R(6, 90, 262, 268, '#1a1414', '#ddd') + B(o, 'sno', 8, 92, 42, 18, 'NO.', o.sort === 'title' ? 'b' : 'o', 17) + B(o, 'stitle', 52, 92, 176, 18, 'TITLE', o.sort === 'title' ? 'o' : 'b', 17) + R(230, 92, 36, 18, '#2b3bab', '#8f9ae0') + T(248, 106, '🔒', 12);
  s += R(272, 90, 286, 268, '#1a1414', '#ddd') + (seite === 'list' ? B(o, 'scomment', 274, 92, 190, 18, o.zeit ? 'TIME STAMP' : 'COMMENT', 'b', 17) + R(466, 92, 90, 18, '#2b3bab', '#8f9ae0') + T(511, 106, 'STATUS', 17) : R(274, 92, 282, 18, '#2b3bab', '#8f9ae0') + T(415, 106, seite === 'focus' ? 'FOCUS' : 'FADE TIME', 17));
  const foc = (y, f, akt, pre) => { let c = B(akt ? o : null, pre + 'all', 280, y - 2, 34, 24, 'ALL', f.all ? 'w' : 'd', 16);['RACK', 'HA', 'IN', 'OUT', 'IN', 'OUT', 'SEND'].forEach((t, i) => c += B(akt ? o : null, pre + i, 320 + i * 33.5, y - 2, 31, 24, t, !f.all && (f.p || []).includes(i) ? 'w' : 'd', 15)); return c; };
  l.forEach((q, i) => {
    const d = i - w; if (Math.abs(d) > 4) return; const y = 214 + d * 27, a = d === 0; if (y < 112 || y > 334) return;
    if (a) s += R(8, y - 2, 258, 27, '#2b3bab') + R(274, y - 2, 282, 27, '#22307a');
    s += T(12, y + 17, q[0], a ? 21 : 17, a ? '#fff' : '#999', 'start') + R(52, y + 1, 174, 20, a ? '#2b3bab' : '#5a5452', a ? '#e33' : '#777', a ? 2 : 1) + TF(58, y + 17, q[1], 168, a ? 20 : 17, '#fff', 'start') + T(248, y + 17, q[2] === '🔒' ? '🔒' : q[2], q[2] === 'R' ? 18 : 12);
    if (a) { merke(o, 'titel', 52, y + 1, 174, 20); merke(o, 'schloss', 234, y + 1, 28, 20); }
    if (seite === 'list') { s += T(280, y + 17, (o.kom || {})[i] || '', 16, '#ccc', 'start'); ((o.status || {})[i] || []).forEach((t, k) => s += R(468 + k * 30, y + 5, 28, 14, { FOCUS: '#37a8dc', FADE: '#f2d21c', PLAY: '#5fbf4a' }[t]) + TF(482 + k * 30, y + 16, t, 30, 13, '#000')); if (a) merke(o, 'kommentar', 278, y, 180, 21); }
    if (seite === 'focus') { const f = (o.fokus || {})[i] || { all: 1 }; s += a ? foc(y, f, true, 'f') : T(290, y + 17, f.all ? 'ALL' : f.p.map(k => ['RACK', 'HA', 'IN', 'OUT', 'IN', 'OUT', 'SEND'][k]).join(' '), 16, '#aaa', 'start'); }
    if (seite === 'fade') { const f = (o.fade || {})[i]; if (a) s += B(o, 'set', 280, y, 54, 21, '▾SET', 'g') + B(o, 'fading', 346, y, 76, 21, 'FADING', f && f.on ? 'y' : 'd'); else if (f && f.on) s += R(352, y + 3, 62, 16, '#f2d21c') + T(383, y + 16, 'FADING', 15, '#000'); s += T(486, y + 17, f ? f.t + 's' : '0.0s', 18, a ? '#fff' : '#aaa'); }
  });
  s += B(o, 'store', 40, 366, 86, 26, 'STORE', 'g', 20) + B(o, 'recall', 140, 366, 86, 26, 'RECALL', 'g', 20) + B(o, 'sundo', 60, 398, 48, 18, 'UNDO', o.undo === 's' ? 'g' : 'd', 16) + B(o, 'rundo', 160, 398, 48, 18, 'UNDO', o.undo === 'r' ? 'g' : 'd', 16);
  if (seite === 'list') s += B(o, 'tcom', 288, 366, 90, 22, 'COMMENT', o.zeit ? 'd' : 'k', 17) + B(o, 'ttime', 382, 366, 100, 22, 'TIME STAMP', o.zeit ? 'k' : 'd', 17);
  else { s += kasten(272, 362, 286, 56, 'CURRENT SETTING', '#5a5452'); s += seite === 'focus' ? foc(388, o.cf || { all: 1 }, true, 'c') : B(o, 'cset', 280, 386, 54, 24, '▾SET', 'g') + B(o, 'cfading', 346, 386, 76, 24, 'FADING', o.cfade ? 'y' : 'd') + T(486, 404, (o.cfade || '0.0') + 's', 19); }
  return voll(o, s);
}
function fadeZeit(o) {
  let c = frage(26, 46, "Press 'SEL' of member CHs to enable", 'FADE TIME function.', 330) + R(10, 76, 360, 130, '#6d6866', '#ddd') + kanalraster(18, 90, o.m, null, 68) + B(o, 'setall', 306, 88, 56, 32, 'SET|ALL', 'g', 16) + B(o, 'clearall', 306, 126, 56, 32, 'CLEAR|ALL', 'g', 16);
  c += R(380, 76, 80, 130, '#2a2624', '#ddd') + T(420, 94, 'FADE', 17) + T(420, 108, 'TIME', 17) + dial(o, 'zeit', 420, 142, 20, '#8d8885', (o.t || 0) / 60) + T(420, 190, (o.t || 0).toFixed(1) + 's', 19) + B(o, 'cancel', 130, 216, 80, 21, 'CANCEL', 'c') + B(o, 'ok', 260, 216, 80, 21, 'OK', 'c');
  return pop(o, szenen({ seite: 'fade', wahl: o.wahl || 1 }), 12, 90, 1.15, 470, 246, 'FADE TIME', 'gruen', c);
}

/* ---------- MONITOR, CUE, TALKBACK, OSCILLATOR ---------- */
function zuweisung(o, y, m) {
  let s = R(8, y, 548, 420 - y, '#1a1716', '#aaa') + T(282, y + 15, 'ASSIGN', 17) + T(16, y + 24, 'MIX', 15, '#fff', 'start'); const A = o.assign || [];
  for (let i = 1; i <= 16; i++) s += B(o, 'mix' + i, 20 + ((i - 1) % 8) * 66, y + 28 + Math.floor((i - 1) / 8) * 25, 61, 21, i, A.includes('mix' + i) ? 'o' : 'g', 18);
  s += T(16, y + 90, 'MATRIX', 15, '#fff', 'start'); for (let i = 1; i <= 8; i++) s += B(o, 'mt' + i, 20 + (i - 1) * 66, y + 93, 61, 21, i, A.includes('mt' + i) ? 'o' : 'g', 18);
  s += T(16, y + 129, 'STEREO/MONO', 15, '#fff', 'start') + (m ? T(182, y + 129, '2TR', 15) + T(248, y + 129, 'INPUT', 15) + T(380, y + 129, 'PLAYBACK', 15) : '');
  (m ? [['stlr', 'L/R', 20], ['mono', 'MONO', 86], ['tr', 'L/R', 152], ['in', '15/16', 218], ['pb', 'OUT', 350]] : [['stl', 'ST L', 20], ['str', 'ST R', 86], ['mono', 'MONO', 218]]).forEach(a => s += B(o, a[0], a[2], y + 133, 61, 21, a[1], A.includes(a[0]) ? 'o' : 'g', 18));
  return s + B(o, 'clearall', 482, y + 126, 61, 28, 'CLEAR|ALL', 'g', 15);
}
function monitor(o) {
  const q = o.quelle || 'ST L/R'; let s = kopf(o) + reiter('MONITOR') + B(o, 'output', 234, 47, 96, 18, 'OUTPUT', o.out ? 'w' : 'd') + B(o, 'plink', 372, 47, 184, 18, 'PHONES LEVEL LINK', o.plink ? 'w' : 'd', 17);
  s += kasten(8, 70, 214, 174, '') + T(115, 86, 'SOURCE SELECT', 17);['ST L/R', 'PLAYBACK|OUT', 'MONO', '2TR L/R', 'LCR', 'IN15/16'].forEach((l, i) => s += B(o, 'q' + i, 18 + (i % 2) * 100, 92 + Math.floor(i / 2) * 37, 94, 32, l, q === l ? 'p' : 'd', 18)); s += B(o, 'define', 18, 206, 194, 30, 'DEFINE', q === 'DEFINE' ? 'p' : 'd', 19);
  s += kasten(228, 70, 144, 174, '') + T(264, 88, 'MONITOR', 16) + T(264, 100, 'LEVEL', 16) + dial(o, 'level', 342, 92, 14, '#8d8885', o.level == null ? .75 : o.level) + T(342, 122, db(o.level == null ? .75 : o.level), 16) + B(o, 'monomon', 236, 106, 74, 26, 'MONO|MONITOR', o.mono ? 'w' : 'd', 15);
  s += T(262, 152, 'DIMMER', 16) + B(o, 'dimmer', 236, 156, 56, 19, 'ON', o.dim ? 'w' : 'd') + dial(o, 'dimlvl', 342, 154, 13, '#8d8885', .4) + T(342, 182, '-20', 16) + T(270, 200, 'TALKBACK', 16) + T(264, 212, 'DIMMER', 16) + B(o, 'tbdim', 236, 217, 56, 19, 'ON', o.tbd ? 'w' : 'd') + dial(null, '', 342, 208, 13, '#8d8885', .4) + T(342, 236, '-20', 16);
  s += kasten(378, 70, 178, 174, '', '#111');['L', 'R', 'C'].forEach((l, i) => s += T(410 + i * 56, 86, l, 17) + meter(402 + i * 56, 92, 16, 110, o.out && i < 2 ? (o.pegel || .6) : 0) + B(o, 'port' + l, 386 + i * 56, 210, 50, 28, (o.ports || ['----', '----', '----'])[i], 'g', 16));
  return voll(o, s + zuweisung(o, 254, true));
}
function cue(o) {
  let s = kopf(o) + reiter('CUE') + kasten(10, 72, 204, 120, '') + T(112, 90, 'CUE MODE', 18) + B(o, 'mix', 18, 100, 92, 78, 'MIX CUE', o.last ? 'd' : 'w', 19) + B(o, 'last', 114, 100, 92, 78, 'LAST CUE', o.last ? 'w' : 'd', 19);
  s += kasten(222, 72, 200, 288, '') + T(270, 90, 'INPUT', 18) + T(372, 90, 'OUTPUT', 18) + L(322, 78, 322, 354, '#aaa'); const ip = o.inp || 'PFL', op = o.outp || 'PFL';
  s += B(o, 'ipfl', 230, 100, 86, 30, 'PFL', ip === 'PFL' ? 'k' : 'd') + B(o, 'iafl', 230, 140, 86, 30, 'AFL', ip === 'AFL' ? 'k' : 'd') + B(o, 'ipost', 230, 180, 86, 30, 'POST PAN', ip === 'POST' ? 'k' : 'd') + B(o, 'opfl', 330, 100, 86, 30, 'PFL', op === 'PFL' ? 'k' : 'd') + B(o, 'oafl', 330, 140, 86, 30, 'AFL', op === 'AFL' ? 'k' : 'd');
  s += T(272, 236, 'PFL TRIM', 17) + dial(o, 'itrim', 272, 266, 18, '#8d8885', .66) + T(272, 306, '0', 18) + T(372, 236, 'PFL TRIM', 17) + dial(o, 'otrim', 372, 266, 18, '#8d8885', .66) + T(372, 306, '0', 18);
  s += kasten(430, 72, 124, 288, '', '#111') + T(470, 90, 'L', 17) + T(514, 90, 'R', 17) + meter(462, 96, 16, 120, o.aktiv ? (o.pegel || .6) : 0) + meter(506, 96, 16, 120, o.aktiv ? (o.pegel || .6) : 0) + T(492, 236, 'ACTIVE CUE', 17) + B(null, '', 444, 242, 96, 20, 'INPUT', o.aktiv === 'in' ? 'b' : 'd') + B(null, '', 444, 266, 96, 20, 'OUTPUT', o.aktiv === 'out' ? 'b' : 'd') + B(o, 'clear', 444, 300, 96, 48, 'CLEAR|CUE', 'g', 20);
  return voll(o, s);
}
function talkback(o) {
  let s = kopf({ user: o.on ? 'TALKBACK' : 'ADMIN', userst: o.on ? 'y' : 'g', ...o }) + reiter('TALKBACK') + B(o, 'on', 30, 120, 124, 56, 'TALKBACK ON', o.on ? 'w' : 'd', 20) + kasten(180, 72, 260, 170, '') + T(310, 92, 'INPUT TO TALKBACK', 18);
  s += B(o, 'port', 196, 112, 62, 34, o.port || 'IN|1', 'g') + B(o, 'v48', 290, 114, 66, 28, '+48V', o.v48 ? 'r' : 'd') + dial(o, 'gain', 322, 178, 20, '#8d8885', o.gain == null ? .5 : o.gain) + T(322, 222, o.gaint || '+10', 19) + meter(396, 100, 18, 128, o.pegel == null ? .5 : o.pegel);
  return voll(o, s + zuweisung(o, 254));
}
function oszillator(o) {
  const m = o.mode || 0; let s = kopf({ user: o.on ? 'OSC' : 'ADMIN', userst: o.on ? 'y' : 'g', ...o }) + reiter('OSCILLATOR') + B(o, 'output', 14, 74, 150, 32, 'OUTPUT', o.on ? 'w' : 'd', 20) + kasten(8, 112, 164, 134, '') + T(90, 128, 'MODE', 17);
  ['SINE WAVE 1CH', 'PINK NOISE', 'BURST NOISE'].forEach((l, i) => s += B(o, 'm' + i, 16, 134 + i * 36, 148, 30, l, m === i ? 'w' : 'd', 19));
  s += kasten(180, 72, 300, 174, ''); const p = [[['LEVEL', o.lv || '-20', 'level'], ['FREQ', o.fr || '1.00k', 'freq']], [['LEVEL', o.lv || '-20', 'level'], ['HPF', '80.0', 'hpf'], ['LPF', '10.0k', 'lpf']], [['LEVEL', o.lv || '-20', 'level'], ['HPF', '80.0', 'hpf'], ['LPF', '10.0k', 'lpf'], ['WIDTH', '0.1', 'width'], ['INTERVAL', '1', 'int']]][m];
  p.forEach((q, i) => { const x = 212 + i * 57; s += T(x, 106, q[0], 16) + dial(o, q[2], x, 134, 17, '#8d8885', .4) + T(x, 170, q[1], 17); if (/pf/.test(q[2])) s += B(o, q[2] + 'on', x - 20, 184, 40, 24, 'ON', o[q[2]] ? 'w' : 'd', 17); });
  return voll(o, s + kasten(488, 72, 68, 174, '', '#111') + meter(512, 84, 20, 150, o.on ? .5 : 0) + zuweisung(o, 254));
}

/* ---------- METER ---------- */
function pegelbild(o) {
  const t = o.t || 0, v = i => .35 + .3 * Math.abs(Math.sin(t * 1.7 + i * 1.3)) + .15 * Math.abs(Math.sin(t * 3.1 + i)); const s0 = o.seite || 'in', pt = o.punkt || (s0 === 'in' ? 'PRE HPF' : 'POST ON');
  let s = kopf(o) + reiter({ in: 'METER CH1-32', out: 'OUTPUT METER', cus: 'CUSTOM FADER' }[s0]); const fader = (x, y, i, n) => T(x + 9, y, '0.00', 9, '#ccc') + T(x + 9, y + 12, n, 15);
  if (s0 !== 'cus') s += T(236, 62, 'POINT', 17) + (s0 === 'in' ? ['PRE HPF', 'PRE FADER', 'POST ON'] : ['PRE EQ', 'PRE FADER', 'POST ON']).map((l, i) => B(o, 'pt' + i, 268 + i * 98, 47, 94, 18, l, pt === l ? 'k' : 'd', 17)).join('');
  if (s0 === 'in') { for (let r = 0; r < 2; r++) { s += R(8, 70 + r * 116, 548, 112, '#0a0a0a', '#999'); for (let i = 0; i < 16; i++) s += meter(18 + i * 33.5, 76 + r * 116, 18, 78, v(i + r * 16)) + fader(18 + i * 33.5, 162 + r * 116, i, i + 1 + r * 16); } s += R(8, 302, 292, 116, '#0a0a0a', '#999'); for (let i = 0; i < 4; i++) s += meter(26 + i * 68, 308, 14, 78, v(i + 40) * .7) + meter(42 + i * 68, 308, 14, 78, v(i + 41) * .7) + T(42 + i * 68, 410, 'STIN' + (i + 1), 15); }
  else if (s0 === 'out') { s += R(8, 70, 548, 152, '#0a0a0a', '#999') + T(282, 84, 'MIX', 16); for (let i = 0; i < 16; i++) s += meter(18 + i * 33.5, 90, 18, 104, v(i)) + fader(18 + i * 33.5, 204, i, i + 1); s += R(8, 228, 290, 190, '#0a0a0a', '#999') + T(152, 242, 'MATRIX', 16); for (let i = 0; i < 8; i++) s += meter(18 + i * 34, 248, 18, 138, v(i + 20) * .6) + fader(18 + i * 34, 398, i, i + 1); s += R(306, 228, 130, 190, '#0a0a0a', '#999') + T(346, 242, 'STEREO', 15) + T(412, 242, 'MONO', 15) + meter(322, 248, 18, 138, v(50)) + meter(348, 248, 18, 138, v(51)) + meter(402, 248, 18, 138, v(52) * .8) + T(331, 410, 'L', 15) + T(357, 410, 'R', 15) + T(411, 410, 'M', 15); }
  else { s += T(186, 62, 'POINT  INPUT', 16) + feld(o, 'pin', 236, 47, 104, 18, o.pin || 'PRE HPF') + T(374, 62, 'OUTPUT', 16) + feld(o, 'pout', 406, 47, 104, 18, o.pout || 'POST ON') + R(8, 74, 548, 190, '#0a0a0a', '#999'); (o.namen || ['MT 1', 'ch 2', 'ch 3', 'ch 4', 'ch 5', 'ch 6', 'ch 7', 'ch 8', 'ch 9', 'ch10', 'ch11', 'ch12', 'ch13', 'ch14', 'ch15', 'ch16', 'st1', 'st2']).forEach((n, i) => s += meter(16 + i * 30, 82, 16, 120, v(i)) + T(24 + i * 30, 218, i > 15 ? 'S' + (i - 15) : i + 1, 15) + R(11 + i * 30, 226 + (i % 2) * 17, 28, 15, /MT|MX/.test(n) ? '#d9622b' : '#2b36a8') + TF(25 + i * 30, 238 + (i % 2) * 17, n, 30, 15)); }
  return voll(o, s + (s0 === 'cus' ? '' : B(o, 'peak', 478, s0 === 'in' ? 340 : 350, 70, 40, 'PEAK|HOLD', o.peak ? 'w' : 'd')));
}

/* ---------- USB-RECORDER ---------- */
function transport(o) {
  let s = R(8, 330, 548, 88, '#000', '#ddd', 2, 6) + T(18, 352, o.titel || '002 music01 - BAND', 20, '#fff', 'start') + B(o, 'remain', 14, 358, 66, 18, o.elapse ? 'ELAPSE' : 'REMAIN', 'g', 17) + T(128, 374, o.zeit || '00:04:15', 22) + L(186, 367, 376, 367, '#777', 3) + C(186 + 190 * (o.pos || .15), 367, 4, '#ffd21f') + T(422, 372, 'MP3 192kbps', 15, '#8df07a') + B(o, 'modus', 480, 356, 66, 20, o.modus || '→ ALL', 'g', 17) + R(10, 382, 544, 34, '#4b2f8f', 'none', 0, 3);
  [['rew', '⏮'], ['stop', '■'], ['play', '▶❙❙'], ['ff', '⏭'], ['recb', '●']].forEach((b2, i) => { const on = (b2[0] === 'play' && (o.play || o.recn || (o.bereit && o.blink))) || (b2[0] === 'recb' && (o.recn || o.bereit)); s += B(o, b2[0], 16 + i * 58, 386, 54, 26, b2[1], on ? 'k' : 'g', 19); if (b2[0] === 'recb') s += C(16 + i * 58 + 27, 399, 7, on ? '#e22' : '#ddd'); });
  return s + T(352, 394, 'REC RATE', 14) + feld(o, 'rate', 318, 397, 70, 17, o.rate || '128kbps') + T(474, 394, 'FREE SIZE', 14) + T(474, 411, '189.4MB (70%)', 16);
}
function recorder(o) {
  let s = kopf({ user: o.play ? 'PLAY' : o.recn ? 'REC' : 'ADMIN', userst: o.play ? 'n' : o.recn ? 'r' : 'g', ...o }) + reiter('RECORDER') + kasten(10, 74, 262, 240, '') + T(80, 94, 'RECORDER INPUT', 17) + kasten(280, 74, 274, 240, '') + T(478, 94, 'PLAYBACK OUT', 17);
  s += T(22, 158, 'L', 17) + T(22, 190, 'R', 17) + B(o, 'inL', 32, 142, 96, 24, o.inL || 'ST L', 'g') + B(o, 'inR', 32, 174, 96, 24, o.inR || 'ST R', 'g') + T(156, 140, 'ATT', 16) + dial(o, 'att', 156, 164, 15, '#8d8885', .8) + T(156, 198, '0.0', 17);
  const p = o.pegel || 0; s += meter(196, 100, 18, 150, p) + meter(228, 100, 18, 150, p * .95) + T(221, 94, 'L   R', 16) + B(o, 'cuein', 190, 264, 62, 24, 'CUE', o.ci ? 'w' : 'd') + meter(304, 100, 18, 150, o.play ? .6 : 0) + meter(336, 100, 18, 150, o.play ? .57 : 0) + T(329, 94, 'L   R', 16) + B(o, 'cueout', 298, 264, 62, 24, 'CUE', o.co ? 'w' : 'd');
  return voll(o, s + B(o, 'outL', 420, 142, 96, 24, o.outL || 'CH31', 'g') + B(o, 'outR', 420, 174, 96, 24, o.outR || 'CH32', 'g') + T(528, 158, 'L', 17) + T(528, 190, 'R', 17) + transport(o));
}
function titelliste(o) {
  const l = o.liste || [['dir', '[SOUNDCHECK]'], ['dir', '[EINLASS]'], ['1', 'opening', 'BAND', '00:04:54'], ['2', 'music01', 'BAND', '00:04:37'], ['3', 'music02', 'BAND', '00:04:54'], ['4', 'music03', 'BAND', '00:04:19'], ['5', 'music04', 'BAND', '00:04:22']], w = o.wahl == null ? 3 : o.wahl, H = o.haken || [2, 3, 4, 5, 6];
  let s = kopf({ user: o.play ? 'PLAY' : 'ADMIN', userst: o.play ? 'n' : 'g', ...o }) + reiter('TITLE LIST') + B(o, 'st', 124, 47, 92, 18, 'SONG TITLE', o.datei ? 'd' : 'k', 17) + B(o, 'fn', 220, 47, 88, 18, 'FILE NAME', o.datei ? 'k' : 'd', 17) + B(o, 'jpn', 316, 47, 46, 18, 'JPN', 'd', 17) + B(o, 'save', 446, 47, 104, 18, 'SAVE LIST', 'g', 17);
  s += B(o, 'hoch', 8, 70, 28, 20, '↑', 'g') + B(o, 'runter', 40, 70, 28, 20, '↓', 'g') + B(o, 'auf', 86, 70, 32, 20, '↰', 'g') + R(122, 70, 434, 20, '#000', '#999') + T(130, 85, o.pfad || '\\YPE\\SONGS\\', 18, '#fff', 'start') + R(6, 94, 552, 230, '#0c0c14', '#ddd') + B(null, '', 26, 96, 52, 18, 'NO.', 'b', 17) + B(o, 'sort', 80, 96, 240, 18, 'SONG TITLE', 'b', 17) + B(o, 'asort', 322, 96, 130, 18, 'ARTIST', 'b', 17) + B(null, '', 454, 96, 102, 18, 'TIME', 'b', 17);
  l.forEach((z, i) => { const y = 210 + (i - w) * 24, a = i === w; if (y < 114 || y > 304) return; if (a) s += R(26, y - 2, 530, 24, '#2b3bab'); if (a) { merke(o, 'nr', 28, y, 40, 20); merke(o, 'haken', 66, y, 16, 20); merke(o, 'titel', 84, y, 234, 20); merke(o, 'artist', 324, y, 126, 20); } s += (z[0] === 'dir' ? `<path d="M36 ${y + 4}h8l3 3h13v11h-24z" fill="none" stroke="#fff" stroke-width="1.5"/>` : T(50, y + 16, z[0], 18)) + (z[0] !== 'dir' && H.includes(i) ? T(74, y + 16, '✓', 14) : '') + T(88, y + 16, z[1], 18, '#fff', 'start') + T(328, y + 16, z[2] || '', 18, '#fff', 'start') + T(506, y + 16, z[3] || '', 18); if (a && o.play) s += `<path d="M10 ${y + 3}l11 7-11 7z" fill="#5fe04a"/>`; });
  return voll(o, s + transport(o));
}

/* ---------- RACKS ---------- */
const HZ31 = [20, 25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300, 8000, 10000, 12500, 16000, 20000];
const RSTD = [{ t: 'geq', in: '----', out: '----' }, { t: 'geq', in: '----', out: '----' }, { t: 'geq', in: '----', out: '----' }, { t: 'geq', in: '----', out: '----' }, { t: 'fx', n: 'Reverb Hall', in: 'MIX13', out: 'STIN1' }, { t: 'fx', n: 'Reverb Room', in: 'MIX14', out: 'STIN2' }, { t: 'fx', n: 'Reverb Plate', in: 'MIX15', out: 'STIN3' }, { t: 'fx', n: 'Mono Delay', in: 'MIX16', out: 'STIN4' }];
function rack(o) {
  let s = kopf(o) + reiter('VIRTUAL RACK'); const K = o.r || {};
  RSTD.forEach((d, i) => {
    const q = { ...d, ...(K[i + 1] || {}) }, y = 70 + i * 43.5, nr = i + 1; s += B(o, 'rack' + nr, 6, y, 62, 18, 'RACK ' + nr, 'g', 17) + B(o, 'safe' + nr, 6, y + 20, 62, 16, 'SAFE', q.safe ? 'n' : 'd', 16);
    const zwei = q.t !== 'geq'; s += B(o, 'in' + nr, 88, y + (zwei ? 0 : 8), 84, 18, zwei && q.in !== '----' && !/INS/.test(q.in) ? q.in : q.in, 'g', 17) + (zwei ? B(o, 'inR' + nr, 88, y + 20, 84, 17, q.inR || '----', 'g', 17) + T(80, y + 14, q.t === 'flex' ? 'A' : 'L', 14) + T(80, y + 33, q.t === 'flex' ? 'B' : 'R', 14) : '');
    s += R(180, y - 2, 276, 41, q.t === 'leer' ? '#111' : '#4a4543', '#bbb'); merke(o, 'geraet' + nr, 180, y - 2, 276, 41);
    if (q.t === 'geq') { for (let b2 = 0; b2 < 31; b2++) s += L(196 + b2 * 6.4, y + 4, 196 + b2 * 6.4, y + 33, '#8a8583') + R(194 + b2 * 6.4, y + 17 - ((q.w || {})[b2] || 0), 4, 3, '#fff', 'none', 0, 0); s += B(null, '', 408, y + 10, 36, 16, 'ON', q.on ? 'w' : 'd', 15); }
    else if (q.t === 'flex') for (let h = 0; h < 2; h++) { for (let b2 = 0; b2 < 31; b2++) s += L(196 + b2 * 6.4, y + 1 + h * 19, 196 + b2 * 6.4, y + 16 + h * 19, '#8a8583') + R(194 + b2 * 6.4, y + 7 + h * 19, 4, 3, '#fff', 'none', 0, 0); s += B(null, '', 408, y + 2 + h * 19, 36, 14, 'ON', q.on ? 'w' : 'd', 14); }
    else if (q.t === 'fx') s += R(192, y + 5, 34, 26, '#6d6866', '#999') + C(201, y + 18, 5, '#222') + C(216, y + 18, 5, '#222') + T(236, y + 17, q.n, 19, '#fff', 'start') + T(236, y + 32, q.n.toUpperCase(), 15, '#ddd', 'start') + B(null, '', 396, y + 16, 52, 16, 'BYPASS', q.byp ? 'w' : 'd', 15);
    if (q.link) s += R(170, y + 10, 14, 60, 'none', '#ffd21f', 2);
    s += B(o, 'out' + nr, 464, y + (zwei ? 0 : 8), 84, 18, zwei && /STIN/.test(q.out) ? q.out + 'L' : q.out, 'g', 17) + (zwei ? B(o, 'outR' + nr, 464, y + 20, 84, 17, q.outR || (/STIN/.test(q.out) ? q.out + 'R' : '----'), 'g', 17) : '');
  });
  return voll(o, s);
}
function rackEinbau(o) {
  const w = o.modul || '31BandGEQ'; let c = T(20, 40, 'RACK ' + (o.nr || 1), 20, '#fff', 'start') + R(20, 48, 420, 66, '#2a2624', '#aaa') + R(60, 62, 340, 38, w === 'BLANK' ? '#111' : '#6d6866', '#ddd');
  if (/GEQ/.test(w)) for (let i = 0; i < 31; i++) c += L(76 + i * 8.6, 67, 76 + i * 8.6, 95, '#ddd') + R(74 + i * 8.6, 79, 5, 4, '#fff', 'none', 0, 0); if (w === 'EFFECT') c += T(230, 87, 'Reverb Hall', 21);
  c += R(20, 122, 420, 56, '#4a7a52', '#ddd') + T(30, 138, 'MODULE SELECT', 17, '#fff', 'start');['BLANK', '31BandGEQ', 'Flex15GEQ', 'EFFECT'].forEach((m, i) => c += B(o, 'mod' + i, 28 + i * 103, 144, 96, 27, m, m === w ? 'k' : i === 3 && (o.nr || 1) < 5 ? 'd' : 'g', 18));
  return pop(o, rack({}), 18, 96, 1.14, 460, 216, 'RACK MOUNTER', 'gruen', c + B(o, 'cancel', 130, 188, 84, 21, 'CANCEL', 'c') + B(o, 'ok', 246, 188, 84, 21, 'OK', 'c'));
}
function geq(o) {
  const w = o.w || {}, nr = o.nr || 1, flex = o.flex; let s = kopf(o) + reiter('RACK ' + nr + (flex ? 'A' : '')) + T(10, 82, flex ? 'Flex15GEQ' : '31BandGEQ', 18, '#fff', 'start') + B(o, 'on', 8, 86, 84, 28, 'ON', o.on ? 'w' : 'd', 20) + B(o, 'flat', 100, 88, 54, 24, 'FLAT', 'g');
  s += B(o, 'lib', 236, 48, 48, 17, 'LIB', 'g', 16) + B(o, 'copy', 378, 48, 48, 17, 'COPY', 'g', 16) + B(o, 'paste', 430, 48, 52, 17, 'PASTE', o.puffer ? 'g' : 'd', 16) + B(o, 'compare', 486, 48, 70, 17, 'COMPARE', o.puffer ? 'g' : 'd', 16) + kasten(166, 70, 220, 46, '') + T(220, 88, 'INPUT', 16) + T(330, 88, 'OUTPUT', 16) + B(o, 'in', 172, 92, 100, 20, o.in || 'INS CH 1', 'g', 17) + B(o, 'out', 280, 92, 100, 20, o.out || 'INS CH 1', 'g', 17) + kasten(396, 70, 160, 46, '') + T(434, 90, flex ? `RACK ${nr}A` : 'RACK ' + nr, 16) + T(434, 109, flex ? `RACK ${nr}B` : 'RACK ' + (nr + 1), 16) + B(o, 'link', 486, 80, 62, 26, 'LINK', o.link ? 'w' : 'd');
  const bd = Object.keys(w).map(i => ({ f: HZ31[i], g: w[i] * 1.2, q: 3 })); s += eqKurve(bd, 40, 124, 484, 74, o.on !== false && !!o.on);
  s += R(8, 204, 548, 172, '#55504e', '#ddd') + ['+15', '0', '-15'].map((v, i) => T(22, 250 + i * 52, v, 15)).join(''); const fa = o.assign ? { '20-630': [0, 15], '125-4k': [8, 23], '630-20k': [15, 30] }[o.assign] : null;
  HZ31.forEach((f, i) => { const x = 46 + i * 16.2, y = 296 - (w[i] || 0) * 3.4, a = fa && i >= fa[0] && i <= fa[1]; s += L(x, 242, x, 350, '#2a2726', 2) + R(x - 5, y - 4, 10, 8, a ? '#fff' : '#9c9896', '#000') + (o.cur === 'b' + i ? (o._c = CURSOR(x - 5, y - 4, 10, 8), '') : '') + T(x, i % 2 ? 222 : 236, f >= 1000 ? f / 1000 + 'k' : f, 12) + (a ? T(x, 368, i - fa[0] + 1, 13) : ''); });
  s += flex ? T(20, 402, 'AVAILABLE BANDS', 19, '#fff', 'start') + T(160, 403, 15 - Object.values(w).filter(v => v).length, 24, '#ffd21f') : ''; const fx = flex ? 260 : 100; s += T(fx - 60, 396, 'FADER', 15) + T(fx - 60, 409, 'ASSIGN', 15) + ['20-630', '125-4k', '630-20k'].map((l, i) => B(o, 'fa' + i, fx - 26 + i * 92, 388, 84, 24, l, o.assign === l ? 'w' : 'd', 18)).join('');
  return voll(o, s);
}
const geqLink = o => { const c = C(24, 40, 12, '#2e9a3c', '#fff') + T(24, 47, '?', 20) + T(130, 46, 'Make Link?', 20) + R(20, 60, 200, 118, '#2a3a2c', '#9c9') + B(o, 'a', 34, 70, 172, 28, 'RACK 1 → 2', 'g', 19) + B(o, 'b', 34, 104, 172, 28, 'RACK 2 → 1', 'g', 19) + B(o, 'reset', 34, 140, 172, 28, 'RESET BOTH', 'g', 19) + B(o, 'cancel', 80, 188, 80, 21, 'CANCEL', 'c'); return pop(o, geq({ on: 1 }), 140, 96, 1.2, 240, 218, 'GEQ LINK', 'gruen', c); };
const FXTYP = ['REVERB HALL', 'REVERB ROOM', 'REVERB STAGE', 'REVERB PLATE', 'EARLY REF.', 'GATE REVERB', 'REVERSE GATE', 'MONO DELAY', 'STEREO DELAY', 'MOD.DELAY', 'DELAY LCR', 'ECHO'];
function fxBild(typ, x, y, w, h) { const i = Math.max(0, FXTYP.indexOf(typ)), f = ['#8a2f2a', '#8a6a2a', '#2a4a8a', '#5a5a66', '#2a7a7a', '#6a3a2a', '#3a4a5a', '#2a6a8a', '#4a3a7a', '#7a3a5a', '#3a6a4a', '#6a6a2a'][i]; let s = R(x, y, w, h, f, '#ddd'); if (/DELAY|ECHO/.test(typ)) for (let k = 0; k < 4; k++) s += R(x + w * .15 + k * w * .19, y + h * (.2 + k * .14), w * .09, h * (.65 - k * .14), '#fff', 'none', 0, 1); else for (let k = 0; k < 9; k++) s += L(x + w * .1 + k * w * .09, y + h * .85, x + w * .1 + k * w * .09, y + h * (.18 + k * .07), '#fff', 2); return s; }
function effekt(o) {
  const typ = o.typ || 'REVERB PLATE', delay = /DELAY|ECHO/.test(typ), fr = typ === 'FREEZE'; let s = kopf(o) + reiter('RACK ' + (o.nr || 7)) + B(o, 'lib', 240, 48, 48, 17, 'LIB', 'g', 16) + B(o, 'def', 292, 48, 48, 17, 'DEF', 'g', 16) + B(o, 'copy', 378, 48, 48, 17, 'COPY', 'g', 16) + B(o, 'paste', 430, 48, 52, 17, 'PASTE', o.puffer ? 'g' : 'd', 16) + B(o, 'compare', 486, 48, 70, 17, 'COMPARE', o.puffer ? 'g' : 'd', 16);
  s += kasten(8, 70, 258, 194, '') + feld(null, '', 14, 76, 246, 22, typ.replace(/\w\S*/g, a => a[0] + a.slice(1).toLowerCase()), '#fff', 'start') + (fr ? R(20, 108, 110, 66, '#24506a', '#ddd') + T(75, 148, '❄', 34) : fxBild(typ, 20, 108, 110, 66)); merke(o, 'typ', 20, 108, 110, 66);
  s += T(196, 116, 'MIX BAL', 17) + dial(o, 'bal', 164, 142, 15, '#8d8885', (o.bal == null ? 100 : o.bal) / 100) + T(222, 148, (o.bal == null ? 100 : o.bal) + '%', 19) + B(o, 'bypass', 156, 170, 98, 24, 'BYPASS', o.byp ? 'w' : 'd') + T(16, 214, typ, 18, '#fff', 'start') + T(16, 230, '[1IN/2OUT]', 17, '#ccc', 'start') + B(o, 'cue', 198, 212, 56, 42, 'CUE', o.cueon ? 'w' : 'd');
  s += kasten(272, 70, 176, 118, ''); if (delay) s += T(360, 88, 'TEMPO', 17) + B(o, 'midiclk', 316, 94, 88, 22, 'MIDI CLK', o.clk ? 'k' : 'd') + dial(o, 'bpm', 360, 140, 15, '#8d8885', .4) + T(360, 178, (o.bpm || 120) + 'BPM', 19); if (fr) s += T(360, 88, 'PLAY/REC', 17) + B(o, 'fplay', 296, 98, 54, 36, '▶', o.fplay ? 'k' : 'd', 20) + B(o, 'frec', 368, 98, 54, 36, '●', o.frec ? 'r' : 'd', 22) + R(290, 150, 140, 12, '#000', '#aaa') + R(291, 151, 138 * (o.fort || 0), 10, '#5fbf4a');
  s += kasten(454, 70, 102, 118, '', '#111') + T(478, 86, 'IN', 15) + T(528, 86, 'OUT', 15);[466, 482, 514, 530].forEach((x, i) => s += meter(x, 92, 12, 88, i < 2 ? .5 : .55));
  s += kasten(272, 194, 284, 70, '') + T(340, 210, 'INPUT', 16) + T(486, 210, 'OUTPUT', 16) + B(o, 'inL', 292, 216, 108, 19, o.in || 'MIX15', 'g', 17) + B(o, 'inR', 292, 239, 108, 19, o.inR || '----', 'g', 17) + B(o, 'outL', 436, 216, 108, 19, o.out || 'STIN3L', 'g', 17) + B(o, 'outR', 436, 239, 108, 19, o.outR || 'STIN3R', 'g', 17) + T(282, 231, 'L', 15) + T(282, 254, 'R', 15) + T(426, 231, 'L', 15) + T(426, 254, 'R', 15);
  const ps = fr ? [['REC MODE', 'MANUAL'], ['REC DLY', '0'], ['PLY MODE', 'MOMENT'], ['TRG LVL', '-14dB'], ['TRG MASK', '0ms'], ['PITCH', '0'], ['FINE', '0'], ['MIDI TRG', 'OFF']] : delay ? [['DELAY', '250.0ms'], ['FB.GAIN', '+40%'], ['HI.RATIO', '0.6'], ['', ''], ['HPF', 'Thru'], ['LPF', '10.0kHz'], ['SYNC', 'OFF'], ['NOTE', '♪']] : [['REV TIME', o.rev || '2.6s'], ['INI.DLY', '42.0ms'], ['HI.RATIO', '0.3'], ['LO.RATIO', '1.0'], ['DIFF.', '6'], ['DENSITY', '70%'], ['E/R DLY', '16.0ms'], ['E/R BAL.', '50%'], ['HPF', 'Thru'], ['LPF', '5.30kHz'], ['', ''], ['', ''], ['GATE LVL', 'OFF'], ['ATTACK', '4ms'], ['HOLD', '181ms'], ['DECAY', '85ms']];
  s += R(8, 270, 548, 148, '#0c0c0c', '#ddd'); for (let i = 0; i < 16; i++) { const p = ps[i] || ['', ''], x = 26 + (i % 4) * 136, y = 290 + Math.floor(i / 4) * 35; s += p[0] ? dial(o, 'par' + i, x, y, 12, '#5a5452', i === 0 ? (o.revv || .35) : .4) + T(x + 20, y - 3, p[0], 17, ['#ffd21f', '#8df07a', '#fff', '#e8841e'][Math.floor(i / 4)], 'start') + T(x + 104, y + 13, p[1], 17, '#fff', 'end') : C(x, y, 11, 'none', '#666', 1.5); }
  return voll(o, s);
}
function effektTyp(o) {
  let c = ''; FXTYP.forEach((f, i) => { const x = 14 + (i % 4) * 114, y = 26 + Math.floor(i / 4) * 78; c += fxBild(f, x, y, 100, 52) + TF(x + 50, y + 66, f, 108, 17); merke(o, 't' + i, x, y, 100, 52); });
  return pop(o, effekt({ nr: o.nr }), 8, 60, 1.17, 468, 286, 'EFFECT TYPE', 'gold', c + B(o, 'close', 204, 264, 60, 17, 'CLOSE', 'c'));
}
function externHA(o) {
  let s = kopf(o) + reiter('EXTERNAL HA') + T(150, 104, 'COMM PORT', 18) + feld(o, 'comm', 200, 88, 100, 22, o.comm || '----');
  for (let i = 0; i < 2; i++) { const y = 136 + i * 70, an = o.comm && o.comm !== '----'; s += R(50, y, 86, 62, '#c9c5c3', '#fff') + T(93, y + 17, an ? `#${i + 1} AD8HR` : '----', 17, '#000') + B(null, '', 60, y + 24, 66, 32, '+48V|MASTER', an ? 'r' : 'd', 15) + R(140, y, 290, 62, '#12504c', '#bbb'); merke(o, 'ha' + (i + 1), 140, y, 290, 62); for (let k = 0; k < 8; k++) s += C(166 + k * 34, y + 28, 13, '#0a2a28', '#dff', 1.5) + L(166 + k * 34, y + 28, 158 + k * 34, y + 36, '#fff', 2) + R(160 + k * 34, y + 48, 12, 5, an && k < 2 - i ? '#5fe04a' : '#123'); s += B(o, 'port' + (i + 1), 440, y + 16, 80, 32, o.ports && o.ports[i] || '----', 'g', 17); }
  return voll(o, s);
}
const externPort = o => { const c = frage(26, 48, 'Select port.', null, 200) + B(o, 'no', 340, 34, 100, 24, 'NO ASSIGN', 'd') + R(10, 68, 440, 60, '#6d6866', '#ddd') + B(o, 'p1', 20, 78, 84, 38, 'SLOT|1-8', o.w === 1 ? 'k' : 'd') + B(o, 'p2', 110, 78, 84, 38, 'SLOT|9-16', o.w === 2 ? 'k' : 'd') + B(o, 'close', 200, 138, 60, 18, 'CLOSE', 'c'); return pop(o, externHA({ comm: 'SLOT' }), 18, 120, 1.14, 460, 166, 'EXTERNAL HA PORT SELECT', 'gruen', c); };
