/* ---- station-86-maintenance.js ----
   المحطة 86: فحوص الصيانة. A وC وD بفواصل مختلفة. */
LAB.define({
  num: 86, cat: 'ops',
  title: LAB.T('فحوص الصيانة والفواصل', 'Maintenance checks and intervals'),
  sub: LAB.T('كل فحص ليه فاصل بالساعات أو الأشهر', 'each check has an hour or calendar interval'),
  idea: LAB.T('الفحص A كل 500 ساعة طيران، والـC كل 4000، والـD كل 24000. زوّد الاستخدام وشوف الفحص الجاي إمتى.',
    'The A check every 500 flight hours, the C every 4,000 and the D every 24,000. Raise utilisation and see when the next check lands.'),
  fact: LAB.T('الفواصل بتُحدَّد بالساعات أو الدورات أو التقويم، أيهما أسبق. الاستخدام العالي بيقصّر الفاصل الزمني التقويمي.',
    'Intervals are set in hours, cycles or calendar, whichever comes first. High utilisation shortens the calendar interval.'),
  formula: 'next check = min(hours interval, calendar interval)',
  params: [LAB.pv('util', 'ساعات الطيران شهريًا', 'Monthly flight hours', 'h', 100, 600, 10, 300), LAB.pv('fh', 'ساعات منذ آخر A', 'Hours since last A', 'h', 0, 500, 10, 200),
    LAB.pv('days', 'أيام تشغيل شهريًا', 'Operating days per month', '', 10, 30, 1, 26)],
  compute: function (p) {
    var remA = 500 - p.fh, daysA = remA / p.util * 30, aPerYear = p.util * 12 / 500, cPerYear = p.util * 12 / 4000;
    return {
      metrics: [LAB.m('المتبقي للـA', 'Hours to A check', remA, 'h', 0, remA < 100 ? 'warn' : 'ok'), LAB.m('بالأيام', 'In days', daysA, 'days', 0),
        LAB.m('فحوص A سنويًا', 'A checks per year', aPerYear, null, 1), LAB.m('فحوص C سنويًا', 'C checks per year', cPerYear, null, 2),
        LAB.m('أيام توقف سنويًا', 'Grounding days per year', aPerYear * 1 + cPerYear * 10, 'days', 0, 'warn')],
      chart: { kind: 'bars', w: 600, h: 280, unit: 'h',
        cats: [{ label: { ar: 'A', en: 'A' }, val: 500, color: '#43d9a3' }, { label: { ar: 'C', en: 'C' }, val: 4000, color: '#f7b955' }, { label: { ar: 'D', en: 'D' }, val: 24000, color: '#ef6461' }] }
    };
  },
  takeaway: LAB.T('الصيانة بتستهلك سعة الطائرة: كل ساعة طيران بتقرّب فحص، وكل فحص بياخد أيام من التشغيل. التخطيط بيوازن الاتنين.',
    'Maintenance consumes aircraft capacity: every flight hour brings a check, and every check takes days out of service. Planning balances the two.'),
  sources: [{ label: 'EASA Part-M / FAA AC 120-16 (maintenance programmes)', url: 'https://www.easa.europa.eu/en/document-library/regulations' }]
});
