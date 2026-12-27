/* ---- station-75-thunderstorm.js ----
   المحطة 75: العاصفة الرعدية. طفو الهواء هو المحرّك. */
LAB.define({
  num: 75, cat: 'wx',
  title: LAB.T('العاصفة الرعدية وCAPE', 'The thunderstorm and CAPE'),
  sub: LAB.T('الطفو بيصنع تيارًا صاعدًا', 'buoyancy builds the updraft'),
  idea: LAB.T('الهواء الدافئ الرطب بيطلع لأنه أخف. الفرق بين حرارة الطلعة والبيئة هو اللي بيدّي الطاقة (CAPE) وسرعة الصعود.',
    'Warm moist air rises because it is lighter. The gap between parcel and environment gives the energy (CAPE) and the updraft speed.'),
  fact: LAB.T('`CAPE = ∫ g·(T_p − T_e)/T_e dz` و`w_max ≈ √(2·CAPE)`. عاصفة بـ3000 J/kg بتدّي صعود يقارب 77 م/ث نظريًا.',
    '`CAPE = ∫ g·(T_p − T_e)/T_e dz` and `w_max ≈ √(2·CAPE)`. A storm with 3,000 J/kg gives a theoretical updraft near 77 m/s.'),
  formula: 'CAPE = ∫ g·(T_p − T_e)/T_e dz        w_max ≈ √(2·CAPE)',
  params: [LAB.pv('t0', 'حرارة السطح', 'Surface temperature', '°C', 15, 40, 1, 30), LAB.pv('td', 'نقطة الندى', 'Dew point', '°C', 0, 28, 1, 20),
    LAB.pv('elr', 'معدّل سقوط البيئة', 'Environmental lapse rate', '°C/km', 5, 9, 0.1, 7)],
  compute: function (p) {
    var dz = 500, cape = 0, parcelT = p.t0, envT = p.t0, pts = [], epts = [];
    for (var h = 0; h <= 12000; h += dz) {
      if (h > 0) { parcelT -= (h < 1500 ? 9.8 : 6.0) * dz / 1000; envT -= p.elr * dz / 1000; }
      var Tk = parcelT + 273.15, Ek = envT + 273.15;
      if (parcelT > envT) cape += 9.81 * (Tk - Ek) / Ek * dz;
      pts.push([h, parcelT]); epts.push([h, envT]);
    }
    var w = Math.sqrt(2 * Math.max(0, cape));
    return {
      metrics: [LAB.m('CAPE', 'CAPE', cape, 'J/kg', 0, cape > 2500 ? 'bad' : cape > 1000 ? 'warn' : 'ok'),
        LAB.m('أقصى صعود', 'Maximum updraft', w, 'm/s', 0, 'warn'), LAB.m('قاعدة السحاب', 'Cloud base', (p.t0 - p.td) * 125, 'ft', 0),
        LAB.m('نوع العاصفة', 'Storm type', LAB.t(cape > 2500 ? 'عنيفة' : cape > 1000 ? 'متوسطة' : 'ضعيفة', cape > 2500 ? 'severe' : cape > 1000 ? 'moderate' : 'weak'), null, 0, cape > 2500 ? 'bad' : 'ok')],
      chart: { x: LAB.ax('الارتفاع', 'Height', 'm', 0, 12000), y: LAB.ax('الحرارة', 'Temperature', '°C', -60, 40),
        series: [{ pts: pts, color: '#f79d65', name: LAB.T('الطلعة', 'parcel') }, { pts: epts, color: '#4cc9f0', name: LAB.T('البيئة', 'environment') }] }
    };
  },
  takeaway: LAB.T('العاصفة مش «سحابة كبيرة»: هي محرّك حراري. CAPE بيقيس الطاقة المتاحة، وكل زيادة في الرطوبة بتزيدها.',
    'A storm is not a big cloud: it is a heat engine. CAPE measures the energy available, and every bit of moisture raises it.'),
  simplified: LAB.T('طلعة بسيطة (9.8 ثم 6.0° لكل كم) وبيئة خطية؛ النماذج الحقيقية بتحسب الرطوبة والانفصال.', 'A simple parcel (9.8 then 6.0 °C/km) and a linear environment; real models compute moisture and entrainment.'),
  sources: [{ label: 'NOAA/NWS — CAPE and thunderstorm forecasting', url: 'https://www.weather.gov/' }]
});
