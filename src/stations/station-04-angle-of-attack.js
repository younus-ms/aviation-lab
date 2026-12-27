/* ---- station-04-angle-of-attack.js ----
   المحطة 4: زاوية الهجوم. خطّية لحد زاوية حرجة، وبعدها الرفع بينزل. */
LAB.define({
  num: 4, cat: 'aero',
  title: LAB.T('زاوية الهجوم والزاوية الحرجة', 'Angle of attack and the critical angle'),
  sub: LAB.T('الرفع بيزيد لحد نقطة، وبعدها بيقع', 'lift rises to a point, then falls away'),
  idea: LAB.T('حرّك زاوية الهجوم من السالب لحد ما بعد الانهيار: الرفع بيزيد بخط مستقيم، وعند الزاوية الحرجة بيكسر وينزل.',
    'Sweep the angle of attack past the stall: lift climbs in a straight line, breaks at the critical angle, then falls.'),
  fact: LAB.T('الزاوية الحرجة هي أكبر زاوية هجوم يقدر المقطع يرفع عندها قبل ما الهواء ينفصل عن السطح العلوي. الانهيار بيحصل بزاوية، مش بسرعة.',
    'The critical angle is the largest angle the section can lift at before the flow separates on the upper surface. A stall happens at an angle, not at a speed.'),
  formula: 'C_L = 0.10·(α + 1.5)  for α ≤ 15.5°   ·   C_Lmax ≈ 1.70',
  params: [LAB.pv('a', 'زاوية الهجوم', 'Angle of attack', '°', -4, 22, 0.5, 4)],
  compute: function (p) {
    function cl(a) { if (a <= 15.5) return 0.1 * (a + 1.5); return Math.max(0.72, 1.7 - 0.075 * (a - 15.5)); }
    var CL = cl(p.a), pts = [];
    for (var x = -4; x <= 22.001; x += 0.5) pts.push([x, cl(x)]);
    var st = p.a > 15.5, margin = 15.5 - p.a;
    return {
      CL: CL,
      metrics: [LAB.m('C_L', 'C_L', CL, null, 3, st ? 'bad' : 'ok'), LAB.m('حالة المقطع', 'Section state', LAB.t(st ? 'انهيار' : 'خطّي', st ? 'stalled' : 'linear'), null, 0, st ? 'bad' : 'ok'),
        LAB.m('الهامش للانهيار', 'Margin to stall', margin, '°', 1, margin < 3 ? 'bad' : margin < 6 ? 'warn' : 'ok'),
        LAB.m('C_L الأقصى', 'Maximum C_L', 1.7, null, 2)],
      chart: {
        x: LAB.ax('زاوية الهجوم', 'Angle of attack', '°', -4, 22), y: LAB.ax('C_L', 'C_L', '', 0, 1.9),
        bands: [{ x0: 15.5, x1: 22, color: 'rgba(239,100,97,.12)', label: LAB.T('منطقة الانهيار', 'stalled region') }],
        series: [{ pts: pts, color: '#4cc9f0', name: LAB.T('منحنى الرفع', 'lift curve') }],
        vlines: [{ x: 15.5, label: 'α crit', color: '#ef6461' }],
        marks: [{ x: p.a, y: CL, label: LAB.T('الحالة', 'here'), color: st ? '#ef6461' : '#f7b955' }]
      }
    };
  },
  takeaway: LAB.T('الانهيار بزاوية: نفس الطائرة بتنهار في اللفة الضيقة أو الصعود الحاد عند سرعة أعلى من سرعة الانهيار المستقيمة.',
    'A stall is an angle: the same aircraft stalls in a steep turn or a hard pull at a speed above its straight-and-level stall speed.'),
  simplified: LAB.T('المنحنى نموذج خطّي بسيط (ميل 0.10/درجة، انهيار عند 15.5°) بيشبه مقطعًا عاديًا؛ الأشكال الحقيقية بتختلف في الزاوية وحدّة السقوط.', 'The curve is a simple model (0.10/deg slope, stall at 15.5°) typical of an ordinary section; real sections differ in angle and how sharply lift falls.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, ch. 5', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
