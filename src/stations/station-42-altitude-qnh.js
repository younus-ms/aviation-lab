/* ---- station-42-altitude-qnh.js ----
   المحطة 42: الارتفاع. العدّاد بيقيس ضغط، والضبط هو اللي بيحوّله لارتفاع. */
LAB.define({
  num: 42, cat: 'inst',
  title: LAB.T('الارتفاع وضبط QNH', 'Altitude and the QNH setting'),
  sub: LAB.T('نفس الضغط، ضبط مختلف، ارتفاع مختلف', 'same pressure, different setting, different altitude'),
  idea: LAB.T('غيّر الضبط في العدّاد 5 هكتوباسكال: الارتفاع المعروض بيتغيّر 135 قدم بدون ما الطائرة تتحرك.',
    'Change the altimeter setting by 5 hPa and the indicated altitude moves 135 ft without the aircraft moving.'),
  fact: LAB.T('كل هكتوباسكال = 27 قدم تقريبًا عند سطح البحر (30 قدم في الوحدات الأمريكية). وفوق 18 ألف قدم الضبط القياسي 1013.25 إلزامي.',
    'One hectopascal is about 27 ft near sea level (30 ft in inches). Above 18,000 ft the standard 1013.25 setting is mandatory.'),
  formula: 'Δh ≈ 27·Δp(hPa)        true altitude error ≈ 4 ft per 1000 ft per °C',
  params: [LAB.pv('elev', 'ارتفاع المطار', 'Field elevation', 'ft', 0, 9000, 100, 500), LAB.pv('qnh', 'QNH الحقيقي', 'Actual QNH', 'hPa', 985, 1035, 1, 1005),
    LAB.pv('set', 'الضبط في العدّاد', 'Altimeter setting', 'hPa', 985, 1035, 1, 1013), LAB.pv('oat', 'الحرارة', 'Temperature', '°C', -20, 45, 1, 20)],
  compute: function (p) {
    var ind = p.elev + (p.qnh - p.set) * 27, isaT = 15 - 0.0019812 * ind;
    var trueAlt = ind + ind * (p.oat - isaT) * 0.004;
    var pts = []; for (var s = 985; s <= 1035; s += 1) pts.push([s, p.elev + (p.qnh - s) * 27]);
    return {
      metrics: [LAB.m('الارتفاع المعروض', 'Indicated altitude', ind, 'ft', 0), LAB.m('الارتفاع الحقيقي', 'True altitude', trueAlt, 'ft', 0, 'info'),
        LAB.m('الخطأ', 'Error', trueAlt - p.elev, 'ft', 0, Math.abs(trueAlt - p.elev) > 200 ? 'bad' : 'ok'),
        LAB.m('حرارة ISA', 'ISA temperature', isaT, '°C', 1), LAB.m('ارتفاع الضغط', 'Pressure altitude', p.elev + (1013.25 - p.qnh) * 27, 'ft', 0)],
      chart: { x: LAB.ax('الضبط في العدّاد', 'Altimeter setting', 'hPa', 985, 1035), y: LAB.ax('الارتفاع المعروض', 'Indicated altitude', 'ft', p.elev - 800, p.elev + 800),
        series: [{ pts: pts, color: '#6ea8fe', w: 2.6, name: LAB.T('الارتفاع مع الضبط', 'altitude against setting') }],
        hlines: [{ y: p.elev, label: LAB.T('ارتفاع المطار', 'field elevation'), color: '#43d9a3' }],
        marks: [{ x: p.set, y: ind, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الارتفاع المعروض مش الارتفاع الحقيقي: هو ضغط مترجم بضبط معيّن. الضبط الغلط بيخليك تبعد عن الأرض وأنت فاكر إنك فوق.',
    'Indicated altitude is not true altitude: it is pressure translated through a setting. A wrong setting puts you closer to the ground than you think.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, altimetry', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
