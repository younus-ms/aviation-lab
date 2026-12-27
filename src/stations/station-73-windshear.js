/* ---- station-73-windshear.js ----
   المحطة 73: قص الريح. تغيّر مفاجئ في السرعة والاتجاه. */
LAB.define({
  num: 73, cat: 'wx',
  title: LAB.T('قص الريح والميكروبرست', 'Wind shear and the microburst'),
  sub: LAB.T('سرعة الهواء بتنزل فجأة، والارتفاع بيتبعه', 'airspeed drops suddenly, height follows'),
  idea: LAB.T('داخل ميكروبرست: الريح الأمامية بتتحوّل خلفية. السرعة المعروضة بتنزل، ولو مصحّحتش فورًا الطائرة بتنزل.',
    'Inside a microburst the headwind turns to tailwind. Indicated speed falls, and without an immediate correction the aircraft sinks.'),
  fact: LAB.T('تغيّر الريح 30 عقدة على مسافة قصيرة = فقد سرعة 30 عقدة. الطائرة بتحتاج وقت للتعويض، والارتفاع المفقود `Δh = V·t` تقريبًا.',
    'A 30 kt wind change over a short distance is a 30 kt airspeed loss. The aircraft needs time to recover, and the height lost is roughly `Δh = V·t`.'),
  formula: 'ΔV = shear·Δt        Δh ≈ V_sink·t + ½·a·t²',
  params: [LAB.pv('shear', 'شدة قص الريح', 'Shear strength', 'kt', 10, 60, 1, 30), LAB.pv('v', 'السرعة الابتدائية', 'Initial speed', 'kt', 110, 180, 2, 140),
    LAB.pv('agl', 'الارتفاع', 'Height', 'ft', 100, 2000, 50, 600)],
  compute: function (p) {
    var V2 = p.v - p.shear, loss = p.shear, t = 6, sink = 700, dh = sink * t / 60;
    return {
      metrics: [LAB.m('فقد السرعة', 'Airspeed loss', loss, 'kt', 0, 'bad'), LAB.m('السرعة بعد', 'Speed after', V2, 'kt', 0, V2 < 130 ? 'bad' : 'warn'),
        LAB.m('الارتفاع المفقود', 'Height lost', dh, 'ft', 0, 'bad'), LAB.m('الهامش', 'Margin above stall', V2 - 100, 'kt', 0, V2 - 100 < 20 ? 'bad' : 'ok'),
        LAB.m('التصحيح', 'Correction', LAB.t('دفع كامل + رفع', 'full power + pitch up'), null, 0, 'info')],
      note: LAB.T('التصحيح الفوري هو الفرق بين الخروج والاصطدام: الدفع أولًا ثم ضبط الميل حسب سرعة الانهيار.', 'Immediate correction is the difference between recovery and impact: power first, then pitch for stall speed.')
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 640, 300), x0 = 40, y0 = 60;
    S.rect(x0, 240, 560, 40, { fill: '#22344b' });
    S.text(x0 + 8, 264, LAB.t('مدرج', 'runway'), { size: 10, fill: '#8ea3bb' });
    var gx = x0 + 300;
    S.path('M' + gx + ' 240 q-40 -70 -10 -120 q30 -40 10 -80', { color: '#ef6461', w: 2, dash: '5 5' });
    S.arrow(gx, 120, gx - 70, 200, { color: '#ef6461', w: 2.4, head: 8 });
    S.arrow(gx, 120, gx + 70, 200, { color: '#ef6461', w: 2.4, head: 8 });
    S.text(gx, 100, LAB.t('ميكروبرست', 'microburst'), { anchor: 'middle', size: 11, fill: '#ef6461' });
    var ax = x0 + 140, ay = 240 - p.agl * 0.12;
    S.path('M' + ax + ' ' + ay + ' l60 0 l-12 8 l12 -8 l-12 -8', { color: '#43d9a3', w: 2.4 });
    S.text(ax, ay - 12, LAB.fmt(p.v, 0) + ' kt → ' + LAB.fmt(p.v - p.shear, 0) + ' kt', { size: 10.5, fill: '#43d9a3', mono: 1 });
    S.text(320, 292, LAB.t('الريح الأمامية بتتحوّل خلفية بعد الميكروبرست', 'headwind becomes tailwind past the microburst'), { anchor: 'middle', size: 10.5, fill: '#68798f' });
  },
  takeaway: LAB.T('قص الريح مش ريح قوية: هو تغيّر سريع. الطائرة بتفقد سرعة هوائية في ثواني، والارتفاع بيتبعه لو التصحيح اتأخر.',
    'Wind shear is not strong wind: it is fast change. The aircraft loses airspeed in seconds, and height follows if the correction waits.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, wind shear', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
