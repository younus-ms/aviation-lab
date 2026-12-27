/* ---- station-56-variation-route.js ----
   المحطة 56: الانحراف الأرضي على طول الطريق. الرقم مش ثابت. */
LAB.define({
  num: 56, cat: 'nav',
  title: LAB.T('الانحراف الأرضي على الطريق', 'Variation along the route'),
  sub: LAB.T('الشمال المغناطيسي بيتحرّك مع الطول', 'magnetic north moves with longitude'),
  idea: LAB.T('على رحلة طويلة الانحراف بيتغيّر من غرب لشرق. لو استخدمت رقم البداية بس، الاتجاه بيغلط في آخر الطريق.',
    'On a long route the variation swings from west to east. Using the departure value alone puts the heading wrong by the end.'),
  fact: LAB.T('خطوط التساوي (isogons) بتربط نقاط نفس الانحراف، والتغيّر مع الطول عادة 1–2° لكل 10 درجات في العروض الوسطى.',
    'Isogonic lines join points of equal variation, and the change with longitude is typically 1–2° per 10° at mid latitudes.'),
  formula: 'VAR(lon) = VAR0 + rate·(lon − lon0)        MH = TH − VAR',
  params: [LAB.pv('lon1', 'طول البداية', 'Start longitude', '°', -60, 60, 1, -10), LAB.pv('lon2', 'طول النهاية', 'End longitude', '°', -60, 60, 1, 40),
    LAB.pv('var0', 'الانحراف عند البداية', 'Variation at start', '°', -15, 15, 1, -6), LAB.pv('rate', 'التغيّر لكل 10° طول', 'Change per 10° longitude', '°', 0.5, 3, 0.1, 1.2),
    LAB.pv('th', 'المسار الحقيقي', 'True course', '°', 0, 359, 1, 90)],
  compute: function (p) {
    var v1 = p.var0, v2 = p.var0 + p.rate * (p.lon2 - p.lon1) / 10, mid = (v1 + v2) / 2, err = (v2 - v1) / 2;
    var pts = []; for (var l = p.lon1; l <= p.lon2; l += 1) pts.push([l, p.var0 + p.rate * (l - p.lon1) / 10]);
    return {
      metrics: [LAB.m('الانحراف عند البداية', 'Variation at start', v1, '°', 1), LAB.m('الانحراف عند النهاية', 'Variation at end', v2, '°', 1, 'warn'),
        LAB.m('التغيّر', 'Change', v2 - v1, '°', 1), LAB.m('الخطأ لو استخدمت البداية', 'Error using the start value', Math.abs(err), '°', 1, Math.abs(err) > 3 ? 'bad' : 'ok'),
        LAB.m('الاتجاه المغناطيسي (متوسط)', 'Magnetic heading (mid-route)', ((p.th - mid) % 360 + 360) % 360, '°', 0, 'info')],
      chart: { x: LAB.ax('الطول', 'Longitude', '°', p.lon1, p.lon2), y: LAB.ax('الانحراف', 'Variation', '°', Math.min(v1, v2) - 2, Math.max(v1, v2) + 2),
        series: [{ pts: pts, color: '#f7b955', w: 2.6, name: LAB.T('الانحراف مع الطول', 'variation with longitude') }],
        hlines: [{ y: 0, color: '#2b4058' }] }
    };
  },
  takeaway: LAB.T('الانحراف الأرضي بيتغيّر مع المكان، والتحرّف المعدني مع اتجاه الطائرة. علشان كده التصحيح بيتم عند كل نقطة تحوّل مش مرة واحدة.',
    'Variation changes with place and deviation with aircraft heading. That is why the correction is applied at each turning point, not once.'),
  simplified: LAB.T('تغيّر خطّي مع الطول؛ الخرائط الحقيقية بتعطي isogons منحنية وقيمًا لكل منطقة.', 'A linear change with longitude; real charts give curved isogons and area values.'),
  sources: [{ label: 'FAA — Pilot’s Handbook of Aeronautical Knowledge, magnetism', url: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak' }]
});
