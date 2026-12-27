/* ---- station-28-spin.js ----
   المحطة 28: الدوران (spin). لفّة + انهيار + انعراج = دوران مستقر. */
LAB.define({
  num: 28, cat: 'stab',
  title: LAB.T('الدوران: لفّة وانهيار معًا', 'The spin: a stalled roll and yaw'),
  sub: LAB.T('كام لفة بتكلّف كام قدم', 'how many feet each turn costs'),
  idea: LAB.T('الدوران مش «لفّة سريعة»: هو انهيار على جناح واحد مع دوران. الطائرة بتنزل بزاوية حادة، وكل لفة بتاكل ارتفاع.',
    'A spin is not a fast turn: it is a stall on one wing with rotation. The aircraft descends steeply, and every turn costs height.'),
  fact: LAB.T('معدّل الدوران `ω = 1091·tan φ / V`، ومعدّل النزول `V·sin γ`. الارتفاع المفقود في اللفة = معدّل النزول × زمن اللفة.',
    'Rotation rate `ω = 1091·tan φ / V` and descent rate `V·sin γ`. Height lost per turn = descent rate × time per turn.'),
  formula: 'ω = 1091·tan φ / V        Δh per turn = V·sin γ · (360/ω)',
  params: [LAB.pv('v', 'سرعة الدوران', 'Spin speed', 'kt', 35, 70, 1, 45), LAB.pv('bank', 'زاوية الدوران', 'Spin attitude', '°', 50, 85, 1, 70),
    LAB.pv('gamma', 'زاوية النزول', 'Descent angle', '°', 30, 80, 1, 60), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 2000, 12000, 500, 6000)],
  compute: function (p) {
    var w = 1091 * Math.tan(LAB.rad(p.bank)) / p.v, tTurn = 360 / w;
    var sink = p.v * LAB.C.kt * Math.sin(LAB.rad(p.gamma)) * 196.85, loss = sink * tTurn;
    var pts = []; for (var t = 0; t <= 6; t += 0.1) pts.push([t, Math.max(0, p.alt - sink * t)]);
    return {
      metrics: [LAB.m('معدّل الدوران', 'Rotation rate', w, '°/s', 1), LAB.m('زمن اللفة', 'Time per turn', tTurn, 's', 1),
        LAB.m('معدّل النزول', 'Descent rate', sink, 'ft/min', 0, 'bad'), LAB.m('فقد لكل لفة', 'Loss per turn', loss, 'ft', 0, 'bad'),
        LAB.m('ثلاث لفات', 'Three turns', loss * 3, 'ft', 0, 'bad'), LAB.m('الارتفاع بعد 6 ثواني', 'Height after 6 s', Math.max(0, p.alt - sink * 6), 'ft', 0)],
      chart: { x: LAB.ax('الزمن', 'Time', 's', 0, 6), y: LAB.ax('الارتفاع', 'Altitude', 'ft', 0, p.alt * 1.05),
        series: [{ pts: pts, color: '#ef6461', w: 2.6, name: LAB.T('فقد الارتفاع', 'height loss') }] }
    };
  },
  takeaway: LAB.T('الاستعادة بتبدأ بإيقاف الدوران (دفة عكسية) ثم كسر الانهيار، والارتفاع المفقود في الثواني دي هو اللي بيحدد إن كان فيه ارتفاع كفاية.',
    'Recovery starts by stopping the rotation (opposite rudder) then breaking the stall, and the height lost in those seconds decides whether there was enough.'),
  simplified: LAB.T('زوايا وسرعة دوران تمثيلية لطائرة تدريب؛ الدوران الحقيقي بيعتمد على التحميل والتوزيع والتهبيط.', 'Representative attitude and rotation speed for a trainer; a real spin depends on loading, mass distribution and configuration.'),
  sources: [{ label: 'FAA — Airplane Flying Handbook, spins', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook' }]
});
