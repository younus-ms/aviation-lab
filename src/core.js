// ==========================================================================
// المحرّك الأساسي (core) — اللغة، التنقّل، الفهرس، وهيكل صفحة المحطة.
// كل محطة ملف مستقل يسجّل نفسه عبر LAB.define، ولا يعرف شيئًا عن غيره.
// ==========================================================================
(function () {
  'use strict';
  var LAB = (window.LAB = window.LAB || {});
  if (!LAB.stations) LAB.stations = [];
  LAB.define = function (s) { LAB.stations.push(s); };

  /* ---------------- اللغة ---------------- */
  var LS_LANG = 'avlab.lang';        // اللغة الحالية على هذا الجهاز
  var LS_DEF = 'avlab.defaultLang';  // اللغة الافتراضية التي اختارها المستخدم
  function readLS(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function writeLS(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var qs = {};
  try { new URLSearchParams(location.search).forEach(function (v, k) { qs[k] = v; }); } catch (e) {}

  LAB.defaultLang = readLS(LS_DEF) === 'en' ? 'en' : 'ar';
  LAB.lang = (function () {
    if (qs.lang === 'ar' || qs.lang === 'en') return qs.lang;
    var saved = readLS(LS_LANG);
    return (saved === 'ar' || saved === 'en') ? saved : LAB.defaultLang;
  })();

  LAB.t = function (ar, en) { return LAB.lang === 'ar' ? ar : en; };
  LAB.pick = function (o) {
    if (o == null) return '';
    if (typeof o === 'string' || typeof o === 'number') return o;
    return o[LAB.lang] != null ? o[LAB.lang] : (o.en != null ? o.en : '');
  };
  // النصوص بتستخدم `...` للكود داخل الجُمل: تتحوّل إلى <code> عند العرض.
  LAB.rich = function (o) {
    return String(LAB.pick(o)).replace(/`([^`]+)`/g, '<code>$1</code>');
  };
  LAB.fmt = function (v, d) {
    if (v == null || (typeof v === 'number' && !isFinite(v))) return '—';
    var n = Number(v);
    if (isNaN(n)) return String(v);
    var s = (d == null) ? String(Math.round(n)) : n.toFixed(d);
    var p = s.split('.');
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return p.join('.');
  };
  LAB.dec = function (step) {
    if (!isFinite(step) || step === 0) return 0;
    var a = Math.abs(step);
    if (a >= 1000) return 0;
    if (a >= 100) return 0;
    if (a >= 10) return 0;
    if (a >= 1) return (a % 1 ? 1 : 0);
    if (a >= 0.1) return 2;
    if (a >= 0.01) return 3;
    return 4;
  };
  LAB.clamp = function (v, a, b) { return v < a ? a : (v > b ? b : v); };
  LAB.lerp = function (a, b, t) { return a + (b - a) * t; };
  LAB.rad = function (d) { return d * Math.PI / 180; };
  LAB.deg = function (r) { return r * 180 / Math.PI; };

  /* ---------------- الثوابت الفيزيائية (ISA وقياسية) ---------------- */
  LAB.C = {
    g: 9.80665,          // m/s²
    R: 287.05287,        // J/(kg·K) هواء جاف
    T0: 288.15,          // K
    p0: 101325,          // Pa
    rho0: 1.225,         // kg/m³
    L: 0.0065,           // K/m معدّل السقوط في التروبوسفير
    gamma: 1.4,          // نسبة الحرارة النوعية للهواء
    a0: 340.294,         // m/s سرعة الصوت عند SL ISA
    kt: 0.514444,        // m/s لكل عقدة
    ft: 0.3048,          // m لكل قدم
    nm: 1852,            // m لكل ميل بحري
    Rp: 6371000          // m متوسط نصف قطر الأرض
  };

  /* ---------------- التصنيفات ---------------- */
  LAB.CATS = [
    { id: 'aero', ar: 'الديناميكا الهوائية', en: 'Aerodynamics', color: '#4cc9f0' },
    { id: 'perf', ar: 'ميكانيكا الطيران والأداء', en: 'Flight mechanics & performance', color: '#43d9a3' },
    { id: 'stab', ar: 'الاتزان والتحكّم', en: 'Stability & control', color: '#a78bfa' },
    { id: 'sys',  ar: 'الأنظمة والمحرّكات', en: 'Systems & powerplant', color: '#f79d65' },
    { id: 'inst', ar: 'الأجهزة والأفينيونكس', en: 'Instruments & avionics', color: '#6ea8fe' },
    { id: 'nav',  ar: 'الملاحة', en: 'Navigation', color: '#f7b955' },
    { id: 'atc',  ar: 'المراقبة الجوية والمجال الجوي', en: 'ATC & airspace', color: '#e879a6' },
    { id: 'wx',   ar: 'الطقس', en: 'Weather', color: '#8ecae6' },
    { id: 'ops',  ar: 'المطارات والتشغيل', en: 'Airports & operations', color: '#7dd3a0' },
    { id: 'hf',   ar: 'السلامة والعوامل البشرية', en: 'Safety & human factors', color: '#ef6461' }
  ];
  LAB.cat = function (id) {
    for (var i = 0; i < LAB.CATS.length; i++) if (LAB.CATS[i].id === id) return LAB.CATS[i];
    return { id: id || '', ar: '', en: '', color: '#8fa3bd' };
  };

  var ICON = {
    plane: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    fwd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.3 3.6 8.5S14.4 18.1 12 20.5C9.6 18.1 8.4 15.2 8.4 12S9.6 5.9 12 3.5z"/></svg>'
  };
  LAB.ICON = ICON;

  var app = document.getElementById('app');

  /* ---------------- الترويسة ---------------- */
  function headerHTML() {
    var n = LAB.stations.length;
    return '<header class="topbar"><div class="wrap topbar-in">' +
      '<a class="brand" href="#/" id="brandlink"><span class="dot">' + ICON.plane + '</span>' +
      '<span><span class="bt">' + LAB.t('مختبر الطيران', 'Aviation Lab') + '</span>' +
      '<span class="bs">' + LAB.t('محطات محسوبة · ' + n, 'COMPUTED STATIONS · ' + n) + '</span></span></a>' +
      '<span class="spacer"></span>' +
      '<span class="count" id="topcount"></span>' +
      '<button class="tbbtn" id="langbtn" title="' + LAB.t('تغيير اللغة', 'Switch language') + '">' +
        ICON.globe + '<span>' + LAB.t('EN', 'عربي') + '</span></button>' +
      '<button class="tbbtn ghost" id="homebtn" title="' + LAB.t('الفهرس', 'Index') + '">' + ICON.grid + '</button>' +
      '</div></header>';
  }

  function wireHeader() {
    var lb = document.getElementById('langbtn');
    if (lb) lb.onclick = function () {
      LAB.lang = LAB.lang === 'ar' ? 'en' : 'ar';
      writeLS(LS_LANG, LAB.lang);
      render();
    };
    var hb = document.getElementById('homebtn');
    if (hb) hb.onclick = function () { location.hash = '#/'; };
  }

  function setTopCount(txt) { var e = document.getElementById('topcount'); if (e) e.innerHTML = txt; }

  /* ---------------- المسار ---------------- */
  function currentStationNum() {
    if (qs.station) return parseInt(qs.station, 10) || 0;
    var m = /^#\/s\/(\d+)/.exec(location.hash || '');
    return m ? parseInt(m[1], 10) : 0;
  }
  function sorted() {
    return LAB.stations.slice().sort(function (a, b) { return a.num - b.num; });
  }
  LAB.byNum = function (n) {
    var l = LAB.stations;
    for (var i = 0; i < l.length; i++) if (l[i].num === n) return l[i];
    return null;
  };

  function render() {
    document.documentElement.lang = LAB.lang;
    document.documentElement.dir = LAB.lang === 'ar' ? 'rtl' : 'ltr';
    var n = currentStationNum();
    if (n) renderStation(n); else renderIndex();
  }
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });

  /* ---------------- الفهرس ---------------- */
  var filterCat = 'all', filterText = '';

  function renderIndex() {
    var list = sorted();
    app.innerHTML = headerHTML() + '<div class="wrap">' +
      '<section class="hero">' +
        '<h1>' + LAB.t('مئة محطة في الطيران', 'A hundred stations in aviation') +
          '<span class="thin">' + LAB.t('كل رقم على الشاشة محسوب من المعادلة، وكل رسم مرسوم من نفس الأرقام',
            'Every number on screen is computed from the equation, and every drawing is drawn from those same numbers') + '</span></h1>' +
        '<p class="lead">' + LAB.t(
          'من معادلة الرفع إلى فاصل الاقتراب، ومن عطل المحرّك إلى سلسلة الحادث: غيّر متغيّرًا واحدًا وشوف الأثر بالأرقام. مفيش رسومات جاهزة ولا أرقام محفوظة — كل محطة بتحسب من الثوابت والمعادلات الحقيقية، واللي فيه تبسيط مكتوب جوه المحطة وفي SOURCES.md.',
          'From the lift equation to approach separation, from an engine failure to the accident chain: change one variable and watch the effect in numbers. No canned diagrams, no stored values — every station computes from the real constants and equations, and every simplification is stated inside the station and in SOURCES.md.') + '</p>' +
        '<div class="chips">' +
          '<span class="chip"><b>100</b> ' + LAB.t('محطة', 'stations') + '</span>' +
          '<span class="chip"><b>10</b> ' + LAB.t('تصنيفات', 'categories') + '</span>' +
          '<span class="chip"><b>' + LAB.t('عربي + إنجليزي', 'Arabic + English') + '</b></span>' +
          '<span class="chip"><b>' + LAB.t('ملف واحد', 'one file') + '</b> ' + LAB.t('بدون إنترنت', 'offline') + '</span>' +
        '</div>' +
        '<div class="toolsrow">' +
          '<div class="search"><input id="q" type="search" placeholder="' + LAB.t('دوّر على محطة: رفع، إيلز، مثلث الريح…', 'Search stations: lift, ILS, wind triangle…') + '" value="' + filterText.replace(/"/g, '&quot;') + '"></div>' +
          '<button class="tbbtn" id="setbtn">' + ICON.gear + '<span>' + LAB.t('اللغة الافتراضية', 'Default language') + '</span></button>' +
        '</div>' +
        '<div class="catbar" id="catbar">' + catChips() + '</div>' +
      '</section>' +
      '<div id="gridwrap"></div>' +
      '<div class="foot">' + LAB.t(
        'المختبر ملف واحد يعمل بدون إنترنت. الأرقام تُحسب في المتصفح عند كل تغيير، والمصادر والتبسيطات في ',
        'The lab is one file that runs offline. Numbers are computed in the browser on every change; sources and simplifications are in ') +
        '<code>SOURCES.md</code>. ' + LAB.t('الإصدار', 'Version') + ' ' + (LAB.VERSION || '1.0.0') + '</div>' +
      '</div>';

    wireHeader();
    document.getElementById('q').oninput = function () { filterText = this.value; paintGrid(); };
    document.getElementById('setbtn').onclick = openSettings;
    Array.prototype.forEach.call(document.querySelectorAll('#catbar .catbtn'), function (b) {
      b.onclick = function () {
        filterCat = b.getAttribute('data-cat');
        Array.prototype.forEach.call(document.querySelectorAll('#catbar .catbtn'), function (x) { x.classList.remove('on'); });
        b.classList.add('on'); paintGrid();
      };
    });
    paintGrid();
  }

  function catChips() {
    var out = '<button class="catbtn on" data-cat="all">' + LAB.t('الكل', 'All') + '</button>';
    LAB.CATS.forEach(function (c) {
      out += '<button class="catbtn" data-cat="' + c.id + '"><span class="sw" style="background:' + c.color + '"></span>' +
        LAB.pick(c) + '</button>';
    });
    return out;
  }

  function matches(s) {
    if (filterCat !== 'all' && s.cat !== filterCat) return false;
    var t = filterText.trim().toLowerCase();
    if (!t) return true;
    var hay = [s.num, s.title.ar, s.title.en, s.sub.ar, s.sub.en, s.cat, LAB.cat(s.cat).ar, LAB.cat(s.cat).en].join(' ').toLowerCase();
    return hay.indexOf(t) >= 0;
  }

  function paintGrid() {
    var host = document.getElementById('gridwrap');
    if (!host) return;
    var list = sorted().filter(matches);
    if (!list.length) { host.innerHTML = '<div class="empty">' + LAB.t('مفيش محطة بالاسم ده', 'No station matches') + '</div>'; return; }
    var html = '', lastCat = null;
    list.forEach(function (s) {
      if (filterCat === 'all' && s.cat !== lastCat) {
        var c = LAB.cat(s.cat);
        html += '<div class="sechead"><h2>' + LAB.pick(c) + '</h2><span class="ln"></span><span class="chip"><b>' +
          list.filter(function (x) { return x.cat === s.cat; }).length + '</b></span></div>';
        lastCat = s.cat;
      }
      var col = LAB.cat(s.cat).color;
      html += '<a class="card" href="#/s/' + s.num + '">' +
        '<span class="cat" style="background:' + col + '"></span>' +
        '<div class="num"><span class="sw" style="background:' + col + '"></span>' +
        String(s.num).padStart(2, '0') + ' · ' + LAB.pick(LAB.cat(s.cat)) + '</div>' +
        '<h3>' + LAB.rich(s.title) + '</h3>' +
        '<div class="sub">' + LAB.rich(s.sub) + '</div></a>';
    });
    host.innerHTML = '<div class="grid">' + html + '</div>';
  }

  function openSettings() {
    var d = document.createElement('div');
    d.className = 'dlg';
    d.innerHTML = '<div class="dlgbox"><h3>' + LAB.t('اللغة الافتراضية', 'Default language') + '</h3>' +
      '<p>' + LAB.t('الاختيار ده يُحفظ على الجهاز، ويُستخدم في كل مرة تفتح المختبر. اللغة الحالية بتتغيّر من زر EN/عربي فوق.',
        'This choice is saved on this device and used every time you open the lab. The current language switches with the EN/عربي button above.') + '</p>' +
      '<div class="dlgrow"><button class="tbbtn' + (LAB.defaultLang === 'ar' ? ' on' : '') + '" data-l="ar">العربية</button>' +
      '<button class="tbbtn' + (LAB.defaultLang === 'en' ? ' on' : '') + '" data-l="en">English</button></div>' +
      '<button class="tbbtn dlgclose">' + LAB.t('تم', 'Done') + '</button></div>';
    document.body.appendChild(d);
    Array.prototype.forEach.call(d.querySelectorAll('[data-l]'), function (b) {
      b.onclick = function () {
        LAB.defaultLang = b.getAttribute('data-l');
        writeLS(LS_DEF, LAB.defaultLang);
        Array.prototype.forEach.call(d.querySelectorAll('[data-l]'), function (x) { x.classList.remove('on'); });
        b.classList.add('on');
      };
    });
    d.querySelector('.dlgclose').onclick = function () { document.body.removeChild(d); };
    d.onclick = function (e) { if (e.target === d) document.body.removeChild(d); };
  }

  /* ---------------- صفحة المحطة ---------------- */
  function metricHTML(m, out) {
    var v = m.value;
    var txt = (typeof v === 'number') ? LAB.fmt(v, m.d) : (v == null ? '—' : String(v));
    var tone = m.tone ? ' ' + m.tone : '';
    return '<div class="metric' + tone + '"><div class="lab">' + LAB.rich(m.label) + '</div>' +
      '<div class="val">' + txt + (m.unit ? '<span class="u">' + m.unit + '</span>' : '') + '</div></div>';
  }

  function tableHTML(t) {
    if (!t || !t.rows || !t.rows.length) return '';
    var h = '<table class="tbl"><thead><tr>';
    (t.cols || []).forEach(function (c) { h += '<th>' + LAB.pick(c) + '</th>'; });
    h += '</tr></thead><tbody>';
    t.rows.forEach(function (r) {
      h += '<tr>';
      r.forEach(function (c, i) {
        h += '<td>' + (typeof c === 'number' ? LAB.fmt(c, t.d != null ? t.d : 0) : (c == null ? '—' : c)) + '</td>';
      });
      h += '</tr>';
    });
    return h + '</tbody></table>';
  }

  // يبني صفحة محطة كاملة في عنصر منفصل (يُستخدم في العرض وفي الفحص الذاتي).
  function buildStation(st, opts) {
    opts = opts || {};
    var root = document.createElement('div');
    var p = {};
    (st.params || []).forEach(function (q) { p[q.id] = (q.val != null ? q.val : (q.options ? q.options[0].v : q.min)); });

    var cat = LAB.cat(st.cat);
    root.innerHTML =
      '<div class="sthead"><div class="wrap">' +
        '<div class="crumb"><a href="#/">' + LAB.t('الفهرس', 'Index') + '</a><span>›</span>' +
          '<span class="cat"><span class="sw" style="background:' + cat.color + '"></span>' + LAB.pick(cat) + '</span>' +
          '<span>' + LAB.t('المحطة', 'Station') + ' ' + st.num + ' / ' + LAB.stations.length + '</span></div>' +
        '<h1>' + LAB.rich(st.title) + '</h1>' +
        '<div class="sub">' + LAB.rich(st.sub) + '</div>' +
      '</div></div>' +
      '<div class="wrap"><div class="stgrid">' +
        '<div><div class="panel viz" id="viz"></div>' +
          '<div class="vizfoot"><span class="badge" id="livebadge">' + LAB.t('محسوب الآن من المعادلة', 'computed live from the equation') + '</span>' +
          '<span id="viznote"></span></div></div>' +
        '<div><div class="panel" style="margin-bottom:12px"><h4>' + LAB.t('المتغيّرات', 'Variables') + '</h4><div id="params"></div></div>' +
          '<div class="panel"><h4>' + LAB.t('الأرقام', 'Numbers') + '</h4><div class="metrics" id="metrics"></div><div id="table"></div></div></div>' +
      '</div>' +
      '<div class="prose">' +
        '<div class="block"><div class="k">' + LAB.t('الفكرة', 'The idea') + '</div><p>' + LAB.rich(st.idea) + '</p></div>' +
        '<div class="block"><div class="k">' + LAB.t('الحقيقة الفيزيائية', 'The physics') + '</div><p>' + LAB.rich(st.fact) + '</p>' +
          (st.formula ? '<div class="formula">' + st.formula + '</div>' : '') + '</div>' +
        (st.simplified ? '<div class="block simpl"><div class="k">' + LAB.t('إيه اللي مبسّط هنا', 'What is simplified here') + '</div><p>' + LAB.rich(st.simplified) + '</p></div>' : '') +
        '<div class="block take"><div class="k">' + LAB.t('الاستنتاج', 'Takeaway') + '</div><p>' + LAB.rich(st.takeaway) + '</p></div>' +
        (st.sources && st.sources.length ? '<div class="srcs"><b>' + LAB.t('المراجع', 'Sources') + '</b><ul>' +
          st.sources.map(function (s) { return '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + s.label + '</a></li>'; }).join('') + '</ul></div>' : '') +
      '</div>' +
      '<div class="stnav" id="stnav"></div></div>';

    // ---- المتغيّرات
    var pbox = root.querySelector('#params');
    (st.params || []).forEach(function (q) {
      var row = document.createElement('div');
      row.className = 'prow';
      if (q.options) {
        row.innerHTML = '<div class="plab"><span class="nm">' + LAB.rich(q.label) + '</span></div>';
        var sel = document.createElement('select');
        q.options.forEach(function (o) {
          var op = document.createElement('option');
          op.value = o.v; op.textContent = LAB.pick(o.label);
          if (String(o.v) === String(p[q.id])) op.selected = true;
          sel.appendChild(op);
        });
        sel.onchange = function () {
          var v = sel.value;
          p[q.id] = (v !== '' && !isNaN(Number(v))) ? Number(v) : v;
          paint();
        };
        row.appendChild(sel);
      } else {
        row.innerHTML = '<div class="plab"><span class="nm">' + LAB.rich(q.label) + '</span>' +
          '<span class="vl" id="v_' + q.id + '"></span></div>';
        var inp = document.createElement('input');
        inp.type = 'range'; inp.min = q.min; inp.max = q.max; inp.step = q.step || 1; inp.value = p[q.id];
        inp.setAttribute('aria-label', LAB.pick(q.label));
        inp.oninput = function () { p[q.id] = Number(inp.value); paint(); };
        row.appendChild(inp);
        // قيمة معروضة بجانب الاسم
        row._q = q;
      }
      pbox.appendChild(row);
    });

    function showParamValues() {
      (st.params || []).forEach(function (q) {
        if (q.options) return;
        var el = root.querySelector('#v_' + q.id);
        if (!el) return;
        var v = p[q.id];
        var d = q.d != null ? q.d : LAB.dec(q.step || 1);
        el.textContent = LAB.fmt(v, d) + (q.unit ? ' ' + q.unit : '');
      });
    }

    var viz = root.querySelector('#viz');
    var metrics = root.querySelector('#metrics');
    var table = root.querySelector('#table');
    var note = root.querySelector('#viznote');

    function paint() {
      showParamValues();
      var out;
      try { out = st.compute(p); }
      catch (e) { out = { metrics: [{ label: { ar: 'خطأ', en: 'Error' }, value: e.message, tone: 'bad' }] }; }
      metrics.innerHTML = (out.metrics || []).map(function (m) { return metricHTML(m, out); }).join('');
      table.innerHTML = tableHTML(out.table);
      viz.innerHTML = '';
      try {
        if (st.draw) st.draw(viz, p, out);
        else if (out.chart) LAB.drawChart(viz, out.chart);
      } catch (e) {
        viz.innerHTML = '<div class="empty">' + LAB.t('الرسم لم يكتمل: ', 'Drawing failed: ') + e.message + '</div>';
      }
      note.innerHTML = out.note ? LAB.rich(out.note) : '';
      if (opts.onPaint) opts.onPaint(out);
      return out;
    }
    paint();

    // ---- تنقّل
    var l = sorted(), idx = l.findIndex(function (x) { return x.num === st.num; });
    var prev = l[idx - 1], next = l[idx + 1];
    var nav = root.querySelector('#stnav');
    nav.innerHTML =
      (prev ? '<a class="navbtn" href="#/s/' + prev.num + '">' + ICON.back + '<span><span class="n">' +
        LAB.t('السابق', 'Previous') + ' · ' + prev.num + '</span><span class="t">' + LAB.rich(prev.title) + '</span></span></a>' : '<span></span>') +
      (next ? '<a class="navbtn next" href="#/s/' + next.num + '">' + '<span><span class="n">' +
        LAB.t('التالي', 'Next') + ' · ' + next.num + '</span><span class="t">' + LAB.rich(next.title) + '</span></span>' + ICON.fwd + '</a>' : '<span></span>');

    root._paint = paint;
    return root;
  }

  function renderStation(num) {
    var st = LAB.byNum(num);
    if (!st) { renderIndex(); return; }
    var page = buildStation(st);
    app.innerHTML = headerHTML();
    app.appendChild(page);
    wireHeader();
    setTopCount('<span dir="ltr"><b>' + num + '</b> / ' + LAB.stations.length + '</span>');
    // أسهم لوحة المفاتيح للتنقّل
    document.onkeydown = function (e) {
      if (e.target && /input|select|textarea/i.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') { location.hash = '#/s/' + LAB.clamp(num + (LAB.lang === 'ar' ? -1 : 1), 1, LAB.stations.length); }
      if (e.key === 'ArrowLeft') { location.hash = '#/s/' + LAB.clamp(num + (LAB.lang === 'ar' ? 1 : -1), 1, LAB.stations.length); }
    };
  }

  /* ---------------- الفحص الذاتي (?selftest=1) ----------------
     يرسم كل محطة بالعربية والإنجليزية، ويجمع: أخطاء التنفيذ، عدد الأشكال،
     عدد الأرقام المعروضة، وأي نص فيه NaN/undefined/Infinity. */
  function runSelftest() {
    var res = [];
    var host = document.createElement('div');
    host.style.cssText = 'position:absolute;left:-99999px;top:0;width:1200px';
    document.body.appendChild(host);
    var origLang = LAB.lang;
    sorted().forEach(function (st) {
      ['ar', 'en'].forEach(function (lang) {
        LAB.lang = lang;
        var rec = { num: st.num, lang: lang, ok: true, err: null, svg: 0, nodes: 0, metrics: 0, bad: [], sample: [] };
        var holder = document.createElement('div');
        host.appendChild(holder);
        try {
          var page = buildStation(st);
          holder.appendChild(page);
          rec.svg = holder.querySelectorAll('svg').length;
          rec.nodes = holder.querySelectorAll('#viz svg *').length;
          rec.metrics = holder.querySelectorAll('#metrics .metric').length;
          var txt = holder.textContent || '';
          ['NaN', 'undefined', 'Infinity'].forEach(function (bad) {
            if (txt.indexOf(bad) >= 0) rec.bad.push(bad);
          });
          Array.prototype.forEach.call(holder.querySelectorAll('#metrics .metric'), function (m, i) {
            if (i < 3) rec.sample.push(m.textContent.replace(/\s+/g, ' ').trim());
          });
          if (rec.svg < 1 || rec.nodes < 8) { rec.ok = false; rec.err = 'empty drawing'; }
          if (rec.metrics < 2) { rec.ok = false; rec.err = 'too few metrics'; }
          if (rec.bad.length) { rec.ok = false; rec.err = 'bad text: ' + rec.bad.join(','); }
        } catch (e) {
          rec.ok = false; rec.err = e && e.message ? e.message : String(e);
        }
        holder.remove();
        res.push(rec);
      });
    });
    LAB.lang = origLang;
    var fails = res.filter(function (r) { return !r.ok; });
    var pre = document.createElement('pre');
    pre.id = 'selftest';
    pre.textContent = JSON.stringify({ total: res.length, fails: fails.length, records: res }, null, 0);
    document.body.appendChild(pre);
  }

  /* ---------------- الإقلاع ---------------- */
  function boot() {
    if (qs.selftest) { runSelftest(); return; }
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
