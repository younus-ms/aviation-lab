/* ---- station-17-range-endurance.js ----
   المحطة 17: المدى والتحمّل. معادلة بريجيه: اللوجاريتم هو اللي بيحدد. */
LAB.define({
  num: 17, cat: 'perf',
  title: LAB.T('المدى والتحمّل', 'Range and endurance'),
  sub: LAB.T('بريجيه: الوقود بيشتغل بلوجاريتم الوزن', 'Breguet: fuel works on the logarithm of weight'),
  idea: LAB.T('زوّد الوقود للضعف: المدى مش بيتضاعف، بيزيد باللوغاريتم. وزوّد نسبة الرفع للمقاومة: المدى بيزيد بنفس النسبة.',
    'Double the fuel and the range does not double: it grows with a logarithm. Improve L/D and range grows in direct proportion.'),
  fact: LAB.T('لمحرّك نفّاث: `R = (V/(g·c))·(L/D)·ln(W1/W2)` و`E = (L/D/(g·c))·ln(W1/W2)`، حيث `c` استهلاك الوقود النوعي بالكيلوجرام لكل نيوتن في الثانية.',
    'For a jet: `R = (V/(g·c))·(L/D)·ln(W1/W2)` and `E = (L/D/(g·c))·ln(W1/W2)`, with `c` the specific fuel consumption in kg per newton-second.'),
  formula: 'R = (V/(g·c))·(L/D)·ln(W1/W2)        E = (L/D/(g·c))·ln(W1/W2)',
  params: [LAB.pv('m', 'وزن الإقلاع', 'Takeoff mass', 'kg', 2000, 9000, 100, 6000), LAB.pv('fuel', 'الوقود', 'Fuel', 'kg', 200, 2500, 50, 1200),
    LAB.pv('ld', 'L/D', 'L/D', '', 8, 20, 0.5, 15), LAB.pv('tsfc', 'TSFC', 'TSFC', 'kg/(N·h)', 0.04, 0.09, 0.002, 0.061),
    LAB.pv('v', 'السرعة', 'Speed', 'kt', 200, 480, 5, 420)],
  compute: function (p) {
    var c = p.tsfc / 3600, g = LAB.C.g, W1 = p.m * g, W2 = Math.max(1, (p.m - p.fuel) * g);
    var ln = Math.log(W1 / W2), V = p.v * LAB.C.kt;
    var R = V / (g * c) * p.ld * ln, E = p.ld / (g * c) * ln;
    var flow = c * (W1 / p.ld) * 3600, pts = [];
    for (var f = 100; f <= 2500; f += 50) { var w2 = Math.max(1, (p.m - f) * g); pts.push([f, V / (g * c) * p.ld * Math.log(W1 / w2) / 1852]); }
    return {
      metrics: [LAB.m('المدى', 'Range', R / 1852, 'NM', 0, 'ok'), LAB.m('التحمّل', 'Endurance', E / 3600, 'h', 2),
        LAB.m('استهلاك الوقود', 'Fuel flow', flow, 'kg/h', 0), LAB.m('المدى النوعي', 'Specific range', R / 1852 / p.fuel, 'NM/kg', 3),
        LAB.m('نسبة الوزن', 'Weight ratio', W1 / W2, null, 3)],
      chart: { x: LAB.ax('الوقود المحمّل', 'Fuel loaded', 'kg', 100, 2500), y: LAB.ax('المدى', 'Range', 'NM', 0, Math.max.apply(null, pts.map(function (x) { return x[1]; })) * 1.1),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('المدى مع الوقود', 'range against fuel') }],
        marks: [{ x: p.fuel, y: R / 1852, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الوقود الإضافي بيكلّف وزن، والوزن بيكلّف وقود: اللوجاريتم هو اللي بيمنع المدى من إنه يكبر خطيًا مع الخزان.',
    'Extra fuel costs weight and weight costs fuel: the logarithm is why range never grows linearly with tank size.'),
  simplified: LAB.T('سرعة وL/D ثابتين في الرحلة (تقريب بريجيه الكلاسيكي)؛ في الواقع بيتغيّروا مع الوزن والارتفاع.', 'Speed and L/D held constant in cruise (the classic Breguet approximation); in reality both change with weight and altitude.'),
  sources: [{ label: 'NASA Glenn — Range and payload', url: 'https://www.grc.nasa.gov/www/k-12/airplane/range.html' }]
});
