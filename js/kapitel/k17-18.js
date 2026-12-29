'use strict';
KAPITEL.push({
  id: 'k17', nr: 17, titel: 'Grafik-EQ und Effekte', s: '157–176', info: 'Racks bestücken, Monitore entzerren, Hall und Delay', ab: [
    { id: 'rack', t: 'Racks bestücken', s: [
      st('VIRTUAL RACK öffnen', ['r14+r58'], () => rack({}), '<b>[RACK 1-4]</b> und <b>[RACK 5-8]</b> gleichzeitig drücken.', 'Acht Racks. In 1–4 passen nur Grafik-EQs, in 5–8 auch Effekte.', { s: '158' }),
      st('Rack wählen', ce, a => a ? rackEinbau({ nr: 1 }) : rack({ cur: 'rack1' }), 'Cursor auf <b>RACK 1</b> am linken Rand, [ENTER].', 'Das Fenster <b>RACK MOUNTER</b>.', { s: '158' }),
      st('Gerät einbauen', ce, a => rackEinbau({ nr: 1, modul: a ? '31BandGEQ' : 'BLANK', cur: a ? 'ok' : 'mod1' }), 'Bei MODULE SELECT wählen, dann <b>OK</b>.', '31BandGEQ: ein EQ mit 31 Bändern. Flex15GEQ: zwei EQs mit je 15 nutzbaren Bändern.', { s: '159', warn: 'Beim Austauschen gehen Einstellungen und Zuordnung des alten Geräts verloren.' }),
      st('Eingang wählen', ce, a => a ? auswahl({ basis: rack({}), titel: 'OUTPUT CH SELECT', zeile: '[RACK1] : MIX1 INSERT OUT', tabs: ['----', 'CH 1-32|INS OUT', 'OUT CH|INS OUT'], tab: 2, felder: [...REIHE('MIX', 1, 16), ...REIHE('MTRX', 1, 8), 'ST L', 'ST R', 'MONO'], sel: [0], cur: 'f0' }) : rack({ cur: 'in1' }), 'Cursor auf die linke Schaltfläche des Racks, [ENTER]. Kanal wählen.', 'Beim Grafik-EQ ist das der Insert-Ausgang eines Kanals. Der Rückweg wird automatisch mit gesetzt.', { s: '159–161' }),
      st('Fertig verbunden', ['display'], () => rack({ r: { 1: { in: 'INS MIX1', out: 'INS MIX1', on: 1, w: { 14: -5, 18: -8 } } } }), 'Links und rechts steht jetzt derselbe Kanal.', 'Der EQ sitzt im Signalweg von MIX 1.', { s: '161' })
    ] },
    { id: 'geq', t: 'Grafik-EQ bedienen', s: [
      st('Rack-Bildschirm öffnen', ['r14'], () => geq({ in: 'INS MIX1', out: 'INS MIX1' }), '<b>[RACK 1-4]</b> drücken, bis das gewünschte Rack erscheint.', 'Oben die Kurve, unten 31 Fader.', { s: '162–163' }),
      st('Einschalten', ce, a => geq({ in: 'INS MIX1', out: 'INS MIX1', on: a, cur: 'on' }), CE('ON'), 'Danach prüfen, ob beim Kanal auch <b>INSERT</b> an ist.', { s: '163', warn: 'Ohne eingeschalteten INSERT im Kanal hörst du keine Änderung.' }),
      st('Band per Cursor', cw, a => geq({ in: 'INS MIX1', out: 'INS MIX1', on: 1, cur: 'b18', w: { 18: a ? -9 : 0 } }), 'Cursor auf ein Band, <b>Wählrad</b> drehen.', 'Jedes Band lässt sich um ±15 dB ändern.', { s: '163' }),
      st('Bänder auf die Fader legen', ce, a => geq({ in: 'INS MIX1', out: 'INS MIX1', on: 1, cur: 'fa0', assign: a ? '20-630' : null, w: { 18: -9 } }), 'Bei <b>FADER ASSIGN</b> einen Bereich einschalten.', 'Das LS9-16 zeigt 16 Bänder auf einmal: 20–630 Hz, 125 Hz–4 kHz oder 630 Hz–20 kHz.', { s: '163–164' }),
      st('Mit den Fadern entzerren', ['fader5', 'on5'], a => geq({ in: 'INS MIX1', out: 'INS MIX1', on: 1, assign: '20-630', w: { 4: a ? -6 : -2, 18: -9 } }), 'Fader schieben. Mittelstellung ist 0 dB.', '[ON] leuchtet, sobald ein Band verändert ist. [ON] drücken setzt es zurück auf 0.', { s: '164', p: { f: Object.fromEntries(Array.from({ length: 16 }, (_, i) => [i + 1, .5])), move: [5], aus: Array.from({ length: 16 }, (_, i) => 'on' + (i + 1)).filter(x => x !== 'on5') }, tipp: 'Rückkopplung suchen: ein Band langsam anheben, bis es pfeift, dann absenken.' }),
      st('Fader zurückgeben', ce, a => geq({ in: 'INS MIX1', out: 'INS MIX1', on: 1, cur: 'fa0', assign: a ? null : '20-630', w: { 4: -6, 18: -9 } }), 'Die Schaltfläche bei FADER ASSIGN wieder <b>ausschalten</b>.', 'Die Fader regeln wieder die Kanäle.', { s: '164', warn: 'Nicht vergessen, sonst veränderst du den EQ statt der Lautstärke.' }),
      st('Zwei EQs koppeln', ce, a => a ? geqLink({ cur: 'a' }) : geq({ on: 1, cur: 'link' }), CE('LINK') + ' Richtung wählen.', 'Für Stereo-Wege: Rack 1 und 2 laufen gemeinsam.', { s: '162' }),
      st('Flex15GEQ', ['r14'], a => geq({ flex: 1, nr: 3, on: 1, in: 'INS CH 3', out: 'INS CH 3', w: a ? { 6: -4, 14: -6, 20: 3 } : { 6: -4 } }), 'Bedienung wie beim 31-Band-EQ.', '<b>AVAILABLE BANDS</b> zählt, wie viele der 15 Bänder noch frei sind.', { s: '164–165' })
    ] },
    { id: 'send', t: 'Hall über Send und Return', s: [
      bild('So ist es verbunden', (a, t) => signalkette({ titel: 'Hall als Send-Effekt', b: [['Gesang', 'Kanal'], ['MIX 15', 'Send-Weg'], ['Rack 7', 'Hall 100 %'], ['ST IN 3', 'Rückweg'], ['STEREO', 'Hauptmix']], akt: [1, 2, 3], fuss: ['Ein Hall für viele Kanäle.', 'Wie viel jeder bekommt, regelt sein Send zu MIX 15.'] }, t), 'Ab Werk sind die Racks 5–8 schon so verdrahtet: MIX 13–16 hinein, ST IN 1–4 heraus.', { s: '166–167' }),
      st('Verbindung prüfen', ['r14+r58'], () => rack({ cur: 'geraet7' }), 'Im VIRTUAL RACK nachsehen: Rack 7 hat links <b>MIX15</b>, rechts <b>STIN3L</b> und <b>STIN3R</b>.', 'Ändern kannst du beides mit [ENTER] auf den Schaltflächen.', { s: '167' }),
      st('MIX BAL auf 100 %', ['r58', 'cursor', 'wheel'], a => effekt({ cur: 'bal', bal: a ? 100 : 60 }), '<b>[RACK 5-8]</b> bis Rack 7. ' + CW('MIX BAL', '100 %'), 'Der Effekt gibt nur noch Hall aus, kein Originalsignal.', { s: '168' }),
      st('Kanäle in den Hall schicken', ['sel1', 'mm15', 'send'], a => view({ cur: 'send15', sends: { 15: a ? .7 : 0 }, pre: { 15: false } }), 'Kanal wählen, MIX/MATRIX <b>[15]</b>, <b>[SELECTED SEND]</b> drehen.', 'Send auf <b>POST</b>, damit der Hall dem Kanalfader folgt.', { s: '168', p: { lit: ['sel1', 'mm15'] } }),
      st('MIX 15 aufziehen', ['master', 'fader15', 'on15'], () => view({ ch: 'MIX 15', name: 'Hall', port: '----' }), 'Layer <b>[MASTER]</b>, Fader 15 hoch.', 'So viel Pegel wie möglich, ohne dass der Effekt übersteuert.', { s: '168', p: { l: 'master', lit: ['sel15'], move: [15] } }),
      st('Rückweg aufdrehen', ['l17', 'encsi1', 'onsi1'], () => view({ ch: 'STIN3L', name: 'Hall', port: 'RACK|7L' }), 'Layer <b>[17-32]</b>. Der erste ST-IN-Regler ist jetzt ST IN 3.', 'Hier regelst du die Lautstärke des Halls.', { s: '168', p: { l: '17' }, warn: 'Der Send von ST IN 3 zu MIX 15 muss zu bleiben. Sonst pfeift es.' })
    ] },
    { id: 'einschleifen', t: 'Effekt in einen Kanal einschleifen', s: [
      st('Rack mit Insert verbinden', ce, a => rack({ cur: a ? 'out5' : 'in5', r: { 5: { in: 'INS CH 1', out: a ? 'INS CH 1' : '----', outR: '----' } } }), 'Im VIRTUAL RACK bei Rack 5 links <b>INS CH 1</b> wählen, rechts ebenfalls.', 'Das ganze Kanalsignal läuft durch den Effekt.', { s: '168–169' }),
      st('INSERT einschalten', ce, a => view({ cur: 'inson', ins: a }), 'Kanal wählen, [HOME], bei INSERT Cursor auf <b>ON</b>, [ENTER].', 'Der Effekt ist im Weg.', { s: '169', p: { lit: ['sel1'] } }),
      st('Mischung einstellen', ['r58', 'cursor', 'wheel'], a => effekt({ nr: 5, typ: 'REVERB HALL', in: 'INS CH 1', out: 'INS CH 1', outR: '----', cur: 'bal', bal: a ? 30 : 100 }), CW('MIX BAL'), 'Hier brauchst du meist weniger als 100 %, damit das Original hörbar bleibt.', { s: '169' })
    ] },
    { id: 'fx', t: 'Effekte einstellen', s: [
      st('Effekttyp wählen', cwe, a => a ? effektTyp({ nr: 7, cur: 't8' }) : effekt({ cur: 'typ' }), 'Cursor auf das <b>Bild</b>, [ENTER]. Typ wählen, [ENTER].', '48 Typen, je zwölf pro Seite. Die Bilder sind hier vereinfacht.', { s: '170–171', tipp: 'HQ.PITCH und FREEZE laufen nur in Rack 5 und 7. Alle Typen: <a href="#anhang/effekte/1">Anhang</a>.' }),
      st('Parameter ändern', cw, a => effekt({ cur: 'par0', rev: a ? '1.8s' : '2.6s', revv: a ? .25 : .35 }), CW('einen Regler im unteren Feld'), 'REV TIME ist die Halllänge, INI.DLY die Vorverzögerung.', { s: '171' }),
      st('Vorhören und Umgehen', ce, a => effekt({ cur: a ? 'bypass' : 'cue', cueon: !a, byp: a }), '<b>CUE</b> legt nur den Effekt auf den Kopfhörer. <b>BYPASS</b> nimmt ihn heraus.', 'CUE geht aus, sobald du den Bildschirm wechselst.', { s: '170–171' }),
      st('Tempo beim Delay', cw, a => effekt({ typ: 'MONO DELAY', nr: 8, in: 'MIX16', out: 'STIN4L', outR: 'STIN4R', cur: 'bpm', bpm: a ? 96 : 120 }), CW('BPM') + ' <b>MIDI CLK</b> übernimmt das Tempo von außen.', 'Mit SYNC und NOTE hängt sich die Delay-Zeit ans Tempo.', { s: '171' }),
      st('Tap Tempo', ['ud12'], (a, t) => effekt({ typ: 'MONO DELAY', nr: 8, in: 'MIX16', out: 'STIN4L', outR: 'STIN4R', bpm: a ? 96 : 120 }), 'Eine USER DEFINED KEY mit <b>TAP TEMPO</b> belegen und im Takt der Musik tippen.', 'Der BPM-Wert folgt deinem Tippen.', { s: '172–173', p: { blink: ['ud12'] }, tipp: 'CURRENT PAGE gilt für den gerade gezeigten Effekt, RACK 5–8 immer für dasselbe Rack.' }),
      st('FREEZE: Klang aufnehmen', ce, (a, t) => effekt({ typ: 'FREEZE', nr: 5, cur: 'frec', frec: 1, fort: a ? (t % 4) / 4 : 0 }), 'In Rack 5 oder 7 FREEZE wählen. Cursor auf <b>●</b>, [ENTER], dann <b>▶</b>.', 'Der Balken zeigt die Aufnahme.', { s: '173' }),
      st('FREEZE: abspielen', ce, (a, t) => effekt({ typ: 'FREEZE', nr: 5, cur: 'fplay', fplay: a, fort: a ? (t % 4) / 4 : 0 }), CE('▶'), 'Der aufgenommene Klang spielt ab.', { s: '173', warn: 'Erneut ● drücken löscht die Aufnahme. Beim Ausschalten ist sie ebenfalls weg.' }),
      st('Library', ce, a => a ? library({ titel: 'EFFECT LIBRARY', basis: effekt({}), eintraege: [['001', 'Reverb Hall', 'R', ''], ['002', 'Reverb Room', 'R', ''], ['003', 'Reverb Stage', 'R', ''], ['004', 'Reverb Plate', 'R', ''], ['005', 'Early Ref.', 'R', ''], ['006', 'Gate Reverb', 'R', ''], ['007', 'Reverse Gate', 'R', ''], ['008', 'Mono Delay', 'R', '']], wahl: 1 }) : effekt({ cur: 'lib' }), CE('LIB'), 'Effekte: 199 Plätze, 1–48 sind feste Presets, 49–57 reserviert. GEQ: 200 Plätze, 000 ist fest.', { s: '174' })
    ] },
    { id: 'extern', t: 'Externer Vorverstärker', s: [
      st('EXTERNAL HA öffnen', ['r58'], () => externHA({}), '<b>[RACK 5-8]</b> drücken, bis <b>EXTERNAL HA</b> erscheint.', 'Für einen AD8HR an einer passenden Slot-Karte. Ohne so ein Gerät überspringen.', { s: '175' }),
      st('Anschluss wählen', cwe, a => externHA({ cur: 'comm', comm: a ? 'SLOT' : '----' }), CW('COMM PORT', 'SLOT') + ' Mit [ENTER] bestätigen.', 'Gefundene Geräte erscheinen mit Nummer und Modell.', { s: '175' }),
      st('Eingänge zuordnen', ce, a => a ? externPort({ w: 1, cur: 'p1' }) : externHA({ comm: 'SLOT', cur: 'port1' }), 'Rechte Schaltfläche des Racks, [ENTER]. Eingänge wählen.', 'Damit weiß das Pult, welche Kanäle zum Vorverstärker gehören.', { s: '175–176' }),
      st('Vom Kanal aus regeln', ['sel1', 'ha'], a => view({ ch: 'CH17', name: 'ch17', port: 'SLOT|1', gain: a ? .7 : .5 }), 'Kanal wählen und <b>[HA GAIN]</b> drehen.', 'Gain, +48V und HPF steuern jetzt das externe Gerät.', { s: '176', p: { l: '17', lit: ['sel1'] } })
    ] }
  ]
}, {
  id: 'k18', nr: 18, titel: 'MIDI', s: '177–186', info: 'Szenen, Parameter und Recorder fernsteuern', ab: [
    { id: 'grund', t: 'MIDI einrichten', s: [
      bild('Anschluss', (a, t) => verbindung({ titel: 'MIDI verbinden', a: ['LS9', ''], b: ['Externes Gerät', 'Sequenzer, Computer'], k: [['OUT → IN', '>'], ['IN ← OUT', '<', '#4ade80']] }, t), 'Immer OUT auf IN. Für beide Richtungen brauchst du zwei Kabel.', { s: '180' }),
      setupBis('MISC SETUP', () => misc({})),
      st('MIDI SETUP öffnen', ce, a => a ? midi({ an: ['pcrx', 'single', 'nrpn'] }) : misc({ cur: 'midi' }), CE('MIDI SETUP'), 'Tx heißt senden, Rx empfangen, ECHO durchreichen.', { s: '178' }),
      st('Port und Kanal', cwe, a => midi({ an: ['pcrx', 'single', 'nrpn'], cur: a ? 'crx' : 'prx', prx: 'MIDI', crx: a ? '2' : '1' }), 'Bei Tx und Rx Port und Kanal mit dem Wählrad wählen, <b>[ENTER]</b>.', 'Port MIDI sind die Buchsen hinten, SLOT eine Karte.', { s: '179' }),
      st('Meldungen einschalten', ce, a => midi({ an: a ? ['pctx', 'pcrx', 'single', 'nrpn'] : ['pcrx', 'single', 'nrpn'], cur: 'pctx' }), 'In jeder Zeile <b>Tx</b> und <b>Rx</b> nach Bedarf schalten.', 'PROGRAM CHANGE für Szenen, CONTROL CHANGE und PARAMETER CHANGE für Regler.', { s: '178–179' })
    ] },
    { id: 'programm', t: 'Szenen per Programmwechsel', s: [
      st('Liste öffnen', ce, a => a ? midiListe({ an: ['rx'] }) : misc({ cur: 'prog' }), 'In MISC SETUP ' + CE('PROGRAM CHANGE'), 'Links die Programmnummer, rechts, was sie auslöst.', { s: '180–181' }),
      st('Ereignis zuweisen', ce, a => a ? spalten({ titel: 'MIDI PROGRAM CHANGE', frage: 'Select Program Change Parameters.', sp: [{ t: 'TYPE', l: ['NO ASSIGN', 'SCENE', 'RACK 5', 'RACK 6', 'RACK 7', 'RACK 8'], w: 1 }, { t: 'LIBRARY NAME', l: ['000 Initial Data', '001 Soundcheck', '002 Umbau', '003 Band 1', '004 Band 2'], w: 3 }], akt: 1, cur: 'sp1' }) : midiListe({ an: ['rx'], cur: 'zeile' }), 'Zeile wählen, [ENTER]. Bei TYPE <b>SCENE</b>, daneben die Szene, dann OK.', 'Bei RACK 5–8 lädst du statt einer Szene einen Effekt.', { s: '182' }),
      st('Betriebsart', ce, a => midiListe({ an: a ? ['rx', 'bank'] : ['rx'], cur: 'bank' }), 'SINGLE oder MULTI, dazu OMNI und BANK.', 'SINGLE: ein MIDI-Kanal. MULTI: jeder Kanal mit eigener Liste. OMNI: hört auf alle. BANK: mehr als 128 Ereignisse.', { s: '181' })
    ] },
    { id: 'regler', t: 'Regler per MIDI', s: [
      st('Controller', ce, a => a ? midiListe({ art: 'cc', an: ['tx', 'rx', 'table'], wahl: 3 }) : misc({ cur: 'ctrl' }), 'In MISC SETUP ' + CE('CONTROL CHANGE'), 'TABLE: Du bestimmst, welcher Controller welchen Regler bewegt (Nummern 1–31, 33–95, 102–119). NRPN: feste Zuordnung.', { s: '183–184' }),
      st('Parameteränderungen', ce, a => midi({ an: a ? ['patx', 'parx', 'single', 'nrpn'] : ['single', 'nrpn'], cur: 'patx' }), 'In MIDI SETUP bei PARAMETER CHANGE <b>Tx</b> und <b>Rx</b> einschalten.', 'Jede Bedienung wird als systemexklusive Meldung gesendet.', { s: '185', warn: 'Nicht zusammen mit CONTROL CHANGE nutzen. Sonst kommt zu viel auf einmal.' }),
      bild('Recorder per MMC', () => tabelle({ titel: 'MMC-Befehle für den USB-Recorder', kopf: ['Befehl', 'Nummer', 'Wirkung'], breiten: [130, 110, 300], z: [['Stop', '01', 'Stoppt Wiedergabe oder Aufnahme'], ['Play', '02, 03', 'Spielt den gewählten Titel'], ['Recording', '06', 'Startet die Aufnahme'], ['Pause', '09', 'Pause']] }), 'Das Pult empfängt MMC, sendet es aber nicht. Die Gerätenummer muss zum Rx-Kanal passen.', { s: '186' })
    ] }
  ]
});
