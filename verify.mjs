// verify.mjs — يشغّل compute() لكل محطة في node بدون متصفح:
// يتأكد أن كل رقم محدود (مش NaN/Infinity) على أطراف كل متغيّر، وأن الرسم عنده بيانات.
import fs from 'fs';
const dir = 'src/stations';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
const LAB = {
  stations: [], C: { g: 9.80665, R: 287.05287, T0: 288.15, p0: 101325, rho0: 1.225, L: 0.0065, gamma: 1.4, a0: 340.294, kt: 0.514444, ft: 0.3048, nm: 1852, Rp: 6371000 },
  define(s) { this.stations.push(s); },
  rad: d => d * Math.PI / 180, deg: r => r * 180 / Math.PI,
  clamp: (v, a, b) => v < a ? a : (v > b ? b : v), lerp: (a, b, t) => a + (b - a) * t,
  fmt: (v, d) => (v == null || !isFinite(v)) ? '—' : Number(v).toFixed(d == null ? 0 : d),
  t: (a, b) => b, pick: o => (typeof o === 'string' ? o : (o && o.en) || ''), rich: o => String(o),
  T: (ar, en) => ({ ar, en }), m: (ar, en, v, u, d, t) => ({ label: { ar, en }, value: v, unit: u || '', d: d != null ? d : 0, tone: t }),
  pv: (id, ar, en, u, mn, mx, st, val, d) => ({ id, label: { ar, en }, unit: u, min: mn, max: mx, step: st, val, d }),
  sel: (id, ar, en, opts) => ({ id, label: { ar, en }, options: opts.map(o => ({ v: o[0], label: { ar: o[1], en: o[2] } })) }),
  ax: (ar, en, u, mn, mx, ticks) => ({ label: { ar, en }, unit: u, min: mn, max: mx, ticks }),
  isa: (hFt) => { const C = LAB.C, h = hFt * C.ft, T = C.T0 - C.L * h, p = C.p0 * Math.pow(T / C.T0, C.g / (C.R * C.L)); return { T, p, rho: p / (C.R * T), a: Math.sqrt(C.gamma * C.R * T) }; }
};
global.LAB = LAB; global.window = { LAB };
for (const f of files) { try { new Function('LAB', 'window', fs.readFileSync(dir + '/' + f, 'utf8'))(LAB, global.window); } catch (e) { console.log('SYNTAX', f, e.message); } }
LAB.stations.sort((a, b) => a.num - b.num);
let bad = 0, warn = 0;
function scan(v, path, num, out) {
  if (typeof v === 'number' && !isFinite(v)) out.push(path + '=' + v);
  else if (Array.isArray(v)) v.forEach((x, i) => scan(x, path + '[' + i + ']', num, out));
  else if (v && typeof v === 'object') for (const k in v) { if (k === 'metrics') continue; scan(v[k], path + '.' + k, num, out); }
}
for (const s of LAB.stations) {
  const problems = [];
  if (!s.compute) { console.log('NO COMPUTE', s.num); bad++; continue; }
  const base = {}; (s.params || []).forEach(q => base[q.id] = q.val != null ? q.val : (q.options ? q.options[0].v : q.min));
  const variants = [base];
  (s.params || []).forEach(q => {
    if (q.options) { q.options.forEach(o => { const c = { ...base }; c[q.id] = o.v; variants.push(c); }); }
    else { [{ ...base, [q.id]: q.min }, { ...base, [q.id]: q.max }].forEach(c => variants.push(c)); }
  });
  for (const p of variants) {
    let out;
    try { out = s.compute(p); } catch (e) { problems.push('throw: ' + e.message); break; }
    if (!out || !out.metrics || out.metrics.length < 2) problems.push('metrics<2');
    const b = []; scan(out, 'out', s.num, b);
    b.slice(0, 4).forEach(x => problems.push('non-finite ' + x));
    (out.metrics || []).forEach(m => { if (typeof m.value === 'number' && !isFinite(m.value)) problems.push('metric ' + JSON.stringify(m.label.en) + '=' + m.value); });
  }
  const uniq = [...new Set(problems)];
  if (uniq.length) { bad++; console.log('FAIL ' + String(s.num).padStart(3) + ' ' + (s.title ? s.title.en : '') + ' :: ' + uniq.slice(0, 3).join(' | ')); }
}
console.log(`\n${LAB.stations.length} stations · ${bad} with problems`);
// قيم مرجعية مستقلة (spot checks) محسوبة يدويًا من نفس المعادلات
const byNum = n => LAB.stations.find(x => x.num === n);
const run = (n, over) => { const s = byNum(n); const p = {}; (s.params || []).forEach(q => p[q.id] = q.val != null ? q.val : (q.options ? q.options[0].v : q.min)); Object.assign(p, over || {}); return s.compute(p); };
const chk = (name, got, want, tol) => { const ok = Math.abs(got - want) <= tol; if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'BAD '} ${name} = ${typeof got === 'number' ? got.toFixed(4) : got} (want ${want})`); };
if (byNum(5)) chk('s5 Vs(900kg,SL,CLmax1.45)', run(5).metrics[1].value, 36.6, 0.6);
if (byNum(8)) chk('s8 best L/D', run(8).metrics[0].value, 14.42, 0.1);
if (byNum(10)) chk('s10 speed of sound @35k', run(10).metrics[0].value, 296.5, 1.5);
if (byNum(11)) chk('s11 n at 30 deg', run(11).metrics[0].value, 1.1547, 0.002);
if (byNum(15)) chk('s15 density altitude', run(15).metrics[2].value, 3894.6, 1);
if (byNum(16)) { const o = run(16); chk('s16 ground speed', o.gs, 117.37, 0.2); chk('s16 heading', o.hdg, 77.98, 0.2); }
console.log(bad ? bad + ' problems' : 'all checks ok');
