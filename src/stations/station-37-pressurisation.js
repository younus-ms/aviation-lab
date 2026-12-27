/* ---- station-37-pressurisation.js ----
   المحطة 37: الضغط والأكسجين. فرق الضغط هو اللي بيحدد هيكل الطائرة. */
LAB.define({
  num: 37, cat: 'sys',
  title: LAB.T('الضغط والأكسجين', 'Pressurisation and oxygen'),
  sub: LAB.T('كابينة على 8000 قدم وطائرة على 35000', 'cabin at 8,000 ft, aircraft at 35,000'),
  idea: LAB.T('الطائرة على 35 ألف والكابينة على 8 آلاف: الفرق ده ضغط على الهيكل، ومعدّل تغييره هو اللي بيحدد الراحة.',
    'Aircraft at 35,000 and cabin at 8,000: the difference loads the structure, and how fast it changes sets the comfort.'),
  fact: LAB.T('فرق الضغط `Δp = p_cabin − p_outside`، والقوة على الباب `F = Δp·A`. معدّل تغيير الكابينة محدود (عادة 500 قدم/دقيقة صعودًا، 300 هبوطًا).',
    'Differential `Δp = p_cabin − p_outside` and door load `F = Δp·A`. Cabin rate is limited (typically 500 ft/min up, 300 down).'),
  formula: 'Δp = p_cabin − p_outside        F = Δp·A',
  params: [LAB.pv('alt', 'ارتفاع الطائرة', 'Aircraft altitude', 'ft', 5000, 43000, 500, 35000), LAB.pv('cab', 'ارتفاع الكابينة', 'Cabin altitude', 'ft', 0, 10000, 100, 8000),
    LAB.pv('rate', 'معدّل تغيير الكابينة', 'Cabin rate', 'ft/min', 0, 1000, 50, 400)],
  compute: function (p) {
    var po = LAB.isa(p.alt).p, pc = LAB.isa(p.cab).p, dp = pc - po, psi = dp / 6894.76;
    var F = dp * 1.5, pts = [];
    for (var a = 5000; a <= 43000; a += 500) pts.push([a, (LAB.isa(p.cab).p - LAB.isa(a).p) / 6894.76]);
    return {
      metrics: [LAB.m('ضغط الكابينة', 'Cabin pressure', pc / 1000, 'kPa', 1), LAB.m('الفرق Δp', 'Differential Δp', psi, 'psi', 2, psi > 9 ? 'bad' : 'ok'),
        LAB.m('قوة على الباب', 'Load on a 1.5 m² door', F / 1000, 'kN', 1), LAB.m('الزمن للصعود', 'Time to climb cabin', (p.cab - 2000) / Math.max(50, p.rate), 'min', 1),
        LAB.m('حالة الأكسجين', 'Oxygen state', LAB.t(p.cab > 8000 ? 'مطلوب' : 'غير مطلوب', p.cab > 8000 ? 'required' : 'not required'), null, 0, p.cab > 8000 ? 'bad' : 'ok')],
      chart: { x: LAB.ax('ارتفاع الطائرة', 'Aircraft altitude', 'ft', 5000, 43000), y: LAB.ax('Δp', 'Δp', 'psi', 0, 10),
        series: [{ pts: pts, color: '#6ea8fe', w: 2.6, name: LAB.T('الفرق عند الكابينة الحالية', 'differential at this cabin') }],
        marks: [{ x: p.alt, y: psi, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الكابينة المضغوطة مش ترف: هي اللي بتخلّي 35 ألف قدم قابل للتنفّس. وفوق 8 آلاف قدم كابينة، الأكسجين مش اختياري.',
    'A pressurised cabin is not a luxury: it is what makes 35,000 ft breathable. And above an 8,000 ft cabin, oxygen is not optional.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, pressurisation', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
