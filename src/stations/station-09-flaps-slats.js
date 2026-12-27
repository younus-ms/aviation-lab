/* ---- station-09-flaps-slats.js ----
   المحطة 9: التهبيط. بيرفع C_Lmax وبيزود المقاومة، فالاقتراب أبطأ. */
LAB.define({
  num: 9, cat: 'aero',
  title: LAB.T('التهبيط والشرائح: رفع أكتر وسرعة أقل', 'Flaps and slats: more lift, lower speed'),
  sub: LAB.T('كل درجة تهبيط بتشتري C_Lmax وبتكلّف مقاومة', 'each flap setting buys C_Lmax and costs drag'),
  idea: LAB.T('حرّك التهبيط من 0 لـ40: سرعة الانهيار بتنزل وسرعة الاقتراب معاها، لكن المقاومة بتزيد والدفع المطلوب كذلك.',
    'Move the flaps from 0 to 40: stall and approach speeds fall, but drag and the thrust needed rise.'),
  fact: LAB.T('`V_s = √(2W/(ρS·C_Lmax))`؛ زيادة `C_Lmax` بـ25% بتنزّل `V_s` بحوالي 11% (جذر النسبة)، وسرعة الاقتراب عادة 1.3×`V_s`.',
    '`V_s = √(2W/(ρS·C_Lmax))`; 25% more `C_Lmax` cuts `V_s` by about 11% (square root), and approach speed is usually 1.3×`V_s`.'),
  formula: 'V_s = √(2W/(ρ·S·C_Lmax))        V_app = 1.3·V_s',
  params: [LAB.pv('m', 'الكتلة', 'Mass', 'kg', 700, 1400, 10, 900), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 10000, 500, 0),
    LAB.sel('flap', 'درجة التهبيط', 'Flap setting', [[0, '0° نظيف', '0° clean'], [10, '10°', '10°'], [20, '20°', '20°'], [30, '30°', '30°'], [40, '40° كامل', '40° full']])],
  compute: function (p) {
    var FL = [[0, 0, 0], [10, 0.45, 0.008], [20, 0.85, 0.022], [30, 1.25, 0.048], [40, 1.55, 0.095]];
    var isa = LAB.isa(p.alt), W = p.m * LAB.C.g, S = 28;
    function vs(d) { return Math.sqrt(2 * W / (isa.rho * S * (1.45 + d))) / LAB.C.kt; }
    var row = FL.filter(function (f) { return f[0] === p.flap; })[0] || FL[0];
    var Vs = vs(row[1]), VsClean = vs(0);
    var cats = FL.map(function (f) { return { label: { ar: f[0] + '°', en: f[0] + '°' }, val: vs(f[1]), color: f[0] === p.flap ? '#f7b955' : '#3d5a75' }; });
    return {
      metrics: [LAB.m('C_Lmax', 'C_Lmax', 1.45 + row[1], null, 2, 'ok'), LAB.m('سرعة الانهيار', 'Stall speed', Vs, 'kt', 0),
        LAB.m('سرعة الاقتراب 1.3 Vs', 'Approach speed 1.3 Vs', 1.3 * Vs, 'kt', 0, 'info'), LAB.m('ΔC_D0', 'ΔC_D0', row[2], null, 3, 'warn'),
        LAB.m('الخفض عن النظيف', 'Reduction vs clean', (1 - Vs / VsClean) * 100, '%', 1)],
      chart: { kind: 'bars', w: 620, h: 300, cats: cats, unit: 'kt' },
      note: LAB.T('التهبيط الكامل بيقصّر مسافة الهبوط لكنه بيزوّد الدفع المطلوب في الاقتراب.', 'Full flap shortens the landing roll but raises the thrust needed on approach.')
    };
  },
  takeaway: LAB.T('التهبيط مش مجرد «فرامل هوائية»: بيغيّر شكل المقطع فيرفع عند سرعة أقل، علشان كده سرعة الاقتراب بتتحدد بالتهبيط المستخدم.',
    'Flaps are not just airbrakes: they change the section so it lifts at a lower speed, which is why approach speed depends on the flap setting.'),
  simplified: LAB.T('قيم ΔC_Lmax وΔC_D0 تمثيلية لطائرة خفيفة ثنائية المحرّك؛ الأرقام الحقيقية في دليل الطائرة.', 'The ΔC_Lmax and ΔC_D0 values are representative of a light twin; the real figures are in the flight manual.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, ch. 6', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
