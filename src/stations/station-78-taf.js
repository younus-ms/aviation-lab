/* ---- station-78-taf.js ----
   المحطة 78: قراءة TAF. توقّع بيتغيّر مع الوقت. */
LAB.define({
  num: 78, cat: 'wx',
  title: LAB.T('قراءة TAF', 'Decoding a TAF'),
  sub: LAB.T('TEMPO وBECMG مش نفس الحاجة', 'TEMPO and BECMG are not the same thing'),
  idea: LAB.T('TAF بيتوقّع الطقس لفترة. TEMPO يعني تغيّر مؤقت، BECMG يعني تغيّر دائم في الفترة.',
    'A TAF forecasts the weather for a period. TEMPO is a temporary change; BECMG is a permanent change within the period.'),
  fact: LAB.T('الرؤية والسحاب بيحددوا فئة الطقس: VFR (أكبر من 5 ميل وسحاب فوق 3000)، MVFR، IFR، LIFR. الـTAF بيغطي عادة 24–30 ساعة.',
    'Visibility and ceiling set the category: VFR (over 5 SM and ceiling above 3,000), MVFR, IFR, LIFR. A TAF covers 24–30 hours typically.'),
  formula: 'category = f(visibility, ceiling)',
  params: [LAB.pv('vis', 'الرؤية', 'Visibility', 'SM', 0.5, 10, 0.5, 6), LAB.pv('ceil', 'السقف', 'Ceiling', 'ft', 200, 5000, 100, 2500),
    LAB.pv('wind', 'الريح', 'Wind', 'kt', 0, 35, 1, 12)],
  compute: function (p) {
    var cat = p.vis >= 5 && p.ceil > 3000 ? 'VFR' : p.vis >= 3 && p.ceil > 1000 ? 'MVFR' : p.vis >= 1 && p.ceil > 500 ? 'IFR' : 'LIFR';
    var pts = []; for (var v = 0.5; v <= 10; v += 0.5) pts.push([v, v >= 5 ? 3000 : v >= 3 ? 1000 : 500]);
    return {
      metrics: [LAB.m('الفئة', 'Category', cat, null, 0, cat === 'VFR' ? 'ok' : cat === 'MVFR' ? 'warn' : 'bad'),
        LAB.m('الرؤية', 'Visibility', p.vis, 'SM', 1), LAB.m('السقف', 'Ceiling', p.ceil, 'ft', 0),
        LAB.m('صلاحية الاقتراب البصري', 'Visual approach', LAB.t(p.vis >= 5 && p.ceil > 3000 ? 'ممكن' : 'مش ممكن', p.vis >= 5 && p.ceil > 3000 ? 'possible' : 'not possible'), null, 0, p.vis >= 5 ? 'ok' : 'bad'),
        LAB.m('احتياطي الوقود للبديل', 'Alternate fuel needed', p.vis < 5 || p.ceil < 3000 ? LAB.t('مطلوب', 'required') : LAB.t('غير مطلوب', 'not required'), null, 0, 'info')]
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 640, 240), x0 = 50, w = 550;
    var cats = ['VFR', 'MVFR', 'IFR', 'LIFR'], cols = { VFR: '#43d9a3', MVFR: '#4cc9f0', IFR: '#f7b955', LIFR: '#ef6461' };
    for (var h = 0; h <= 24; h++) {
      var c = h < 6 ? 'MVFR' : h < 12 ? 'VFR' : h < 16 ? 'IFR' : h < 20 ? 'MVFR' : 'VFR';
      S.rect(x0 + h / 24 * w, 60, w / 24 - 1, 60, { fill: cols[c], opacity: 0.35 });
      if (h % 3 === 0) S.text(x0 + h / 24 * w, 140, String(h).padStart(2, '0'), { anchor: 'middle', size: 9.5, fill: '#7d90a8', mono: 1 });
    }
    cats.forEach(function (c, i) { S.rect(x0, 170 + i * 16, 12, 10, { fill: cols[c], opacity: 0.6 }); S.text(x0 + 18, 179 + i * 16, c, { size: 10, fill: '#8ea3bb', mono: 1 }); });
    S.text(x0, 48, LAB.t('توقّع 24 ساعة (TEMPO وBECMG)', '24-hour forecast (TEMPO and BECMG)'), { size: 10.5, fill: '#93a7bf' });
    S.text(320, 232, LAB.t('الفئة الحالية', 'current category') + ': ' + o.metrics[0].value, { anchor: 'middle', size: 11, fill: cols[o.metrics[0].value] || '#93a7bf', mono: 1 });
  },
  takeaway: LAB.T('TAF توقّع مش وعد: TEMPO معناه إن الفترة ممكن تكون وحشة، والتخطيط لازم يغطي الاحتمال ده.',
    'A TAF is a forecast not a promise: TEMPO means the period can be bad, and planning has to cover that case.'),
  sources: [{ label: 'NOAA — TAF decoding', url: 'https://aviationweather.gov/' }]
});
