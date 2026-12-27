/* ---- station-11-load-factor-turns.js ----
   المحطة 11: اللفة. التحميل من البنك، ونصف القطر والمعدّل من السرعة والبنك. */
LAB.define({
  num: 11, cat: 'perf',
  title: LAB.T('التحميل واللفات', 'Load factor and turns'),
  sub: LAB.T('البنك بيرفع التحميل ويقصّر نصف القطر', 'bank raises load and tightens the turn'),
  idea: LAB.T('لف ببنك 60°: التحميل بيبقى 2g، وسرعة الانهيار بتزيد 41%، ونصف القطر بيتغيّر مع مربّع السرعة.',
    'Bank 60° and the load factor is 2g, stall speed rises 41%, and the turn radius moves with the square of speed.'),
  fact: LAB.T('`n = 1/cos φ`، ونصف القطر `R = V²/(g·tan φ)`، ومعدّل اللفة `ω = 1091·tan φ / V` درجة/ثانية (V بالعقد).',
    '`n = 1/cos φ`, radius `R = V²/(g·tan φ)`, and turn rate `ω = 1091·tan φ / V` degrees per second with V in knots.'),
  formula: 'n = 1/cos φ        R = V²/(g·tan φ)        ω = 1091·tan φ / V',
  params: [LAB.pv('v', 'السرعة', 'Speed', 'kt', 70, 300, 2, 150), LAB.pv('bank', 'البنك', 'Bank angle', '°', 0, 75, 1, 30),
    LAB.pv('m', 'الكتلة', 'Mass', 'kg', 700, 1400, 10, 900)],
  compute: function (p) {
    var V = p.v * LAB.C.kt, n = 1 / Math.cos(LAB.rad(p.bank));
    var R = p.bank < 0.5 ? 0 : V * V / (LAB.C.g * Math.tan(LAB.rad(p.bank)));
    var w = p.bank < 0.5 ? 0 : 1091 * Math.tan(LAB.rad(p.bank)) / p.v;
    var Vs = Math.sqrt(2 * p.m * LAB.C.g / (1.225 * 28 * 1.45)) / LAB.C.kt, pts = [];
    for (var b = 1; b <= 75; b += 1) pts.push([b, (V * V / (LAB.C.g * Math.tan(LAB.rad(b)))) / 1852]);
    return {
      metrics: [LAB.m('التحميل', 'Load factor', n, 'g', 2, n > 2.5 ? 'warn' : 'ok'), LAB.m('نصف القطر', 'Turn radius', R / 1852, 'NM', 2),
        LAB.m('معدّل اللفة', 'Turn rate', w, '°/s', 1), LAB.m('زمن الدورة', 'Time for 360°', w > 0 ? 360 / w : 0, 's', 0),
        LAB.m('سرعة الانهيار في اللفة', 'Stall speed in turn', Vs * Math.sqrt(n), 'kt', 0, 'bad')],
      chart: { x: LAB.ax('البنك', 'Bank angle', '°', 0, 75), y: LAB.ax('نصف القطر', 'Turn radius', 'NM', 0, 6),
        series: [{ pts: pts, color: '#43d9a3', name: LAB.T('نصف القطر عند السرعة الحالية', 'radius at this speed') }],
        marks: [{ x: p.bank, y: R / 1852, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('في اللفة السرعة مش بتحدد الانهيار لوحدها: التحميل بيحدده. نفس السرعة الآمنة مستقيمة بتبقى قريبة من الانهيار في لفة 60°.',
    'In a turn speed alone does not decide the stall: load factor does. A speed that is safe straight ahead is near the stall in a 60° bank.'),
  sources: [{ label: 'FAA — Airplane Flying Handbook, steep turns', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook' }]
});
