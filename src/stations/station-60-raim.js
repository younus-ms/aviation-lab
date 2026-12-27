/* ---- station-60-raim.js ----
   المحطة 60: RAIM. هل الأقمار كفاية لضمان الدقة؟ */
LAB.define({
  num: 60, cat: 'nav',
  title: LAB.T('RAIM وهندسة الأقمار', 'RAIM and satellite geometry'),
  sub: LAB.T('أقمار كفاية مش معناها هندسة كفاية', 'enough satellites is not enough geometry'),
  idea: LAB.T('RAIM محتاج 5 أقمار على الأقل، لكن لو كلهم في ناحية واحدة الـHDOP بيبقى عالي والدقة بتنزل.',
    'RAIM needs at least five satellites, but if they sit in one part of the sky HDOP rises and accuracy falls.'),
  fact: LAB.T('RAIM بيقارن الحل بزيادة قمر: 5 للكشف و6 للعزل. `HPL ≈ HDOP·σ·5.33` ولازم يفضل أقل من حد المرحلة.',
    'RAIM checks the solution with an extra satellite: five for detection, six for exclusion. `HPL ≈ HDOP·σ·5.33` must stay under the phase limit.'),
  formula: 'HPL ≈ HDOP·σ·5.33        RAIM available if n ≥ 5 and HPL ≤ limit',
  params: [LAB.pv('n', 'عدد الأقمار', 'Satellites', '', 3, 12, 1, 7), LAB.pv('hdop', 'HDOP', 'HDOP', '', 0.6, 4, 0.05, 1.4),
    LAB.pv('sigma', 'خطأ القياس', 'Measurement sigma', 'm', 3, 20, 0.5, 8), LAB.pv('lim', 'حد المرحلة', 'Phase limit', 'NM', 0.1, 2, 0.05, 0.3)],
  compute: function (p) {
    var hpl = p.hdop * p.sigma * 5.33 / 1852, avail = p.n >= 5 && hpl <= p.lim;
    var pts = []; for (var h = 0.6; h <= 4; h += 0.05) pts.push([h, h * p.sigma * 5.33 / 1852]);
    return {
      metrics: [LAB.m('HPL', 'HPL', hpl, 'NM', 3, avail ? 'ok' : 'bad'), LAB.m('حد المرحلة', 'Phase limit', p.lim, 'NM', 2),
        LAB.m('عدد الأقمار', 'Satellites', p.n, null, 0, p.n >= 5 ? 'ok' : 'bad'),
        LAB.m('RAIM', 'RAIM', LAB.t(avail ? 'متاح' : 'غير متاح', avail ? 'available' : 'not available'), null, 0, avail ? 'ok' : 'bad'),
        LAB.m('العزل', 'Fault exclusion', p.n >= 6 ? LAB.t('ممكن', 'possible') : LAB.t('غير ممكن', 'not possible'), null, 0, p.n >= 6 ? 'ok' : 'warn')],
      chart: { x: LAB.ax('HDOP', 'HDOP', '', 0.6, 4), y: LAB.ax('HPL', 'HPL', 'NM', 0, 1.2),
        series: [{ pts: pts, color: '#4cc9f0', w: 2.6, name: LAB.T('HPL مع HDOP', 'HPL against HDOP') }],
        hlines: [{ y: p.lim, label: LAB.T('حد المرحلة', 'phase limit'), color: '#ef6461' }],
        marks: [{ x: p.hdop, y: hpl, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('عدد الأقمار مش كل الحكاية: الهندسة هي اللي بتحدد الدقة. RAIM بيعطيك ضمان رياضي إن الخطأ مش أكبر من الحد.',
    'Satellite count is not the whole story: geometry sets accuracy. RAIM gives a mathematical guarantee that the error stays inside the limit.'),
  simplified: LAB.T('HPL بمعامل 5.33 (95% لعملية غير مركزية)؛ الحساب الحقيقي بيستخدم مصفوفة الهندسة لكل قمر.', 'HPL with a 5.33 factor (95% for a non-central distribution); the real computation uses the full geometry matrix.'),
  sources: [{ label: 'FAA — AIM, GPS RAIM', url: 'https://www.faa.gov/air_traffic/publications/atpubs/aim_html/' }]
});
