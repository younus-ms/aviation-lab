/* ---- station-79-jet-stream.js ----
   المحطة 79: التيار النفّاث. فرق الحرارة بيصنع ريح قوية. */
LAB.define({
  num: 79, cat: 'wx',
  title: LAB.T('التيار النفّاث', 'The jet stream'),
  sub: LAB.T('الريح الحرارية من فرق الحرارة', 'thermal wind from the temperature gradient'),
  idea: LAB.T('الفرق الكبير في الحرارة بين الشمال والجنوب بيعمل ريح قوية على ارتفاع عالي. الطيران معاها بيكسب ساعات.',
    'The big temperature difference between north and south builds a strong high-altitude wind. Flying with it buys hours.'),
  fact: LAB.T('الريح الحرارية `V_T = (R/(f))·(ΔT/Δn)·ln(p1/p2)`. في العروض الوسطى بتوصل 100–200 عقدة على 30–40 ألف قدم.',
    'Thermal wind `V_T = (R/f)·(ΔT/Δn)·ln(p1/p2)`. At mid latitudes it reaches 100–200 kt at 30,000–40,000 ft.'),
  formula: 'V_T = (R/f)·(ΔT/Δn)·ln(p1/p2)        f = 2Ω·sin φ',
  params: [LAB.pv('dt', 'فرق الحرارة', 'Temperature difference', '°C', 2, 25, 0.5, 12), LAB.pv('dn', 'المسافة بينهم', 'Distance', 'km', 200, 2000, 50, 800),
    LAB.pv('lat', 'خط العرض', 'Latitude', '°', 20, 65, 1, 40), LAB.pv('dist', 'مسافة الرحلة', 'Route distance', 'NM', 500, 5000, 100, 3000)],
  compute: function (p) {
    var f = 2 * 7.292e-5 * Math.sin(LAB.rad(p.lat)), dTdn = p.dt / (p.dn * 1000);
    var vt = Math.abs(287.05 / f * dTdn * Math.log(30000 / 20000)), kt = vt / LAB.C.kt;
    var gain = kt * p.dist / kt * 0 + (kt - 50) * p.dist / Math.max(1, (kt + 300)) / 60;
    return {
      metrics: [LAB.m('الريح الحرارية', 'Thermal wind', kt, 'kt', 0, kt > 100 ? 'warn' : 'ok'), LAB.m('معامل كوريوليس f', 'Coriolis f', f * 1e4, '×10⁻⁴', 2),
        LAB.m('التوفير في الرحلة', 'Time saved on the route', Math.max(0, gain), 'h', 1, 'ok'),
        LAB.m('الخسارة عكسها', 'Penalty the other way', Math.max(0, gain * 1.2), 'h', 1, 'warn'),
        LAB.m('الارتفاع النموذجي', 'Typical level', 34000, 'ft', 0, 'info')],
      note: LAB.T('التيار بيتحرّك مع الفصول، والتخطيط بيستخدم خرائط ريح حديثة مش متوسطات.', 'The stream moves with the seasons, and planning uses current wind charts, not averages.')
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 620, 300);
    S.rect(40, 40, 540, 60, { fill: '#101a28', color: '#22344b' });
    S.text(50, 36, LAB.t('شمال بارد', 'cold north'), { size: 10.5, fill: '#6ea8fe' });
    S.text(530, 36, LAB.t('جنوب دافئ', 'warm south'), { anchor: 'end', size: 10.5, fill: '#f79d65' });
    for (var i = 0; i < 6; i++) {
      var y = 50 + i * 8;
      S.arrow(60, y, 60 + 40 + i * 12, y, { color: '#43d9a3', w: 1.8, head: 6 });
    }
    S.text(320, 130, LAB.t('الريح بتزيد مع فرق الحرارة', 'wind grows with the temperature gradient'), { anchor: 'middle', size: 11, fill: '#93a7bf' });
    S.rect(40, 160, 540, 100, { fill: '#0a1420', color: '#22344b' });
    S.text(50, 152, LAB.t('مقطع عرضي: التيار فوق الحد الفاصل', 'cross-section: the jet above the front'), { size: 10.5, fill: '#8ea3bb' });
    S.path('M40 240 q270 -80 540 -10', { color: '#6ea8fe', w: 1.6, dash: '5 4' });
    S.text(320, 285, LAB.fmt(o.metrics[0].value, 0) + ' kt', { anchor: 'middle', size: 14, fill: '#43d9a3', mono: 1, weight: 700 });
  },
  takeaway: LAB.T('التيار النفّاث بيوفّر ساعات في اتجاه وبيضيّعها في العكس. التخطيط الصح بيختار المسار على حسب الريح مش المسافة.',
    'The jet saves hours one way and costs them the other. Good planning chooses the route by wind, not by distance.'),
  sources: [{ label: 'NOAA/NWS — jet stream', url: 'https://www.weather.gov/' }]
});
