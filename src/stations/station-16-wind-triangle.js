/* ---- station-16-wind-triangle.js ----
   المحطة 16: مثلث الريح. المسار المطلوب، والريح، والاتجاه اللي لازم تطير بيه. */
LAB.define({
  num: 16, cat: 'perf',
  title: LAB.T('مثلث الريح', 'The wind triangle'),
  sub: LAB.T('الاتجاه والسرعة الأرضية من مسار وريح', 'heading and ground speed from course and wind'),
  idea: LAB.T('عايز تطير مسار 090 والريح جاية من الشمال: لازم توجّه الطائرة ناحية الريح بزاوية انحراف، والسرعة الأرضية هتقل.',
    'You want a 090 track and the wind comes from the north: point the aircraft into it by a drift angle, and ground speed drops.'),
  fact: LAB.T('`WCA = asin( (W_s·sin(W_d − C)) / TAS )`، و`GS = TAS·cos(WCA) − W_s·cos(W_d − C)`. الاتجاه المطلوب = المسار + الانحراف.',
    '`WCA = asin( (W_s·sin(W_d − C)) / TAS )` and `GS = TAS·cos(WCA) − W_s·cos(W_d − C)`. Heading = course + drift.'),
  formula: 'WCA = asin(Ws·sin(Wd − C)/TAS)        GS = TAS·cos(WCA) − Ws·cos(Wd − C)        H = C + WCA',
  params: [LAB.pv('crs', 'المسار المطلوب', 'Course', '°', 0, 359, 1, 90), LAB.pv('tas', 'السرعة الحقيقية', 'True airspeed', 'kt', 60, 300, 2, 120),
    LAB.pv('wd', 'اتجاه الريح (من)', 'Wind direction (from)', '°', 0, 359, 1, 360), LAB.pv('ws', 'سرعة الريح', 'Wind speed', 'kt', 0, 60, 1, 25)],
  compute: function (p) {
    var d = LAB.rad(p.wd - p.crs), wca = Math.asin(LAB.clamp(Math.sin(d) * p.ws / p.tas, -0.99, 0.99));
    var gs = p.tas * Math.cos(wca) - p.ws * Math.cos(d), hdg = ((p.crs + LAB.deg(wca)) % 360 + 360) % 360;
    var xw = p.ws * Math.sin(d), tw = 100 / gs * 60;
    return {
      wca: LAB.deg(wca), gs: gs, hdg: hdg,
      metrics: [LAB.m('زاوية الانحراف', 'Drift (WCA)', LAB.deg(wca), '°', 1, Math.abs(LAB.deg(wca)) > 15 ? 'warn' : 'ok'),
        LAB.m('الاتجاه المطلوب', 'Heading to fly', hdg, '°', 0, 'info'), LAB.m('السرعة الأرضية', 'Ground speed', gs, 'kt', 0),
        LAB.m('مكوّن الريح الجانبي', 'Crosswind component', Math.abs(xw), 'kt', 0, Math.abs(xw) > 20 ? 'warn' : null),
        LAB.m('زمن 100 ميل', 'Time for 100 NM', tw, 'min', 0)],
      note: LAB.T('الانحراف لليمين يعني الاتجاه أكبر من المسار (والعكس بالعكس).', 'Positive drift means the heading is greater than the course (and the reverse).')
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 640, 330), cx = 320, cy = 250, sc = 1.7;
    var crsA = LAB.rad(p.crs - 90), hdgA = LAB.rad(o.hdg - 90);
    var windTo = LAB.rad(p.wd + 180 - 90);
    var gx = cx + Math.cos(crsA) * o.gs * sc, gy = cy + Math.sin(crsA) * o.gs * sc;
    var hx = cx + Math.cos(hdgA) * p.tas * sc, hy = cy + Math.sin(hdgA) * p.tas * sc;
    S.arrow(cx, cy, gx, gy, { color: '#43d9a3', w: 3, head: 10 });
    S.text(gx + 8, gy - 6, LAB.t('المسار', 'track') + ' ' + p.crs + '°  ' + LAB.fmt(o.gs, 0) + ' kt', { size: 11, fill: '#43d9a3', mono: 1 });
    S.arrow(cx, cy, hx, hy, { color: '#4cc9f0', w: 2.4, dash: '7 5', head: 9 });
    S.text(hx + 8, hy + 12, LAB.t('الاتجاه', 'heading') + ' ' + LAB.fmt(o.hdg, 0) + '°  ' + p.tas + ' kt', { size: 11, fill: '#4cc9f0', mono: 1 });
    S.arrow(gx, gy, gx + Math.cos(windTo) * p.ws * sc, gy + Math.sin(windTo) * p.ws * sc, { color: '#f7b955', w: 2.4, head: 8 });
    S.text(gx + Math.cos(windTo) * p.ws * sc + 8, gy + Math.sin(windTo) * p.ws * sc, LAB.t('الريح', 'wind') + ' ' + p.ws + ' kt', { size: 11, fill: '#f7b955', mono: 1 });
    S.circle(cx, cy, 4, { fill: '#e9f0f9' });
    S.text(320, 314, LAB.t('السهم الأخضر المسار، والأزرق الاتجاه، والأصفر الريح', 'green is the track, blue the heading, amber the wind'), { anchor: 'middle', size: 10.5, fill: '#68798f' });
  },
  takeaway: LAB.T('الاتجاه مش المسار: الفرق بينهم هو الانحراف. والسرعة اللي بتوصل بيها مش السرعة اللي على العدّاد، لأن الريح بتزيد أو تنقص.',
    'Heading is not track: drift is the difference. And the speed you make good is not the speed on the gauge, because wind adds or subtracts.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, navigation', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
