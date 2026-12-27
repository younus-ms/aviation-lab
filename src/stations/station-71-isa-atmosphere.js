/* ---- station-71-isa-atmosphere.js ----
   المحطة 71: الغلاف القياسي. الحرارة بتنزل، والضغط والكثافة بينزلوا أسرع. */
LAB.define({
  num: 71, cat: 'wx',
  title: LAB.T('الغلاف الجوي القياسي ISA', 'The standard atmosphere (ISA)'),
  sub: LAB.T('حرارة وخط ضغط وكثافة من معادلات', 'temperature, pressure and density from equations'),
  idea: LAB.T('الغلاف القياسي هو المرجع: حرارة 15° عند سطح البحر، ونزول 6.5° لكل كيلومتر لحد 11 كم.',
    'The standard atmosphere is the reference: 15 °C at sea level, falling 6.5 °C per kilometre to 11 km.'),
  fact: LAB.T('`T = T0 − L·h`، `p = p0·(T/T0)^(g/(R·L))`، و`ρ = p/(R·T)`. فوق 11 كم الحرارة ثابتة والضغط بينزل أسّي.',
    '`T = T0 − L·h`, `p = p0·(T/T0)^(g/(R·L))` and `ρ = p/(R·T)`. Above 11 km temperature is constant and pressure falls exponentially.'),
  formula: 'T = T0 − L·h        p = p0·(T/T0)^5.2559        ρ = p/(R·T)',
  params: [LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 60000, 500, 35000)],
  compute: function (p) {
    var isa = LAB.isa(p.alt), T = isa.T - 273.15, sigma = isa.rho / 1.225;
    var tp = [], pp = [], rp = [];
    for (var a = 0; a <= 60000; a += 1000) { var i2 = LAB.isa(a); tp.push([a, i2.T - 273.15]); pp.push([a, i2.p / 1000]); rp.push([a, i2.rho / 1.225]); }
    return {
      metrics: [LAB.m('الحرارة', 'Temperature', T, '°C', 1), LAB.m('الضغط', 'Pressure', isa.p / 1000, 'kPa', 2),
        LAB.m('الكثافة', 'Density', isa.rho, 'kg/m³', 3), LAB.m('نسبة الكثافة σ', 'Density ratio σ', sigma, null, 3),
        LAB.m('سرعة الصوت', 'Speed of sound', isa.a, 'm/s', 0)],
      chart: { x: LAB.ax('الارتفاع', 'Altitude', 'ft', 0, 60000), y: LAB.ax('الحرارة', 'Temperature', '°C', -60, 20),
        series: [{ pts: tp, color: '#8ecae6', w: 2.6, name: LAB.T('الحرارة', 'temperature') }],
        vlines: [{ x: 36089, label: LAB.t('التروبوبوز', 'tropopause'), color: '#f7b955' }],
        marks: [{ x: p.alt, y: T, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('كل حسابات الأداء بتقارن بالغلاف القياسي: «ISA+15» معناها إن الهواء أدفأ وبالتالي أقل كثافة وأداء أضعف.',
    'Every performance calculation compares to the standard atmosphere: “ISA+15” means warmer, thinner air and weaker performance.'),
  sources: [{ label: 'NASA — Earth Atmosphere Model', url: 'https://www.grc.nasa.gov/www/k-12/airplane/atmos.html' }]
});
