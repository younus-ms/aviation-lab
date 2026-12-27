/* ---- station-23-dihedral-dutch-roll.js ----
   المحطة 23: الزاوية الثنائية. الانزلاق الجانبي بيولّد لفّة، واللفّة الزائدة بتولّد تذبذب هولندي. */
LAB.define({
  num: 23, cat: 'stab',
  title: LAB.T('الزاوية الثنائية والتذبذب الهولندي', 'Dihedral and Dutch roll'),
  sub: LAB.T('الانزلاق بيولّد لفّة، واللفّة بتولّد تذبذب', 'sideslip rolls the wing, and the roll starts a yaw oscillation'),
  idea: LAB.T('زوّد الزاوية الثنائية: الطائرة بترجع ترفع الجنح لوحدها بعد انزلاق، بس التذبذب الهولندي بيزيد والتذبذب الحلزوني بيقل.',
    'More dihedral and the wings level themselves after a sideslip, but the Dutch roll grows and the spiral tendency fades.'),
  fact: LAB.T('معامل اللفّة مع الانزلاق `C_lβ` بيتولّد من الزاوية الثنائية (حوالي ‎−0.0005 لكل درجة)، وتردد التذبذب الهولندي `ω ≈ √(C_nβ·q·S·b / I_zz)`.',
    'The roll-due-to-sideslip derivative `C_lβ` comes from dihedral (about −0.0005 per degree), and the Dutch roll frequency is `ω ≈ √(C_nβ·q·S·b / I_zz)`.'),
  formula: 'C_lβ ≈ −0.0005·Γ (per deg)        Cl = C_lβ·β        ω_dr = √(C_nβ·q·S·b/I_zz)',
  params: [LAB.pv('g', 'الزاوية الثنائية', 'Dihedral', '°', 0, 8, 0.5, 5), LAB.pv('beta', 'الانزلاق الجانبي', 'Sideslip', '°', -10, 10, 0.5, 3),
    LAB.pv('v', 'السرعة', 'Speed', 'kt', 100, 300, 5, 180)],
  compute: function (p) {
    var isa = LAB.isa(8000), V = p.v * LAB.C.kt, q = 0.5 * isa.rho * V * V;
    var clb = -0.0005 * p.g, Cl = clb * p.beta, cnb = 0.1, S = 28, b = 16.5, Izz = 40000;
    var w = Math.sqrt(Math.max(1e-6, cnb * q * S * b / Izz)), period = 2 * Math.PI / w;
    var spiral = Math.abs(clb) / cnb * 100;
    var pts = [];
    for (var bb = -10; bb <= 10; bb += 0.5) pts.push([bb, clb * bb]);
    return {
      metrics: [LAB.m('C_lβ', 'C_lβ', clb, '/deg', 5, 'ok'), LAB.m('معامل اللفّة', 'Roll coefficient', Cl, null, 5, Math.abs(Cl) > 0.02 ? 'warn' : null),
        LAB.m('تردد التذبذب', 'Dutch roll frequency', w, 'rad/s', 2), LAB.m('دورة التذبذب', 'Dutch roll period', period, 's', 2),
        LAB.m('مؤشر الحلزون', 'Spiral index', spiral, '%', 0, spiral > 60 ? 'bad' : 'ok')],
      chart: { x: LAB.ax('الانزلاق', 'Sideslip', '°', -10, 10), y: LAB.ax('C_l', 'C_l', '', -0.05, 0.05),
        series: [{ pts: pts, color: '#a78bfa', w: 2.6, name: LAB.T('اللفّة من الانزلاق', 'roll from sideslip') }],
        marks: [{ x: p.beta, y: Cl, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الزاوية الثنائية بتشتري استقرار جانبي على حساب التذبذب الهولندي. الطائرات الكبيرة بتحلّها بـ yaw damper، والصغيرة بحدّ معقول للزاوية.',
    'Dihedral buys lateral stability at the cost of Dutch roll. Transports solve it with a yaw damper; light aircraft settle for a moderate angle.'),
  simplified: LAB.T('مشتقّات تمثيلية لطائرة خفيفة/متوسطة، والتردد من صيغة مبسّطة باتجاه واحد؛ التحليل الحقيقي بيحتاج مصفوفة حركة كاملة.', 'Representative derivatives for a light/medium aircraft and a single-axis frequency estimate; a real analysis needs the full equations of motion.'),
  sources: [{ label: 'NASA — Lateral stability (Beginner’s Guide)', url: 'https://www.grc.nasa.gov/www/k-12/airplane/' }]
});
