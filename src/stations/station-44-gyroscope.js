/* ---- station-44-gyroscope.js ----
   المحطة 44: الجيروسكوب. الصلابة بتخلّيه يحافظ على اتجاهه، والمبادرة بتخليه يستجيب. */
LAB.define({
  num: 44, cat: 'inst',
  title: LAB.T('الجيروسكوب: صلابة ومبادرة', 'Gyroscope: rigidity and precession'),
  sub: LAB.T('الزخم الزاوي هو اللي بيقاوم', 'angular momentum is what resists'),
  idea: LAB.T('زوّد سرعة الدوران أو عزم القصور: الزخم الزاوي بيزيد، والمبادرة بتقل. ده اللي بيخلّي الجيروسكوب ثابت.',
    'More RPM or more inertia raises angular momentum, and precession slows. That is what keeps the gyro steady.'),
  fact: LAB.T('الزخم الزاوي `H = I·ω`، ومعدّل المبادرة `Ω = τ/H`. عزم صغير على H كبير = حركة بطيئة جدًا.',
    'Angular momentum `H = I·ω`, precession rate `Ω = τ/H`. A small torque on a large H gives very slow motion.'),
  formula: 'H = I·ω        Ω = τ/H',
  params: [LAB.pv('rpm', 'سرعة الدوران', 'Rotor speed', 'rpm', 8000, 24000, 500, 20000), LAB.pv('i', 'عزم القصور', 'Moment of inertia', 'kg·m²', 0.002, 0.02, 0.001, 0.008),
    LAB.pv('torque', 'عزم الإزعاج', 'Disturbing torque', 'N·m', 0.001, 0.05, 0.001, 0.01)],
  compute: function (p) {
    var w = p.rpm * 2 * Math.PI / 60, H = p.i * w, om = p.torque / H;
    var drift = LAB.deg(om) * 60, pts = [];
    for (var r = 8000; r <= 24000; r += 500) pts.push([r, p.torque / (p.i * r * 2 * Math.PI / 60) * 180 / Math.PI * 60]);
    return {
      metrics: [LAB.m('السرعة الزاوية', 'Angular velocity', w, 'rad/s', 0), LAB.m('الزخم الزاوي H', 'Angular momentum H', H, 'kg·m²/s', 3, 'ok'),
        LAB.m('معدّل المبادرة', 'Precession rate', drift, '°/min', 2), LAB.m('الانحراف في دقيقة', 'Drift per minute', drift, '°', 1, drift > 3 ? 'warn' : 'ok'),
        LAB.m('الطاقة المخزّنة', 'Stored energy', 0.5 * p.i * w * w, 'J', 1)],
      chart: { x: LAB.ax('سرعة الدوران', 'Rotor speed', 'rpm', 8000, 24000), y: LAB.ax('المبادرة', 'Precession', '°/min', 0, Math.max.apply(null, pts.map(function (x) { return x[1]; })) * 1.1),
        series: [{ pts: pts, color: '#a78bfa', w: 2.6, name: LAB.T('المبادرة مع السرعة', 'precession against speed') }],
        marks: [{ x: p.rpm, y: drift, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الجيروسكوب مش سحري: بيعتمد على زخم كبير وعزم صغير. أي احتكاك أو خلل في المحامل بيزيد العزم فبيزيد الانحراف.',
    'A gyro is not magic: it relies on large momentum and small torque. Friction or a bearing fault adds torque, and drift follows.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, gyroscopic instruments', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
