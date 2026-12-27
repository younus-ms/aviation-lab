/* ---- station-06-drag-curve.js ----
   المحطة 6: أنواع المقاومة. الطفيلية ثابتة، المستحثة تربيعية، والمجموع حوض. */
LAB.define({
  num: 6, cat: 'aero',
  title: LAB.T('أنواع المقاومة ومنحنى المقاومة', 'Drag types and the drag curve'),
  sub: LAB.T('طفيلية ثابتة + مستحثة تربيعية = حوض', 'constant parasite + squared induced = a bucket'),
  idea: LAB.T('المقاومة الطفيلية مش بتعرف الرفع، والمستحثة بتزيد مع مربّع معامل الرفع. اجمعهم تلاقي حوض، وقاعه أفضل نسبة رفع لمقاومة.',
    'Parasite drag ignores lift; induced drag grows with the square of the lift coefficient. Add them and you get a bucket whose floor is the best lift-to-drag ratio.'),
  fact: LAB.T('`C_D = C_D0 + C_L²/(π·e·AR)`. أقل مقاومة عند `C_L = √(C_D0·π·e·AR)`، وأفضل `L/D = 1/(2√(C_D0·π·e·AR))`.',
    '`C_D = C_D0 + C_L²/(π·e·AR)`. Minimum drag sits at `C_L = √(C_D0·π·e·AR)` and the best `L/D = 1/(2√(C_D0·π·e·AR))`.'),
  formula: 'C_D = C_D0 + C_L² / (π·e·AR)        C_L(md) = √(C_D0·π·e·AR)',
  params: [LAB.pv('cd0', 'C_D0', 'C_D0', '', 0.012, 0.05, 0.001, 0.028), LAB.pv('ar', 'الاستطالة AR', 'Aspect ratio', '', 5, 14, 0.1, 9.5),
    LAB.pv('e', 'كفاءة أوسوالد e', 'Oswald efficiency e', '', 0.65, 0.9, 0.01, 0.78), LAB.pv('cl', 'C_L الحالي', 'Current C_L', '', 0.1, 1.6, 0.02, 0.6)],
  compute: function (p) {
    var k = 1 / (Math.PI * p.e * p.ar), clmd = Math.sqrt(p.cd0 / k);
    var par = [], ind = [], tot = [];
    for (var c = 0; c <= 1.6; c += 0.02) { par.push([c, p.cd0]); ind.push([c, k * c * c]); tot.push([c, p.cd0 + k * c * c]); }
    var CD = p.cd0 + k * p.cl * p.cl, LD = p.cl / CD;
    return {
      metrics: [LAB.m('C_D0', 'C_D0', p.cd0, null, 4), LAB.m('C_L عند أقل مقاومة', 'C_L at min drag', clmd, null, 3),
        LAB.m('C_Dmin', 'C_Dmin', 2 * p.cd0, null, 4), LAB.m('أفضل L/D', 'Best L/D', 1 / (2 * Math.sqrt(p.cd0 * k)), null, 1, 'ok'),
        LAB.m('C_D عند الحالة', 'C_D at current', CD, null, 4), LAB.m('L/D عند الحالة', 'L/D at current', LD, null, 1)],
      chart: { x: LAB.ax('C_L', 'C_L', '', 0, 1.6), y: LAB.ax('C_D', 'C_D', '', 0, 0.16),
        series: [{ pts: par, color: '#4cc9f0', name: LAB.T('طفيلية', 'parasite') }, { pts: ind, color: '#f79d65', name: LAB.T('مستحثة', 'induced') },
          { pts: tot, color: '#43d9a3', w: 2.8, name: LAB.T('المجموع', 'total') }],
        vlines: [{ x: clmd, label: 'C_L(md)', color: '#f7b955' }], marks: [{ x: p.cl, y: CD, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('كل زيادة في الرفع بتشتري مقاومة مستحثة. أسرع من اللازم: طفيلية عالية. أبطأ من اللازم: مستحثة عالية. في نُقطة بينهم الدالة عندها قاع.',
    'Every extra bit of lift costs induced drag. Too fast and parasite dominates; too slow and induced does. Between them sits the floor of the curve.'),
  sources: [{ label: 'NASA Glenn — Induced drag', url: 'https://www.grc.nasa.gov/www/k-12/airplane/induced.html' }]
});
