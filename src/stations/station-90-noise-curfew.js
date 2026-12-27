/* ---- station-90-noise-curfew.js ----
   المحطة 90: الضجيج وحظر الليل. الحصة بتحدد الحركات. */
LAB.define({
  num: 90, cat: 'ops',
  title: LAB.T('الضجيج وحظر الليل', 'Noise and the night curfew'),
  sub: LAB.T('كل طائرة ليها حصة ضجيج', 'each aircraft carries a noise quota'),
  idea: LAB.T('المطارات بتحسب حصة ضجيج لكل حركة. الطائرات الأهدأ بتاخد حصة أقل، فتقدر تعمل حركات أكتر في الليل.',
    'Airports count a noise quota per movement. Quieter aircraft use less quota, so more night movements fit.'),
  fact: LAB.T('نظام الكوتا بيوزن الحركة بفئة الضجيج (مثلًا QC/2 للطائرات القديمة وQC/0.25 للحديثة). الحظر قد يكون كامل أو بحصة.',
    'A quota system weights each movement by noise category (say QC/2 for older types and QC/0.25 for modern ones). The curfew may be total or quota-based.'),
  formula: 'quota used = Σ category weight        movements = quota / average weight',
  params: [LAB.pv('quota', 'الحصة الليلية', 'Night quota', 'QC', 20, 200, 5, 80), LAB.pv('old', 'طائرات قديمة', 'Older aircraft', '%', 0, 100, 5, 30),
    LAB.pv('w', 'وزن الحركة القديمة', 'Old aircraft weight', 'QC', 1, 4, 0.25, 2)],
  compute: function (p) {
    var avg = (p.old / 100) * p.w + (1 - p.old / 100) * 0.5, moves = p.quota / avg;
    return {
      metrics: [LAB.m('متوسط الوزن', 'Average weight', avg, 'QC', 2), LAB.m('الحركات الممكنة', 'Possible movements', moves, null, 0, 'ok'),
        LAB.m('الحركات لو كلها حديثة', 'If all modern', p.quota / 0.5, null, 0, 'info'), LAB.m('الحركات لو كلها قديمة', 'If all old', p.quota / p.w, null, 0, 'bad'),
        LAB.m('الخسارة', 'Movements lost', p.quota / 0.5 - moves, null, 0, 'warn')],
      chart: { kind: 'bars', w: 600, h: 280, unit: 'movements',
        cats: [{ label: { ar: 'كلها حديثة', en: 'all modern' }, val: p.quota / 0.5, color: '#43d9a3' }, { label: { ar: 'الحالة', en: 'current mix' }, val: moves, color: '#f7b955' }, { label: { ar: 'كلها قديمة', en: 'all old' }, val: p.quota / p.w, color: '#ef6461' }] }
    };
  },
  takeaway: LAB.T('الضجيج قيد تشغيلي حقيقي: الطائرة الأهدأ بتشتري حركات ليلية. علشان كده تجديد الأسطول بيغيّر جدول الرحلات.',
    'Noise is a real operating constraint: a quieter aircraft buys night movements. That is why fleet renewal changes the timetable.'),
  sources: [{ label: 'ICAO Annex 16 — Environmental protection (noise)', url: 'https://www.icao.int/environmental-protection/Pages/noise.aspx' }]
});
