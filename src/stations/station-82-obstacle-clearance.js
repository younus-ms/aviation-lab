/* ---- station-82-obstacle-clearance.js ----
   المحطة 82: خلوص العوائق. مسار الاقتراب لازم يعدّي فوق العائق. */
LAB.define({
  num: 82, cat: 'ops',
  title: LAB.T('خلوص العوائق', 'Obstacle clearance'),
  sub: LAB.T('ارتفاع العائق + هامش = OCH', 'obstacle height plus margin = OCH'),
  idea: LAB.T('عائق على 300 متر من العتبة وارتفاعه 20 متر: مسار 3° بيدّي ارتفاع 15.7 متر عنده — يعني مش كفاية.',
    'An obstacle 300 m from the threshold and 20 m high: a 3° path gives 15.7 m there, which is not enough.'),
  fact: LAB.T('`h = d·tan θ`، والـOCH هو أدنى ارتفاع فوق العائق (عادة 50 قدم للاقتراب الدقيق). العتبة المتزحلقة بتزوّد الهامش.',
    '`h = d·tan θ`, and OCH is the minimum height over the obstacle (usually 50 ft for precision approaches). A displaced threshold adds margin.'),
  formula: 'h = d·tan θ        required = obstacle + OCH',
  params: [LAB.pv('d', 'مسافة العائق', 'Obstacle distance', 'm', 100, 2000, 25, 300), LAB.pv('obs', 'ارتفاع العائق', 'Obstacle height', 'm', 0, 60, 1, 20),
    LAB.pv('gs', 'زاوية المسار', 'Path angle', '°', 2.5, 4.5, 0.1, 3), LAB.pv('och', 'الهامش المطلوب', 'Required OCH', 'ft', 25, 100, 5, 50)],
  compute: function (p) {
    var h = p.d * Math.tan(LAB.rad(p.gs)), req = p.obs + p.och * 0.3048, margin = h - req;
    var pts = []; for (var d = 100; d <= 2000; d += 25) pts.push([d, d * Math.tan(LAB.rad(p.gs))]);
    return {
      metrics: [LAB.m('الارتفاع على المسار', 'Height on path', h, 'm', 1), LAB.m('المطلوب', 'Required', req, 'm', 1),
        LAB.m('الهامش', 'Margin', margin, 'm', 1, margin < 0 ? 'bad' : margin < 5 ? 'warn' : 'ok'),
        LAB.m('الحالة', 'Status', LAB.t(margin < 0 ? 'غير كافي' : 'كافي', margin < 0 ? 'not sufficient' : 'sufficient'), null, 0, margin < 0 ? 'bad' : 'ok'),
        LAB.m('زاوية لازمة', 'Angle needed', LAB.deg(Math.atan(req / p.d)), '°', 2, 'info')],
      chart: { x: LAB.ax('مسافة العائق', 'Obstacle distance', 'm', 100, 2000), y: LAB.ax('الارتفاع', 'Height', 'm', 0, 100),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('مسار الاقتراب', 'approach path') }],
        hlines: [{ y: req, label: LAB.T('المطلوب', 'required'), color: '#ef6461' }],
        marks: [{ x: p.d, y: h, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الخلوص مش رفاهية: مسار الاقتراب لازم يضمن مسافة فوق العائق عند كل نقطة. لو المسار مش كافي، لازم زاوية أعلى أو عتبة متزحلقة.',
    'Clearance is not a nicety: the approach path must clear the obstacle at every point. If it does not, you need a steeper angle or a displaced threshold.'),
  sources: [{ label: 'ICAO Doc 8168 — PANS-OPS, obstacle clearance', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=8168' }]
});
