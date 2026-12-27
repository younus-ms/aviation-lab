/* ---- station-92-crm.js ----
   المحطة 92: إدارة موارد الطاقم. التواصل حلقة مش اتجاه واحد. */
LAB.define({
  num: 92, cat: 'hf',
  title: LAB.T('إدارة موارد الطاقم CRM', 'Crew resource management'),
  sub: LAB.T('الحلقة: قول، تأكيد، تنفيذ', 'the loop: say, confirm, do'),
  idea: LAB.T('لو الكابتن قال أمر والمساعد ما أكّدش، الحلقة مقطوعة. غيّر نسبة التأكيد وشوف احتمال الخطأ.',
    'If the captain gives an instruction and the first officer does not confirm, the loop is broken. Change the confirmation rate and watch the error.'),
  fact: LAB.T('التواصل الفعّال حلقة مغلقة: إرسال، استقبال، تأكيد. كل ما الحلقة تتقطع، احتمال الخطأ بيزيد أسّيًا مع عدد الخطوات.',
    'Effective communication is a closed loop: send, receive, confirm. Every break multiplies the chance of error with the number of steps.'),
  formula: 'P(success) = p_confirm^n',
  params: [LAB.pv('pc', 'نسبة التأكيد', 'Confirmation rate', '%', 40, 100, 1, 85), LAB.pv('steps', 'عدد الخطوات', 'Steps', '', 1, 10, 1, 5),
    LAB.pv('grad', 'تدرّج السلطة', 'Authority gradient', '', 1, 10, 1, 6)],
  compute: function (p) {
    var ps = Math.pow(p.pc / 100, p.steps), pen = 1 - (p.grad - 1) / 20;
    var pts = []; for (var s = 1; s <= 10; s += 1) pts.push([s, Math.pow(p.pc / 100, s) * 100]);
    return {
      metrics: [LAB.m('احتمال النجاح', 'Success probability', ps * pen * 100, '%', 1, ps * pen < 0.6 ? 'bad' : 'ok'),
        LAB.m('الخطوات', 'Steps', p.steps, null, 0), LAB.m('تأثير التدرّج', 'Gradient effect', pen * 100, '%', 0, p.grad > 7 ? 'warn' : 'ok'),
        LAB.m('احتمال الخطأ', 'Error probability', (1 - ps * pen) * 100, '%', 1, 'warn')],
      chart: { x: LAB.ax('عدد الخطوات', 'Steps', '', 1, 10), y: LAB.ax('النجاح', 'Success', '%', 0, 100),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('النجاح مع الخطوات', 'success against steps') }],
        marks: [{ x: p.steps, y: ps * 100, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('CRM مش «كن لطيف»: هو إجراءات بتضمن إن المعلومة وصلت واتأكدت. الحلقة المغلقة بتمنع الخطأ قبل ما يحصل.',
    'CRM is not “be nice”: it is procedures that make sure information arrived and was confirmed. A closed loop prevents the error before it happens.'),
  sources: [{ label: 'FAA — AC 120-51 (Crew Resource Management)', url: 'https://www.faa.gov/regulations_policies/advisory_circulars/' }]
});
