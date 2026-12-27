/* ---- station-10-mach-compressibility.js ----
   المحطة 10: رقم ماخ. سرعة الصوت من الحرارة، ومقاومة الانضغاط بعد Mdd. */
LAB.define({
  num: 10, cat: 'aero',
  title: LAB.T('ماخ والانضغاطية', 'Mach and compressibility'),
  sub: LAB.T('سرعة الصوت من الحرارة، ومقاومة بتطلع بعد حد', 'sound speed from temperature, drag rise past a limit'),
  idea: LAB.T('ماخ مش سرعة، هو نسبة للسرعة المحلية للصوت. على ارتفاع عالي الهواء أبرد، فسرعة الصوت أقل، ونفس السرعة الحقيقية بتبقى ماخ أعلى.',
    'Mach is not a speed but a ratio to the local speed of sound. High air is colder, so sound is slower and the same true airspeed is a higher Mach.'),
  fact: LAB.T('`a = √(γRT)` و`M = V/a`. مقاومة الانضغاط بتبدأ عند رقم ماخ الحرج `M_dd`، اللي بيقل مع زيادة معامل الرفع (معادلة كورن).',
    '`a = √(γRT)` and `M = V/a`. Compressibility drag rise begins at the drag-divergence Mach `M_dd`, which falls as the lift coefficient rises (Korn’s relation).'),
  formula: 'a = √(γ·R·T)        M = V/a        M_dd = 0.87/cosΛ − 0.1·C_L − (t/c)/cos²Λ',
  params: [LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 45000, 500, 35000), LAB.pv('M', 'رقم ماخ', 'Mach number', '', 0.3, 0.92, 0.005, 0.78),
    LAB.pv('m', 'الكتلة', 'Mass', 'kg', 5000, 9000, 100, 7000)],
  compute: function (p) {
    var isa = LAB.isa(p.alt), a = isa.a, tas = p.M * a, W = p.m * LAB.C.g, S = 29;
    var q = 0.5 * isa.rho * tas * tas, cl = W / (q * S);
    var cosl = Math.cos(LAB.rad(25)), mdd = 0.87 / cosl - 0.1 * cl - 0.11 / (cosl * cosl);
    var pts = [];
    for (var m = 0.4; m <= 0.951; m += 0.005) pts.push([m, Math.min(4, m <= mdd ? 1 : 1 + 25 * Math.pow(m - mdd, 3))]);
    var ratioNow = p.M <= mdd ? 1 : 1 + 25 * Math.pow(p.M - mdd, 3);
    return {
      metrics: [LAB.m('سرعة الصوت', 'Speed of sound', a, 'm/s', 0), LAB.m('السرعة الحقيقية', 'True airspeed', tas / LAB.C.kt, 'kt', 0),
        LAB.m('C_L', 'C_L', cl, null, 3), LAB.m('M_dd', 'M_dd', mdd, null, 3, p.M > mdd ? 'bad' : 'ok'),
        LAB.m('الهامش', 'Margin', mdd - p.M, null, 3, mdd - p.M < 0.03 ? 'bad' : 'ok'),
        LAB.m('زيادة C_D', 'C_D increase', (ratioNow - 1) * 100, '%', 0, ratioNow > 1 ? 'bad' : 'ok')],
      chart: { x: LAB.ax('رقم ماخ', 'Mach number', '', 0.4, 0.95), y: LAB.ax('C_D / C_D0', 'C_D / C_D0', '', 1, 3),
        bands: [{ x0: mdd, x1: 0.95, color: 'rgba(239,100,97,.10)', label: LAB.T('منطقة زيادة المقاومة', 'drag-rise region') }],
        series: [{ pts: pts, color: '#ef6461', w: 2.6, name: LAB.T('منحنى زيادة المقاومة', 'drag-rise curve') }],
        vlines: [{ x: mdd, label: 'M_dd', color: '#f7b955' }], marks: [{ x: p.M, y: ratioNow, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الجنح المجنّح بيمسك ماخ أعلى قبل زيادة المقاومة، لكن معامل الرفع العالي بينزّل M_dd — علشان كده الطيران العالي بيحتاج سرعة أو أجنحة مصمّمة.',
    'A swept wing tolerates a higher Mach before drag rise, but a high lift coefficient pulls M_dd down, which is why high flight needs speed or purpose-built wings.'),
  simplified: LAB.T('معادلة كورن بثابت 0.87 وزيادة مقاومة أسّية تقريبية؛ القيم الحقيقية تُقاس في نفق الريح وتُعطى في دليل الطائرة.', 'Korn’s relation with a 0.87 constant and an approximate cubic drag rise; real values are wind-tunnel measured and given in the flight manual.'),
  sources: [{ label: 'NASA Glenn — Mach number', url: 'https://www.grc.nasa.gov/www/k-12/airplane/mach.html' }]
});
