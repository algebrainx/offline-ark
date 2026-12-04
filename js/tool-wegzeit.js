/* Offline-Ark – Marschzeit & Schrittmaß (Oberfläche). Rechenkern: js/wegzeit-core.js, Daten: data/wegzeit.js.
 * Alle Ergebnisse sind Richtwerte. */
(function () {
  'use strict';
  var OA = window.OA, D = window.OA_WEGZEIT, C = window.OA_WEGZEIT_CORE;

  var el = {
    km: OA.$('#km'), up: OA.$('#up'), down: OA.$('#down'), pace: OA.$('#pace'), breaks: OA.$('#breaks'), start: OA.$('#start'),
    warnLong: OA.$('#warnLong'), warnLate: OA.$('#warnLate'), total: OA.$('#total'), totalCap: OA.$('#totalCap'), stats: OA.$('#stats'),
    scale: OA.$('#scale'), denom: OA.$('#denom'), boxCustom: OA.$('#boxCustom'), cm: OA.$('#cm'), meters: OA.$('#meters'), scaleStats: OA.$('#scaleStats'),
    per100: OA.$('#per100'), steps: OA.$('#steps'), dist: OA.$('#dist'), paceStats: OA.$('#paceStats'), sources: OA.$('#sources')
  };

  el.pace.innerHTML = D.paces.map(function (p) { return '<option value="' + p.id + '">' + OA.esc(OA.t(p.name)) + '</option>'; }).join('');

  var saved = OA.store.get('wegzeit', {}) || {};
  ['km', 'up', 'down', 'start', 'cm', 'meters', 'denom', 'steps', 'dist'].forEach(function (k) { if (saved[k] != null) el[k].value = saved[k]; });
  if (saved.pace) el.pace.value = saved.pace;
  if (saved.breaks) OA.segSet(el.breaks, saved.breaks);
  if (saved.scale) el.scale.value = saved.scale;
  if (saved.per100 != null) el.per100.value = C.perHundred(saved.per100);

  function stat(num, cap) { return '<div class="stat"><div class="num ltr">' + num + '</div><div class="cap">' + OA.esc(OA.t(cap)) + '</div></div>'; }
  function dur(hours) { var d = C.hm(hours); return OA.esc(OA.t('{0} h {1} min', [d.h, OA.pad(d.m, 2)])); }

  function updateHike() {
    var r = C.hike({ km: OA.num(el.km.value), up: OA.num(el.up.value), down: OA.num(el.down.value), pace: el.pace.value, breaks: OA.segVal(el.breaks) === 'yes' });
    var arr = null;
    if (!r.ok) {
      el.total.textContent = '–'; el.totalCap.textContent = OA.t('Gib eine Strecke oder Höhenmeter ein.'); el.stats.innerHTML = '';
    } else {
      arr = C.arrival(C.parseClock(el.start.value), r.totalH);
      var d = C.hm(r.totalH);
      el.total.textContent = OA.t('{0} h {1} min', [d.h, OA.pad(d.m, 2)]);
      var cap = OA.t('Gesamtzeit, Richtwert');
      if (arr) cap += ' · ' + (arr.days === 0 ? OA.t('Ankunft um {0}', [arr.text]) : arr.days === 1 ? OA.t('Ankunft um {0} (am Folgetag)', [arr.text]) : OA.t('Ankunft um {0} (+{1} Tage)', [arr.text, arr.days]));
      el.totalCap.textContent = cap;
      el.stats.innerHTML = [
        stat(dur(r.horizH), 'Waagerechte Zeit'),
        stat(dur(r.vertH), 'Höhenzeit'),
        stat(dur(r.dinH), 'Gehzeit nach DIN 33466'),
        stat(dur(r.walkH), 'Gehzeit mit Tempo'),
        stat(dur(r.breakH), 'Pausen'),
        stat(OA.esc(OA.fmt(r.speedKmH, 1)), 'Durchschnitt (km/h)')
      ].join('');
    }
    var w = C.warnings(r, arr);
    el.warnLong.hidden = w.indexOf('long') === -1;
    el.warnLate.hidden = w.indexOf('late') === -1;
  }

  function denomValue() {
    if (el.scale.value === 'custom') { var v = OA.num(el.denom.value); return v > 0 ? Math.round(v) : NaN; }
    return Number(el.scale.value);
  }
  function updateScale() {
    el.boxCustom.hidden = el.scale.value !== 'custom';
    var den = denomValue(), m = C.mapToGround(OA.num(el.cm.value), den), cmOut = C.groundToMap(OA.num(el.meters.value), den);
    el.scaleStats.innerHTML = [
      stat(OA.esc(OA.fmt(m, 1)), 'Im Gelände (m)'),
      stat(OA.esc(OA.fmt(m / 1000, 3)), 'Im Gelände (km)'),
      stat(OA.esc(OA.fmt(cmOut, 1)), 'Auf der Karte (cm)')
    ].join('');
  }

  function updatePace() {
    var per = C.perHundred(OA.num(el.per100.value));
    el.paceStats.innerHTML = [
      stat(OA.esc(OA.fmt(C.stepsToMeters(OA.num(el.steps.value), per), 0)), 'Zurückgelegt (m)'),
      stat(OA.esc(OA.fmt(C.metersToSteps(OA.num(el.dist.value), per), 0)), 'Zu gehen (Doppelschritte)')
    ].join('');
  }

  function persist() {
    OA.store.set('wegzeit', {
      km: el.km.value, up: el.up.value, down: el.down.value, pace: el.pace.value, breaks: OA.segVal(el.breaks), start: el.start.value,
      scale: el.scale.value, denom: el.denom.value, cm: el.cm.value, meters: el.meters.value,
      per100: C.perHundred(OA.num(el.per100.value)), steps: el.steps.value, dist: el.dist.value
    });
  }
  function update() { updateHike(); updateScale(); updatePace(); persist(); }

  el.sources.innerHTML = D.sources.map(function (s) {
    return '<li><a href="' + OA.esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + OA.esc(s.name) + '</a> – ' +
      OA.esc(OA.t('Lizenz')) + ': ' + OA.esc(OA.t(s.license)) + ' · ' + OA.esc(OA.t(s.note)) + '</li>';
  }).join('');

  ['input', 'change'].forEach(function (ev) {
    [el.km, el.up, el.down, el.pace, el.breaks, el.start, el.scale, el.denom, el.cm, el.meters, el.per100, el.steps, el.dist].forEach(function (n) { n.addEventListener(ev, update); });
  });
  update();
})();
