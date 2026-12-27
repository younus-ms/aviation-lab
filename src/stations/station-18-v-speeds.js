/* ---- station-18-v-speeds.js ----
   المحطة 18: سرعات V. كلها مشتقة من سرعة الانهيار بالوزن الحالي. */
LAB.define({
  num: 18, cat: 'perf',
  title: LAB.T('سرعات V', 'The V speeds'),
  sub: LAB.T('V1 وVR وV2 وVref من سرعة انهيار واحدة', 'V1, VR, V2 and Vref from one stall speed'),
  idea: LAB.T('كل سرعة V مش رقم ثابت: بتتحرك مع الوزن. زوّد الوزن وشوف الشريط كله بيتحرك لفوق.',
    'No V speed is fixed: they all move with weight. Add weight and the whole tape slides up.'),
  fact: LAB.T('`V_s = √(2W/(ρSC_Lmax))`، وV1 عند 1.10×Vs وVR عند 1.15×Vs وV2 عند 1.20×Vs وVref عند 1.30×Vs في هذا النموذج.',
    '`V_s = √(2W/(ρSC_Lmax))`, with V1 at 1.10×Vs, VR at 1.15×Vs, V2 at 1.20×Vs and Vref at 1.30×Vs in this model.'),
  formula: 'V_s = √(2W/(ρ·S·C_Lmax))        V1 = 1.10·V_s   VR = 1.15·V_s   V2 = 1.20·V_s   Vref = 1.30·V_s',
  params: [LAB.pv('m', 'الكتلة', 'Mass', 'kg', 700, 1400, 10, 900), LAB.pv('cl', 'C_Lmax', 'C_Lmax', '', 1.2, 1.8, 0.05, 1.45),
    LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 12000, 500, 0)],
  compute: function (p) {
    var isa = LAB.isa(p.alt), Vs = Math.sqrt(2 * p.m * LAB.C.g / (isa.rho * 28 * p.cl)) / LAB.C.kt;
    var v = { V1: 1.10 * Vs, VR: 1.15 * Vs, V2: 1.20 * Vs, Vref: 1.30 * Vs, Vmca: 1.08 * Vs };
    return {
      v: v, Vs: Vs,
      metrics: [LAB.m('V_s', 'V_s', Vs, 'kt', 0), LAB.m('V1', 'V1', v.V1, 'kt', 0, 'info'), LAB.m('VR', 'VR', v.VR, 'kt', 0, 'info'),
        LAB.m('V2', 'V2', v.V2, 'kt', 0, 'ok'), LAB.m('Vref', 'Vref', v.Vref, 'kt', 0, 'warn'), LAB.m('Vmca', 'Vmca', v.Vmca, 'kt', 0)],
      note: LAB.T('الشريط على اليسار: كل سرعة على مقياس واحد، من الانهيار إلى Vref.', 'The tape on the left puts every speed on one scale, from the stall to Vref.')
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 640, 360), x0 = 300, y0 = 34, y1 = 320;
    var lo = Math.max(0, o.Vs * 0.85), hi = o.v.Vref * 1.12;
    function Y(v) { return y1 - (v - lo) / (hi - lo) * (y1 - y0); }
    S.rect(x0 - 26, y0, 52, y1 - y0, { fill: '#0a1420', color: '#22344b', rx: 6 });
    for (var s = Math.ceil(lo / 5) * 5; s <= hi; s += 5) {
      var yy = Y(s);
      S.line(x0 - 26, yy, x0 - (s % 20 === 0 ? 40 : 32), yy, { color: '#3a5471' });
      S.text(x0 - 42, yy + 3.5, String(s), { anchor: 'end', size: 9.5, fill: '#7d90a8', mono: 1 });
    }
    var rows = [['Vref', o.v.Vref, '#f7b955'], ['V2', o.v.V2, '#43d9a3'], ['VR', o.v.VR, '#4cc9f0'], ['V1', o.v.V1, '#6ea8fe'], ['Vmca', o.v.Vmca, '#a78bfa'], ['V_s', o.Vs, '#ef6461']];
    rows.forEach(function (r) {
      var yy = Y(r[1]);
      S.line(x0 + 26, yy, x0 + 120, yy, { color: r[2], w: 1.6 });
      S.text(x0 + 128, yy + 4, r[0] + '  ' + LAB.fmt(r[1], 0) + ' kt', { size: 12, fill: r[2], mono: 1, weight: 600 });
    });
    S.line(x0 + 26, Y(o.Vs), x0 + 26, Y(o.v.Vref), { color: '#22344b', w: 1 });
    S.text(x0 + 128, y1 + 6, LAB.t('الوزن الحالي', 'current mass'), { size: 11, fill: '#93a7bf' });
    S.text(x0 + 128, y1 + 24, LAB.fmt(p.m, 0) + ' kg', { size: 11, fill: '#f7b955', mono: 1 });
  },
  takeaway: LAB.T('سرعة V مش حقيقة ثابتة في الدليل، هي نتيجة وزن اليوم. Vref على وزن أخف بتبقى أقل، والاقتراب بنفس السرعة القديمة بيبقى طويل.',
    'A V speed is not a fixed truth in the manual but a result of today’s weight. Vref at a lighter weight is lower, and flying the old speed makes the landing long.'),
  sources: [{ label: 'FAA — Airplane Flying Handbook, approach and landing', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook' }]
});
