/* ---- station-25-trim.js ----
   المحطة 25: الترّيم. زاوية المصعد المطلوبة للتوازن بتتغيّر مع السرعة. */
LAB.define({
  num: 25, cat: 'stab',
  title: LAB.T('الترّيم وزاوية المصعد', 'Trim and the elevator angle'),
  sub: LAB.T('السرعة بتحدد الزاوية المطلوبة للتوازن', 'speed sets the angle needed to balance'),
  idea: LAB.T('عند سرعة عالية الرفع المطلوب أقل، فالمصعد محتاج زاوية مختلفة. غيّر السرعة وشوف منحنى الترّيم.',
    'At high speed less lift coefficient is needed, so the elevator sits at a different angle. Change speed and watch the trim curve.'),
  fact: LAB.T('التوازن لما مجموع العزوم = 0: `C_m0 − a·C_L·SM + C_mδe·δe = 0`، و`C_L = W/(qS)`. علشان كده `δe` دالة في `1/V²`.',
    'Trim is zero total moment: `C_m0 − a·C_L·SM + C_mδe·δe = 0` with `C_L = W/(qS)`. That makes `δe` a function of `1/V²`.'),
  formula: 'δe = (a·C_L·SM − C_m0) / C_mδe        C_L = W/(q·S)',
  params: [LAB.pv('v', 'السرعة', 'Speed', 'kt', 80, 260, 2, 140), LAB.pv('m', 'الكتلة', 'Mass', 'kg', 700, 1400, 10, 900),
    LAB.pv('sm', 'الهامش الساكن', 'Static margin', '%MAC', 5, 25, 1, 12)],
  compute: function (p) {
    var isa = LAB.isa(6000), W = p.m * LAB.C.g, S = 28, sm = p.sm / 100;
    function de(v) { var q = 0.5 * isa.rho * Math.pow(v * LAB.C.kt, 2), cl = W / (q * S); return (4.8 * cl * sm - 0.05) / -1.1; }
    var pts = []; for (var v = 80; v <= 260; v += 2) pts.push([v, de(v)]);
    var now = de(p.v), force = Math.abs(now) * 22;
    return {
      metrics: [LAB.m('زاوية المصعد', 'Elevator angle', now, '°', 2, Math.abs(now) > 8 ? 'warn' : 'ok'),
        LAB.m('قوة العصا', 'Stick force', force, 'N', 1, force > 90 ? 'warn' : 'ok'),
        LAB.m('سرعة الترّيم', 'Trim speed', p.v, 'kt', 0), LAB.m('C_L', 'C_L', W / (0.5 * isa.rho * Math.pow(p.v * LAB.C.kt, 2) * S), null, 3)],
      chart: { x: LAB.ax('السرعة', 'Speed', 'kt', 80, 260), y: LAB.ax('زاوية المصعد', 'Elevator angle', '°', -12, 6),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('منحنى الترّيم', 'trim curve') }],
        hlines: [{ y: 0, color: '#2b4058' }], marks: [{ x: p.v, y: now, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الترّيم حالة لحظية لسرعة ووزن معيّنين، مش إعداد ثابت. أي تغيير في السرعة أو الوزن بيلغي الترّيم.',
    'Trim is an instant condition for one speed and weight, not a fixed setting. Any change in speed or weight undoes it.'),
  simplified: LAB.T('مشتقّات تمثيلية للطائرة والمصعد، وقوة العصا نسبة خطية لزاوية المصعد؛ الطائرة الحقيقية بتعتمد على تصميم وصلة التحكّم.', 'Representative aircraft and elevator derivatives, with stick force taken as linear in elevator angle; a real aircraft depends on the control linkage design.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, trim', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
