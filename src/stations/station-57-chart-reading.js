/* ---- station-57-chart-reading.js ----
   المحطة 57: قراءة الخريطة. المقياس بيحوّل السنتيمتر لميل. */
LAB.define({
  num: 57, cat: 'nav',
  title: LAB.T('قراءة الخريطة والمقياس', 'Reading the chart and its scale'),
  sub: LAB.T('المقياس بيحوّل المسافة الورقية لأرضية', 'the scale turns paper into ground'),
  idea: LAB.T('قست 7 سم على خريطة 1:500,000: الأرض 35 كم. غيّر المقياس وشوف المسافة والزمن بيتغيّروا.',
    'Seven centimetres on a 1:500,000 chart is 35 km on the ground. Change the scale and distance and time move with it.'),
  fact: LAB.T('المسافة الأرضية = المسافة على الورق × مقام المقياس، والزمن = المسافة/السرعة. وخطوط الكنتور بتدي فرق الارتفاع بين خطين.',
    'Ground distance = paper distance × scale denominator, and time = distance/speed. Contour lines give the height between lines.'),
  formula: 'd = d_paper · scale        t = d / GS        gradient = Δh / d',
  params: [LAB.pv('scale', 'مقام المقياس', 'Scale denominator', '×1000', 100, 1000, 25, 500), LAB.pv('cm', 'المسافة على الورق', 'Paper distance', 'cm', 1, 30, 0.5, 7),
    LAB.pv('gs', 'السرعة الأرضية', 'Ground speed', 'kt', 80, 300, 5, 120), LAB.pv('ci', 'فرق الكنتور', 'Contour interval', 'ft', 100, 1000, 50, 500)],
  compute: function (p) {
    var dKm = p.cm / 100 * p.scale * 1000 / 1000, dNM = dKm / 1.852, t = dNM / p.gs * 60;
    var pts = []; for (var c = 1; c <= 30; c += 0.5) pts.push([c, c / 100 * p.scale * 1000 / 1000 / 1.852 / p.gs * 60]);
    return {
      metrics: [LAB.m('المسافة الأرضية', 'Ground distance', dKm, 'km', 1, 'ok'), LAB.m('بالميل البحري', 'In nautical miles', dNM, 'NM', 1),
        LAB.m('الزمن', 'Time', t, 'min', 0), LAB.m('فرق الارتفاع', 'Height change', p.ci, 'ft', 0),
        LAB.m('الميل', 'Gradient', p.ci / (dKm * 3280.84) * 100, '%', 2)],
      chart: { x: LAB.ax('المسافة على الورق', 'Paper distance', 'cm', 1, 30), y: LAB.ax('الزمن', 'Time', 'min', 0, Math.max.apply(null, pts.map(function (x) { return x[1]; })) * 1.1),
        series: [{ pts: pts, color: '#f7b955', w: 2.6, name: LAB.T('الزمن مع المسافة', 'time against distance') }],
        marks: [{ x: p.cm, y: t, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الخريطة أداة قياس مش صورة: كل سنتيمتر له معنى أرضي، وكل خط كنتور له ارتفاع. القراءة الغلط بتتحوّل لخطأ في المسافة والوقود.',
    'A chart is a measuring tool, not a picture: every centimetre means ground and every contour a height. A misread becomes an error in distance and fuel.'),
  sources: [{ label: 'FAA — Aeronautical Chart User’s Guide', url: 'https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/aero_guide/' }]
});
