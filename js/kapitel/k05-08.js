'use strict';
const MM_AUSSER_1 = Array.from({ length: 15 }, (_, i) => 'mm' + (i + 2));
KAPITEL.push({
  id: 'k05', nr: 5, titel: 'Eingangskanäle', s: '53–66', info: 'Name, Vorverstärker, Panorama, LCR und MIX-Wege', ab: [
    { id: 'fluss', t: 'Signalfluss', s: [
      bild('Reihenfolge im Kanal', (a, t) => signalkette({ titel: 'INPUT-Kanal', b: [['HA', 'Gain, +48V, ø'], ['HPF', 'Tiefen weg'], ['ATT', 'Pegel vor EQ'], ['EQ', '4 Bänder'], ['DYNA 1', 'Gate'], ['DYNA 2', 'Kompressor'], ['LEVEL', 'Fader'], ['ON', 'Kanal an/aus'], ['PAN', 'zu ST/MONO'], ['MIX SEND', 'PRE oder POST']], akt: [6, 7], fuss: ['PRE-Sends zweigen vor dem Fader ab, POST-Sends nach ON.'] }, t), 'INPUT-Kanäle sind mono. Die ST-IN-Kanäle sind stereo, dort wird aus PAN der Regler BAL.', { s: '53–54' })
    ] },
    { id: 'name', t: 'Name und Symbol', s: [
      st('Fenster öffnen', ['sel1', 'home', 'cursor', 'enter'], a => a ? patchName({ ch: 'CH 1', port: 'IN|1' }) : view({ cur: 'port' }), 'Kanal wählen, [HOME]. Cursor auf die graue <b>Port-Schaltfläche</b> im Feld HA, [ENTER].', 'Das Fenster <b>PATCH / NAME</b>.', { s: '55', p: { lit: ['sel1'] } }),
      st('Symbol wählen', ce, a => patchName({ ch: 'CH 1', port: 'IN|1', symbole: 1, cur: 'symbol', farbe: a ? '#5fbf4a' : '' }), 'Cursor auf das <b>Symbol</b>, [ENTER]. Dann Bild und eine der acht Hintergrundfarben wählen.', 'Das Symbol erscheint oben links im Display, sobald der Kanal gewählt ist.', { s: '55', p: { lit: ['sel1'] }, tipp: 'Die Anordnung der Symbole ist hier vereinfacht dargestellt.' }),
      st('Name eintippen', ce, a => patchName({ ch: 'CH 1', port: 'IN|1', tast: 1, name: a ? 'Gesang' : 'Ges', cur: 'name' }), 'Cursor auf das <b>Namensfeld</b>, [ENTER]. Dann über die Tastatur schreiben.', 'Fertige Vorschläge wie Vocal oder Kick gibt es auch.', { s: '56', p: { lit: ['sel1'] } }),
      zu(() => patchName({ ch: 'CH 1', port: 'IN|1', name: 'Gesang', cur: 'close' }), { s: '56' })
    ] },
    { id: 'ha', t: 'Vorverstärker (HA)', s: [
      st('HA / PATCH öffnen', ['sel1', 'home', 'cursor', 'enter'], a => a ? haPatch({}) : view({ cur: 'ha' }), 'Kanal wählen, [HOME]. ' + CE('HA'), 'Acht Kanäle nebeneinander. Mit [SEL] an Kanal 9 springt das Fenster auf 9–16.', { s: '57', p: { lit: ['sel1'] } }),
      st('Gain', cw, a => haPatch({ cur: 'gain', pegel: a ? .7 : .4, k: { 1: { g: a ? .75 : .5, gt: a ? '-30' : '-10' } } }), CW('GAIN'), 'Die Anzeige rechts daneben zeigt den Eingangspegel.', { s: '57' }),
      st('Phantomspeisung', ce, a => haPatch({ cur: 'v48', k: { 1: { v: a } } }), CE('+48V'), 'Rot heißt: 48 Volt liegen an der Buchse.', { s: '57', warn: 'Vorher Endstufen stumm. Nur einschalten, wenn das Gerät Phantomspeisung braucht. Der Schalter +48V MASTER in SYSTEM SETUP muss an sein.' }),
      st('Phase drehen', ce, a => haPatch({ cur: 'ph', k: { 1: { ph: a } } }), CE('ø'), 'Die Schaltfläche wird farbig, die Phase ist umgekehrt.', { s: '58', tipp: 'Typischer Fall: zweites Mikrofon unter der Snare.' })
    ] },
    { id: 'pan', t: 'Auf STEREO und MONO', s: [
      st('Fenster öffnen', ['sel1', 'home', 'cursor', 'enter'], a => a ? zuStereo({}) : view({ cur: 'panp' }), 'Kanal wählen, [HOME]. ' + CE('PAN'), 'Das Fenster <b>TO STEREO / MONO</b>.', { s: '59', p: { lit: ['sel1'] } }),
      st('Betriebsart wählen', ce, a => zuStereo({ cur: 'mode', k: { 1: { lcr: a } } }), CE('MODE') + ' Jeder Druck wechselt.', 'Die grüne Raute steht bei <b>ST</b> oder <b>LCR</b>.', { s: '59', setz: 'ST/MONO: getrennte Schalter für beide Busse. LCR: ein gemeinsamer Mix auf links, Mitte, rechts.' }),
      st('ST und MONO schalten', ce, a => zuStereo({ cur: 'mono', k: { 1: { mono: a } } }), CE('ST') + ' Genauso MONO.', 'ST leuchtet rötlich, MONO gelb.', { s: '59' }),
      st('Panorama', cw, a => zuStereo({ cur: 'pan', k: { 1: { pan: a ? .75 : .5, pt: a ? 'R31' : 'C' } } }), CW('PAN'), 'Mittelstellung ist C.', { s: '59' }),
      st('LCR: Anteil der Mitte', cw, a => zuStereo({ cur: 'csr', k: { 1: { lcr: 1, csr: a ? 100 : 0 } } }), CW('CSR'), 'CSR verteilt das Signal zwischen L/R und dem Mittenlautsprecher.', { s: '60–61', setz: '0 %: normales Stereo-Panorama, Mitte stumm. 100 %: Mitte voll beteiligt.' }),
      st('MONO-Bus regeln', ['custom', 'on1', 'fader1'], () => view({ ch: 'MONO', name: 'MONO' }), 'Der MONO-Kanal braucht am LS9-16 einen Platz auf dem <b>CUSTOM</b>-Layer.', 'Dort regelst du ihn mit [ON] und Fader wie jeden anderen Kanal.', { s: '61', p: { l: 'cus', namen: { 1: 'MONO' }, move: [1] } })
    ] },
    { id: 'mix', t: 'Auf MIX-Wege (Monitor, Effekt)', s: [
      bild('PRE oder POST', () => tabelle({ titel: 'Wo wird abgegriffen?', kopf: ['Einstellung', 'Folgt dem Fader?', 'Typisch für'], breiten: [170, 160, 210], z: [['PRE EQ', 'nein', 'Monitor ohne EQ'], ['PRE FADER', 'nein', 'Monitor'], ['POST ON', 'ja', 'Effektwege, Subs'], ['FIXED-Bus', 'fester Pegel', 'Gruppen, Aufnahme']], akt: 1, fuss: ['PRE EQ oder PRE FADER legst du je Bus fest:', 'Kapitel 20, MIX BUS SETUP.'] }), 'Für Bühnenmonitore nimmst du fast immer <b>PRE</b>. So ändert dein Fader nichts auf der Bühne.', { s: '62' }),
      st('Weg 1: am Regler', ['sel1', 'mm1', 'send'], a => view({ cur: 'send1', sends: { 1: a ? .75 : 0 } }), 'Kanal wählen, MIX/MATRIX <b>[1]</b> drücken, <b>[SELECTED SEND]</b> drehen.', 'Der Send-Regler 1 links im Bild geht auf.', { s: '62–63', p: { lit: ['sel1', 'mm1'] }, setz: '0.00 ist der Nennpegel.' }),
      st('Weg 2: im Fenster', ce, a => a ? sendFenster({ nr: 1 }) : view({ cur: 'send' }), CE('SEND'), 'Das Fenster <b>SEND [to MIX 1]</b> zeigt acht Kanäle auf denselben MIX.', { s: '64', p: { lit: ['sel1', 'mm1'] } }),
      st('PRE, ON und LEVEL', cwe, a => sendFenster({ nr: 1, cur: a ? 'level' : 'pre', k: { 1: { pre: true, l: a ? .75 : 0 } } }), 'PRE und ON mit [ENTER] schalten, LEVEL mit dem Wählrad.', 'Weiß mit schwarzer Schrift heißt PRE. Dunkel heißt POST.', { s: '64', tipp: 'ALL PRE und ALL POST oben rechts setzen alle Kanäle auf einmal.' }),
      st('Weg 3: SENDS ON FADER', ['home', 'mm1', 'mm1'], () => view({ cur: 'send1' }), 'MIX/MATRIX <b>[1]</b> drücken. Dann <b>dieselbe Taste noch einmal</b>.', 'Sie blinkt. Die Fader fahren auf die Send-Pegel für MIX 1.', { s: '65', p: { blink: ['mm1', 'home'], lit: MM_AUSSER_1, f: { 1: .6, 2: .3, 3: .75, 4: 0, 5: 0, 6: .4 } } }),
      st('Monitormix schieben', ['fader1', 'fader2', 'on4'], a => view({ sends: { 1: a ? .7 : .5 } }), 'Mit den Fadern den Monitormix bauen. <b>[ON]</b> schaltet einzelne Sends.', 'Die Lautstärke auf der PA ändert sich dabei nicht, solange die Sends auf PRE stehen.', { s: '65', p: { blink: ['mm1', 'home'], lit: MM_AUSSER_1, move: [1, 2], aus: ['on4'], f: { 4: 0, 5: 0 } } }),
      st('SENDS ON FADER beenden', ['mm1', 'home'], () => view({ sends: { 1: .7 } }), 'Die blinkende Taste noch einmal drücken oder <b>[HOME]</b>.', 'Die Fader fahren zurück auf die Kanallautstärke.', { s: '65', warn: 'Bleibt der Modus an, schiebst du am falschen Mix. Blinkt [HOME], bist du noch drin.' })
    ] },
    { id: 'stereomix', t: 'Stereo-MIX', s: [
      st('Pan und Pegel im Paar', ['sel1', 'mm1', 'send', 'mm2', 'send'], a => view({ cur: a ? 'send2' : 'send1', sends: { 1: .5, 2: .75 } }), 'Bei einem Stereo-Bus regelt die <b>ungerade</b> Taste das Panorama und die <b>gerade</b> den Pegel.', 'Ein Paar wie MIX 1/2 gehört dann zusammen.', { s: '66', p: { lit: ['sel1', 'mm1', 'mm2'] }, tipp: 'Stereo oder mono legst du in <a href="#k20/busse/1">MIX BUS SETUP</a> fest.' })
    ] }
  ]
}, {
  id: 'k06', nr: 6, titel: 'Ausgangskanäle', s: '67–80', info: 'MIX, MATRIX, STEREO und MONO weiterführen', ab: [
    { id: 'fluss', t: 'Signalfluss', s: [
      bild('MIX-Kanal', (a, t) => signalkette({ titel: 'MIX 1–16', b: [['MIX-Bus', 'Summe'], ['ATT', 'Pegel vor EQ'], ['EQ', '4 Bänder'], ['DYNA 1', 'Kompressor'], ['LEVEL', 'Fader'], ['ON', 'an/aus'], ['OMNI OUT', 'Monitor'], ['MATRIX', 'Send'], ['STEREO', 'als Gruppe'], ['MONO', 'als Gruppe']], akt: [4], fuss: ['Ein MIX kann gleichzeitig zu Buchse, MATRIX und STEREO gehen.'] }, t), 'Ausgangskanäle haben einen Dynamikprozessor statt zwei.', { s: '67–68' }),
      bild('MATRIX-Kanal', (a, t) => signalkette({ titel: 'MATRIX 1–8', b: [['MIX', 'Quelle'], ['STEREO', 'Quelle'], ['MONO', 'Quelle'], ['MATRIX', 'mischt neu'], ['OMNI OUT', 'z. B. Sub, Foyer']], akt: [3], fuss: ['INPUT-Kanäle können nicht direkt in eine Matrix.', 'Der Weg führt immer über MIX, STEREO oder MONO.'] }, t), 'Mit einer Matrix machst du aus dem fertigen Mix eine weitere, eigene Summe.', { s: '67–68' })
    ] },
    { id: 'name', t: 'Name und Ausgang', s: [
      st('Ausgangskanal wählen', ['master', 'sel1', 'home'], () => view({ ch: 'MIX 1' }), 'Layer <b>[MASTER]</b>, <b>[SEL]</b>, dann <b>[HOME]</b>.', 'Ausgangskanäle haben oben links ein orangefarbenes Feld.', { s: '69', p: { l: 'master', lit: ['sel1'] } }),
      st('PATCH / NAME öffnen', ce, a => a ? patchName({ ch: 'MIX 1', port: 'OMNI|1' }) : view({ ch: 'MIX 1', cur: 'port' }), 'Cursor auf die <b>Port-Schaltfläche</b> im Feld PATCH, [ENTER].', 'Hier stellst du Ausgang, Name und Symbol ein.', { s: '69', p: { l: 'master', lit: ['sel1'] } }),
      st('Ausgang wählen', ce, a => patchName({ ch: 'MIX 1', port: a ? 'OMNI|3' : 'OMNI|1', cur: 'f2' }), 'Reiter <b>OMNI/2TR OUT</b>, dann die Buchse.', 'Die gewählte Buchse ist weiß.', { s: '69', p: { l: 'master', lit: ['sel1'] }, warn: 'Eine Buchse hat immer nur eine Quelle. Die vorherige wird abgehängt.' })
    ] },
    { id: 'st', t: 'MIX auf STEREO oder MONO', s: [
      st('Fenster öffnen', ['master', 'sel1', 'home', 'cursor', 'enter'], () => view({ ch: 'MIX 1', st: false, cur: 'panp' }), 'MIX wählen, [HOME]. ' + CE('PAN'), 'Das gleiche Fenster TO STEREO / MONO wie bei Eingängen, nur mit MIX-Kanälen.', { s: '71–73', p: { l: 'master', lit: ['sel1'] } }),
      st('ST einschalten', ce, a => view({ ch: 'MIX 1', st: a, cur: 'st' }), CE('ST') + ' Geht auch direkt in der Kanalansicht.', 'Der MIX läuft jetzt als Untergruppe in den Hauptmix.', { s: '71–73', p: { l: 'master', lit: ['sel1'] }, warn: 'Schicke denselben Kanal nicht gleichzeitig direkt und über die Gruppe auf STEREO. Er wäre doppelt.' })
    ] },
    { id: 'matrix', t: 'In die MATRIX', s: [
      st('Quelle wählen', ['selst', 'home'], () => view({ ch: 'ST L', name: 'STEREO' }), 'STEREO <b>[SEL]</b> oder einen MIX wählen, dann <b>[HOME]</b>.', 'Links steht jetzt <b>To MTRX</b> mit acht Reglern.', { s: '74–75', p: { lit: ['selst'] } }),
      st('Weg 1: am Regler', ['mm1', 'send'], a => view({ ch: 'ST L', name: 'STEREO', cur: 'send1', sends: { 1: a ? .75 : 0 } }), 'MIX/MATRIX <b>[1]</b> einmal drücken, <b>[SELECTED SEND]</b> drehen.', 'Die LED blinkt, weil es eine Matrix ist. [ENTER] schaltet den Send ein und aus.', { s: '75–76', p: { lit: ['selst'], blink: ['mm1'] } }),
      st('Weg 2: im Fenster', ce, a => sendFenster({ art: 'from', von: 'ST L', vonn: 'STEREO', cur: 'pre', k: { alle: { pre: true }, 1: { pre: !a } } }), CE('SEND') + ' Dort PRE, ON und LEVEL.', 'PRE dunkel heißt POST: Die Matrix folgt dem Fader.', { s: '77–78', p: { lit: ['selst'], blink: ['mm1'] }, tipp: 'Das Handbuch zeigt dieses Fenster nur für MIX 1. Zeigt deines stattdessen Quellen (ST L, ST R, MONO), stell dort PRE und LEVEL ein.' }),
      st('Weg 3: SENDS ON FADER', ['master', 'selst', 'mm1', 'mm1'], () => view({ ch: 'ST L', name: 'STEREO', sends: { 1: .7 } }), 'Layer [MASTER], STEREO [SEL], dann MIX/MATRIX <b>[1]</b> <b>zweimal</b>.', 'MIX-Fader und STEREO-Fader zeigen jetzt die Send-Pegel zur Matrix.', { s: '79–80', p: { l: 'master', lit: ['selst', 'mm2', 'mm3', 'mm4', 'mm5', 'mm6', 'mm7', 'mm8'], blink: ['mm1', 'home'], move: ['st'], f: { 1: 0, 2: 0, 3: 0, 4: 0 } }, tipp: 'Fader und [ON] der Eingangskanäle sind in diesem Modus gesperrt.' }),
      st('Beenden', ['home'], () => view({ ch: 'ST L', name: 'STEREO', sends: { 1: .75 } }), '<b>[HOME]</b> drücken.', 'Die Fader fahren zurück.', { s: '80', tipp: 'Fertiges Beispiel mit Subwoofer: <a href="#sub/plan/1">Praxis: Sub über Matrix</a>.' })
    ] }
  ]
}, {
  id: 'k07', nr: 7, titel: 'SELECTED CHANNEL', s: '81–90', info: 'Alle Felder der Kanalansicht', ab: [
    { id: 'felder', t: 'Die Felder der Kanalansicht', p: { lit: ['sel1'] }, s: [
      st('Kanal wechseln', ['sel1', 'cursor', 'wheel'], a => view({ ch: a ? 'CH 2' : 'CH 1', port: a ? 'IN|2' : 'IN|1', cur: 'kanal' }), '[SEL] drücken. Oder den Cursor oben links auf den Kanal setzen und das <b>Wählrad</b> drehen.', 'So erreichst du auch Kanäle, die gerade auf keinem Fader liegen.', { s: '81–82' }),
      st('SEND', cw, a => view({ cur: 'send3', sends: { 1: .6, 2: .5, 3: a ? .75 : 0 }, pre: { 3: true } }), CW('einen der 16 Regler'), 'Bei Stereo-Bussen ist links das Panorama, rechts der Pegel. Bei FIXED-Bussen gibt es nur einen Schalter.', { s: '83' }),
      st('HA', cw, a => view({ cur: 'gain', gain: a ? .7 : .5, gaint: a ? '-28' : '-17', v48: 1 }), CW('GAIN'), 'Darunter siehst du, ob <b>48V</b> und <b>ø</b> aktiv sind.', { s: '84' }),
      st('PATCH (bei Ausgängen)', ce, () => view({ ch: 'MIX 1', cur: 'patch' }), CE('PATCH'), 'Ausgangskanäle haben hier statt HA ihren Ausgang.', { s: '85', p: { l: 'master' } }),
      st('PAN', cw, a => view({ cur: 'pan', pan: a ? .7 : .5, pant: a ? 'R25' : 'C', mono: 1 }), CW('PAN'), 'Mono-Eingänge haben PAN, Stereoquellen BAL. Bei MONO und Mono-Matrizen ist das Feld leer.', { s: '85–86' }),
      st('DYNA 1 und 2', cw, a => view({ cur: 'thr1', d1: 1, thr: a ? .35 : .5, thrt: a ? '-34' : '-26' }), CW('THRESH'), 'Daneben: Schalter, Pegel und Pegelabsenkung. DYNA 2 gibt es nur bei Eingängen.', { s: '87' }),
      st('EQ', cw, a => view({ cur: 'g1', band: 1, eq: [EQ0[0], { f: 1000, g: a ? -6 : 0, q: .7 }, EQ0[2], EQ0[3]], hpfon: 1 }), CW('Q, F oder G'), 'Vier Bänder und der Hochpass (HPF). HIGH kann auch Tiefpass sein, G schaltet ihn dann nur ein und aus.', { s: '88' }),
      st('INSERT und DIRECT', ce, a => view({ cur: a ? 'direct' : 'insert', ins: 1 }), CE('INSERT') + ' Genauso DIRECT.', 'Schleift Geräte ein oder schickt den Kanal direkt auf eine Buchse. DIRECT gibt es nur bei Eingängen.', { s: '88–89' }),
      st('SAFE, FADER und MUTE', ce, a => view({ cur: 'mute1', mutes: a ? [1, 3] : [3], safe: 1 }), 'Im Feld MUTE Cursor auf eine Zahl, <b>[ENTER]</b>.', 'Rot heißt: Kanal gehört zu dieser Mute-Gruppe. SAFE schützt den Kanal beim Szenenabruf.', { s: '89–90' })
    ] }
  ]
}, {
  id: 'k08', nr: 8, titel: 'Eigene Fader-Ebene', s: '91–94', info: 'Den CUSTOM-Layer belegen, auch mit MATRIX und MONO', ab: [
    { id: 'belegen', t: 'CUSTOM FADER LAYER belegen', s: [
      setupBis('USER SETUP', () => benutzer({})),
      st('Fenster öffnen', ce, a => a ? faderEbene({}) : benutzer({ cur: 'cfl' }), CE('CUSTOM FADER LAYER') + ' Die linke Schaltfläche gilt für dich, die rechte für den Gast.', '16 Fader und zwei ST-IN-Plätze.', { s: '92' }),
      st('Fader zuweisen', cwe, a => faderEbene({ cur: 'f1', k: { 1: a ? 'MTRX1' : 'CH 1' } }), 'Cursor auf ein Feld, <b>Wählrad</b> bis zum Kanal, <b>[ENTER]</b>.', 'Zur Wahl stehen INPUT, ST IN, MIX, MATRIX, STEREO, MONO und MONITOR LEVEL.', { s: '92–93', tipp: 'Schneller: Cursor auf das Feld und [SEL] des gewünschten Kanals drücken.' }),
      zu(() => faderEbene({ cur: 'close', k: { 1: 'MTRX1', 2: 'MTRX2', 3: 'MONO' } }), { s: '93' }),
      st('Ebene benutzen', ['custom', 'fader1'], () => view({ ch: 'MTRX1' }), '<b>[CUSTOM FADER]</b> drücken.', 'Fader, [SEL], [CUE] und [ON] gehören jetzt zu deiner Belegung.', { s: '94', p: { l: 'cus', namen: { 1: 'MT 1', 2: 'MT 2', 3: 'MONO' }, move: [1] }, tipp: 'Die Belegung gehört zum Benutzer, nicht zur Szene.' })
    ] }
  ]
});
