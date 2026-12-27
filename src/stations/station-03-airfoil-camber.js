/* ---- station-03-airfoil-camber.js ----
   المحطة 3: المقطع والانحناء. الشكل بيتحوّل لمعامل رفع، والانحناء بيزحّ زاوية الرفع الصفري. */
LAB.define({
  num: 3, cat: 'aero',
  title: LAB.T('المقطع والانحناء: الشكل بيصنع الرفع', 'Airfoil and camber: shape makes lift'),
  sub: LAB.T('زاوية الرفع الصفري، وميل منحنى الرفع', 'zero-lift angle and lift-curve slope'),
  idea: LAB.T('زوّد انحناء المقطع تلاقي المقطع بقى يرفع عند زاوية هجوم صفر. زوّد السماكة شوف أثرها على الميل والمقاومة.',
    'Add camber and the section lifts at zero angle of attack. Add thickness and watch the slope and the drag.'),
  fact: LAB.T('نظرية الجناح الرقيق بتقول إن ميل منحنى الرفع `dC_L/dα ≈ 2π` لكل راديان (0.11 لكل درجة)، وإن الانحناء بيزحّ المنحنى لزاوية رفع صفري سالبة.',
    'Thin-airfoil theory puts the lift-curve slope at `dC_L/dα ≈ 2π` per radian (0.11 per degree), and camber shifts the curve to a negative zero-lift angle.'),
  formula: 'C_L = C_Lα · (α − α₀)        C_Lα ≈ 2π /rad = 0.105 /deg',
  params: [LAB.pv('cam', 'الانحناء', 'Camber', '%', 0, 6, 0.1, 2), LAB.pv('th', 'السماكة', 'Thickness', '%', 8, 18, 0.5, 12),
    LAB.pv('a', 'زاوية الهجوم', 'Angle of attack', '°', -4, 16, 0.5, 4)],
  compute: function (p) {
    var a0 = -(1.8 + 0.5 * p.cam), CL = 0.105 * (p.a - a0);
    var CD = 0.0065 + 0.0006 * p.cam + CL * CL / (Math.PI * 0.75 * 7);
    return {
      a0: a0, CL: CL, CD: CD,
      metrics: [LAB.m('زاوية الرفع الصفري', 'Zero-lift angle', a0, '°', 1), LAB.m('C_L', 'C_L', CL, null, 3),
        LAB.m('C_D', 'C_D', CD, null, 4), LAB.m('L/D', 'L/D', CL / CD, null, 1, CL / CD > 12 ? 'ok' : 'warn'),
        LAB.m('زاوية الانهيار المتوقعة', 'Expected stall angle', 15 + 0.4 * p.cam, '°', 1)],
      note: LAB.T('الانحناء العالي بيزوّد الرفع لكن بيقصّر هامش الانهيار ويزوّد المقاومة.', 'High camber buys lift but shrinks the stall margin and adds drag.')
    };
  },
  draw: function (host, p, o) {
    LAB.airfoil(host, { w: 660, h: 300, alpha: p.a, camber: p.cam / 100, thick: p.th / 100, cl: o.CL, cd: o.CD, forceScale: 42,
      caption: LAB.T('مقطع مرسوم من معادلة السماكة والانحناء، ومدوّر بزاوية الهجوم', 'section drawn from the thickness and camber equations, rotated to the angle of attack') });
  },
  takeaway: LAB.T('الشكل بيحدّد الزاوية اللي المقطع بيرفع عندها، والميل اللي بيرفع بيه. الانحناء بيشترى رفع عند زوايا صغيرة، بس بيكلّف مقاومة وهامش انهيار.',
    'Shape sets the angle at which the section lifts and how steeply. Camber buys lift at low angles, at the cost of drag and stall margin.'),
  simplified: LAB.T('الميل 0.105/درجة قيمة نظرية لمقطع ثنائي الأبعاد؛ الجناح الحقيقي ميله أقل بسبب الأطراف، والانهيار بيتأثر برقم رينولدز.', 'The 0.105/deg slope is the 2-D theoretical value; a real wing is lower because of the tips, and the stall depends on Reynolds number.'),
  sources: [{ label: 'NASA Glenn — Airfoils and lift', url: 'https://www.grc.nasa.gov/www/k-12/airplane/foil2.html' }]
});
