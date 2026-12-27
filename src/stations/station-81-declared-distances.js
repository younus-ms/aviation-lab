/* ---- station-81-declared-distances.js ----
   المحطة 81: المسافات المعلنة. TORA وTODA وASDA وLDA. */
LAB.define({
  num: 81, cat: 'ops',
  title: LAB.T('المسافات المعلنة للمدرج', 'Declared distances'),
  sub: LAB.T('أربع مسافات لكل مدرج، مش واحدة', 'four distances per runway, not one'),
  idea: LAB.T('TORA للإقلاع، TODA مع منطقة الخلوص، ASDA مع منطقة التوقف، وLDA للهبوط. كل واحدة ممكن تكون مختلفة.',
    'TORA for take-off, TODA with the clearway, ASDA with the stopway, and LDA for landing. Each can differ.'),
  fact: LAB.T('`TODA = TORA + clearway`، `ASDA = TORA + stopway`، و`LDA` ممكن تكون أقل لو العتبة متزحلقة. الاختيار بيعتمد على نوع العملية.',
    '`TODA = TORA + clearway`, `ASDA = TORA + stopway`, and LDA can be shorter if the threshold is displaced. The choice depends on the operation.'),
  formula: 'TODA = TORA + CW        ASDA = TORA + SW        LDA ≤ TORA',
  params: [LAB.pv('tora', 'TORA', 'TORA', 'm', 1500, 4000, 50, 3000), LAB.pv('cw', 'منطقة الخلوص', 'Clearway', 'm', 0, 300, 10, 150),
    LAB.pv('sw', 'منطقة التوقف', 'Stopway', 'm', 0, 200, 10, 60), LAB.pv('disp', 'العتبة المتزحلقة', 'Displaced threshold', 'm', 0, 600, 10, 0)],
  compute: function (p) {
    var toda = p.tora + p.cw, asda = p.tora + p.sw, lda = p.tora - p.disp;
    return {
      metrics: [LAB.m('TORA', 'TORA', p.tora, 'm', 0, 'ok'), LAB.m('TODA', 'TODA', toda, 'm', 0), LAB.m('ASDA', 'ASDA', asda, 'm', 0),
        LAB.m('LDA', 'LDA', lda, 'm', 0, lda < p.tora ? 'warn' : 'ok'), LAB.m('فرق LDA عن TORA', 'LDA vs TORA', lda - p.tora, 'm', 0)],
      chart: { kind: 'bars', w: 620, h: 280, unit: 'm',
        cats: [{ label: { ar: 'TORA', en: 'TORA' }, val: p.tora, color: '#43d9a3' }, { label: { ar: 'TODA', en: 'TODA' }, val: toda, color: '#4cc9f0' },
          { label: { ar: 'ASDA', en: 'ASDA' }, val: asda, color: '#f7b955' }, { label: { ar: 'LDA', en: 'LDA' }, val: lda, color: '#ef6461' }] }
    };
  },
  takeaway: LAB.T('الرقم اللي في الدليل مش دايماً طول المدرج. كل عملية ليها مسافة معلنة، واستخدام الغلط بيعني حساب مسافة غلط.',
    'The number in the manual is not always the runway length. Every operation has its declared distance, and using the wrong one means a wrong calculation.'),
  sources: [{ label: 'ICAO Annex 14 — declared distances', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=14' }]
});
