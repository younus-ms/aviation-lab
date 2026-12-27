/* ---- station-48-autopilot.js ----
   المحطة 48: الطيار الآلي. التقاط الارتفاع بكسب وتأخير. */
LAB.define({
  num: 48, cat: 'inst',
  title: LAB.T('الطيار الآلي: التقاط الارتفاع', 'The autopilot: altitude capture'),
  sub: LAB.T('كسب عالي = التصاق سريع وتجاوز', 'high gain grabs fast and overshoots'),
  idea: LAB.T('زوّد الكسب: الطائرة بتوصل الارتفاع أسرع، بس بتتجاوزه وتنزل تصلّح. ده نفس منطق أي نظام تحكّم.',
    'Raise the gain and the aircraft reaches altitude sooner but overshoots and corrects back. It is the same logic as any control loop.'),
  fact: LAB.T('قانون بسيط: `VS_cmd = K·(alt_target − alt)`. مع تأخير الطائرة `τ`، النظام من الدرجة التانية وبيتجاوز لو `K·τ` كبير.',
    'A simple law: `VS_cmd = K·(alt_target − alt)`. With aircraft lag `τ` the loop is second order and overshoots when `K·τ` is large.'),
  formula: 'VS_cmd = K·(h_target − h)        response: second order in K·τ',
  params: [LAB.pv('k', 'الكسب K', 'Gain K', '', 0.002, 0.03, 0.001, 0.008), LAB.pv('tau', 'تأخير الطائرة', 'Aircraft lag', 's', 0.5, 5, 0.1, 2),
    LAB.pv('h0', 'الارتفاع الحالي', 'Current altitude', 'ft', 5000, 30000, 500, 20000), LAB.pv('ht', 'الارتفاع المطلوب', 'Target altitude', 'ft', 5000, 30000, 500, 24000)],
  compute: function (p) {
    var h = p.h0, vs = 0, pts = [], peak = p.h0;
    for (var t = 0; t <= 120; t += 0.5) {
      var cmd = p.k * (p.ht - h) * 60;
      vs += (cmd - vs) * (0.5 / p.tau);
      h += vs / 60 * 0.5;
      pts.push([t, h]); if (h > peak) peak = h;
    }
    var os = (peak - p.ht) / Math.max(1, p.ht - p.h0) * 100;
    return {
      metrics: [LAB.m('التجاوز', 'Overshoot', Math.max(0, os), '%', 1, os > 10 ? 'bad' : 'ok'), LAB.m('الارتفاع النهائي', 'Final altitude', h, 'ft', 0),
        LAB.m('الخطأ', 'Error', h - p.ht, 'ft', 0, Math.abs(h - p.ht) > 50 ? 'warn' : 'ok'),
        LAB.m('ثابت الحلقة', 'Loop product K·τ', p.k * p.tau, null, 4, p.k * p.tau > 0.02 ? 'warn' : 'ok')],
      chart: { x: LAB.ax('الزمن', 'Time', 's', 0, 120), y: LAB.ax('الارتفاع', 'Altitude', 'ft', Math.min(p.h0, p.ht) - 200, Math.max(p.h0, p.ht) + 500),
        series: [{ pts: pts, color: '#4cc9f0', w: 2.6, name: LAB.T('استجابة الطائرة', 'aircraft response') }],
        hlines: [{ y: p.ht, label: LAB.T('المطلوب', 'target'), color: '#43d9a3' }] }
    };
  },
  takeaway: LAB.T('الطيار الآلي مش بيفكر: بيطبّق قانون. الكسب والتأخير بيحددوا إن كان هيلتقط بنعومة أو هيتجاوز.',
    'The autopilot does not think: it applies a law. Gain and lag decide whether it captures smoothly or overshoots.'),
  simplified: LAB.T('حلقة بسيطة على محور واحد مع تأخير من الدرجة الأولى؛ الطائرات الحقيقية بتستخدم قوانين متعددة وقيود. ', 'A single-axis simple loop with first-order lag; real aircraft use multi-mode laws and limits.'),
  sources: [{ label: 'FAA — Advanced Avionics Handbook, autopilot', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation' }]
});
