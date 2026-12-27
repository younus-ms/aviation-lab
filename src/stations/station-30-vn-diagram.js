/* ---- station-30-vn-diagram.js ----
   المحطة 30: مظروف V-n. حدود الهيكل وحدود الرفع مع بعض. */
LAB.define({
  num: 30, cat: 'stab',
  title: LAB.T('مظروف V-n', 'The V-n envelope'),
  sub: LAB.T('حدود الهيكل فوق، وحدود الانهيار تحت', 'structural limits above, the stall below'),
  idea: LAB.T('الطائرة مسموح لها بتحميل لحد +3.8g، وسرعة الانهيار بتحدد الحد الأدنى. النقطة اللي بينهم هي المظروف.',
    'The aircraft is cleared to +3.8g, and stall speed sets the lower edge. The space between them is the envelope.'),
  fact: LAB.T('خط الانهيار `n = ½ρV²S·C_Lmax/W`، وسرعة الركن `V_A = √(2·n_lim·W/(ρ·S·C_Lmax))` — فوقها بتقدر توصل الحد الهيكلي قبل الانهيار.',
    'The stall line is `n = ½ρV²S·C_Lmax/W`, and corner speed `V_A = √(2·n_lim·W/(ρ·S·C_Lmax))` — above it you can reach the structural limit before the stall.'),
  formula: 'n = ½ρV²S·C_Lmax / W        V_A = √(2·n_lim·W/(ρ·S·C_Lmax))',
  params: [LAB.pv('m', 'الكتلة', 'Mass', 'kg', 700, 1400, 10, 900), LAB.pv('cl', 'C_Lmax', 'C_Lmax', '', 1.2, 1.8, 0.05, 1.45),
    LAB.pv('v', 'السرعة', 'Speed', 'kt', 30, 220, 2, 120), LAB.pv('n', 'التحميل', 'Load factor', 'g', -2, 5, 0.1, 1)],
  compute: function (p) {
    var W = p.m * LAB.C.g, S = 28, rho = 1.225, nlim = 3.8, nneg = -1.5;
    function nstall(v) { return 0.5 * rho * Math.pow(v * LAB.C.kt, 2) * S * p.cl / W; }
    var pts = [], VA = Math.sqrt(2 * nlim * W / (rho * S * p.cl)) / LAB.C.kt;
    for (var v = 30; v <= VA; v += 2) pts.push([v, nstall(v)]);
    pts.push([VA, nlim]); pts.push([220, nlim]);
    var env = [[30, nstall(30)]].concat(pts).concat([[220, nneg], [Math.sqrt(2 * Math.abs(nneg) * W / (rho * S * p.cl)) / LAB.C.kt, nneg]]);
    var nNow = nstall(p.v), inside = p.n <= nlim && p.n >= nneg && p.n <= nNow;
    return {
      metrics: [LAB.m('سرعة الركن V_A', 'Corner speed V_A', VA, 'kt', 0, 'info'), LAB.m('الحد الموجب', 'Positive limit', nlim, 'g', 1),
        LAB.m('الحد السالب', 'Negative limit', nneg, 'g', 1), LAB.m('n عند السرعة', 'n available', nNow, 'g', 2),
        LAB.m('الحالة', 'State', LAB.t(inside ? 'داخل المظروف' : 'خارج المظروف', inside ? 'inside' : 'outside'), null, 0, inside ? 'ok' : 'bad')],
      chart: { x: LAB.ax('السرعة', 'Speed', 'kt', 30, 220), y: LAB.ax('التحميل n', 'Load factor n', 'g', -2, 4.5),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('حد الانهيار', 'stall limit') },
          { pts: [[30, nlim], [220, nlim]], color: '#ef6461', dash: '6 4', name: LAB.T('حد الهيكل', 'structural limit') },
          { pts: [[30, nneg], [220, nneg]], color: '#f79d65', dash: '6 4' }],
        marks: [{ x: p.v, y: p.n, label: LAB.T('الحالة', 'here'), color: inside ? '#f7b955' : '#ef6461' }] }
    };
  },
  takeaway: LAB.T('فوق V_A الانهيار مش هو اللي بيحمي الهيكل: الحد الهيكلي هو اللي بيوصل الأول. علشان كده المناورة العنيفة عند سرعة عالية أخطر من الانهيار.',
    'Above V_A the stall no longer protects the structure: the structural limit arrives first. That is why a hard manoeuvre at high speed is more dangerous than a stall.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, load factors', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
