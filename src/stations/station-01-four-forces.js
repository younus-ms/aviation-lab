/* ---- station-01-four-forces.js ----
   المحطة 1: القوى الأربع. كل قوة من معادلتها، والفرق بينها هو التسارع. */
LAB.define({
  num: 1, cat: 'aero',
  title: LAB.T('القوى الأربع: الطيران توازن', 'The four forces: flight is a balance'),
  sub: LAB.T('الوزن والرفع والدفع والمقاومة في لحظة واحدة', 'weight, lift, thrust and drag at one instant'),
  idea: LAB.T('الطائرة مش بتطير لأن الرفع أكبر من الوزن؛ بتطير لما الأربعة يتوازنوا. حرّك الدفع أو السرعة وشوف أي قوة اتغيّرت وأي واحدة لأ.',
    'An aircraft does not fly because lift exceeds weight; it flies when all four balance. Change thrust or speed and see which force moves and which does not.'),
  fact: LAB.T('`W = mg` مش بيعرف السرعة، لكن `L = ½ρV²SC_L` بيعرفها. أي زيادة دفع على المقاومة بتتحوّل تسارع أو ميل صعود، وأي نقص بيحوّلها هبوط.',
    '`W = mg` knows nothing about speed; `L = ½ρV²SC_L` does. Thrust above drag becomes acceleration or a climb gradient; a shortfall becomes a descent.'),
  formula: 'W = m·g    L = ½ρV²S·C_L    D = ½ρV²S·C_D    T − D = m·a',
  params: [LAB.pv('m', 'الكتلة', 'Mass', 'kg', 600, 1400, 10, 900), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 20000, 500, 3000),
    LAB.pv('v', 'السرعة الحقيقية', 'True airspeed', 'kt', 70, 260, 2, 140), LAB.pv('T', 'الدفع', 'Thrust', 'kN', 0, 20, 0.2, 5)],
  compute: function (p) {
    var isa = LAB.isa(p.alt), V = p.v * LAB.C.kt, S = 28, W = p.m * LAB.C.g, q = 0.5 * isa.rho * V * V;
    var CLr = W / (q * S), CLmax = 1.45, CL = Math.min(CLr, CLmax);
    var k = 1 / (Math.PI * 0.78 * 9.5), CD = 0.028 + k * CL * CL;
    var L = q * S * CL, D = q * S * CD, Th = p.T * 1000, grad = (Th - D) / W;
    return {
      W: W, L: L, D: D, Th: Th, CLr: CLr, grad: grad,
      metrics: [LAB.m('الوزن', 'Weight', W / 1000, 'kN', 2), LAB.m('الرفع', 'Lift', L / 1000, 'kN', 2, CLr > CLmax ? 'bad' : 'ok'),
        LAB.m('الدفع', 'Thrust', Th / 1000, 'kN', 1, 'info'), LAB.m('المقاومة', 'Drag', D / 1000, 'kN', 2, 'warn'),
        LAB.m('C_L المطلوب', 'Required C_L', CLr, null, 3), LAB.m('ميل الصعود', 'Climb gradient', grad * 100, '%', 1, grad > 0 ? 'ok' : 'bad')],
      note: CLr > CLmax ? LAB.T('C_L المطلوب أكبر من الحد الأقصى: السرعة دي مش كافية للطيران المستوي بالوزن ده.', 'Required C_L is above the maximum: this speed cannot hold level flight at this weight.') : null
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 660, 300), cx = 330, cy = 150;
    function len(f) { return Math.max(9, Math.min(112, f / o.W * 92)); }
    S.path('M140 150 q30 -16 110 -15 l170 2 q46 1 64 13 q-18 12 -64 13 l-170 2 q-80 1 -110 -15 z', { fill: '#16293c', color: '#3d5a75', w: 1.4 });
    S.path('M300 152 l58 -34 h20 l-16 34 z', { fill: '#1b3348', color: '#3d5a75', w: 1 });
    S.path('M470 150 l22 -26 h14 l-8 26 z', { fill: '#1b3348', color: '#3d5a75', w: 1 });
    S.circle(cx, 150, 3.6, { fill: '#f7b955' });
    var L = len(o.L), W = len(o.W), T = len(o.Th), D = len(o.D);
    S.arrow(cx, 146, cx, 146 - L, { color: '#43d9a3', w: 3, head: 9 });
    S.text(cx + 8, 146 - L - 6, 'L  ' + LAB.fmt(o.L / 1000, 2) + ' kN', { size: 11, fill: '#43d9a3', mono: 1 });
    S.arrow(cx, 156, cx, 156 + W, { color: '#f7b955', w: 3, head: 9 });
    S.text(cx + 8, 160 + W, 'W  ' + LAB.fmt(o.W / 1000, 2) + ' kN', { size: 11, fill: '#f7b955', mono: 1 });
    S.arrow(cx - 36, 186, cx - 36 - T, 186, { color: '#4cc9f0', w: 3, head: 9 });
    S.text(cx - 36 - T, 204, 'T  ' + LAB.fmt(o.Th / 1000, 1) + ' kN', { size: 11, fill: '#4cc9f0', mono: 1, anchor: 'middle' });
    S.arrow(cx + 36, 186, cx + 36 + D, 186, { color: '#ef6461', w: 3, head: 9 });
    S.text(cx + 36 + D, 204, 'D  ' + LAB.fmt(o.D / 1000, 2) + ' kN', { size: 11, fill: '#ef6461', mono: 1, anchor: 'middle' });
    S.text(330, 284, LAB.t('طول كل سهم هو القوة الحقيقية على نفس المقياس', 'each arrow is the real force on one scale'), { anchor: 'middle', size: 10.5, fill: '#68798f' });
  },
  takeaway: LAB.T('السرعة بتغيّر الرفع والمقاومة معًا، والوزن ما بيتغيّرش. علشان كده سرعة معيّنة محتاجة دفع معيّن، وأي دفع زيادة بيطلع صعود مش سرعة على طول.',
    'Speed changes lift and drag together; weight does not move. That is why a given speed needs a given thrust, and extra thrust buys a climb rather than instant speed.'),
  simplified: LAB.T('مساحة الجناح (28 m²) والنسب ممثّلة لطائرة خفيفة ثنائية المحرّك، مش نوع بعينه.', 'Wing area (28 m²) and the proportions represent a light twin, not one specific type.'),
  sources: [{ label: 'NASA Glenn — The Four Forces of Flight', url: 'https://www.grc.nasa.gov/www/k-12/airplane/forces.html' }]
});
