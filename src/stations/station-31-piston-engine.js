/* ---- station-31-piston-engine.js ----
   المحطة 31: المحرّك المكبسي. القدرة بتنزل مع الارتفاع، والخلطة بتحدد الحرق. */
LAB.define({
  num: 31, cat: 'sys',
  title: LAB.T('المحرّك المكبسي: القدرة مع الارتفاع', 'Piston engine: power with altitude'),
  sub: LAB.T('قاعدة القدرة: سيغما ناقص جزء صغير', 'the power lapse: sigma minus a fraction'),
  idea: LAB.T('كل ما تطلع، الهواء بيقل والقدرة بتنزل. محرّك مشحون بيفضل ثابت لحد ارتفاع معيّن، وبعدها ينزل.',
    'Climb and the air thins and power falls. A turbocharged engine holds power to a critical altitude, then lapses too.'),
  fact: LAB.T('قاعدة شائعة للمحرّكات المكبسية: `P/P0 ≈ σ − (1 − σ)/7.55`، حيث `σ` نسبة كثافة الهواء. الشحن التوربيني بيحافظ على `σ` حتى الارتفاع الحرج.',
    'A common piston rule: `P/P0 ≈ σ − (1 − σ)/7.55`, with `σ` the density ratio. Turbocharging holds `σ` up to the critical altitude.'),
  formula: 'P/P0 = σ − (1 − σ)/7.55        σ = ρ/ρ0',
  params: [LAB.pv('p0', 'القدرة المقننة', 'Rated power', 'hp', 100, 400, 5, 180), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 25000, 500, 8000),
    LAB.pv('rpm', 'اللفات', 'RPM', 'rpm', 1800, 2700, 10, 2400), LAB.sel('chg', 'الشحن', 'Induction', [[0, 'عادي', 'normally aspirated'], [1, 'توربيني', 'turbocharged']])],
  compute: function (p) {
    var crit = 12000, h = p.chg ? Math.min(p.alt, crit) : p.alt, isa = LAB.isa(h);
    var sigma = isa.rho / 1.225, lapse = sigma - (1 - sigma) / 7.55;
    var power = p.p0 * lapse * (0.55 + 0.45 * (p.rpm - 1800) / 900), flow = power * 0.28;
    var pts = [];
    for (var a = 0; a <= 25000; a += 500) { var i2 = LAB.isa(p.chg ? Math.min(a, crit) : a), s2 = i2.rho / 1.225; pts.push([a, p.p0 * (s2 - (1 - s2) / 7.55)]); }
    return {
      metrics: [LAB.m('نسبة الكثافة σ', 'Density ratio σ', sigma, null, 3), LAB.m('القدرة', 'Power', power, 'hp', 0, 'ok'),
        LAB.m('النسبة من المقننة', 'Percent of rated', power / p.p0 * 100, '%', 0), LAB.m('استهلاك الوقود', 'Fuel flow', flow, 'kg/h', 0),
        LAB.m('BSFC', 'BSFC', flow / Math.max(1, power) * 0.746 * 1000 / 1000, 'kg/kWh', 3)],
      chart: { x: LAB.ax('الارتفاع', 'Altitude', 'ft', 0, 25000), y: LAB.ax('القدرة', 'Power', 'hp', 0, p.p0 * 1.1),
        series: [{ pts: pts, color: '#f79d65', w: 2.6, name: LAB.T('القدرة مع الارتفاع', 'power against altitude') }],
        marks: [{ x: p.alt, y: power, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('القدرة مش ثابتة: كل ارتفاع بياخد جزء منها. علشان كده الطائرة بتصعد أبطأ كل ما تطلع، والسقف العملي هو الارتفاع اللي معدّل الصعود عنده بيبقى صفر عمليًا.',
    'Power is not constant: every thousand feet takes a share. That is why the climb decays with height, and the practical ceiling is where the rate becomes practically zero.'),
  simplified: LAB.T('قاعدة القدرة الشائعة (7.55) ونسبة استهلاك ثابتة؛ الأرقام الحقيقية في دليل المحرّك ومنحنى القدرة.', 'The common 7.55 power rule and a constant fuel-flow ratio; real figures come from the engine manual and power chart.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, engines', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
