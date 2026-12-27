/* ---- station-74-freezing-level.js ----
   المحطة 74: مستوى التجمّد ونوع الجليد. الحرارة بتحدد النوع. */
LAB.define({
  num: 74, cat: 'wx',
  title: LAB.T('مستوى التجمّد ونوع الجليد', 'Freezing level and icing type'),
  sub: LAB.T('صفر مئوية على ارتفاع، والنوع تحته', 'zero degrees at an altitude, and a type below it'),
  idea: LAB.T('كل ما تطلع الحرارة بتنزل. مستوى التجمّد هو الارتفاع اللي عنده الحرارة صفر، وفوقه الجليد بيبقى مختلف النوع.',
    'Temperature falls with height. The freezing level is where it reaches zero, and above it the ice takes a different form.'),
  fact: LAB.T('الجليد الشفاف من 0 لـ‎−10° (ماء كبير)، المختلط من ‎−10 لـ‎−20°، والأبيض من ‎−20 لـ‎−40°. والماء السائل فائق التبريد هو الخطر الحقيقي.',
    'Clear ice from 0 to −10 °C (large droplets), mixed from −10 to −20, rime from −20 to −40. Supercooled liquid water is the real hazard.'),
  formula: 'freezing level = surface T / 2°C per 1000 ft · 1000',
  params: [LAB.pv('t0', 'حرارة السطح', 'Surface temperature', '°C', -10, 35, 1, 12), LAB.pv('alt', 'ارتفاعك', 'Your altitude', 'ft', 0, 25000, 500, 9000)],
  compute: function (p) {
    var lapse = 2, fl = p.t0 > 0 ? p.t0 / lapse * 1000 : 0, tAt = p.t0 - p.alt / 1000 * lapse;
    var type = tAt > 0 ? LAB.t('لا جليد', 'no icing') : tAt > -10 ? LAB.t('جليد شفاف', 'clear ice') : tAt > -20 ? LAB.t('مختلط', 'mixed') : tAt > -40 ? LAB.t('أبيض', 'rime') : LAB.t('قليل', 'little');
    var pts = []; for (var a = 0; a <= 25000; a += 500) pts.push([a, p.t0 - a / 1000 * lapse]);
    return {
      metrics: [LAB.m('مستوى التجمّد', 'Freezing level', fl, 'ft', 0, 'info'), LAB.m('الحرارة عندك', 'Temperature at altitude', tAt, '°C', 1, tAt < 0 && tAt > -20 ? 'bad' : 'ok'),
        LAB.m('نوع الجليد', 'Icing type', type, null, 0, tAt < 0 ? 'warn' : 'ok'), LAB.m('فوق مستوى التجمّد', 'Above freezing level', Math.max(0, p.alt - fl), 'ft', 0)],
      chart: { x: LAB.ax('الارتفاع', 'Altitude', 'ft', 0, 25000), y: LAB.ax('الحرارة', 'Temperature', '°C', -40, Math.max(20, p.t0 + 5)),
        series: [{ pts: pts, color: '#8ecae6', w: 2.6, name: LAB.T('الحرارة مع الارتفاع', 'temperature against altitude') }],
        hlines: [{ y: 0, label: LAB.t('صفر', 'zero'), color: '#4cc9f0' }],
        vlines: [{ x: fl, label: LAB.t('مستوى التجمّد', 'freezing level'), color: '#f7b955' }],
        marks: [{ x: p.alt, y: tAt, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('مستوى التجمّد رقم مهم في التخطيط: فوقه ممكن تلاقي جليد، ونوعه بيتغيّر مع الحرارة. الطبقة بين 0 و‎−20 هي الأخطر.',
    'The freezing level matters in planning: above it you can meet ice, and its type changes with temperature. The 0 to −20 °C band is the worst.'),
  simplified: LAB.T('معدّل سقوط 2° لكل 1000 قدم (تقريب قياسي)؛ الغلاف الحقيقي بيستخدم 1.98° وأحيانًا انعكاسات حرارية.', 'A 2 °C per 1,000 ft lapse (a standard approximation); the real atmosphere uses 1.98 and sometimes inversions.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, icing', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
