/* ---- station-65-wake-turbulence.js ----
   المحطة 65: اضطراب المستيقظ. الوزن بيحدد الفئة، والفئة بتحدد الفاصل. */
LAB.define({
  num: 65, cat: 'atc',
  title: LAB.T('اضطراب المستيقظ والفصل', 'Wake turbulence separation'),
  sub: LAB.T('الثقيل بيسيب دوامات، والخفيف بيتأثر', 'heavy aircraft leave vortices, light ones feel them'),
  idea: LAB.T('طائرة خفيفة ورا ثقيلة محتاجة فاصل زمني أكبر. غيّر الفئات وشوف الفاصل المطلوب.',
    'A light aircraft behind a heavy needs a longer gap. Change the categories and see the required spacing.'),
  fact: LAB.T('الفئات: Super وHeavy وMedium وLight. الفاصل الزمني (دقايق) بيزيد مع فرق الوزن: خفيف ورا ثقيل 5–6 دقايق، متوسط ورا ثقيل 4.',
    'Categories: Super, Heavy, Medium, Light. Time separation grows with the weight difference: light behind heavy 5–6 minutes, medium behind heavy 4.'),
  formula: 'time separation = f(leader category, follower category)',
  params: [LAB.sel('lead', 'الطائرة الأمامية', 'Leader', [['H', 'ثقيلة', 'Heavy'], ['M', 'متوسطة', 'Medium'], ['L', 'خفيفة', 'Light']]),
    LAB.sel('follow', 'الطائرة الخلفية', 'Follower', [['H', 'ثقيلة', 'Heavy'], ['M', 'متوسطة', 'Medium'], ['L', 'خفيفة', 'Light']]),
    LAB.pv('v', 'سرعة الاقتراب', 'Approach speed', 'kt', 100, 160, 5, 130)],
  compute: function (p) {
    var T = { HH: 2, HM: 2, HL: 2, MH: 2, MM: 2, ML: 2, LH: 3, LM: 3, LL: 2 };
    var key = p.lead + p.follow, mins = T[key] || 2;
    if (p.lead === 'H' && p.follow === 'L') mins = 5;
    if (p.lead === 'H' && p.follow === 'M') mins = 4;
    if (p.lead === 'M' && p.follow === 'L') mins = 3;
    var dist = p.v * mins / 60;
    return {
      metrics: [LAB.m('الفاصل الزمني', 'Time separation', mins, 'min', 0, mins >= 4 ? 'warn' : 'ok'),
        LAB.m('الفاصل المكاني', 'Distance separation', dist, 'NM', 1), LAB.m('الفئة', 'Pair', p.lead + ' → ' + p.follow, null, 0, 'info'),
        LAB.m('شدة الدوامة', 'Vortex strength', p.lead === 'H' ? 100 : p.lead === 'M' ? 60 : 25, '%', 0, 'warn')],
      chart: { kind: 'bars', w: 600, h: 280, unit: 'min',
        cats: [{ label: { ar: 'ثقيل', en: 'heavy' }, val: 5, color: '#ef6461' }, { label: { ar: 'متوسط', en: 'medium' }, val: 4, color: '#f7b955' }, { label: { ar: 'خفيف', en: 'light' }, val: 3, color: '#43d9a3' }] }
    };
  },
  takeaway: LAB.T('الدوامات بتسقط وتبعد، والفاصل بيدّي وقت لها. الطائرة الخفيفة اللي بتدخل بدري بتلاقي الدوامة في أقوى حالاتها.',
    'Vortices sink and drift, and the gap gives them time. A light aircraft cutting in early meets the vortex at its strongest.'),
  simplified: LAB.T('أزمنة ICAO/FAA التمثيلية لفئات الوزن؛ القيم الدقيقة بتعتمد على المسافة والريح ونوع الطائرة.', 'Representative ICAO/FAA category times; exact values depend on distance, wind and type.'),
  sources: [{ label: 'ICAO Doc 4444 — wake turbulence separation', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=4444' }]
});
