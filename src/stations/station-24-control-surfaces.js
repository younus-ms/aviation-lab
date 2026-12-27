/* ---- station-24-control-surfaces.js ----
   المحطة 24: أسطح التحكّم. كل سطح بيدوّر الطائرة حول محور. */
LAB.define({
  num: 24, cat: 'stab',
  title: LAB.T('أسطح التحكّم ومحاورها', 'Control surfaces and their axes'),
  sub: LAB.T('مصعد، جنيح، دفة — وثلاث محاور', 'elevator, aileron, rudder — and three axes'),
  idea: LAB.T('حرّك كل سطح لوحده: المصعد بيلفّ حول المحور العرضي، الجنيح حول الطولي، والدفة حول الرأسي. الفرق بينهم هو المحور اللي بيتحرّك.',
    'Move each surface alone: the elevator rotates about the lateral axis, the aileron the longitudinal, the rudder the vertical. The axis is the difference.'),
  fact: LAB.T('العزم = المشتق × زاوية الانحراف: `C_m = C_mδe·δe`، `C_l = C_lδa·δa`، `C_n = C_nδr·δr`. كل السطوح بتشتغل بتغيير توزيع الضغط.',
    'Moment = derivative × deflection: `C_m = C_mδe·δe`, `C_l = C_lδa·δa`, `C_n = C_nδr·δr`. Every surface works by changing the pressure distribution.'),
  formula: 'C_m = C_mδe·δe        C_l = C_lδa·δa        C_n = C_nδr·δr',
  params: [LAB.pv('de', 'المصعد', 'Elevator', '°', -20, 20, 1, 0), LAB.pv('da', 'الجنيح', 'Aileron', '°', -20, 20, 1, 0),
    LAB.pv('dr', 'الدفة', 'Rudder', '°', -20, 20, 1, 0)],
  compute: function (p) {
    var Cm = -0.028 * p.de, Cl = 0.0032 * p.da, Cn = -0.0022 * p.dr;
    return {
      metrics: [LAB.m('عزم الميل C_m', 'Pitch moment C_m', Cm, null, 4, p.de ? 'warn' : null),
        LAB.m('عزم اللف C_l', 'Roll moment C_l', Cl, null, 4, p.da ? 'warn' : null),
        LAB.m('عزم الانعراج C_n', 'Yaw moment C_n', Cn, null, 4, p.dr ? 'warn' : null),
        LAB.m('الميل (تقريبي)', 'Pitch (approx.)', -p.de * 0.6, '°', 1), LAB.m('اللف (تقريبي)', 'Roll (approx.)', p.da * 1.4, '°/s', 1)],
      note: LAB.T('كل سطح بيعمل عزمه، والعزم بيتحوّل معدّل دوران مع التخميد — الأرقام هنا معاملات مش معدلات نهائية.', 'Each surface makes its moment; the moment becomes a rate against damping. The figures are coefficients, not final rates.')
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 660, 330), cx = 330, cy = 165;
    S.path('M' + (cx - 190) + ' ' + cy + ' l40 -6 h300 l30 6 -30 6 h-300 z', { fill: '#16293c', color: '#3d5a75', w: 1.4 });
    S.path('M' + (cx - 20) + ' ' + cy + ' l-50 -90 h34 l60 90 z', { fill: '#1b3348', color: '#3d5a75', w: 1 });
    S.path('M' + (cx - 20) + ' ' + cy + ' l-50 90 h34 l60 -90 z', { fill: '#1b3348', color: '#3d5a75', w: 1 });
    var ex = cx - 190 + 22, ey = cy;
    S.line(ex, ey - 7, ex - p.de * 0.6, ey - 7, { color: '#f7b955', w: 2 });
    S.line(ex, ey + 7, ex - p.de * 0.6, ey + 7, { color: '#f7b955', w: 2 });
    S.text(cx, cy - 120, LAB.t('المصعد', 'elevator') + ' δe = ' + LAB.fmt(p.de, 0) + '°', { anchor: 'middle', size: 11, fill: '#f7b955' });
    S.line(cx - 60, cy - 60, cx - 60 + p.da * 0.7, cy - 60, { color: '#43d9a3', w: 2 });
    S.line(cx - 60, cy + 60, cx - 60 - p.da * 0.7, cy + 60, { color: '#43d9a3', w: 2 });
    S.text(cx, cy + 130, LAB.t('الجنيح', 'aileron') + ' δa = ' + LAB.fmt(p.da, 0) + '°', { anchor: 'middle', size: 11, fill: '#43d9a3' });
    S.line(cx + 175, cy - 14, cx + 175 + p.dr * 0.5, cy - 14, { color: '#4cc9f0', w: 2 });
    S.text(cx + 120, cy - 34, LAB.t('الدفة', 'rudder') + ' δr = ' + LAB.fmt(p.dr, 0) + '°', { size: 11, fill: '#4cc9f0' });
    S.arrow(cx - 150, cy - 40, cx - 60, cy - 40, { color: '#ef6461', w: 1.6, dash: '4 4' });
    S.text(cx - 150, cy - 48, LAB.t('محور عرضي (ميل)', 'lateral axis (pitch)'), { size: 9.5, fill: '#ef6461' });
  },
  takeaway: LAB.T('كل سطح بيعمل عزمه، والعزم بيتحوّل معدّل دوران. علشان كده الأسطح بتتفاعل: لفّة بجنيح من غير دفة بتعمل انعراج عكسي.',
    'Every surface makes its moment, and the moment becomes a rate. That is why the surfaces interact: aileron alone produces adverse yaw.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, flight controls', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
