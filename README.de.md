<div align="center">

# 🛟 Offline-Ark

**Wissen und Werkzeuge für den Ernstfall. Komplett ohne Internet.**

Stromausfall · Netzausfall · Katastrophe – einfach `index.html` öffnen.

[🇬🇧 English](README.md) · 🇩🇪 Deutsch

![Läuft offline](https://img.shields.io/badge/l%C3%A4uft-100%25%20offline-0071e3?style=flat-square)
![Kein Build](https://img.shields.io/badge/build-keiner-1d1d1f?style=flat-square)
![Keine Abhängigkeiten](https://img.shields.io/badge/abh%C3%A4ngigkeiten-0-1d1d1f?style=flat-square)
![Lizenz MIT](https://img.shields.io/badge/code-MIT-1d1d1f?style=flat-square)
![Deutsch](https://img.shields.io/badge/sprache-deutsch-1d1d1f?style=flat-square)

<img src="docs/screenshots/home-hell.png" alt="Startseite hell, Deutsch" width="23%"> <img src="docs/screenshots/home-nacht.png" alt="Startseite im Nachtmodus: rot auf schwarz" width="23%"> <img src="docs/screenshots/home-espanol.png" alt="Startseite dunkel, Spanisch" width="23%"> <img src="docs/screenshots/home-arabisch.png" alt="Startseite Arabisch, rechts nach links" width="23%">

<sub>Hell · Nacht (rot auf schwarz, schont Augen und Akku) · Español · العربية (rechts-nach-links)</sub>

</div>

---

## Was ist das?

**Offline-Ark** ist eine Notfall-Website in **reinem HTML, CSS und JavaScript**. Sie braucht weder Server noch Internet noch Installation. Man kopiert den Ordner auf einen USB-Stick, eine Festplatte oder ein Handy und öffnet `index.html` per Doppelklick.

Gedacht für **ganz normale Menschen in Deutschland**, die unter Stress schnell Antworten brauchen. Große Bedienelemente, einfache Sprache, kein Fachchinesisch.

### 🌍 Vier Sprachen: Deutsch · English · Español · العربية

Alles gibt es in allen vier Sprachen: alle Werkzeuge, alle Wissensseiten, Suche, Hinweise und Quellenseite. Arabisch wird **von rechts nach links** angezeigt.

- Die Sprache wird beim ersten Start aus dem Browser übernommen.
- Wechseln: Weltkugel-Symbol oben rechts. Die Sprachnamen stehen immer in ihrer eigenen Sprache.
- Die Texte beziehen sich auf **Deutschland** (Notruf 112, deutsche Behörden, deutsche Funkregeln). Die Übersetzungen folgen der deutschen Fassung. Bei Abweichungen gilt der deutsche Text.
- Die Übersetzungen sind KI-gestützt entstanden und noch nicht von Muttersprachlern geprüft, vor allem Fachbegriffe (Erste Hilfe, Pflanzen, Funk) auf Arabisch. Korrekturen sind sehr willkommen.

## Was steckt drin?

### 🆘 Notfall – ein Klick von der Startseite
**Erste Hilfe** · **Stromausfall** · **Wasser**

### 🧰 38 Werkzeuge

| Bereich | Werkzeuge |
|---|---|
| **Im Ernstfall** | Notfall-Assistent (Entscheidungsbaum „Was ist passiert?“) · Wiederbelebungs-Takt (100–120/min, mit Ton) · Stromausfall-Plan (Stunde 1 bis Woche 1) |
| **Versorgung** | Wasserbedarf · Notvorrat (nach BBK) · Wasser entkeimen · Strom & Akku |
| **Rechnen & Zeit** | Einheiten · Taschenrechner · Stoppuhr, Timer, Countdown |
| **Orientierung** | Kompass · Sonne & Tageslicht · Koordinaten & GPS (UTM) · **Marschzeit & Schrittmaß** (Gehzeit nach DIN 33466, Kartenmaßstab, Doppelschritte) · **Offline-Karte** (ganze Welt als grobe Grundkarte mit Länder- und Städtenamen in vier Sprachen; Detailpunkte für Baden-Württemberg: Krankenhäuser, Apotheken, Defibrillatoren, Feuerwehr, Wasserstellen; eigene Punkte; weitere Regionen per `scripts/fetch-pois.js`) |
| **Signal & Funk** | Morse-Code · SOS-Licht · Funk-Spickzettel (PMR446, Freenet, CB, Meshtastic) |
| **Mitteilen** | Aushänge zum Ausdrucken · QR-Code-Generator (offline) · Chat im lokalen Netz (Mini-Server) · Ausdruck-Paket |
| **Natur & Bestimmen** | Pflanzen & Pilze mit gefährlichen Doppelgängern (Fotos) · Wolken & Wetter · Sternbilder · Tierspuren |
| **Selbstversorgung** | Gartenkalender · Haltbar machen (Einkochen, Fermentieren, Trocknen) · Brennholz-Rechner |
| **Lernen & Üben** | Quiz · Knoten · Morse-Trainer |
| **Organisation** | Vorratsliste mit Ablaufwarnung · Notizen & Tagebuch · Kontakte & Treffpunkte · Checklisten (inkl. Dokumente) · Notfallpass · Kinderbereich mit Spielen |

### 📖 10 Wissensseiten
Erste Hilfe · Stromausfall-Leitfaden · Wasser finden & aufbereiten · Hygiene & Sanitär · Feuer, Wärme & Unterschlupf · Nahrung · Navigation ohne GPS · Kommunikation & Funk · Strom & Energie off-grid · Reparatur-Basics

Dazu eine **Offline-Suche** über alles, eine **Bibliothek** mit gemeinfreien PDFs und eine Seite **Quellen & Lizenzen**.

## So öffnest du es

1. Ordner herunterladen: grüner Button **Code → Download ZIP** auf GitHub, danach entpacken.
2. Die Datei **`index.html`** doppelklicken. Sie öffnet sich im Browser.
3. Fertig. Es wird nichts nachgeladen.

> 💡 Tipp: Lege ein Lesezeichen an, solange du Internet hast. Und probiere es **einmal vorher** aus, nicht erst im Ernstfall.

## Auf USB-Stick, Festplatte oder Handy kopieren

| Gerät | So geht's |
|---|---|
| **USB-Stick / Festplatte** | Den ganzen Ordner `offline-ark` hineinkopieren. Auf dem PC `index.html` öffnen. Ordnerstruktur nicht ändern. |
| **Android-Handy** | Ordner per USB-Kabel in den Speicher kopieren. Mit einer Datei-App `index.html` öffnen (Chrome oder Firefox). Alternativ die ZIP-Datei entpacken. |
| **iPhone / iPad** | Hier ist der Zugriff auf lokale Dateien eingeschränkt. Einfacher ist ein Laptop oder ein Android-Gerät. Vorher ausprobieren. |
| **Laptop** | Ordner irgendwo speichern, `index.html` doppelklicken. Fertig. |

Hinweise:
- Der **Kompass**, die **GPS-Position** und das **Wachhalten des Bildschirms** brauchen die Sensoren des Geräts. Sie gehen am besten am Handy. Manche Browser erlauben sie nur über `https`. Dann ist die Funktion nicht verfügbar, und die Seite sagt das auch.
- Daten werden im Browser (`localStorage`) gespeichert. Wenn du den Browser-Speicher löschst, sind sie weg. Sichere sie vorher (siehe unten).

## Eigene Daten sichern (Export)

Vorratsliste, Notizen, Kontakte, Wegpunkte, Checklisten und Einstellungen liegen **nur auf dem Gerät**, nirgends sonst.

- **Alles auf einmal:** Oben rechts auf das Einstellungssymbol tippen → **Alle Daten sichern**. Es wird eine Datei `offline-ark-daten-JJJJ-MM-TT.json` erzeugt.
- **Wiederherstellen:** Dort **Daten wiederherstellen** wählen und die Datei auswählen.
- Die Vorratsliste, Notizen, Kontakte und Wegpunkte lassen sich außerdem direkt auf ihrer Seite exportieren.
- Bewahre die Sicherung **außerhalb** des Geräts auf (USB-Stick, Papier). Jede Seite hat eine **Druckansicht**.

## Bedienung

- **Suche:** auf der Startseite oben, findet Werkzeuge und Wissensseiten.
- **Einstellungen** (Symbol oben rechts): Hell, Dunkel, **Nacht**, Schriftgröße, Bildschirm anlassen, Drucken, Daten sichern.
- **Drucken:** jede Seite hat eine saubere Druckansicht ohne Bedienelemente.

## Ausdruck-Paket: das Wichtigste auf Papier

Werkzeug **Ausdruck-Paket** (Startseite → Mitteilen): Teile ankreuzen – Notruf-Karte mit Funkalphabet, Notfallpass, Kontakte & Treffpunkte, Morse-Tabelle, Wissensseiten, Checklisten zum Abhaken, Notvorrat-Tabelle – und **Ausdruck-Paket erstellen** tippen. Das Paket hat ein Inhaltsverzeichnis, A4-Seiten mit Kopf- und Fußzeile (Stand, Notruf 112), schwarz auf weiß, Schrift 10,5 pt, Links ausgeschrieben, in der gewählten Sprache (auch rechts-nach-links) und auf Wunsch zusätzlich auf Deutsch. Die Seitenzahl wird vorab geschätzt. Mit **Nur Druckvorschau anzeigen** öffnet sich kein Druckdialog; im Druckdialog lässt sich „Als PDF speichern“ wählen. Die Wissensseiten dafür stehen in `data/print-pages.js` (erzeugt von `node scripts/build.js`).

## Als App installieren (optional)

Offline-Ark läuft **ohne Installation** per Doppelklick (`file://`). Wer es zusätzlich als **App** auf dem Startbildschirm haben möchte (eigenes Symbol, ohne Browserleiste, startet auch ohne Netz), kann das tun – aber nur über eine Adresse mit **`https://`** oder **`http://localhost`**:

- **Reines `file://` kann das nicht.** Browser erlauben den dafür nötigen „Service Worker“ nur auf sicheren Adressen. Das ist keine Einschränkung von Offline-Ark.
- **GitHub Pages (https):** Repository veröffentlichen (Settings → Pages), die Seite einmal mit Internet öffnen, dann im Browser **Installieren / Zum Startbildschirm hinzufügen**. Danach funktioniert alles auch ohne Netz.
- **Lokaler Server:** im Projektordner z. B. `python -m http.server 8099` oder `npx serve` starten und `http://localhost:8099/` öffnen. Auf Windows liefert Python manchmal `.js`-Dateien mit falschem Typ (`text/plain`) aus, dann meldet sich der Service Worker nicht an – in dem Fall `npx serve` nehmen.
- **Im WLAN (`http://192.168.…`) geht es nicht:** ohne HTTPS und ohne `localhost` erlaubt der Browser keinen Service Worker. Die Seiten selbst laufen dort trotzdem, sie lassen sich nur nicht als App installieren.
- Beim ersten Öffnen werden alle Seiten, Skripte und Daten (ca. 5 MB) gespeichert; danach kommt alles aus dem Speicher. **Updates** gelten ab dem **nächsten Start** der App (kein Neuladen mitten in der Benutzung). Die **PDFs** der Bibliothek werden nur auf Knopfdruck zusätzlich gespeichert (Bibliothek → **PDFs auch offline speichern**), weil sie viel Platz brauchen.
- Technik: `manifest.webmanifest`, `sw.js` (Dateiliste und Version erzeugt `scripts/build-pwa.js`, läuft bei jedem `node scripts/build.js`), `js/pwa.js` (meldet den Service Worker nur bei `http(s)` an), Symbole in `icons/` (neu erzeugen mit `node scripts/make-icons.js`, braucht Edge oder Chrome).

## Auf einem Gerät mit Akku oder Solar betreiben

Du willst Offline-Ark als Box, die allen Handys in der Nähe über ein eigenes WLAN dient, mit Akku-Überwachung und sicherem Herunterfahren? Siehe das Begleitprojekt [offline-ark-device-survival](https://github.com/algebrainx/offline-ark-device-survival).

## Alles in einer Datei

Für Weitergabe per **Messenger, Bluetooth, E-Mail oder USB-Stick** gibt es einen Export als **eine einzige HTML-Datei**, ohne Ordner und ohne Server:

```bash
node scripts/build.js          # Seiten erzeugen (einmal vorher)
node scripts/build-single.js   # -> dist/offline-ark.html
node scripts/build-single.js --no-pdf             # ohne PDFs (kleiner)
node scripts/build-single.js --lang de,en         # nur diese Sprachen (kleiner)
```

Die Datei enthält alle Seiten (Start, Werkzeuge, Wissen und Bibliothek in allen Sprachen) samt Stilen, Skripten, Wörterbüchern, Daten, Bildern und PDFs (als Base64) und einen kleinen Router. Sie wird per Doppelklick im Browser geöffnet; Sprachwechsel, Links, Suche, Drucken und gespeicherte Eingaben (`localStorage`) funktionieren wie im Ordner. Größe: ca. 8 MB ohne PDFs (alle Sprachen, Karten, Bilder), mit allen PDFs der Bibliothek rund 60 MB. Mit `--no-pdf` bleibt sie klein, mit `--lang de` ist sie am kleinsten.

- Aufbau: jede Seite steht als Text in der Datei und wird beim Öffnen mit ihren Skripten zusammengesetzt und in einem eingebetteten Rahmen (`iframe srcdoc`) angezeigt. Die Adresse lautet z. B. `offline-ark.html#/tools/zeit.html`; der Zurück-Knopf des Browsers funktioniert.
- Die Datei lässt sich nicht von Hand bearbeiten. Nach Änderungen im Projekt einfach neu erzeugen. Die Seitenskripte werden nur im Export angepasst (`location.*` → `scripts/single-bridge.js`), im Projekt bleibt alles unverändert.
- Grenzen: Ist eine Seite oder ein PDF nicht enthalten (z. B. `--no-pdf`), erscheint eine Hinweisseite. Der **Chat im lokalen Netz** braucht einen Server und geht daher nur im Ordner. Als Kopie auf manchen Handys (z. B. iPhone, Datei in Messenger-Vorschau) lässt sich eine HTML-Datei nicht vollständig öffnen: dort die Datei im Browser öffnen oder einen Laptop nehmen.

## Für Entwickler und Ergänzer

```
offline-ark/
├── index.html          Startseite
├── tools/*.html        die 38 Werkzeuge
├── knowledge/*.html    Wissensseiten Deutsch (erzeugt aus content/*.md)
├── knowledge/{en,es,ar}/  dieselben Seiten in den anderen Sprachen
├── css/style.css       gesamtes Design (hell, dunkel, nacht, Druck, rechts-nach-links)
├── js/                 gemeinsamer Code + ein Skript je Werkzeug, i18n.js = Sprachen
├── data/*.js           Daten als JS (statt fetch, damit file:// geht)
├── data/i18n/*.js      Übersetzungen der Werkzeuge und der Oberfläche
├── content/*.md        Quelltexte der Wissensseiten (Deutsch) inkl. Quellenangaben
├── content/{en,es,ar}/ Übersetzungen der Wissensseiten
├── library/            PDFs, Bilder (library/images)
├── scripts/            Generator und Hilfsskripte (Node.js): build.js, build-pwa.js, build-single.js
├── manifest.webmanifest, sw.js, icons/   App-Installation (optional, nur über https/localhost)
├── dist/               (nur nach build-single.js) offline-ark.html = alles in einer Datei
└── update-content.sh   Inhalte neu laden und Seiten neu erzeugen
```

Regeln: kein Framework, kein CDN, keine Schriftarten oder Dienste von außen, kein `fetch()` auf lokale Dateien, Speicherung nur über `localStorage` mit `try/catch`.

### Übersetzen
Der **deutsche Text ist der Schlüssel**: `OA.t('Personen')` liefert die Übersetzung, fehlt sie, bleibt der deutsche Text stehen. Statische Seitentexte werden automatisch übersetzt. Wörterbücher: `data/i18n/core.js` (Oberfläche, Startseite) und `data/i18n/tool-<name>.js` (je Werkzeug), Format:

```js
OA.i18n.add({ "Personen": { en: "People", es: "Personas", ar: "الأشخاص" } });
```

Wissensseiten: Übersetzung als Markdown in `content/<sprache>/<seite>.md`, dann `node scripts/build.js`. Eine neue Sprache braucht außerdem einen Eintrag in `js/i18n.js` und `scripts/build.js`.

### Inhalte aktualisieren
Texte stehen in `content/*.md`. Danach (mit [Node.js](https://nodejs.org)):

```bash
./update-content.sh            # PDFs laden, Seiten neu erzeugen, Links prüfen
./update-content.sh --offline  # nur Seiten neu erzeugen
node scripts/build.js          # dasselbe ohne Bash
```

Das Skript lädt die gemeinfreien PDFs aus `scripts/library.json`, erzeugt `knowledge/*.html`, den Suchindex und die Quellenseite und prüft die Quellenlinks. Wer nur benutzt, braucht das alles nicht.

### Tests
```bash
node scripts/test-einheiten.js
node scripts/test-inventar.js
node scripts/test-notizen.js
node scripts/test-kontakte.js
node scripts/test-checklisten.js
node scripts/test-i18n.js
node scripts/test-ausdruck.js
node scripts/test-wolken.js
node scripts/test-sternbilder.js
node scripts/test-tierspuren.js
```

## ⚠️ Wichtiger Hinweis

Offline-Ark **ersetzt keine Ausbildung**. Besuche einen Erste-Hilfe-Kurs. Im Notfall zuerst **112** wählen bzw. immer wieder versuchen. Die Seiten nennen bewusst **keine Medikamenten-Dosierungen**. Bei Pflanzen gilt: nur essen, wenn 100 % sicher bestimmt. Alle Angaben sind mit Sorgfalt aus seriösen Quellen zusammengefasst, aber ohne Gewähr.

## Quellen und Lizenzen

- **Eigener Code und eigene Texte:** [MIT-Lizenz](LICENSE).
- **Fremde Inhalte** behalten ihre Lizenz. Jede Wissensseite nennt unten ihre Quellen mit Link und Lizenz, zentral gesammelt auf der Seite *Quellen & Lizenzen* (`knowledge/quellen.html`).
- Genutzt werden u. a. Empfehlungen von BBK, DRK, Umweltbundesamt, Deutschem Rat für Wiederbelebung, WHO, CDC, FEMA/ready.gov, Bundesnetzagentur und Wikipedia (CC BY-SA). Offizielle Texte sind **nicht kopiert**, sondern in eigenen Worten zusammengefasst.
- Gemeinfreie PDFs in der Bibliothek (US-Regierungswerke, unverändert): *FM 4-25.11 First Aid*, *FM 21-10 Field Hygiene and Sanitation*, *ATP 3-50.21 Survival* und *FM 24-18 Tactical Single-Channel Radio Communications Techniques* (alle US-Armee, Vermerk „Approved for public release“) sowie *Are You Ready?* und *Be Prepared for Any Hazard* (FEMA/ready.gov, unverändert weitergeben erlaubt). Einzelheiten stehen auf der Seite *Quellen & Lizenzen*.

## Mithelfen

Fehler gefunden? Quelle veraltet? Issues und Pull Requests sind willkommen. Bitte keine Inhalte ohne klare, freie Lizenz einreichen und keine Quellen ohne Link und Lizenz.

<div align="center"><sub>Gebaut, damit man im Ernstfall nicht suchen muss.</sub></div>
