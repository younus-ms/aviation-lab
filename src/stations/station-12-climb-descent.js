/* ---- station-12-climb-descent.js ----
   المحطة 12: الصعود. معدّل الصعود = القدرة الزائدة ÷ الوزن. */
LAB.define({
  num: 12, cat: 'perf',
  title: LAB.T('الصعود والهبوط: القدرة الزائدة', 'Climb and descent: excess power'),
  sub: LAB.T('معدّل من فرق القدرة، وميل من فرق الدفع', 'rate from excess power, angle from excess thrust'),
  idea: LAB.T('زوّد القدرة: الصعود يزيد. بس فيه سرعة مثالية — أسرع مش معناها أصعد، لأن المقاومة بتاكل الزيادة.',
    'Add power and the climb improves, but there is a best speed: faster is not steeper, because drag eats the surplus.'),
  fact: LAB.T('`ROC = (P_avail − P_req)/W` و`P_req = D·V`، والميل `sin γ = (T − D)/W`. أفضل زاوية عند أقصى دفع زائد، وأفضل معدّل عند أقصى قدرة زائدة.',
    '`ROC = (P_avail − P_req)/W` with `P_req = D·V`, and gradient `sin γ = (T − D)/W`. Best angle comes from maximum excess thrust, best rate from maximum excess power.'),
  formula: 'ROC = (P_avail − D·V) / W        sin γ = (T − D) / W',
  params: [LAB.pv('m', 'الكتلة', 'Mass', 'kg', 700, 1400, 10, 900), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 18000, 500, 5000),
    LAB.pv('p', 'القدرة المتاحة', 'Power available', 'kW', 60, 320, 5, 160), LAB.pv('v', 'السرعة', 'Speed', 'kt', 70, 200, 2, 110)],
  compute: function (p) {
    var isa = LAB.isa(p.alt), W = p.m * LAB.C.g, S = 28, k = 1 / (Math.PI * 0.78 * 9.5);
    function drag(v, rho) { var q = 0.5 * rho * v * v, cl = W / (q * S); return q * S * (0.028 + k * cl * cl); }
    var pts = [], best = { roc: -1e9, v: 0 };
    for (var x = 70; x <= 200; x += 2) {
      var v = x * LAB.C.kt, D = drag(v, isa.rho), roc = (p.p * 1000 - D * v) / W;
      pts.push([x, roc * 196.85]); if (roc > best.roc) best = { roc: roc, v: x };
    }
    var V = p.v * LAB.C.kt, D = drag(V, isa.rho), roc = (p.p * 1000 - D * V) / W;
    return {
      metrics: [LAB.m('القدرة المطلوبة', 'Power required', D * V / 1000, 'kW', 0), LAB.m('القدرة الزائدة', 'Excess power', (p.p * 1000 - D * V) / 1000, 'kW', 0, roc > 0 ? 'ok' : 'bad'),
        LAB.m('معدّل الصعود', 'Rate of climb', roc * 196.85, 'ft/min', 0, roc > 0 ? 'ok' : 'bad'), LAB.m('الميل', 'Gradient', Math.asin(LAB.clamp((p.p * 1000 - D * V) / (W * V), -1, 1)) * 180 / Math.PI, '°', 1),
        LAB.m('أفضل معدّل عند', 'Best rate at', best.v, 'kt', 0, 'info')],
      chart: { x: LAB.ax('السرعة', 'Speed', 'kt', 70, 200), y: LAB.ax('معدّل الصعود', 'Rate of climb', 'ft/min', -800, Math.max(1200, best.roc * 196.85 * 1.2)),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('الصعود عند القدرة الحالية', 'climb at this power') }],
        hlines: [{ y: 0, color: '#2b4058' }], marks: [{ x: p.v, y: roc * 196.85, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الصعود مش «دفع أكتر = صعود أكتر» على طول: القدرة الزائدة هي اللي بتحدد المعدّل، وأفضل سرعة للمعدّل غير أفضل سرعة للزاوية.',
    'Climbing is not simply more thrust: excess power sets the rate, and the best-rate speed differs from the best-angle speed.'),
  simplified: LAB.T('القدرة المتاحة ثابتة مع السرعة (محرّك مكبسي بمروحة مثالية)؛ في الواقع بتتغيّر مع السرعة والارتفاع.', 'Power available is held constant with speed (piston engine, ideal propeller); in reality it varies with speed and altitude.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, ch. 11', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
