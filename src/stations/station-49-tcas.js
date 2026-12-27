/* ---- station-49-tcas.js ----
   المحطة 49: TCAS. وقت الوصول (TAU) هو اللي بيحدد التنبيه. */
LAB.define({
  num: 49, cat: 'inst',
  title: LAB.T('TCAS: وقت الوصول', 'TCAS: time to closest approach'),
  sub: LAB.T('TAU بيحدد: نصيحة ولا توجيه', 'TAU decides: advisory or resolution'),
  idea: LAB.T('قرّب الطائرتين: أول ما TAU ينزل تحت 40 ثانية بيطلع TA، وتحت 25 ثانية بيطلع RA بالتوجيه.',
    'Bring the aircraft closer: below 40 s TAU a traffic advisory appears, below 25 s a resolution advisory with a command.'),
  fact: LAB.T('`TAU = المسافة / سرعة التقارب`. التوجيه (RA) بيتطلب كمان فرق ارتفاع أقل من 850 قدم — لو الفرق كبير، مفيش تصادم.',
    '`TAU = range / closing speed`. A resolution advisory also needs vertical separation under 850 ft — a large height difference means no conflict.'),
  formula: 'TAU = range / closing speed        RA if TAU < 25 s and |Δh| < 850 ft',
  params: [LAB.pv('range', 'المسافة', 'Range', 'NM', 0.5, 12, 0.1, 4), LAB.pv('closing', 'سرعة التقارب', 'Closing speed', 'kt', 100, 900, 10, 420),
    LAB.pv('dz', 'فرق الارتفاع', 'Altitude difference', 'ft', -2000, 2000, 100, 300)],
  compute: function (p) {
    var tau = p.range / (p.closing / 3600), conflict = Math.abs(p.dz) < 850;
    var ra = tau < 25 && conflict, ta = tau < 40 && conflict;
    return {
      metrics: [LAB.m('TAU', 'TAU', tau, 's', 1, tau < 25 ? 'bad' : tau < 40 ? 'warn' : 'ok'),
        LAB.m('فرق الارتفاع', 'Vertical separation', Math.abs(p.dz), 'ft', 0, conflict ? 'warn' : 'ok'),
        LAB.m('التنبيه', 'Alert', LAB.t(ra ? 'RA' : ta ? 'TA' : 'لا شيء', ra ? 'RA' : ta ? 'TA' : 'none'), null, 0, ra ? 'bad' : ta ? 'warn' : 'ok'),
        LAB.m('التوجيه', 'Command', ra ? LAB.t(p.dz > 0 ? 'انزل' : 'اطلع', p.dz > 0 ? 'descend' : 'climb') : '—', null, 0)],
      note: LAB.T('RA بيتطلب تنفيذ فوري حتى لو مش متأكد — TCAS بيشتغل على بيانات ترانسپوندر دقيقة.', 'An RA is executed immediately even if unsure — TCAS works on transponder data that is precise.')
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 620, 340), cx = 180, cy = 170;
    var scale = 200 / 12, r = p.range * scale;
    S.circle(cx, cy, 8, { fill: '#43d9a3' });
    S.text(cx, cy + 26, LAB.t('طائرتك', 'your aircraft'), { anchor: 'middle', size: 10.5, fill: '#43d9a3' });
    var ix = cx + r, iy = cy - p.dz / 2000 * 60;
    S.circle(ix, iy, 7, { fill: o.metrics[2].value === 'RA' ? '#ef6461' : '#f7b955' });
    S.text(ix, iy - 14, LAB.t('الطائرة الأخرى', 'intruder'), { anchor: 'middle', size: 10.5, fill: '#f7b955' });
    S.line(cx, cy, ix, iy, { color: '#22344b', dash: '5 5' });
    S.text((cx + ix) / 2, (cy + iy) / 2 - 8, LAB.t('المسافة', 'range') + ' ' + LAB.fmt(p.range, 1) + ' NM', { anchor: 'middle', size: 10.5, fill: '#93a7bf' });
    S.circle(cx, cy, 25 * (p.closing / 3600) * scale, { color: '#ef6461', dash: '4 4' });
    S.text(cx, 320, LAB.t('الدائرة الحمراء = مسافة 25 ثانية', 'red circle = 25 s of range'), { anchor: 'middle', size: 10.5, fill: '#68798f' });
  },
  takeaway: LAB.T('TCAS بيقيس وقت، مش مسافة: نفس المسافة بسرعة تقارب عالية بتبقى خطر، وبطيئة بتبقى آمنة. التوجيه بيتنفّذ فورًا.',
    'TCAS measures time, not distance: the same range at high closing speed is a threat, at low speed it is not. The RA is flown immediately.'),
  sources: [{ label: 'FAA — Introduction to TCAS II (AIM 4-4-2)', url: 'https://www.faa.gov/air_traffic/publications/atpubs/aim_html/' }]
});
