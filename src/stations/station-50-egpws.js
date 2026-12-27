/* ---- station-50-egpws.js ----
   المحطة 50: EGPWS. تضاريس قدامك، والوقت للاصطدام هو الرقم. */
LAB.define({
  num: 50, cat: 'inst',
  title: LAB.T('تحذير التضاريس EGPWS', 'EGPWS terrain warning'),
  sub: LAB.T('وقت الاصطدام مش الارتفاع', 'time to impact, not height'),
  idea: LAB.T('طائرة على 1500 قدم فوق تضاريس بتطلع بسرعة: التحذير بيعتمد على معدّل الاقتراب، مش على الارتفاع لوحده.',
    'An aircraft 1,500 ft over rising terrain: the warning depends on closure rate, not height alone.'),
  fact: LAB.T('الوقت للاصطدام `t = h_AGL / (معدّل النزول + معدّل صعود التضاريس)`. EGPWS بيستخدم قاعدة تضاريس مخزّنة ورادار ارتفاع.',
    'Time to impact `t = h_AGL / (sink rate + terrain rise rate)`. EGPWS uses a stored terrain database plus the radio altimeter.'),
  formula: 't_impact = h_AGL / (V_sink + V_terrain)        alert if t < 30 s',
  params: [LAB.pv('agl', 'الارتفاع فوق التضاريس', 'Height above terrain', 'ft', 100, 3000, 50, 900), LAB.pv('sink', 'معدّل النزول', 'Sink rate', 'ft/min', 0, 4000, 50, 900),
    LAB.pv('slope', 'صعود التضاريس', 'Terrain rise', 'ft/min', 0, 3000, 50, 600), LAB.pv('gs', 'السرعة الأرضية', 'Ground speed', 'kt', 100, 500, 5, 220)],
  compute: function (p) {
    var closure = p.sink + p.slope, t = closure < 1 ? Infinity : p.agl / closure * 60;
    var dist = p.gs * LAB.C.kt * (isFinite(t) ? t : 0) / 1852;
    return {
      metrics: [LAB.m('معدّل الاقتراب', 'Closure rate', closure, 'ft/min', 0), LAB.m('الوقت للاصطدام', 'Time to impact', isFinite(t) ? t : 0, 's', 1, t < 30 ? 'bad' : 'ok'),
        LAB.m('المسافة الأفقية', 'Horizontal distance', dist, 'NM', 2), LAB.m('التحذير', 'Warning', LAB.t(t < 20 ? 'تحذير' : t < 30 ? 'تنبيه' : 'لا شيء', t < 20 ? 'warning' : t < 30 ? 'caution' : 'none'), null, 0, t < 20 ? 'bad' : t < 30 ? 'warn' : 'ok'),
        LAB.m('الارتفاع الآمن', 'Safe height', 30 * closure / 60, 'ft', 0)],
      chart: { x: LAB.ax('الزمن', 'Time', 's', 0, 60), y: LAB.ax('الارتفاع فوق التضاريس', 'Height above terrain', 'ft', 0, p.agl * 1.1),
        series: [{ pts: [[0, p.agl], [Math.min(60, isFinite(t) ? t : 60), 0]], color: '#ef6461', w: 2.6, name: LAB.T('مسار الاقتراب', 'closure path') }],
        hlines: [{ y: 30 * closure / 60, label: LAB.T('حد التحذير', 'alert height'), color: '#f7b955' }] }
    };
  },
  takeaway: LAB.T('الارتفاع فوق التضاريس لوحده مش مقياس أمان: نفس الارتفاع مع نزول سريع أو تضاريس طالعة بيساوي ثواني قليلة.',
    'Height above terrain alone is not a safety measure: the same height with a fast descent or rising ground is a few seconds.'),
  sources: [{ label: 'FAA — AIM, ground proximity warning systems', url: 'https://www.faa.gov/air_traffic/publications/atpubs/aim_html/' }]
});
