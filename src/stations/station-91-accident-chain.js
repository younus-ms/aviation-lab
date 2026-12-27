/* ---- station-91-accident-chain.js ----
   المحطة 91: سلسلة الحادث. الحوادث مش سبب واحد. */
LAB.define({
  num: 91, cat: 'hf',
  title: LAB.T('سلسلة الحادث', 'The accident chain'),
  sub: LAB.T('طبقات الجبن السويسري: الثقوب لازم تتوافق', 'Swiss cheese: the holes have to line up'),
  idea: LAB.T('الحادث مش غلطة واحدة: طبقات من الحماية، وكل طبقة فيها ثقوب. لما الثقوب تتوافق، الحادث بيحصل.',
    'An accident is not one mistake: layers of protection, each with holes. When the holes line up, the accident happens.'),
  fact: LAB.T('نموذج ريزون: كل طبقة (تنظيم، إشراف، ظروف، أفعال) ليها ثقوب. الحادث بيحصل لما الثقوب تتوافق في نفس اللحظة.',
    'Reason’s model: every layer (organisation, supervision, preconditions, acts) has holes. An accident needs the holes to align at the same moment.'),
  formula: 'P(accident) = Π P(hole in layer i)  — independent layers only',
  params: [LAB.pv('l1', 'ثقب: تنظيمي', 'Organisational hole', '%', 0, 30, 1, 8), LAB.pv('l2', 'ثقب: إشرافي', 'Supervision hole', '%', 0, 30, 1, 12),
    LAB.pv('l3', 'ثقب: ظروف', 'Precondition hole', '%', 0, 40, 1, 20), LAB.pv('l4', 'ثقب: فعل', 'Act hole', '%', 0, 40, 1, 25)],
  compute: function (p) {
    var ps = [p.l1, p.l2, p.l3, p.l4].map(function (v) { return v / 100; });
    var joint = ps.reduce(function (a, b) { return a * b; }, 1) * 100;
    var pts = []; for (var h = 0; h <= 40; h += 1) pts.push([h, h / 100 * ps[0] * ps[1] * ps[2] * 100]);
    return {
      metrics: [LAB.m('احتمال التوافق', 'Joint probability', joint, '%', 4, joint > 0.1 ? 'bad' : 'ok'),
        LAB.m('أضعف طبقة', 'Weakest layer', Math.max.apply(null, ps) * 100, '%', 0, 'warn'),
        LAB.m('لو أصلحت طبقة', 'Fixing one layer', joint / Math.max(0.01, ps[3]), '%', 4, 'ok'),
        LAB.m('عدد الطبقات', 'Layers', 4, null, 0, 'info')],
      chart: { kind: 'bars', w: 620, h: 280, unit: '%',
        cats: [{ label: { ar: 'تنظيمي', en: 'organisational' }, val: p.l1, color: '#ef6461' }, { label: { ar: 'إشرافي', en: 'supervision' }, val: p.l2, color: '#f79d65' },
          { label: { ar: 'ظروف', en: 'preconditions' }, val: p.l3, color: '#f7b955' }, { label: { ar: 'فعل', en: 'acts' }, val: p.l4, color: '#4cc9f0' }] }
    };
  },
  takeaway: LAB.T('الحادث نتيجة تراكم، مش صدفة. علشان كده التحقيق بيدور على الطبقات كلها، مش على آخر شخص بس.',
    'An accident is an accumulation, not a coincidence. That is why investigation looks at every layer, not just the last person.'),
  simplified: LAB.T('افتراض استقلال الطبقات للتوضيح؛ في الواقع الطبقات مترابطة والاحتمالات مش مستقلة.', 'Layers are assumed independent for clarity; in reality they interact and the probabilities are not independent.'),
  sources: [{ label: 'Reason, Human Error (1990) — Swiss cheese model', url: 'https://www.skybrary.aero/articles/swiss-cheese-model' }]
});
