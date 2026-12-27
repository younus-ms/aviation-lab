/* ---- station-33-propeller.js ----
   المحطة 33: المروحة. الدفع = القدرة × الكفاءة ÷ السرعة. */
LAB.define({
  num: 33, cat: 'sys',
  title: LAB.T('المروحة: الدفع والكفاءة', 'The propeller: thrust and efficiency'),
  sub: LAB.T('أفضل كفاءة عند نسبة تقدّم معيّنة', 'best efficiency at one advance ratio'),
  idea: LAB.T('المروحة مش بتحوّل القدرة لدفع بكفاءة ثابتة: فيه نسبة تقدّم J بتبقى عندها الكفاءة أعلى، وأي سرعة بعيدة عنها بتضيّع قدرة.',
    'A propeller does not turn power into thrust at a fixed efficiency: one advance ratio J gives the best efficiency, and speeds away from it waste power.'),
  fact: LAB.T('`J = V/(n·D)` و`T = η·P/V`. الكفاءة بتزيد مع J لحد قمة، وبعدها بتنزل بسرعة مع الانهيار الانضغاطي عند أطراف الشفرات.',
    '`J = V/(n·D)` and `T = η·P/V`. Efficiency rises with J to a peak, then falls fast as the blade tips approach compressibility.'),
  formula: 'J = V/(n·D)        T = η·P/V        η = η_max·(1 − ((J − J_opt)/J_w)²)',
  params: [LAB.pv('v', 'السرعة', 'Speed', 'kt', 60, 260, 2, 140), LAB.pv('p', 'القدرة', 'Shaft power', 'kW', 60, 400, 5, 150),
    LAB.pv('rpm', 'اللفات', 'Propeller RPM', 'rpm', 1500, 2700, 10, 2200), LAB.pv('d', 'القطر', 'Diameter', 'm', 1.6, 3.2, 0.05, 2.1)],
  compute: function (p) {
    var n = p.rpm / 60, V = p.v * LAB.C.kt, J = V / (n * p.d);
    var eta = LAB.clamp(0.82 * (1 - Math.pow((J - 0.75) / 0.95, 2)), 0.05, 0.86);
    var T = eta * p.p * 1000 / Math.max(1, V), pts = [];
    for (var j = 0.1; j <= 2.2; j += 0.02) pts.push([j, LAB.clamp(0.82 * (1 - Math.pow((j - 0.75) / 0.95, 2)), 0, 0.86)]);
    return {
      metrics: [LAB.m('نسبة التقدّم J', 'Advance ratio J', J, null, 3), LAB.m('الكفاءة η', 'Efficiency η', eta * 100, '%', 1, eta > 0.7 ? 'ok' : 'warn'),
        LAB.m('الدفع', 'Thrust', T / 1000, 'kN', 2), LAB.m('سرعة الأطراف', 'Tip speed', Math.PI * p.d * n, 'm/s', 0, Math.PI * p.d * n > 300 ? 'bad' : 'ok'),
        LAB.m('القدرة المفقودة', 'Power lost', p.p * (1 - eta), 'kW', 0, 'warn')],
      chart: { x: LAB.ax('نسبة التقدّم J', 'Advance ratio J', '', 0, 2.2), y: LAB.ax('الكفاءة η', 'Efficiency η', '', 0, 0.9),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('منحنى الكفاءة', 'efficiency curve') }],
        marks: [{ x: J, y: eta, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('المروحة ليها سرعة تصميم. الطيران البطيء جدًا أو السريع جدًا بيضيّع قدرة، وسرعة الأطراف القريبة من سرعة الصوت بتعمل ضجيج واهتزاز وفقد.',
    'A propeller has a design speed. Flying far too slow or too fast wastes power, and tip speeds near the speed of sound bring noise, vibration and loss.'),
  simplified: LAB.T('منحنى كفاءة بارابولي بقمة 0.82 عند J=0.75؛ المنحنى الحقيقي بيتقاس في النفق وبيعتمد على شكل الشفرة.', 'A parabolic efficiency curve peaking at 0.82 for J = 0.75; the real curve is wind-tunnel measured and depends on blade shape.'),
  sources: [{ label: 'NASA Glenn — Propeller propulsion', url: 'https://www.grc.nasa.gov/www/k-12/airplane/propeller.html' }]
});
