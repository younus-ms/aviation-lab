/* ---- station-66-phraseology.js ----
   المحطة 66: العبارات القياسية. الكلمة الغلط بتغيّر المعنى. */
LAB.define({
  num: 66, cat: 'atc',
  title: LAB.T('العبارات القياسية', 'Standard phraseology'),
  sub: LAB.T('«hold» مش «stop»، و«line up» مش «take off»', 'hold is not stop, line up is not take off'),
  idea: LAB.T('العبارة القياسية مش شكليات: هي اللي بتمنع سوء الفهم. «Hold position» مش معناها «توقف» و«Line up» مش إذن إقلاع.',
    'Standard phraseology is not formality: it prevents misunderstanding. “Hold position” is not “stop”, and “line up” is not a take-off clearance.'),
  fact: LAB.T('الإقلاع ليه عبارة واحدة بس: `cleared for takeoff`. أي عبارة تانية مش تصريح إقلاع، والقراءة الناقصة بتتطلب تأكيد.',
    'Take-off has one phrase only: `cleared for takeoff`. Anything else is not a take-off clearance, and an incomplete readback requires confirmation.'),
  formula: 'one meaning per phrase — one phrase per meaning',
  params: [LAB.sel('say', 'العبارة', 'Phrase', [['H', 'Hold position', 'Hold position'], ['L', 'Line up and wait', 'Line up and wait'], ['C', 'Cleared for takeoff', 'Cleared for takeoff'], ['X', 'Cross runway 27', 'Cross runway 27']])],
  compute: function (p) {
    var M = { H: ['انتظر مكانك — مش إذن عبور', 'hold your position — not a crossing clearance', 0],
      L: ['ادخل المدرج وانتظر — مش إذن إقلاع', 'enter the runway and wait — not a take-off clearance', 0],
      C: ['إذن إقلاع صريح', 'explicit take-off clearance', 1],
      X: ['إذن عبور مدرج محدد', 'clearance to cross a specific runway', 0] };
    var m = M[p.say] || M.H;
    return {
      metrics: [LAB.m('المعنى', 'Meaning', LAB.t(m[0], m[1]), null, 0, m[2] ? 'ok' : 'warn'),
        LAB.m('إذن إقلاع؟', 'Take-off clearance?', LAB.t(m[2] ? 'نعم' : 'لا', m[2] ? 'yes' : 'no'), null, 0, m[2] ? 'ok' : 'bad'),
        LAB.m('قراءة رجوع مطلوبة', 'Readback required', LAB.t('نعم', 'yes'), null, 0, 'info')]
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 640, 220);
    var good = p.say === 'C';
    S.rect(30, 40, 240, 70, { fill: '#0c1622', color: '#2b4058', rx: 8 });
    S.text(150, 68, LAB.t('المراقب', 'controller'), { anchor: 'middle', size: 10.5, fill: '#8ea3bb' });
    S.text(150, 92, p.say === 'H' ? 'Hold position' : p.say === 'L' ? 'Line up and wait' : p.say === 'C' ? 'Cleared for takeoff' : 'Cross runway 27', { anchor: 'middle', size: 11.5, fill: '#4cc9f0', mono: 1 });
    S.arrow(280, 75, 350, 75, { color: '#2b4058', w: 2, head: 8 });
    S.rect(360, 40, 250, 70, { fill: good ? 'rgba(67,217,163,.10)' : 'rgba(239,100,97,.10)', color: good ? '#43d9a3' : '#ef6461', rx: 8 });
    S.text(485, 68, LAB.t('الطيّار يفهم', 'pilot understands'), { anchor: 'middle', size: 10.5, fill: '#8ea3bb' });
    S.text(485, 92, good ? LAB.t('إذن إقلاع', 'take-off clearance') : LAB.t('ليس إذن إقلاع', 'not a take-off clearance'), { anchor: 'middle', size: 11.5, fill: good ? '#43d9a3' : '#ef6461' });
    S.text(320, 160, LAB.t('العبارة القياسية بتحدد الفعل، مش النية', 'the standard phrase defines the action, not the intention'), { anchor: 'middle', size: 11, fill: '#68798f' });
    S.text(320, 186, good ? LAB.t('الحالة: تصريح صريح', 'state: explicit clearance') : LAB.t('الحالة: انتظار أو عبور فقط', 'state: hold or cross only'), { anchor: 'middle', size: 11, fill: good ? '#43d9a3' : '#f7b955' });
  },
  takeaway: LAB.T('العبارة الغلط بتخلق توقع غلط. الالتزام بالمعيار مش بيروقراطية: هو اللي بيمنع حادثة على المدرج.',
    'The wrong phrase creates the wrong expectation. Sticking to the standard is not bureaucracy: it is what prevents a runway accident.'),
  sources: [{ label: 'ICAO Doc 9432 — Manual of Radiotelephony', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=9432' }]
});
