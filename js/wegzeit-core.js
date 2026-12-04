/* Offline-Ark – Rechenkern für Marschzeit & Schrittmaß (läuft im Browser und in Node).
 * Alle Ergebnisse sind Richtwerte. Siehe Kommentar in data/wegzeit.js. */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory(require('../data/wegzeit.js'));
  else root.OA_WEGZEIT_CORE = factory(root.OA_WEGZEIT);
})(typeof window !== 'undefined' ? window : this, function (D) {
  'use strict';

  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return list[0]; }
  /** Zahl begrenzen; ungültige Eingabe (NaN, undefined) wird zu def. */
  function lim(v, lo, hi, def) { v = Number(v); if (!isFinite(v)) return def; return Math.min(hi, Math.max(lo, v)); }

  /**
   * Gehzeit nach DIN 33466 (Faustformel).
   * in: { km, up (m), down (m), pace ('normal'|'slow'|'heavy'), breaks (true: +10 min je Gehstunde) }
   * out: { ok, horizH, vertH, dinH, walkH, breakH, totalH, speedKmH }
   */
  function hike(inp) {
    inp = inp || {};
    var km = lim(inp.km, 0, D.limits.km, 0), up = lim(inp.up, 0, D.limits.up, 0), down = lim(inp.down, 0, D.limits.down, 0);
    var pace = byId(D.paces, inp.pace);
    if (!(km > 0 || up > 0 || down > 0)) return { ok: false };
    var horizH = km / D.horizKmH;
    var vertH = up / D.upMH + down / D.downMH;
    var dinH = Math.max(horizH, vertH) + Math.min(horizH, vertH) / 2;
    var walkH = dinH / pace.factor;
    var breakH = inp.breaks ? walkH * D.breakMinPerHour / 60 : 0;
    var totalH = walkH + breakH;
    return { ok: true, km: km, horizH: horizH, vertH: vertH, dinH: dinH, walkH: walkH, breakH: breakH, totalH: totalH,
      speedKmH: totalH > 0 ? km / totalH : 0, factor: pace.factor };
  }

  /** Stunden (Dezimal) in ganze Stunden und Minuten (auf ganze Minuten gerundet). */
  function hm(hours) {
    var t = Math.round(Math.max(0, hours) * 60);
    return { h: Math.floor(t / 60), m: t % 60 };
  }

  /** "HH:MM" (auch "H:MM") in Minuten seit Mitternacht; sonst NaN. */
  function parseClock(s) {
    var m = /^\s*(\d{1,2})[:.](\d{2})\s*$/.exec(String(s == null ? '' : s));
    if (!m) return NaN;
    var h = Number(m[1]), mi = Number(m[2]);
    return h > 23 || mi > 59 ? NaN : h * 60 + mi;
  }

  /** Ankunft: { minutes (0..1439), days (Folgetage), hour, minute, text 'HH:MM' } oder null bei ungültiger Startzeit. */
  function arrival(startMin, totalH) {
    if (!isFinite(startMin) || !isFinite(totalH)) return null;
    var t = Math.round(startMin + totalH * 60);
    var days = Math.floor(t / 1440), minutes = t - days * 1440;
    var hh = Math.floor(minutes / 60), mm = minutes % 60;
    return { minutes: minutes, days: days, hour: hh, minute: mm, text: (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm };
  }

  /** Hinweise: 'long' (Gesamtzeit über der Grenze), 'late' (Ankunft am Folgetag oder ab lateHour). */
  function warnings(res, arr) {
    var w = [];
    if (res && res.ok && res.totalH > D.longHours) w.push('long');
    if (arr && (arr.days > 0 || arr.hour >= D.lateHour)) w.push('late');
    return w;
  }

  /** Karte -> Gelände: cm auf der Karte, Maßstabszahl (z. B. 25000) -> Meter. */
  function mapToGround(cm, denom) { cm = Number(cm); denom = Number(denom); return cm >= 0 && denom > 0 ? cm * denom / 100 : NaN; }
  /** Gelände -> Karte: Meter, Maßstabszahl -> cm auf der Karte. */
  function groundToMap(m, denom) { m = Number(m); denom = Number(denom); return m >= 0 && denom > 0 ? m * 100 / denom : NaN; }

  /** Doppelschritte je 100 m begrenzen (Standard 65). */
  function perHundred(v) { return lim(v, D.limits.steps[0], D.limits.steps[1], 65); }
  /** Gezählte Doppelschritte -> Meter. */
  function stepsToMeters(steps, per100) { steps = Number(steps); return steps >= 0 ? steps * 100 / perHundred(per100) : NaN; }
  /** Meter -> Doppelschritte. */
  function metersToSteps(m, per100) { m = Number(m); return m >= 0 ? m * perHundred(per100) / 100 : NaN; }

  return { hike: hike, hm: hm, parseClock: parseClock, arrival: arrival, warnings: warnings,
    mapToGround: mapToGround, groundToMap: groundToMap, perHundred: perHundred,
    stepsToMeters: stepsToMeters, metersToSteps: metersToSteps, byId: byId };
});
