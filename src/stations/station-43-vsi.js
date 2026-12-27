/* ---- station-43-vsi.js ----
   المحطة 43: مؤشّر معدّل الصعود. بيقيس معدّل تغيّر الضغط، وفيه تأخير. */
LAB.define({
  num: 43, cat: 'inst',
  title: LAB.T('مؤشّر معدّل الصعود والتأخير', 'The VSI and its lag'),
  sub: LAB.T('بيقرأ الضغط، والتأخير بيخليه يكذب لحظة', 'it reads pressure, and lag makes it lie briefly'),
  idea: LAB.T('ابدأ صعود 1000 قدم/دقيقة: المؤشّر هيوصل للرقم بعد ثواني، ومش هيوصله فورًا.',
    'Start a 1,000 ft/min climb: the needle reaches the number after a few seconds, not instantly.'),
  fact: LAB.T('`ROC = −(dp/dt)/(ρg)`. المؤشّر فيه تسريب معاير بيخلّيه يستجيب كالنظام من الدرجة الأولى بثابت زمن `τ` (عادة 3–7 ثواني).',
    '`ROC = −(dp/dt)/(ρg)`. A calibrated leak makes the instrument respond as a first-order system with time constant `τ` (typically 3–7 s).'),
  formula: 'ROC = −(dp/dt)/(ρ·g)        indication = ROC·(1 − e^(−t/τ))',
  params: [LAB.pv('roc', 'معدّل الصعود الحقيقي', 'True rate of climb', 'ft/min', -2000, 3000, 50, 1000), LAB.pv('tau', 'ثابت الزمن', 'Time constant', 's', 1, 10, 0.5, 4)],
  compute: function (p) {
    var pts = [], t63 = p.tau, t90 = 2.3 * p.tau;
    for (var t = 0; t <= 30; t += 0.2) pts.push([t, p.roc * (1 - Math.exp(-t / p.tau))]);
    var at5 = p.roc * (1 - Math.exp(-5 / p.tau));
    return {
      metrics: [LAB.m('القراءة النهائية', 'Final indication', p.roc, 'ft/min', 0), LAB.m('بعد 5 ثواني', 'After 5 s', at5, 'ft/min', 0, 'warn'),
        LAB.m('الوصول لـ63%', 'Time to 63%', t63, 's', 1), LAB.m('الوصول لـ90%', 'Time to 90%', t90, 's', 1),
        LAB.m('الخطأ عند 5 ثواني', 'Error at 5 s', p.roc - at5, 'ft/min', 0, 'bad')],
      chart: { x: LAB.ax('الزمن', 'Time', 's', 0, 30), y: LAB.ax('القراءة', 'Indication', 'ft/min', Math.min(0, p.roc) * 1.1, Math.max(100, p.roc * 1.1)),
        series: [{ pts: pts, color: '#4cc9f0', w: 2.6, name: LAB.T('قراءة المؤشّر', 'instrument indication') }],
        hlines: [{ y: p.roc, label: LAB.T('الحقيقي', 'true rate'), color: '#43d9a3' }] }
    };
  },
  takeaway: LAB.T('المؤشّر مش بيكذب، هو بس متأخر. علشان كده الطيّار بيقرأ الاتجاه قبل الرقم، ومش بيصحّح بعنف على قراءة لحظية.',
    'The instrument does not lie, it lags. That is why pilots read the trend before the number and avoid correcting hard on an instant reading.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, VSI', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
