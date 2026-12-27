/* ---- station-19-weight-balance.js ----
   المحطة 19: الوزن والتوازن. العزوم بتحدد مركز الثقل، والمظروف بيحدد المسموح. */
LAB.define({
  num: 19, cat: 'perf',
  title: LAB.T('الوزن والتوازن ومظروف CG', 'Weight, balance and the CG envelope'),
  sub: LAB.T('العزوم بتحدد المركز، والمظروف بيقول مسموح ولا لأ', 'moments set the centre, the envelope says allowed or not'),
  idea: LAB.T('حرّك الحقائب أو قلّل الوقود: مركز الثقل بيتحرك، ولو طلع بره المظروف الطائرة مش مسموحة للطيران مهما كان الوزن.',
    'Move the bags or burn fuel: the centre of gravity shifts, and outside the envelope the aircraft is not legal to fly whatever the weight.'),
  fact: LAB.T('`CG = Σ(W·arm)/ΣW`. الحد الأمامي والخلفي بيتغيّروا مع الوزن، علشان كده المظروف مش مستطيل.',
    '`CG = Σ(W·arm)/ΣW`. The forward and aft limits move with weight, which is why the envelope is not a rectangle.'),
  formula: 'CG = Σ(W·x) / ΣW        %MAC = (CG − LE) / MAC · 100',
  params: [LAB.pv('pax', 'عدد الركاب', 'Passengers', '', 0, 4, 1, 2), LAB.pv('bags', 'الحقائب', 'Baggage', 'kg', 0, 80, 5, 30),
    LAB.pv('fuel', 'الوقود', 'Fuel', 'kg', 100, 400, 10, 250), LAB.pv('arm', 'موضع الحقائب', 'Baggage station', 'm', 4.2, 5.6, 0.05, 5.3)],
  compute: function (p) {
    var items = [[700, 4.55], [80, 4.35], [p.pax * 78, 4.85], [p.bags, p.arm], [p.fuel, 4.75]];
    var W = 0, M = 0;
    items.forEach(function (i) { W += i[0]; M += i[0] * i[1]; });
    var cg = M / W, mac = 1.8, le = 4.0;
    var fwd = 4.58 + (W - 800) * 0.00012, aft = 5.02;
    var pts = [[fwd, 800], [fwd + (1400 - 800) * 0.00012, 1400], [aft, 1400], [aft, 800], [fwd, 800]];
    return {
      W: W, cg: cg,
      metrics: [LAB.m('الوزن الكلي', 'Total mass', W, 'kg', 0, W > 1400 ? 'bad' : 'ok'), LAB.m('العزم', 'Total moment', M / 1000, 't·m', 2),
        LAB.m('مركز الثقل', 'CG position', cg, 'm', 3, cg < fwd || cg > aft ? 'bad' : 'ok'),
        LAB.m('%MAC', '%MAC', (cg - le) / mac * 100, '%', 1), LAB.m('الهامش الأمامي', 'Fwd margin', cg - fwd, 'm', 3, cg < fwd ? 'bad' : 'ok'),
        LAB.m('الهامش الخلفي', 'Aft margin', aft - cg, 'm', 3, cg > aft ? 'bad' : 'ok')],
      chart: { x: LAB.ax('مركز الثقل', 'CG position', 'm', 4.45, 5.15), y: LAB.ax('الوزن', 'Mass', 'kg', 700, 1500),
        series: [{ pts: pts, color: '#4cc9f0', w: 2, name: LAB.T('مظروف التحميل', 'loading envelope') }],
        marks: [{ x: cg, y: W, label: LAB.T('الحالة', 'here'), color: cg < fwd || cg > aft ? '#ef6461' : '#f7b955' }] },
      note: cg < fwd || cg > aft ? LAB.T('النقطة بره المظروف: التحميل ده مش مسموح حتى لو الوزن تحت الحد.', 'The point is outside the envelope: this load is not allowed even if the mass is under the limit.') : null
    };
  },
  takeaway: LAB.T('الوزن لوحده مش كفاية: نفس الوزن بمركز ثقل مختلف بيطير بشكل مختلف. المظروف هو اللي بيحدد المسموح.',
    'Weight alone is not enough: the same mass with a different centre of gravity flies differently. The envelope decides what is allowed.'),
  simplified: LAB.T('أذرع وأوزان تمثيلية لطائرة خفيفة؛ المظروف الحقيقي في دليل الطائرة وبيعتمد على التحميل.', 'Representative arms and masses for a light aircraft; the real envelope is in the flight manual and depends on the loading.'),
  sources: [{ label: 'FAA — Aircraft Weight and Balance Handbook', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/weight_balance' }]
});
