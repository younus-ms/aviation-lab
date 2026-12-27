/* ---- station-93-fatigue.js ----
   المحطة 93: الإجهاد. ساعات العمل والقاعدة اليومية. */
LAB.define({
  num: 93, cat: 'hf',
  title: LAB.T('الإجهاد وحدود ساعات الطيران', 'Fatigue and flight time limits'),
  sub: LAB.T('الساعة البيولوجية مش ساعة الحائط', 'the body clock is not the wall clock'),
  idea: LAB.T('طيران في وقت متأخر بعد يوم طويل بيضاعف الإجهاد. غيّر وقت البدء ومدة العمل وشوف الحد.',
    'Flying late after a long day multiplies fatigue. Change the start time and duty length and watch the limit.'),
  fact: LAB.T('قواعد FTL بتحدد أقصى مدة عمل حسب وقت البدء وعدد القطاعات. العمل الليلي بيقلّل الحد، والراحة بتعيده.',
    'FTL rules set a maximum duty length from start time and sectors. Night duty lowers the limit, and rest resets it.'),
  formula: 'max duty = base − night penalty − sector penalty + rest credit',
  params: [LAB.pv('start', 'وقت البدء', 'Report time', ':00', 0, 23, 1, 22), LAB.pv('sectors', 'عدد القطاعات', 'Sectors', '', 1, 6, 1, 4),
    LAB.pv('rest', 'الراحة قبل', 'Rest before', 'h', 8, 24, 1, 12)],
  compute: function (p) {
    var base = 13, night = (p.start >= 22 || p.start < 6) ? 2 : p.start >= 18 ? 1 : 0;
    var secPen = Math.max(0, p.sectors - 2) * 0.5, restCredit = p.rest >= 14 ? 1 : p.rest >= 12 ? 0.5 : 0;
    var limit = base - night - secPen + restCredit;
    return {
      metrics: [LAB.m('الحد الأقصى', 'Maximum duty', limit, 'h', 1, limit < 10 ? 'warn' : 'ok'), LAB.m('عقوبة الليل', 'Night penalty', night, 'h', 1),
        LAB.m('عقوبة القطاعات', 'Sector penalty', secPen, 'h', 1), LAB.m('رصيد الراحة', 'Rest credit', restCredit, 'h', 1, 'info'),
        LAB.m('الساعة البيولوجية', 'Body clock', LAB.t(p.start >= 22 || p.start < 6 ? 'ليل' : 'نهار', p.start >= 22 || p.start < 6 ? 'night' : 'day'), null, 0, night ? 'warn' : 'ok')],
      chart: { kind: 'bars', w: 600, h: 280, unit: 'h',
        cats: [{ label: { ar: 'الأساس', en: 'base' }, val: 13, color: '#4cc9f0' }, { label: { ar: 'بعد الخصم', en: 'after deductions' }, val: limit, color: limit < 10 ? '#ef6461' : '#43d9a3' }] }
    };
  },
  takeaway: LAB.T('الإجهاد مش ضعف شخصي: هو قيد فسيولوجي. القواعد بتحدد الحد، والقرار الصح إنك متطيرش لو وصلت له.',
    'Fatigue is not personal weakness: it is a physiological limit. Rules set the boundary, and the right decision is not to fly at it.'),
  simplified: LAB.T('نموذج مبسّط لقواعد FTL (أساس 13 ساعة، خصومات)؛ القواعد الفعلية أطول وبتعتمد على السلطة.', 'A simplified FTL model (13-hour base with deductions); actual rules are longer and authority-specific.'),
  sources: [{ label: 'EASA — Flight Time Limitations (ORO.FTL)', url: 'https://www.easa.europa.eu/en/document-library/regulations' }]
});
