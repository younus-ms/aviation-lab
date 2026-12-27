/* ---- station-94-checklist.js ----
   المحطة 94: قوائم التحقق. الحفظ بيغلط، والقائمة بتمنع. */
LAB.define({
  num: 94, cat: 'hf',
  title: LAB.T('قوائم التحقق والانتقاء', 'Checklists and omission'),
  sub: LAB.T('الذاكرة بتسقط بنود، والقائمة بتفكّرك', 'memory drops items, the list catches them'),
  idea: LAB.T('كل بند في القائمة بيتنسى بنسبة صغيرة. مع 20 بند، احتمال إن بند واحد على الأقل يتنسى بيبقى كبير.',
    'Each checklist item is missed with a small probability. Across 20 items the chance that at least one is missed becomes large.'),
  fact: LAB.T('`P(بند واحد على الأقل) = 1 − (1−p)^n`. لو p=1% وn=20، الاحتمال 18%. علشان كده القوائم بتتقري بصوت عالي ومؤكدة.',
    '`P(at least one) = 1 − (1−p)^n`. At p = 1% and n = 20 that is 18%. That is why checklists are read aloud and challenged.'),
  formula: 'P(miss) = 1 − (1−p)^n',
  params: [LAB.pv('p', 'احتمال نسيان بند', 'Per-item miss rate', '%', 0.1, 5, 0.1, 1), LAB.pv('n', 'عدد البنود', 'Items', '', 5, 40, 1, 20),
    LAB.pv('flow', 'قراءة سريعة؟', 'Rushed reading', '', 0, 1, 1, 0)],
  compute: function (p) {
    var per = p.p * (p.flow ? 2.5 : 1) / 100, miss = 1 - Math.pow(1 - per, p.n);
    var pts = []; for (var n = 5; n <= 40; n += 1) pts.push([n, (1 - Math.pow(1 - per, n)) * 100]);
    return {
      metrics: [LAB.m('نسيان بند', 'At least one missed', miss * 100, '%', 1, miss > 0.15 ? 'bad' : 'ok'), LAB.m('لكل بند', 'Per item', per * 100, '%', 2),
        LAB.m('البنود', 'Items', p.n, null, 0), LAB.m('قراءة متسرّعة', 'Rushed', LAB.t(p.flow ? 'نعم' : 'لا', p.flow ? 'yes' : 'no'), null, 0, p.flow ? 'bad' : 'ok')],
      chart: { x: LAB.ax('عدد البنود', 'Items', '', 5, 40), y: LAB.ax('احتمال نسيان', 'Chance of a miss', '%', 0, 100),
        series: [{ pts: pts, color: '#ef6461', w: 2.6, name: LAB.T('مع عدد البنود', 'against item count') }],
        marks: [{ x: p.n, y: miss * 100, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('القائمة مش شكليات: هي اللي بتمنع خطأ الذاكرة. قراءتها بسرعة بتضاعف احتمال النسيان، والنتيجة مش بتظهر فورًا.',
    'A checklist is not a formality: it prevents memory error. Rushing it multiplies the chance of a miss, and the result does not show immediately.'),
  simplified: LAB.T('نموذج احتمالي مستقل لكل بند؛ في الواقع الأخطاء مترابطة والقوائم بتصمم لتقليل الاعتماد على الذاكرة.', 'An independent per-item probability model; in reality errors correlate and checklists are designed to cut reliance on memory.'),
  sources: [{ label: 'FAA — AC 120-71 (Standard Operating Procedures and Checklists)', url: 'https://www.faa.gov/regulations_policies/advisory_circulars/' }]
});
