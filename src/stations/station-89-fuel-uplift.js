/* ---- station-89-fuel-uplift.js ----
   المحطة 89: تعبئة الوقود. الكثافة بتتغيّر مع الحرارة. */
LAB.define({
  num: 89, cat: 'ops',
  title: LAB.T('تعبئة الوقود والكثافة', 'Fuel uplift and density'),
  sub: LAB.T('لتر مش كيلوجرام، والحرارة بتفرق', 'litres are not kilograms, and temperature matters'),
  idea: LAB.T('الوقود بيتقاس باللتر لكن بيتحسب بالكيلو. في يوم حار اللتر أخف، فتحتاج لترات أكتر لنفس الوزن.',
    'Fuel is measured in litres but planned in kilograms. On a hot day a litre weighs less, so you need more litres for the same mass.'),
  fact: LAB.T('`m = ρ·V`، وكثافة الكيروسين 0.78–0.82 كجم/لتر عند 15°. الحرارة بتقلّل الكثافة بحوالي 0.001 لكل درجة.',
    '`m = ρ·V`, with kerosene density 0.78–0.82 kg/L at 15 °C. Warmth lowers density by about 0.001 per degree.'),
  formula: 'm = ρ·V        ρ(T) ≈ ρ15 − 0.001·(T − 15)',
  params: [LAB.pv('kg', 'الوقود المطلوب', 'Required fuel', 'kg', 2000, 30000, 500, 12000), LAB.pv('t', 'حرارة الوقود', 'Fuel temperature', '°C', -10, 45, 1, 30),
    LAB.pv('flow', 'معدّل التعبئة', 'Uplift rate', 'L/min', 300, 2000, 50, 900)],
  compute: function (p) {
    var rho = 0.80 - 0.001 * (p.t - 15), V = p.kg / rho, t = V / p.flow, rho15 = 0.80;
    return {
      metrics: [LAB.m('الكثافة', 'Density', rho, 'kg/L', 3), LAB.m('الحجم المطلوب', 'Volume needed', V, 'L', 0),
        LAB.m('الفرق عن 15°', 'Difference vs 15 °C', V - p.kg / rho15, 'L', 0, 'warn'), LAB.m('زمن التعبئة', 'Uplift time', t, 'min', 1),
        LAB.m('الوزن النهائي', 'Final mass', V * rho, 'kg', 0, 'ok')],
      chart: { kind: 'bars', w: 600, h: 280, unit: 'L',
        cats: [{ label: { ar: '15°', en: '15 °C' }, val: p.kg / rho15, color: '#4cc9f0' }, { label: { ar: 'الحالة', en: 'current' }, val: V, color: p.t > 25 ? '#ef6461' : '#43d9a3' }] }
    };
  },
  takeaway: LAB.T('اللتر مش كيلو: نفس الحجم في يوم حار وزن أقل. الخطأ بينهم بيظهر في المدى مش في العدّاد.',
    'A litre is not a kilogram: the same volume weighs less on a hot day. The error shows up in range, not on the gauge.'),
  sources: [{ label: 'IATA — Fuel quality and density (AHM)', url: 'https://www.iata.org/en/publications/manuals/airport-handling-manual/' }]
});
