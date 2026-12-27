/* ---- station-98-occurrence-reporting.js ----
   المحطة 98: الإبلاغ عن الأحداث. ثقافة عادلة = إبلاغ أكتر. */
LAB.define({
  num: 98, cat: 'hf',
  title: LAB.T('الإبلاغ عن الأحداث', 'Occurrence reporting'),
  sub: LAB.T('الثقافة العادلة بتزوّد الإبلاغ مش الأخطاء', 'just culture raises reporting, not errors'),
  idea: LAB.T('لو العقوبة على أي خطأ، الناس بتبطّل تبلّغ. الإبلاغ بيقل، والمخاطر بتختفي من الإحصاءات مش من الواقع.',
    'If every error is punished, people stop reporting. Reports fall, and the risks disappear from the statistics, not from reality.'),
  fact: LAB.T('الإبلاغ الطوعي بيغطي الحوادث الصغيرة (precursors) اللي الإبلاغ الإلزامي مش بيشوفها. نسبة الإبلاغ بتحدد قدرة النظام على التعلم.',
    'Voluntary reporting covers the small occurrences that mandatory reporting never sees. The reporting ratio sets how much the system can learn.'),
  formula: 'observed risk = events × reporting rate',
  params: [LAB.pv('events', 'أحداث حقيقية', 'Actual events', '', 10, 500, 5, 120), LAB.pv('rate', 'نسبة الإبلاغ', 'Reporting rate', '%', 5, 95, 1, 40),
    LAB.pv('punish', 'عقوبة على الخطأ', 'Punishment for error', '', 0, 1, 1, 1)],
  compute: function (p) {
    var rate = p.rate * (p.punish ? 0.5 : 1), reported = p.events * rate / 100, hidden = p.events - reported;
    var pts = []; for (var r = 5; r <= 95; r += 5) pts.push([r, p.events * r / 100]);
    return {
      metrics: [LAB.m('مُبلَّغ عنه', 'Reported', reported, 'events', 0, 'ok'), LAB.m('مخفي', 'Unreported', hidden, 'events', 0, 'bad'),
        LAB.m('نسبة الإبلاغ', 'Reporting rate', rate, '%', 0, rate < 40 ? 'bad' : 'ok'),
        LAB.m('قدرة التعلم', 'Learning capacity', rate, '%', 0, rate < 40 ? 'warn' : 'ok')],
      chart: { x: LAB.ax('نسبة الإبلاغ', 'Reporting rate', '%', 5, 95), y: LAB.ax('المُبلَّغ عنه', 'Reported events', '', 0, p.events),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('الأحداث المعروفة', 'known events') }],
        marks: [{ x: rate, y: reported, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الإبلاغ مش وشاية: هو الطريقة الوحيدة لمعرفة المخاطر قبل الحادث. العقوبة على الخطأ بتقتل الإبلاغ، وبالتالي بتقتل السلامة.',
    'Reporting is not snitching: it is the only way to see risk before an accident. Punishing error kills reporting, and reporting is safety.'),
  sources: [{ label: 'ICAO Annex 19 — Safety Management', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=19' }]
});
