/* ---- station-59-flight-planning.js ----
   المحطة 59: خطة الرحلة. كل قطعة مسافة ووقود ووقت. */
LAB.define({
  num: 59, cat: 'nav',
  title: LAB.T('خطة الرحلة: قطع ووقود', 'The flight plan: legs and fuel'),
  sub: LAB.T('اجمع المسافات والزمن والوقود', 'add up distance, time and fuel'),
  idea: LAB.T('كل قطعة ليها مسافة وسرعة أرضية، والوقود بيتجمع مع الوقت. غيّر سرعة قطعة وشوف الإجمالي بيتغيّر.',
    'Every leg has a distance and a ground speed; fuel accumulates with time. Change one leg’s speed and watch the total move.'),
  fact: LAB.T('زمن القطعة = المسافة/GS، والوقود = الزمن × الاستهلاك. الإجمالي مجموع القطع، والاحتياطي بيتضاف بعده.',
    'Leg time = distance/GS and fuel = time × flow. The total is the sum of the legs, with reserves added after.'),
  formula: 't_leg = d/GS        fuel_leg = t_leg·flow',
  params: [LAB.pv('d1', 'القطعة 1', 'Leg 1', 'NM', 20, 400, 5, 120), LAB.pv('d2', 'القطعة 2', 'Leg 2', 'NM', 20, 400, 5, 180),
    LAB.pv('d3', 'القطعة 3', 'Leg 3', 'NM', 20, 400, 5, 90), LAB.pv('gs', 'السرعة الأرضية', 'Ground speed', 'kt', 90, 300, 5, 150),
    LAB.pv('flow', 'الاستهلاك', 'Fuel flow', 'kg/h', 20, 300, 5, 45)],
  compute: function (p) {
    var legs = [p.d1, p.d2, p.d3], times = legs.map(function (d) { return d / p.gs * 60; });
    var totalT = times.reduce(function (a, b) { return a + b; }, 0), totalD = legs.reduce(function (a, b) { return a + b; }, 0);
    var fuel = totalT / 60 * p.flow;
    return {
      metrics: [LAB.m('المسافة الكلية', 'Total distance', totalD, 'NM', 0), LAB.m('الزمن الكلي', 'Total time', totalT, 'min', 0),
        LAB.m('الوقود', 'Fuel', fuel, 'kg', 1, 'ok'), LAB.m('متوسط السرعة', 'Average speed', totalD / (totalT / 60), 'kt', 0),
        LAB.m('الوقود مع الاحتياطي', 'Fuel with reserve', fuel * 1.25, 'kg', 1, 'warn')],
      chart: { kind: 'bars', w: 620, h: 300, unit: 'min',
        cats: legs.map(function (d, i) { return { label: { ar: 'قطعة ' + (i + 1), en: 'leg ' + (i + 1) }, sub: { ar: d + ' NM', en: d + ' NM' }, val: times[i], color: ['#43d9a3', '#4cc9f0', '#f7b955'][i] }; }) },
      table: { cols: [{ ar: 'القطعة', en: 'Leg' }, { ar: 'المسافة', en: 'Distance' }, { ar: 'الزمن', en: 'Time' }, { ar: 'الوقود', en: 'Fuel' }],
        rows: legs.map(function (d, i) { return ['Leg ' + (i + 1), d + ' NM', LAB.fmt(times[i], 0) + ' min', LAB.fmt(times[i] / 60 * p.flow, 1) + ' kg']; }), d: 0 }
    };
  },
  takeaway: LAB.T('الخطة مجموع أجزاء، مش رقم واحد. أي قطعة أبطأ بتزيد الزمن والوقود، والاحتياطي بيتحسب على الإجمالي مش على الرحلة بس.',
    'A plan is a sum of parts, not one number. A slower leg adds time and fuel, and the reserve is computed on the total, not just the trip.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, flight planning', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
