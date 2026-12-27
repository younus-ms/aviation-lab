/* ---- station-100-safety-performance.js ----
   المحطة 100: أداء السلامة. معدّل الحوادث لكل مليون رحلة. */
LAB.define({
  num: 100, cat: 'hf',
  title: LAB.T('أداء السلامة بالأرقام', 'Safety performance in numbers'),
  sub: LAB.T('معدّل لكل مليون قطاع، مش إحساس', 'a rate per million sectors, not a feeling'),
  idea: LAB.T('الطيران آمن إحصائيًا، لكن «آمن» رقم بيتقاس: حوادث لكل مليون قطاع. غيّر المعدل والحجم وشوف الاحتمال.',
    'Aviation is statistically safe, but safe is a measured rate: accidents per million sectors. Change the rate and the volume and see the probability.'),
  fact: LAB.T('المعدّل العالمي في العقد الأخير حوالي حادثة لكل 2–3 مليون قطاع (وفيات). احتمال حادثة في رحلة واحدة = المعدّل/مليون.',
    'The global rate over the last decade is about one fatal accident per 2–3 million sectors. The probability on one flight is the rate per million.'),
  formula: 'P(accident on one flight) = rate / 1,000,000        P(at least one in n) = 1 − (1−p)^n',
  params: [LAB.pv('rate', 'المعدّل', 'Rate per million sectors', '', 0.1, 2, 0.05, 0.4), LAB.pv('flights', 'عدد الرحلات', 'Flights', '', 1, 100, 1, 10)],
  compute: function (p) {
    var per = p.rate / 1e6, atLeast = 1 - Math.pow(1 - per, p.flights);
    var pts = []; for (var n = 1; n <= 100; n += 1) pts.push([n, (1 - Math.pow(1 - per, n)) * 1e4]);
    return {
      metrics: [LAB.m('لكل رحلة', 'Per flight', per * 1e6, '×10⁻⁶', 2), LAB.m('لكل 10 رحلات', 'Over 10 flights', (1 - Math.pow(1 - per, 10)) * 100, '%', 4),
        LAB.m('لكل 100 رحلة', 'Over 100 flights', (1 - Math.pow(1 - per, 100)) * 100, '%', 3),
        LAB.m('الرحلات', 'Flights', p.flights, null, 0), LAB.m('الاحتمال', 'Probability', atLeast * 100, '%', 4, 'ok')],
      chart: { x: LAB.ax('عدد الرحلات', 'Flights', '', 1, 100), y: LAB.ax('الاحتمال', 'Probability', '×10⁻⁴', 0, Math.max.apply(null, pts.map(function (x) { return x[1]; })) * 1.1),
        series: [{ pts: pts, color: '#43d9a3', w: 2.6, name: LAB.T('الاحتمال مع الرحلات', 'probability against flights') }],
        marks: [{ x: p.flights, y: atLeast * 1e4, label: LAB.T('الحالة', 'here') }] }
    };
  },
  takeaway: LAB.T('الأمان رقم مش شعور: بيتقاس بمعدّل، وبيتحسّن بالتقارير والتحقيق والتصميم. الرقم اللي بيتحسّن من غير بيانات مش رقم.',
    'Safety is a measured rate, not a feeling: improved by reporting, investigation and design. A number that improves without data is not a number.'),
  simplified: LAB.T('معدّل تمثيلي من إحصاءات IATA/ICAO للعقد الأخير؛ الأرقام الدقيقة بتتغيّر سنويًا.', 'A representative rate from IATA/ICAO statistics of the last decade; exact figures change yearly.'),
  sources: [{ label: 'ICAO — Safety Report (annual)', url: 'https://www.icao.int/safety/Pages/Safety-Report.aspx' }]
});
