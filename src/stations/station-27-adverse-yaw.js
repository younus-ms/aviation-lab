/* ---- station-27-adverse-yaw.js ----
   المحطة 27: الانعراج العكسي. الجنيح بيلفّ الطائرة، بس بيجرّ جناح للخلف. */
LAB.define({
  num: 27, cat: 'stab',
  title: LAB.T('الانعراج العكسي والجنيح التفاضلي', 'Adverse yaw and differential ailerons'),
  sub: LAB.T('اللفّة بتجرّ انعراج في العكس', 'the roll drags a yaw the other way'),
  idea: LAB.T('لفّ بالجنيح لليمين: الجناح النازل بيزيد مقاومته فيجرّ الأنف شمال. الجنيح التفاضلي بيقلّل الجرّ ده.',
    'Roll right with aileron: the down-going wing adds drag and pulls the nose left. Differential aileron cuts that drag.'),
  fact: LAB.T('الجناح اللي بيرفع جنيحه للأسفل بيزيد `C_L` و`C_D` معًا، فبيولّد عزم انعراج عكسي. التفاضل بيخلّي الجنيح الصاعد يطلع أكتر من نزول التاني.',
    'The wing whose aileron goes down gains both `C_L` and `C_D` and produces a yaw moment the other way. Differential linkage raises the up-aileron more than the down one.'),
  formula: 'C_l = C_lδa·δa        C_n(adverse) = C_nδa·δa·(1 − 0.8·diff)',
  params: [LAB.pv('da', 'انحراف الجنيح', 'Aileron deflection', '°', 0, 20, 1, 10), LAB.pv('diff', 'التفاضل', 'Differential', '%', 0, 100, 5, 0)],
  compute: function (p) {
    var Cl = 0.0032 * p.da, Cn = -0.0009 * p.da * (1 - 0.8 * p.diff / 100);
    var pts0 = [], pts1 = [];
    for (var d = 0; d <= 20; d += 1) { pts0.push([d, -0.0009 * d]); pts1.push([d, -0.0009 * d * 0.2]); }
    return {
      metrics: [LAB.m('عزم اللف', 'Roll moment C_l', Cl, null, 4, 'ok'), LAB.m('الانعراج العكسي', 'Adverse yaw C_n', Cn, null, 5, 'bad'),
        LAB.m('نسبة الانعراج لللف', 'Yaw/roll ratio', Math.abs(Cn / (Math.abs(Cl) < 1e-9 ? 1e-9 : Cl)), null, 3), LAB.m('دفة مطلوبة', 'Rudder needed', Math.abs(Cn / (Math.abs(Cl) < 1e-9 ? 1e-9 : Cl)) * 12, '°', 1, 'warn')],
      chart: { x: LAB.ax('انحراف الجنيح', 'Aileron deflection', '°', 0, 20), y: LAB.ax('C_n', 'C_n', '', -0.02, 0),
        series: [{ pts: pts0, color: '#ef6461', name: LAB.T('بدون تفاضل', 'no differential') }, { pts: pts1, color: '#43d9a3', name: LAB.T('بتفاضل كامل', 'full differential') }],
        marks: [{ x: p.da, y: Cn, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('اللفّة مش مجرد جنيح: كل لفّة بتحتاج دفة صغيرة تصحّح الانعراج العكسي، وإلا الأنف بيروح عكس اللفّة.',
    'A roll is not aileron alone: every roll needs a touch of rudder to cancel the adverse yaw, or the nose swings the wrong way.'),
  simplified: LAB.T('مشتقّات تمثيلية، والتفاضل مُنمذج كتقليل خطي للانعراج العكسي؛ الطائرات الحقيقية بتستخدم فراشات وربط هندسي.', 'Representative derivatives with differential modelled as a linear reduction of adverse yaw; real aircraft use Frise ailerons and rigging.'),
  sources: [{ label: 'FAA — Airplane Flying Handbook, turns', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook' }]
});
