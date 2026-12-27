/* ---- station-97-sms-risk.js ----
   المحطة 97: إدارة السلامة ومصفوفة المخاطر. */
LAB.define({
  num: 97, cat: 'hf',
  title: LAB.T('مصفوفة المخاطر SMS', 'The SMS risk matrix'),
  sub: LAB.T('احتمال × شدة = درجة مخاطرة', 'likelihood × severity = risk score'),
  idea: LAB.T('كل خطر بيتقيّم باحتمال وشدة. 5×5 بتدّي درجة، والدرجة بتحدد الإجراء: قبول، تخفيف، أو منع.',
    'Each hazard is scored by likelihood and severity. A 5×5 matrix gives a score, and the score sets the response: accept, mitigate or forbid.'),
  fact: LAB.T('`الخطر = الاحتمال × الشدة`. النطاق 1–6 مقبول، 8–12 مقبول بشروط، 15–25 غير مقبول. التخفيف بيقلّل أحد العاملين.',
    '`risk = likelihood × severity`. Scores 1–6 acceptable, 8–12 tolerable with conditions, 15–25 unacceptable. Mitigation lowers one factor.'),
  formula: 'risk = L × S        mitigate → re-score',
  params: [LAB.pv('l', 'الاحتمال', 'Likelihood', '', 1, 5, 1, 3), LAB.pv('s', 'الشدة', 'Severity', '', 1, 5, 1, 4),
    LAB.pv('ml', 'الاحتمال بعد التخفيف', 'Likelihood after mitigation', '', 1, 5, 1, 2)],
  compute: function (p) {
    var risk = p.l * p.s, after = p.ml * p.s;
    function band(r) { return r >= 15 ? LAB.t('غير مقبول', 'unacceptable') : r >= 8 ? LAB.t('مقبول بشروط', 'tolerable') : LAB.t('مقبول', 'acceptable'); }
    var grid = [];
    for (var i = 1; i <= 5; i++) for (var j = 1; j <= 5; j++) grid.push({ x: j, y: i, v: i * j });
    return {
      metrics: [LAB.m('درجة الخطر', 'Risk score', risk, null, 0, risk >= 15 ? 'bad' : risk >= 8 ? 'warn' : 'ok'),
        LAB.m('التصنيف', 'Band', band(risk), null, 0, risk >= 15 ? 'bad' : risk >= 8 ? 'warn' : 'ok'),
        LAB.m('بعد التخفيف', 'After mitigation', after, null, 0, after >= 8 ? 'warn' : 'ok'),
        LAB.m('التصنيف بعد', 'Band after', band(after), null, 0, after >= 8 ? 'warn' : 'ok')],
      chart: { x: LAB.ax('الشدة', 'Severity', '', 1, 5), y: LAB.ax('الاحتمال', 'Likelihood', '', 1, 5),
        marks: [{ x: p.s, y: p.l, label: LAB.T('قبل', 'before'), color: '#ef6461' }, { x: p.s, y: p.ml, label: LAB.T('بعد', 'after'), color: '#43d9a3' }] }
    };
  },
  takeaway: LAB.T('المصفوفة أداة قرار مش جدول: بتقولك إمتى توقف العملية وإمتى تكمل بشرط. والقرار موثّق مش شفهي.',
    'The matrix is a decision tool, not a table: it says when to stop and when to continue with conditions. And the decision is documented, not verbal.'),
  sources: [{ label: 'ICAO Doc 9859 — Safety Management Manual', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=9859' }]
});
