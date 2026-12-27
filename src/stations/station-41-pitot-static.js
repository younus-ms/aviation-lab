/* ---- station-41-pitot-static.js ----
   المحطة 41: البيتوت-ستاتيك. ضغط الفرق بيبقى سرعة، والكثافة بتحوّلها لسرعة حقيقية. */
LAB.define({
  num: 41, cat: 'inst',
  title: LAB.T('البيتوت-ستاتيك: من ضغط لسرعة', 'Pitot-static: pressure into speed'),
  sub: LAB.T('IAS وCAS وTAS — تلات أرقام لنفس الهواء', 'IAS, CAS, TAS — three numbers for the same air'),
  idea: LAB.T('العدّاد بيقيس فرق ضغط، مش سرعة. على ارتفاع عالي نفس السرعة المعروضة بتبقى سرعة حقيقية أكبر.',
    'The gauge measures a pressure difference, not a speed. High up, the same indicated speed is a higher true speed.'),
  fact: LAB.T('`q_c = ½ρ0·V_c²` و`TAS = V_c/√σ`. عند 35 ألف قدم، سرعة معروضة 250 عقدة تعني TAS حوالي 480 عقدة.',
    '`q_c = ½ρ0·V_c²` and `TAS = V_c/√σ`. At 35,000 ft an indicated 250 kt is about 480 kt true.'),
  formula: 'q_c = ½·ρ0·V_c²        TAS = V_c/√σ        M = TAS/a',
  params: [LAB.pv('ias', 'السرعة المعروضة', 'Indicated airspeed', 'kt', 80, 320, 2, 250), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 43000, 500, 35000),
    LAB.pv('wind', 'الريح (موجب = خلفي)', 'Wind (positive = tail)', 'kt', -80, 120, 5, 40)],
  compute: function (p) {
    var isa = LAB.isa(p.alt), sigma = isa.rho / 1.225, Vc = p.ias * LAB.C.kt;
    var tas = Vc / Math.sqrt(sigma), q = 0.5 * 1.225 * Vc * Vc, mach = tas / isa.a;
    var pts = []; for (var a = 0; a <= 43000; a += 1000) { var s2 = LAB.isa(a).rho / 1.225; pts.push([a, p.ias / Math.sqrt(s2)]); }
    return {
      metrics: [LAB.m('الضغط الديناميكي', 'Dynamic pressure', q, 'Pa', 0), LAB.m('CAS', 'CAS', p.ias, 'kt', 0),
        LAB.m('TAS', 'TAS', tas / LAB.C.kt, 'kt', 0, 'ok'), LAB.m('Mach', 'Mach', mach, null, 3, mach > 0.82 ? 'warn' : 'ok'),
        LAB.m('السرعة الأرضية', 'Ground speed', tas / LAB.C.kt + p.wind, 'kt', 0, 'info')],
      chart: { x: LAB.ax('الارتفاع', 'Altitude', 'ft', 0, 43000), y: LAB.ax('السرعة الحقيقية', 'True airspeed', 'kt', p.ias, p.ias * 2.2),
        series: [{ pts: pts, color: '#4cc9f0', w: 2.6, name: LAB.T('TAS لنفس العدّاد', 'TAS for the same indication') }],
        marks: [{ x: p.alt, y: tas / LAB.C.kt, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('العدّاد بيحكي عن ضغط، والطائرة بتطير في هواء أقل كثافة. علشان كده سرعة الانهيار «المعروضة» ثابتة تقريبًا مع الارتفاع، والسرعة الحقيقية بتزيد.',
    'The gauge reports pressure while the aircraft flies thinner air. That is why the indicated stall speed stays roughly constant with altitude while true speed climbs.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, flight instruments', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
