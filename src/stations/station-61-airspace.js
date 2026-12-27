/* ---- station-61-airspace.js ----
   المحطة 61: فئات المجال الجوي. كل فئة ليها شروط دخول وطقس. */
LAB.define({
  num: 61, cat: 'atc',
  title: LAB.T('فئات المجال الجوي A–G', 'Airspace classes A–G'),
  sub: LAB.T('كل فئة ليها إذن ومعدات وحدود طقس', 'each class has a clearance, equipment and weather limit'),
  idea: LAB.T('اختار الفئة والارتفاع: شوف إيه المطلوب للدخول، وإيه حدود الرؤية والسحاب.',
    'Pick a class and an altitude: see what entry needs and what the visibility and cloud limits are.'),
  fact: LAB.T('A فوق 18 ألف (IFR فقط)، B وC وD مضبوطة بمعدات وإذن، E مضبوطة جزئيًا، G غير مضبوطة. الحدود بتتغيّر مع الارتفاع والفئة.',
    'A above 18,000 (IFR only), B/C/D controlled with equipment and clearance, E partly controlled, G uncontrolled. Limits change with altitude and class.'),
  formula: 'VMC: visibility & cloud distance per class (ICAO Annex 2 / 14 CFR 91.155)',
  params: [LAB.sel('cls', 'الفئة', 'Class', [['A', 'A', 'A'], ['B', 'B', 'B'], ['C', 'C', 'C'], ['D', 'D', 'D'], ['E', 'E', 'E'], ['G', 'G', 'G']]),
    LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 500, 20000, 500, 3500)],
  compute: function (p) {
    var T = { A: [0, 0, 'IFR فقط', 'IFR only', 'إذن + IFR', 'clearance + IFR'], B: [3, 1, '3 SM', '3 SM', 'إذن', 'clearance'],
      C: [3, 1, '3 SM', '3 SM', 'إذن + راديو', 'clearance + radio'], D: [3, 1, '3 SM', '3 SM', 'راديو', 'radio'],
      E: [3, 1, '3 SM', '3 SM', 'لا شيء (IFR يحتاج)', 'none (IFR needs)'], G: [1, 0.5, '1 SM', '1 SM', 'لا شيء', 'none'] };
    var r = T[p.cls] || T.G, below10 = p.alt < 10000;
    return {
      metrics: [LAB.m('الرؤية المطلوبة', 'Required visibility', p.cls === 'A' ? LAB.t('غير مطبق (IFR)', 'n/a (IFR)') : r[0], p.cls === 'A' ? '' : 'SM', 0, 'ok'),
        LAB.m('مسافة السحاب', 'Cloud distance', p.cls === 'A' ? LAB.t('غير مطبق', 'n/a') : r[1], p.cls === 'A' ? '' : 'SM', 1),
        LAB.m('الدخول', 'Entry', LAB.t(r[4], r[5]), null, 0, 'info'),
        LAB.m('نوع المجال', 'Control', LAB.t(p.cls === 'G' ? 'غير مضبوط' : 'مضبوط', p.cls === 'G' ? 'uncontrolled' : 'controlled'), null, 0, 'info'),
        LAB.m('الارتفاع', 'Altitude', p.alt, 'ft', 0)],
      note: LAB.T('الحدود دي للطيران البصري (VMC)؛ في IFR المتطلبات بتتغيّر والفصل بيبقى على المراقبة.', 'These are visual-flight limits; under IFR the requirements change and separation is the controller’s.')
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 640, 340), x0 = 70, x1 = 560, y0 = 30, y1 = 310;
    var bands = [['G', 0, 1200], ['E', 1200, 4000], ['D', 4000, 7000], ['C', 7000, 10000], ['B', 10000, 14000], ['A', 14000, 20000]];
    bands.forEach(function (b) {
      var yA = y1 - (b[1] / 20000) * (y1 - y0), yB = y1 - (b[2] / 20000) * (y1 - y0);
      var on = b[0] === p.cls;
      S.rect(x0, yB, x1 - x0, yA - yB, { fill: on ? 'rgba(67,217,163,.16)' : '#0c1622', color: on ? '#43d9a3' : '#22344b' });
      S.text(x0 + 14, (yA + yB) / 2 + 5, 'Class ' + b[0], { size: 12, fill: on ? '#43d9a3' : '#8ea3bb', mono: 1, weight: 600 });
      S.text(x0 + 110, (yA + yB) / 2 + 5, LAB.t(b[0] === 'A' ? 'IFR فقط' : b[0] === 'G' ? 'غير مضبوط' : 'مضبوط', b[0] === 'A' ? 'IFR only' : b[0] === 'G' ? 'uncontrolled' : 'controlled'), { size: 10.5, fill: '#68798f' });
    });
    for (var a = 0; a <= 20000; a += 2000) {
      var y = y1 - a / 20000 * (y1 - y0);
      S.text(x0 - 8, y + 3.5, LAB.fmt(a, 0), { anchor: 'end', size: 9.5, fill: '#7d90a8', mono: 1 });
    }
    var yy = y1 - p.alt / 20000 * (y1 - y0);
    S.line(x0, yy, x1, yy, { color: '#f7b955', w: 2, dash: '6 4' });
    S.text(x1 - 6, yy - 6, LAB.fmt(p.alt, 0) + ' ft', { anchor: 'end', size: 10.5, fill: '#f7b955', mono: 1 });
    S.text(320, 332, LAB.t('مقطع رأسي للمجال الجوي', 'vertical airspace profile'), { anchor: 'middle', size: 10.5, fill: '#68798f' });
  },
  takeaway: LAB.T('الفئة مش علامة على الخريطة: هي مجموعة شروط إذن ومعدات وطقس. الدخول بدون الشرط مخالفة حتى لو المسار آمن.',
    'A class is not a mark on the chart: it is a set of clearance, equipment and weather conditions. Entering without them is a violation even if the path is safe.'),
  sources: [{ label: 'ICAO Annex 2 — Rules of the Air', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=7900' }]
});
