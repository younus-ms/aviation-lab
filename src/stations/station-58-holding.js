/* ---- station-58-holding.js ----
   المحطة 58: نمط الانتظار. ريح بتزحّ الرحلات، والتوقيت بيتعدّل. */
LAB.define({
  num: 58, cat: 'nav',
  title: LAB.T('نمط الانتظار والريح', 'The holding pattern and wind'),
  sub: LAB.T('الريح بتقصّر رحلة وبتطوّل التانية', 'wind shortens one leg and lengthens the other'),
  idea: LAB.T('في الانتظار الريح بتخلّي الرحلة الخارجية أطول والداخلية أقصر، والتوقيت بيتعدّل عشان اللفة تفضل 4 دقايق.',
    'In a hold the wind stretches the outbound leg and shortens the inbound. The timing is adjusted so the pattern stays four minutes.'),
  fact: LAB.T('زمن الرحلة الخارجية المعدّل ≈ `t_out = t_std·GS_in/GS_out`، وزاوية التصحيح `WCA = asin(Ws·sin Δ/TAS)`.',
    'Adjusted outbound time ≈ `t_out = t_std·GS_in/GS_out`, and drift correction `WCA = asin(Ws·sin Δ/TAS)`.'),
  formula: 't_out = t_std·GS_in/GS_out        WCA = asin(Ws·sin Δ / TAS)',
  params: [LAB.pv('crs', 'المسار الداخلي', 'Inbound course', '°', 0, 359, 1, 180), LAB.pv('tas', 'السرعة الحقيقية', 'True airspeed', 'kt', 90, 250, 5, 150),
    LAB.pv('wd', 'اتجاه الريح (من)', 'Wind from', '°', 0, 359, 1, 270), LAB.pv('ws', 'سرعة الريح', 'Wind speed', 'kt', 0, 60, 1, 25)],
  compute: function (p) {
    var outCrs = (p.crs + 180) % 360;
    function gs(c) { var d = LAB.rad(p.wd - c); return p.tas * Math.cos(Math.asin(LAB.clamp(Math.sin(d) * p.ws / p.tas, -0.99, 0.99))) - p.ws * Math.cos(d); }
    var gsIn = gs(p.crs), gsOut = gs(outCrs), tOut = 60 * gsIn / Math.max(30, gsOut);
    var wcaOut = LAB.deg(Math.asin(LAB.clamp(Math.sin(LAB.rad(p.wd - outCrs)) * p.ws / p.tas, -0.99, 0.99)));
    return {
      metrics: [LAB.m('GS الداخلية', 'Inbound GS', gsIn, 'kt', 0), LAB.m('GS الخارجية', 'Outbound GS', gsOut, 'kt', 0, 'warn'),
        LAB.m('زمن الرحلة الخارجية', 'Outbound time', tOut, 's', 0, 'info'), LAB.m('تصحيح الاتجاه', 'Drift correction', wcaOut, '°', 1),
        LAB.m('زمن اللفة الكلي', 'Total pattern time', tOut + 60 + 50, 's', 0)],
      note: LAB.T('الزمن القياسي للرحلة الخارجية دقيقة واحدة، والتصحيح بيخلّي اللفة الكلية 4 دقايق.', 'The standard outbound leg is one minute, and the correction keeps the whole pattern at four minutes.')
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 620, 340), cx = 310, cy = 170, w = 260, h = 110;
    S.path('M' + (cx - w / 2) + ' ' + cy + ' h' + w + ' a' + (h / 2) + ' ' + (h / 2) + ' 0 0 0 0 -' + h + ' h-' + w + ' a' + (h / 2) + ' ' + (h / 2) + ' 0 0 0 0 ' + h + ' z',
      { color: '#43d9a3', w: 2.4, dash: '7 5' });
    S.arrow(cx - w / 2, cy, cx - w / 2 + 40, cy, { color: '#43d9a3', w: 2, head: 7 });
    S.text(cx, cy - h / 2 - 12, LAB.t('الداخلية', 'inbound') + ' ' + p.crs + '°  ' + LAB.fmt(o.metrics[0].value, 0) + ' kt', { anchor: 'middle', size: 11, fill: '#43d9a3' });
    S.text(cx, cy + h / 2 + 22, LAB.t('الخارجية', 'outbound') + '  ' + LAB.fmt(o.metrics[1].value, 0) + ' kt  ·  ' + LAB.fmt(o.metrics[2].value, 0) + ' s', { anchor: 'middle', size: 11, fill: '#f7b955' });
    S.arrow(cx + 40, cy - h / 2 - 30, cx + 40 + p.ws * 2, cy - h / 2 - 30, { color: '#4cc9f0', w: 2, head: 7 });
    S.text(cx + 44 + p.ws * 2, cy - h / 2 - 34, LAB.t('الريح', 'wind') + ' ' + p.ws, { size: 10.5, fill: '#4cc9f0' });
  },
  takeaway: LAB.T('الانتظار مش دايرة ثابتة: الريح بتغيّر شكلها وزمنها، والتصحيح بيحافظ على المسار والزمن. اللفة الصح بتفضل 4 دقايق.',
    'A hold is not a fixed circle: wind changes its shape and timing, and the correction holds track and time. A correct pattern stays four minutes.'),
  sources: [{ label: 'FAA — Instrument Flying Handbook, holding', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/instrument_flying_handbook' }]
});
