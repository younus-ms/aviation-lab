/* ---- station-52-vor-dme.js ----
   المحطة 52: VOR وDME. الشعاع بيحدد الخط، والمسافة بتحدد المكان. */
LAB.define({
  num: 52, cat: 'nav',
  title: LAB.T('VOR وDME: شعاع ومسافة', 'VOR and DME: radial and range'),
  sub: LAB.T('الشعاع خط، والمسافة دايرة', 'the radial is a line, the range is a circle'),
  idea: LAB.T('اختار شعاع 090: الطائرة على الخط ده. الـCDI بيقول بعيد عنه كام، والـDME بيقول المسافة من المحطة.',
    'Select radial 090 and the aircraft is on that line. The CDI says how far off it is, and DME gives the distance from the station.'),
  fact: LAB.T('انحراف الـCDI = خطأ الزاوية × 2° لكل نقطة (full scale 10°). والـDME بيقيس مسافة مائلة، فالمسافة الأرضية `√(DME² − h²)`.',
    'CDI deflection is the angular error at 2° per dot (10° full scale). DME measures slant range, so ground distance is `√(DME² − h²)`.'),
  formula: 'CDI dots = Δθ/2        ground distance = √(DME² − h²)',
  params: [LAB.pv('rad', 'الشعاع المختار', 'Selected radial', '°', 0, 359, 1, 90), LAB.pv('brg', 'اتجاه الطائرة من المحطة', 'Bearing from station', '°', 0, 359, 1, 96),
    LAB.pv('dme', 'قراءة DME', 'DME range', 'NM', 5, 120, 1, 30), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 30000, 500, 8000)],
  compute: function (p) {
    var err = ((p.brg - p.rad + 540) % 360) - 180, dots = err / 2;
    var h = p.alt / 6076.12, gd = Math.sqrt(Math.max(0, p.dme * p.dme - h * h));
    var toFrom = Math.abs(err) > 90 ? 'FROM' : 'TO';
    return {
      metrics: [LAB.m('خطأ الزاوية', 'Angular error', err, '°', 1, Math.abs(err) > 10 ? 'bad' : 'ok'),
        LAB.m('انحراف CDI', 'CDI deflection', dots, 'dots', 1, Math.abs(dots) > 2 ? 'warn' : 'ok'),
        LAB.m('TO/FROM', 'TO/FROM', toFrom, null, 0, 'info'), LAB.m('المسافة الأرضية', 'Ground distance', gd, 'NM', 1),
        LAB.m('فرق الميل', 'Slant difference', p.dme - gd, 'NM', 2)],
      draw: null,
      note: LAB.T('لما تكون على الشعاع بالظبط، الـCDI في النص ومكتوب TO أو FROM حسب اتجاه الطيران.', 'On the radial the CDI centres, and TO or FROM follows the direction of flight.')
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 420, 400), cx = 210, cy = 200, R = 160;
    S.circle(cx, cy, R, { color: '#22344b' });
    for (var d = 0; d < 360; d += 30) {
      var a = LAB.rad(d - 90);
      S.line(cx + (R - 8) * Math.cos(a), cy + (R - 8) * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), { color: '#2b4058' });
      S.text(cx + (R + 14) * Math.cos(a), cy + (R + 14) * Math.sin(a) + 4, String(d), { anchor: 'middle', size: 9.5, fill: '#7d90a8', mono: 1 });
    }
    var ra = LAB.rad(p.rad - 90), ba = LAB.rad(p.brg - 90);
    S.line(cx, cy, cx + R * Math.cos(ra), cy + R * Math.sin(ra), { color: '#4cc9f0', w: 2.4 });
    S.text(cx + (R + 24) * Math.cos(ra), cy + (R + 24) * Math.sin(ra), LAB.t('الشعاع', 'radial') + ' ' + p.rad, { anchor: 'middle', size: 10.5, fill: '#4cc9f0' });
    var px = cx + Math.min(R, p.dme * 3) * Math.cos(ba), py = cy + Math.min(R, p.dme * 3) * Math.sin(ba);
    S.circle(px, py, 5, { fill: '#f7b955' });
    S.text(px + 9, py + 4, LAB.t('الطائرة', 'aircraft'), { size: 10.5, fill: '#f7b955' });
    S.circle(cx, cy, 4, { fill: '#43d9a3' });
    S.text(cx, cy - 10, 'VOR/DME', { anchor: 'middle', size: 9.5, fill: '#43d9a3', mono: 1 });
  },
  takeaway: LAB.T('VOR بيديك خط، والـDME بيديك دايرة. تقاطعهم هو موقعك. والـCDI بيقيس زاوية مش مسافة، فكل ما تبعد عن المحطة نفس الانحراف بيمثل مسافة أكبر.',
    'VOR gives a line and DME a circle; their crossing is your position. The CDI measures angle not distance, so the same deflection is a wider offset far from the station.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, VOR', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
