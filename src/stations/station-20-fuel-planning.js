/* ---- station-20-fuel-planning.js ----
   المحطة 20: تخطيط الوقود. رحلة + احتياطي + بديل + نهائي. */
LAB.define({
  num: 20, cat: 'perf',
  title: LAB.T('تخطيط الوقود والاحتياطي', 'Fuel planning and reserves'),
  sub: LAB.T('كل قطعة وقود ليها سبب، والاحتياطي مش وقود زيادة', 'each fuel block has a reason; reserve is not spare fuel'),
  idea: LAB.T('الوقود مش «رحلة + شوية». رحلة، واحتياطي طارئ 5%، وبديل، و30 دقيقة نهائية. غيّر مسافة البديل وشوف الإجمالي.',
    'Fuel is not “trip plus a bit”: trip, 5% contingency, alternate, and 30 minutes final reserve. Change the alternate and watch the total.'),
  fact: LAB.T('الاحتياطي النهائي 30 دقيقة طيران عند سرعة الانتظار (ICAO/EU-OPS)، والبديل محسوب بمسافته وسرعته. الإجمالي = مجموع القطع + وقود التاكسي.',
    'Final reserve is 30 minutes at holding speed (ICAO/EU-OPS); the alternate is computed from its distance and speed. Total = all blocks plus taxi fuel.'),
  formula: 'block = taxi + trip + 5%·trip + alternate + 30 min holding',
  params: [LAB.pv('dist', 'مسافة الرحلة', 'Trip distance', 'NM', 100, 1500, 10, 600), LAB.pv('gs', 'السرعة الأرضية', 'Ground speed', 'kt', 150, 480, 5, 420),
    LAB.pv('flow', 'الاستهلاك', 'Fuel flow', 'kg/h', 400, 3000, 50, 1600), LAB.pv('alt', 'مسافة البديل', 'Alternate distance', 'NM', 0, 250, 5, 90),
    LAB.pv('taxi', 'وقود التاكسي', 'Taxi fuel', 'kg', 20, 200, 5, 80)],
  compute: function (p) {
    var tTrip = p.dist / p.gs, trip = tTrip * p.flow, cont = 0.05 * trip, altF = p.alt / p.gs * p.flow;
    var hold = 0.5 * p.flow, block = p.taxi + trip + cont + altF + hold, cap = 3000;
    var cats = [{ label: { ar: 'تاكسي', en: 'taxi' }, val: p.taxi, color: '#7d90a8' }, { label: { ar: 'رحلة', en: 'trip' }, val: trip, color: '#43d9a3' },
      { label: { ar: 'طارئ 5%', en: 'contingency' }, val: cont, color: '#4cc9f0' }, { label: { ar: 'بديل', en: 'alternate' }, val: altF, color: '#f7b955' },
      { label: { ar: 'نهائي 30د', en: 'final reserve' }, val: hold, color: '#ef6461' }];
    return {
      metrics: [LAB.m('وقود الرحلة', 'Trip fuel', trip, 'kg', 0), LAB.m('الاحتياطي', 'Contingency', cont, 'kg', 0, 'info'),
        LAB.m('البديل', 'Alternate', altF, 'kg', 0, 'warn'), LAB.m('النهائي', 'Final reserve', hold, 'kg', 0, 'bad'),
        LAB.m('الوقود الكلي', 'Block fuel', block, 'kg', 0, block > cap ? 'bad' : 'ok'), LAB.m('الوقت', 'Trip time', tTrip * 60, 'min', 0)],
      chart: { kind: 'bars', w: 620, h: 300, cats: cats, unit: 'kg' },
      note: block > cap ? LAB.T('الوقود الكلي أكبر من السعة: الرحلة محتاجة محطة وقود أو تقليل الحمولة.', 'Block fuel exceeds capacity: the trip needs a fuel stop or less payload.') : null
    };
  },
  takeaway: LAB.T('الاحتياطي مش وقود زيادة: هو الجزء اللي بيغطي الخطأ والطقس والبديل. أي تقليل فيه بيشتري مسافة صغيرة بسعر مخاطرة كبيرة.',
    'Reserve is not spare fuel: it covers error, weather and the alternate. Cutting it buys a little range at the price of a large risk.'),
  sources: [{ label: 'EASA — EU-OPS 1.255 fuel policy', url: 'https://www.easa.europa.eu/en/document-library/regulations' }]
});
