/* Kurzschreibweisen für die Kapiteldateien.
   Ein Schritt: st(Titel, Tasten, Anzeige(nachher, zeit), "Am Pult", "Im Display", Extras)
   Extras: setz, warn, tipp, p (Pultzustand), s (Seite im Original), sch (Schaubild statt Menü) */
'use strict';
const KAPITEL = [];
const st = (t, k, v, tun, sehen, o = {}) => ({ t, k: k || [], v, tun, sehen, ...o });
const bild = (t, v, text, o = {}) => ({ t, k: [], v, tun: '', sehen: text, sch: true, ...o });
const CE = x => `Cursor auf <b>${x}</b>, dann <b>[ENTER]</b>.`;
const CW = (x, w = '') => `Cursor auf <b>${x}</b>, dann <b>Wählrad</b> oder [DEC]/[INC]${w ? ': ' + w : ''}.`;
const ce = ['cursor', 'enter'], cw = ['cursor', 'wheel'], cwe = ['cursor', 'wheel', 'enter'];
const zu = (v, o = {}) => st('Fenster schließen', ce, v, CE('CLOSE') + ' Das ✕ oben rechts oder [HOME] geht auch.', 'Das Fenster verschwindet, die Einstellung gilt schon.', o);
const setupBis = (wohin, v) => st(wohin + ' öffnen', ['setup'], v, `<b>[SETUP]</b> drücken, so oft bis oben <b>${wohin}</b> steht.`, `Der Bildschirm ${wohin}. [SETUP] schaltet reihum durch die drei Setup-Seiten.`);
