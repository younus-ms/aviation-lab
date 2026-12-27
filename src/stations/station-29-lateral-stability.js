/* ---- station-29-lateral-stability.js ----
   المحطة 29: الاستقرار الجانبي. الزعنفة بتلفّ الأنف ناحية الريح. */
LAB.define({
  num: 29, cat: 'stab',
  title: LAB.T('الاستقرار الجانبي والزعنفة', 'Lateral stability and the fin'),
  sub: LAB.T('الطائرة بتلفّ ناحية الريح زي علم', 'the aircraft weathervanes into the wind'),
  idea: LAB.T('زوّد مساحة الزعنفة أو ذراعها: عزم الانعراج مع الانزلاق بيزيد، والطائرة بترجع للاتجاه أسرع.',
    'More fin area or a longer arm raises the yaw moment per degree of sideslip, and the aircraft returns to the airflow faster.'),
  fact: LAB.T('`C_nβ ≈ k·(S_fin·l_fin)/(S·b)` لكل درجة. القيمة الموجبة معناها استقرار: الانزلاق بيولّد عزم يرجّع الأنف.',
    '`C_nβ ≈ k·(S_fin·l_fin)/(S·b)` per degree. A positive value means stability: sideslip produces a moment that brings the nose back.'),
  formula: 'C_nβ ≈ 0.06·(S_fin·l_fin)/(S·b)      C_n = C_nβ·β',
  params: [LAB.pv('sf', 'مساحة الزعنفة', 'Fin area', 'm²', 1, 4, 0.1, 2), LAB.pv('lf', 'ذراع الزعنفة', 'Fin arm', 'm', 4, 10, 0.1, 7),
    LAB.pv('beta', 'الانزلاق', 'Sideslip', '°', -12, 12, 0.5, 5)],
  compute: function (p) {
    var cnb = 0.06 * (p.sf * p.lf) / (28 * 16.5), Cn = cnb * p.beta, pts = [];
    for (var b = -12; b <= 12; b += 0.5) pts.push([b, cnb * b]);
    return {
      metrics: [LAB.m('C_nβ', 'C_nβ', cnb, '/deg', 5, cnb > 0.0012 ? 'ok' : 'warn'), LAB.m('عزم الانعراج', 'Yaw moment C_n', Cn, null, 5),
        LAB.m('حالة الاتزان', 'Stability', LAB.t('مستقرة', 'stable'), null, 0, 'ok'), LAB.m('الاستجابة', 'Response', Math.abs(Cn) * 60, '°/s', 1)],
      chart: { x: LAB.ax('الانزلاق', 'Sideslip', '°', -12, 12), y: LAB.ax('C_n', 'C_n', '', -0.03, 0.03),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('عزم الانعراج', 'yaw moment') }],
        marks: [{ x: p.beta, y: Cn, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الزعنفة هي اللي بتحافظ على الأنف في اتجاه الطيران. من غيرها الطائرة بتبقى حساسة لأي انزلاق، ومش بتقدر تحافظ على مسار.',
    'The fin keeps the nose in the airflow. Without it the aircraft is touchy about any sideslip and cannot hold a track.'),
  simplified: LAB.T('صيغة هندسية مبسّطة بمُعامل تمثيلي؛ التحليل الحقيقي بيضم مساهمة البدن والمراوح وتأثير الريح الجانبي على الجناح.', 'A simplified geometric relation with a representative coefficient; a real analysis adds fuselage, propeller and wing-sidewash contributions.'),
  sources: [{ label: 'NASA — Vertical tail and directional stability', url: 'https://www.grc.nasa.gov/www/k-12/airplane/' }]
});
