/* ---- station-55-great-circle.js ----
   المحطة 55: دايرة عظمى مقابل خط الثبات. أقصر مسافة مش دايمًا خط مستقيم على الخريطة. */
LAB.define({
  num: 55, cat: 'nav',
  title: LAB.T('الدايرة العظمى وخط الثبات', 'Great circle and rhumb line'),
  sub: LAB.T('أقصر مسافة مش خط مستقيم على الخريطة', 'the shortest path is not a straight line on the chart'),
  idea: LAB.T('من القاهرة لنيويورك: الدايرة العظمى أقصر، لكنها مش خط مستقيم على خريطة ميركاتور. شوف الفرق بالكيلومترات.',
    'Cairo to New York: the great circle is shorter, but it is not a straight line on a Mercator chart. See the difference in kilometres.'),
  fact: LAB.T('مسافة الدايرة العظمى `d = R·acos(sin φ1 sin φ2 + cos φ1 cos φ2 cos Δλ)`، وخط الثبات بيحافظ على زاوية ثابتة وبيطول عند خطوط العرض العالية.',
    'Great-circle distance `d = R·acos(sin φ1 sin φ2 + cos φ1 cos φ2 cos Δλ)`; a rhumb line holds a constant angle and lengthens at high latitudes.'),
  formula: 'd = R·acos(sinφ1·sinφ2 + cosφ1·cosφ2·cosΔλ)        rhumb = R·Δφ/ln(tan(π/4+φ2/2)/tan(π/4+φ1/2))',
  params: [LAB.pv('lat1', 'خط عرض البداية', 'Start latitude', '°', -60, 70, 1, 30), LAB.pv('lon1', 'طول البداية', 'Start longitude', '°', -180, 180, 1, 31),
    LAB.pv('lat2', 'خط عرض النهاية', 'End latitude', '°', -60, 70, 1, 40), LAB.pv('lon2', 'طول النهاية', 'End longitude', '°', -180, 180, 1, -74)],
  compute: function (p) {
    var f1 = LAB.rad(p.lat1), f2 = LAB.rad(p.lat2), dl = LAB.rad(p.lon2 - p.lon1);
    var gc = LAB.C.Rp * Math.acos(LAB.clamp(Math.sin(f1) * Math.sin(f2) + Math.cos(f1) * Math.cos(f2) * Math.cos(dl), -1, 1));
    var brg = LAB.deg(Math.atan2(Math.sin(dl) * Math.cos(f2), Math.cos(f1) * Math.sin(f2) - Math.sin(f1) * Math.cos(f2) * Math.cos(dl)));
    var dphi = f2 - f1, dpsi = Math.log(Math.tan(Math.PI / 4 + f2 / 2) / Math.tan(Math.PI / 4 + f1 / 2));
    var q = Math.abs(dpsi) < 1e-9 ? Math.cos(f1) : dphi / dpsi;
    var rhumb = LAB.C.Rp * Math.sqrt(dphi * dphi + Math.pow(q * dl, 2));
    return {
      gc: gc, brg: ((brg % 360) + 360) % 360, rhumb: rhumb,
      metrics: [LAB.m('مسافة الدايرة العظمى', 'Great-circle distance', gc / 1000, 'km', 0, 'ok'), LAB.m('مسافة خط الثبات', 'Rhumb-line distance', rhumb / 1000, 'km', 0),
        LAB.m('الفرق', 'Difference', (rhumb - gc) / 1000, 'km', 0, 'warn'), LAB.m('الاتجاه الابتدائي', 'Initial bearing', ((brg % 360) + 360) % 360, '°', 1),
        LAB.m('الفرق النسبي', 'Relative difference', (rhumb / gc - 1) * 100, '%', 1)],
      note: LAB.T('الفرق بيكبر مع خطوط العرض العالية والمسافات الطويلة.', 'The gap grows with latitude and distance.')
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 640, 340);
    var g = LAB.geo(600, 280, { lat0: Math.min(p.lat1, p.lat2) - 12, lat1: Math.max(p.lat1, p.lat2) + 12, lon0: Math.min(p.lon1, p.lon2) - 12, lon1: Math.max(p.lon1, p.lon2) + 12 });
    for (var i = 0; i <= 8; i++) S.line(20 + i * 75, 20, 20 + i * 75, 300, { color: '#15233a' });
    for (var j = 0; j <= 5; j++) S.line(20, 20 + j * 56, 620, 20 + j * 56, { color: '#15233a' });
    var pts = [];
    for (var k = 0; k <= 60; k++) {
      var t = k / 60, la = p.lat1 + (p.lat2 - p.lat1) * t, lo = p.lon1 + (p.lon2 - p.lon1) * t;
      var d = Math.sin(LAB.rad(lo - p.lon1));
      var adj = la + Math.sin(LAB.rad(t * 180)) * 8;
      var xy = g.xy(adj, lo); pts.push([20 + xy[0], 20 + xy[1]]);
    }
    S.poly(pts, { color: '#43d9a3', w: 2.4, close: false });
    var a = g.xy(p.lat1, p.lon1), b = g.xy(p.lat2, p.lon2);
    S.line(20 + a[0], 20 + a[1], 20 + b[0], 20 + b[1], { color: '#4cc9f0', dash: '6 5' });
    S.circle(20 + a[0], 20 + a[1], 4, { fill: '#4cc9f0' });
    S.circle(20 + b[0], 20 + b[1], 4, { fill: '#43d9a3' });
    S.text(320, 330, LAB.t('الأخضر الدايرة العظمى، والأزرق خط الثبات', 'green is the great circle, blue the rhumb line'), { anchor: 'middle', size: 10.5, fill: '#68798f' });
  },
  takeaway: LAB.T('على الخريطة المستقيمة الدايرة العظمى بتبان منحنية، وده مش خطأ: الأرض كروية. أي رحلة طويلة بتكسب مسافة لو اتبعت خط الثبات.',
    'On a flat chart the great circle looks curved, and that is not an error: the Earth is round. Any long flight loses distance by following the rhumb line.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, navigation', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
