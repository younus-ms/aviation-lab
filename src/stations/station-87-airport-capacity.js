/* ---- station-87-airport-capacity.js ----
   المحطة 87: سعة المدرج والطابور. الطلب بيصنع تأخير أسّي. */
LAB.define({
  num: 87, cat: 'ops',
  title: LAB.T('سعة المدرج والطابور', 'Runway capacity and the queue'),
  sub: LAB.T('قرب السعة بيطوّل التأخير بسرعة', 'near capacity the delay explodes'),
  idea: LAB.T('مدرج بياخد 30 حركة في الساعة: عند 28 حركة التأخير بسيط، وعند 31 بيبقى طابور طويل. جرّب.',
    'A runway takes 30 movements an hour: at 28 the delay is small, at 31 the queue is long. Try it.'),
  fact: LAB.T('زمن إشغال المدرج `ROT` بيحدد السعة: `capacity ≈ 3600/ROT`. والتأخير في نظام M/D/1 بيزيد مع `ρ = λ/μ`.',
    'Runway occupancy time `ROT` sets capacity: `capacity ≈ 3600/ROT`. Delay in an M/D/1 queue grows with `ρ = λ/μ`.'),
  formula: 'capacity = 3600/ROT        delay ≈ ρ/(2·μ·(1−ρ))',
  params: [LAB.pv('rot', 'زمن إشغال المدرج', 'Runway occupancy time', 's', 40, 120, 1, 60), LAB.pv('dem', 'الطلب', 'Demand', 'movements/h', 10, 50, 1, 30),
    LAB.pv('mix', 'نسبة الطائرات الثقيلة', 'Heavy aircraft share', '%', 0, 60, 5, 20)],
  compute: function (p) {
    var cap = 3600 / p.rot * (1 - p.mix / 200), rho = p.dem / cap;
    var delay = rho >= 1 ? (rho - 1) * 60 + 30 : rho / (2 * (1 / cap) * 3600 * (1 - rho)) * 60;
    var pts = []; for (var d = 10; d <= 50; d += 1) { var r = d / cap; pts.push([d, r >= 1 ? (r - 1) * 60 + 30 : r / (2 * (1 / cap) * 3600 * (1 - r)) * 60]); }
    return {
      metrics: [LAB.m('السعة', 'Capacity', cap, 'movements/h', 0, 'ok'), LAB.m('الاستخدام ρ', 'Utilisation ρ', rho, null, 2, rho > 0.9 ? 'bad' : 'ok'),
        LAB.m('التأخير المتوقع', 'Expected delay', delay, 'min', 0, delay > 10 ? 'bad' : 'ok'), LAB.m('زمن الإشغال', 'Occupancy', p.rot, 's', 0),
        LAB.m('الطابور', 'Queue length', Math.max(0, p.dem - cap), 'aircraft/h', 0, p.dem > cap ? 'bad' : 'ok')],
      chart: { x: LAB.ax('الطلب', 'Demand', 'movements/h', 10, 50), y: LAB.ax('التأخير', 'Delay', 'min', 0, Math.max.apply(null, pts.map(function (x) { return x[1]; })) * 1.05),
        series: [{ pts: pts, color: '#ef6461', w: 2.6, name: LAB.T('التأخير مع الطلب', 'delay against demand') }],
        vlines: [{ x: cap, label: LAB.T('السعة', 'capacity'), color: '#43d9a3' }], marks: [{ x: p.dem, y: delay, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('السعة مش رقم ثابت: نوع الطائرات والطقس والإجراءات بيغيّروها. التأخير مش خطي، وبينفجر قرب السعة.',
    'Capacity is not fixed: aircraft mix, weather and procedures move it. Delay is not linear, and it explodes near capacity.'),
  simplified: LAB.T('نموذج طابور M/D/1 بسيط؛ الواقع فيه أولويات ومسارات متعددة وقيود جو.', 'A simple M/D/1 queue; reality has priorities, multiple streams and airspace constraints.'),
  sources: [{ label: 'EUROCONTROL — airport capacity and delay', url: 'https://www.eurocontrol.int/' }]
});
