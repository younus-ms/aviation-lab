/* ---- station-15-density-altitude.js ----
   المحطة 15: الارتفاع الكثافي. الضغط والحرارة مع بعض. */
LAB.define({
  num: 15, cat: 'perf',
  title: LAB.T('الارتفاع الكثافي', 'Density altitude'),
  sub: LAB.T('الارتفاع اللي الطائرة «بتحسّ» بيه', 'the altitude the aircraft actually feels'),
  idea: LAB.T('مطار على ارتفاع 3000 قدم في يوم حار 35° ممكن يكون ارتفاعه الكثافي 6000 قدم. غيّر QNH والحرارة وشوف الفرق.',
    'A 3,000 ft airfield at 35 °C can behave like 6,000 ft. Change QNH and temperature and watch the gap.'),
  fact: LAB.T('الارتفاع الكثافي = ارتفاع الضغط + تصحيح الحرارة (حوالي 120 قدم لكل درجة مئوية فوق ISA). الكثافة الأقل بتقلّل الرفع والدفع معًا.',
    'Density altitude = pressure altitude plus a temperature correction (about 120 ft per °C above ISA). Thinner air cuts both lift and thrust.'),
  formula: 'PA = elev + (1013.25 − QNH)·30        DA = PA + 120·(OAT − ISA(PA))',
  params: [LAB.pv('elev', 'ارتفاع المطار', 'Field elevation', 'ft', 0, 9000, 100, 1200), LAB.pv('qnh', 'QNH', 'QNH', 'hPa', 990, 1035, 1, 1013),
    LAB.pv('oat', 'حرارة الهواء', 'Outside air temperature', '°C', -5, 48, 1, 35)],
  compute: function (p) {
    var PA = p.elev + (1013.25 - p.qnh) * 30, isaT = 15 - 0.0019812 * PA;
    var DA = PA + 120 * (p.oat - isaT), rho = LAB.isa(DA).rho, ratio = rho / 1.225;
    var pts = [];
    for (var t = -5; t <= 48; t += 1) pts.push([t, PA + 120 * (t - isaT)]);
    return {
      metrics: [LAB.m('ارتفاع الضغط', 'Pressure altitude', PA, 'ft', 0), LAB.m('حرارة ISA', 'ISA temperature', isaT, '°C', 1),
        LAB.m('الارتفاع الكثافي', 'Density altitude', DA, 'ft', 0, DA > 6000 ? 'bad' : 'warn'),
        LAB.m('نسبة الكثافة', 'Density ratio', ratio, null, 3), LAB.m('فقد الرفع', 'Lift loss', (1 - ratio) * 100, '%', 1, 'warn')],
      chart: { x: LAB.ax('الحرارة', 'Temperature', '°C', -5, 48), y: LAB.ax('الارتفاع الكثافي', 'Density altitude', 'ft', PA - 500, PA + 5000),
        series: [{ pts: pts, color: '#f79d65', w: 2.6, name: LAB.T('الارتفاع الكثافي مع الحرارة', 'density altitude against temperature') }],
        hlines: [{ y: p.elev, label: LAB.T('ارتفاع المطار', 'field elevation'), color: '#4cc9f0' }],
        marks: [{ x: p.oat, y: DA, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الارتفاع الكثافي هو الرقم اللي بيهم الطائرة، مش ارتفاع المطار. يوم حار على مطار مرتفع بيسلّمك مسافة إقلاع أطول ومعدّل صعود أقل.',
    'Density altitude is the number the aircraft cares about, not field elevation. A hot day at a high field hands you a longer roll and a weaker climb.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, density altitude', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
