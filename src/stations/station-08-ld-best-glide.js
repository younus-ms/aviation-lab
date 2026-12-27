/* ---- station-08-ld-best-glide.js ----
   المحطة 8: أفضل نسبة رفع لمقاومة = أطول مسافة انزلاق. */
LAB.define({
  num: 8, cat: 'aero',
  title: LAB.T('أفضل L/D والانزلاق', 'Best L/D and the glide'),
  sub: LAB.T('أبعد مسافة من ارتفاع: نسبة، مش سرعة', 'farthest distance from height: a ratio, not a speed'),
  idea: LAB.T('لو المحرّك وقف، أفضل مسافة مش بأقل سرعة ولا بأعلى سرعة، بل بالسرعة اللي عندها أفضل نسبة رفع لمقاومة.',
    'With the engine out, the longest glide is neither at the slowest nor the fastest speed but at the speed for best lift-to-drag ratio.'),
  fact: LAB.T('`L/D` أقصى عند `C_L = √(C_D0·π·e·AR)`، ومسافة الانزلاق في هواء ساكن = الارتفاع × النسبة، وزاوية الانزلاق `atan(1/(L/D))`.',
    '`L/D` peaks at `C_L = √(C_D0·π·e·AR)`, still-air glide distance = height × ratio, and the glide angle is `atan(1/(L/D))`.'),
  formula: 'L/D|max = 1/(2√(C_D0·π·e·AR))        range = h · (L/D)        γ = atan(1/(L/D))',
  params: [LAB.pv('cd0', 'C_D0', 'C_D0', '', 0.014, 0.045, 0.001, 0.028), LAB.pv('ar', 'الاستطالة', 'Aspect ratio', '', 5, 14, 0.1, 9.5),
    LAB.pv('e', 'كفاءة أوسوالد', 'Oswald e', '', 0.65, 0.9, 0.01, 0.78), LAB.pv('m', 'الكتلة', 'Mass', 'kg', 700, 1400, 10, 900),
    LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 1000, 15000, 500, 5000), LAB.pv('v', 'السرعة', 'Speed', 'kt', 50, 200, 2, 95)],
  compute: function (p) {
    var isa = LAB.isa(p.alt), W = p.m * LAB.C.g, S = 28, k = 1 / (Math.PI * p.e * p.ar);
    var ldmax = 1 / (2 * Math.sqrt(p.cd0 * k)), clmd = Math.sqrt(p.cd0 / k);
    var vbg = Math.sqrt(2 * W / (isa.rho * S * clmd)) / LAB.C.kt, pts = [];
    for (var x = 50; x <= 200; x += 2) { var v = x * LAB.C.kt, q = 0.5 * isa.rho * v * v, cl = W / (q * S); pts.push([x, cl / (p.cd0 + k * cl * cl)]); }
    var V = p.v * LAB.C.kt, q = 0.5 * isa.rho * V * V, cl = W / (q * S), ld = cl / (p.cd0 + k * cl * cl);
    return {
      metrics: [LAB.m('أفضل L/D', 'Best L/D', ldmax, null, 1, 'ok'), LAB.m('سرعة أفضل انزلاق', 'Best-glide speed', vbg, 'kt', 0),
        LAB.m('نسبة الانزلاق', 'Glide ratio', LAB.fmt(ldmax, 1) + ':1', null, 0), LAB.m('المسافة من الارتفاع', 'Range from height', p.alt * ldmax / 6076.12, 'NM', 1),
        LAB.m('معدّل الهبوط', 'Sink rate', V / ld * 196.85, 'ft/min', 0), LAB.m('L/D عند الحالة', 'L/D at current', ld, null, 1, ld > ldmax * 0.9 ? 'ok' : 'warn')],
      chart: { x: LAB.ax('السرعة', 'Speed', 'kt', 50, 200), y: LAB.ax('L/D', 'L/D', '', 0, ldmax * 1.6),
        series: [{ pts: pts, color: '#a78bfa', name: LAB.T('L/D مع السرعة', 'L/D against speed') }],
        hlines: [{ y: ldmax, label: LAB.T('أفضل نسبة', 'best L/D'), color: '#43d9a3' }],
        marks: [{ x: p.v, y: ld, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('أفضل انزلاق نسبة ثابتة للطائرة، لكن سرعته بتزيد بالوزن، والمسافة من ارتفاع معيّن بتزيد مع الارتفاع مش مع الوزن.',
    'Best glide is a fixed ratio for the aircraft, but its speed rises with weight; range from a given height scales with height, not weight.'),
  sources: [{ label: 'FAA — Airplane Flying Handbook, emergency approaches', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook' }]
});
