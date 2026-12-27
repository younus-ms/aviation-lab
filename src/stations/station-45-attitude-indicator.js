/* ---- station-45-attitude-indicator.js ----
   المحطة 45: مؤشّر الوضع. أفق جيروسكوبي، وحدود قبل ما يتلخبط. */
LAB.define({
  num: 45, cat: 'inst',
  title: LAB.T('مؤشّر الوضع وحدوده', 'The attitude indicator and its limits'),
  sub: LAB.T('أفق جيروسكوبي، وحدود ميل', 'a gyroscopic horizon, with pitch limits'),
  idea: LAB.T('حرّك الميل والبنك: الأفق بيدور عكس الطائرة. عدّي حدود الميل، المؤشّر بيلخبط وبيحتاج إعادة ضبط.',
    'Move pitch and bank: the horizon turns against the aircraft. Past the pitch limits the gyro tumbles and needs to be reset.'),
  fact: LAB.T('الجيروسكوب بيفضل في المستوى بسبب الصلابة، لكن عند ميل أكبر من حدود التصميم (غالبًا 85°) بيتلخبط ويقرأ غلط لحد ما يرجع.',
    'Rigidity keeps the gyro in the horizontal, but beyond the design pitch limit (often 85°) it tumbles and reads wrongly until it recovers.'),
  formula: 'indicated pitch = true pitch (within limits)        tumble beyond ±85°',
  params: [LAB.pv('pitch', 'الميل', 'Pitch', '°', -60, 60, 1, 8), LAB.pv('bank', 'البنك', 'Bank', '°', -60, 60, 1, 15)],
  compute: function (p) {
    var tumble = Math.abs(p.pitch) > 85;
    return {
      metrics: [LAB.m('الميل المعروض', 'Indicated pitch', p.pitch, '°', 0, tumble ? 'bad' : 'ok'), LAB.m('البنك المعروض', 'Indicated bank', p.bank, '°', 0),
        LAB.m('الحالة', 'State', LAB.t(tumble ? 'تلخبط' : 'طبيعي', tumble ? 'tumbled' : 'normal'), null, 0, tumble ? 'bad' : 'ok'),
        LAB.m('هامش الميل', 'Pitch margin', 85 - Math.abs(p.pitch), '°', 0, 85 - Math.abs(p.pitch) < 20 ? 'warn' : 'ok')],
      note: LAB.T('المؤشّر بيعرض الميل والبنك الحقيقيين داخل الحدود؛ في اللفة الطويلة بيبدأ يقرأ غلط بسبب المبادرة.', 'Within limits it shows true pitch and bank; in a prolonged turn precession starts to bias it.')
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 420, 380), cx = 210, cy = 190, R = 150;
    S.circle(cx, cy, R + 8, { fill: '#0a1420', color: '#22344b', w: 2 });
    var g = S.add('g', { transform: 'translate(' + cx + ' ' + cy + ') rotate(' + (-p.bank) + ')' });
    var off = -p.pitch * 2.4;
    var sky = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    sky.setAttribute('x', -R); sky.setAttribute('y', off - 400); sky.setAttribute('width', 2 * R); sky.setAttribute('height', 400);
    sky.setAttribute('fill', '#1f5f92'); g.appendChild(sky);
    var gnd = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    gnd.setAttribute('x', -R); gnd.setAttribute('y', off); gnd.setAttribute('width', 2 * R); gnd.setAttribute('height', 400);
    gnd.setAttribute('fill', '#6b4a2a'); g.appendChild(gnd);
    for (var pd = -60; pd <= 60; pd += 10) {
      if (!pd) continue;
      var yy = off - pd * 2.4, ww = 54;
      var ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      ln.setAttribute('x1', -ww / 2); ln.setAttribute('x2', ww / 2); ln.setAttribute('y1', yy); ln.setAttribute('y2', yy);
      ln.setAttribute('stroke', '#eef4f8'); ln.setAttribute('stroke-width', 1.4); g.appendChild(ln);
      var tx = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      tx.setAttribute('x', ww / 2 + 6); tx.setAttribute('y', yy + 4); tx.setAttribute('fill', '#eef4f8');
      tx.setAttribute('font-size', 10); tx.textContent = Math.abs(pd); g.appendChild(tx);
    }
    S.circle(cx, cy, R + 8, { color: '#f7b955', w: 3, fill: 'none' });
    S.path('M' + (cx - 70) + ' ' + cy + ' h30 M' + (cx + 40) + ' ' + cy + ' h30 M' + cx + ' ' + cy + ' m-6 0 h12', { color: '#f7b955', w: 3 });
    S.text(cx, cy + R + 26, LAB.t('مؤشّر الوضع — الميل والبنك', 'attitude indicator — pitch and bank'), { anchor: 'middle', size: 11, fill: '#8ea3bb' });
  },
  takeaway: LAB.T('مؤشّر الوضع هو المرجع الأساسي في الطيران الآلي، لكنه جهاز ميكانيكي له حدود. الطيّار لازم يعرف إمتى يثق فيه وإمتى يرجع للأفق الحقيقي.',
    'The attitude indicator is the primary reference in instrument flight, but it is a mechanical device with limits. The pilot must know when to trust it and when to look outside.'),
  sources: [{ label: 'FAA — Instrument Flying Handbook, attitude instruments', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/instrument_flying_handbook' }]
});
