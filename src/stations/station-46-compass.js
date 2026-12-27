/* ---- station-46-compass.js ----
   المحطة 46: البوصلة. الشمال المغناطيسي مش الشمال الحقيقي، والطائرة بتحرّف أكتر. */
LAB.define({
  num: 46, cat: 'inst',
  title: LAB.T('البوصلة: انحراف وتحرّف', 'The compass: variation and deviation'),
  sub: LAB.T('حقيقي ← مغناطيسي ← بوصلة', 'true → magnetic → compass'),
  idea: LAB.T('المسار الحقيقي 090 مش معناه إن البوصلة تقرا 090. الانحراف الأرضي والتحرّف المعدني بيتغيّروا الرقم مرتين.',
    'A true track of 090 does not mean the compass reads 090. Variation and deviation change the number twice.'),
  fact: LAB.T('`MH = TH − VAR` و`CH = MH − DEV` (شرق موجب في الاتنين). في اللفة البوصلة بتتأخر أو تتقدّم — خطأ الدوران الشمالي.',
    '`MH = TH − VAR` and `CH = MH − DEV` (east positive in both). In a turn the compass lags or leads — the northerly turning error.'),
  formula: 'MH = TH − VAR        CH = MH − DEV        turning error ≈ 30°·sin(TH)',
  params: [LAB.pv('th', 'المسار الحقيقي', 'True heading', '°', 0, 359, 1, 90), LAB.pv('var', 'الانحراف الأرضي', 'Variation', '°', -20, 20, 1, 5),
    LAB.pv('dev', 'التحرّف المعدني', 'Deviation', '°', -10, 10, 0.5, 2)],
  compute: function (p) {
    var mh = ((p.th - p.var) % 360 + 360) % 360, ch = ((mh - p.dev) % 360 + 360) % 360;
    var turnErr = 30 * Math.sin(LAB.rad(p.th));
    return {
      metrics: [LAB.m('الاتجاه المغناطيسي', 'Magnetic heading', mh, '°', 0, 'info'), LAB.m('قراءة البوصلة', 'Compass heading', ch, '°', 0, 'ok'),
        LAB.m('الفرق الكلي', 'Total offset', ((p.th - ch + 540) % 360) - 180, '°', 1), LAB.m('خطأ الدوران', 'Turning error', turnErr, '°', 1, Math.abs(turnErr) > 15 ? 'warn' : 'ok')],
      note: LAB.T('الفرق الكلي هو اللي بيخلي الطيّار يكتب اتجاه البوصلة على الخريطة غلط لو نسا التصحيح.', 'The total offset is how a pilot writes the wrong heading on the plog if the correction is forgotten.')
    };
  },
  draw: function (host, p, o) {
    LAB.rose(host, { w: 520, h: 400, max: 360,
      arrows: [{ deg: p.th, val: 360, color: '#43d9a3', name: LAB.T('حقيقي ' + LAB.fmt(p.th, 0), 'true ' + LAB.fmt(p.th, 0)) },
        { deg: o.metrics[0].value, val: 320, color: '#4cc9f0', name: LAB.T('مغناطيسي', 'magnetic') },
        { deg: o.metrics[1].value, val: 280, color: '#f7b955', name: LAB.T('بوصلة', 'compass') }],
      label: LAB.T('ثلاثة شمالات: حقيقي ومغناطيسي وبوصلة', 'three norths: true, magnetic, compass') });
  },
  takeaway: LAB.T('البوصلة بتقرا المجال المغناطيسي المحلي، مش الشمال الحقيقي. كل تحويل بينهم لازم يكون مكتوب، وإلا الخطأ بيتراكم في المسار.',
    'The compass reads the local magnetic field, not true north. Every conversion has to be written down, or the error accumulates along the route.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, magnetism', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
