/* ---- station-69-sequencing.js ----
   المحطة 69: تسلسل الاقتراب. الفاصل الزمني والمسافة. */
LAB.define({
  num: 69, cat: 'atc',
  title: LAB.T('تسلسل الاقتراب', 'Approach sequencing'),
  sub: LAB.T('الفاصل الزمني هو اللي بيحدد السعة', 'time spacing sets the capacity'),
  idea: LAB.T('طائرتان على نفس المسار: الفاصل بينهم بالمسافة بيتحوّل لزمن. لو الزمن أقل من المطلوب، لازم تبطيء أو تلف.',
    'Two aircraft on the same track: distance becomes time. If the time is under the requirement, you slow down or vector.'),
  fact: LAB.T('`t = d/GS`. لو المطلوب 90 ثانية والسرعة 150 عقدة، الفاصل لازم يكون 3.75 ميل. تقليل السرعة بيزوّد الزمن لنفس المسافة.',
    '`t = d/GS`. If 90 s is required at 150 kt, spacing must be 3.75 NM. Slowing increases the time for the same distance.'),
  formula: 't = d/GS        d_required = GS·t_required',
  params: [LAB.pv('d', 'الفاصل الحالي', 'Current spacing', 'NM', 1, 12, 0.1, 4), LAB.pv('gs', 'السرعة الأرضية', 'Ground speed', 'kt', 120, 300, 5, 160),
    LAB.pv('req', 'الفاصل المطلوب', 'Required spacing', 's', 45, 180, 5, 90)],
  compute: function (p) {
    var t = p.d / p.gs * 3600, dreq = p.gs * p.req / 3600, deficit = p.req - t;
    var pts = []; for (var g = 120; g <= 300; g += 5) pts.push([g, g * p.req / 3600]);
    return {
      metrics: [LAB.m('الفاصل الحالي', 'Current spacing', t, 's', 0, t >= p.req ? 'ok' : 'bad'), LAB.m('المطلوب مسافة', 'Required distance', dreq, 'NM', 2),
        LAB.m('العجز', 'Deficit', Math.max(0, deficit), 's', 0, deficit > 0 ? 'warn' : 'ok'),
        LAB.m('المسافة الزيادة', 'Extra distance needed', Math.max(0, dreq - p.d), 'NM', 2),
        LAB.m('السرعة لو الفاصل ثابت', 'Speed for the same spacing', p.d / p.req * 3600, 'kt', 0, 'info')],
      chart: { x: LAB.ax('السرعة الأرضية', 'Ground speed', 'kt', 120, 300), y: LAB.ax('المسافة المطلوبة', 'Required distance', 'NM', 1, 15),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('المسافة المطلوبة', 'required distance') }],
        marks: [{ x: p.gs, y: p.d, label: LAB.T('الحالة', 'here'), color: t >= p.req ? '#f7b955' : '#ef6461' }] }
    };
  },
  takeaway: LAB.T('التسلسل لعبة زمن: نفس المسافة بسرعة أعلى = زمن أقل. علشان كده التحكّم في السرعة أقوى أداة عند المراقب.',
    'Sequencing is a game of time: the same distance at higher speed is less time. That is why speed control is the controller’s strongest tool.'),
  sources: [{ label: 'ICAO Doc 4444 — approach sequencing', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=4444' }]
});
