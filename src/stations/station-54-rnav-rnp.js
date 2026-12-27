/* ---- station-54-rnav-rnp.js ----
   المحطة 54: RNAV وRNP. الدقة المطلوبة مقابل الدقة الفعلية. */
LAB.define({
  num: 54, cat: 'nav',
  title: LAB.T('RNAV وRNP: الدقة المطلوبة', 'RNAV and RNP: required accuracy'),
  sub: LAB.T('ANP لازم يفضل جوه RNP', 'ANP has to stay inside RNP'),
  idea: LAB.T('RNP 0.3 معناها إن الموقع لازم يكون جوه 0.3 ميل. لو ANP وصل 0.28، إنت قريب من الحد ومحتاج إجراء.',
    'RNP 0.3 means the position must stay within 0.3 NM. At ANP 0.28 you are near the limit and need a procedure.'),
  fact: LAB.T('الحاوية = 2×RNP (95% احتمال). `ANP` بيتحسب من هندسة الأقمار وHDOP: `ANP ≈ HDOP × σ`. لو `ANP > RNP` الإجراء مش مسموح.',
    'Containment is 2×RNP (95% probability). `ANP` comes from satellite geometry and HDOP: `ANP ≈ HDOP × σ`. If `ANP > RNP` the procedure is not allowed.'),
  formula: 'ANP ≈ HDOP·σ        containment = 2·RNP        allowed if ANP ≤ RNP',
  params: [LAB.pv('rnp', 'RNP', 'RNP', 'NM', 0.1, 2, 0.05, 0.3), LAB.pv('hdop', 'HDOP', 'HDOP', '', 0.6, 3, 0.05, 1.1),
    LAB.pv('sigma', 'خطأ القياس', 'Measurement sigma', 'NM', 0.05, 0.4, 0.01, 0.12)],
  compute: function (p) {
    var anp = p.hdop * p.sigma, ok = anp <= p.rnp;
    var pts = []; for (var h = 0.6; h <= 3; h += 0.05) pts.push([h, h * p.sigma]);
    return {
      metrics: [LAB.m('ANP', 'ANP', anp, 'NM', 3, ok ? 'ok' : 'bad'), LAB.m('RNP', 'RNP', p.rnp, 'NM', 2),
        LAB.m('الحاوية', 'Containment', 2 * p.rnp, 'NM', 2), LAB.m('نسبة ANP/RNP', 'ANP/RNP', anp / p.rnp, null, 2, anp / p.rnp > 0.8 ? 'warn' : 'ok'),
        LAB.m('الحالة', 'Status', LAB.t(ok ? 'مسموح' : 'غير مسموح', ok ? 'allowed' : 'not allowed'), null, 0, ok ? 'ok' : 'bad')],
      chart: { x: LAB.ax('HDOP', 'HDOP', '', 0.6, 3), y: LAB.ax('ANP', 'ANP', 'NM', 0, 0.9),
        series: [{ pts: pts, color: '#4cc9f0', w: 2.6, name: LAB.T('ANP مع HDOP', 'ANP against HDOP') }],
        hlines: [{ y: p.rnp, label: 'RNP', color: '#ef6461' }], marks: [{ x: p.hdop, y: anp, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('RNP وعد بدقة، وANP قياس لحظي ليها. الإجراء مش مسموح لما ANP يعدّي RNP، حتى لو الطائرة شغالة.',
    'RNP is a promise of accuracy; ANP is the live measurement of it. The procedure is not allowed once ANP exceeds RNP, even with the aircraft working.'),
  sources: [{ label: 'ICAO PBN Manual (Doc 9613)', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=9613' }]
});
