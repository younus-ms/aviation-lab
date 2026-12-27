/* ---- station-64-radar-vectors.js ----
   المحطة 64: التوجيه الراداري. زاوية التقاطع ونصف القطر بيحددوا المسافة. */
LAB.define({
  num: 64, cat: 'atc',
  title: LAB.T('التوجيه الراداري والتقاطع', 'Radar vectors and interception'),
  sub: LAB.T('زاوية التقاطع الكبيرة بتقرّب أسرع', 'a steep intercept closes faster'),
  idea: LAB.T('المراقب بيعطيك اتجاه 30° أو 90° عن المسار. الزاوية الكبيرة بتوصلك أسرع بس بتحتاج مسافة أكبر للتصحيح.',
    'The controller gives a heading 30° or 90° off track. A steep angle gets you there faster but needs more distance to correct.'),
  fact: LAB.T('المسافة للالتقاط ≈ `d = R·(1 − cos θ)/sin θ`، ونصف القطر `R = V²/(g·tan φ)`. التوجيه بيستغل المساحة المتاحة.',
    'Distance to intercept ≈ `d = R·(1 − cos θ)/sin θ`, with turn radius `R = V²/(g·tan φ)`. Vectors use the space available.'),
  formula: 'R = V²/(g·tan φ)        intercept distance ≈ R·(1 − cos θ)/sin θ',
  params: [LAB.pv('v', 'السرعة', 'Speed', 'kt', 120, 300, 5, 180), LAB.pv('ang', 'زاوية التقاطع', 'Intercept angle', '°', 10, 90, 5, 30),
    LAB.pv('bank', 'البنك المستخدم', 'Bank used', '°', 15, 30, 1, 25)],
  compute: function (p) {
    var V = p.v * LAB.C.kt, R = V * V / (LAB.C.g * Math.tan(LAB.rad(p.bank))), th = LAB.rad(p.ang);
    var d = R * (1 - Math.cos(th)) / Math.sin(th), t = d / V;
    return {
      metrics: [LAB.m('نصف القطر', 'Turn radius', R / 1852, 'NM', 2), LAB.m('مسافة الالتقاط', 'Intercept distance', d / 1852, 'NM', 2),
        LAB.m('الزمن', 'Time', t, 's', 0), LAB.m('التقدّم', 'Lead required', d / 1852 * Math.sin(th), 'NM', 2, 'info'),
        LAB.m('عرض المسار', 'Track width covered', d / 1852 * (1 - Math.cos(th)), 'NM', 2)],
      chart: { kind: 'bars', w: 600, h: 280, unit: 'NM',
        cats: [{ label: { ar: 'نصف القطر', en: 'radius' }, val: R / 1852, color: '#4cc9f0' }, { label: { ar: 'مسافة الالتقاط', en: 'intercept' }, val: d / 1852, color: '#f7b955' }] }
    };
  },
  takeaway: LAB.T('التوجيه بزاوية كبيرة بيوصل أسرع لكنه بيستهلك مساحة. المراقب بيختار الزاوية على حسب المساحة المتاحة والطائرات التانية.',
    'A steep vector arrives faster but eats space. The controller picks the angle from the airspace available and the traffic around.'),
  sources: [{ label: 'ICAO Doc 4444 — radar vectors', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=4444' }]
});
