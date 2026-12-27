/* ---- station-99-tem.js ----
   المحطة 99: إدارة التهديد والخطأ. التهديدات بتيجي من بره. */
LAB.define({
  num: 99, cat: 'hf',
  title: LAB.T('إدارة التهديد والخطأ TEM', 'Threat and error management'),
  sub: LAB.T('تهديد ← خطأ ← حالة غير مرغوبة', 'threat → error → undesired state'),
  idea: LAB.T('التهديدات بتيجي من بره (طقس، ازدحام)، والأخطاء من جوه (نسيان، سوء فهم). التدخّل المضاد بيمنع تحوّلهم لحالة غير مرغوبة.',
    'Threats come from outside (weather, congestion), errors from inside (omission, misunderstanding). Countermeasures stop them becoming an undesired state.'),
  fact: LAB.T('TEM بيمشي على ثلاث مراحل: توقّع التهديد، إدارة الخطأ، واستعادة الحالة. نسبة الاستعادة هي مقياس الأداء.',
    'TEM runs in three stages: anticipate the threat, manage the error, recover the state. The recovery rate is the performance measure.'),
  formula: 'undesired states = threats + errors − countermeasures',
  params: [LAB.pv('threats', 'تهديدات', 'Threats', '', 0, 10, 1, 4), LAB.pv('errors', 'أخطاء', 'Errors', '', 0, 10, 1, 3),
    LAB.pv('cm', 'تدخّلات مضادة', 'Countermeasures', '', 0, 10, 1, 2)],
  compute: function (p) {
    var und = Math.max(0, p.threats + p.errors - p.cm), rec = LAB.clamp(100 - und * 12, 0, 100);
    var pts = []; for (var c = 0; c <= 10; c += 1) pts.push([c, Math.max(0, p.threats + p.errors - c)]);
    return {
      metrics: [LAB.m('حالات غير مرغوبة', 'Undesired states', und, null, 0, und > 2 ? 'bad' : 'ok'),
        LAB.m('نسبة الاستعادة', 'Recovery rate', rec, '%', 0, rec < 70 ? 'bad' : 'ok'),
        LAB.m('التهديدات', 'Threats', p.threats, null, 0), LAB.m('الأخطاء', 'Errors', p.errors, null, 0, 'warn'),
        LAB.m('التدخّلات', 'Countermeasures', p.cm, null, 0, 'ok')],
      chart: { x: LAB.ax('التدخّلات المضادة', 'Countermeasures', '', 0, 10), y: LAB.ax('حالات غير مرغوبة', 'Undesired states', '', 0, Math.max(5, p.threats + p.errors)),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('الأثر', 'effect') }],
        marks: [{ x: p.cm, y: und, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('التهديد مش خطأ الطيّار، لكن إدارته مسؤوليته. الأداء مش «مفيش أخطاء»، هو «الأخطاء اتلقطت قبل ما تتحول لحالة».',
    'A threat is not the pilot’s error, but managing it is the pilot’s job. Performance is not “no errors”, it is “errors caught before they become a state”.'),
  sources: [{ label: 'ICAO — Threat and Error Management (Doc 9683, HF Manual)', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=9683' }]
});
