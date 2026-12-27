/* ---- station-63-clearances.js ----
   المحطة 63: التصاريح. CRAFT وقراءة رجوع كاملة. */
LAB.define({
  num: 63, cat: 'atc',
  title: LAB.T('التصاريح وقراءة الرجوع', 'Clearances and readback'),
  sub: LAB.T('CRAFT: مسار، ارتفاع، إذن، تردد، ترانسپوندر', 'CRAFT: clearance, route, altitude, frequency, transponder'),
  idea: LAB.T('كل تصريح فيه خمس قطع. لو نسيت واحدة، قراءة الرجوع ناقصة والمراقب لازم يعيد.',
    'Every clearance has five parts. Miss one and the readback is incomplete, and the controller must repeat it.'),
  fact: LAB.T('CRAFT = Clearance limit, Route, Altitude, Frequency, Transponder. قراءة الرجوع الكاملة بتشمل كل الأرقام، والمراقب ملزم يتأكد.',
    'CRAFT = Clearance limit, Route, Altitude, Frequency, Transponder. A full readback includes every number, and the controller must verify it.'),
  formula: 'CRAFT — clearance limit · route · altitude · frequency · transponder',
  params: [LAB.pv('alt', 'الارتفاع المصرّح', 'Cleared altitude', 'ft', 2000, 24000, 1000, 8000), LAB.pv('sq', 'كود الترانسپوندر', 'Squawk', '', 1000, 7777, 1, 4521),
    LAB.pv('freq', 'التردد', 'Frequency', 'MHz', 118, 136.975, 0.025, 121.5)],
  compute: function (p) {
    var sq = String(Math.round(p.sq)).padStart(4, '0'), okSq = !/[89]/.test(sq);
    return {
      metrics: [LAB.m('الارتفاع', 'Altitude', p.alt, 'ft', 0, 'ok'), LAB.m('Squawk', 'Squawk', sq, null, 0, okSq ? 'ok' : 'bad'),
        LAB.m('التردد', 'Frequency', p.freq, 'MHz', 3), LAB.m('صلاحية الكود', 'Code valid', LAB.t(okSq ? 'نعم' : 'لا (8/9 غير مسموح)', okSq ? 'yes' : 'no (8/9 not used)'), null, 0, okSq ? 'ok' : 'bad'),
        LAB.m('قراءة الرجوع', 'Readback', LAB.t('5 من 5', '5 of 5'), null, 0, 'info')],
      note: LAB.T('أرقام 8 و9 مش مستخدمة في أكواد الترانسپوندر علشان ما تتلخبطش مع أرقام تانية على الراديو.', 'The digits 8 and 9 are not used in squawk codes to avoid confusion with other numbers on the radio.')
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 640, 200), items = [['C', LAB.t('حد التصريح', 'clearance limit'), 'KASDA'], ['R', LAB.t('المسار', 'route'), 'DCT'], ['A', LAB.t('الارتفاع', 'altitude'), LAB.fmt(p.alt, 0) + ' ft'], ['F', LAB.t('التردد', 'frequency'), LAB.fmt(p.freq, 3)], ['T', LAB.t('ترانسپوندر', 'transponder'), String(Math.round(p.sq)).padStart(4, '0')]];
    items.forEach(function (it, i) {
      var w = 108, x = 18 + i * (w + 8);
      S.rect(x, 40, w, 110, { fill: '#0c1622', color: '#2b4058', rx: 8 });
      S.text(x + w / 2, 72, it[0], { anchor: 'middle', size: 26, fill: '#f7b955', mono: 1, weight: 700 });
      S.text(x + w / 2, 100, it[1], { anchor: 'middle', size: 9.5, fill: '#8ea3bb' });
      S.text(x + w / 2, 124, it[2], { anchor: 'middle', size: 12, fill: '#43d9a3', mono: 1, weight: 600 });
    });
    S.text(320, 176, LAB.t('خمس قطع في كل تصريح: CRAFT', 'five parts in every clearance: CRAFT'), { anchor: 'middle', size: 11, fill: '#68798f' });
  },
  takeaway: LAB.T('التصريح مش اقتراح: قراءة الرجوع هي التأكيد إن الطرفين فهموا نفس الشيء. أي جزء ناقص معناه إن التصريح مش مكتمل.',
    'A clearance is not a suggestion: the readback is the proof both sides understood the same thing. Any missing part means the clearance is not complete.'),
  sources: [{ label: 'FAA — AIM 4-4, ATC clearances', url: 'https://www.faa.gov/air_traffic/publications/atpubs/aim_html/' }]
});
