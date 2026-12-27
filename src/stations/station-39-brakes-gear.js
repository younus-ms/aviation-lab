/* ---- station-39-brakes-gear.js ----
   المحطة 39: العجل والفرامل. الطاقة الحركية بتتحوّل حرارة. */
LAB.define({
  num: 39, cat: 'sys',
  title: LAB.T('العجل والفرامل: الطاقة حرارة', 'Gear and brakes: energy becomes heat'),
  sub: LAB.T('الطاقة مع مربّع السرعة، والحرارة بتطلع', 'energy follows speed squared, heat follows'),
  idea: LAB.T('طائرة 60 طن على 140 عقدة عندها طاقة حركية هائلة. الفرامل بتحوّلها حرارة، ولو زادت عن قدرتها بتفشل.',
    'A 60-tonne aircraft at 140 knots carries enormous kinetic energy. The brakes turn it into heat, and beyond their capacity they fail.'),
  fact: LAB.T('`KE = ½mV²`، والطاقة لكل عجلة = KE/عدد العجل. ارتفاع الحرارة `ΔT = E/(m_brake·c_p)` والفحص بيقيس الطاقة بالمليون جول.',
    '`KE = ½mV²`, energy per wheel = KE/wheel count. Temperature rise `ΔT = E/(m_brake·c_p)`, and brake energy is quoted in megajoules.'),
  formula: 'KE = ½·m·V²        ΔT = E / (m_brake·c_p)',
  params: [LAB.pv('m', 'الكتلة', 'Mass', 'kg', 20000, 80000, 500, 60000), LAB.pv('v', 'سرعة اللمس', 'Touchdown speed', 'kt', 110, 170, 1, 140),
    LAB.pv('n', 'عدد العجل', 'Wheels', '', 4, 12, 1, 8)],
  compute: function (p) {
    var V = p.v * LAB.C.kt, KE = 0.5 * p.m * V * V, per = KE / p.n;
    var brakeMass = 60, cp = 1000, dT = per / (brakeMass * cp);
    var pts = []; for (var v = 110; v <= 170; v += 2) pts.push([v, 0.5 * p.m * Math.pow(v * LAB.C.kt, 2) / 1e6]);
    return {
      metrics: [LAB.m('الطاقة الحركية', 'Kinetic energy', KE / 1e6, 'MJ', 1, 'warn'), LAB.m('لكل عجلة', 'Per wheel', per / 1e6, 'MJ', 2),
        LAB.m('ارتفاع الحرارة', 'Temperature rise', dT, '°C', 0, dT > 400 ? 'bad' : 'ok'), LAB.m('الطاقة القصوى', 'Brake capacity', p.n * 45, 'MJ', 0),
        LAB.m('هامش الفرامل', 'Brake margin', (p.n * 45 - KE / 1e6) / (p.n * 45) * 100, '%', 0, KE / 1e6 > p.n * 45 ? 'bad' : 'ok')],
      chart: { x: LAB.ax('سرعة اللمس', 'Touchdown speed', 'kt', 110, 170), y: LAB.ax('الطاقة', 'Kinetic energy', 'MJ', 0, Math.max.apply(null, pts.map(function (x) { return x[1]; })) * 1.1),
        series: [{ pts: pts, color: '#ef6461', w: 2.6, name: LAB.T('الطاقة مع السرعة', 'energy against speed') }],
        marks: [{ x: p.v, y: KE / 1e6, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الفرامل مش بتوقف الطائرة بالسحر: بتحوّل طاقة ل حرارة. سرعة أعلى بـ10% معناها طاقة أعلى بـ21% وحرارة أعلى بـ21%.',
    'Brakes do not stop the aircraft by magic: they turn energy into heat. Ten percent more speed is 21% more energy and 21% more heat.'),
  simplified: LAB.T('كتلة فرامل 60 كجم لكل عجلة وحرارة نوعية 1000 J/kg·K، بدون تبريد هوائي؛ الأرقام الحقيقية في دليل الطائرة.', 'A 60 kg brake mass per wheel and 1000 J/kg·K specific heat, with no air cooling; real figures are in the aircraft manual.'),
  sources: [{ label: 'FAA — Airplane Flying Handbook, braking', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook' }]
});
