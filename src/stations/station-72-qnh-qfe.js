/* ---- station-72-qnh-qfe.js ----
   المحطة 72: QNH وQFE. ضبطين لارتفاعين مختلفين. */
LAB.define({
  num: 72, cat: 'wx',
  title: LAB.T('QNH وQFE', 'QNH and QFE'),
  sub: LAB.T('ارتفاع فوق البحر ولا فوق المطار', 'height above the sea or above the field'),
  idea: LAB.T('QNH بيخلي العدّاد يقرا ارتفاع المطار على الأرض، وQFE بيخليه يقرا صفر. الخلط بينهم بيغيّر كل الأرقام.',
    'QNH makes the altimeter read field elevation on the ground; QFE makes it read zero. Mixing them changes every number.'),
  fact: LAB.T('`QFE = QNH − elevation/27` تقريبًا. الفرق بين القراءتين = ارتفاع المطار، وده اللي بيتلغي في الاقتراب لو مش منتبه.',
    '`QFE ≈ QNH − elevation/27`. The difference between the two readings is the field elevation, which disappears on approach if you are not careful.'),
  formula: 'QFE ≈ QNH − elevation·0.037 hPa/ft        Δh = elevation',
  params: [LAB.pv('qnh', 'QNH', 'QNH', 'hPa', 980, 1040, 1, 1010), LAB.pv('elev', 'ارتفاع المطار', 'Field elevation', 'ft', 0, 9000, 100, 2500),
    LAB.pv('alt', 'ارتفاعك الحالي', 'Your altitude', 'ft', 0, 12000, 100, 4000)],
  compute: function (p) {
    var qfe = p.qnh - p.elev * 0.037, onQnh = p.alt, onQfe = p.alt - p.elev;
    var pts = []; for (var e = 0; e <= 9000; e += 100) pts.push([e, p.qnh - e * 0.037]);
    return {
      metrics: [LAB.m('QFE', 'QFE', qfe, 'hPa', 1), LAB.m('القراءة على QNH', 'Reading on QNH', onQnh, 'ft', 0, 'ok'),
        LAB.m('القراءة على QFE', 'Reading on QFE', onQfe, 'ft', 0, 'warn'), LAB.m('الفرق', 'Difference', p.elev, 'ft', 0),
        LAB.m('الخلط', 'Mixing them', LAB.t('خطأ ' + LAB.fmt(p.elev, 0) + ' قدم', 'an error of ' + LAB.fmt(p.elev, 0) + ' ft'), null, 0, 'bad')],
      chart: { x: LAB.ax('ارتفاع المطار', 'Field elevation', 'ft', 0, 9000), y: LAB.ax('QFE', 'QFE', 'hPa', p.qnh - 340, p.qnh),
        series: [{ pts: pts, color: '#8ecae6', w: 2.6, name: LAB.T('QFE مع الارتفاع', 'QFE against elevation') }],
        marks: [{ x: p.elev, y: qfe, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('QNH وQFE مش اختلاف رأي: اختيار مرجع. الطيران فوق الأراضي المنخفضة بيستخدم QNH، والاقتراب في بعض الدول بيستخدم QFE.',
    'QNH and QFE are not a matter of opinion: they are different references. En-route flight uses QNH; some countries use QFE on approach.'),
  sources: [{ label: 'ICAO Doc 8168 — PANS-OPS, altimetry', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=8168' }]
});
