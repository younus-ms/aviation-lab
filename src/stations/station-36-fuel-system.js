/* ---- station-36-fuel-system.js ----
   المحطة 36: نظام الوقود. الخزانات بتتسلسل، والاختلال بيقلق. */
LAB.define({
  num: 36, cat: 'sys',
  title: LAB.T('نظام الوقود واختلال الخزانات', 'The fuel system and tank imbalance'),
  sub: LAB.T('الاستهلاك لازم يفضل متوازن', 'burn has to stay balanced'),
  idea: LAB.T('لو خزان بيغذي أكتر من التاني، الطائرة بتميل. شوف كام دقيقة قبل ما الاختلال يوصل الحد.',
    'If one tank feeds more than the other the aircraft leans. See how many minutes until the imbalance hits the limit.'),
  fact: LAB.T('الاستهلاك `dm/dt = flow`، والاختلال `Δm = (f_L − f_R)·t`. الحد المسموح عادة نسبة من سعة الخزان، والتحويل بين الخزانات هو الحل.',
    'Burn is `dm/dt = flow`, so imbalance `Δm = (f_L − f_R)·t`. The limit is usually a share of tank capacity, and crossfeed is the fix.'),
  formula: 'Δm = (f_L − f_R)·t        t_limit = Δm_max / |f_L − f_R|',
  params: [LAB.pv('fl', 'استهلاك يسار', 'Left flow', 'kg/h', 200, 900, 10, 420), LAB.pv('fr', 'استهلاك يمين', 'Right flow', 'kg/h', 200, 900, 10, 400),
    LAB.pv('cap', 'سعة الخزان', 'Tank capacity', 'kg', 600, 2000, 50, 1200), LAB.pv('lim', 'حد الاختلال', 'Imbalance limit', '%', 2, 15, 0.5, 8)],
  compute: function (p) {
    var diff = Math.abs(p.fl - p.fr), limKg = p.cap * p.lim / 100, t = diff < 1 ? Infinity : limKg / diff * 60;
    var pts = [], l = p.cap * 0.9, r = p.cap * 0.9;
    for (var m = 0; m <= 180; m += 2) { pts.push([m, Math.abs((l - p.fl * m / 60) - (r - p.fr * m / 60))]); }
    return {
      metrics: [LAB.m('فرق الاستهلاك', 'Flow difference', diff, 'kg/h', 0, diff > 40 ? 'warn' : 'ok'),
        LAB.m('حد الاختلال', 'Imbalance limit', limKg, 'kg', 0), LAB.m('الزمن للحد', 'Time to limit', isFinite(t) ? t : 0, 'min', 0, t < 45 ? 'bad' : 'ok'),
        LAB.m('الاختلال بعد ساعة', 'Imbalance after 1 h', diff, 'kg', 0), LAB.m('حالة النظام', 'System state', LAB.t(isFinite(t) && t < 60 ? 'محتاج تحويل' : 'متوازن', isFinite(t) && t < 60 ? 'crossfeed needed' : 'balanced'), null, 0, isFinite(t) && t < 60 ? 'warn' : 'ok')],
      chart: { x: LAB.ax('الزمن', 'Time', 'min', 0, 180), y: LAB.ax('الاختلال', 'Imbalance', 'kg', 0, Math.max(limKg * 1.6, 40)),
        series: [{ pts: pts, color: '#f7b955', w: 2.6, name: LAB.T('الاختلال مع الزمن', 'imbalance over time') }],
        hlines: [{ y: limKg, label: LAB.T('الحد', 'limit'), color: '#ef6461' }] }
    };
  },
  takeaway: LAB.T('اختلال الوقود مش مشكلة جمالية: بيغيّر الوزن على الجناحين وبيأثر على التحكّم. التحويل بين الخزانات إجراء مش اختيار.',
    'Fuel imbalance is not cosmetic: it shifts weight across the wings and affects control. Crossfeeding is a procedure, not a choice.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, fuel systems', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
