/* ---- station-53-ils-glideslope.js ----
   المحطة 53: ILS. مسار 3 درجات بيحدد الارتفاع عند كل مسافة. */
LAB.define({
  num: 53, cat: 'nav',
  title: LAB.T('ILS ومسار الانحدار', 'ILS and the glideslope'),
  sub: LAB.T('3 درجات = 318 قدم لكل ميل', '3 degrees = 318 feet per nautical mile'),
  idea: LAB.T('مسار 3° معناه ارتفاع محدد عند كل مسافة: على 5 ميل لازم تكون حوالي 1600 قدم فوق العتبة. جرّب تشوف الفرق مع 3.5°.',
    'A 3° path fixes a height for every distance: at 5 NM you should be about 1,600 ft above the threshold. Try 3.5° and see the difference.'),
  fact: LAB.T('`h = d·tan(θ)` (بالميل البحري والقدم: `h ≈ 6076·d·tan θ`). انحراف المسار بيتقاس بنقاط، والنقطة عادة 0.35° في الجلايدسلوب.',
    '`h = d·tan(θ)` (in NM and feet: `h ≈ 6076·d·tan θ`). Glideslope deviation is measured in dots, usually 0.35° per dot.'),
  formula: 'h = 6076·d·tan θ        dots = Δθ / 0.35',
  params: [LAB.pv('d', 'المسافة للعتبة', 'Distance to threshold', 'NM', 0.5, 15, 0.1, 5), LAB.pv('gs', 'زاوية المسار', 'Glideslope angle', '°', 2.5, 3.5, 0.05, 3),
    LAB.pv('alt', 'ارتفاعك', 'Your altitude', 'ft', 200, 6000, 50, 1700)],
  compute: function (p) {
    var h = 6076.12 * p.d * Math.tan(LAB.rad(p.gs)), dev = p.alt - h, dots = LAB.deg(Math.atan(dev / (6076.12 * p.d))) / 0.35;
    var pts = []; for (var d = 0.5; d <= 15; d += 0.1) pts.push([d, 6076.12 * d * Math.tan(LAB.rad(p.gs))]);
    return {
      metrics: [LAB.m('الارتفاع على المسار', 'Height on path', h, 'ft', 0, 'ok'), LAB.m('انحرافك', 'Your deviation', dev, 'ft', 0, Math.abs(dev) > 100 ? 'bad' : 'warn'),
        LAB.m('نقاط الجلايدسلوب', 'Glideslope dots', dots, 'dots', 2), LAB.m('قدم لكل ميل', 'Feet per NM', 6076.12 * Math.tan(LAB.rad(p.gs)), 'ft/NM', 0),
        LAB.m('الارتفاع عند 4 ميل', 'Height at 4 NM', 6076.12 * 4 * Math.tan(LAB.rad(p.gs)), 'ft', 0, 'info')],
      chart: { x: LAB.ax('المسافة للعتبة', 'Distance to threshold', 'NM', 0, 15), y: LAB.ax('الارتفاع', 'Height', 'ft', 0, 5000),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('مسار الانحدار', 'glideslope') }],
        marks: [{ x: p.d, y: p.alt, label: LAB.T('الحالة', 'here'), color: Math.abs(dev) > 100 ? '#ef6461' : '#f7b955' }] }
    };
  },
  takeaway: LAB.T('الجلايدسلوب مسار هندسي، والارتفاع عليه محسوب. الطيران تحته أو فوقه بيفرق أمتار في نقطة القرار، وده اللي بيحدد if you can land.',
    'The glideslope is a geometric path and the height on it is fixed. Being above or below it changes the height at decision point, which decides whether you can land.'),
  sources: [{ label: 'FAA — Instrument Flying Handbook, ILS', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/instrument_flying_handbook' }]
});
