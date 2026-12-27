/* ---- station-96-case-study.js ----
   المحطة 96: تشريح حالة. رحلة من 35 ألف قدم إلى البحر في 3:30. */
LAB.define({
  num: 96, cat: 'hf',
  title: LAB.T('تشريح حالة: AF447', 'Case anatomy: AF447'),
  sub: LAB.T('من ارتفاع التطواف إلى الماء في 3 دقايق ونصف', 'from cruise to the sea in three and a half minutes'),
  idea: LAB.T('حالة معروفة: أنابيب بيتوت تجمّدت، الطيار الآلي فصل، إنذار الانهيار اشتغل، والطائرة نزلت 35 ألف قدم في 3:30.',
    'A known case: pitot tubes iced, the autopilot disconnected, the stall warning sounded, and the aircraft fell 35,000 ft in 3:30.'),
  fact: LAB.T('من تقرير BEA النهائي: الرحلة AF447 في 1 يونيو 2009، A330، من FL350 إلى سطح البحر في حوالي 3 دقايق و30 ثانية. متوسط النزول ≈ 10,000 قدم/دقيقة.',
    'From the final BEA report: flight AF447 on 1 June 2009, an A330, from FL350 to the sea in about 3 min 30 s. Mean descent ≈ 10,000 ft/min.'),
  formula: 'mean sink = Δh/Δt = 35000 ft / 210 s ≈ 167 ft/s',
  params: [LAB.pv('fl', 'ارتفاع التطواف', 'Cruise level', 'ft', 30000, 38000, 500, 35000), LAB.pv('t', 'زمن السقوط', 'Time to impact', 's', 120, 300, 5, 210)],
  compute: function (p) {
    var rate = p.fl / p.t * 60, pts = [];
    for (var s = 0; s <= p.t; s += 5) pts.push([s, p.fl * (1 - s / p.t)]);
    return {
      metrics: [LAB.m('متوسط النزول', 'Mean descent rate', rate, 'ft/min', 0, 'bad'), LAB.m('الزمن', 'Time', p.t, 's', 0),
        LAB.m('الارتفاع المفقود', 'Height lost', p.fl, 'ft', 0), LAB.m('السرعة الرأسية', 'Vertical speed', p.fl / p.t, 'ft/s', 0),
        LAB.m('نسبة الانهيار', 'Stall to impact', p.t / 60, 'min', 1, 'warn')],
      chart: { x: LAB.ax('الزمن', 'Time', 's', 0, p.t), y: LAB.ax('الارتفاع', 'Altitude', 'ft', 0, p.fl),
        series: [{ pts: pts, color: '#ef6461', w: 2.8, name: LAB.T('مسار الارتفاع', 'altitude trace') }],
        marks: [{ x: 0, y: p.fl, label: LAB.T('بداية الحدث', 'event start'), color: '#4cc9f0' }, { x: p.t, y: 0, label: LAB.T('الماء', 'water'), color: '#ef6461' }] },
      note: LAB.T('الحالة موثّقة في تقرير BEA النهائي (2012)؛ الأرقام هنا من التقرير وليست محاكاة.', 'The case is documented in the final BEA report (2012); the numbers here come from the report, not a simulation.')
    };
  },
  takeaway: LAB.T('الحالة بتوضّح إن الأخطاء بتتراكم: تجمّد، فصل آلي، ارتباك في القانون، ومدخلات متضاربة. مفيش سبب واحد.',
    'The case shows errors accumulating: icing, autopilot disconnect, law confusion and conflicting inputs. There is no single cause.'),
  simplified: LAB.T('مخطط زمني مبسّط من الأرقام المنشورة؛ التسلسل التفصيلي في التقرير نفسه.', 'A simplified timeline from the published figures; the detailed sequence is in the report itself.'),
  sources: [{ label: 'BEA — Final report on AF447 (2012)', url: 'https://bea.aero/en/investigation-reports/' }]
});
