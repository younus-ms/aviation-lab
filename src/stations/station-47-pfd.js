/* ---- station-47-pfd.js ----
   المحطة 47: شاشة PFD. كل حاجة على شاشة واحدة: سرعة وارتفاع واتجاه ووضع. */
LAB.define({
  num: 47, cat: 'inst',
  title: LAB.T('شاشة PFD', 'The primary flight display'),
  sub: LAB.T('سرعة وارتفاع واتجاه في نظرة واحدة', 'speed, altitude and heading in one look'),
  idea: LAB.T('غيّر السرعة أو الارتفاع أو البنك: الشاشة بتحرّك الأشرطة والأفق. الـFMA فوق بيقول مين اللي بيطير.',
    'Change speed, altitude or bank: the tapes and horizon move. The FMA on top says who is flying.'),
  fact: LAB.T('شاشة PFD بتجمع بيانات ADIRU وأنظمة البيتوت-ستاتيك. الـFMA (Flight Mode Annunciator) بيعرض الوضع النشط: AP وAT وALT.',
    'The PFD merges ADIRU and pitot-static data. The flight mode annunciator shows the active modes: AP, AT and ALT.'),
  formula: 'PFD = ADIRU + pitot-static + FMS + radio altitude',
  params: [LAB.pv('spd', 'السرعة', 'Speed', 'kt', 80, 340, 2, 250), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 41000, 500, 24000),
    LAB.pv('hdg', 'الاتجاه', 'Heading', '°', 0, 359, 1, 275), LAB.pv('pitch', 'الميل', 'Pitch', '°', -15, 20, 0.5, 3),
    LAB.pv('bank', 'البنك', 'Bank', '°', -35, 35, 1, 12)],
  compute: function (p) {
    var mach = p.spd * LAB.C.kt / LAB.isa(p.alt).a;
    return {
      metrics: [LAB.m('Mach', 'Mach', mach, null, 3), LAB.m('السرعة الحقيقية', 'True airspeed', p.spd / Math.sqrt(LAB.isa(p.alt).rho / 1.225), 'kt', 0),
        LAB.m('معدّل الدوران', 'Turn rate', 1091 * Math.tan(LAB.rad(p.bank)) / Math.max(60, p.spd), '°/s', 1),
        LAB.m('الوضع', 'Mode', 'AP1 ALT', null, 0, 'ok'), LAB.m('البنك', 'Bank', p.bank, '°', 0)],
      note: LAB.T('الأشرطة بتتحرك مع القيم، والـFMA بيقول AP1 وALT — الطائرة في وضع تثبيت الارتفاع.', 'The tapes follow the values, and the FMA reads AP1 and ALT — the aircraft is holding altitude.')
    };
  },
  draw: function (host, p, o) {
    LAB.pfd(host, { w: 560, h: 340, spd: p.spd, alt: p.alt, hdg: p.hdg, pitch: p.pitch, bank: p.bank, fma: ['AP1', 'ALT', 'AT'] });
  },
  takeaway: LAB.T('الشاشة الزجاجية مش بتحسّن الطيران لوحدها: هي بتجمع نفس البيانات في مكان واحد، والطيّار لازم يعرف مصدر كل رقم.',
    'A glass cockpit does not improve flying by itself: it gathers the same data in one place, and the pilot still has to know where each number comes from.'),
  sources: [{ label: 'FAA — Instrument Flying Handbook, electronic displays', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/instrument_flying_handbook' }]
});
