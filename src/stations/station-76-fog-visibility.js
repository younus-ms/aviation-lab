/* ---- station-76-fog-visibility.js ----
   المحطة 76: الشبورة والرؤية. الفرق بين الحرارة والندى هو المؤشر. */
LAB.define({
  num: 76, cat: 'wx',
  title: LAB.T('الشبورة والرؤية', 'Fog and visibility'),
  sub: LAB.T('الفرق بين الحرارة والندى', 'the gap between temperature and dew point'),
  idea: LAB.T('لو الفرق بين الحرارة ونقطة الندى صغير، الهواء قريب من التشبّع، والشبورة قريبة. كبّر الفرق وشوف الرؤية بتتحسّن.',
    'A small gap between temperature and dew point means the air is near saturation and fog is close. Widen the gap and visibility improves.'),
  fact: LAB.T('`RH = e(Td)/e(T)` بمعادلة ماغنوس. الشبورة الإشعاعية بتتكوّن لما الفرق ≤ 2° والريح هادية. الرؤية تقل أسّيًا مع الرطوبة.',
    '`RH = e(Td)/e(T)` with Magnus’ formula. Radiation fog forms when the spread is ≤ 2 °C and the wind is light. Visibility falls exponentially with humidity.'),
  formula: 'e(T) = 6.112·exp(17.67·T/(T+243.5))        RH = e(Td)/e(T)·100',
  params: [LAB.pv('t', 'الحرارة', 'Temperature', '°C', -5, 30, 0.5, 4), LAB.pv('td', 'نقطة الندى', 'Dew point', '°C', -10, 28, 0.5, 2),
    LAB.pv('wind', 'الريح', 'Wind', 'kt', 0, 20, 1, 3)],
  compute: function (p) {
    function e(t) { return 6.112 * Math.exp(17.67 * t / (t + 243.5)); }
    var rh = LAB.clamp(e(p.td) / e(p.t) * 100, 1, 100), spread = p.t - p.td;
    var vis = LAB.clamp(20 * Math.exp(-(rh - 80) / 4), 0.05, 20);
    var pts = []; for (var s = 0; s <= 12; s += 0.25) { var rh2 = LAB.clamp(e(p.t - s) / e(p.t) * 100, 1, 100); pts.push([s, LAB.clamp(20 * Math.exp(-(rh2 - 80) / 4), 0.05, 20)]); }
    return {
      metrics: [LAB.m('الرطوبة النسبية', 'Relative humidity', rh, '%', 0, rh > 95 ? 'bad' : 'ok'), LAB.m('الفرق', 'Spread', spread, '°C', 1, spread <= 2 ? 'bad' : spread <= 4 ? 'warn' : 'ok'),
        LAB.m('الرؤية المتوقعة', 'Expected visibility', vis, 'km', 1, vis < 1 ? 'bad' : 'ok'), LAB.m('حالة', 'Condition', LAB.t(spread <= 1 ? 'شبورة' : spread <= 3 ? 'احتمال شبورة' : 'صافي', spread <= 1 ? 'fog' : spread <= 3 ? 'fog likely' : 'clear'), null, 0, spread <= 3 ? 'warn' : 'ok'),
        LAB.m('الريح', 'Wind', p.wind, 'kt', 0, p.wind > 8 ? 'ok' : 'warn')],
      chart: { x: LAB.ax('الفرق بين الحرارة والندى', 'Temperature–dew point spread', '°C', 0, 12), y: LAB.ax('الرؤية', 'Visibility', 'km', 0, 20),
        series: [{ pts: pts, color: '#8ecae6', w: 2.6, name: LAB.T('الرؤية مع الفرق', 'visibility against spread') }],
        marks: [{ x: spread, y: vis, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الفرق بين الحرارة والندى مؤشر عملي: تحت 3 درجات مع ريح هادية، الشبورة مسألة وقت. الرؤية مش رقم ثابت على المطار.',
    'The temperature–dew point spread is a practical indicator: under 3 °C with light wind, fog is a matter of time. Visibility is not a fixed airport number.'),
  sources: [{ label: 'NOAA/NWS — fog forecasting', url: 'https://www.weather.gov/' }]
});
