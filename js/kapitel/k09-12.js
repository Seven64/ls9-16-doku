'use strict';
KAPITEL.push({
  id: 'k09', nr: 9, titel: 'Patch, Insert, Direct Out', s: '95–104', info: 'Buchsen zuordnen und externe Geräte einschleifen', ab: [
    { id: 'ausgang', t: 'Ausgänge zuordnen', s: [
      st('Kanal wählen', ['master', 'sel1', 'home'], () => view({ ch: 'MIX 1' }), 'Layer <b>[MASTER]</b>, <b>[SEL]</b>, <b>[HOME]</b>.', 'Oben links steht der Ausgangskanal.', { s: '95', p: { l: 'master', lit: ['sel1'] } }),
      st('Übersicht öffnen', ce, a => a ? haPatch({ art: 'out' }) : view({ ch: 'MIX 1', cur: 'patch' }), CE('PATCH'), 'Acht Ausgangskanäle mit ihren Buchsen.', { s: '95', p: { l: 'master', lit: ['sel1'] } }),
      st('Buchse wählen', ce, a => outPort({ ch: 'MIX 1', zeile: `[MIX1] : ${a ? 'OMNI3' : 'OMNI1'}`, sel: [a ? 2 : 0], belegt: [0, 1, 2, 3, 4, 5, 6, 7], cur: 'f2' }), 'Port-Schaltfläche beim Kanal, [ENTER]. Dann Reiter und Buchse wählen.', 'Weiß ist gewählt. Die grüne Raute zeigt belegte Buchsen.', { s: '96', p: { l: 'master', lit: ['sel1'] }, warn: 'Vorher Endstufe leise. Wer vorher an der Buchse hing, wird abgehängt.' }),
      zu(() => outPort({ ch: 'MIX 1', zeile: '[MIX1] : OMNI3', sel: [2], cur: 'close' }), { s: '96', p: { l: 'master', lit: ['sel1'] } })
    ] },
    { id: 'port', t: 'Von der Buchse aus: Delay und Pegel', s: [
      setupBis('SYSTEM SETUP', () => system({})),
      st('OUTPUT PORT öffnen', ce, a => a ? ausgangsPort({}) : system({ cur: 'omni' }), CE('OMNI 1-8'), 'Alle acht Buchsen mit Quelle, Delay, Phase und Pegel.', { s: '97' }),
      st('Quelle der Buchse', ce, a => ausgangsPort({ cur: 'ch', k: { 1: { ch: a ? 'MTRX|1' : 'MIX|1' } } }), 'Cursor auf die Kanal-Schaltfläche der Buchse, [ENTER]. Dann Kanal wählen.', 'Derselbe Patch wie oben, nur von der anderen Seite.', { s: '97–98' }),
      st('Delay-Einheit', ce, a => ausgangsPort({ cur: a ? 'sk0' : 'sk3', skala: a ? 0 : 3 }), 'Bei <b>DELAY SCALE</b> METER, FEET, SAMPLE oder msec wählen.', 'Bei Meter rechnet das Pult mit der Schallgeschwindigkeit bei 20 °C.', { s: '97' }),
      st('Delay einstellen', ['cursor', 'wheel', 'enter'], a => ausgangsPort({ cur: a ? 'delon' : 'delay', skala: 0, k: { 1: { d: a ? '12.0' : '0.00', dv: a ? .3 : 0, don: a } } }), 'Blauen Regler drehen, dann <b>DELAY</b> einschalten.', 'Der Ausgang kommt verzögert.', { s: '98', tipp: 'So passt du eine Delay-Line weiter hinten im Raum an die Hauptboxen an.' }),
      st('Phase und Pegel', cw, a => ausgangsPort({ cur: 'att', k: { 1: { att: a ? '-6' : '0', av: a ? .74 : .8 } } }), CW('ATT') + ' ø dreht die Phase.', 'ATT geht von −96 bis +24 dB.', { s: '98' })
    ] },
    { id: 'eingang', t: 'Eingänge zuordnen', s: [
      st('HA / PATCH öffnen', ['sel1', 'home', 'cursor', 'enter'], a => a ? haPatch({}) : view({ cur: 'ha' }), 'Kanal wählen, [HOME]. ' + CE('HA'), 'Oben in jeder Spalte steht die Buchse.', { s: '99', p: { lit: ['sel1'] } }),
      st('Port-Auswahl öffnen', ce, a => a ? inPort({ zeile: '[IN CH1] : IN 1', sel: [0] }) : haPatch({ cur: 'port' }), 'Cursor auf die <b>Port-Schaltfläche</b>, [ENTER].', 'Das grüne Fenster <b>INPUT PORT SELECT</b>.', { s: '100', p: { lit: ['sel1'] } }),
      st('Buchse wählen', ce, a => inPort({ zeile: `[IN CH1] : IN ${a ? 9 : 1}`, sel: [a ? 8 : 0], cur: 'f8' }), 'Reiter wählen, dann die Quelle.', '<b>IN</b> Buchsen, <b>SLOT</b> Karte, <b>RACK</b> Effektausgänge, <b>2TR IN/PB OUT</b> Digitaleingang und USB-Recorder.', { s: '100', p: { lit: ['sel1'] }, tipp: 'Eine Eingangsbuchse darf mehrere Kanäle speisen, zum Beispiel für getrennte Monitor-EQs.' }),
      zu(() => inPort({ zeile: '[IN CH1] : IN 9', sel: [8], cur: 'close' }), { s: '100', p: { lit: ['sel1'] } })
    ] },
    { id: 'insert', t: 'Externes Gerät einschleifen', s: [
      bild('So läuft das Signal', (a, t) => verbindung({ titel: 'Insert über die Slot-Karte', a: ['LS9', 'Slot-Karte'], b: ['Effektgerät', ''], k: [['Insert Out', '>'], ['Insert In', '<', '#4ade80']], fuss: ['Digital verbunden? Dann Wordclock abgleichen.'] }, t), 'Der Kanal verlässt das Pult, läuft durchs Gerät und kommt an derselben Stelle zurück.', { s: '101' }),
      st('INSERT öffnen', ce, a => a ? einschleifen({}) : view({ cur: 'insert' }), 'Kanal wählen, [HOME]. ' + CE('INSERT'), 'Oben zeigt ein Schema, wo eingeschleift wird.', { s: '101' }),
      st('Punkt wählen', cw, a => einschleifen({ cur: 'punkt', k: { 1: { pt: a ? 'PRE FADER' : 'PRE EQ' } } }), CW('das Feld PRE EQ'), 'PRE EQ, PRE FADER oder POST ON.', { s: '101' }),
      st('Aus- und Eingang', ce, a => einschleifen({ cur: a ? 'ein' : 'aus', k: { 1: { pt: 'PRE FADER', a: 'SLOT|1', e: a ? 'SLOT|1' : '----' } } }), 'Obere Schaltfläche: Weg zum Gerät. Untere: Weg zurück. Jeweils [ENTER] und Port wählen.', 'Die gewählten Ports stehen in den Feldern.', { s: '102' }),
      st('Einschalten', ce, a => einschleifen({ cur: 'on', k: { 1: { pt: 'PRE FADER', a: 'SLOT|1', e: 'SLOT|1', on: a } } }), CE('ON'), 'Der Insert ist aktiv.', { s: '102', warn: 'Kommt vom Gerät nichts zurück, ist der Kanal stumm.' })
    ] },
    { id: 'direct', t: 'Kanal direkt ausgeben', s: [
      st('DIRECT OUT öffnen', ce, a => a ? einschleifen({ art: 'direct' }) : view({ cur: 'direct' }), 'Eingangskanal wählen, [HOME]. ' + CE('DIRECT'), 'Zum Beispiel für eine Mehrspuraufnahme.', { s: '103' }),
      st('Abgriff und Ausgang', cwe, a => einschleifen({ art: 'direct', cur: a ? 'aus' : 'punkt', k: { 1: { pt: a ? 'PRE FADER' : 'PRE HPF', a: a ? 'SLOT|1' : '----' } } }), 'Oben den Abgriff wählen, unten den Ausgangs-Port.', 'PRE HPF liefert das unbearbeitete Signal, PRE FADER das bearbeitete.', { s: '103–104' }),
      st('Einschalten und Pegel', cwe, a => einschleifen({ art: 'direct', cur: a ? 'level' : 'on', k: { 1: { a: 'SLOT|1', on: 1, l: .75 } } }), CE('ON') + ' Pegel mit dem Wählrad.', 'Der Kanal geht unabhängig vom Mix hinaus.', { s: '104' })
    ] }
  ]
}, {
  id: 'k10', nr: 10, titel: 'USB-Recorder', s: '105–114', info: 'Mix aufnehmen, Musik abspielen, Titel an Szenen hängen', ab: [
    { id: 'wege', t: 'Kanäle zuweisen', s: [
      st('RECORDER öffnen', ['rec'], () => recorder({ pegel: .5 }), '<b>[RECORDER]</b> drücken, bis der Bildschirm RECORDER erscheint.', 'Links der Eingang des Recorders, rechts die Wiedergabe.', { s: '106' }),
      st('Was wird aufgenommen?', ce, a => a ? auswahl({ basis: recorder({}), titel: 'OUTPUT CH SELECT', zeile: '[RECORDER IN L] : STEREO L', tabs: ['OUT CH', 'CH|1-32'], felder: [...REIHE('MIX', 1, 16), ...REIHE('MTRX', 1, 8), 'ST L', 'ST R', 'MONO', null, 'ST L|+C', 'ST R|+C'], sel: [24], cur: 'f24' }) : recorder({ cur: 'inL' }), 'Bei RECORDER INPUT Cursor auf <b>L</b>, [ENTER]. Quelle wählen, CLOSE. Dann R.', 'ST L und ST R nehmen den Hauptmix auf.', { s: '106–107', tipp: 'Für Mono-Aufnahmen beide Seiten auf dieselbe Quelle legen.' }),
      st('Wo kommt die Wiedergabe an?', ce, a => a ? auswahl({ basis: recorder({}), titel: 'INPUT CH SELECT', zeile: '[PLAYBACK OUT L] : ST IN 1L', tabs: ['CH|1-32', 'STIN'], tab: 1, felder: ['STIN|1L', 'STIN|1R', 'STIN|2L', 'STIN|2R', 'STIN|3L', 'STIN|3R', 'STIN|4L', 'STIN|4R'], sel: [0], cur: 'f0' }) : recorder({ cur: 'outL' }), 'Bei PLAYBACK OUT Cursor auf <b>L</b>, [ENTER]. Eingangskanal wählen. Dann R.', 'Zum Beispiel ST IN 1 links und rechts.', { s: '107', warn: 'Der gewählte Kanal verliert seine bisherige Buchse. Das Pult fragt nach.' })
    ] },
    { id: 'aufnahme', t: 'Aufnehmen', s: [
      st('Stick einstecken', ['usb'], () => recorder({ cur: 'rate', inL: 'ST L', inR: 'ST R' }), 'USB-Stick einstecken.', 'Bei FREE SIZE steht der freie Platz. Das Pult legt die Ordner <b>YPE</b> und darin <b>SONGS</b> an.', { s: '108' }),
      st('Pegel und Qualität', cw, a => recorder({ cur: 'rate', rate: a ? '192kbps' : '128kbps', pegel: .6 }), CW('REC RATE', '96, 128 oder 192 kbps') + ' Pegel bei Bedarf mit ATT.', 'ATT ändert nur die Aufnahme, nicht den Ton im Saal.', { s: '108' }),
      st('Aufnahme scharf stellen', ce, (a, t) => recorder({ cur: 'recb', bereit: a, blink: Math.sin(t * 8) > 0, pegel: .6 }), CE('● (REC)'), '▶❙❙ blinkt. Es wird noch nichts aufgenommen.', { s: '109' }),
      st('Starten', ce, (a, t) => recorder({ cur: 'play', bereit: !a, recn: a, blink: Math.sin(t * 8) > 0, pegel: .6, elapse: 1, zeit: a ? '00:00:0' + Math.floor(t % 9) : '00:00:00', pos: 0 }), CE('▶❙❙'), 'REC und PLAY leuchten, die Zeit läuft.', { s: '109' }),
      st('Stoppen', ce, a => recorder({ cur: 'stop', recn: !a, titel: a ? '003 neue Aufnahme' : '' , elapse: 1, zeit: '00:42:10', pegel: a ? 0 : .6 }), CE('■'), 'Die Datei wird automatisch benannt und gespeichert.', { s: '109', warn: 'Stick erst abziehen, wenn die Anzeige ACCESS weg ist.' })
    ] },
    { id: 'wiedergabe', t: 'Abspielen', s: [
      bild('Dateien vorbereiten', () => tabelle({ titel: 'Was spielt der Recorder ab?', kopf: ['Punkt', 'Grenze'], breiten: [180, 360], z: [['Ordner', '\\YPE\\SONGS\\ und Unterordner darin'], ['Formate', 'MP3, WMA, AAC (ohne Kopierschutz)'], ['Abtastrate', '44,1 oder 48 kHz'], ['Bitrate', '64 bis 320 kbps'], ['Dateinamen', 'höchstens 64 Zeichen'], ['Anzahl', '300 Titel je Ordner, 64 je Unterordner']] }), 'Musik muss im Ordner SONGS liegen, sonst findet das Pult sie nicht.', { s: '110–111' }),
      st('Titelliste öffnen', ['rec'], () => titelliste({}), '<b>[RECORDER]</b> drücken, bis <b>TITLE LIST</b> erscheint.', 'Der blaue Titel in der Mitte ist gewählt.', { s: '110' }),
      st('Titel wählen', ['wheel'], a => titelliste({ wahl: a ? 4 : 3 }), '<b>Wählrad</b> drehen. Ordner öffnest du mit [ENTER] auf dem Symbol, zurück geht es mit ↰.', 'Die Liste läuft durch die Mitte.', { s: '111' }),
      st('Abspielart', ce, a => titelliste({ cur: 'modus', modus: a ? '→ ONE' : '→ ALL' }), CE('→ ALL') + ' Jeder Druck schaltet weiter.', '→ ALL: Liste einmal. ↻ ALL: Liste endlos. ↻ ONE: Titel endlos. → ONE: Titel einmal.', { s: '111' }),
      st('Titel auswählen oder überspringen', ce, a => titelliste({ cur: 'haken', haken: a ? [2, 4, 5, 6] : [2, 3, 4, 5, 6] }), 'Cursor auf den <b>Haken</b>, [ENTER].', 'Ohne Haken wird der Titel beim Durchspielen übersprungen.', { s: '111' }),
      st('Abspielen und stoppen', ce, a => titelliste({ cur: a ? 'stop' : 'play', play: 1 }), CE('▶❙❙') + ' Zum Beenden <b>■</b>.', 'Grüner Pfeil am Titel, oben steht PLAY.', { s: '111', tipp: 'Kanal hochziehen, auf dem die Wiedergabe liegt.' })
    ] },
    { id: 'liste', t: 'Titelliste bearbeiten', s: [
      st('Titel umbenennen', ce, a => a ? tastatur({ basis: titelliste({}), titel: 'SONG TITLE EDIT', label: 'SONG TITLE', wert: 'Einlass', cur: 'ok', ja: 'STORE' }) : titelliste({ cur: 'titel' }), 'Cursor auf Titel oder Interpret, <b>[ENTER]</b>.', 'Geht nur bei MP3, bis 128 Zeichen.', { s: '112' }),
      st('Reihenfolge ändern', ce, a => titelliste({ cur: a ? 'hoch' : 'sort' }), CE('SONG TITLE') + ' sortiert. <b>↑</b> und <b>↓</b> verschieben den gewählten Titel.', 'Nochmal drücken dreht die Sortierung um.', { s: '112–113' }),
      st('Liste sichern', ce, () => titelliste({ cur: 'save' }), CE('SAVE LIST'), 'Reihenfolge und Haken liegen jetzt auf dem Stick.', { s: '113', warn: 'Ohne SAVE LIST ist die Reihenfolge nach dem Ausschalten weg.' })
    ] },
    { id: 'szene', t: 'Szene startet Musik', s: [
      st('SCENE PLAYBACK LINK öffnen', ['scene'], () => szeneMusik({ wahl: 2 }), '<b>[SCENE MEMORY]</b> drücken, bis der Bildschirm erscheint.', 'Links Szenen, rechts die zugehörigen Titel.', { s: '113' }),
      st('Titel zuweisen', ['wheel', 'cursor', 'enter'], a => a ? songWahl({ wahl: 1, cur: 'zeile' }) : szeneMusik({ wahl: 2, cur: 'song' }), 'Szene mit dem Wählrad wählen. Cursor auf das Titelfeld, [ENTER]. Titel wählen.', 'Das Fenster <b>SONG SELECT</b>.', { s: '114' }),
      st('Verzögerung', cwe, a => songWahl({ wahl: 1, off: a ? 2.5 : 0, cur: a ? 'ok' : 'offset' }), CW('OFFSET', '0 bis 99 Sekunden') + ' Dann <b>OK</b>.', 'So lange wartet das Pult nach dem Szenenabruf.', { s: '114' }),
      st('Verknüpfung einschalten', ce, a => szeneMusik({ wahl: 2, cur: 'link', m: { 2: ['Background Music 01', '2.5s', a] } }), CE('LINK'), '<b>PLAY</b> wird grün. Beim Laden der Szene startet der Titel einmal.', { s: '114', tipp: 'Der Titel muss direkt in SONGS liegen. Während einer Aufnahme startet nichts.' })
    ] }
  ]
}, {
  id: 'k11', nr: 11, titel: 'EQ und Dynamik', s: '115–120', info: 'Klang formen, Gate und Kompressor', ab: [
    { id: 'eq', t: 'Equalizer', p: { lit: ['sel1'] }, s: [
      st('EQ-Fenster öffnen', ['sel1', 'home', 'cursor', 'enter'], a => a ? eqFenster({ band: 0 }) : view({ cur: 'eq' }), 'Kanal wählen, [HOME]. ' + CE('EQ'), 'Das Fenster <b>ATT / HPF / EQ</b> mit Kurve und vier Bändern.', { s: '115' }),
      st('EQ einschalten', ce, a => eqFenster({ cur: 'eqon', eqon: a, eq: [EQ0[0], { f: 400, g: -5, q: 1 }, { f: 3150, g: 4, q: .7 }, EQ0[3]] }), CE('ON'), 'Eingeschaltet ist die Kurve grün gefüllt.', { s: '116' }),
      st('Band einstellen', ['lmid', 'freq', 'gain', 'q'], a => eqFenster({ band: 1, cur: 'g1', eq: [EQ0[0], { f: a ? 400 : 1000, g: a ? -6 : 0, q: 1 }, EQ0[2], EQ0[3]] }), 'Bandtaste drücken, dann [FREQUENCY], [GAIN] und [Q] drehen.', 'Der gelbe Punkt zeigt Lage und Höhe des Bandes.', { s: '116', p: { lit: ['sel1', 'lmid'] }, tipp: 'Mulmiger Klang? Zwischen 200 und 500 Hz etwas absenken.' }),
      st('Shelf, Tief- und Hochpass', ce, a => eqFenster({ band: 3, cur: a ? 'lpf' : 'hshelf', eq: [EQ0[0], EQ0[1], EQ0[2], a ? { f: 8000, g: 0, t: 'lpf' } : { f: 8000, g: 5, t: 'hs' }] }), 'Bei LOW und HIGH die kleinen Symbole neben dem Bandnamen schalten.', 'Bei HIGH: Shelf oder Tiefpass. Der Q-Regler verschwindet, GAIN schaltet den Tiefpass ein und aus.', { s: '116', tipp: 'Den Hochpass im Band LOW gibt es nur bei Ausgangskanälen.' }),
      st('Hochpass am Eingang', cwe, a => eqFenster({ cur: a ? 'hpf' : 'hpfon', hpfon: 1, hpf: a ? 120 : 80 }), CE('HPF') + ' Dann FREQ drehen: 20 bis 600 Hz.', 'Trittschall und Rumpeln verschwinden.', { s: '116–117', tipp: 'Für Gesang sind 100 bis 120 Hz ein guter Anfang.' }),
      st('Pegel vor dem EQ', cw, a => eqFenster({ cur: 'att', att: a ? .74 : .8, attt: a ? '-6.0' : '0.0' }), CW('ATT', '−96 bis +24 dB'), 'Senkt den Pegel, wenn der EQ das Signal übersteuert.', { s: '116' }),
      st('EQ-Typ und FLAT', ce, a => eqFenster({ cur: a ? 'flat' : 'type2', typ: 2 }), 'TYPE I klingt wie ältere Pulte. TYPE II trennt die Bänder sauberer.', '<b>FLAT</b> setzt nach Rückfrage alle GAIN-Werte auf 0 dB.', { s: '116' })
    ] },
    { id: 'dyna', t: 'Gate und Kompressor', p: { lit: ['sel1'] }, s: [
      st('Dynamikfenster öffnen', ce, a => a ? dynFenster({}) : view({ cur: 'dyna1' }), 'Kanal wählen, [HOME]. ' + CE('DYNA1'), 'Links die Typen, in der Mitte die Kennlinie, rechts die Pegel.', { s: '117–118' }),
      bild('Welcher Typ wofür?', () => tabelle({ titel: 'Dynamiktypen', kopf: ['Typ', 'Wo', 'Was er tut'], breiten: [140, 140, 260], z: [['GATE', 'Eingang DYNA 1', 'Schließt unter dem Schwellwert'], ['DUCKING', 'Eingang DYNA 1', 'Senkt Musik, sobald gesprochen wird'], ['COMPRESSOR', 'überall', 'Macht laute Stellen leiser'], ['EXPANDER', 'DYNA 1, Ausgang', 'Macht leise Stellen noch leiser'], ['COMPANDER-H/-S', 'DYNA 2, Ausgang', 'Kompressor und Expander zusammen'], ['DE-ESSER', 'Eingang DYNA 2', 'Dämpft scharfe S-Laute']] }), 'Eingänge haben zwei Prozessoren, Ausgänge einen.', { s: '118' }),
      st('Gate einstellen', ['dy1'], a => dynFenster({ cur: 'thr', thr: a ? .55 : .3, thrt: a ? '-26' : '-42', gr: a ? .8 : .2 }), 'Regler <b>[DYNAMICS 1]</b> drehen, bis nur noch das Instrument durchkommt.', 'Der orange Balken <b>GR</b> zeigt, wie stark abgesenkt wird.', { s: '118', p: { lit: ['sel1'], pegel: [1] } }),
      st('Kompressor einstellen', ['cursor', 'enter', 'dy2'], a => dynFenster({ nr: 2, cur: 'thr', thr: a ? .55 : .8, thrt: a ? '-18' : '0', gr: a ? .35 : 0 }), CE('DYNA2') + ' COMPRESSOR ist gewählt. <b>[DYNAMICS 2]</b> drehen.', 'RATIO bestimmt, wie stark er zupackt. OUT GAIN holt den Pegel zurück.', { s: '118', tipp: 'Gesang: Ratio 3:1, bei lauten Stellen 3 bis 6 dB Absenkung.' }),
      st('Auslöser wählen (KEY IN)', cwe, a => dynFenster({ typ: 'DUCKING', cur: 'key', key: a ? 'CH 3 POST EQ' : 'SELF POST EQ' }), CW('KEY IN SOURCE') + ' Mit <b>[ENTER]</b> bestätigen.', 'Damit löst ein anderer Kanal aus. Zum Beispiel drückt die Moderation die Musik weg.', { s: '118–119', warn: 'Der neue Eintrag blinkt. Ohne [ENTER] springt er zurück.', tipp: 'Wählbar sind nur Kanäle derselben Achtergruppe und MIX 13–16.' }),
      st('Ein und aus', ce, a => dynFenster({ cur: 'on', on: a }), CE('ON'), 'Ausgeschaltet ist die Kennlinie grau.', { s: '118' })
    ] },
    { id: 'lib', t: 'Fertige Presets', s: [
      st('EQ-Presets', ce, a => a ? library({ titel: 'INPUT EQ LIBRARY', basis: eqFenster({}), eintraege: [['001', 'Bass Drum 1', 'R', ''], ['002', 'Bass Drum 2', 'R', ''], ['003', 'Snare Drum 1', 'R', ''], ['004', 'Snare Drum 2', 'R', ''], ['005', 'Tom-tom 1', 'R', ''], ['006', '', 'R', ''], ['007', '', 'R', ''], ['008', '', 'R', '']], wahl: 2 }) : eqFenster({ cur: 'lib' }), CE('LIB'), 'Eingangs- und Ausgangs-EQ haben je 199 Plätze. Davon sind 40 beziehungsweise 3 fest belegt.', { s: '120', tipp: 'Die Namen im Bild sind Beispiele.' }),
      st('Dynamik-Presets', ce, () => dynFenster({ cur: 'lib' }), CE('LIB') + ' Im Dynamikfenster.', '199 Plätze, 41 fest belegt. Laden, Speichern und Löschen: <a href="#k03/library/1">Kapitel 3</a>.', { s: '120' })
    ] }
  ]
}, {
  id: 'k12', nr: 12, titel: 'Gruppen und Kopplung', s: '121–128', info: 'Mute-Gruppen, Channel Link, Kanäle kopieren', ab: [
    { id: 'mute', t: 'Mute-Gruppen', s: [
      st('MUTE GROUP öffnen', ['chjob'], () => muteGruppe({}), '<b>[CHANNEL JOB]</b> drücken, bis <b>MUTE GROUP</b> erscheint.', 'Oben die Zuordnung, unten die acht Hauptschalter.', { s: '121–122' }),
      st('Gruppe wählen', ce, a => muteGruppe({ g: a ? 2 : 1, cur: 'g2' }), 'Cursor auf eine Nummer bei <b>MUTE GROUP</b>, [ENTER].', 'Weiß ist die Gruppe, die du bearbeitest.', { s: '122' }),
      st('Kanäle zuordnen', ['sel1', 'sel2', 'sel3'], a => muteGruppe({ g: 2, m: reihe('CH', 1, a ? 3 : 1, '#e33') }), '<b>[SEL]</b> aller gewünschten Kanäle drücken.', 'Sie werden rot markiert. Nochmal drücken nimmt sie heraus.', { s: '122', p: { lit: ['sel1', 'sel2', 'sel3'] } }),
      st('Gruppe stummschalten', ce, a => muteGruppe({ g: 2, m: reihe('CH', 1, 3, '#e33'), master: a ? [2] : [], cur: 'm2' }), 'Cursor auf die Nummer bei <b>MUTE GROUP MASTER</b>, [ENTER].', 'Der Schalter wird rot, die [ON]-Tasten der Kanäle blinken.', { s: '122', p: { blink: ['on1', 'on2', 'on3'] }, tipp: 'Im Konzert praktischer: Mute-Gruppen auf <a href="#k19/tasten/1">USER DEFINED KEYS</a> legen.' }),
      st('Kanal ausnehmen: SAFE', ['cursor', 'enter', 'sel1'], a => muteGruppe({ safe: 1, cur: 'safe', m: a ? { CH1: '#5fe04a' } : {} }), CE('SAFE') + ' Dann [SEL] der Kanäle, die nie stumm werden sollen.', 'Sie sind grün markiert.', { s: '123', p: { lit: ['sel1'] }, tipp: 'Mute Safe wird nicht in Szenen gespeichert, die Gruppenzuordnung schon.' })
    ] },
    { id: 'link', t: 'Channel Link', s: [
      st('CH LINK öffnen', ['chjob'], () => kanalLink({}), '<b>[CHANNEL JOB]</b> drücken, bis <b>CH LINK</b> erscheint.', 'Verkoppelt Eingangskanäle, zum Beispiel links und rechts eines Keyboards.', { s: '124' }),
      st('Was soll mitlaufen?', ce, a => kanalLink({ cur: 'p6', par: a ? [1, 6, 7] : [1] }), 'Bei <b>LINK PARAMETER</b> die gewünschten Schaltflächen einschalten.', 'Zur Wahl: HA, EQ, DYNA 1/2, MIX ON, MIX SEND, FADER, CH ON.', { s: '124', tipp: 'Die Auswahl gilt für alle Link-Gruppen. Für MIX ON und MIX SEND unten die Busse wählen.' }),
      st('Kanäle verbinden', ['sel1+sel2'], a => kanalLink({ par: [1, 6, 7], m: a ? { CH1: '#5fe04a', CH2: '#5fe04a' } : {} }), '<b>[SEL] 1 halten</b> und <b>[SEL] 2</b> drücken.', 'Beide bekommen dieselbe Farbe. Die Werte von Kanal 1 werden übernommen, bei Gain und Fader bleiben die Unterschiede.', { s: '125', p: { lit: ['sel1'], blink: ['sel2'], move: [1, 2] }, tipp: 'Liegen die Kanäle auf verschiedenen Ebenen: weißen Rahmen auf die Quelle setzen, [ENTER] halten, [SEL] am Ziel drücken.' }),
      st('Verbindung lösen', ['sel1+sel2'], a => kanalLink({ par: [1, 6, 7], m: a ? {} : { CH1: '#5fe04a', CH2: '#5fe04a' } }), 'Genauso: [SEL] eines Kanals halten, [SEL] des anderen drücken.', 'Die Farbe verschwindet.', { s: '125', tipp: 'Nur kurz den Unterschied ändern? [SEL] halten und den Fader schieben.' })
    ] },
    { id: 'kopie', t: 'Kanäle kopieren, verschieben, löschen', s: [
      st('Kopieren: Quelle', ['chjob', 'sel1'], a => kanalJob({ art: 'copy', q: a ? { CH1: '#5fe04a' } : {}, ziel: a }), '[CHANNEL JOB] bis <b>CH COPY</b>. Dann <b>[SEL]</b> der Quelle.', 'Danach ist automatisch das Zielfeld aktiv.', { s: '126', p: { lit: ['sel1'] } }),
      st('Kopieren: Ziele', ['sel5', 'sel6', 'cursor', 'enter'], a => kanalJob({ art: 'copy', q: { CH1: '#5fe04a' }, z: a ? { CH5: '#5fe04a', CH6: '#5fe04a' } : {}, ziel: 1, cur: 'los' }), '<b>[SEL]</b> der Zielkanäle drücken. ' + CE('COPY'), 'Die Ziele werden überschrieben.', { s: '126–127', p: { lit: ['sel5', 'sel6'] }, tipp: 'Bei MIX, MATRIX und STEREO wählst du rechts, ob auch die Sends mitkommen.' }),
      st('Verschieben', ['chjob', 'sel5', 'sel2', 'enter'], a => kanalJob({ art: 'move', q: { CH5: '#5fe04a' }, z: a ? { CH2: '#5fe04a' } : {}, ziel: 1, cur: 'los' }), '<b>CH MOVE</b>: erst Quelle, dann Ziel mit [SEL], dann <b>MOVE</b>.', 'Alle Kanäle dazwischen rücken um einen Platz weiter.', { s: '127', p: { lit: ['sel2'] }, tipp: 'Geht nur bei INPUT und ST IN.' }),
      st('Zurücksetzen', ['chjob', 'sel3', 'cursor', 'enter'], a => kanalJob({ art: 'clear', m: a ? { CH3: '#5fe04a' } : {}, cur: 'los' }), '<b>CH CLEAR</b>: Kanäle mit [SEL] wählen, dann <b>CLEAR</b>.', 'Die Kanäle stehen wieder auf Werkseinstellung.', { s: '128', p: { lit: ['sel3'] }, warn: 'Vorher als Szene sichern. Die Einstellungen sind danach weg.' })
    ] }
  ]
});
