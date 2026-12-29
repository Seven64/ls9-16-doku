# LS9-16 Doku

Animierte Schritt-für-Schritt-Dokumentation auf Deutsch zum Digitalmischpult **Yamaha LS9-16**.
Jeder Schritt zeigt das nachgezeichnete Bedienfeld mit der Taste, die du drückst, und das Displaymenü, das dabei erscheint.

- **22 Kapitel, 344 animierte Schritte:** alle 20 Kapitel der Bedienungsanleitung, das Praxisbeispiel „Sub über Matrix“ und ein Anhang mit Fehlersuche, Tastenfunktionen und Effekttypen
- **Lesezeichen** mit Notizen, Export und Import
- **Suche** über alle Schritte, Fortschritt je Abschnitt, „Weiter bei …“ auf der Startseite
- Läuft am Handy und am Rechner, **offline**, ohne Installation

## Öffnen

**Online:** <https://seven64.github.io/ls9-16-doku/>

**Offline:** Repository herunterladen (Code → Download ZIP), entpacken und `index.html` im Browser öffnen.

Auf einem eigenen Webserver reicht es, den Ordner abzulegen. Es gibt keinen Build-Schritt und keine Serverlogik.

| Taste | Wirkung |
| --- | --- |
| → / ← | nächster / voriger Schritt |
| b | Lesezeichen setzen oder entfernen |
| / | Suche |

Lesezeichen liegen im Browser (localStorage). Für ein anderes Gerät: exportieren und dort importieren.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `index.html`, `css/stil.css` | Seite und Gestaltung |
| `js/zeichnen.js` | Bedienfeld und Zeichenbausteine (SVG) |
| `js/anzeigen1.js` bis `anzeigen3.js` | die Displaymenüs |
| `js/kapitel/` | Texte und Schritte je Kapitel |
| `js/app.js` | Navigation, Animation, Suche, Lesezeichen |
| `tools/pruefen.py` | automatische Prüfung im Browser |

Ein Schritt sieht so aus:

```js
st('Gain aufdrehen', ['ha'], nachher => view({ gain: nachher ? .8 : .5 }),
   'Am Regler [HA GAIN] drehen.', 'Der Regler im Feld HA dreht sich mit.', { s: '48' })
```

Vor jedem Commit `python3 tools/version.py` ausführen. Das hängt an CSS und JS eine Prüfsumme an, damit Browser keine alten Dateien zeigen.

Prüfen nach Änderungen: `pip install playwright && playwright install chromium && python3 tools/pruefen.py`

## Grenzen

- Die Menüs sind nach den Abbildungen der [Bedienungsanleitung LS9-16/32](https://data.yamaha.com/files/download/other_assets/7/335777/ls9_de_om_j0.pdf) nachgezeichnet, nicht am Gerät abfotografiert. Details können je nach Firmware abweichen.
- Die Seitenlinks bei jedem Schritt öffnen die Handbuchseite bei [ManualsLib](https://www.manualslib.de/manual/11741/Yamaha-Ls9-16.html) in einem neuen Tab. Das PDF selbst gehört Yamaha und liegt deshalb nicht in diesem Repository.
- Nichts davon wurde an einem echten Pult getestet.
- Wo das Handbuch ein Fenster nicht zeigt, steht das beim Schritt dabei, zum Beispiel beim SEND-Fenster des STEREO-Kanals.
- Die langen Tabellen aus dem Anhang (Presets, Effektparameter, NRPN, MIDI-Format) sind nicht enthalten.

## Rechtliches

Inoffizielles Projekt ohne Verbindung zu Yamaha. „Yamaha“ und Produktnamen gehören ihren Inhabern. Texte und Zeichnungen sind eigene Arbeit, es sind keine Seiten oder Bilder aus dem Handbuch enthalten.
Schriften: Barlow und VT323 unter der SIL Open Font License, siehe `fonts/`.
