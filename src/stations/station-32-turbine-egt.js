/* ---- station-32-turbine-egt.js ----
   المحطة 32: المحرّك النفّاث. الدفع مع الارتفاع، والـEGT مع الدفع. */
LAB.define({
  num: 32, cat: 'sys',
  title: LAB.T('الدفع ودرجة حرارة العادم', 'Thrust and exhaust gas temperature'),
  sub: LAB.T('الدفع بينزل مع الكثافة، والEGT بيطلع مع الدفع', 'thrust falls with density, EGT rises with thrust'),
  idea: LAB.T('على ارتفاع عالي الهواء أرق: نفس اللفات بتدّي دفع أقل. والـEGT بيعتمد على الدفع المطلوب، مش على الارتفاع لوحده.',
    'High air is thinner: the same RPM gives less thrust. And EGT follows the thrust demanded, not altitude on its own.'),
  fact: LAB.T('الدفع بيتناسب مع `σ^0.75` تقريبًا، و`EGT ≈ EGT_idle + (EGT_max − EGT_idle)·(T/T_max)^0.8`. اللفات `N1` مؤشر على الدفع لا على السرعة.',
    'Thrust roughly follows `σ^0.75`, and `EGT ≈ EGT_idle + (EGT_max − EGT_idle)·(T/T_max)^0.8`. `N1` indicates thrust, not speed.'),
  formula: 'T/T0 = σ^0.75        EGT = EGT_idle + ΔEGT·(T/T_max)^0.8',
  params: [LAB.pv('t0', 'الدفع عند مستوى البحر', 'Sea-level thrust', 'kN', 20, 120, 1, 60), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 41000, 500, 30000),
    LAB.pv('pct', 'الدفع المطلوب', 'Thrust setting', '%', 20, 100, 1, 85)],
  compute: function (p) {
    var sigma = LAB.isa(p.alt).rho / 1.225, tmax = p.t0 * Math.pow(sigma, 0.75);
    var T = tmax * p.pct / 100, egt = 400 + 500 * Math.pow(p.pct / 100, 0.8), n1 = 55 + 45 * Math.pow(p.pct / 100, 0.6);
    var pts = [];
    for (var a = 0; a <= 41000; a += 1000) { var s2 = LAB.isa(a).rho / 1.225; pts.push([a, p.t0 * Math.pow(s2, 0.75)]); }
    return {
      metrics: [LAB.m('أقصى دفع متاح', 'Maximum thrust', tmax, 'kN', 1, 'ok'), LAB.m('الدفع الحالي', 'Current thrust', T, 'kN', 1),
        LAB.m('EGT', 'EGT', egt, '°C', 0, egt > 850 ? 'bad' : egt > 780 ? 'warn' : 'ok'), LAB.m('N1', 'N1', n1, '%', 1),
        LAB.m('نسبة الكثافة', 'Density ratio', sigma, null, 3)],
      chart: { x: LAB.ax('الارتفاع', 'Altitude', 'ft', 0, 41000), y: LAB.ax('أقصى دفع', 'Maximum thrust', 'kN', 0, p.t0 * 1.05),
        series: [{ pts: pts, color: '#6ea8fe', w: 2.6, name: LAB.T('الدفع مع الارتفاع', 'thrust against altitude') }],
        marks: [{ x: p.alt, y: tmax, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الـEGT مش بيقيس الارتفاع، بيقيس الشغل. نفس الـEGT على ارتفاعين معناه نفس الدفع النسبي، وده اللي بيحدد حدود التشغيل.',
    'EGT does not measure altitude, it measures work. The same EGT at two altitudes means the same relative thrust, and that sets the operating limits.'),
  simplified: LAB.T('أُسّ الدفع 0.75 وثوابت EGT تمثيلية؛ المحرّكات الحقيقية ليها منحنيات في دليل التشغيل.', 'A 0.75 thrust exponent and representative EGT constants; real engines carry their own operating charts.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, turbine engines', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
