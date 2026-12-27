/* ---- station-88-loadsheet.js ----
   المحطة 88: ورقة التحميل. الوزن والتوازن في آخر لحظة. */
LAB.define({
  num: 88, cat: 'ops',
  title: LAB.T('ورقة التحميل والتغيير الأخير', 'The loadsheet and the last-minute change'),
  sub: LAB.T('آخر راكب بيغيّر الأرقام', 'the last passenger moves the numbers'),
  idea: LAB.T('زوّد راكب في آخر لحظة: الوزن بيتغيّر، ومركز الثقل بيتحرّك، وممكن تحتاج إعادة حساب.',
    'Add a last-minute passenger: weight changes, the centre of gravity shifts, and the sheet may need recomputing.'),
  fact: LAB.T('`CG = Σ(W·x)/ΣW`. تغيير 80 كجم في مؤخرة الطائرة بيزحّ المركز، والحدود لازم تفضل محققة.',
    '`CG = Σ(W·x)/ΣW`. An 80 kg change at the rear shifts the centre, and the limits must still hold.'),
  formula: 'CG = Σ(W·x)/ΣW        ΔCG = w·(x − CG)/W_total',
  params: [LAB.pv('pax', 'الركاب', 'Passengers', '', 0, 180, 5, 150), LAB.pv('cargo', 'الشحن', 'Cargo', 'kg', 0, 8000, 100, 3000),
    LAB.pv('last', 'راكب أخير', 'Last-minute passengers', '', 0, 6, 1, 2), LAB.pv('zone', 'المنطقة', 'Seating zone', '', 0, 2, 1, 2)],
  compute: function (p) {
    var empty = 41000, armE = 22.5, paxW = p.pax * 84, cargoW = p.cargo, fuelW = 9000, fuelArm = 20.5;
    var zoneArm = [18.5, 23.0, 28.5][p.zone], lastW = p.last * 84;
    var W = empty + paxW + cargoW + fuelW + lastW, M = empty * armE + paxW * 23.0 + cargoW * 26 + fuelW * fuelArm + lastW * zoneArm;
    var cg = M / W, cgBefore = (M - lastW * zoneArm) / (W - lastW);
    return {
      metrics: [LAB.m('الوزن الكلي', 'Total mass', W, 'kg', 0, W > 70000 ? 'bad' : 'ok'), LAB.m('مركز الثقل', 'CG', cg, 'm', 3, 'ok'),
        LAB.m('إزاحة المركز', 'CG shift', cg - cgBefore, 'm', 3, Math.abs(cg - cgBefore) > 0.15 ? 'warn' : 'ok'),
        LAB.m('الحد الأمامي', 'Forward limit', 22.0, 'm', 1), LAB.m('الحد الخلفي', 'Aft limit', 27.0, 'm', 1),
        LAB.m('الحالة', 'Status', LAB.t(cg > 22 && cg < 27 ? 'مسموح' : 'مراجعة', cg > 22 && cg < 27 ? 'allowed' : 'review'), null, 0, cg > 22 && cg < 27 ? 'ok' : 'bad')]
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 620, 320), pad = { l: 70, r: 30, t: 24, b: 44 }, w = 620, h = 320;
    var X = LAB.scale({ min: 21.5, max: 27.5 }, pad.l, w - pad.r), Y = LAB.scale({ min: 38000, max: 72000 }, h - pad.b, pad.t);
    S.rect(pad.l, pad.t, w - pad.l - pad.r, h - pad.t - pad.b, { color: '#22344b' });
    var env = [[22.0, 41000], [23.5, 70000], [26.5, 70000], [27.0, 41000], [22.0, 41000]];
    S.poly(env.map(function (q) { return [X(q[0]), Y(q[1])]; }), { color: '#4cc9f0', w: 2 });
    var cg = o.metrics[1].value, W = o.metrics[0].value;
    S.circle(X(cg), Y(W), 6, { fill: cg > 22 && cg < 27 ? '#43d9a3' : '#ef6461' });
    S.text(X(cg) + 10, Y(W) - 8, LAB.fmt(cg, 2) + ' m', { size: 11, fill: '#f7b955', mono: 1 });
    for (var m = 40000; m <= 70000; m += 5000) S.text(pad.l - 8, Y(m) + 3.5, LAB.fmt(m / 1000, 0) + 't', { anchor: 'end', size: 9.5, fill: '#7d90a8', mono: 1 });
    for (var c = 22; c <= 27; c += 1) S.text(X(c), h - pad.b + 16, LAB.fmt(c, 0) + ' m', { anchor: 'middle', size: 9.5, fill: '#7d90a8', mono: 1 });
    S.text(w / 2, h - 8, LAB.t('مركز الثقل (متر)', 'centre of gravity (m)'), { anchor: 'middle', size: 10.5, fill: '#68798f' });
  },
  takeaway: LAB.T('ورقة التحميل مستند تشغيلي: أي تغيير بعدها لازم يتحسب. راكب واحد في المنطقة الغلط ممكن يخرج بالمركز بره الحدود.',
    'The loadsheet is an operational document: any change after it must be recomputed. One passenger in the wrong zone can push the centre out of limits.'),
  simplified: LAB.T('أوزان وأذرع تمثيلية لطائرة متوسطة؛ الأرقام الحقيقية في دليل الوزن والتوازن.', 'Representative masses and arms for a mid-size aircraft; the real figures are in the weight and balance manual.'),
  sources: [{ label: 'IATA — Airport Handling Manual, load control', url: 'https://www.iata.org/en/publications/manuals/airport-handling-manual/' }]
});
