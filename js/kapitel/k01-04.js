'use strict';
KAPITEL.push({
  id: 'k01', nr: 1, titel: 'Einführung', s: '9–14', info: 'Was das Pult kann und worin sich LS9-16 und LS9-32 unterscheiden', ab: [
    { id: 'ueberblick', t: 'Überblick', s: [
      bild('Der Weg durchs Pult', (a, t) => signalkette({ titel: 'Vom Eingang zum Ausgang', b: [['INPUT', 'Buchsen'], ['Kanäle', 'EQ, Dynamik'], ['Busse', 'MIX, STEREO'], ['Ausgangs-', 'kanäle'], ['OMNI OUT', 'Buchsen']], akt: [1, 3], fuss: ['Welche Buchse zu welchem Kanal gehört, ist frei einstellbar.', 'Diese Zuordnung heißt Patch.'] }, t), 'Buchsen und Kanäle sind beim LS9 getrennt. Dazwischen sitzt der <b>Patch</b>. Deshalb kann jeder Kanal jede Buchse benutzen.', { s: '9' }),
      bild('Kanäle und Busse', () => tabelle({ titel: 'Das steckt im LS9-16', kopf: ['Art', 'Anzahl', 'Wofür'], breiten: [150, 90, 300], z: [['INPUT', '32', 'Mono-Eingangskanäle'], ['ST IN', '4', 'Stereo-Eingangskanäle, z. B. Effektrückwege'], ['MIX', '16', 'Monitorwege, Effektwege, Gruppen'], ['MATRIX', '8', 'Mischt MIX, STEREO und MONO neu'], ['STEREO / MONO', '1 + 1', 'Hauptmix, auch als L/C/R'], ['Racks', '8', 'Grafik-EQs, Effekte nur in 5–8']] }), '32 Kanäle, aber nur 16 Mikrofonbuchsen: Die Kanäle 17–32 hängen ab Werk an der Steckkarte im Slot.', { s: '9–10' }),
      bild('Was sonst noch drin ist', () => tabelle({ titel: 'Weitere Funktionen', kopf: ['Funktion', 'Kurz gesagt'], breiten: [170, 370], z: [['Szenen', '300 komplette Pulteinstellungen speichern'], ['Motorfader', 'Fahren beim Szenenabruf auf ihre Position'], ['USB-Recorder', 'Nimmt MP3 auf, spielt MP3, WMA und AAC'], ['Kaskade', 'Zwei Pulte digital zusammenschalten'], ['Benutzerrechte', 'Administrator, Gast und eigene Benutzer'], ['Slot', 'Platz für eine mini-YGDAI-Karte']] }), 'Jede dieser Funktionen hat hier ein eigenes Kapitel.', { s: '9–10' })
    ] },
    { id: 'modelle', t: 'LS9-16 und LS9-32', s: [
      bild('Die Unterschiede', () => tabelle({ titel: 'LS9-16 und LS9-32', kopf: ['', 'LS9-16', 'LS9-32'], breiten: [200, 170, 170], z: [['INPUT-Kanäle', '32', '64'], ['Mikrofonbuchsen', '16', '32'], ['OMNI OUT', '8', '16'], ['Slots', '1', '2'], ['Kanalfader', '16', '32'], ['Gewicht', '12,0 kg', '19,4 kg'], ['Leistung', '95 W', '170 W']] }), 'Diese Doku zeigt immer das <b>LS9-16</b>. Die Menüs sind fast gleich, beim LS9-32 kommen Schaltflächen dazu.', { s: '11, 272' }),
      bild('Matrix und MONO beim LS9-16', () => tabelle({ titel: 'Was liegt auf den Fadern?', kopf: ['LAYER-Taste', 'LS9-16', 'LS9-32'], breiten: [150, 180, 210], z: [['1. Taste', 'CH 1–16', 'CH 1–32'], ['2. Taste', 'CH 17–32', 'CH 33–64'], ['MASTER', 'MIX 1–16', 'MIX, MATRIX, MONO'], ['CUSTOM FADER', 'frei wählbar', 'frei wählbar']], akt: 2, fuss: ['MATRIX und MONO brauchen am LS9-16', 'einen Platz auf dem CUSTOM-Layer.'] }), 'Das LS9-16 hat für MATRIX und MONO keinen festen Faderplatz. Wie du sie auf Fader legst, steht in <a href="#k08/belegen/1">Kapitel 8</a>.', { s: '28' })
    ] }
  ]
}, {
  id: 'k02', nr: 2, titel: 'Teile und ihre Funktion', s: '15–26', info: 'Rundgang über Bedienfeld, Rückseite und Vorderseite', ab: [
    { id: 'bedienfeld', t: 'Oberes Bedienfeld', s: [
      st('Kanalzüge', ['sel1', 'cue1', 'on1', 'fader1'], null, '16 gleiche Züge. Jeder hat von oben nach unten <b>[SEL]</b>, <b>[CUE]</b>, Pegelanzeige, <b>[ON]</b> und Fader.', '[SEL] wählt den Kanal zum Einstellen. [CUE] legt ihn auf den Kopfhörer. [ON] schaltet ihn ein oder stumm.', { s: '17', p: { lit: ['sel1'], pegel: [1, 2, 3] } }),
      st('ST IN', ['selsi1', 'onsi1', 'encsi1'], null, 'Zwei Stereo-Eingänge mit Drehregler statt Fader.', 'Mit dem Layer [17-32] werden daraus ST IN 3 und 4. Jeder Druck auf [SEL] wechselt zwischen linker und rechter Seite.', { s: '17' }),
      st('STEREO MASTER', ['selst', 'onst', 'faderst'], null, 'Der rote Fader regelt den STEREO-Kanal, also den Hauptmix.', 'Er bleibt auf jedem Layer an seinem Platz. [SEL] wechselt zwischen L und R.', { s: '18', p: { move: ['st'] } }),
      st('USER DEFINED KEYS', ['ud1', 'ud12'], null, 'Zwölf Tasten, die du selbst belegst, zum Beispiel mit Mute-Gruppen oder Tap Tempo.', 'Belegung: <a href="#k19/tasten/1">Kapitel 19</a>.', { s: '18' }),
      st('DISPLAY ACCESS', ['scene', 'mon', 'setup', 'chjob', 'rec', 'meter', 'r14', 'r58'], null, 'Acht Tasten rufen die Bildschirmseiten auf. Mehrmals drücken blättert innerhalb einer Gruppe weiter.', 'Gedrückt halten holt die zuletzt gezeigte Seite dieser Gruppe zurück.', { s: '19' }),
      st('LAYER', ['l1', 'l17', 'master', 'custom'], null, 'Legt fest, welche Kanäle auf den 16 Fadern liegen.', 'Die Fader fahren beim Umschalten auf die Werte der neuen Ebene.', { s: '19' }),
      st('MIX/MATRIX', ['mm1', 'mm8', 'mm16'], null, 'Wählt den Ausspielweg, dessen Send-Pegel du einstellst.', 'Bei Eingangskanälen sind es MIX 1–16. Ist ein MIX-, STEREO- oder MONO-Kanal gewählt, stehen die Tasten 1–8 für MATRIX 1–8.', { s: '20', p: { lit: ['mm1'] } }),
      st('Display', ['display'], () => view({ gain: .6, fader: .7 }), 'Zeigt alle Parameter. Es ist kein Touchscreen, du bedienst es über die Tasten rechts.', 'Oben bleibt immer dieselbe Kopfzeile stehen.', { s: '20' }),
      st('Stereo-Pegelanzeige und CUE CLEAR', ['lr', 'cueclr'], null, '32 Segmente zeigen den STEREO-Pegel. Ist irgendwo [CUE] an, zeigen sie den Pegel des Vorhörsignals.', '[CLEAR] löscht alle CUE-Tasten auf einmal.', { s: '20' }),
      st('SELECTED CHANNEL', ['ha', 'pan', 'send', 'dy1', 'dy2', 'q', 'freq', 'gain', 'home'], null, 'Regler für den Kanal, den du mit [SEL] gewählt hast.', 'Links Vorverstärkung, Panorama und Send, rechts die beiden Threshold-Regler, unten der EQ. <b>[HOME]</b> bringt dich zurück zur Kanalansicht.', { s: '21' }),
      st('Dateneingabe', ['cursor', 'wheel', 'dec', 'inc', 'enter'], () => view({ cur: 'gain', gain: .6 }), '<b>Cursor-Tasten</b> bewegen den Rahmen, <b>Wählrad</b> oder [DEC]/[INC] ändern den Wert, <b>[ENTER]</b> löst Schaltflächen aus.', 'Der blinkende Rahmen zeigt, was du gerade änderst.', { s: '22' }),
      st('USB-Anschluss', ['usb'], null, 'Sitzt an der Seite neben der Dateneingabe. Hier kommt der Stick hinein.', 'Für Aufnahme, Wiedergabe, Sicherungen und Benutzerschlüssel.', { s: '22' })
    ] },
    { id: 'hinten', t: 'Rück- und Vorderseite', s: [
      bild('INPUT 1–16', () => rueckseite({ akt: 'in' }), 'XLR-Buchsen für Mikrofone und Line-Signale. Jede kann 48 V Phantomspeisung liefern.', { s: '23–24' }),
      bild('OMNI OUT 1–8', () => rueckseite({ akt: 'omni', fuss: ['Ab Werk: 1–6 = MIX 1–6, 7–8 = STEREO L/R'] }), 'Analoge Ausgänge. Was dort herauskommt, bestimmt der Patch.', { s: '23–24' }),
      bild('Digitale Anschlüsse', () => rueckseite({ akt: 'tr' }), '<b>2TR DIGITAL</b> ist ein digitaler Stereo-Ein- und -Ausgang. Ab Werk liegt am Ausgang STEREO L/R.', { s: '25' }),
      bild('Slot', () => rueckseite({ akt: 'slot' }), 'Platz für eine mini-YGDAI-Karte mit weiteren Ein- und Ausgängen.', { s: '24' }),
      bild('WORD CLOCK, MIDI und NETWORK', () => rueckseite({ akt: 'wc' }), 'WORD CLOCK gleicht den Takt mit anderen Digitalgeräten ab. MIDI steuert Szenen und Parameter. NETWORK verbindet einen Computer.', { s: '25' }),
      bild('Strom', () => rueckseite({ akt: 'power' }), 'Netzbuchse und Hauptschalter.', { s: '26', warn: 'Einschalten: erst Quellen, dann Pult, zuletzt Endstufen. Ausschalten in umgekehrter Reihenfolge. So knallt nichts in den Boxen.' }),
      bild('Vorderseite: Kopfhörer', () => vorderseite({ akt: 'buchse', fuss: ['Die Buchse gibt immer das Monitorsignal aus.'] }), 'Kopfhörerbuchse und Regler <b>PHONES LEVEL</b>.', { s: '26' })
    ] }
  ]
}, {
  id: 'k03', nr: 3, titel: 'Grundbedienung', s: '27–40', info: 'HOME, Layer, Kanalwahl, Fenster, Namen, Libraries', ab: [
    { id: 'panel', t: 'Bedienfeld', s: [
      st('Zurück auf Anfang: HOME', ['home'], () => view({}), '<b>[HOME]</b> drücken.', 'Die Kanalansicht <b>SELECTED CH VIEW</b> erscheint. Die Fader regeln wieder die Kanallautstärke.', { s: '27', tipp: 'Blinkt [HOME], bist du auf einer anderen Seite oder SENDS ON FADER ist noch an.' }),
      st('Fader-Ebene wählen', ['l1', 'l17', 'master', 'custom'], null, 'Im LAYER-Feld die gewünschte Taste drücken.', '[1-16] und [17-32] sind Eingänge, [MASTER] sind MIX 1–16, [CUSTOM FADER] ist deine eigene Belegung.', { s: '27–28' }),
      st('Kanal auswählen', ['sel5'], a => view(a ? { ch: 'CH 5', port: 'IN|5' } : {}), '<b>[SEL]</b> am gewünschten Kanal drücken.', 'Oben links steht jetzt der Kanal. Alles in der Ansicht gehört zu ihm.', { s: '29', p: { lit: ['sel5'] }, tipp: 'Bei ST IN und STEREO wechselt jeder Druck zwischen L und R.' }),
      st('Kanal am Regler einstellen', ['ha', 'pan', 'dy1'], a => view({ ch: 'CH 5', port: 'IN|5', gain: a ? .7 : .5, gaint: a ? '-28' : '-17' }), 'Einen Regler im Feld SELECTED CHANNEL drehen.', 'Der passende Regler im Display dreht sich mit.', { s: '29', p: { lit: ['sel5'] } }),
      st('EQ-Band wählen', ['hmid', 'freq', 'gain'], a => view({ ch: 'CH 5', port: 'IN|5', band: 2, eq: [EQ0[0], EQ0[1], { f: a ? 3150 : 4000, g: a ? 6 : 0, q: .7 }, EQ0[3]] }), 'Erst eine Bandtaste, zum Beispiel <b>[HIGH MID]</b>, dann [Q], [FREQUENCY] und [GAIN] drehen.', 'Das gewählte Band ist hell umrandet.', { s: '29', p: { lit: ['sel5', 'hmid'] } })
    ] },
    { id: 'display', t: 'Display lesen und bedienen', s: [
      st('Die Kopfzeile', ['display'], a => view({ cur: a ? 'szene' : 'kanal' }), 'Nichts drücken, nur schauen.', 'Von links: Kanal, Szene mit Nummer und Namen, Benutzer, Pegel der vier ST-IN-Kanäle. <b>R</b> heißt schreibgeschützt, <b>E</b> heißt seit dem Laden geändert.', { s: '30' }),
      st('Cursor bewegen', ['up', 'right', 'down', 'left'], a => view({ cur: a ? 'thr1' : 'gain' }), 'Mit den vier Cursor-Tasten den Rahmen verschieben.', 'Der Rahmen springt von Element zu Element.', { s: '31' }),
      st('Wert ändern', ['wheel', 'dec', 'inc'], a => view({ cur: 'pan', pan: a ? .25 : .5, pant: a ? 'L31' : 'C' }), '<b>Wählrad</b> drehen oder [DEC]/[INC] tippen.', 'Regler und Zahl ändern sich gemeinsam.', { s: '31' }),
      st('Fenster öffnen', ce, a => a ? eqFenster({}) : view({ cur: 'eq' }), 'Cursor auf eine blaue Schaltfläche mit <b>▼</b>, dann <b>[ENTER]</b>.', 'Ein Einblendfenster zeigt alle Einstellungen dieses Bereichs.', { s: '31–32' }),
      st('Fenster schließen', ce, a => a ? view({}) : eqFenster({ cur: 'close' }), 'Cursor auf <b>CLOSE</b> oder ✕, dann [ENTER]. Schneller geht es mit [HOME].', 'Du bist wieder in der Kanalansicht.', { s: '32' }),
      st('Rückfragen beantworten', ce, () => dialog({ titel: 'STORE CONFIRMATION', text: 'Store to SCENE MEMORY #001?', cur: 'ok' }), 'Cursor auf <b>OK</b> oder <b>CANCEL</b>, dann <b>[ENTER]</b>.', 'Grüne Fenster fragen nach. CONFIRMATION und ATTENTION haben OK und CANCEL, CAUTION nur CLOSE.', { s: '33' })
    ] },
    { id: 'namen', t: 'Namen eingeben', s: [
      st('Zeichen eingeben', ce, a => tastatur({ titel: 'SCENE STORE', label: 'SCENE TITLE', wert: a ? 'Kon' : 'Ko', cur: 'kn', ja: 'STORE' }), 'Cursor auf ein Zeichen, dann <b>[ENTER]</b>.', 'Das Zeichen landet im Textfeld.', { s: '34' }),
      st('Korrigieren', ce, a => tastatur({ titel: 'SCENE STORE', label: 'SCENE TITLE', wert: a ? 'Konz' : 'Konzz', cur: 'kBS', ja: 'STORE' }), '<b>BS</b> löscht links, <b>DEL</b> rechts, <b>INS</b> fügt ein Leerzeichen ein, <b>CLEAR</b> löscht alles.', 'Mit ← und → bewegst du die Schreibmarke. <b>SHIFT LOCK</b> schaltet Großbuchstaben und Sonderzeichen um.', { s: '34' }),
      st('Übernehmen', ce, () => tastatur({ titel: 'SCENE STORE', label: 'SCENE TITLE', wert: 'Konzert', cur: 'ok', ja: 'STORE' }), CE('STORE') + ' Je nach Fenster heißt sie auch SET oder OK.', 'Der Name ist gespeichert.', { s: '34', tipp: 'Bei Kanalnamen gibt es keine Bestätigung. Sie gelten sofort.' })
    ] },
    { id: 'werkzeuge', t: 'Kopieren, Vergleichen, Zurücksetzen', s: [
      st('Die Werkzeugleiste', ['display'], () => eqFenster({ puffer: 1 }), 'In den Fenstern für EQ, Dynamik, GEQ und Effekte steht oben eine Leiste.', '<b>LIB</b> Bibliothek, <b>DEF</b> Grundzustand, <b>COPY</b> und <b>PASTE</b> kopieren, <b>COMPARE</b> vergleicht.', { s: '35' }),
      st('Einstellung kopieren', ce, () => eqFenster({ cur: 'copy', eq: [{ f: 125, g: -4, t: 'ls' }, EQ0[1], { f: 4000, g: 6, q: .7 }, EQ0[3]] }), CE('COPY'), 'Die Einstellung liegt im Zwischenspeicher. PASTE und COMPARE werden aktiv.', { s: '39' }),
      st('In anderen Kanal einfügen', ['sel2', 'cursor', 'enter'], a => eqFenster({ ch: 'CH 2', cur: 'paste', puffer: 1, eq: a ? [{ f: 125, g: -4, t: 'ls' }, EQ0[1], { f: 4000, g: 6, q: .7 }, EQ0[3]] : EQ0 }), 'Zielkanal mit <b>[SEL]</b> wählen. ' + CE('PASTE'), 'Der Zielkanal hat jetzt dieselbe Kurve.', { s: '39–40', p: { lit: ['sel2'] }, tipp: 'Es passt nur Gleiches zu Gleichem: Eingangs-EQ zu Eingangs-EQ, Gate zu Gate.' }),
      st('Zwei Versionen vergleichen', ce, a => eqFenster({ cur: 'compare', puffer: 1, eq: a ? EQ0 : [{ f: 125, g: -4, t: 'ls' }, EQ0[1], { f: 4000, g: 6, q: .7 }, EQ0[3]] }), CE('COMPARE'), 'Aktuelle Einstellung und Zwischenspeicher tauschen die Plätze. Noch einmal drücken tauscht zurück.', { s: '40' }),
      st('Auf Grundzustand', ce, a => a ? dialog({ titel: 'INITIALIZE', text: 'Set to default?', cur: 'ok' }) : eqFenster({ cur: 'def' }), CE('DEF') + ' Danach mit OK bestätigen.', 'Kanal oder Rack steht wieder auf Werkseinstellung.', { s: '38', tipp: 'Beim Grafik-EQ übernimmt das die Schaltfläche FLAT. Der genaue Text der Rückfrage kann abweichen.' })
    ] },
    { id: 'library', t: 'Libraries', s: [
      st('Library öffnen', ce, a => a ? library({ wahl: 2 }) : geq({ on: 1, cur: 'lib' }), CE('LIB'), 'Eine Liste mit gespeicherten Einstellungen. Es gibt sie für Eingangs-EQ, Ausgangs-EQ, Dynamik, GEQ und Effekte.', { s: '35–36' }),
      st('Eintrag laden', cwe, a => library({ wahl: a ? 1 : 2, cur: a ? 'recall' : 'zeile' }), 'Mit dem <b>Wählrad</b> den Eintrag markieren. ' + CE('RECALL'), 'Rechts steht, wozu der Eintrag passt. Passt er nicht, ist RECALL ausgegraut.', { s: '36–37' }),
      st('Eintrag speichern', cwe, () => library({ wahl: 4, cur: 'store' }), 'Freie Nummer wählen. ' + CE('STORE') + ' Namen eingeben und mit OK bestätigen.', 'Ein vorhandener Eintrag wird überschrieben.', { s: '37', warn: 'Während des Speicherns nicht ausschalten, sonst gehen Daten verloren.' }),
      st('Eintrag umbenennen', ce, () => library({ wahl: 2, cur: 'zeile' }), 'Cursor auf den Namen, dann <b>[ENTER]</b>.', 'Das Tastaturfenster LIBRARY TITLE EDIT öffnet sich. Einträge mit R lassen sich nicht umbenennen.', { s: '37' }),
      st('Eintrag löschen', cwe, () => library({ wahl: 3, cur: 'clear' }), 'Eintrag markieren. ' + CE('CLEAR') + ' Mit OK bestätigen.', 'Einträge mit R bleiben geschützt.', { s: '38' })
    ] }
  ]
}, {
  id: 'k04', nr: 4, titel: 'Anschlüsse und Einrichtung', s: '41–52', info: 'Verkabeln, zurücksetzen, einpegeln, erster Ton', ab: [
    { id: 'kabel', t: 'Anschließen', s: [
      bild('Eingänge', (a, t) => verbindung({ titel: 'Eingänge ab Werk', a: ['Bühne', 'Mikrofone, DI-Boxen'], b: ['INPUT 1–16', 'Kanäle 1–16'], k: [['XLR', '>']], fuss: ['CH 17–32 = Slot-Eingänge 1–16', 'ST IN 1–4 = Ausgänge der Racks 5–8'] }, t), 'Buchse 1 liegt auf Kanal 1, Buchse 2 auf Kanal 2 und so weiter. Ändern kannst du das in <a href="#k09/eingang/1">Kapitel 9</a>.', { s: '41' }),
      bild('Ausgänge', (a, t) => verbindung({ titel: 'Ausgänge ab Werk', a: ['OMNI OUT', '8 XLR-Buchsen'], b: ['Endstufen', 'Monitore und PA'], k: [['1–6: MIX 1–6', '>'], ['7–8: STEREO L/R', '>', '#4ade80']], fuss: ['2TR OUT DIGITAL führt ebenfalls STEREO L/R.'] }, t), 'Die PA gehört an <b>OMNI 7 und 8</b>, Monitore an 1–6.', { s: '42–43' }),
      bild('Karte in den Slot einbauen', () => rueckseite({ akt: 'slot', fuss: ['Aus. Abdeckung ab. Karte in den Schienen einschieben.', 'Fest eindrücken, dann verschrauben.'] }), 'Pult ausschalten, Abdeckung lösen, Karte entlang der Schienen einschieben, bis sie sitzt. Mit den Schrauben befestigen.', { s: '44', warn: 'Vor dem Einbau ausschalten und Netzstecker ziehen. Lose Schrauben können zu Fehlern führen.' })
    ] },
    { id: 'reset', t: 'Mit leerem Pult anfangen', s: [
      st('Szenenliste öffnen', ['scene'], () => szenen({ wahl: 1 }), '<b>[SCENE MEMORY]</b> drücken, bis <b>SCENE LIST</b> erscheint.', 'Die Liste aller Szenen.', { s: '45' }),
      st('Szene 000 wählen', ['wheel'], a => szenen({ wahl: a ? 0 : 1 }), '<b>Wählrad</b> drehen, bis <b>000 Initial Data</b> blau ist.', 'Szene 000 ist der Werkszustand und lässt sich nicht überschreiben.', { s: '45' }),
      st('Laden', ce, a => a ? dialog({ basis: szenen({ wahl: 0 }), titel: 'RECALL CONFIRMATION', text: 'Recall SCENE #000?', cur: 'ok' }) : szenen({ wahl: 0, cur: 'recall' }), CE('RECALL') + ' Mit OK bestätigen.', 'Patch, Vorverstärker und Effekte stehen auf Werkseinstellung.', { s: '45', warn: 'Alles, was nicht in einer Szene gespeichert ist, geht dabei verloren.', tipp: 'Die Wordclock-Einstellung bleibt unverändert.' })
    ] },
    { id: 'takt', t: 'Wordclock einstellen', s: [
      bild('Wann du das brauchst', (a, t) => verbindung({ titel: 'Ein Gerät gibt den Takt vor', a: ['LS9', 'folgt dem Takt'], b: ['Digitalgerät', 'gibt den Takt vor'], k: [['Audio digital', '<'], ['Takt', '<', '#37a8dc']], fuss: ['Nur bei digitalen Verbindungen nötig.'] }, t), 'Hängt nur Analoges am Pult, überspring diesen Abschnitt.', { s: '46' }),
      setupBis('SYSTEM SETUP', () => system({})),
      st('WORD CLOCK öffnen', ce, a => a ? wordclock({}) : system({ cur: 'wclk' }), CE('WORD CLOCK') + ' Sie steht unten im Feld MIXER SETUP.', 'Das Fenster mit allen Taktquellen.', { s: '46' }),
      st('Quelle wählen', ce, a => wordclock({ cur: 'w3', w: a ? '2TR IN' : 'INT48k' }), 'Cursor auf die Quelle, <b>[ENTER]</b>.', 'Das Lämpchen darüber wird <b>hellblau</b>, wenn der Takt stimmt. Oben links steht die Frequenz.', { s: '47', setz: 'INT48k oder INT44.1k: Pult gibt den Takt vor. WC IN, 2TR IN oder ein Slot-Paar: externer Takt.', warn: 'Fällt der externe Takt aus, läuft das Pult nicht mehr sauber. Ein normaler CD-Player als Taktgeber kann rauschen.' }),
      zu(() => wordclock({ cur: 'close', w: '2TR IN' }), { s: '47' })
    ] },
    { id: 'gain', t: 'Mikrofon einpegeln', s: [
      st('Kanal wählen', ['l1', 'sel1', 'home'], () => view({}), 'Layer <b>[1-16]</b>, <b>[SEL]</b> am Kanal, dann <b>[HOME]</b>.', 'Die Kanalansicht zeigt oben links deinen Kanal.', { s: '47–48', p: { lit: ['sel1'] } }),
      st('Gain aufdrehen', ['ha'], a => view({ gain: a ? .8 : .5, gaint: a ? '-36' : '-17' }), 'Am Regler <b>[HA GAIN]</b> drehen, während jemand spielt oder spricht.', 'Der Regler im Feld HA dreht sich mit.', { s: '48', p: { lit: ['sel1'], pegel: [1] }, setz: 'Laute Stellen dürfen in den gelben Bereich, OVER soll nie leuchten.', tipp: 'Zwischen −14 und −13 dB schaltet intern die Dämpfung um. Ein leises Klicken ist dort normal.' }),
      st('Acht Kanäle auf einmal', ce, a => a ? haPatch({ pegel: .6 }) : view({ cur: 'ha' }), CE('HA'), 'Das Fenster <b>HA / PATCH</b> zeigt Gain, +48V und Phase für acht Kanäle.', { s: '49', p: { lit: ['sel1'] } }),
      st('Hauptschalter für +48V', ['setup', 'cursor', 'enter'], () => system({ cur: 'v48' }), '[SETUP] bis SYSTEM SETUP. Bei <b>+48V MASTER</b> auf <b>ON</b>.', 'Ohne diesen Schalter liefert keine Buchse Phantomspeisung.', { s: '50' }),
      st('+48V am Kanal', ce, a => haPatch({ cur: 'v48', k: { 1: { v: a } } }), 'Cursor auf <b>+48V</b> beim Kanal, <b>[ENTER]</b>.', 'Die Schaltfläche wird rot.', { s: '49–50', warn: 'Vorher Endstufen aus oder Ausgänge zu. Nur für Kondensatormikrofone und aktive DI-Boxen. Nichts ein- oder ausstecken, solange +48V an ist.' })
    ] },
    { id: 'stereo', t: 'Erster Ton auf der PA', s: [
      st('ST einschalten', ce, a => view({ cur: 'st', st: a, fader: 0 }), 'Im Feld PAN Cursor auf <b>ST</b>, <b>[ENTER]</b>.', 'ST ist rötlich hell. Der Kanal geht jetzt auf den Hauptmix.', { s: '51', p: { lit: ['sel1'], f: { 1: 0, st: 0 } } }),
      st('STEREO-Fader auf 0 dB', ['onst', 'faderst'], () => view({ ch: 'ST L', name: 'STEREO', port: 'OMNI|7' }), '<b>[ON]</b> bei STEREO an, dann den roten Fader auf <b>0 dB</b>.', '[ON] leuchtet.', { s: '51', p: { move: ['st'], f: { 1: 0 } } }),
      st('Kanal hochziehen', ['on1', 'fader1'], () => view({ fader: .72 }), '<b>[ON]</b> am Kanal an, dann den Fader langsam hochziehen.', 'Die Stereo-Pegelanzeige schlägt aus.', { s: '52', p: { lit: ['sel1'], move: [1], pegel: [1] } }),
      st('Panorama einstellen', ['pan'], a => view({ pan: a ? .3 : .5, pant: a ? 'L25' : 'C' }), 'Regler <b>[PAN]</b> drehen.', 'Der Kanal wandert nach links oder rechts.', { s: '52', p: { lit: ['sel1'], pegel: [1] }, warn: 'Anzeige schlägt aus, aber es kommt nichts? Dann stimmt der Ausgangs-Patch nicht (<a href="#k09/ausgang/1">Kapitel 9</a>).' })
    ] }
  ]
});
