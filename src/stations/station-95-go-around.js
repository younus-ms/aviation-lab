/* ---- station-95-go-around.js ----
   المحطة 95: قرار الهبوط أو الدوران. مسافة الهبوط المتاحة. */
LAB.define({
  num: 95, cat: 'hf',
  title: LAB.T('قرار الهبوط أو الدوران', 'Land or go around'),
  sub: LAB.T('المتاح مقابل المطلوب + 15%', 'available against required plus 15%'),
  idea: LAB.T('مسافة الهبوط المطلوبة بتزيد مع السرعة والحرارة والوزن. لو المتاح أقل من المطلوب + هامش، القرار هو الدوران.',
    'Required landing distance grows with speed, heat and weight. If available is less than required plus margin, the decision is a go-around.'),
  fact: LAB.T('`LDR` المطلوبة = المسافة الفعلية × 1.15 (هامش التشغيل). لو LDA أقل، الهبوط مش مضمون حتى لو الطائرة قادرة.',
    'Required LDR = actual distance × 1.15 (operational margin). If LDA is smaller, the landing is not assured even if the aircraft could do it.'),
  formula: 'required = actual · 1.15        land if LDA ≥ required',
  params: [LAB.pv('lda', 'المسافة المتاحة', 'LDA', 'm', 1200, 4000, 50, 2000), LAB.pv('speed', 'سرعة اللمس', 'Touchdown speed', 'kt', 110, 160, 1, 135),
    LAB.pv('wt', 'الوزن', 'Mass', 'kg', 40000, 70000, 500, 55000), LAB.pv('wind', 'ريح أمامية', 'Headwind', 'kt', -10, 20, 1, 5)],
  compute: function (p) {
    var base = 900, vf = Math.pow(p.speed / 135, 2), wf = p.wt / 55000, wdf = Math.max(0.7, 1 - p.wind * 0.015);
    var actual = base * vf * wf * wdf, required = actual * 1.15, ok = p.lda >= required;
    return {
      metrics: [LAB.m('المسافة الفعلية', 'Actual distance', actual, 'm', 0), LAB.m('المطلوبة', 'Required', required, 'm', 0, 'warn'),
        LAB.m('المتاحة', 'Available', p.lda, 'm', 0), LAB.m('الهامش', 'Margin', p.lda - required, 'm', 0, ok ? 'ok' : 'bad'),
        LAB.m('القرار', 'Decision', LAB.t(ok ? 'هبوط' : 'دوران', ok ? 'land' : 'go around'), null, 0, ok ? 'ok' : 'bad')],
      chart: { kind: 'bars', w: 600, h: 280, unit: 'm',
        cats: [{ label: { ar: 'فعلية', en: 'actual' }, val: actual, color: '#4cc9f0' }, { label: { ar: 'مطلوبة', en: 'required' }, val: required, color: '#f7b955' }, { label: { ar: 'متاحة', en: 'available' }, val: p.lda, color: ok ? '#43d9a3' : '#ef6461' }] },
      note: ok ? null : LAB.T('المتاح أقل من المطلوب: الدوران هو القرار الصح، والهبوط هيبقى غير مضمون.', 'Available is below required: the go-around is the right call, and the landing would not be assured.')
    };
  },
  takeaway: LAB.T('قرار الدوران بيتاخد قبل ما توصل العتبة، بالأرقام. الانتظار لحد ما تكون على الأرض بيحوّل القرار لرد فعل.',
    'The go-around is decided before the threshold, with numbers. Waiting until you are on the ground turns a decision into a reaction.'),
  simplified: LAB.T('نموذج مسافة بمقاييس سرعة ووزن وريح؛ الأرقام الحقيقية من جداول الطائرة.', 'A distance model scaling with speed, mass and wind; real figures come from the aircraft tables.'),
  sources: [{ label: 'FAA — Airplane Flying Handbook, go-around', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook' }]
});
