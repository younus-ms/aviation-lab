/* ---- station-77-metar.js ----
   المحطة 77: قراءة METAR. الريح والرؤية والسحاب والضغط. */
LAB.define({
  num: 77, cat: 'wx',
  title: LAB.T('قراءة METAR', 'Decoding a METAR'),
  sub: LAB.T('الريح والرؤية والسحاب والضغط', 'wind, visibility, cloud and pressure'),
  idea: LAB.T('الـMETAR سطر واحد فيه كل حاجة. غيّر اتجاه الريح وشوف المكوّن الجانبي على المدرج بيتغيّر.',
    'A METAR is one line with everything. Change the wind direction and watch the crosswind on the runway.'),
  fact: LAB.T('الريح `dddssKT`، والرؤية بالأمتار أو الأميال، والسحاب `FEW/SCT/BKN/OVC` مع الارتفاع بمئات الأقدام، والضغط `Q` بالهكتوباسكال.',
    'Wind `dddssKT`, visibility in metres or miles, cloud `FEW/SCT/BKN/OVC` with height in hundreds of feet, pressure `Q` in hPa.'),
  formula: 'crosswind = V·sin(angle)        headwind = V·cos(angle)',
  params: [LAB.pv('wd', 'اتجاه الريح', 'Wind direction', '°', 0, 359, 10, 250), LAB.pv('ws', 'سرعة الريح', 'Wind speed', 'kt', 0, 40, 1, 18),
    LAB.pv('rwy', 'اتجاه المدرج', 'Runway heading', '°', 0, 359, 10, 270)],
  compute: function (p) {
    var d = LAB.rad(p.wd - p.rwy), xw = p.ws * Math.sin(d), hw = p.ws * Math.cos(d);
    var cat = p.ws < 10 ? 'VFR' : p.ws < 20 ? 'MVFR' : 'IFR';
    var metar = 'HECA ' + String(10).padStart(2, '0') + '50Z ' + String(Math.round(p.wd / 10) * 10).padStart(3, '0') + String(p.ws).padStart(2, '0') + 'KT 9999 SCT025 24/14 Q1013';
    return {
      metrics: [LAB.m('المكوّن الجانبي', 'Crosswind', Math.abs(xw), 'kt', 0, Math.abs(xw) > 15 ? 'bad' : 'ok'),
        LAB.m('المكوّن الأمامي', 'Headwind', hw, 'kt', 0), LAB.m('المكوّن الخلفي', 'Tailwind', Math.max(0, -hw), 'kt', 0, hw < -5 ? 'bad' : 'ok'),
        LAB.m('حالة الطقس', 'Flight category', cat, null, 0, cat === 'VFR' ? 'ok' : 'warn'), LAB.m('الـMETAR', 'METAR', metar, null, 0, 'info')],
      chart: { kind: 'bars', w: 620, h: 280, unit: 'kt',
        cats: [{ label: { ar: 'جانبي', en: 'crosswind' }, val: Math.abs(xw), color: '#ef6461' }, { label: { ar: 'أمامي', en: 'headwind' }, val: Math.max(0, hw), color: '#43d9a3' }, { label: { ar: 'خلفي', en: 'tailwind' }, val: Math.max(0, -hw), color: '#f7b955' }] }
    };
  },
  takeaway: LAB.T('الـMETAR مش بيانات للعرض: كل مجموعة فيه بتتحوّل لقرار. الريح الجانبية بتحدد المدرج، والضغط بيحدد الارتفاع.',
    'A METAR is not display data: every group becomes a decision. The crosswind picks the runway and the pressure sets the altitude.'),
  sources: [{ label: 'NOAA — METAR/SPECI decoding', url: 'https://aviationweather.gov/' }]
});
