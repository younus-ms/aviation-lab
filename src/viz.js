// ==========================================================================
// مكتبة الرسم (viz) — SVG فقط، بدون أي مكتبة خارجية.
// كل رسم هنا بيتغذّى على أرقام محسوبة: المحطة بتحسب، والمكتبة بترسم.
// ==========================================================================
(function () {
  'use strict';
  var LAB = window.LAB;
  if (!LAB.stations) LAB.stations = [];
  var NS = 'http://www.w3.org/2000/svg';
  var MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
  var C = LAB.C;

  /* ---------------- مختصرات بناء المحطات ----------------
     تستخدمها ملفات المحطات عشان تفضل قصيرة ومقروءة. */
  LAB.T = function (ar, en) { return { ar: ar, en: en }; };
  // الغلاف الجوي القياسي (ISA) حتى 11 كم: T وp وρ وسرعة الصوت من نفس المعادلات.
  LAB.isa = function (hFt) {
    var h = hFt * C.ft, T = C.T0 - C.L * h;
    var p = C.p0 * Math.pow(T / C.T0, C.g / (C.R * C.L));
    return { T: T, p: p, rho: p / (C.R * T), a: Math.sqrt(C.gamma * C.R * T) };
  };
  LAB.m = function (ar, en, v, u, d, t) {
    return { label: { ar: ar, en: en }, value: v, unit: u || '', d: d != null ? d : 0, tone: t };
  };
  LAB.pv = function (id, ar, en, u, mn, mx, st, val, d) {
    return { id: id, label: { ar: ar, en: en }, unit: u, min: mn, max: mx, step: st, val: val, d: d };
  };
  LAB.sel = function (id, ar, en, opts) {
    return {
      id: id, label: { ar: ar, en: en },
      options: opts.map(function (o) { return { v: o[0], label: { ar: o[1], en: o[2] } }; })
    };
  };
  LAB.ax = function (ar, en, u, mn, mx, ticks) {
    return { label: { ar: ar, en: en }, unit: u, min: mn, max: mx, ticks: ticks };
  };

  /* ---------------- لوحة رسم أساسية ---------------- */
  LAB.svg = function (host, w, h) {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    svg.setAttribute('direction', 'ltr');
    host.appendChild(svg);
    var S = { w: w, h: h, el: svg };
    S.add = function (tag, a) {
      var e = document.createElementNS(NS, tag);
      if (a) for (var k in a) if (a[k] != null) e.setAttribute(k, a[k]);
      svg.appendChild(e); return e;
    };
    S.line = function (x1, y1, x2, y2, o) {
      o = o || {};
      return S.add('line', {
        x1: x1, y1: y1, x2: x2, y2: y2, stroke: o.color || '#22344b',
        'stroke-width': o.w || 1, 'stroke-dasharray': o.dash || null, 'stroke-linecap': 'round'
      });
    };
    S.rect = function (x, y, ww, hh, o) {
      o = o || {};
      return S.add('rect', {
        x: x, y: y, width: Math.max(0, ww), height: Math.max(0, hh), rx: o.rx != null ? o.rx : 0,
        fill: o.fill || 'none', stroke: o.color || 'none', 'stroke-width': o.w || 1,
        opacity: o.opacity != null ? o.opacity : null, 'stroke-dasharray': o.dash || null
      });
    };
    S.circle = function (x, y, r, o) {
      o = o || {};
      return S.add('circle', {
        cx: x, cy: y, r: Math.max(0.2, r), fill: o.fill || 'none', stroke: o.color || 'none',
        'stroke-width': o.w || 1, opacity: o.opacity != null ? o.opacity : null
      });
    };
    S.path = function (d, o) {
      o = o || {};
      return S.add('path', {
        d: d, fill: o.fill || 'none', stroke: o.color || 'none', 'stroke-width': o.w || 1.4,
        'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': o.dash || null,
        opacity: o.opacity != null ? o.opacity : null
      });
    };
    S.poly = function (pts, o) {
      o = o || {};
      var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(2) + ' ' + p[1].toFixed(2); }).join(' ');
      if (o.close !== false) d += ' Z';
      return S.path(d, o);
    };
    S.text = function (x, y, str, o) {
      o = o || {};
      var e = S.add('text', {
        x: x, y: y, fill: o.fill || '#93a7bf', 'font-size': o.size || 11,
        'text-anchor': o.anchor || 'start', 'font-family': o.mono ? MONO : null,
        'font-weight': o.weight || 400, opacity: o.opacity != null ? o.opacity : null,
        transform: o.rot ? 'rotate(' + o.rot + ' ' + x + ' ' + y + ')' : null,
        direction: o.rtl ? 'rtl' : null
      });
      e.textContent = str;
      return e;
    };
    // سهم: خط + رأس مثلث
    S.arrow = function (x1, y1, x2, y2, o) {
      o = o || {};
      var col = o.color || '#4cc9f0', w = o.w || 2, head = o.head || 7;
      S.line(x1, y1, x2, y2, { color: col, w: w, dash: o.dash });
      var a = Math.atan2(y2 - y1, x2 - x1);
      var p1 = [x2 - head * Math.cos(a - 0.42), y2 - head * Math.sin(a - 0.42)];
      var p2 = [x2 - head * Math.cos(a + 0.42), y2 - head * Math.sin(a + 0.42)];
      S.poly([[x2, y2], p1, p2], { fill: col, close: true });
    };
    S.group = function (transform) { return S.add('g', { transform: transform || null }); };
    return S;
  };

  /* ---------------- مقاييس ومحاور ---------------- */
  LAB.scale = function (dom, a, b) {
    var lo = dom.min, hi = dom.max;
    if (!(hi > lo)) hi = lo + 1;
    return function (v) { return a + (v - lo) / (hi - lo) * (b - a); };
  };
  LAB.niceNum = function (x, round) {
    if (!(x > 0)) return 1;
    var exp = Math.floor(Math.log10(x)), f = x / Math.pow(10, exp), nf;
    if (round) nf = f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10;
    else nf = f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10;
    return nf * Math.pow(10, exp);
  };
  LAB.ticks = function (min, max, n) {
    n = n || 6;
    var span = max - min;
    if (!(span > 0)) return [min];
    var step = LAB.niceNum(span / Math.max(1, n - 1), true);
    var t0 = Math.ceil(min / step - 1e-9) * step, out = [];
    for (var v = t0, i = 0; v <= max + step * 1e-6 && i < 40; v += step, i++) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
    return out;
  };

  /* ---------------- رسم XY عام ----------------
     spec: {w,h,x:{min,max,label,unit,ticks}, y:{...}, series:[{pts,name,color,dash,w,dots,area}],
            bands:[{x0,x1,color,label}], hlines:[{y,label,color,dash}], vlines:[{x,label,color,dash}],
            marks:[{x,y,label,color,dy}], legend:true} */
  LAB.plot = function (host, spec) {
    spec = spec || {};
    var w = spec.w || 680, h = spec.h || 380;
    var pad = Object.assign({ l: 64, r: 22, t: 20, b: 46 }, spec.pad || {});
    var x = spec.x || {}, y = spec.y || {};
    var all = [].concat(spec.series || []);
    // نطاقات تلقائية لو مش محددة
    function autoRange(k) {
      var vals = [];
      all.forEach(function (s) { (s.pts || []).forEach(function (p) { vals.push(p[k]); }); });
      (spec.marks || []).forEach(function (m) { vals.push(k ? m.y : m.x); });
      if (!vals.length) return { min: 0, max: 1 };
      var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals);
      if (mn === mx) { mn -= 1; mx += 1; }
      var padv = (mx - mn) * 0.08;
      return { min: mn - padv, max: mx + padv };
    }
    if (x.min == null || x.max == null) { var ax = autoRange(0); x.min = ax.min; x.max = ax.max; }
    if (y.min == null || y.max == null) { var ay = autoRange(1); y.min = ay.min; y.max = ay.max; }

    var S = LAB.svg(host, w, h);
    var X = LAB.scale(x, pad.l, w - pad.r), Y = LAB.scale(y, h - pad.b, pad.t);
    var pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;

    // نطاقات ملوّنة
    (spec.bands || []).forEach(function (b) {
      var x0 = X(b.x0), x1 = X(b.x1);
      S.rect(Math.min(x0, x1), pad.t, Math.abs(x1 - x0), ph, { fill: b.color || 'rgba(239,100,97,.10)' });
      if (b.label) S.text((x0 + x1) / 2, pad.t + 13, LAB.pick(b.label), { anchor: 'middle', size: 10, fill: b.tcolor || '#8ea3bb' });
    });

    // شبكة ومحاور
    var xt = LAB.ticks(x.min, x.max, x.ticks || 6), yt = LAB.ticks(y.min, y.max, y.ticks || 5);
    var xd = LAB.dec(xt.length > 1 ? Math.abs(xt[1] - xt[0]) : 1);
    var yd = LAB.dec(yt.length > 1 ? Math.abs(yt[1] - yt[0]) : 1);
    yt.forEach(function (v) {
      var py = Y(v);
      S.line(pad.l, py, w - pad.r, py, { color: '#15233a', w: 1 });
      S.text(pad.l - 8, py + 3.6, LAB.fmt(v, yd), { anchor: 'end', size: 10.5, fill: '#7d90a8', mono: 1 });
    });
    xt.forEach(function (v) {
      var px = X(v);
      S.line(px, pad.t, px, h - pad.b, { color: '#15233a', w: 1 });
      S.text(px, h - pad.b + 16, LAB.fmt(v, xd), { anchor: 'middle', size: 10.5, fill: '#7d90a8', mono: 1 });
    });
    // خط الصفر لو النطاق بيعدّي الصفر
    if (y.min < 0 && y.max > 0) S.line(pad.l, Y(0), w - pad.r, Y(0), { color: '#2b4058', w: 1.2 });
    if (x.min < 0 && x.max > 0) S.line(X(0), pad.t, X(0), h - pad.b, { color: '#2b4058', w: 1.2 });

    S.rect(pad.l, pad.t, pw, ph, { color: '#22344b', w: 1 });
    if (x.label) S.text(pad.l + pw / 2, h - 9, LAB.pick(x.label) + (x.unit ? ' (' + x.unit + ')' : ''), { anchor: 'middle', size: 11.5, fill: '#93a7bf' });
    if (y.label) S.text(14, pad.t + ph / 2, LAB.pick(y.label) + (y.unit ? ' (' + y.unit + ')' : ''), { anchor: 'middle', size: 11.5, fill: '#93a7bf', rot: -90 });

    // خطوط أفقية/رأسية
    (spec.hlines || []).forEach(function (l) {
      if (l.y == null) return;
      var py = Y(l.y);
      S.line(pad.l, py, w - pad.r, py, { color: l.color || '#f7b955', w: l.w || 1.2, dash: l.dash || '5 4' });
      if (l.label) S.text(w - pad.r - 4, py - 5, LAB.pick(l.label), { anchor: 'end', size: 10, fill: l.color || '#f7b955' });
    });
    (spec.vlines || []).forEach(function (l) {
      if (l.x == null) return;
      var px = X(l.x);
      S.line(px, pad.t, px, h - pad.b, { color: l.color || '#4cc9f0', w: l.w || 1.2, dash: l.dash || '5 4' });
      if (l.label) S.text(px + 4, pad.t + 12, LAB.pick(l.label), { size: 10, fill: l.color || '#4cc9f0' });
    });

    // السلاسل
    all.forEach(function (s) {
      var pts = (s.pts || []).filter(function (p) { return isFinite(p[0]) && isFinite(p[1]); });
      if (!pts.length) return;
      if (s.area) {
        var d = 'M' + X(pts[0][0]).toFixed(2) + ' ' + Y(Math.max(y.min, 0)).toFixed(2);
        pts.forEach(function (p) { d += ' L' + X(p[0]).toFixed(2) + ' ' + Y(p[1]).toFixed(2); });
        d += ' L' + X(pts[pts.length - 1][0]).toFixed(2) + ' ' + Y(Math.max(y.min, 0)).toFixed(2) + ' Z';
        S.path(d, { fill: s.color || '#4cc9f0', opacity: 0.12 });
      }
      var d2 = pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(2) + ' ' + Y(p[1]).toFixed(2); }).join(' ');
      S.path(d2, { color: s.color || '#4cc9f0', w: s.w || 2.2, dash: s.dash });
      if (s.dots) pts.forEach(function (p) { S.circle(X(p[0]), Y(p[1]), 2.4, { fill: s.color || '#4cc9f0' }); });
    });

    // علامات
    (spec.marks || []).forEach(function (m) {
      if (m.x == null || m.y == null) return;
      var px = X(m.x), py = Y(m.y), col = m.color || '#f7b955';
      S.line(px - 5, py, px + 5, py, { color: col, w: 1.6 });
      S.line(px, py - 5, px, py + 5, { color: col, w: 1.6 });
      S.circle(px, py, 3.6, { color: col, w: 1.6, fill: '#0b1420' });
      if (m.label) S.text(px + (m.dx || 7), py + (m.dy || -7), LAB.pick(m.label), { size: 10.5, fill: col, weight: 600 });
    });

    // مفتاح الرسم
    if (spec.legend !== false) {
      var items = all.filter(function (s) { return s.name; });
      if (items.length) {
        var lx = pad.l + 6, ly = pad.t + 12;
        items.forEach(function (s) {
          S.line(lx, ly - 3.5, lx + 16, ly - 3.5, { color: s.color || '#4cc9f0', w: 2.4, dash: s.dash });
          var t = LAB.pick(s.name);
          S.text(lx + 21, ly, t, { size: 10.5, fill: '#9fb3c9' });
          lx += 30 + t.length * 6.1;
        });
      }
    }
    return { S: S, X: X, Y: Y };
  };

  /* ---------------- أعمدة ---------------- */
  LAB.bars = function (host, spec) {
    spec = spec || {};
    var w = spec.w || 620, h = spec.h || 320;
    var pad = Object.assign({ l: 62, r: 18, t: 26, b: 62 }, spec.pad || {});
    var cats = spec.cats || [];
    var max = spec.max != null ? spec.max : Math.max.apply(null, cats.map(function (c) { return c.val; }).concat([0.0001])) * 1.15;
    var S = LAB.svg(host, w, h);
    var pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
    var yt = LAB.ticks(0, max, 5), yd = LAB.dec(yt.length > 1 ? Math.abs(yt[1] - yt[0]) : 1);
    yt.forEach(function (v) {
      var py = h - pad.b - (v / max) * ph;
      S.line(pad.l, py, w - pad.r, py, { color: '#15233a' });
      S.text(pad.l - 8, py + 3.6, LAB.fmt(v, yd), { anchor: 'end', size: 10.5, fill: '#7d90a8', mono: 1 });
    });
    var n = Math.max(1, cats.length), bw = pw / n * 0.62, gap = pw / n;
    cats.forEach(function (c, i) {
      var cx = pad.l + gap * (i + 0.5), bh = Math.max(0, (c.val / max) * ph);
      var col = c.color || '#4cc9f0';
      S.rect(cx - bw / 2, h - pad.b - bh, bw, bh, { fill: col, opacity: 0.85, rx: 3 });
      S.text(cx, h - pad.b - bh - 6, LAB.fmt(c.val, c.d != null ? c.d : yd), { anchor: 'middle', size: 10.5, fill: col, mono: 1, weight: 600 });
      var lab = LAB.pick(c.label);
      S.text(cx, h - pad.b + 15, lab, { anchor: 'middle', size: 10, fill: '#8ea3bb' });
      if (c.sub) S.text(cx, h - pad.b + 29, LAB.pick(c.sub), { anchor: 'middle', size: 9.5, fill: '#68798f' });
    });
    S.line(pad.l, h - pad.b, w - pad.r, h - pad.b, { color: '#2b4058', w: 1.2 });
    if (spec.unit) S.text(pad.l - 8, pad.t - 8, spec.unit, { anchor: 'end', size: 10, fill: '#68798f' });
    return S;
  };

  /* ---------------- وردة اتجاهات (بوصلة) ---------------- */
  LAB.rose = function (host, spec) {
    spec = spec || {};
    var w = spec.w || 520, h = spec.h || 380;
    var cx = w / 2, cy = h / 2 + 6, R = Math.min(w, h) / 2 - 42;
    var S = LAB.svg(host, w, h);
    var max = spec.max || 50;
    S.circle(cx, cy, R, { color: '#22344b', w: 1.2 });
    S.circle(cx, cy, R * 0.5, { color: '#1a283a', w: 1, dash: '4 5' });
    [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].forEach(function (d) {
      var a = LAB.rad(d - 90), r1 = R - (d % 90 === 0 ? 10 : 5);
      S.line(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), { color: '#2b4058' });
      if (d % 90 === 0) {
        var nm = d === 0 ? 'N' : d === 90 ? 'E' : d === 180 ? 'S' : 'W';
        S.text(cx + (R + 18) * Math.cos(a), cy + (R + 18) * Math.sin(a) + 4, nm, { anchor: 'middle', size: 12, fill: '#93a7bf', weight: 700 });
      }
    });
    (spec.arrows || []).forEach(function (ar) {
      var a = LAB.rad(ar.deg - 90), L = Math.max(6, (ar.val / max) * (R - 6));
      var x2 = cx + L * Math.cos(a), y2 = cy + L * Math.sin(a);
      S.arrow(cx, cy, x2, y2, { color: ar.color || '#4cc9f0', w: ar.w || 2.4, head: 8 });
      if (ar.name) {
        var lx = cx + (L + 12) * Math.cos(a), ly = cy + (L + 12) * Math.sin(a) + 4;
        S.text(lx, ly, LAB.pick(ar.name), { anchor: 'middle', size: 10, fill: ar.color || '#4cc9f0', weight: 600 });
      }
    });
    S.circle(cx, cy, 3, { fill: '#e9f0f9' });
    if (spec.label) S.text(cx, h - 6, LAB.pick(spec.label), { anchor: 'middle', size: 10.5, fill: '#68798f' });
    return S;
  };

  /* ---------------- عدّاد دائري (عقرب) ---------------- */
  LAB.gauge = function (host, spec) {
    spec = spec || {};
    var w = spec.w || 300, h = spec.h || 260;
    var cx = w / 2, cy = h / 2 + 12, R = Math.min(w, h) / 2 - 30;
    var S = LAB.svg(host, w, h);
    var mn = spec.min != null ? spec.min : 0, mx = spec.max != null ? spec.max : 100;
    var A0 = 135, A1 = 405; // 270 درجة
    function ang(v) { return A0 + (LAB.clamp(v, mn, mx) - mn) / (mx - mn) * (A1 - A0); }
    function pt(a, r) { var t = LAB.rad(a); return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }
    function arc(r, a0, a1, col, wd) {
      var p0 = pt(a0, r), p1 = pt(a1, r);
      var large = (a1 - a0) > 180 ? 1 : 0;
      S.path('M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1),
        { color: col, w: wd, opacity: 0.95 });
    }
    arc(R, A0, A1, '#1e2f45', 9);
    (spec.bands || []).forEach(function (b) {
      arc(R, ang(b.from != null ? b.from : mn), ang(b.to), b.color || '#ef6461', 9);
    });
    var steps = spec.ticks || 8;
    for (var i = 0; i <= steps; i++) {
      var v = mn + (mx - mn) * i / steps, a = ang(v);
      var p1 = pt(a, R - 13), p2 = pt(a, R - 5);
      S.line(p1[0], p1[1], p2[0], p2[1], { color: '#3a5471', w: 1.4 });
      var pl = pt(a, R - 24);
      S.text(pl[0], pl[1] + 3.5, LAB.fmt(v, spec.d != null ? spec.d : LAB.dec((mx - mn) / steps)), { anchor: 'middle', size: 9.5, fill: '#7d90a8', mono: 1 });
    }
    var a = ang(spec.value != null ? spec.value : mn);
    var tip = pt(a, R - 16), back = pt(a + 180, 12);
    S.line(cx, cy, tip[0], tip[1], { color: spec.needle || '#f7b955', w: 2.6 });
    S.line(cx, cy, back[0], back[1], { color: '#5a708a', w: 3 });
    S.circle(cx, cy, 4.5, { fill: '#f7b955' });
    S.text(cx, cy + 34, LAB.fmt(spec.value, spec.vd != null ? spec.vd : 0) + (spec.unit ? ' ' + spec.unit : ''),
      { anchor: 'middle', size: 14, fill: '#e9f0f9', mono: 1, weight: 700 });
    if (spec.label) S.text(cx, h - 4, LAB.pick(spec.label), { anchor: 'middle', size: 10.5, fill: '#8ea3bb' });
    return S;
  };

  /* ---------------- مقطع جناح (airfoil) ----------------
     يرسم مقطع NACA من معادلة السماكة والانحناء، ويدوّره بزاوية الهجوم. */
  LAB.airfoil = function (host, spec) {
    spec = spec || {};
    var w = spec.w || 660, h = spec.h || 300;
    var S = LAB.svg(host, w, h);
    var alpha = LAB.rad(spec.alpha || 0);
    var m = spec.camber != null ? spec.camber : 0.02, pp = 0.4, t = spec.thick != null ? spec.thick : 0.12;
    var chord = spec.chord || Math.min(w * 0.56, 340);
    var ox = w * 0.30, oy = h * 0.56;
    var flap = LAB.rad(spec.flap || 0);

    function camberY(x) {
      if (!m) return 0;
      return x < pp ? m / (pp * pp) * (2 * pp * x - x * x) : m / ((1 - pp) * (1 - pp)) * ((1 - 2 * pp) + 2 * pp * x - x * x);
    }
    function thickY(x) {
      return 5 * t * (0.2969 * Math.sqrt(Math.max(0, x)) - 0.1260 * x - 0.3516 * x * x + 0.2843 * Math.pow(x, 3) - 0.1036 * Math.pow(x, 4));
    }
    function rot(px, py, a) {
      var dx = px - ox, dy = py - oy, c = Math.cos(a), s = Math.sin(a);
      return [ox + dx * c - dy * s, oy + dx * s + dy * c];
    }
    var up = [], lo = [], N = 44;
    for (var i = 0; i <= N; i++) {
      var x = (1 - Math.cos(Math.PI * i / N)) / 2;
      var yc = camberY(x), yt = thickY(x);
      var px = ox + x * chord;
      up.push([px, oy - (yc + yt) * chord]);
      lo.push([px, oy - (yc - yt) * chord]);
    }
    // الك flap: لف الجزء الخلفي حول مفصل عند 75% من الوتر
    function deflect(p) {
      if (!spec.flap) return p;
      var hx = ox + 0.75 * chord, hy = oy - camberY(0.75) * chord;
      if (p[0] < hx) return p;
      var dx = p[0] - hx, dy = p[1] - hy, c = Math.cos(flap), s = Math.sin(flap);
      return [hx + dx * c - dy * s, hy + dx * s + dy * c];
    }
    var upR = up.map(function (p) { return rot(deflect(p)[0], deflect(p)[1], alpha); });
    var loR = lo.map(function (p) { return rot(deflect(p)[0], deflect(p)[1], alpha); });
    S.poly(upR.concat(loR.slice().reverse()), { fill: '#1d3f56', color: '#4cc9f0', w: 1.6 });

    // خط الوتر
    var te = rot(ox + chord, oy, alpha), le = rot(ox, oy, alpha);
    S.line(le[0], le[1], te[0], te[1], { color: '#f7b955', w: 1.4, dash: '6 4' });
    S.text(te[0] + 6, te[1] + 4, LAB.t('خط الوتر', 'chord'), { size: 9.5, fill: '#f7b955' });

    // ريح نسبية أفقية
    var wy = [oy - 52, oy - 12, oy + 34];
    wy.forEach(function (yy, k) {
      S.line(w - 12, yy, ox - 26, yy, { color: '#2f6f8f', w: 1.2, dash: '7 6' });
      if (k === 1) {
        S.arrow(ox - 60, yy, ox - 26, yy, { color: '#6ea8fe', w: 1.8, head: 6 });
        S.text(w - 14, yy - 8, 'V∞', { anchor: 'end', size: 11, fill: '#6ea8fe', mono: 1 });
      }
    });
    // زاوية الهجوم بين الريح وخط الوتر
    if (spec.alpha) {
      var arcR = 58, a0 = 0, a1 = alpha;
      var p0 = [le[0] + arcR, le[1]], p1 = [le[0] + arcR * Math.cos(a1), le[1] + arcR * Math.sin(a1)];
      S.path('M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' A' + arcR + ' ' + arcR + ' 0 0 1 ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1),
        { color: '#f7b955', w: 1.6 });
      S.text(le[0] - 6, le[1] + arcR + 26, 'α = ' + LAB.fmt(spec.alpha, 1) + '°', { size: 11.5, fill: '#f7b955', mono: 1, weight: 600, anchor: 'start' });
    }
    // قوة الرفع والمقاومة لو معطاة
    if (spec.cl != null) {
      var sc = spec.forceScale || 46;
      var Llen = Math.max(4, Math.min(90, spec.cl * sc));
      S.arrow(ox + chord * 0.42, oy - 4, ox + chord * 0.42, oy - 4 - Llen, { color: '#43d9a3', w: 2.4, head: 7 });
      S.text(ox + chord * 0.42 + 10, oy - 16 - Llen, 'L = ' + LAB.fmt(spec.cl, 2) + (spec.clUnit || ''), { size: 10.5, fill: '#43d9a3', mono: 1 });
      if (spec.cd != null) {
        var Dlen = Math.max(3, Math.min(80, spec.cd * sc * 3));
        S.arrow(ox + chord * 0.42, oy - 4, ox + chord * 0.42 + Dlen, oy - 4, { color: '#ef6461', w: 2, head: 6 });
        S.text(ox + chord * 0.42 + Dlen + 6, oy + 2, 'D', { size: 10.5, fill: '#ef6461', mono: 1 });
      }
    }
    if (spec.caption) S.text(w / 2, h - 8, LAB.pick(spec.caption), { anchor: 'middle', size: 10.5, fill: '#68798f' });
    return S;
  };

  /* ---------------- إسقاط جغرافي بسيط (equirectangular) ---------------- */
  LAB.geo = function (w, h, bbox) {
    var lat0 = bbox.lat0, lat1 = bbox.lat1, lon0 = bbox.lon0, lon1 = bbox.lon1;
    function xy(lat, lon) {
      var x = (lon - lon0) / (lon1 - lon0) * w;
      var y = (lat1 - lat) / (lat1 - lat0) * h;
      return [x, y];
    }
    return { xy: xy, w: w, h: h };
  };

  /* ---------------- شاشة PFD مبسّطة ---------------- */
  LAB.pfd = function (host, spec) {
    spec = spec || {};
    var w = spec.w || 560, h = spec.h || 330;
    var S = LAB.svg(host, w, h);
    var cx = w / 2, cy = h / 2 + 6;
    var spd = spec.spd || 0, alt = spec.alt || 0, hdg = spec.hdg || 0, pitch = spec.pitch || 0, bank = spec.bank || 0;
    // الإطار يُرسم في النهاية فوق الأفق
    // أفق صناعي
    var cw = w - 132, ch = h - 92;
    var g = S.add('g', { transform: 'translate(' + cx + ' ' + cy + ') rotate(' + (-bank) + ')' });
    var skyY = -pitch * 3.1;
    var sky = document.createElementNS(NS, 'rect');
    sky.setAttribute('x', -cw / 2 - 200); sky.setAttribute('y', skyY - 400);
    sky.setAttribute('width', cw + 400); sky.setAttribute('height', 400);
    sky.setAttribute('fill', '#1f5f92'); g.appendChild(sky);
    var gr = document.createElementNS(NS, 'rect');
    gr.setAttribute('x', -cw / 2 - 200); gr.setAttribute('y', skyY);
    gr.setAttribute('width', cw + 400); gr.setAttribute('height', 400);
    gr.setAttribute('fill', '#6b4a2a'); g.appendChild(gr);
    var hl = document.createElementNS(NS, 'line');
    hl.setAttribute('x1', -cw / 2 - 200); hl.setAttribute('x2', cw / 2 + 200);
    hl.setAttribute('y1', skyY); hl.setAttribute('y2', skyY);
    hl.setAttribute('stroke', '#f2f5f8'); hl.setAttribute('stroke-width', 1.6); g.appendChild(hl);
    // سلّم الميل
    for (var pd = -30; pd <= 30; pd += 5) {
      if (!pd) continue;
      var yy = skyY + pd * 3.1, ww = pd % 10 === 0 ? 52 : 26;
      var ln = document.createElementNS(NS, 'line');
      ln.setAttribute('x1', -ww / 2); ln.setAttribute('x2', ww / 2);
      ln.setAttribute('y1', yy); ln.setAttribute('y2', yy);
      ln.setAttribute('stroke', '#eef4f8'); ln.setAttribute('stroke-width', pd % 10 === 0 ? 1.3 : 0.9);
      ln.setAttribute('stroke-dasharray', pd < 0 ? '4 3' : null); g.appendChild(ln);
      if (pd % 10 === 0) {
        var tx = document.createElementNS(NS, 'text');
        tx.setAttribute('x', ww / 2 + 4); tx.setAttribute('y', yy + 3.4);
        tx.setAttribute('fill', '#eef4f8'); tx.setAttribute('font-size', 8.5); tx.setAttribute('font-family', MONO);
        tx.textContent = Math.abs(pd); g.appendChild(tx);
      }
    }
    // مؤشّر الطائرة
    S.path('M' + (cx - 46) + ' ' + cy + ' h18 M' + (cx + 28) + ' ' + cy + ' h18 M' + cx + ' ' + cy + ' m-4 0 h8',
      { color: '#f7b955', w: 2.4 });
    S.circle(cx, cy, 2.6, { fill: '#f7b955' });

    // شريط السرعة
    S.rect(6, 34, 58, h - 108, { fill: '#0a1420', color: '#22344b', rx: 4 });
    for (var s = -30; s <= 30; s += 5) {
      var vv = Math.round((spd + s) / 5) * 5, yy2 = cy + s * 2.4;
      if (yy2 < 38 || yy2 > h - 78) continue;
      S.line(46, yy2, 58, yy2, { color: '#3a5471', w: 1 });
      S.text(44, yy2 + 3.4, LAB.fmt(vv, 0), { anchor: 'end', size: 10, fill: '#cfe0f0', mono: 1 });
    }
    S.rect(4, cy - 12, 56, 24, { fill: '#f7b955', rx: 3 });
    S.text(32, cy + 4.4, LAB.fmt(spd, 0), { anchor: 'middle', size: 12.5, fill: '#0a1018', mono: 1, weight: 700 });

    // شريط الارتفاع
    S.rect(w - 64, 34, 58, h - 108, { fill: '#0a1420', color: '#22344b', rx: 4 });
    for (var a2 = -30; a2 <= 30; a2 += 5) {
      var av = Math.round((alt + a2 * 20) / 20) * 20, yy3 = cy + a2 * 2.4;
      if (yy3 < 38 || yy3 > h - 78) continue;
      S.line(w - 58, yy3, w - 46, yy3, { color: '#3a5471', w: 1 });
      S.text(w - 44, yy3 + 3.4, LAB.fmt(av, 0), { size: 10, fill: '#cfe0f0', mono: 1 });
    }
    S.rect(w - 62, cy - 12, 58, 24, { fill: '#f7b955', rx: 3 });
    S.text(w - 33, cy + 4.4, LAB.fmt(alt, 0), { anchor: 'middle', size: 12.5, fill: '#0a1018', mono: 1, weight: 700 });

    // شريط الاتجاه
    S.rect(70, h - 66, w - 140, 30, { fill: '#0a1420', color: '#22344b', rx: 4 });
    for (var d2 = -60; d2 <= 60; d2 += 10) {
      var hv = ((Math.round(hdg / 10) * 10 + d2) % 360 + 360) % 360, xx = cx + d2 * 3.1;
      if (xx < 74 || xx > w - 78) continue;
      S.line(xx, h - 66, xx, h - 58, { color: '#3a5471', w: 1 });
      S.text(xx, h - 48, String(hv).padStart(3, '0'), { anchor: 'middle', size: 9.5, fill: '#cfe0f0', mono: 1 });
    }
    S.poly([[cx, h - 70], [cx - 5, h - 78], [cx + 5, h - 78]], { fill: '#f7b955' });
    S.text(cx, h - 22, LAB.fmt(hdg, 0) + '°', { anchor: 'middle', size: 11, fill: '#f7b955', mono: 1, weight: 600 });

    // FMA
    var fma = spec.fma || [];
    var fw = 74, fx = cx - fw * fma.length / 2;
    fma.forEach(function (t, i) {
      S.rect(fx + i * fw, 6, fw - 2, 18, { fill: i === 0 ? '#123a2c' : '#0f2233', color: '#22344b', rx: 3 });
      S.text(fx + i * fw + fw / 2 - 1, 18.5, t, { anchor: 'middle', size: 9.5, fill: i === 0 ? '#43d9a3' : '#8ea3bb', mono: 1 });
    });
    // مؤشّر البنك (على اليسار حتى لا يزاحم الـFMA)
    var ba = LAB.clamp(bank, -45, 45);
    S.line(cx - 150, 30, cx - 150 + ba * 2.2, 30, { color: '#f7b955', w: 2 });
    S.text(cx - 150, 22, LAB.t('بنك', 'bank') + ' ' + LAB.fmt(bank, 0) + '°', { anchor: 'middle', size: 9, fill: '#8ea3bb' });
    S.rect(2, 2, w - 4, h - 4, { color: '#22344b', w: 1.6, rx: 8 });
    return S;
  };

  /* ---------------- موزّع أنواع الرسم ---------------- */
  LAB.drawChart = function (host, c) {
    if (!c) return;
    if (c.kind === 'bars') return LAB.bars(host, c);
    if (c.kind === 'rose') return LAB.rose(host, c);
    if (c.kind === 'gauge') return LAB.gauge(host, c);
    if (c.kind === 'airfoil') return LAB.airfoil(host, c);
    if (c.kind === 'pfd') return LAB.pfd(host, c);
    return LAB.plot(host, c);
  };
})();
