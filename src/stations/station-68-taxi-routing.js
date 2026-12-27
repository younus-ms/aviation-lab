/* ---- station-68-taxi-routing.js ----
   المحطة 68: التاكسي على الأرض. أقصر مسار مش دايمًا الأسرع. */
LAB.define({
  num: 68, cat: 'atc',
  title: LAB.T('التاكسي وأقصر مسار', 'Taxi routing and the shortest path'),
  sub: LAB.T('مسار على شبكة ممرات، مش خط مستقيم', 'a path on a taxiway network, not a straight line'),
  idea: LAB.T('اختار بوابة: المسار بيتحسب على شبكة الممرات، وممكن يكون أطول في المسافة لكن أسرع في الزمن.',
    'Pick a gate: the route runs on the taxiway network, and the shorter distance is not always the faster route.'),
  fact: LAB.T('أقصر مسار على رسم بياني = مجموع أوزان الحواف (خوارزمية ديكسترا). الزمن = المسافة/سرعة التاكسي + انتظار التقاطعات.',
    'Shortest path on a graph = sum of edge weights (Dijkstra). Time = distance/taxi speed plus crossing waits.'),
  formula: 'path = argmin Σ w(edge)        t = d/v + waits',
  params: [LAB.sel('gate', 'البوابة', 'Gate', [['A', 'A1', 'A1'], ['B', 'B2', 'B2'], ['C', 'C3', 'C3']]),
    LAB.pv('v', 'سرعة التاكسي', 'Taxi speed', 'kt', 8, 25, 1, 15)],
  compute: function (p) {
    var N = { R: [0, 0], N1: [200, 0], N2: [400, 0], N3: [600, 0], A1: [200, 140], B2: [400, 160], C3: [600, 140], T1: [300, 80], T2: [500, 80] };
    var E = [['R', 'N1', 200], ['N1', 'N2', 200], ['N2', 'N3', 200], ['N1', 'A1', 140], ['N2', 'B2', 160], ['N3', 'C3', 140], ['N1', 'T1', 128], ['T1', 'N2', 128], ['N2', 'T2', 128], ['T2', 'N3', 128]];
    var adj = {}; Object.keys(N).forEach(function (k) { adj[k] = []; });
    E.forEach(function (e) { adj[e[0]].push([e[1], e[2]]); adj[e[1]].push([e[0], e[2]]); });
    var dist = {}, prev = {}, seen = {}; Object.keys(N).forEach(function (k) { dist[k] = Infinity; });
    dist.R = 0;
    for (var i = 0; i < 20; i++) {
      var u = null, best = Infinity;
      Object.keys(dist).forEach(function (k) { if (!seen[k] && dist[k] < best) { best = dist[k]; u = k; } });
      if (!u) break; seen[u] = 1;
      adj[u].forEach(function (e) { if (dist[u] + e[1] < dist[e[0]]) { dist[e[0]] = dist[u] + e[1]; prev[e[0]] = u; } });
    }
    var gateNode = ({ A: 'A1', B: 'B2', C: 'C3' })[p.gate] || 'A1';
    var path = [], cur = gateNode; while (cur) { path.unshift(cur); cur = prev[cur]; }
    var d = dist[gateNode] || 0, t = d / (p.v * LAB.C.kt);
    return {
      path: path, d: d, N: N, gateNode: gateNode,
      metrics: [LAB.m('مسافة التاكسي', 'Taxi distance', d, 'm', 0, 'ok'), LAB.m('الزمن', 'Taxi time', t / 60, 'min', 1),
        LAB.m('السرعة', 'Speed', p.v, 'kt', 0), LAB.m('عدد النقاط', 'Waypoints', path.length, null, 0),
        LAB.m('الانتظار المتوقع', 'Expected hold', 30, 's', 0, 'warn')]
    };
  },
  draw: function (host, p, o) {
    var S = LAB.svg(host, 660, 300), sc = 0.9, ox = 20, oy = 60;
    function X(n) { return ox + n[0] * sc; }
    function Y(n) { return oy + (200 - n[1]) * sc; }
    S.rect(ox + 0 * sc, Y([0, 0]) - 6, 660, 10, { fill: '#22344b' });
    S.text(ox + 8, Y([0, 0]) - 12, 'RWY 27', { size: 10, fill: '#8ea3bb', mono: 1 });
    [['R', 'N1'], ['N1', 'N2'], ['N2', 'N3'], ['N1', 'A1'], ['N2', 'B2'], ['N3', 'C3'], ['N1', 'T1'], ['T1', 'N2'], ['N2', 'T2'], ['T2', 'N3']].forEach(function (e) {
      var a = o.N[e[0]], b = o.N[e[1]];
      S.line(X(a), Y(a), X(b), Y(b), { color: '#2b4058', w: 4 });
    });
    var pts = o.path.map(function (k) { return [X(o.N[k]), Y(o.N[k])]; });
    S.poly(pts, { color: '#f7b955', w: 3, close: false });
    Object.keys(o.N).forEach(function (k) { S.circle(X(o.N[k]), Y(o.N[k]), 3.5, { fill: '#4cc9f0' }); });
    S.circle(X(o.N[o.gateNode]), Y(o.N[o.gateNode]), 7, { fill: '#43d9a3' });
    S.text(X(o.N[o.gateNode]), Y(o.N[o.gateNode]) - 12, o.gateNode, { anchor: 'middle', size: 11, fill: '#43d9a3', mono: 1 });
    S.text(330, 288, LAB.t('الطريق المختار', 'selected route') + ' · ' + LAB.fmt(o.d, 0) + ' m', { anchor: 'middle', size: 10.5, fill: '#68798f' });
  },
  takeaway: LAB.T('على الأرض المسار محكوم بالممرات والتقاطعات. أقصر مسافة ممكن تكون أبطأ لو فيها انتظار أو ازدحام.',
    'On the ground the route is bound by taxiways and crossings. The shortest distance can be slower with a hold or congestion.'),
  simplified: LAB.T('شبكة مطار مصغّرة بست نقاط؛ المطارات الحقيقية ليها خرائط وممرات وإجراءات.', 'A small six-node airport network; real airports have charts, one-way taxiways and procedures.'),
  sources: [{ label: 'ICAO Annex 14 — Aerodromes', url: 'https://www.icao.int/publications/pages/publication.aspx?docnum=14' }]
});
