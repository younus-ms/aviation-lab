/* ---- station-07-induced-vs-parasite.js ----
   المحطة 7: مقاومة السرعة. الطفيلية بتزيد مع V²، والمستحثة بتقل مع 1/V². */
LAB.define({
  num: 7, cat: 'aero',
  title: LAB.T('المستحثة والطفيلية مع السرعة', 'Induced and parasite drag against speed'),
  sub: LAB.T('سرعة أقل مقاومة: تقاطع القوتين', 'minimum drag speed: where the two meet'),
  idea: LAB.T('زوّد السرعة: الطفيلية بتطلع والمستحثة بتنزل. النقطة اللي بيعملوا فيها أقل مقاومة كلية هي سرعة الطيران الاقتصادية.',
    'Speed up: parasite rises, induced falls. Where they balance the total drag is lowest, and that is the economical speed.'),
  fact: LAB.T('`D_p = ½ρV²S·C_D0` و`D_i = 2W²/(ρV²S·π·e·AR)`. المجموع أصغر عند `V_md = √((2W/ρS)·√(1/(πeAR·C_D0)))`.',
    '`D_p = ½ρV²S·C_D0` and `D_i = 2W²/(ρV²S·π·e·AR)`. The total is smallest at `V_md = √((2W/ρS)·√(1/(πeAR·C_D0)))`.'),
  formula: 'D = ½ρV²S·C_D0 + 2W²/(ρV²S·π·e·AR)        V_md = √((2W/ρS)·√(1/(πeAR·C_D0)))',
  params: [LAB.pv('m', 'الكتلة', 'Mass', 'kg', 700, 1400, 10, 900), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 20000, 500, 5000),
    LAB.pv('cd0', 'C_D0', 'C_D0', '', 0.014, 0.045, 0.001, 0.028), LAB.pv('ar', 'الاستطالة', 'Aspect ratio', '', 5, 14, 0.1, 9.5),
    LAB.pv('e', 'كفاءة أوسوالد', 'Oswald e', '', 0.65, 0.9, 0.01, 0.78), LAB.pv('v', 'السرعة', 'Speed', 'kt', 60, 300, 2, 140)],
  compute: function (p) {
    var isa = LAB.isa(p.alt), W = p.m * LAB.C.g, S = 28, k = 1 / (Math.PI * p.e * p.ar);
    var dp = [], di = [], dt = [], vmd = Math.sqrt(2 * W / (isa.rho * S) * Math.sqrt(k / p.cd0)) / LAB.C.kt;
    for (var x = 60; x <= 300; x += 3) {
      var v = x * LAB.C.kt, q = 0.5 * isa.rho * v * v, cl = W / (q * S);
      dp.push([x, q * S * p.cd0 / 1000]); di.push([x, q * S * k * cl * cl / 1000]); dt.push([x, q * S * (p.cd0 + k * cl * cl) / 1000]);
    }
    var V = p.v * LAB.C.kt, q = 0.5 * isa.rho * V * V, cl = W / (q * S);
    var Dp = q * S * p.cd0, Di = q * S * k * cl * cl;
    return {
      metrics: [LAB.m('سرعة أقل مقاومة', 'Min-drag speed', vmd, 'kt', 0, 'ok'), LAB.m('المقاومة الكلية', 'Total drag', (Dp + Di) / 1000, 'kN', 2),
        LAB.m('طفيلية', 'Parasite', Dp / 1000, 'kN', 2, 'info'), LAB.m('مستحثة', 'Induced', Di / 1000, 'kN', 2, 'warn'),
        LAB.m('نصيب المستحثة', 'Induced share', Di / (Dp + Di) * 100, '%', 0)],
      chart: { x: LAB.ax('السرعة', 'Speed', 'kt', 60, 300), y: LAB.ax('المقاومة', 'Drag', 'kN', 0, Math.max(6, (Dp + Di) / 1000 * 1.6)),
        series: [{ pts: dp, color: '#4cc9f0', name: LAB.T('طفيلية', 'parasite') }, { pts: di, color: '#f79d65', name: LAB.T('مستحثة', 'induced') },
          { pts: dt, color: '#43d9a3', w: 2.8, name: LAB.T('الكلية', 'total') }],
        vlines: [{ x: vmd, label: 'V_md', color: '#f7b955' }], marks: [{ x: p.v, y: (Dp + Di) / 1000, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('أقل من V_md المستحثة هي المشكلة والطيران أبطأ بيكلّف أكتر؛ أسرع من V_md الطفيلية هي المشكلة.',
    'Below V_md induced drag dominates and flying slower costs more; above it parasite drag dominates.'),
  sources: [{ label: 'NASA Glenn — Induced drag', url: 'https://www.grc.nasa.gov/www/k-12/airplane/induced.html' }]
});
