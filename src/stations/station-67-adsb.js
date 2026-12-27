/* ---- station-67-adsb.js ----
   المحطة 67: ADS-B. الموقع بيتشفر بـCPR في 17 بت. */
LAB.define({
  num: 67, cat: 'atc',
  title: LAB.T('ADS-B وتشفير الموقع', 'ADS-B and position encoding'),
  sub: LAB.T('CPR: دقة 5 أمتار في 17 بت', 'CPR: 5-metre resolution in 17 bits'),
  idea: LAB.T('الرسالة 112 بت بس، والموقع بيتشفر بطريقة نسبية (CPR) بتدّي دقة عالية في مساحة صغيرة.',
    'The message is only 112 bits, and position is coded relatively (CPR), giving high resolution over a small area.'),
  fact: LAB.T('CPR بيقسم الأرض لزنطات: خط العرض `360/2^17 = 0.00275°` (حوالي 305 م)، والدقة النهائية 5.1 م. التحديث مرتين في الثانية.',
    'CPR divides the globe into zones: latitude zone `360/2^17 = 0.00275°` (about 305 m), final resolution 5.1 m, updated twice a second.'),
  formula: 'zone = 360/2^17 = 0.00275°        resolution = zone/2^? → 5.1 m',
  params: [LAB.pv('lat', 'خط العرض', 'Latitude', '°', -80, 80, 1, 30), LAB.pv('rate', 'معدّل التحديث', 'Update rate', 'Hz', 1, 4, 0.5, 2),
    LAB.pv('gs', 'السرعة الأرضية', 'Ground speed', 'kt', 100, 600, 10, 450)],
  compute: function (p) {
    var zone = 360 / Math.pow(2, 17), nl = Math.floor(2 * Math.PI / Math.acos(1 - (1 - Math.cos(Math.PI / 30)) / Math.pow(Math.cos(LAB.rad(p.lat)), 2)));
    var res = 5.1, step = p.gs * LAB.C.kt / p.rate, latency = 0.5;
    return {
      metrics: [LAB.m('زمنطة خط العرض', 'Latitude zone', zone, '°', 5), LAB.m('عدد زونات الطول', 'Longitude zones NL', nl, null, 0),
        LAB.m('الدقة', 'Resolution', res, 'm', 1), LAB.m('المسافة بين تحديثين', 'Distance per update', step, 'm', 0),
        LAB.m('خطأ التأخير', 'Latency error', p.gs * LAB.C.kt * latency, 'm', 0, 'warn')],
      chart: { kind: 'bars', w: 600, h: 280, unit: 'm',
        cats: [{ label: { ar: 'الدقة', en: 'resolution' }, val: 5.1, color: '#43d9a3' }, { label: { ar: 'بين تحديثين', en: 'per update' }, val: step, color: '#4cc9f0' }, { label: { ar: 'تأخير 0.5s', en: '0.5 s latency' }, val: p.gs * LAB.C.kt * latency, color: '#ef6461' }] }
    };
  },
  takeaway: LAB.T('ADS-B دقيق في المكان لكنه متأخر في الزمن. الفرق بين دقة التشفير وخطأ التأخير هو اللي بيهم في الفصل.',
    'ADS-B is precise in space but delayed in time. The gap between encoding accuracy and latency error is what matters for separation.'),
  sources: [{ label: 'RTCA DO-260B / ICAO Doc 9924 (ADS-B)', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=9924' }]
});
