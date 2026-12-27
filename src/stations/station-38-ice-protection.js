/* ---- station-38-ice-protection.js ----
   المحطة 38: التجمّد. الماء فوق التجمّد بيلزق، والتراكم بيأكل الرفع. */
LAB.define({
  num: 38, cat: 'sys',
  title: LAB.T('التجمّد وحمايته', 'Icing and ice protection'),
  sub: LAB.T('الماء السائل فوق التجمّد، والتراكم بالدقيقة', 'supercooled water, accretion per minute'),
  idea: LAB.T('في سحابة بين 0 و‎−20° ماء سائل بيتجمّد على الحواف. التراكم بيرفع الوزن ويقلّل الرفع، وموانع التجمّد بتاكل دفع.',
    'Between 0 and −20 °C cloud water freezes on the leading edges. The accretion adds weight and cuts lift, and anti-ice costs thrust.'),
  fact: LAB.T('معدّل التراكم بيعتمد على محتوى الماء السائل وسرعة الطائرة وكفاءة التجميع: `ṁ ≈ LWC·V·E·A`. والماء الكبير (SLD) بيتراكم بسرعة أكبر.',
    'Accretion depends on liquid water content, airspeed and collection efficiency: `ṁ ≈ LWC·V·E·A`. Supercooled large droplets accrete faster.'),
  formula: 'ṁ ≈ LWC·V·E·A        holdover ≈ k / (LWC·V)',
  params: [LAB.pv('tat', 'حرارة الهواء', 'Static air temperature', '°C', -25, 5, 0.5, -8), LAB.pv('lwc', 'محتوى الماء', 'Liquid water content', 'g/m³', 0.1, 1.2, 0.05, 0.4),
    LAB.pv('v', 'السرعة', 'Speed', 'kt', 100, 300, 5, 180), LAB.pv('t', 'زمن التعرّض', 'Exposure time', 'min', 1, 40, 1, 10)],
  compute: function (p) {
    var E = 0.5, A = 0.4, V = p.v * LAB.C.kt, rate = p.lwc * V * E * A / 1000;
    var ice = rate * p.t * 60, liftLoss = Math.min(45, ice * 6), hold = LAB.clamp(40 / (p.lwc * p.v / 100), 3, 90);
    var pts = []; for (var m = 0; m <= 40; m += 1) pts.push([m, rate * m * 60]);
    return {
      metrics: [LAB.m('معدّل التراكم', 'Accretion rate', rate * 60, 'kg/h', 2, rate > 0.05 ? 'warn' : 'ok'),
        LAB.m('التراكم', 'Accreted ice', ice, 'kg', 2), LAB.m('فقد الرفع', 'Lift loss', liftLoss, '%', 1, liftLoss > 15 ? 'bad' : 'warn'),
        LAB.m('زمن الحماية المتوقع', 'Expected holdover', hold, 'min', 0, 'info'),
        LAB.m('حالة', 'Severity', LAB.t(p.lwc > 0.6 ? 'شديد' : p.lwc > 0.3 ? 'متوسط' : 'خفيف', p.lwc > 0.6 ? 'severe' : p.lwc > 0.3 ? 'moderate' : 'light'), null, 0, p.lwc > 0.6 ? 'bad' : 'ok')],
      chart: { x: LAB.ax('الزمن', 'Time', 'min', 0, 40), y: LAB.ax('التراكم', 'Ice accreted', 'kg', 0, Math.max(0.5, rate * 40 * 60)),
        series: [{ pts: pts, color: '#8ecae6', w: 2.6, name: LAB.T('التراكم مع الزمن', 'accretion over time') }] },
      note: p.tat > 0 ? LAB.T('فوق الصفر: مفيش تجمّد على الهيكل (ممكن تجمّد الكاربوريتور).', 'Above freezing: no airframe icing (carburettor ice is still possible).') : null
    };
  },
  takeaway: LAB.T('التجمّد مش بيوقف المحرّك، بيسرق الرفع ويزوّد الوزن والمقاومة. الهامش بيضيق بسرعة، والقرار الصح هو الخروج من السحابة.',
    'Icing does not stop the engine, it steals lift and adds weight and drag. The margin closes fast, and the right decision is to leave the cloud.'),
  simplified: LAB.T('كفاءة تجميع ثابتة وعلاقة خطية بين التراكم وفقد الرفع؛ الأشكال الحقيقية بتعتمد على نوع السحابة وشكل الحافة.', 'A fixed collection efficiency and a linear ice-to-lift-loss relation; real values depend on cloud type and leading-edge shape.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, icing', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
