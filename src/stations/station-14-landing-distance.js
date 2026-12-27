/* ---- station-14-landing-distance.js ----
   المحطة 14: مسافة الهبوط. سرعة اللمس والفرملة والريح. */
LAB.define({
  num: 14, cat: 'perf',
  title: LAB.T('مسافة الهبوط', 'Landing distance'),
  sub: LAB.T('سرعة اللمس مربّعة، والريح الأمامية بتقصّر', 'touchdown speed squared, headwind shortens it'),
  idea: LAB.T('سرّع الاقتراب 10%: مسافة الهبوط بتزيد أكتر من 20%، لأن الطاقة بتزيد مع مربّع السرعة والفرامل بتاكلها.',
    'Approach 10% faster and the landing roll grows more than 20%: energy follows the square of speed and the brakes absorb it.'),
  fact: LAB.T('`s = V_td²/(2a)` والتباطؤ `a = μg + D/m`. زيادة سرعة اللمس 10% بتزيد الطاقة الحركية 21%.',
    '`s = V_td²/(2a)` with deceleration `a = μg + D/m`. Ten percent more touchdown speed is 21% more kinetic energy.'),
  formula: 's = V_td² / (2·(μ·g + D/m))        V_td = 1.15·V_s(flap)',
  params: [LAB.pv('m', 'الكتلة', 'Mass', 'kg', 700, 1400, 10, 900), LAB.pv('alt', 'ارتفاع المطار', 'Airport elevation', 'ft', 0, 9000, 100, 0),
    LAB.pv('vapp', 'سرعة الاقتراب', 'Approach speed', 'kt', 55, 110, 1, 75), LAB.pv('mu', 'معامل الفرملة', 'Braking friction', '', 0.2, 0.55, 0.01, 0.35),
    LAB.pv('wind', 'ريح أمامية', 'Headwind', 'kt', -10, 25, 1, 8)],
  compute: function (p) {
    var isa = LAB.isa(p.alt), W = p.m * LAB.C.g, S = 28;
    function roll(vk) {
      var gs = Math.max(8, vk * LAB.C.kt - p.wind * LAB.C.kt), q = 0.5 * isa.rho * gs * gs;
      var L = q * S * 0.9, D = q * S * 0.09, a = p.mu * LAB.C.g * Math.max(0.2, 1 - L / W) + D / p.m;
      return { gs: gs, a: a, s: gs * gs / (2 * a) };
    }
    var Vtd = 1.15 * Math.sqrt(2 * W / (isa.rho * S * 1.9)) / LAB.C.kt, r0 = roll(Vtd), pts = [];
    for (var v = 55; v <= 110; v += 1) pts.push([v, roll(v).s / 0.3048]);
    var air = 15.24 / 0.0524;
    return {
      metrics: [LAB.m('سرعة اللمس', 'Touchdown speed', Vtd, 'kt', 0), LAB.m('السرعة الأرضية', 'Ground speed at touchdown', r0.gs / LAB.C.kt, 'kt', 0),
        LAB.m('التباطؤ', 'Deceleration', r0.a, 'm/s²', 2), LAB.m('المسافة الأرضية', 'Ground roll', r0.s / 0.3048, 'ft', 0, 'info'),
        LAB.m('من 50 قدم', 'From 50 ft', (r0.s + air) / 0.3048, 'ft', 0, 'warn')],
      chart: { x: LAB.ax('سرعة الاقتراب', 'Approach speed', 'kt', 55, 110), y: LAB.ax('المسافة الأرضية', 'Ground roll', 'ft', 0, Math.max.apply(null, pts.map(function (x) { return x[1]; })) * 1.1),
        series: [{ pts: pts, color: '#ef6461', w: 2.6, name: LAB.T('المسافة مع سرعة الاقتراب', 'roll against approach speed') }],
        marks: [{ x: p.vapp, y: r0.s / 0.3048, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('سرعة زيادة في الاقتراب مش «أمان»: بتطوّل المسافة وبتحرق الفرامل. الدليل بيفترض سرعة اقتراب معيّنة، والزيادة عليها بتلغي هامش الـ15%.',
    'Extra approach speed is not safety: it lengthens the roll and heats the brakes. The manual assumes a set approach speed, and exceeding it eats the 15% margin.'),
  simplified: LAB.T('تباطؤ ثابت من لحظة اللمس، ومسافة الهواء من 50 قدم بزاوية 3°؛ الرفع المتغيّر لحظة اللمس مش modelled.', 'Constant deceleration from touchdown and a 3° air segment from 50 ft; the changing lift at touchdown is not modelled.'),
  sources: [{ label: 'FAA — Airplane Flying Handbook, landings', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook' }]
});
