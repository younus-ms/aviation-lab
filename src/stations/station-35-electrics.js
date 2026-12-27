/* ---- station-35-electrics.js ----
   المحطة 35: الكهرباء. حمل الباص مقابل سعة المولّد، والبطارية لو المولّدات وقعت. */
LAB.define({
  num: 35, cat: 'sys',
  title: LAB.T('الكهرباء: الحمل والمولّدات', 'Electrics: load and generators'),
  sub: LAB.T('كل جهاز بياخد أمبير، والمولّد عنده سقف', 'every unit draws amps, the generator has a ceiling'),
  idea: LAB.T('شغّل موانع التجمّد والإضاءة: الحمل بيقرب من سعة المولّد. لو زاد، الباص بيقطع الحمل غير الأساسي.',
    'Switch on anti-ice and lights: the load nears generator capacity. Above it, the bus sheds non-essential load.'),
  fact: LAB.T('القدرة `P = V·I` (24 V DC نموذجي)، والبطارية بتدّي `t = (Ah·V·η)/P`. المولّدات بتتقاسم الحمل، وفشل واحد بيحوّل الحمل كله للتاني.',
    'Power is `P = V·I` (24 V DC typically), and a battery gives `t = (Ah·V·η)/P`. Generators share the load, and one failure dumps it all on the other.'),
  formula: 'P = V·I        t_battery = Ah·V·η / P_load',
  params: [LAB.pv('av', 'الأفينيونكس', 'Avionics', 'A', 2, 40, 1, 14), LAB.pv('lt', 'الإضاءة', 'Lighting', 'A', 0, 30, 1, 8),
    LAB.pv('ai', 'موانع التجمّد', 'Anti-ice', 'A', 0, 60, 1, 0), LAB.pv('gen', 'سعة المولّد', 'Generator capacity', 'A', 40, 200, 5, 100),
    LAB.pv('ah', 'سعة البطارية', 'Battery capacity', 'Ah', 10, 60, 1, 24)],
  compute: function (p) {
    var base = 6, total = p.av + p.lt + p.ai + base, V = 24, margin = p.gen - total;
    var tb = p.ah * V * 0.8 / Math.max(1, total * V) * 60;
    var cats = [{ label: { ar: 'أساسي', en: 'essential' }, val: base, color: '#7d90a8' }, { label: { ar: 'أفينيونكس', en: 'avionics' }, val: p.av, color: '#4cc9f0' },
      { label: { ar: 'إضاءة', en: 'lights' }, val: p.lt, color: '#f7b955' }, { label: { ar: 'تجمّد', en: 'anti-ice' }, val: p.ai, color: '#ef6461' }];
    return {
      metrics: [LAB.m('الحمل الكلي', 'Total load', total, 'A', 0), LAB.m('القدرة', 'Power', total * V / 1000, 'kW', 2),
        LAB.m('الهامش', 'Margin', margin, 'A', 0, margin < 10 ? 'bad' : 'ok'), LAB.m('نسبة التحميل', 'Load factor', total / p.gen * 100, '%', 0, total > p.gen ? 'bad' : 'ok'),
        LAB.m('زمن البطارية', 'Battery endurance', tb, 'min', 0, tb < 30 ? 'bad' : 'ok')],
      chart: { kind: 'bars', w: 620, h: 300, cats: cats, unit: 'A' },
      note: total > p.gen ? LAB.T('الحمل أكبر من سعة المولّد: لازم تخفيف حمل أو مولّد تاني.', 'Load exceeds generator capacity: shed load or bring the second generator on line.') : null
    };
  },
  takeaway: LAB.T('الكهرباء مش «شغّل بس»: كل جهاز بياخد من سعة محدودة، والبطارية عمرها دقايق مش ساعات. الأولويات بتتحدد قبل الطيران.',
    'Electrics are not just “switch it on”: every unit draws from a fixed capacity, and the battery lasts minutes not hours. Priorities are decided before flight.'),
  sources: [{ label: 'FAA — Aviation Maintenance Technician Handbook, electrical systems', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation' }]
});
