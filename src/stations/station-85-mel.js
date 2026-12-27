/* ---- station-85-mel.js ----
   المحطة 85: MEL. عطل مسموح بالطيران بشروط. */
LAB.define({
  num: 85, cat: 'ops',
  title: LAB.T('MEL وصلاحية الطيران', 'The MEL and dispatch'),
  sub: LAB.T('عطل ممكن يطير، وعطل لأ', 'one fault may fly, another may not'),
  idea: LAB.T('الـMEL بيقول أي عطل مسموح يتأجّل وإمتى. الفئة A بتحدد أيام، والفئة D بتحدد فترة أطول.',
    'The MEL says which faults may be deferred and for how long. Category A sets days, category D a longer window.'),
  fact: LAB.T('الفئات: A (حسب ما يحدده المشغّل، عادة أيام)، B (3 أيام)، C (10 أيام)، D (120 يومًا). أي عطل خارج الـMEL بيوقف الطائرة.',
    'Categories: A (operator-set, usually days), B (3 days), C (10 days), D (120 days). Any fault outside the MEL grounds the aircraft.'),
  formula: 'deferral limit = category (A/B/C/D)',
  params: [LAB.sel('cat', 'الفئة', 'Category', [['A', 'A', 'A'], ['B', 'B', 'B'], ['C', 'C', 'C'], ['D', 'D', 'D'], ['X', 'خارج MEL', 'not in MEL']]),
    LAB.pv('days', 'أيام من الكشف', 'Days since finding', '', 0, 130, 1, 2)],
  compute: function (p) {
    var L = { A: 3, B: 3, C: 10, D: 120, X: 0 }, lim = L[p.cat], ok = p.days <= lim && p.cat !== 'X';
    return {
      metrics: [LAB.m('الحد', 'Limit', lim, 'days', 0, 'info'), LAB.m('أيام من الكشف', 'Days since finding', p.days, 'days', 0),
        LAB.m('مسموح', 'Dispatch allowed', LAB.t(ok ? 'نعم' : 'لا', ok ? 'yes' : 'no'), null, 0, ok ? 'ok' : 'bad'),
        LAB.m('المتبقي', 'Remaining', Math.max(0, lim - p.days), 'days', 0, ok ? 'ok' : 'bad')],
      chart: { kind: 'bars', w: 600, h: 280, unit: 'days',
        cats: [{ label: { ar: 'A', en: 'A' }, val: 3, color: '#43d9a3' }, { label: { ar: 'B', en: 'B' }, val: 3, color: '#4cc9f0' },
          { label: { ar: 'C', en: 'C' }, val: 10, color: '#f7b955' }, { label: { ar: 'D', en: 'D' }, val: 120, color: '#ef6461' }] },
      note: ok ? null : LAB.T('العطل خارج حدود الـMEL: الطائرة مش مسموح لها بالطيران قبل الإصلاح.', 'The fault is outside the MEL: the aircraft may not fly before repair.')
    };
  },
  takeaway: LAB.T('الـMEL مش تسامح: هو عقد بين المشغّل والسلطة. أي عطل بره الجدول معناه توقف، والقرار مش تقديري.',
    'The MEL is not leniency: it is a contract between operator and authority. A fault outside the list means a grounding, and the decision is not a judgement call.'),
  sources: [{ label: 'EASA — MMEL/MEL (CAT.M.A.301)', url: 'https://www.easa.europa.eu/en/document-library/regulations' }]
});
