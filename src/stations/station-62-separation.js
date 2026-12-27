/* ---- station-62-separation.js ----
   المحطة 62: الفصل. 1000 قدم رأسي أو 5 ميل أفقي. */
LAB.define({
  num: 62, cat: 'atc',
  title: LAB.T('الفصل بين الطائرات', 'Separation between aircraft'),
  sub: LAB.T('رأسي 1000 قدم، أفقي 5 ميل', '1,000 ft vertical, 5 NM lateral'),
  idea: LAB.T('قرّب طائرتين: الفصل مقبول طول ما فيه 1000 قدم رأسي أو 5 ميل أفقي. أول ما الاتنين يقلّوا، بيبقى تصادم محتمل.',
    'Bring two aircraft together: separation holds while there is 1,000 ft vertically or 5 NM laterally. When both shrink, it is a loss of separation.'),
  fact: LAB.T('معيار الفصل الراداري عادة 5 NM و1000 قدم (أو 3 NM داخل مناطق معيّنة). `الفصل = max(Δh/1000, d/5)` — لو أكبر من 1 فهو مقبول.',
    'Radar separation is typically 5 NM and 1,000 ft (3 NM in some areas). `margin = max(Δh/1000, d/5)` — above 1 means separated.'),
  formula: 'margin = max(|Δh|/1000, d/5)        separated if margin ≥ 1',
  params: [LAB.pv('dh', 'فرق الارتفاع', 'Altitude difference', 'ft', 0, 4000, 50, 800), LAB.pv('d', 'المسافة الأفقية', 'Lateral distance', 'NM', 0.5, 15, 0.1, 4),
    LAB.pv('closing', 'سرعة التقارب', 'Closing speed', 'kt', 0, 900, 10, 500)],
  compute: function (p) {
    var m = Math.max(Math.abs(p.dh) / 1000, p.d / 5), sep = m >= 1, t = p.closing > 0 ? p.d / (p.closing / 3600) : Infinity;
    return {
      metrics: [LAB.m('هامش الفصل', 'Separation margin', m, null, 2, sep ? 'ok' : 'bad'), LAB.m('الحالة', 'State', LAB.t(sep ? 'مفصولة' : 'فقدان فصل', sep ? 'separated' : 'loss of separation'), null, 0, sep ? 'ok' : 'bad'),
        LAB.m('الزمن للتقارب', 'Time to merge', isFinite(t) ? t : 0, 's', 0, t < 60 ? 'bad' : 'ok'), LAB.m('المطلوب أفقيًا', 'Required laterally', 5, 'NM', 1),
        LAB.m('المطلوب رأسيًا', 'Required vertically', 1000, 'ft', 0)],
      chart: { kind: 'bars', w: 600, h: 280, unit: '',
        cats: [{ label: { ar: 'رأسي', en: 'vertical' }, val: Math.abs(p.dh) / 1000, color: '#4cc9f0' }, { label: { ar: 'أفقي', en: 'lateral' }, val: p.d / 5, color: '#f7b955' }] },
      note: sep ? null : LAB.T('فقدان فصل: لازم تدخّل فوري (تغيير ارتفاع أو اتجاه).', 'Loss of separation: immediate intervention (level or heading change).')
    };
  },
  takeaway: LAB.T('الفصل مش مسافة واحدة: ممكن تكون 900 قدم فوق بعض ومقبول لو أفقيًا 6 ميل. القاعدة إن واحد منهم يكفي.',
    'Separation is not one distance: 900 ft apart vertically is fine at 6 NM laterally. One of the two is enough.'),
  sources: [{ label: 'ICAO Doc 4444 — PANS-ATM, separation', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=4444' }]
});
