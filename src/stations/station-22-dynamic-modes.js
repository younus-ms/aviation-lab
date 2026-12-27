/* ---- station-22-dynamic-modes.js ----
   المحطة 22: الاتزان الحركي. وضعان: قصير سريع، وطويل بطيء (فيوجويد). */
LAB.define({
  num: 22, cat: 'stab',
  title: LAB.T('الاتزان الحركي: وضعان', 'Dynamic stability: two modes'),
  sub: LAB.T('اهتزاز قصير سريع، وتأرجح طويل بطيء', 'a fast short-period wobble, a slow phugoid ride'),
  idea: LAB.T('بعد الإزعاج الطائرة بتعمل وضعين: قصير سريع في زاوية الهجوم، وطويل بطيء في السرعة والارتفاع. غيّر التخميد وشوف مين بيموت الأول.',
    'After a disturbance two modes run: a fast short-period in angle of attack, and a slow phugoid in speed and height. Change the damping and see which dies first.'),
  fact: LAB.T('كل وضع نظام من الدرجة التانية: `ẍ + 2ζω_n ẋ + ω_n² x = 0`، ودورته `T = 2π/(ω_n√(1−ζ²))`. التخميد `ζ` بيحدد سرعة التلاشي.',
    'Each mode is a second-order system: `ẍ + 2ζω_n ẋ + ω_n² x = 0`, with period `T = 2π/(ω_n√(1−ζ²))`. The damping `ζ` sets how fast it dies.'),
  formula: 'ẍ + 2ζω_n·ẋ + ω_n²·x = 0        T = 2π / (ω_n·√(1−ζ²))',
  params: [LAB.pv('zsp', 'تخميد الوضع القصير', 'Short-period damping ζ', '', 0.05, 0.9, 0.01, 0.45),
    LAB.pv('wsp', 'تردد الوضع القصير', 'Short-period frequency', 'rad/s', 0.8, 5, 0.1, 2.4),
    LAB.pv('zph', 'تخميد الفيوجويد', 'Phugoid damping ζ', '', 0.01, 0.4, 0.005, 0.06)],
  compute: function (p) {
    function sim(wn, z, tmax, dt) {
      var x = 1, v = 0, out = [];
      for (var t = 0; t <= tmax; t += dt) { out.push([t, x]); var a = -2 * z * wn * v - wn * wn * x; v += a * dt; x += v * dt; }
      return out;
    }
    var sp = sim(p.wsp, p.zsp, 20, 0.02), ph = sim(0.12, p.zph, 20, 0.02);
    function period(wn, z) { return 2 * Math.PI / (wn * Math.sqrt(Math.max(0.01, 1 - z * z))); }
    return {
      metrics: [LAB.m('دورة الوضع القصير', 'Short-period period', period(p.wsp, p.zsp), 's', 2, 'ok'),
        LAB.m('تخميد القصير', 'Short-period ζ', p.zsp, null, 2), LAB.m('دورة الفيوجويد', 'Phugoid period', period(0.12, p.zph), 's', 1),
        LAB.m('تخميد الفيوجويد', 'Phugoid ζ', p.zph, null, 3, p.zph < 0.04 ? 'bad' : 'ok'),
        LAB.m('نصف السعة (قصير)', 'Half amplitude (SP)', Math.log(2) / (p.zsp * p.wsp), 's', 2)],
      chart: { x: LAB.ax('الزمن', 'Time', 's', 0, 20), y: LAB.ax('الانحراف', 'Deviation', '', -1, 1.1),
        series: [{ pts: sp, color: '#4cc9f0', w: 2.4, name: LAB.T('الوضع القصير', 'short period') },
          { pts: ph, color: '#f7b955', w: 2.4, name: LAB.T('فيوجويد', 'phugoid') }],
        hlines: [{ y: 0, color: '#2b4058' }] }
    };
  },
  takeaway: LAB.T('الوضع القصير بيموت في ثواني، والفيوجويد بيفضل دقايق. علشان كده الطيّار بيحس بالقصير، وبيصحّح الفيوجويد بالعين على السرعة والارتفاع.',
    'The short period dies in seconds; the phugoid lasts minutes. That is why the pilot feels the first and corrects the second by watching speed and height.'),
  simplified: LAB.T('الوضعان مستقلان بنظام خطي من الدرجة التانية؛ في الواقع بيتفاعلوا مع بعض ومع الأنظمة الآلية.', 'Both modes are independent linear second-order systems; in reality they couple with each other and with the automatic systems.'),
  sources: [{ label: 'NASA — Aircraft dynamics (Beginner’s Guide)', url: 'https://www.grc.nasa.gov/www/k-12/airplane/' }]
});
