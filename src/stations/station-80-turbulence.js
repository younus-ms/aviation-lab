/* ---- station-80-turbulence.js ----
   المحطة 80: الاضطراب. رقم ريتشاردسون بيقول إمتى الهواء بينقلب. */
LAB.define({
  num: 80, cat: 'wx',
  title: LAB.T('الاضطراب ورقم ريتشاردسون', 'Turbulence and the Richardson number'),
  sub: LAB.T('استقرار مقابل قص: مين بيكسب', 'stability against shear: which wins'),
  idea: LAB.T('الهواء المستقر بيقاوم القص. لو القص قوي والاستقرار ضعيف، الهواء بينقلب ويتحوّل لاضطراب.',
    'Stable air resists shear. When shear is strong and stability weak, the flow turns over into turbulence.'),
  fact: LAB.T('`Ri = N²/(du/dz)²`، و`N² = (g/θ)·(dθ/dz)`. الاضطراب بيبدأ عند `Ri < 0.25`، والاضطراب الصافي (CAT) بيحصل في التيار النفّاث.',
    '`Ri = N²/(du/dz)²` with `N² = (g/θ)·(dθ/dz)`. Turbulence begins at `Ri < 0.25`, and clear-air turbulence sits in the jet stream.'),
  formula: 'Ri = N²/(du/dz)²        N² = (g/θ)·(dθ/dz)        turbulent if Ri < 0.25',
  params: [LAB.pv('dtheta', 'تدرّج الحرارة الكامنة', 'Potential temperature gradient', 'K/100m', 0.2, 3, 0.1, 0.8),
    LAB.pv('shear', 'قص الريح', 'Wind shear', 'kt/1000ft', 1, 40, 0.5, 12)],
  compute: function (p) {
    var dtheta = p.dtheta / 100, shear = p.shear * LAB.C.kt / (1000 * LAB.C.ft), theta = 300;
    var N2 = 9.81 / theta * dtheta, Ri = N2 / (shear * shear);
    var pts = []; for (var s = 1; s <= 40; s += 0.5) { var sh = s * LAB.C.kt / (1000 * LAB.C.ft); pts.push([s, N2 / (sh * sh)]); }
    return {
      metrics: [LAB.m('Ri', 'Ri', Ri, null, 2, Ri < 0.25 ? 'bad' : Ri < 1 ? 'warn' : 'ok'), LAB.m('N²', 'N²', N2 * 1e4, '×10⁻⁴ s⁻²', 2),
        LAB.m('الحالة', 'State', LAB.t(Ri < 0.25 ? 'اضطراب' : Ri < 1 ? 'حدّي' : 'مستقر', Ri < 0.25 ? 'turbulent' : Ri < 1 ? 'marginal' : 'stable'), null, 0, Ri < 0.25 ? 'bad' : 'ok'),
        LAB.m('شدة متوقعة', 'Expected severity', LAB.t(Ri < 0.1 ? 'شديد' : Ri < 0.25 ? 'متوسط' : 'خفيف', Ri < 0.1 ? 'severe' : Ri < 0.25 ? 'moderate' : 'light'), null, 0, Ri < 0.25 ? 'warn' : 'ok')],
      chart: { x: LAB.ax('قص الريح', 'Wind shear', 'kt/1000ft', 1, 40), y: LAB.ax('Ri', 'Ri', '', 0, 3),
        series: [{ pts: pts, color: '#a78bfa', w: 2.6, name: LAB.T('Ri مع القص', 'Ri against shear') }],
        hlines: [{ y: 0.25, label: LAB.t('حد الاضطراب', 'turbulence threshold'), color: '#ef6461' }],
        marks: [{ x: p.shear, y: Ri, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الاضطراب مش ريح قوية: هو توازن بين الاستقرار والقص. نفس الريح القوية في هواء مستقر بتبقى ناعمة.',
    'Turbulence is not strong wind: it is a balance between stability and shear. The same strong wind in stable air stays smooth.'),
  sources: [{ label: 'FAA — Aviation Weather Handbook, turbulence', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation' }]
});
