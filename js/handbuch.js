/* Handbuch-Ansicht: zeigt das PDF, das der Nutzer einmal auswählt. Es liegt nur in seinem Browser (IndexedDB). */
'use strict';
const PDF = 'https://data.yamaha.com/files/download/other_assets/7/335777/ls9_de_om_j0.pdf', SEITEN = 290;
const $ = i => document.getElementById(i);
let doc = null, nr = Math.max(1, parseInt(new URLSearchParams(location.search).get('seite'), 10) || 1), zoom = 1, lauf = 0, aufgabe = null;
pdfjsLib.GlobalWorkerOptions.workerSrc = 'js/pdfjs/pdf.worker.min.js';
$('laden').href = `${PDF}#page=${nr}`;
const melde = t => { $('meldung').textContent = t; };

/* ---------- Ablage ---------- */
const lager = (art, tun) => new Promise((ok, nein) => {
  const a = indexedDB.open('ls9doku', 1);
  a.onupgradeneeded = () => a.result.createObjectStore('dateien');
  a.onerror = () => nein(a.error);
  a.onsuccess = () => { const t = a.result.transaction('dateien', art), r = tun(t.objectStore('dateien')); t.oncomplete = () => { a.result.close(); ok(r.result); }; t.onerror = t.onabort = () => { a.result.close(); nein(t.error); }; };
});
const holen = () => lager('readonly', s => s.get('handbuch'));
const ablegen = d => lager('readwrite', s => s.put(d, 'handbuch'));
const loeschen = () => lager('readwrite', s => s.delete('handbuch'));

/* ---------- Anzeige ---------- */
function zustand(da) {
  $('einrichten').hidden = da;
  for (const i of ['blatt', 'blaettern', 'zoom', 'weg']) $(i).hidden = !da;
}
async function oeffnen(daten) {
  const neu = await pdfjsLib.getDocument({ data: daten.slice(0), isEvalSupported: false }).promise;
  if (doc) doc.destroy();
  doc = neu; $('von').textContent = '/ ' + doc.numPages; $('nr').max = doc.numPages; zustand(true); await zeigen(nr);
}
async function zeigen(n, oben = true) {
  if (!doc) return;
  nr = Math.min(Math.max(1, n || 1), doc.numPages); const meins = ++lauf;
  $('nr').value = nr; $('vor').disabled = nr === 1; $('nach').disabled = nr === doc.numPages;
  $('kleiner').disabled = zoom <= 1; $('groesser').disabled = zoom >= 3;
  document.title = `Handbuch Seite ${nr} – LS9-16 Doku`;
  try { history.replaceState(null, '', '?seite=' + nr); } catch (e) { /* bei file:// nicht überall erlaubt */ }
  if (aufgabe) aufgabe.cancel();
  try {
    const s = await doc.getPage(nr); if (meins !== lauf) return;
    const breit = Math.min($('blatt').clientWidth, 900) * zoom, roh = s.getViewport({ scale: 1 });
    let f = breit / roh.width * Math.max(2, devicePixelRatio || 1); f = Math.min(f, Math.sqrt(12e6 / (roh.width * roh.height)));
    const v = s.getViewport({ scale: f }), neu = document.createElement('canvas');
    neu.width = Math.floor(v.width); neu.height = Math.floor(v.height);
    aufgabe = s.render({ canvasContext: neu.getContext('2d'), viewport: v }); await aufgabe.promise; if (meins !== lauf) return;
    const b = $('bild'); b.width = neu.width; b.height = neu.height; b.style.width = breit + 'px'; b.getContext('2d').drawImage(neu, 0, 0);
    b.setAttribute('aria-label', `Handbuch, Seite ${nr}`); if (oben) { scrollTo(0, 0); $('blatt').scrollLeft = 0; }
  } catch (e) { if (e.name !== 'RenderingCancelledException') melde('Diese Seite lässt sich nicht anzeigen.'); }
}

/* ---------- Bedienung ---------- */
$('datei').addEventListener('change', async e => {
  const d = e.target.files[0]; e.target.value = ''; if (!d) return;
  melde('PDF wird geöffnet …');
  let daten; try { daten = await d.arrayBuffer(); await oeffnen(daten); } catch (x) { zustand(false); melde('Das ist kein lesbares PDF. Wähle die Datei ls9_de_om_j0.pdf.'); return; }
  const t = []; if (doc.numPages !== SEITEN) t.push(`Diese Datei hat ${doc.numPages} Seiten, das deutsche LS9-Handbuch hat ${SEITEN}. Die Seitenlinks passen dann vielleicht nicht.`);
  try { await ablegen(daten); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (x) { t.push('Dieser Browser konnte das PDF nicht speichern. Beim nächsten Mal musst du es neu auswählen.'); }
  melde(t.join(' '));
});
$('entfernen').addEventListener('click', async () => { try { await loeschen(); } catch (e) { melde('Das PDF ließ sich nicht entfernen.'); return; } if (doc) doc.destroy(); doc = null; lauf++; zustand(false); melde('Das PDF ist aus diesem Browser entfernt.'); scrollTo(0, 0); });
$('vor').addEventListener('click', () => zeigen(nr - 1)); $('nach').addEventListener('click', () => zeigen(nr + 1));
$('nr').addEventListener('change', e => zeigen(parseInt(e.target.value, 10) || nr));
$('kleiner').addEventListener('click', () => { zoom = Math.max(1, zoom - .5); zeigen(nr, false); });
$('groesser').addEventListener('click', () => { zoom = Math.min(3, zoom + .5); zeigen(nr, false); });
addEventListener('keydown', e => { if (e.target.id === 'nr' || !doc) return; if (e.key === 'ArrowRight' && nr < doc.numPages) zeigen(nr + 1); if (e.key === 'ArrowLeft' && nr > 1) zeigen(nr - 1); });
let w = innerWidth, z; addEventListener('resize', () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(z); z = setTimeout(() => zeigen(nr, false), 150); });

(async () => {
  let d = null; try { d = await holen(); } catch (e) { /* kein Speicher erlaubt */ }
  if (!d) { zustand(false); return; }
  try { await oeffnen(d); } catch (e) { zustand(false); melde('Das gespeicherte PDF lässt sich nicht öffnen. Bitte wähle es neu aus.'); }
})();
