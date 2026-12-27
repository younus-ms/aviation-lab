/* ---- station-51-dead-reckoning.js ----
   المحطة 51: الحساب الميت. اتجاه وسرعة ووقت = موقع. */
LAB.define({
  num: 51, cat: 'nav',
  title: LAB.T('الحساب الميت: من اتجاه لموقع', 'Dead reckoning: heading to position'),
  sub: LAB.T('اتجاه + سرعة + وقت = موقع جديد', 'heading + speed + time = a new position'),
  idea: LAB.T('بدون أي مساعدة خارجية، الموقع بيتحسب من الاتجاه والسرعة الأرضية والوقت. أي خطأ صغير بيتراكم مع المسافة.',
    'With no outside help the position comes from heading, ground speed and time. Any small error accumulates with distance.'),
  fact: LAB.T('`المسافة = GS·t`، والموقع `lat2 = lat1 + d·cos(θ)/R` و`lon2 = lon1 + d·sin(θ)/(R·cos φ)`. خطأ 2° في الاتجاه = 3.5 ميل لكل 100 ميل.',
    '`distance = GS·t`, and `lat2 = lat1 + d·cos(θ)/R`, `lon2 = lon1 + d·sin(θ)/(R·cos φ)`. A 2° heading error is 3.5 NM per 100 NM flown.'),
  formula: 'd = GS·t        lat2 = lat1 + d·cos θ/R        lon2 = lon1 + d·sin θ/(R·cos φ)',
  params: [LAB.pv('th', 'الاتجاه', 'Heading', '°', 0, 359, 1, 60), LAB.pv('tas', 'السرعة الحقيقية', 'True airspeed', 'kt', 80, 300, 2, 140),
    LAB.pv('wd', 'اتجاه الريح (من)', 'Wind from', '°', 0, 359, 1, 300), LAB.pv('ws', 'سرعة الريح', 'Wind speed', 'kt', 0, 60, 1, 20),
    LAB.pv('t', 'الزمن', 'Time', 'min', 5, 180, 5, 45)],
  compute: function (p) {
    var d = LAB.rad(p.wd - p.th), wca = Math.asin(LAB.clamp(Math.sin(d) * p.ws / p.tas, -0.99, 0.99));
    var gs = p.tas * Math.cos(wca) - p.ws * Math.cos(d), track = ((p.th + LAB.deg(wca)) % 360 + 360) % 360;
    var dist = gs * p.t / 60, lat1 = 30.05, lon1 = 31.25;
    var lat2 = lat1 + dist * Math.cos(LAB.rad(track)) / 60, lon2 = lon1 + dist * Math.sin(LAB.rad(track)) / (60 * Math.cos(LAB.rad(lat1)));
    return {
      gs: gs, track: track, dist: dist, lat2: lat2, lon2: lon2, lat1: lat1, lon1: lon1,
      metrics: [LAB.m('السرعة الأرضية', 'Ground speed', gs, 'kt', 0), LAB.m('المسار', 'Track', track, '°', 0, 'info'),
        LAB.m('المسافة', 'Distance', dist, 'NM', 1), LAB.m('الموقع', 'Position', LAB.fmt(lat2, 2) + 'N ' + LAB.fmt(lon2, 2) + 'E', null, 0, 'ok'),
        LAB.m('خطأ 2° لمدة الرحلة', '2° error over the leg', dist * Math.sin(LAB.rad(2)), 'NM', 1, 'warn')]
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 620, 340);
    var g = LAB.geo(560, 280, { lat0: Math.min(o.lat1, o.lat2) - 0.6, lat1: Math.max(o.lat1, o.lat2) + 0.6, lon0: Math.min(o.lon1, o.lon2) - 0.6, lon1: Math.max(o.lon1, o.lon2) + 0.6 });
    for (var i = 0; i <= 6; i++) { S.line(30 + i * 93, 30, 30 + i * 93, 310, { color: '#15233a' }); S.line(30, 30 + i * 46, 590, 30 + i * 46, { color: '#15233a' }); }
    var a = g.xy(o.lat1, o.lon1), b = g.xy(o.lat2, o.lon2);
    S.arrow(30 + a[0], 30 + a[1], 30 + b[0], 30 + b[1], { color: '#43d9a3', w: 2.6, head: 9 });
    S.circle(30 + a[0], 30 + a[1], 4, { fill: '#4cc9f0' });
    S.circle(30 + b[0], 30 + b[1], 4, { fill: '#43d9a3' });
    S.text(30 + b[0] + 8, 30 + b[1] + 4, LAB.t('الموقع المحسوب', 'dead-reckoned position'), { size: 10.5, fill: '#43d9a3' });
    S.text(30 + a[0] + 8, 30 + a[1] + 4, LAB.t('البداية', 'start'), { size: 10.5, fill: '#4cc9f0' });
    S.text(320, 330, LAB.t('المسار على الخريطة، بدون أي تصحيح خارجي', 'the track on the map, with no outside fix'), { anchor: 'middle', size: 10.5, fill: '#68798f' });
  },
  takeaway: LAB.T('الحساب الميت بيعتمد على مدخلاتك بالكامل. أي خطأ في الاتجاه أو الريح بيكبر مع المسافة، علشان كده التصحيح بموقع حقيقي مطلوب.',
    'Dead reckoning depends entirely on your inputs. Any heading or wind error grows with distance, which is why a real fix is needed.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, navigation', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
