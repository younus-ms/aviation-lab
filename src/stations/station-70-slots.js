/* ---- station-70-slots.js ----
   المحطة 70: الفتحات (slots) وتنظيم التدفّق. الطلب أكبر من السعة. */
LAB.define({
  num: 70, cat: 'atc',
  title: LAB.T('الفتحات وتنظيم التدفّق', 'Slots and flow control'),
  sub: LAB.T('CTOT بتحمي السعة، والتأخير بيتحوّل وقود', 'CTOT protects capacity, delay turns into fuel'),
  idea: LAB.T('لو الطلب أكبر من السعة، كل طائرة بتاخد وقت إقلاع محسوب (CTOT). التأخير الأرضي أرخص من الانتظار في الجو.',
    'When demand exceeds capacity each aircraft gets a computed take-off time (CTOT). Ground delay is cheaper than airborne holding.'),
  fact: LAB.T('`التأخير = (الطلب − السعة)/السعة` لكل ساعة تقريبًا. الالتزام بنافذة CTOT (−5/+10 دقايق) شرط، والفقد بيتحوّل استهلاك.',
    'Delay grows roughly as `(demand − capacity)/capacity` per hour. CTOT compliance is a −5/+10 minute window, and the loss becomes fuel.'),
  formula: 'delay ≈ (demand − capacity)/capacity per hour        window: −5 / +10 min',
  params: [LAB.pv('dem', 'الطلب', 'Demand', 'movements/h', 20, 60, 1, 42), LAB.pv('cap', 'السعة', 'Capacity', 'movements/h', 20, 50, 1, 34),
    LAB.pv('flow', 'استهلاك الانتظار', 'Holding fuel flow', 'kg/min', 10, 60, 1, 25)],
  compute: function (p) {
    var delay = p.dem > p.cap ? (p.dem - p.cap) / p.cap * 60 : 0;
    var fuel = delay * p.flow, pts = [];
    for (var d = 20; d <= 60; d += 1) pts.push([d, d > p.cap ? (d - p.cap) / p.cap * 60 : 0]);
    return {
      metrics: [LAB.m('التأخير المتوسط', 'Average delay', delay, 'min', 0, delay > 15 ? 'bad' : 'ok'), LAB.m('الوقود المهدور', 'Fuel burned waiting', fuel, 'kg', 0, 'warn'),
        LAB.m('استخدام السعة', 'Capacity used', Math.min(100, p.dem / p.cap * 100), '%', 0, p.dem > p.cap ? 'bad' : 'ok'),
        LAB.m('نافذة CTOT', 'CTOT window', '-5 / +10', 'min', 0, 'info'), LAB.m('عدد الطائرات المتأخرة', 'Aircraft delayed', Math.max(0, p.dem - p.cap), null, 0)],
      chart: { x: LAB.ax('الطلب', 'Demand', 'movements/h', 20, 60), y: LAB.ax('التأخير', 'Delay', 'min', 0, Math.max.apply(null, pts.map(function (x) { return x[1]; })) * 1.1),
        series: [{ pts: pts, color: '#ef6461', w: 2.6, name: LAB.T('التأخير مع الطلب', 'delay against demand') }],
        vlines: [{ x: p.cap, label: LAB.T('السعة', 'capacity'), color: '#43d9a3' }], marks: [{ x: p.dem, y: delay, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الفتحة مش تعطيل: هي توزيع لسعة محدودة. التأخير على الأرض بيتحوّل وقود أقل من الانتظار في الجو، وده الفرق بين السلامة والاقتصاد.',
    'A slot is not a delay for its own sake: it allocates a limited capacity. Ground delay burns less fuel than airborne holding, and that is the safety-economy balance.'),
  sources: [{ label: 'EUROCONTROL — ATFM slot (CTOT)', url: 'https://www.eurocontrol.int/' }]
});
