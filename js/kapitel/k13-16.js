'use strict';
KAPITEL.push({
  id: 'k13', nr: 13, titel: 'Szenen', s: '129–144', info: 'Speichern, laden, schützen und weich überblenden', ab: [
    { id: 'speichern', t: 'Szene speichern', s: [
      st('SCENE LIST öffnen', ['scene'], () => szenen({ wahl: 5 }), '<b>[SCENE MEMORY]</b> drücken, bis <b>SCENE LIST</b> erscheint.', 'Eine Szene enthält fast alles: Pegel, EQ, Sends, Patch, Effekte. Es gibt 300 Plätze.', { s: '129–130' }),
      st('Platz wählen', ['wheel'], a => szenen({ wahl: a ? 6 : 5 }), 'Der Cursor darf nicht oben in der Kopfzeile stehen. Dann <b>Wählrad</b> drehen.', 'Die blaue Zeile ist gewählt.', { s: '130' }),
      st('STORE', ce, a => a ? tastatur({ basis: szenen({ wahl: 6 }), titel: 'SCENE STORE', label: 'SCENE TITLE', wert: 'Konzert', ja: 'STORE', cur: 'ok' }) : szenen({ wahl: 6, cur: 'store' }), CE('STORE') + ' Namen eingeben, höchstens 16 Zeichen.', 'Das Tastaturfenster SCENE STORE.', { s: '130' }),
      st('Bestätigen', ce, () => dialog({ basis: szenen({ wahl: 6 }), titel: 'STORE CONFIRMATION', text: 'Store to SCENE MEMORY #006?', cur: 'ok' }), 'STORE im Fenster, dann <b>OK</b>.', 'Die Szene ist gespeichert.', { s: '130', warn: 'Was vorher auf dem Platz war, ist überschrieben. Nur direkt danach hilft UNDO unter STORE.' })
    ] },
    { id: 'laden', t: 'Szene laden', s: [
      st('Szene wählen und laden', cwe, () => szenen({ wahl: 3, cur: 'recall' }), 'Szene mit dem <b>Wählrad</b> wählen. ' + CE('RECALL'), 'Das Pult fragt nach, wenn das in den PREFERENCES so eingestellt ist.', { s: '131' }),
      st('Laden rückgängig', ce, () => szenen({ wahl: 3, undo: 'r', cur: 'rundo' }), CE('UNDO') + ' Sie steht unter RECALL.', 'Der Zustand vor dem Laden ist wieder da.', { s: '131' }),
      st('Szenen auf Tasten legen', ['ud1'], () => tastenbelegung({ k: { 1: 'SCENE|INC RECALL', 2: 'SCENE|DEC RECALL', 3: 'SCENE|DIRECT RECALL #003' } }), 'Zuweisen in USER DEFINED KEYS, Funktion <b>SCENE</b>.', 'INC und DEC laden die nächste oder vorige Szene, DIRECT eine feste Nummer.', { s: '132–133', tipp: 'So geht es: <a href="#k19/tasten/1">Kapitel 19</a>.' })
    ] },
    { id: 'verwalten', t: 'Szenen verwalten', s: [
      st('Sortieren und umbenennen', ce, a => szenen({ wahl: 3, cur: a ? 'titel' : 'stitle', sort: a ? 'title' : '' }), 'Auf <b>NO.</b>, <b>TITLE</b> oder TIME STAMP sortieren. [ENTER] auf dem Namen öffnet die Tastatur.', 'Nochmal drücken dreht die Reihenfolge um.', { s: '134–135' }),
      st('Schützen', ce, a => szenen({ wahl: 4, cur: 'schloss', liste: SZ.map((z, i) => i === 4 ? [z[0], z[1], a ? '🔒' : ''] : z) }), 'Cursor auf die Schloss-Spalte, <b>[ENTER]</b>.', 'Schloss: nicht überschreibbar. <b>R</b>: zusätzlich nicht durch Laden vom USB-Stick ersetzbar.', { s: '135', tipp: 'R geht nur lückenlos ab Szene 000.' }),
      st('Kopieren und einfügen', ce, a => szenen({ wahl: a ? 7 : 3, cur: a ? 'wpaste' : 'wcopy', wz: a ? ['COPY', 'PASTE', 'CLEAR', 'CUT', 'INSERT'] : undefined }), 'Szene wählen, <b>COPY</b>. Zielplatz wählen, <b>PASTE</b>.', 'INSERT schiebt die Szene dazwischen, statt zu überschreiben.', { s: '136–137' }),
      st('Ausschneiden und löschen', ce, a => szenen({ wahl: 4, cur: a ? 'wclear' : 'wcut' }), '<b>CUT</b> nimmt die Szene heraus, die folgenden rücken auf. <b>CLEAR</b> leert nur den Platz.', 'CUT und INSERT gehen nur bei Sortierung nach NO.', { s: '137–138', warn: 'Nach CUT oder INSERT ändern sich Nummern. Tasten und MIDI-Befehle zeigen dann auf andere Szenen.' })
    ] },
    { id: 'focus', t: 'Focus: nur Teile laden', s: [
      st('SCENE FOCUS öffnen', ['scene'], () => szenen({ seite: 'focus', wahl: 2 }), '<b>[SCENE MEMORY]</b> bis <b>SCENE FOCUS</b>.', 'Focus gilt für jede Szene einzeln.', { s: '139' }),
      st('Bereiche wählen', cwe, a => szenen({ seite: 'focus', wahl: 2, cur: 'f4', fokus: { 2: a ? { p: [4, 5, 6] } : { p: [4] } } }), 'Szene wählen, dann die Schaltflächen schalten.', 'RACK, HA, Patch IN/OUT, Eingänge, Ausgänge, SEND. <b>ALL</b> lädt alles.', { s: '139', tipp: 'SEND erscheint nur, wenn OUT an ist.' })
    ] },
    { id: 'safe', t: 'Recall Safe: Kanäle ausnehmen', s: [
      st('RECALL SAFE öffnen', ['chjob'], () => recallSafe({}), '<b>[CHANNEL JOB]</b> bis <b>RECALL SAFE</b>.', 'Recall Safe gilt für alle Szenen.', { s: '140' }),
      st('Kanal und Parameter', ['sel1', 'cursor', 'enter'], a => recallSafe({ cur: 'p7', par: a ? [7] : [0] }), '<b>[SEL]</b> am Kanal, dann bei SAFE PARAMETER wählen, was geschützt ist.', 'ALL schützt den ganzen Kanal.', { s: '140–141', p: { lit: ['sel1'] } }),
      st('Schutz einschalten', ce, a => recallSafe({ cur: 'safe', safe: a, m: a ? { CH1: '#5fe04a' } : {} }), CE('SAFE'), 'Erst jetzt wirkt der Schutz.', { s: '142', p: { lit: ['sel1'] }, warn: 'Parameter wählen allein reicht nicht. SAFE muss grün sein.' }),
      st('Patch und Racks schützen', ce, a => recallSafe({ cur: a ? 'rack5' : 'gl2', gl: [0, 2], racks: a ? [5] : [] }), 'Im Feld <b>GLOBAL</b> schalten.', 'Ein- und Ausgangs-Patch, Namen und einzelne Racks bleiben beim Laden unberührt.', { s: '143', tipp: 'Fremde Szenen am eigenen Pult: INPUT PATCH und OUTPUT PATCH schützen.' })
    ] },
    { id: 'fade', t: 'Fade: weich überblenden', s: [
      st('SCENE FADE TIME öffnen', ['scene'], () => szenen({ seite: 'fade', wahl: 3, fade: { 1: { t: '5.0', on: 1 } } }), '<b>[SCENE MEMORY]</b> bis <b>SCENE FADE TIME</b>. Szene wählen.', 'Die Fader fahren beim Laden langsam statt sofort.', { s: '143' }),
      st('Kanäle und Zeit', ['cursor', 'enter', 'sel1', 'wheel'], a => fadeZeit({ m: reihe('CH', 1, a ? 8 : 1, '#5fe04a'), t: a ? 10 : 0, cur: 'zeit' }), CE('SET') + ' Kanäle mit [SEL] wählen, Zeit mit dem Wählrad.', '0,0 bis 60,0 Sekunden für alle gewählten Kanäle.', { s: '144', p: { lit: ['sel1'] } }),
      st('Einschalten', ce, a => szenen({ seite: 'fade', wahl: 3, cur: 'fading', fade: { 3: { t: '10.0', on: a } } }), CE('FADING'), 'Gelb heißt aktiv. Speichere die Szene danach.', { s: '144', tipp: 'Dieselbe Szene noch einmal laden: Die Fader springen sofort ans Ziel. [SEL] halten stoppt einen einzelnen Fader.' })
    ] }
  ]
}, {
  id: 'k14', nr: 14, titel: 'Monitor und Cue', s: '145–150', info: 'Abhören über Kopfhörer oder Monitorboxen', ab: [
    { id: 'monitor', t: 'Abhören einrichten', s: [
      st('MONITOR öffnen', ['mon'], () => monitor({ out: 1 }), '<b>[MONITOR]</b> drücken, bis der Bildschirm MONITOR erscheint.', 'Links die Quelle, rechts der Pegel und die Ausgänge.', { s: '146' }),
      st('Quelle wählen', ce, a => monitor({ out: 1, cur: a ? 'define' : 'q0', quelle: a ? 'DEFINE' : 'ST L/R', assign: a ? ['mix1', 'mix2'] : [] }), 'Bei <b>SOURCE SELECT</b> eine Quelle wählen.', 'Mit <b>DEFINE</b> mischst du unten bis zu acht Quellen selbst.', { s: '146–147' }),
      st('Ausgang für Boxen', ce, a => a ? outPort({ basis: monitor({}), zeile: '[MONITOR L] : OMNI5', sel: [4], cur: 'f4' }) : monitor({ cur: 'portL' }), 'Cursor auf das Feld unter dem Pegel <b>L</b>, [ENTER]. Port wählen, dann R.', 'Nur nötig für Monitorboxen. Der Kopfhörer geht immer.', { s: '147' }),
      st('OUTPUT einschalten', ce, a => monitor({ cur: 'output', out: a, ports: ['OMNI5', 'OMNI6', '----'] }), CE('OUTPUT'), 'Das Signal liegt an den gewählten Buchsen.', { s: '147', tipp: 'PHONES bekommt das Signal auch, wenn OUTPUT aus ist.' }),
      st('Pegel, Dimmer, Mono', cwe, a => monitor({ out: 1, cur: a ? 'dimmer' : 'level', dim: a }), CW('MONITOR LEVEL') + ' DIMMER und MONO MONITOR mit [ENTER].', 'DIMMER macht kurz leiser. PHONES LEVEL LINK legt den Kopfhörer mit auf diesen Regler.', { s: '147' })
    ] },
    { id: 'cue', t: 'Vorhören mit CUE', s: [
      st('CUE-Taste', ['cue3'], () => cue({ aktiv: 'in', pegel: .55 }), '<b>[CUE]</b> am Kanal drücken.', 'Du hörst nur diesen Kanal auf Kopfhörer und Monitor. Die PA bleibt, wie sie ist.', { s: '148–150', p: { lit: ['cue3'], blink: ['cueclr'], pegel: [3] } }),
      st('Einstellungen öffnen', ['mon'], a => cue({ cur: a ? 'last' : 'mix', last: a }), '<b>[MONITOR]</b> bis <b>CUE</b>.', 'MIX CUE mischt alle gedrückten Kanäle. LAST CUE nimmt nur den letzten.', { s: '149' }),
      st('Abhörpunkt', ce, a => cue({ cur: a ? 'iafl' : 'ipfl', inp: a ? 'AFL' : 'PFL' }), 'Getrennt für INPUT und OUTPUT wählen.', '<b>PFL</b>: vor dem Fader. <b>AFL</b>: nach [ON]. <b>POST PAN</b>: mit Panorama. PFL TRIM regelt −20 bis +10 dB.', { s: '149' }),
      st('Alles löschen', ['cueclr'], () => cue({ cur: 'clear' }), '<b>CUE [CLEAR]</b> neben der Pegelanzeige drücken.', 'Alle CUE-Tasten sind aus.', { s: '150', tipp: 'Eingänge und Ausgänge gehen nicht gleichzeitig. Es gilt die Gruppe, die du zuletzt gedrückt hast.' })
    ] }
  ]
}, {
  id: 'k15', nr: 15, titel: 'Talkback und Oszillator', s: '151–154', info: 'Mit der Bühne sprechen, Testtöne schicken', ab: [
    { id: 'talkback', t: 'Talkback', s: [
      st('TALKBACK öffnen', ['mon'], () => talkback({}), '<b>[MONITOR]</b> drücken, bis <b>TALKBACK</b> erscheint.', 'Oben das Mikrofon, unten die Ziele.', { s: '151' }),
      st('Mikrofonbuchse wählen', ce, a => a ? inPort({ basis: talkback({}), tabs: ['IN1-16'], zeile: '[TALKBACK IN] : IN 16', sel: [15], cur: 'f15' }) : talkback({ cur: 'port' }), 'Cursor auf die Port-Schaltfläche, [ENTER]. Eine Buchse wählen, <b>CLOSE</b>.', 'Es geht immer nur eine Buchse.', { s: '152' }),
      st('Gain', cw, a => talkback({ port: 'IN|16', cur: 'gain', gain: a ? .7 : .4, gaint: a ? '-30' : '-10', pegel: a ? .6 : .25 }), CW('GAIN'), 'Bei Kondensatormikrofonen zusätzlich <b>+48V</b>.', { s: '152', warn: '+48V braucht den Schalter +48V MASTER in SYSTEM SETUP.' }),
      st('Ziele wählen', ce, a => talkback({ port: 'IN|16', cur: 'mix2', assign: a ? ['mix1', 'mix2'] : ['mix1'] }), 'Bei <b>ASSIGN</b> die Busse einschalten.', 'Zum Beispiel alle Monitorwege.', { s: '152' }),
      st('Sprechen', ce, a => talkback({ port: 'IN|16', cur: 'on', on: a, assign: ['mix1', 'mix2'] }), CE('TALKBACK ON'), 'Oben erscheint gelb <b>TALKBACK</b>. Nochmal drücken schaltet aus.', { s: '152', tipp: 'Als USER DEFINED KEY mit UNLATCH spricht es nur, solange du drückst.' })
    ] },
    { id: 'oszillator', t: 'Oszillator', s: [
      st('OSCILLATOR öffnen', ['mon'], () => oszillator({ mode: 1 }), '<b>[MONITOR]</b> bis <b>OSCILLATOR</b>.', 'Zum Prüfen von Leitungen und Boxen.', { s: '153' }),
      st('Signalart', ce, a => oszillator({ mode: a ? 1 : 0, cur: a ? 'm1' : 'm0' }), 'Bei <b>MODE</b> wählen.', 'SINE WAVE: Ton. PINK NOISE: rosa Rauschen. BURST NOISE: Rauschen mit Pausen.', { s: '153' }),
      bild('BURST NOISE', (a, t) => kompressor({}, t), 'WIDTH ist die Dauer des Rauschens, INTERVAL die Pause dazwischen.', { s: '153' }),
      st('Pegel zuerst niedrig', cw, a => oszillator({ mode: 1, cur: 'level', lv: a ? '-40' : '-20' }), CW('LEVEL'), 'Dazu je nach Art FREQ, HPF und LPF.', { s: '153', warn: 'Leise anfangen. Rauschen und Sinus können Hochtöner und Ohren schädigen.' }),
      st('Ziel und Start', ce, a => oszillator({ mode: 1, lv: '-40', cur: a ? 'output' : 'mix1', assign: ['mix1'], on: a }), 'Bei <b>ASSIGN</b> den Bus wählen, dann <b>OUTPUT</b>.', 'Oben erscheint gelb <b>OSC</b>.', { s: '153–154' })
    ] }
  ]
}, {
  id: 'k16', nr: 16, titel: 'Pegelanzeigen', s: '155–156', info: 'Alle Pegel auf einen Blick', ab: [
    { id: 'meter', t: 'METER-Bildschirme', s: [
      st('Eingänge', ['meter'], (a, t) => pegelbild({ t }), '<b>[METER]</b> drücken.', '<b>METER CH1-32</b> zeigt alle Eingänge. Unter jedem Balken steht der Faderwert.', { s: '155' }),
      st('Ausgänge und CUSTOM', ['meter'], (a, t) => pegelbild({ t, seite: a ? 'cus' : 'out' }), '<b>[METER]</b> weiter drücken.', '<b>OUTPUT METER</b> zeigt MIX, MATRIX, STEREO und MONO. Danach kommt der CUSTOM-Layer.', { s: '155' }),
      st('Messpunkt', ce, (a, t) => pegelbild({ t, punkt: a ? 'POST ON' : 'PRE HPF', cur: a ? 'pt2' : 'pt0' }), 'Bei <b>POINT</b> den Messpunkt wählen.', 'Eingänge: PRE HPF, PRE FADER, POST ON. Ausgänge: PRE EQ, PRE FADER, POST ON.', { s: '155', tipp: 'Zum Einpegeln PRE HPF. Bei POST ON zeigt ein geschlossener Fader nichts an.' }),
      st('Spitzen halten', ce, (a, t) => pegelbild({ t, peak: a, cur: 'peak' }), CE('PEAK HOLD'), 'Die höchsten Werte bleiben stehen, bis du wieder ausschaltest.', { s: '155', tipp: '∑ leuchtet, wenn irgendwo im Kanal übersteuert wird, auch vor dem gewählten Messpunkt.' })
    ] }
  ]
});
