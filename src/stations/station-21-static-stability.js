/* ---- station-21-static-stability.js ----
   المحطة 21: الاتزان الساكن. الهامش بين مركز الثقل ونقطة الحياد. */
LAB.define({
  num: 21, cat: 'stab',
  title: LAB.T('الاتزان الساكن والهامش', 'Static stability and the margin'),
  sub: LAB.T('CG قدام نقطة الحياد = اتزان، وراها = عدم اتزان', 'CG ahead of the neutral point is stable; behind it is not'),
  idea: LAB.T('حرّك مركز الثقل لورا: الهامش بيقل، ولما يعدّي نقطة الحياد الطائرة بتبقى غير مستقرة في الميل.',
    'Move the CG aft: the margin shrinks, and past the neutral point the aircraft becomes pitch-unstable.'),
  fact: LAB.T('ميل معامل العزم مع الرفع `dC_m/dC_L = −SM`، حيث `SM = (NP − CG)/MAC`. الهامش الموجب معناه إن زيادة زاوية الهجوم بتولّد عزم خفض.',
    'The pitching-moment slope is `dC_m/dC_L = −SM` with `SM = (NP − CG)/MAC`. A positive margin means more angle of attack produces a nose-down moment.'),
  formula: 'SM = (NP − CG)/MAC        dC_m/dC_L = −SM',
  params: [LAB.pv('cg', 'مركز الثقل', 'CG position', '%MAC', 10, 50, 0.5, 28), LAB.pv('np', 'نقطة الحياد', 'Neutral point', '%MAC', 30, 50, 0.5, 42),
    LAB.pv('cla', 'ميل الرفع', 'Lift slope', '/rad', 3.5, 6, 0.1, 4.8)],
  compute: function (p) {
    var sm = (p.np - p.cg) / 100, series = [];
    [24, 34, 44].forEach(function (c, i) {
      var s2 = (p.np - c) / 100, pts = [];
      for (var cl = 0; cl <= 1.4; cl += 0.05) pts.push([cl, -s2 * cl + 0.05]);
      series.push({ pts: pts, color: ['#43d9a3', '#f7b955', '#ef6461'][i], name: LAB.T('CG ' + c + '%', 'CG ' + c + '%') });
    });
    var ptsNow = []; for (var cl2 = 0; cl2 <= 1.4; cl2 += 0.05) ptsNow.push([cl2, -sm * cl2 + 0.05]);
    series.push({ pts: ptsNow, color: '#4cc9f0', w: 3, name: LAB.T('الحالة', 'current') });
    return {
      sm: sm,
      metrics: [LAB.m('الهامش الساكن', 'Static margin', sm * 100, '%MAC', 1, sm <= 0 ? 'bad' : sm < 0.05 ? 'warn' : 'ok'),
        LAB.m('dC_m/dC_L', 'dC_m/dC_L', -sm, null, 3), LAB.m('الحالة', 'State', LAB.t(sm > 0.05 ? 'مستقرة' : sm > 0 ? 'هامش ضعيف' : 'غير مستقرة', sm > 0.05 ? 'stable' : sm > 0 ? 'weak margin' : 'unstable'), null, 0, sm > 0 ? 'ok' : 'bad'),
        LAB.m('الهامش للحياد', 'Margin to neutral', (p.np - p.cg), '%MAC', 1)],
      chart: { x: LAB.ax('C_L', 'C_L', '', 0, 1.4), y: LAB.ax('C_m', 'C_m', '', -0.5, 0.3), series: series, hlines: [{ y: 0, color: '#2b4058' }] }
    };
  },
  takeaway: LAB.T('الطائرة المستقرة هي اللي بترجع لوحدها بعد الإزعاج. الهامش الكبير بيعني استقرار أكتر بس تحكّم أثقل، والهامش السالب بيعني الطائرة بتزوّد الميل لوحدها.',
    'A stable aircraft returns by itself after a disturbance. A large margin means more stability but heavier control, and a negative margin means the pitch keeps diverging.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, stability', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
