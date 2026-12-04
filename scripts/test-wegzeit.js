/* Test von Marschzeit & Schrittmaß: node scripts/test-wegzeit.js */
'use strict';
var assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
var root = path.join(__dirname, '..');
var C = require('../js/wegzeit-core.js');
var D = require('../data/wegzeit.js');
function near(a, b, tol, msg) { assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' erwartet ' + b + ' ± ' + tol + ', ist ' + a); }

// DIN 33466: 12 km, 600 m hinauf, 600 m hinunter -> waagerecht 3,0 h, senkrecht 2,0 + 1,2 = 3,2 h, zusammen 3,2 + 1,5 = 4,7 h
var r = C.hike({ km: 12, up: 600, down: 600, pace: 'normal' });
assert.ok(r.ok);
near(r.horizH, 3.0, 1e-9, 'waagerecht');
near(r.vertH, 3.2, 1e-9, 'senkrecht');
near(r.dinH, 4.7, 1e-9, 'DIN-Zeit');
near(r.totalH, 4.7, 1e-9, 'Gesamt ohne Pausen');
assert.deepStrictEqual(C.hm(r.totalH), { h: 4, m: 42 });
near(r.speedKmH, 12 / 4.7, 1e-9, 'Durchschnitt');

// Flach: nur die waagerechte Zeit; nur Höhe: nur die senkrechte Zeit
near(C.hike({ km: 8 }).dinH, 2.0, 1e-9, 'flach');
near(C.hike({ up: 900 }).dinH, 3.0, 1e-9, 'nur Aufstieg');
near(C.hike({ down: 1000 }).dinH, 2.0, 1e-9, 'nur Abstieg');
// Größere Zeit ist die waagerechte: 20 km (5 h), 300 m hinauf (1 h) -> 5 + 0,5 = 5,5 h
near(C.hike({ km: 20, up: 300 }).dinH, 5.5, 1e-9, 'horizontal größer');

// Tempo: langsam = Zeit / 0,75, schwer = Zeit / 0,625
near(C.hike({ km: 12, up: 600, down: 600, pace: 'slow' }).walkH, 4.7 / 0.75, 1e-9, 'langsam');
near(C.hike({ km: 12, up: 600, down: 600, pace: 'heavy' }).walkH, 4.7 / 0.625, 1e-9, 'schwer');
near(C.hike({ km: 12, pace: 'unbekannt' }).walkH, 3.0, 1e-9, 'unbekanntes Tempo = normal');

// Pausen: 10 Minuten je Gehstunde
var b = C.hike({ km: 12, up: 600, down: 600, breaks: true });
near(b.breakH, 4.7 / 6, 1e-9, 'Pausen');
near(b.totalH, 4.7 + 4.7 / 6, 1e-9, 'Gesamt mit Pausen');

// Ungültige und Randfälle
assert.strictEqual(C.hike({}).ok, false);
assert.strictEqual(C.hike({ km: NaN, up: NaN, down: NaN }).ok, false);
assert.strictEqual(C.hike({ km: -5, up: -1, down: 'abc' }).ok, false, 'negativ/Text wird 0');
assert.strictEqual(C.hike().ok, false);
near(C.hike({ km: 99999 }).km, 200, 1e-9, 'Strecke begrenzt');
near(C.hike({ km: 4, up: NaN }).dinH, 1.0, 1e-9, 'NaN-Höhe zählt als 0');

// Uhrzeit
assert.strictEqual(C.parseClock('08:00'), 480);
assert.strictEqual(C.parseClock('8:05'), 485);
assert.strictEqual(C.parseClock('23:59'), 1439);
['', '24:00', '12:60', 'abc', null, undefined, '1200'].forEach(function (x) { assert.ok(isNaN(C.parseClock(x)), 'ungültig: ' + x); });
var a = C.arrival(C.parseClock('08:00'), 4.7);   // 8:00 + 4 h 42 min
assert.deepStrictEqual([a.text, a.days], ['12:42', 0]);
a = C.arrival(C.parseClock('20:00'), 5);          // nach Mitternacht
assert.deepStrictEqual([a.text, a.days], ['01:00', 1]);
a = C.arrival(0, 49);
assert.deepStrictEqual([a.text, a.days], ['01:00', 2]);
assert.strictEqual(C.arrival(NaN, 3), null);

// Hinweise: lang (> 8 h), spät (Ankunft ab 15:00 oder am Folgetag)
var long9 = C.hike({ km: 36 });                   // 9 h
assert.deepStrictEqual(C.warnings(long9, C.arrival(480, long9.totalH)), ['long', 'late']);   // 8:00 + 9 h = 17:00
assert.deepStrictEqual(C.warnings(r, C.arrival(480, r.totalH)), []);
assert.deepStrictEqual(C.warnings(C.hike({ km: 32 }), null), []);   // genau 8 h: kein Hinweis
assert.deepStrictEqual(C.warnings(r, C.arrival(14 * 60 + 59, 0)), []);
assert.deepStrictEqual(C.warnings(r, C.arrival(15 * 60, 0)), ['late']);
assert.deepStrictEqual(C.warnings({ ok: false }, null), []);

// Kartenmaßstab: 1 : 25 000 -> 1 cm = 250 m, 4 cm = 1 km
near(C.mapToGround(1, 25000), 250, 1e-9, '1 cm');
near(C.mapToGround(4, 25000), 1000, 1e-9, '4 cm');
near(C.mapToGround(2.5, 50000), 1250, 1e-9, '2,5 cm bei 1:50 000');
near(C.mapToGround(1, 10000), 100, 1e-9, '1:10 000');
near(C.mapToGround(1, 100000), 1000, 1e-9, '1:100 000');
near(C.groundToMap(1000, 25000), 4, 1e-9, '1 km = 4 cm');
near(C.groundToMap(250, 25000), 1, 1e-9, '250 m = 1 cm');
near(C.groundToMap(C.mapToGround(7.3, 50000), 50000), 7.3, 1e-9, 'Hin und zurück');
assert.ok(isNaN(C.mapToGround(-1, 25000)) && isNaN(C.mapToGround(1, 0)) && isNaN(C.mapToGround(NaN, 25000)));
assert.ok(isNaN(C.groundToMap(5, -3)) && isNaN(C.groundToMap('x', 25000)));
D.scales.forEach(function (s) { assert.ok(s > 0 && s % 1000 === 0); });

// Schrittmaß: 65 Doppelschritte je 100 m
near(C.stepsToMeters(130, 65), 200, 1e-9, '130 Doppelschritte');
near(C.metersToSteps(250, 65), 162.5, 1e-9, '250 m');
near(C.stepsToMeters(C.metersToSteps(333, 72), 72), 333, 1e-9, 'Hin und zurück');
near(C.stepsToMeters(0, 65), 0, 1e-9, '0 Schritte');
assert.ok(isNaN(C.stepsToMeters(-1, 65)) && isNaN(C.metersToSteps(NaN, 65)));
assert.strictEqual(C.perHundred(65), 65);
assert.strictEqual(C.perHundred(5), 30, 'untere Grenze');
assert.strictEqual(C.perHundred(999), 150, 'obere Grenze');
assert.strictEqual(C.perHundred(NaN), 65, 'Standardwert');
near(C.stepsToMeters(100, 0), 100 * 100 / 30, 1e-9, '0 wird auf 30 begrenzt, keine Division durch 0');

// Daten: Tempofaktoren, Quellen
assert.deepStrictEqual(D.paces.map(function (p) { return p.id; }), ['normal', 'slow', 'heavy']);
assert.ok(D.paces.every(function (p) { return p.factor > 0 && p.factor <= 1; }));
assert.ok(D.sources.length >= 1 && D.sources.every(function (s) { return /^https:\/\//.test(s.url) && s.license && s.note; }));

// Übersetzung: jeder Text der Seite und der Oberfläche muss im Wörterbuch (Werkzeug oder Kern) stehen
(function () {
  var norm = function (s) { return String(s).replace(/\s+/g, ' ').trim(); };
  var tool = {}, core = {};
  vm.runInNewContext(fs.readFileSync(path.join(root, 'data', 'i18n', 'tool-wegzeit.js'), 'utf8'), { OA: { i18n: { add: function (o) { Object.keys(o).forEach(function (k) { tool[norm(k)] = o[k]; }); } } } });
  vm.runInNewContext(fs.readFileSync(path.join(root, 'data', 'i18n', 'core.js'), 'utf8'), { OA: { i18n: { add: function (o) { Object.keys(o).forEach(function (k) { core[norm(k)] = o[k]; }); } } } });
  var used = {}, seen = 0;
  function need(key) { var k = norm(key); assert.ok(tool[k] || core[k], 'wegzeit: Übersetzung fehlt für "' + key + '"'); used[k] = 1; seen++; }
  var html = fs.readFileSync(path.join(root, 'tools', 'wegzeit.html'), 'utf8');
  var body = html.slice(html.indexOf('<body')).replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '');
  var m, re = /<[a-z]+[^>]*\sdata-t[^>]*>([\s\S]*?)<\/(?:span|p|li|div)>/g;
  while ((m = re.exec(body))) { need(m[1]); body = body.replace(m[0], ''); }
  re = />([^<>]+)</g;
  while ((m = re.exec(body))) {
    var txt = m[1].replace(/&amp;/g, '&');
    if (/[A-Za-zÄÖÜäöü]{3,}/.test(txt)) need(txt);
  }
  re = /\s(?:placeholder|aria-label|title|alt)="([^"]+)"/g;
  while ((m = re.exec(body))) need(m[1]);
  var title = /<title>([^<]+)<\/title>/.exec(html)[1].replace(/&amp;/g, '&').split(' – ')[0];
  need(title);
  var js = fs.readFileSync(path.join(root, 'js', 'tool-wegzeit.js'), 'utf8');
  var lit = /(?:OA\.t\(|,\s*)'((?:[^'\\]|\\.)+)'/g;
  while ((m = lit.exec(js))) if (/[A-Za-zÄÖÜäöü]{3,}/.test(m[1]) && /\s|\{0\}|^[A-ZÄÖÜ]/.test(m[1]) && !/^(?:option|stat|input|change|click|#|\.|<|\/|http)/.test(m[1])) need(m[1]);
  D.paces.forEach(function (p) { need(p.name); });
  D.sources.forEach(function (s) { need(s.license); need(s.note); });
  assert.ok(seen > 40, 'zu wenige Texte geprüft: ' + seen);
  Object.keys(tool).forEach(function (k) { assert.ok(used[k] || /^(Quellen|Lizenz)$/.test(k) || core[k], 'wegzeit: Wörterbuch-Schlüssel wird nicht benutzt: ' + k); });
  console.log('wegzeit: ' + seen + ' Texte übersetzt: OK');
})();

console.log('Marschzeit & Schrittmaß: Tests bestanden');
