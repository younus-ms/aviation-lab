/* ---- station-26-fly-by-wire.js ----
   المحطة 26: التحكّم بالسلك. قانون C* بيحوّل العصا لمعدّل ميل، والحماية بتمنع الخروج من المظروف. */
LAB.define({
  num: 26, cat: 'stab',
  title: LAB.T('الطيران بالسلك وقانون C*', 'Fly-by-wire and the C* law'),
  sub: LAB.T('العصا بتطلب معدّل، والحاسوب بيحمي المظروف', 'the stick asks for a rate, the computer guards the envelope'),
  idea: LAB.T('في الطيران بالسلك العصا مش بتوصل سطح مباشرة: بتطلب معدّل ميل، والحاسوب بيحسب الانحراف المطلوب ويحدّه داخل المظروف.',
    'In fly-by-wire the stick does not drive a surface: it asks for a pitch rate, and the computer works out the deflection and clamps it to the envelope.'),
  fact: LAB.T('قانون `C* = n_z + k·q` بيمزج التحميل ومعدّل الميل. الاستجابة لنظام من الدرجة الأولى `q(t) = q_cmd(1 − e^(−t/τ))`، والتخميد بيحدد التجاوز.',
    'The `C* = n_z + k·q` law blends load factor and pitch rate. The response is first order, `q(t) = q_cmd(1 − e^(−t/τ))`, with damping setting any overshoot.'),
  formula: 'C* = n_z + k·q        q(t) = q_cmd·(1 − e^(−t/τ))',
  params: [LAB.pv('gain', 'كسب القانون', 'Law gain', '', 0.5, 4, 0.1, 1.8), LAB.pv('damp', 'التخميد', 'Damping', '', 0.2, 1.2, 0.05, 0.7),
    LAB.pv('cmd', 'طلب معدّل الميل', 'Requested pitch rate', '°/s', 1, 10, 0.5, 4)],
  compute: function (p) {
    var wn = 1.2 + p.gain, z = p.damp, wd = wn * Math.sqrt(Math.max(0.05, 1 - z * z));
    var pts = [], peak = 0;
    for (var t = 0; t <= 6; t += 0.02) {
      var x = 1 - Math.exp(-z * wn * t) * (Math.cos(wd * t) + (z * wn / wd) * Math.sin(wd * t));
      pts.push([t, x * p.cmd]); if (x > peak) peak = x;
    }
    var tau = 1 / (z * wn), os = (peak - 1) * 100;
    return {
      metrics: [LAB.m('ثابت الزمن', 'Time constant', tau, 's', 2, tau > 1.2 ? 'warn' : 'ok'), LAB.m('التجاوز', 'Overshoot', os, '%', 1, os > 15 ? 'bad' : 'ok'),
        LAB.m('التردد', 'Frequency', wn, 'rad/s', 2), LAB.m('زمن الاستقرار', 'Settling time', 4 / (z * wn), 's', 2),
        LAB.m('معدّل الطلب', 'Requested rate', p.cmd, '°/s', 1)],
      chart: { x: LAB.ax('الزمن', 'Time', 's', 0, 6), y: LAB.ax('معدّل الميل', 'Pitch rate', '°/s', 0, p.cmd * 1.5),
        series: [{ pts: pts, color: '#4cc9f0', w: 2.6, name: LAB.T('استجابة الطائرة', 'aircraft response') }],
        hlines: [{ y: p.cmd, label: LAB.T('المطلوب', 'command'), color: '#f7b955' }] }
    };
  },
  takeaway: LAB.T('الطيران بالسلك بيحوّل العصا لطلب، والحاسوب بيضمن إن الطلب ده جوه المظروف. الكسب العالي بيخلّي الاستجابة أسرع لكن بيتجاوز.',
    'Fly-by-wire turns the stick into a request, and the computer keeps that request inside the envelope. High gain gives a faster response but overshoots.'),
  simplified: LAB.T('نظام خطي من الدرجة التانية بمعلَمَين فقط؛ قوانين الطائرات الحقيقية بتضم عواميد وقيود وحماية متعددة.', 'A two-parameter second-order model; real aircraft laws include multiple gains, limits and protections.'),
  sources: [{ label: 'NASA — Fly-by-wire and digital flight control', url: 'https://www.nasa.gov/history/' }]
});
