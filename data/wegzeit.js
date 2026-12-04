/* Offline-Ark – Daten für Marschzeit & Schrittmaß (data/wegzeit.js).
 * Alle Werte sind Richtwerte; Quellen stehen auf der Werkzeug-Seite.
 *  - Gehzeit-Formel: Bemessungsgrundlage der DIN 33466 (Wegweiser für Wanderwege), wie sie Wikipedia "Gehzeit" beschreibt:
 *    4 km Horizontalentfernung, 300 Höhenmeter im Aufstieg und 500 Höhenmeter im Abstieg je Stunde; von den beiden
 *    errechneten Zeiten (horizontal, vertikal) wird die kleinere halbiert und zur größeren addiert.
 *  - Tempoprofile und Pausenzuschlag sind eigene, vorsichtige Annahmen (keine Norm).
 */
(function (root, data) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = data; else root.OA_WEGZEIT = data;
})(typeof window !== 'undefined' ? window : this, {
  horizKmH: 4,        // km pro Stunde (waagerecht)
  upMH: 300,          // Höhenmeter pro Stunde im Aufstieg
  downMH: 500,        // Höhenmeter pro Stunde im Abstieg
  breakMinPerHour: 10, // Pausenzuschlag je Gehstunde (optional)
  longHours: 8,       // ab dieser Gesamtzeit gibt es einen Hinweis
  lateHour: 15,       // Ankunft ab dieser Uhrzeit: Sonnenuntergang prüfen
  paces: [
    { id: 'normal', name: 'Normales Tempo', factor: 1 },            // nominelle Gehzeit (4 km/h)
    { id: 'slow', name: 'Langsam', factor: 0.75 },                  // entspricht etwa 3 km/h
    { id: 'heavy', name: 'Schweres Gepäck oder Kinder', factor: 0.625 } // entspricht etwa 2,5 km/h
  ],
  scales: [10000, 25000, 50000, 100000],
  limits: { km: 200, up: 10000, down: 10000, steps: [30, 150] },
  sources: [
    { name: 'Wikipedia – Gehzeit', url: 'https://de.wikipedia.org/wiki/Gehzeit', license: 'CC BY-SA 4.0', note: 'Bemessungsgrundlage der DIN 33466: 4 km, 300 m Aufstieg und 500 m Abstieg je Stunde' }
  ]
});
