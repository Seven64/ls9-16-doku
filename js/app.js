/* Steuerung: Navigation, Animation, Suche, Lesezeichen */
'use strict';
const $ = i => document.getElementById(i);
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Handbuch: Einzelseiten als Webseite (ManualsLib, gleiche Seitenzahlen), das ganze PDF bei Yamaha */
const HANDBUCH = 'https://www.manualslib.de/manual/11741/Yamaha-Ls9-16.html', PDF = 'https://data.yamaha.com/files/download/other_assets/7/335777/ls9_de_om_j0.pdf';
const extern = (url, text, label) => `<a href="${url}" target="_blank" rel="noopener"${label ? ` aria-label="${label}"` : ''}>${text}</a>`;
const seiten = s => String(s).replace(/\d+/g, n => extern(`${HANDBUCH}?page=${n}#manual`, n, `Handbuch Seite ${n}, neuer Tab`));
const ohne = s => String(s || '').replace(/<[^>]+>/g, '');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Speicher (mit Rückfall, falls der Browser nichts speichern darf) ---------- */
const SCHL = 'ls9doku.v1'; let speicherOk = true, D = { lz: [], gesehen: {}, zuletzt: null };
try { const r = JSON.parse(localStorage.getItem(SCHL)); if (r && Array.isArray(r.lz)) D = { ...D, ...r, gesehen: r.gesehen || {} }; } catch { speicherOk = false; }
function sichern() { try { localStorage.setItem(SCHL, JSON.stringify(D)); speicherOk = true; } catch { speicherOk = false; } }

/* ---------- Alle Schritte flach ---------- */
const FLACH = [], NACH = {};
KAPITEL.forEach(k => k.ab.forEach(a => {
  const l = a.html ? [{ t: a.t, html: a.html }] : a.s;
  l.forEach((x, i) => { const adr = `${k.id}/${a.id}/${i + 1}`; NACH[adr] = FLACH.length; FLACH.push({ k, a, x, i, n: l.length, adr, such: ohne([x.t, a.t, k.titel, x.tun, x.sehen, x.setz, x.warn, x.tipp, x.html].join(' ')).toLowerCase() }); });
}));
const kname = k => (k.nr ? `Kapitel ${k.nr}: ` : '') + k.titel;

/* ---------- Seitenleiste ---------- */
function baum() {
  const jetzt = FLACH[pos], offen = new Set([...document.querySelectorAll('#listeK details[open]')].map(d => d.dataset.k)); if (jetzt) offen.add(jetzt.k.id);
  $('listeK').innerHTML = KAPITEL.map(k => `<details data-k="${k.id}" ${offen.has(k.id) ? 'open' : ''}><summary>${k.nr ? k.nr + '. ' : ''}${k.titel} <small>${k.s ? 'S. ' + k.s : ''}</small></summary><ul>${k.ab.map(a => { const n = a.html ? 1 : a.s.length, f = Array.from({ length: n }, (_, i) => D.gesehen[`${k.id}/${a.id}/${i + 1}`]).every(Boolean); return `<li><a class="${f ? 'fertig' : ''}" href="#${k.id}/${a.id}/1" ${jetzt && jetzt.k === k && jetzt.a === a ? 'aria-current="page"' : ''}>${a.t}</a></li>`; }).join('')}</ul></details>`).join('');
}
function lesezeichen() {
  $('lzZahl').textContent = D.lz.length || '';
  $('listeL').innerHTML = (D.lz.length ? '<ul>' + D.lz.map((z, i) => { const f = FLACH[NACH[z.a]]; return f ? `<li><a href="#${z.a}">${f.x.t}<small>${kname(f.k)}, ${f.a.t}</small></a><div class="zeile"><input data-notiz="${i}" value="${esc(z.n || '')}" placeholder="Notiz" aria-label="Notiz zu ${esc(ohne(f.x.t))}"><button data-weg="${i}">Löschen</button></div></li>` : ''; }).join('') + '</ul>' : '<p>Noch keine Lesezeichen. Bei jedem Schritt gibt es oben rechts „Lesezeichen setzen“.</p>') + (speicherOk ? '' : '<p class="warn">Dein Browser speichert hier nichts dauerhaft. Exportiere die Lesezeichen, bevor du die Seite schließt.</p>') + `<div class="knoepfe"><button id="raus" ${D.lz.length ? '' : 'disabled'}>Exportieren</button><button id="rein">Importieren</button></div><input type="file" id="datei" accept="application/json,.json" hidden>`;
}
$('listeL').addEventListener('input', e => { const i = e.target.dataset.notiz; if (i != null) { D.lz[i].n = e.target.value.slice(0, 200); sichern(); } });
$('listeL').addEventListener('click', e => {
  const w = e.target.dataset.weg; if (w != null) { const z = D.lz.splice(+w, 1)[0]; sichern(); lesezeichen(); stern(); melde('Lesezeichen gelöscht'); return void z; }
  if (e.target.id === 'raus') { const u = URL.createObjectURL(new Blob([JSON.stringify({ ls9doku: 1, lesezeichen: D.lz }, null, 2)], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = 'ls9-lesezeichen.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); }
  if (e.target.id === 'rein') $('datei').click();
});
$('listeL').addEventListener('change', async e => {
  if (e.target.id !== 'datei' || !e.target.files[0]) return;
  try { const r = JSON.parse(await e.target.files[0].text()); let n = 0; for (const z of r.lesezeichen) if (typeof z.a === 'string' && z.a in NACH && !D.lz.some(q => q.a === z.a)) { D.lz.push({ a: z.a, n: String(z.n || '').slice(0, 200) }); n++; } sichern(); lesezeichen(); stern(); melde(`${n} Lesezeichen übernommen`); } catch { melde('Diese Datei enthält keine Lesezeichen'); }
});
function reiterWahl(l) { $('tabK').setAttribute('aria-selected', !l); $('tabL').setAttribute('aria-selected', !!l); $('suche').value = ''; suchen(); $('listeK').hidden = !!l; $('listeL').hidden = !l; }
$('tabK').onclick = () => reiterWahl(0); $('tabL').onclick = () => reiterWahl(1);
const schublade = o => { document.body.classList.toggle('offen', o); $('menue').setAttribute('aria-expanded', o); };
$('menue').onclick = () => { const o = !document.body.classList.contains('offen') || !$('listeL').hidden; reiterWahl(0); schublade(o); };
$('lzListe').onclick = () => { const o = !document.body.classList.contains('offen') || $('listeL').hidden; reiterWahl(1); schublade(o); };
$('seite').addEventListener('click', e => { if (e.target.closest('a')) schublade(false); });

function suchen() {
  const w = $('suche').value.toLowerCase().split(/\s+/).filter(Boolean), L2 = $('tabL').getAttribute('aria-selected') === 'true';
  $('treffer').hidden = !w.length; $('listeK').hidden = !!w.length || L2; $('listeL').hidden = !!w.length || !L2; if (!w.length) return;
  const r = FLACH.filter(f => w.every(q => f.such.includes(q))).map(f => ({ f, g: w.reduce((g, q) => g + (ohne(f.x.t).toLowerCase().includes(q) ? 5 : 0) + (f.a.t.toLowerCase().includes(q) ? 3 : 0) + (f.k.titel.toLowerCase().includes(q) ? 1 : 0), 0) })).sort((a, b2) => b2.g - a.g);
  $('treffer').innerHTML = `<p class="leise">${r.length} Treffer${r.length > 40 ? ', die ersten 40' : ''}</p><ul>${r.slice(0, 40).map(({ f }) => `<li><a href="#${f.adr}">${f.x.t}<small>${kname(f.k)}, ${f.a.t}</small></a></li>`).join('')}</ul>`;
}
$('suche').oninput = suchen;

/* ---------- Anzeige eines Schritts ---------- */
let pos = -1, t0 = 0, jetztT = 0, auto = false, ganz = false, letzter = '', meldT;
function melde(s) { $('melder').textContent = s; clearTimeout(meldT); meldT = setTimeout(() => $('melder').textContent = '', 2500); }
function stern() { const f = FLACH[pos], an = f && D.lz.some(z => z.a === f.adr); ['stern', 'stern2'].forEach(i => { $(i).setAttribute('aria-pressed', !!an); $(i).textContent = an ? '★ Gemerkt' : '☆ Lesezeichen setzen'; }); }
function merken() { const f = FLACH[pos]; if (!f) return; const i = D.lz.findIndex(z => z.a === f.adr); if (i >= 0) D.lz.splice(i, 1); else D.lz.push({ a: f.adr, n: '' }); sichern(); stern(); lesezeichen(); melde(i >= 0 ? 'Lesezeichen entfernt' : speicherOk ? 'Lesezeichen gesetzt' : 'Lesezeichen gilt nur, solange die Seite offen ist'); }
$('stern').onclick = $('stern2').onclick = merken;

const feldSetzen = (id, kopfId, html) => { $(id).innerHTML = html || ''; $(id).hidden = !html; if (kopfId) $(kopfId).hidden = !html; };
function startseite() {
  const z = D.zuletzt && FLACH[NACH[D.zuletzt]];
  $('start').innerHTML = `<h1>LS9-16: alle Kapitel, Schritt für Schritt</h1><p>${FLACH.filter(f => !f.x.html).length} animierte Schritte. Jeder zeigt, was du am Pult drückst, was im Display erscheint und was du einstellst.</p><div class="knoepfe">${z ? `<a href="#${z.adr}">Weiter bei: ${z.x.t}</a>` : `<a href="#${FLACH[0].adr}">Mit Kapitel 1 anfangen</a>`}</div><ul class="kacheln">${KAPITEL.map(k => `<li><a href="#${k.id}/${k.ab[0].id}/1"><b>${k.nr ? k.nr + '. ' : ''}${k.titel}</b><span>${k.info}</span></a></li>`).join('')}</ul><p class="leise">Inoffizielle Doku. Bedienfeld und Menüs sind nach der <a href="${PDF}" target="_blank" rel="noopener">Bedienungsanleitung LS9-16/32</a> nachgezeichnet, die Texte sind eigene Formulierungen. Details können am Gerät und je nach Firmware abweichen.</p>`;
}
function zeige(n, fokus) {
  pos = n; t0 = jetztT; letzter = ''; const f = FLACH[n];
  $('start').hidden = !!f; $('schrittseite').hidden = !f || !!f.x.html; $('textseite').hidden = !f || !f.x.html; $('leiste').hidden = !f;
  if (!f) { auto = false; document.title = 'LS9-16 Doku'; startseite(); baum(); return; }
  const x = f.x, pf = kname(f.k); document.title = `${ohne(x.t)} – LS9-16 Doku`; D.gesehen[f.adr] = 1; D.zuletzt = f.adr; sichern();
  if (x.html) { $('pfad2').textContent = pf; $('titel2').innerHTML = x.t; $('html').innerHTML = x.html; }
  else {
    $('pfad').textContent = `${pf} · ${ohne(f.a.t)} · Schritt ${f.i + 1} von ${f.n}`; $('titel').innerHTML = x.t;
    $('figPult').hidden = !x.k.length; $('figSchirm').hidden = !x.v; $('schirmTitel').textContent = x.sch ? 'Schaubild' : 'Display'; $('schirmInfo').hidden = !!x.sch; $('schirm').classList.toggle('schema', !!x.sch);
    feldSetzen('tun', 'tunT', x.tun); feldSetzen('sehen', 'sehenT', x.sehen); $('sehenT').textContent = x.sch ? 'Erklärung' : x.v ? 'Im Display' : 'Wofür'; feldSetzen('setz', 'setzT', x.setz); feldSetzen('warn', null, x.warn); feldSetzen('tipp', null, x.tipp);
    const s = x.s || f.a.seite || f.k.s; $('quelle').innerHTML = s ? `Im Handbuch: Seite ${seiten(s)} · ${extern(PDF, 'ganzes PDF bei Yamaha')}` : '';
    $('abTitel').innerHTML = f.a.t; $('schritte').innerHTML = f.a.s.map((q, i) => `<li><a href="#${f.k.id}/${f.a.id}/${i + 1}" ${i === f.i ? 'aria-current="step"' : ''}>${q.t}</a></li>`).join('');
    beschriften({ ...(f.a.p || {}), ...(x.p || {}) });
  }
  $('zurueck').disabled = n === 0; $('weiter').disabled = n === FLACH.length - 1; stern(); baum(); if (fokus) { scrollTo(0, 0); }
}
function beschriften(p) {
  const l = p.l || '1'; for (let n = 1; n <= 16; n++) $('n' + n).textContent = (p.namen && p.namen[n]) || (l === '17' ? 'CH ' + (n + 16) : l === 'master' ? 'MIX ' + n : 'CH ' + n);
}
const gehe = n => { if (n >= 0 && n < FLACH.length) location.hash = FLACH[n].adr; };
function route() { const h = decodeURIComponent(location.hash.slice(1)); const n = h in NACH ? NACH[h] : -1; zeige(n, true); }
addEventListener('hashchange', route);
$('zurueck').onclick = () => gehe(pos - 1); $('weiter').onclick = $('pult').onclick = $('schirm').onclick = () => gehe(pos + 1);
const autoText = () => $('auto').textContent = auto ? 'Pause' : 'Abspielen';
$('auto').onclick = () => { auto = !auto; t0 = jetztT; autoText(); };
$('ganz').onclick = () => { ganz = !ganz; $('ganz').setAttribute('aria-pressed', ganz); $('ganz').textContent = ganz ? 'Heranzoomen' : 'Ganzes Pult'; };
addEventListener('keydown', e => { if (e.target.closest('input') || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'ArrowRight' && pos >= 0) gehe(pos + 1); else if (e.key === 'ArrowLeft' && pos >= 0) gehe(pos - 1); else if (e.key === 'b') merken(); else if (e.key === '/') { e.preventDefault(); schublade(true); reiterWahl(0); $('suche').focus(); } else if (e.key === 'Escape') schublade(false); });

/* ---------- Animation ---------- */
const DAUER = 8, weich = v => v < .5 ? 2 * v * v : 1 - Math.pow(-2 * v + 2, 2) / 2;
function bildlauf(ms) {
  jetztT = ms / 1000; requestAnimationFrame(bildlauf); const f = FLACH[pos]; if (!f) return; let e = jetztT - t0;
  if (auto && e > DAUER) { if (pos < FLACH.length - 1) { t0 = jetztT; gehe(pos + 1); } else { auto = false; autoText(); } return; }
  const x = f.x; if (x.html) return; const p = { ...(f.a.p || {}), ...(x.p || {}) }, u = ruhig ? 5 : e % DAUER, z4 = ruhig ? 0 : jetztT;
  if (x.v) { const s = x.v(u > 4.2, z4); if (s !== letzter) { letzter = s; const g = '<g class="sf">' + s + '</g>'; $('schirm').innerHTML = g; $('mini').innerHTML = x.sch ? '' : g; } } else if (letzter !== '-') { letzter = '-'; $('mini').innerHTML = '<g class="sf">' + view({}) + '</g>'; }
  if (!x.k.length) return;
  const teil = Math.min(x.k.length - 1, Math.floor(Math.max(0, u - 1.3) / (6.7 / x.k.length))), paar = String(x.k[teil]).split('+'), k = paar[0], [cx, cy, rr] = TASTE[k];
  const z = ganz || ruhig || p.weit ? 0 : weich(Math.max(0, Math.min(1, (u - 1) / .9))), b2 = 1000 - 570 * z, h = b2 * .64;
  $('pult').setAttribute('viewBox', `${Math.max(0, Math.min(1000 - b2, cx - b2 / 2))} ${Math.max(0, Math.min(640 - h, cy - h / 2))} ${b2} ${h}`); $('wo').textContent = paar.map(tname).join(' + ');
  const puls = ruhig ? 0 : Math.abs(Math.sin(jetztT * 3.2)); $('ring').setAttribute('cx', cx); $('ring').setAttribute('cy', cy); $('ring').setAttribute('r', rr + puls * 6); $('hand').setAttribute('transform', `translate(${cx + 3 + puls * 5},${cy + 5 + puls * 5})`);
  const r2 = $('ring2'); if (paar[1]) { const [ax, ay, ar] = TASTE[paar[1]]; r2.setAttribute('opacity', 1); r2.setAttribute('transform', `translate(${ax},${ay})`); r2.firstChild.setAttribute('r', ar + puls * 6); } else r2.setAttribute('opacity', 0);
  const an = ruhig || Math.sin(jetztT * 8) > 0, ebene = { 1: 'l1', 17: 'l17', master: 'master', cus: 'custom' }[p.l || '1'], hell = new Set([ebene, ...(p.lit || [])]);
  for (const id in TASTE) { const l = $('l_' + id); if (!l) continue; const ein = hell.has(id) || ((p.blink || []).includes(id) && an) || (/^on/.test(id) && !(p.aus || []).includes(id) && !(p.blink || []).includes(id)); l.setAttribute('fill', ein ? (/^on/.test(id) ? '#ff9a2a' : /^cue/.test(id) ? '#ffd21f' : '#52f08a') : '#000'); }
  const w = !ruhig && k === 'wheel' ? jetztT * 3 : 0; $('dimple').setAttribute('cx', 896 + 34 * Math.sin(w)); $('dimple').setAttribute('cy', 228 - 34 * Math.cos(w));
  for (const n of [...Array(16).keys()].map(v => v + 1).concat('st')) {
    let v = p.f && p.f[n] != null ? p.f[n] : .72; if ((p.move || []).includes(n) && !ruhig) v = .5 + .3 * Math.sin(jetztT * 1.6); $('f' + n).setAttribute('transform', `translate(0,${(572 - v * 84).toFixed(1)})`);
    if (n !== 'st') { const g = (p.pegel || []).includes(n) ? (ruhig ? 4 : 2 + Math.round(2.4 * Math.abs(Math.sin(jetztT * 2.3 + n)))) : 0; for (let q = 0; q < 6; q++) $(`v${n}_${q}`).setAttribute('fill', 5 - q < g ? (q === 0 ? '#ff5a4a' : q < 3 ? '#f2d21c' : '#5fe04a') : '#1d3a28'); }
  }
}
$('pult').innerHTML = bedienfeld(); lesezeichen(); route(); requestAnimationFrame(bildlauf);
