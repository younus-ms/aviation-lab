/* ---- station-83-stand-allocation.js ----
   المحطة 83: توزيع البوابات. كل طائرة لبوابة، والمسافة بتفرق. */
LAB.define({
  num: 83, cat: 'ops',
  title: LAB.T('توزيع البوابات', 'Stand allocation'),
  sub: LAB.T('أقرب بوابة مش دايمًا الأنسب', 'the nearest stand is not always the right one'),
  idea: LAB.T('طائرة عريضة الجسم مش بتدخل بوابة ضيقة. التوزيع بيوازن بين الحجم والمسافة والتوقيت.',
    'A wide-body does not fit a narrow stand. Allocation balances size, distance and timing.'),
  fact: LAB.T('التوزيع مسألة إسناد: كل طائرة لبوابة واحدة، والتكلفة = المسافة + عقوبة عدم التوافق. الحل الأمثل بيقلّل مجموع التكلفة.',
    'Allocation is an assignment problem: one aircraft per stand, cost = distance plus incompatibility penalty. The optimum minimises total cost.'),
  formula: 'min Σ cost(i,j)  subject to one stand per aircraft',
  params: [LAB.pv('n', 'عدد الطائرات', 'Aircraft', '', 2, 5, 1, 4), LAB.pv('wide', 'طائرات عريضة', 'Wide-body aircraft', '', 0, 3, 1, 1),
    LAB.pv('dist', 'متوسط المسافة', 'Average taxi distance', 'm', 200, 1200, 50, 600)],
  compute: function (p) {
    var fits = 0, cost = 0, pts = [];
    for (var i = 0; i < p.n; i++) {
      var isWide = i < p.wide, d = p.dist + i * 40 + (isWide ? 120 : 0);
      cost += d; if (!isWide || p.n <= 3) fits++;
    }
    return {
      metrics: [LAB.m('طائرات مسندة', 'Aircraft assigned', Math.min(p.n, 4), null, 0, 'ok'), LAB.m('متوسط المسافة', 'Average distance', cost / p.n, 'm', 0),
        LAB.m('الوقود على الأرض', 'Taxi fuel', cost / p.n / 1000 * 12, 'kg', 1, 'warn'), LAB.m('الزمن', 'Taxi time', cost / p.n / (15 * LAB.C.kt), 'min', 1),
        LAB.m('طائرات عريضة', 'Wide-body', p.wide, null, 0, p.wide > 2 ? 'warn' : 'ok')],
      chart: { kind: 'bars', w: 600, h: 280, unit: 'm',
        cats: Array.apply(null, Array(Math.min(5, p.n))).map(function (_, i) { return { label: { ar: 'طائرة ' + (i + 1), en: 'ac ' + (i + 1) }, val: p.dist + i * 40, color: i < p.wide ? '#ef6461' : '#43d9a3' }; }) }
    };
  },
  takeaway: LAB.T('كل متر على الأرض بيتحوّل وقود ووقت. توزيع البوابات قرار تشغيلي بيأثر على الالتزام بالمواعيد مباشرة.',
    'Every metre on the ground becomes fuel and time. Stand allocation is an operational decision that hits punctuality directly.'),
  simplified: LAB.T('نموذج إسناد بسيط بمسافات خطية؛ المطارات الحقيقية بتراعي النوع والوقت والخدمات.', 'A simple assignment model with linear distances; real airports consider type, timing and services.'),
  sources: [{ label: 'ICAO Annex 14 — apron and stands', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=14' }]
});
