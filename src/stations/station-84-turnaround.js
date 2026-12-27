/* ---- station-84-turnaround.js ----
   المحطة 84: الدوران الأرضي. أطول مهمة هي اللي بتحدد الوقت. */
LAB.define({
  num: 84, cat: 'ops',
  title: LAB.T('الدوران الأرضي والمسار الحرج', 'Turnaround and the critical path'),
  sub: LAB.T('أطول سلسلة هي اللي بتحدد الوقت', 'the longest chain sets the ground time'),
  idea: LAB.T('نزول الركاب وتنظيف وتحميل ووقود وتموين: مش كلهم متوازيين. أطول سلسلة هي اللي بتحدد وقت الدوران.',
    'Deplaning, cleaning, loading, fuel and catering are not all parallel. The longest chain sets the ground time.'),
  fact: LAB.T('أقصر وقت = أطول مسار حرج في شبكة المهام. تقصير مهمة مش على المسار الحرج مش بيقصّر الوقت.',
    'Minimum ground time = the longest critical path in the task network. Shortening a task off the critical path changes nothing.'),
  formula: 'ground time = max over paths of Σ durations',
  params: [LAB.pv('pax', 'عدد الركاب', 'Passengers', '', 60, 300, 10, 180), LAB.pv('bags', 'الحقائب', 'Bags', '', 50, 400, 10, 220),
    LAB.pv('fuel', 'الوقود', 'Fuel uplift', 'kg', 2000, 20000, 500, 9000)],
  compute: function (p) {
    var deplane = 4 + p.pax / 25, clean = 12 + p.pax / 60, cater = 20, fuel = 8 + p.fuel / 1200, load = 6 + p.bags / 30, board = 10 + p.pax / 20;
    var chains = [deplane + clean + board, deplane + cater + board, fuel + load + board, deplane + load + board];
    var critical = Math.max.apply(null, chains), sum = deplane + clean + cater + fuel + load + board;
    var cats = [{ label: { ar: 'نزول', en: 'deplane' }, val: deplane, color: '#4cc9f0' }, { label: { ar: 'تنظيف', en: 'clean' }, val: clean, color: '#43d9a3' },
      { label: { ar: 'تموين', en: 'catering' }, val: cater, color: '#f7b955' }, { label: { ar: 'وقود', en: 'fuel' }, val: fuel, color: '#ef6461' },
      { label: { ar: 'تحميل', en: 'loading' }, val: load, color: '#a78bfa' }, { label: { ar: 'صعود', en: 'boarding' }, val: board, color: '#6ea8fe' }];
    return {
      metrics: [LAB.m('وقت الدوران', 'Turnaround time', critical, 'min', 0, critical > 60 ? 'warn' : 'ok'), LAB.m('مجموع المهام', 'Sum of tasks', sum, 'min', 0),
        LAB.m('المسار الحرج', 'Critical path', critical, 'min', 0, 'bad'), LAB.m('التوازي', 'Parallel saving', sum - critical, 'min', 0, 'ok'),
        LAB.m('الوقود المطلوب', 'Fuel rate', p.fuel / fuel, 'kg/min', 0)],
      chart: { kind: 'bars', w: 640, h: 300, unit: 'min', cats: cats }
    };
  },
  takeaway: LAB.T('الدوران مش مجموع مهام: هو أطول مسار. تقصير التموين مش هيسرّع الصعود لو الصعود نفسه هو الطريق الحرج.',
    'A turnaround is not the sum of tasks: it is the longest path. Cutting catering does not speed boarding when boarding is the critical path.'),
  sources: [{ label: 'IATA — Airport Handling Manual (AHM)', url: 'https://www.iata.org/en/publications/manuals/airport-handling-manual/' }]
});
