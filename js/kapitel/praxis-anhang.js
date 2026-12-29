'use strict';
const STL = { ch: 'ST L', name: 'STEREO' }, MT1 = { ch: 'MTRX1' }, SF = { art: 'from', von: 'ST L', vonn: 'STEREO' };
const PS = { l: 'cus', namen: { 1: 'MT 1' }, lit: ['selst'], blink: ['mm1'], f: { 1: 0 } }, PM = { l: 'cus', namen: { 1: 'MT 1' }, lit: ['sel1'], f: { 1: 0 } };
const tab = (k, z) => `<div class="rolle"><table><thead><tr>${k.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${z.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
KAPITEL.push({
  id: 'sub', titel: 'Praxis: Sub über Matrix', info: 'Tops am Main, Mono-Sub an OMNI 1. Main regelt alles, ein eigener Fader nur den Bass', ab: [
    { id: 'plan', t: 'Ziel', s: [
      bild('Das bauen wir', (a, t) => anlage({}, t), 'Der Main geht an die Tops und zusätzlich <b>hinter seinem Fader</b> in Matrix 1. Die Matrix geht an den Sub.', { warn: 'Vor dem Umpatchen die Sub-Endstufe stumm oder ganz leise drehen.' })
    ] },
    { id: 'mono', t: 'Matrix 1 auf Mono', seite: '213–214', s: [
      setupBis('SYSTEM SETUP', () => system({})),
      st('MATRIX BUS SETUP öffnen', ce, a => a ? busSetup({ art: 'matrix' , k: { 0: { mono: false } } }) : system({ cur: 'matrix' }), 'Bei BUS SETUP ' + CE('MATRIX'), 'Das Fenster MATRIX BUS SETUP.'),
      st('MONOx2 wählen', ce, a => busSetup({ art: 'matrix', cur: 'mo0', k: { 0: { mono: a } } }), 'Zeile MATRIX 1/2: ' + CE('MONOx2'), 'Matrix 1 ist jetzt ein eigener Mono-Weg.', { setz: 'MATRIX 1/2: <b>MONOx2</b>', tipp: 'Leuchtet MONOx2 schon, nichts ändern.' }),
      zu(() => busSetup({ art: 'matrix', cur: 'close', k: { 0: { mono: true } } }))
    ] },
    { id: 'fader', t: 'Matrix 1 auf einen Fader', seite: '92–94', s: [
      setupBis('USER SETUP', () => benutzer({})),
      st('CUSTOM FADER LAYER', ce, a => a ? faderEbene({}) : benutzer({ cur: 'cfl' }), CE('CUSTOM FADER LAYER') + ' Linke Spalte, nicht „for Guest“.', 'Die Belegung der 16 Fader.'),
      st('Feld 1 = MTRX1', cwe, a => faderEbene({ cur: 'f1', k: { 1: a ? 'MTRX1' : 'CH 1' } }), 'Cursor auf Feld <b>1</b>, Wählrad bis <b>MTRX1</b>, [ENTER].', 'In Feld 1 steht MTRX1.', { setz: 'Feld 1: <b>MTRX1</b>. Brauchst du Fader 1 anders, nimm ein freies Feld.' }),
      st('Ebene aufrufen', ['custom'], () => view(MT1), 'Fenster schließen, dann <b>[CUSTOM FADER]</b> drücken.', 'Fader 1 heißt jetzt MT 1.', { p: PM })
    ] },
    { id: 'post', t: 'Main in die Matrix (POST)', seite: '74–78', p: PS, s: [
      st('STEREO wählen', ['selst', 'home'], () => view(STL), '<b>[SEL]</b> über dem STEREO-Fader, dann <b>[HOME]</b>.', 'Oben links ST L, links <b>To MTRX</b>.', { p: { blink: [] } }),
      st('Matrix 1 als Ziel', ['mm1'], () => view({ ...STL, cur: 'send1' }), 'MIX/MATRIX <b>[1]</b> genau <b>einmal</b> drücken.', 'LED 1 blinkt, der Cursor steht auf Regler 1.', { warn: 'Zweimal gedrückt startet SENDS ON FADER. Dann mit [HOME] zurück.' }),
      st('PRE ausschalten', ce, a => a ? sendFenster({ ...SF, cur: 'pre', k: { alle: { pre: true }, 1: { pre: false } } }) : sendFenster({ ...SF, cur: 'pre' }), CE('SEND') + ' Dort Cursor auf <b>PRE</b> bei MTRX1. Ist es hell, [ENTER].', 'Dunkel heißt POST: Die Matrix folgt dem Main-Fader.', { setz: 'PRE: <b>aus</b>', tipp: 'Das Handbuch zeigt dieses Fenster nur für MIX 1. Zeigt deines stattdessen Quellen, schalte PRE bei ST L und ST R aus.' }),
      st('Send an, Pegel 0 dB', cw, a => sendFenster({ ...SF, cur: 'level', k: { alle: { pre: true }, 1: { pre: false, l: a ? .75 : 0 } } }), 'ON muss leuchten. ' + CW('LEVEL', '0.00'), 'Unter dem Regler steht 0.00.', { setz: 'ON: <b>an</b>, LEVEL: <b>0.00</b>' }),
      st('Rechte Seite prüfen', ['selst'], () => view({ ch: 'ST R', name: 'STEREO', port: 'OMNI|8', cur: 'send1', sends: { 1: .75 } }), 'Fenster schließen. STEREO-<b>[SEL]</b> noch einmal drücken.', 'Bei ST R soll Regler 1 ebenfalls 0.00 zeigen. Falls nicht: genauso einstellen.')
    ] },
    { id: 'patch', t: 'Matrix 1 auf OMNI 1', seite: '69, 95–96', p: PM, s: [
      st('Matrix 1 wählen', ['sel1', 'home'], () => view(MT1), 'Auf dem CUSTOM-Layer <b>[SEL]</b> 1, dann <b>[HOME]</b>.', 'Oben links MTRX1.'),
      st('Port-Fenster öffnen', ce, a => a ? patchName({ ch: 'MTRX1' }) : view({ ...MT1, cur: 'port' }), 'Cursor auf die graue Schaltfläche bei PATCH, [ENTER].', 'Das Fenster PATCH / NAME.'),
      st('OMNI 1 wählen', ce, a => patchName({ ch: 'MTRX1', port: a ? 'OMNI|1' : '----', cur: 'f0' }), 'Reiter OMNI/2TR OUT, ' + CE('OMNI 1'), 'OMNI 1 wird weiß.', { setz: 'Port: <b>OMNI 1</b>', warn: 'MIX 1 verliert damit diesen Ausgang. Hing dort ein Monitor, braucht er eine andere Buchse.' })
    ] },
    { id: 'tief', t: 'Tiefpass, nur falls nötig', seite: '116', p: PM, s: [
      st('Tiefpass einschalten', ce, a => eqFenster({ ch: 'MTRX1', aus: 1, band: 3, cur: 'lpf', eq: [EQ0[0], EQ0[1], EQ0[2], a ? { f: 100, g: 0, t: 'lpf' } : EQ0[3]] }), 'Bei MTRX1 ' + CE('EQ') + ' Beim Band HIGH das rechte Symbol (Tiefpass) einschalten.', 'Die Kurve fällt nach oben ab.', { warn: 'Nur wenn Sub oder Endstufe keine eigene Frequenzweiche haben.' }),
      st('Frequenz einstellen', cw, a => eqFenster({ ch: 'MTRX1', aus: 1, band: 3, cur: 'f3', eq: [EQ0[0], EQ0[1], EQ0[2], { f: a ? 100 : 400, g: 0, t: 'lpf' }] }), CW('F beim Band HIGH'), 'Darüber lässt der Filter immer weniger durch.', { setz: 'Etwa <b>100 Hz</b>, nach Datenblatt des Subs.', tipp: 'Die Tops laufen dabei weiter über den vollen Bereich.' })
    ] },
    { id: 'test', t: 'Pegel und Test', p: { ...PM, lit: [] }, s: [
      st('Matrix-Fader hochfahren', ['on1', 'fader1'], a => view({ ...MT1, port: 'OMNI|1', fader: a ? .75 : 0 }), 'Fader 1: <b>[ON]</b> an, langsam auf <b>0 dB</b>. Danach die Sub-Endstufe aufdrehen.', 'Im Display steht 0.00.', { p: { move: [1] } }),
      st('Main bewegen', ['faderst'], (a, t) => anlage({ demo: 1 }, t), 'Leise Musik abspielen, <b>STEREO-Fader</b> bewegen.', 'Tops und Sub werden gemeinsam lauter und leiser.', { sch: true, p: { f: { 1: .72 }, move: ['st'] }, warn: 'Bleibt der Sub gleich laut, steht der Send noch auf PRE.' }),
      st('Nur den Sub bewegen', ['fader1'], (a, t) => anlage({ demo: 1 }, t), '<b>Fader 1</b> bewegen.', 'Nur der Bass ändert sich.', { sch: true, p: { move: [1] }, warn: 'Kommt nichts: [ON] 1, Send ON, Patch OMNI 1 und Endstufe prüfen.' }),
      st('Als Szene speichern', ['scene', 'cursor', 'enter'], () => szenen({ wahl: 5, cur: 'store' }), '<b>[SCENE MEMORY]</b>, freie Nummer wählen, <b>STORE</b>.', 'Bus, Sends und Patch sind gespeichert. Die Belegung des CUSTOM-Layers gehört zum Benutzer und bleibt ohnehin.')
    ] }
  ]
}, {
  id: 'anhang', titel: 'Anhang', info: 'Fehlersuche, Tastenfunktionen, Effekttypen, Werkszuordnung', ab: [
    { id: 'fehler', t: 'Fehlersuche', html: tab(['Problem', 'Zuerst prüfen'], [
      ['Pult geht nicht an, alles dunkel', 'Netzschalter hinten. Kontrast: [HOME] halten und Wählrad drehen.'],
      ['Kein Ton kommt hinein', 'Patch des Kanals, Gain, [ON], Fader, ATT im EQ. Ein eingeschalteter INSERT ohne Rückweg macht den Kanal stumm.'],
      ['Kein Ton kommt heraus', '[ON] bei STEREO, Ausgangs-Patch, bei LCR den CSR-Wert.'],
      ['Kopfhörer stumm', 'PHONES LEVEL an der Vorderseite, Quelle im MONITOR-Bildschirm, Dimmer.'],
      ['Zu leise', 'Gain, Fader von Kanal und Ausgang, EQ und ATT, Threshold von Gate und Kompressor. Der METER-Bildschirm zeigt, wo der Pegel fehlt.'],
      ['Verzerrt', 'Gain zu hoch, EQ zu stark angehoben, STEREO-Fader zu hoch, Wordclock falsch.'],
      ['Fader reagiert unerwartet', 'SENDS ON FADER oder FADER ASSIGN beim Grafik-EQ ist noch an.'],
      ['Im Kopfhörer nur ein Kanal', 'Eine [CUE]-Taste ist an. CUE [CLEAR] drücken.'],
      ['Lautstärke eines Kanals pumpt', 'DYNA 1 steht auf DUCKING.'],
      ['Knacken bei digitalen Geräten', 'Wordclock abgleichen. Läuft Oszillator oder Talkback?'],
      ['Ton kommt verzögert', 'Delay am Ausgangs-Port.'],
      ['Send-Regler ohne Wirkung', 'Send ON? Bus auf VARI? Bei POST: Kanalfader oben?'],
      ['Szene lässt sich nicht speichern', 'Platz ist geschützt (Schloss oder R).'],
      ['Szene lädt nicht alles', 'Recall Safe, Focus oder Benutzerrechte.'],
      ['Fader brauchen lange beim Laden', 'Fade-Zeit der Szene.'],
      ['USB-Speichern geht nicht', 'Stick schreibgeschützt oder voll, FAT16 oder FAT32 nötig, Recorder spielt gerade ab.'],
      ['MIDI ohne Wirkung', 'Port, Kanal und Betriebsart. Ist der Programmnummer etwas zugewiesen?']
    ]) + '<p class="leise">Eigene Zusammenfassung nach S. 270–271 der Bedienungsanleitung.</p>' },
    { id: 'tasten', t: 'Funktionen für USER DEFINED KEYS', html: tab(['Funktion', 'Auswahl', 'Wirkung'], [
      ['SCENE', 'RECALL, STORE, ▲, ▼, INC/DEC RECALL, DIRECT RECALL, RECALL UNDO, STORE UNDO', 'Szenen laden, speichern, weiterschalten'],
      ['TALKBACK', 'TALKBACK ON (LATCH oder UNLATCH), SELECTED CH ASSIGN', 'Sprechen, rastend oder solange gedrückt'],
      ['OSCILLATOR', 'OSCILLATOR ON, SELECTED CH ASSIGN', 'Testsignal schalten'],
      ['CUE CLEAR', '', 'Löscht jedes Vorhören'],
      ['MONITOR', 'MONITOR ON, SOURCE SELECT, DIMMER ON, MONO MONITOR, MONITOR ON MASTER FADER, SELECTED CH ASSIGN', 'Abhöre steuern'],
      ['EFFECT BYPASS', 'RACK 5–8', 'Effekt umgehen'],
      ['TAP TEMPO', 'CURRENT PAGE, RACK 5–8', 'Tempo eintippen'],
      ['MUTE MASTER', 'MUTE GROUP 1–8', 'Mute-Gruppe schalten'],
      ['METER', 'PEAK HOLD ON, STEREO/MONO(C) SEL', 'Pegelanzeige umschalten'],
      ['PAGE CHANGE', 'PAGE BOOKMARK, CLOSE POPUP', 'Seite merken (zwei Sekunden halten) und wieder aufrufen'],
      ['CH SELECT', 'INC, DEC', 'Nächster oder voriger Kanal'],
      ['SET BY SEL', '+48V, ø, PRE SEND, TO STEREO, TO MONO, TO LCR, INSERT ON, DIRECT OUT', 'Taste halten und mit [SEL] an vielen Kanälen schalten'],
      ['SET DEFAULT VALUE', '', 'Halten und Regler drücken: Vorgabewert'],
      ['SET NOMINAL LEVEL', '', 'Halten und [SEL] drücken: Fader auf Nennpegel'],
      ['SENDS ON FADER', 'MIX 1–16, MATRIX 1–8', 'Direkt in den Modus für diesen Bus'],
      ['GEQ', 'FADER ASSIGN', 'EQ-Bänder auf die Fader legen'],
      ['RECORDER', 'TRANSPORT, DIRECT PLAY', 'Aufnahme und Wiedergabe. AUTOREC startet mit einem Druck.'],
      ['HELP', '', 'Hilfefenster'],
      ['LS9 EDITOR', 'verschiedene Fenster', 'Steuert die Computersoftware']
    ]) + '<p class="leise">Nach S. 257–259 der Bedienungsanleitung.</p>' },
    { id: 'effekte', t: 'Effekttypen', html: tab(['Gruppe', 'Typen', 'Klang'], [
      ['Hall', 'REVERB HALL, ROOM, STAGE, PLATE, ST REVERB', 'Saal, Raum, Bühne, Platte, echter Stereo-Hall'],
      ['REV-X', 'REV-X HALL, ROOM, PLATE', 'Neuerer Algorithmus, dichter und mit weicherem Ausklang'],
      ['Reflexionen', 'EARLY REF., GATE REVERB, REVERSE GATE', 'Kurze Räume, abgeschnittener oder rückwärts laufender Hall'],
      ['Delay', 'MONO DELAY, STEREO DELAY, MOD.DELAY, DELAY LCR, ECHO', 'Einfach, stereo, moduliert, dreifach, über Kreuz'],
      ['Modulation', 'CHORUS, FLANGE, SYMPHONIC, PHASER, AUTO PAN, TREMOLO, ROTARY, RING MOD., MOD.FILTER', 'Bewegung und Breite'],
      ['Tonhöhe', 'HQ.PITCH, DUAL PITCH', 'Verstimmen und Transponieren. HQ.PITCH nur Rack 5 und 7'],
      ['Verzerrung', 'DISTORTION, AMP SIMULATE', 'Zerre und Gitarrenverstärker'],
      ['Dynamisch', 'DYNA.FILTER, DYNA.FLANGE, DYNA.PHASER', 'Reagieren auf die Lautstärke'],
      ['Kombinationen', 'REV+CHORUS, REV→CHORUS, REV+FLANGE, REV→FLANGE, REV+SYMPHO., REV→SYMPHO., REV→PAN, DELAY+ER., DELAY→ER., DELAY+REV, DELAY→REV, DIST→DELAY', '+ heißt nebeneinander, → hintereinander'],
      ['Filter und Dynamik', 'MULTI FILTER, M.BAND DYNA., M.BAND COMP', 'Dreibandfilter, Mehrbandkompressor'],
      ['Sampler', 'FREEZE', 'Kurze Aufnahme abspielen. Nur Rack 5 und 7']
    ]) + '<p class="leise">Nach S. 232 der Bedienungsanleitung.</p>' },
    { id: 'patch', t: 'Zuordnung ab Werk (LS9-16)', html: tab(['Von', 'Nach'], [
      ['INPUT-Buchsen 1–16', 'CH 1–16'], ['Slot-Eingänge 1–16', 'CH 17–32'], ['Rack 5–8, Ausgang L/R', 'ST IN 1–4'], ['MIX 1–6', 'OMNI OUT 1–6'], ['STEREO L/R', 'OMNI OUT 7–8 und 2TR OUT DIGITAL'], ['MIX 13–16', 'Eingänge der Racks 5–8'], ['2TR IN DIGITAL', 'keinem Kanal']
    ]) + '<p class="leise">Diesen Stand stellt Szene 000 wieder her: <a href="#k04/reset/1">Mit leerem Pult anfangen</a>.</p>' },
    { id: 'grenzen', t: 'Was hier fehlt', html: `<p>Diese Doku beschreibt die Bedienung aus allen 20 Kapiteln. Die langen Nachschlagetabellen aus dem Anhang der Bedienungsanleitung sind nicht enthalten:</p><ul><li>vollständige EQ- und Dynamik-Preset-Listen</li><li>alle Effektparameter mit Wertebereichen</li><li>NRPN-Zuordnung und MIDI-Datenformat</li><li>Fehlermeldungen des Displays</li><li>elektrische Daten, Steckerbelegung, Blockschaltbild</li></ul><p>Du findest sie in der <a href="https://www.manualslib.de/manual/11741/Yamaha-Ls9-16.html?page=225#manual" target="_blank" rel="noopener">Bedienungsanleitung ab S. 225</a>.</p>` }
  ]
});
