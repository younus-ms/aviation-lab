/* ---- station-13-takeoff-distance.js ----
   المحطة 13: مسافة الإقلاع. تسارع أرضي + مسافة الهواء لـ50 قدم. */
LAB.define({
  num: 13, cat: 'perf',
  title: LAB.T('مسافة الإقلاع', 'Takeoff distance'),
  sub: LAB.T('الوزن والارتفاع والحرارة بيطوّلوا المسافة', 'weight, elevation and heat lengthen the roll'),
  idea: LAB.T('زوّد الوزن أو الارتفاع أو الحرارة: مسافة الإقلاع بتزيد أسرع من الزيادة نفسها. قارن مستوى البحر بـ6000 قدم.',
    'Add weight, elevation or heat and the takeoff run grows faster than the change itself. Compare sea level with 6,000 ft.'),
  fact: LAB.T('التسارع الأرضي `a = (T − D − μ(W − L))/m` والمسافة `s = V_lof²/(2a)`، وسرعة الإقلاع عند 1.15×`V_s`.',
    'Ground acceleration `a = (T − D − μ(W − L))/m`, distance `s = V_lof²/(2a)`, and liftoff at 1.15×`V_s`.'),
  formula: 'a = (T − D − μ(W − L)) / m        s = V_lof² / (2a)        V_lof = 1.15·V_s',
  params: [LAB.pv('m', 'الكتلة', 'Mass', 'kg', 700, 1400, 10, 900), LAB.pv('alt', 'ارتفاع المطار', 'Airport elevation', 'ft', 0, 9000, 100, 0),
    LAB.pv('dt', 'الحرارة فوق ISA', 'Temperature over ISA', '°C', -10, 30, 1, 0), LAB.pv('T', 'الدفع', 'Thrust', 'kN', 4, 12, 0.2, 7)],
  compute: function (p) {
    var isa = LAB.isa(p.alt), rho = isa.p / (LAB.C.R * (isa.T + p.dt)), W = p.m * LAB.C.g, S = 28, mu = 0.03;
    var Vs = Math.sqrt(2 * W / (rho * S * 1.45)), Vlof = 1.15 * Vs;
    function roll(r) {
      var q = 0.5 * r * Vlof * Vlof, a = (p.T * 1000 - q * S * 0.058 - mu * (W - q * S * 1.45 * 0.8)) / p.m;
      return { a: a, s: Vlof * Vlof / (2 * a), q: q };
    }
    var r0 = roll(rho), air = 15.24 / Math.max(0.02, (p.T * 1000 - r0.q * S * 0.058) / W), pts = [];
    for (var h = 0; h <= 9000; h += 500) {
      var i2 = LAB.isa(h), r2 = i2.p / (LAB.C.R * (i2.T + p.dt));
      var vs2 = Math.sqrt(2 * W / (r2 * S * 1.45)), vl2 = 1.15 * vs2, q2 = 0.5 * r2 * vl2 * vl2;
      var a2 = (p.T * 1000 - q2 * S * 0.058 - mu * (W - q2 * S * 1.45 * 0.8)) / p.m;
      pts.push([h, vl2 * vl2 / (2 * a2) / 0.3048]);
    }
    return {
      metrics: [LAB.m('V_s', 'V_s', Vs / LAB.C.kt, 'kt', 0), LAB.m('V_lof', 'V_lof', Vlof / LAB.C.kt, 'kt', 0),
        LAB.m('التسارع الأرضي', 'Ground acceleration', r0.a, 'm/s²', 2), LAB.m('المسافة الأرضية', 'Ground roll', r0.s / 0.3048, 'ft', 0, 'info'),
        LAB.m('إلى 50 قدم', 'To 50 ft', (r0.s + air) / 0.3048, 'ft', 0, 'warn'), LAB.m('كثافة الهواء', 'Air density', rho, 'kg/m³', 3)],
      chart: { x: LAB.ax('ارتفاع المطار', 'Airport elevation', 'ft', 0, 9000), y: LAB.ax('المسافة الأرضية', 'Ground roll', 'ft', 0, Math.max.apply(null, pts.map(function (x) { return x[1]; })) * 1.1),
        series: [{ pts: pts, color: '#f79d65', w: 2.6, name: LAB.T('المسافة مع الارتفاع', 'distance against elevation') }],
        marks: [{ x: p.alt, y: r0.s / 0.3048, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('مسافة الإقلاع مش رقم في الدليل بس: بتتغيّر مع وزن اليوم وارتفاع المطار وحرارة الظهر. 15° فوق ISA ممكن تضيف أكتر من 15% للمسافة.',
    'Takeoff distance is not one book figure: it moves with today’s weight, field elevation and afternoon heat. Fifteen degrees over ISA can add more than 15%.'),
  simplified: LAB.T('نموذج تسارع متوسط (دفع ثابت، مقاومة عند سرعة الإقلاع، احتكاك 0.03)؛ الدليل بيعطي أرقامًا مُقاسة لكل تركيبة.', 'An averaged-acceleration model (constant thrust, drag at liftoff speed, 0.03 friction); the manual gives measured figures for each combination.'),
  sources: [{ label: 'FAA — Airplane Flying Handbook, takeoffs', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook' }]
});
