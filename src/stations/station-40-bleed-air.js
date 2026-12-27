/* ---- station-40-bleed-air.js ----
   المحطة 40: هواء التغذية. التكييف وموانع التجمّد بياخدوا من دفع المحرّك. */
LAB.define({
  num: 40, cat: 'sys',
  title: LAB.T('هواء التغذية وتكلفته', 'Bleed air and what it costs'),
  sub: LAB.T('التكييف مش مجاني: بياخد من الدفع', 'air conditioning is not free: it takes thrust'),
  idea: LAB.T('كل ما تفتح باك تكييف أو موانع تجمّد، بتاخد هواء من ضاغط المحرّك، والدفع بينزل. شوف الفرق على ارتفاع عالي.',
    'Every pack or anti-ice valve takes air from the engine compressor, and thrust falls. See the difference at altitude.'),
  fact: LAB.T('سحب الهواء بيقلّل تدفّق الكتلة في المحرّك، فبينزل الدفع بنسبة 3–8% للباك الواحد حسب نوع المحرّك والارتفاع.',
    'Bleed extraction reduces core mass flow, cutting thrust by 3–8% per pack depending on engine and altitude.'),
  formula: 'T_net = T_clean·(1 − k_pack·n_pack − k_ice·ice)',
  params: [LAB.pv('t', 'الدفع النظيف', 'Clean thrust', 'kN', 20, 120, 1, 60), LAB.pv('packs', 'عدد الباكات', 'Packs', '', 0, 3, 1, 2),
    LAB.pv('ice', 'موانع التجمّد', 'Anti-ice', '', 0, 1, 1, 0), LAB.pv('alt', 'الارتفاع', 'Altitude', 'ft', 0, 41000, 500, 35000)],
  compute: function (p) {
    var sigma = LAB.isa(p.alt).rho / 1.225, clean = p.t * Math.pow(sigma, 0.75);
    var k = 0.05 + 0.03 * (1 - sigma), loss = k * p.packs + 0.04 * p.ice;
    var net = clean * (1 - loss), pts = [];
    for (var a = 0; a <= 41000; a += 1000) { var s2 = LAB.isa(a).rho / 1.225; pts.push([a, p.t * Math.pow(s2, 0.75) * (1 - (0.05 + 0.03 * (1 - s2)) * p.packs - 0.04 * p.ice)]); }
    return {
      metrics: [LAB.m('الدفع النظيف', 'Clean thrust', clean, 'kN', 1), LAB.m('الفقد', 'Loss', loss * 100, '%', 1, loss > 0.15 ? 'warn' : 'ok'),
        LAB.m('الدفع الصافي', 'Net thrust', net, 'kN', 1, 'ok'), LAB.m('الفقد في الميل', 'Climb penalty', loss * 100 * 0.8, '%', 1),
        LAB.m('استهلاك إضافي', 'Extra fuel', loss * 100 * 0.9, '%', 1)],
      chart: { x: LAB.ax('الارتفاع', 'Altitude', 'ft', 0, 41000), y: LAB.ax('الدفع الصافي', 'Net thrust', 'kN', 0, p.t * 1.05),
        series: [{ pts: pts, color: '#6ea8fe', w: 2.6, name: LAB.T('الدفع مع الباكات الحالية', 'thrust with these packs') }],
        marks: [{ x: p.alt, y: net, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('كل خدمة على الطائرة ليها ثمن في الدفع أو الوقود. الباك اللي بيفتح على ارتفاع عالي بيكلّف أكتر مما يتوقّع الطيّار.',
    'Every service on the aircraft costs thrust or fuel. A pack opened at high altitude costs more than the pilot expects.'),
  simplified: LAB.T('فقد خطي مع عدد الباكات ويزيد مع الارتفاع؛ منحنيات الشركة المصنّعة هي المرجع الدقيق.', 'A linear loss with pack count that grows with altitude; the manufacturer’s charts are the precise reference.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, air systems', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
