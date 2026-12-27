/* ---- station-34-hydraulics.js ----
   المحطة 34: الهيدروليك. الضغط × المساحة = قوة، والتدفّق × المساحة = سرعة. */
LAB.define({
  num: 34, cat: 'sys',
  title: LAB.T('الهيدروليك: القوة من الضغط', 'Hydraulics: force from pressure'),
  sub: LAB.T('نفس الضغط على مساحة أكبر = قوة أكبر', 'the same pressure over more area is more force'),
  idea: LAB.T('زوّد ضغط النظام أو مساحة الأسطوانة: القوة بتزيد، لكن السرعة بتقل لو التدفّق ثابت. ده مقايضة التصميم.',
    'Raise system pressure or piston area and force rises, but speed falls at a fixed flow. That is the design trade.'),
  fact: LAB.T('`F = p·A` و`v = Q/A` و`P = p·Q`. نفس المضخة بتدّي قوة أكتر بمساحة أكبر بس بسرعة أقل.',
    '`F = p·A`, `v = Q/A`, `P = p·Q`. The same pump gives more force with a bigger area, but slower.'),
  formula: 'F = p·A        v = Q/A        P = p·Q',
  params: [LAB.pv('p', 'ضغط النظام', 'System pressure', 'bar', 50, 350, 5, 210), LAB.pv('a', 'مساحة الأسطوانة', 'Piston area', 'cm²', 5, 60, 1, 20),
    LAB.pv('q', 'التدفّق', 'Flow', 'L/min', 5, 80, 1, 30)],
  compute: function (p) {
    var A = p.a / 10000, F = p.p * 1e5 * A, v = (p.q / 60000) / A, P = p.p * 1e5 * (p.q / 60000);
    var pts = []; for (var a = 5; a <= 60; a += 1) pts.push([a, p.p * 1e5 * (a / 10000) / 1000]);
    return {
      metrics: [LAB.m('القوة', 'Force', F / 1000, 'kN', 2, 'ok'), LAB.m('سرعة الأسطوانة', 'Actuator speed', v * 100, 'cm/s', 2),
        LAB.m('القدرة الهيدروليكية', 'Hydraulic power', P / 1000, 'kW', 2), LAB.m('الزمن لمشوار 30 سم', 'Time for 30 cm', 0.3 / Math.max(0.0001, v), 's', 2),
        LAB.m('الحمل الأقصى', 'Maximum load', F / 1000 * 0.85, 'kN', 1, 'info')],
      chart: { x: LAB.ax('مساحة الأسطوانة', 'Piston area', 'cm²', 5, 60), y: LAB.ax('القوة', 'Force', 'kN', 0, 220),
        series: [{ pts: pts, color: '#f79d65', w: 2.6, name: LAB.T('القوة عند الضغط الحالي', 'force at this pressure') }],
        marks: [{ x: p.a, y: F / 1000, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الهيدروليك بيحوّل الضغط لقوة على مساحة صغيرة. علشان كده أنظمة الطائرة بتشتغل بضغط عالي: عشان تجيب قوة كبيرة من أسطوانة صغيرة.',
    'Hydraulics turn pressure into force over a small area, which is why aircraft systems run at high pressure: big force from a small cylinder.'),
  simplified: LAB.T('كفاءة 100% وبدون فقد في الخطوط أو تسريب؛ الواقع فيه فقد ضغط وحرارة.', '100% efficiency with no line loss or leakage; reality has pressure loss and heat.'),
  sources: [{ label: 'FAA — Aviation Maintenance Technician Handbook, hydraulics', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation' }]
});
