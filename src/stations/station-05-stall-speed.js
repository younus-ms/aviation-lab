/* ---- station-05-stall-speed.js ----
   المحطة 5: سرعة الانهيار. الجذر التربيعي للوزن، وللتحميل في اللفة. */
LAB.define({
  num: 5, cat: 'aero',
  title: LAB.T('سرعة الانهيار والتحميل', 'Stall speed and load factor'),
  sub: LAB.T('الوزن والبنك بيرفعوا سرعة الانهيار بجذر النسبة', 'weight and bank raise stall speed by the square root'),
  idea: LAB.T('زوّد الوزن أو لف ببنك أكبر: سرعة الانهيار بتزيد. في لفة 60° بتزيد 41% لأن التحميل بقى 2.',
    'Add weight or bank harder and the stall speed rises. At 60° of bank it is 41% higher because the load factor is 2.'),
  fact: LAB.T('`V_s = √(2W / ρSC_Lmax)`، وفي اللفة المستوية `n = 1/cos φ` و`V_s(n) = V_s·√n`. علشان كده اللفة الضيقة أسرع انهيارًا.',
    '`V_s = √(2W / ρSC_Lmax)`, and in a level turn `n = 1/cos φ` with `V_s(n) = V_s·√n`. That is why a steep turn stalls at a higher speed.'),
  formula: 'V_s = √(2·W / (ρ·S·C_Lmax))        n = 1/cos φ        V_s(n) = V_s·√n',
  params: [LAB.pv('m', 'الكتلة', 'Mass', 'kg', 600, 1400, 10, 900), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 20000, 500, 0),
    LAB.pv('cl', 'C_Lmax', 'C_Lmax', '', 1.1, 1.8, 0.05, 1.45), LAB.pv('bank', 'زاوية البنك', 'Bank angle', '°', 0, 70, 1, 0)],
  compute: function (p) {
    var isa = LAB.isa(p.alt), W = p.m * LAB.C.g, S = 28;
    var Vs = Math.sqrt(2 * W / (isa.rho * S * p.cl)) / LAB.C.kt;
    var n = 1 / Math.cos(LAB.rad(p.bank)), Vsn = Vs * Math.sqrt(n);
    var pts = [];
    for (var b = 0; b <= 70; b += 2) pts.push([b, Vs * Math.sqrt(1 / Math.cos(LAB.rad(b)))]);
    return {
      metrics: [LAB.m('التحميل n', 'Load factor n', n, 'g', 2, n > 2 ? 'warn' : 'ok'), LAB.m('V_s مستوية', 'V_s level', Vs, 'kt', 0),
        LAB.m('V_s عند البنك', 'V_s at bank', Vsn, 'kt', 0, 'bad'), LAB.m('الزيادة', 'Increase', (Vsn / Vs - 1) * 100, '%', 1, 'warn')],
      chart: { x: LAB.ax('زاوية البنك', 'Bank angle', '°', 0, 70), y: LAB.ax('سرعة الانهيار', 'Stall speed', 'kt', Vs * 0.9, Vs * 1.75),
        series: [{ pts: pts, color: '#ef6461', name: LAB.T('V_s مع البنك', 'V_s with bank') }],
        marks: [{ x: p.bank, y: Vsn, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('سرعة الانهيار مش رقم واحد على الطائرة: بتتغيّر بالوزن والبنك والتهبيط. الرقم اللي على العدّاد هو للوزن والتهبيط الحاليين.',
    'Stall speed is not one number for an aircraft: it moves with weight, bank and configuration. The figure on the gauge is for the current weight and configuration.'),
  sources: [{ label: 'FAA — Airplane Flying Handbook, stalls', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook' }]
});
