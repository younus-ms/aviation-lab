/* ---- station-02-lift-equation.js ----
   المحطة 2: الرفع ∝ V². المنحنى تربيعي، والنقطة الحالية عليه. */
LAB.define({
  num: 2, cat: 'aero',
  title: LAB.T('معادلة الرفع: السرعة بتربيع', 'The lift equation: speed enters squared'),
  sub: LAB.T('ليه 10% سرعة زيادة تعمل 21% رفع زيادة', 'why 10% more speed is 21% more lift'),
  idea: LAB.T('الرفع مش بيتناسب مع السرعة، بيتناسب مع مربّعها. جرّب تزوّد السرعة 10% وشوف الرفع زاد كام.',
    'Lift is not proportional to speed, it is proportional to its square. Add 10% speed and watch lift.'),
  fact: LAB.T('الضغط الديناميكي `q = ½ρV²` هو اللي بيحوّل السرعة لقوة. نفس الجناح عند نفس `C_L` بيدّي أربع أضعاف الرفع لو السرعة اتضاعفت.',
    'Dynamic pressure `q = ½ρV²` turns speed into force. The same wing at the same `C_L` gives four times the lift at twice the speed.'),
  formula: 'L = ½·ρ·V²·S·C_L        q = ½·ρ·V²',
  params: [LAB.pv('v', 'السرعة', 'Speed', 'kt', 40, 320, 2, 130), LAB.pv('cl', 'معامل الرفع', 'Lift coefficient', '', 0.05, 1.6, 0.01, 0.15),
    LAB.pv('s', 'مساحة الجناح', 'Wing area', 'm²', 12, 60, 1, 28), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 20000, 500, 2000),
    LAB.pv('m', 'الكتلة', 'Mass', 'kg', 600, 1400, 10, 900)],
  compute: function (p) {
    var isa = LAB.isa(p.alt), V = p.v * LAB.C.kt, W = p.m * LAB.C.g, q = 0.5 * isa.rho * V * V, L = q * p.s * p.cl;
    var CLreq = W / (q * p.s), Vs = Math.sqrt(2 * W / (isa.rho * p.s * 1.45)) / LAB.C.kt;
    var ymax = Math.max(W / 1000 * 1.8, L / 1000 * 1.5);
    var pts = [];
    for (var x = 40; x <= 320; x += 4) { var vv = x * LAB.C.kt, LL = 0.5 * isa.rho * vv * vv * p.s * p.cl / 1000; if (LL <= ymax) pts.push([x, LL]); }
    return {
      metrics: [LAB.m('الضغط الديناميكي', 'Dynamic pressure', q, 'Pa', 0), LAB.m('الرفع', 'Lift', L / 1000, 'kN', 2),
        LAB.m('الوزن', 'Weight', W / 1000, 'kN', 2), LAB.m('C_L للطيران المستوي', 'C_L for level flight', CLreq, null, 3),
        LAB.m('سرعة الانهيار', 'Stall speed', Vs, 'kt', 0, 'warn')],
      chart: {
        x: LAB.ax('السرعة', 'Speed', 'kt', 40, 320), y: LAB.ax('الرفع', 'Lift', 'kN', 0, ymax),
        series: [{ pts: pts, color: '#43d9a3', name: LAB.T('الرفع عند C_L الحالي', 'Lift at current C_L') }],
        hlines: [{ y: W / 1000, label: LAB.T('الوزن', 'Weight'), color: '#f7b955' }],
        marks: [{ x: p.v, y: L / 1000, label: LAB.T('الحالة', 'here') }]
      }
    };
  },
  takeaway: LAB.T('علاقة تربيعية: كل زيادة صغيرة في السرعة بتدّي رفع أكبر، وكل نقص صغير بيقرّبك من سرعة الانهيار بسرعة أكبر مما تتوقع.',
    'A square law: small speed gains buy large lift gains, and small speed losses bring the stall closer than expected.'),
  sources: [{ label: 'NASA Glenn — The Lift Equation', url: 'https://www.grc.nasa.gov/www/k-12/airplane/lifteq.html' }]
});
