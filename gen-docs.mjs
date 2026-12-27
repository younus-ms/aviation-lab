// gen-docs.mjs — يولّد docs/stations.md وSOURCES.md من ملفات المحطات نفسها.
import fs from 'fs';
const dir = 'src/stations';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort((a, b) => parseInt(a.match(/(\d+)/)[1]) - parseInt(b.match(/(\d+)/)[1]));
const LAB = { stations: [], C: {}, define(s) { this.stations.push(s); }, T: (ar, en) => ({ ar, en }), m: () => ({}), pv: (id, ar, en, u, mn, mx, st, val, d) => ({ id, label: { ar, en }, unit: u, min: mn, max: mx, step: st, val, d }), sel: (id, ar, en, o) => ({ id, label: { ar, en }, options: o }), ax: () => ({}), isa: () => ({ T: 0, p: 0, rho: 0, a: 0 }), fmt: v => String(v), t: (a, b) => b, pick: o => (o && o.en) || '', rich: o => String(o), clamp: (v, a, b) => v, rad: d => d, deg: r => r };
global.LAB = LAB; global.window = { LAB };
for (const f of files) { new Function('LAB', 'window', fs.readFileSync(dir + '/' + f, 'utf8'))(LAB, global.window); }
LAB.stations.sort((a, b) => a.num - b.num);
const CATS = [['aero', 'الديناميكا الهوائية', 'Aerodynamics'], ['perf', 'ميكانيكا الطيران والأداء', 'Flight mechanics & performance'], ['stab', 'الاتزان والتحكّم', 'Stability & control'], ['sys', 'الأنظمة والمحرّكات', 'Systems & powerplant'], ['inst', 'الأجهزة والأفينيونكس', 'Instruments & avionics'], ['nav', 'الملاحة', 'Navigation'], ['atc', 'المراقبة الجوية والمجال الجوي', 'ATC & airspace'], ['wx', 'الطقس', 'Weather'], ['ops', 'المطارات والتشغيل', 'Airports & operations'], ['hf', 'السلامة والعوامل البشرية', 'Safety & human factors']];
const catName = id => { const c = CATS.find(x => x[0] === id); return c ? c : [id, id, id]; };
// stations.md
let md = '# المحطات · Stations\n\nمئة محطة، عشرة تصنيفات. كل محطة بتحسب من معادلاتها وترسم من نفس الأرقام.\n\nA hundred stations across ten categories. Each one computes from its equations and draws from the same numbers.\n\n';
for (const c of CATS) {
  const list = LAB.stations.filter(s => s.cat === c[0]);
  md += `## ${c[1]} — ${c[2]} (${list.length})\n\n| # | المحطة | Station | المتغيّرات | Variables |\n|---|---|---|---|---|\n`;
  for (const s of list) {
    const pv = (s.params || []).map(q => q.label.ar).join('، ');
    const pe = (s.params || []).map(q => q.label.en).join(', ');
    md += `| ${s.num} | ${s.title.ar} | ${s.title.en} | ${pv} | ${pe} |\n`;
  }
  md += '\n';
}
fs.writeFileSync('docs/stations.md', md);
// SOURCES.md
let so = `# المصادر · Sources

## المحرّك والحساب · The engine and the computation

المختبر ملف HTML واحد بدون أي مكتبة خارجية. كل رقم على الشاشة يُحسب في المتصفح عند كل تغيير من المعادلات المكتوبة في ملف المحطة نفسها، ولا توجد قيم محفوظة أو رسومات جاهزة. الرسم كله SVG مبني من نفس الأرقام.

The lab is a single HTML file with no external library. Every number on screen is computed in the browser on each change from the equations written in the station's own file; there are no stored values and no canned diagrams. All drawing is SVG built from those same numbers.

الثوابت المستخدمة في كل المحطات (في \`src/core.js\`، كائن \`LAB.C\`):

| Constant | Value | Meaning |
|---|---|---|
| g | 9.80665 m/s² | standard gravity |
| R | 287.05287 J/(kg·K) | specific gas constant, dry air |
| T₀ | 288.15 K | ISA sea-level temperature |
| p₀ | 101325 Pa | ISA sea-level pressure |
| ρ₀ | 1.225 kg/m³ | ISA sea-level density |
| L | 0.0065 K/m | tropospheric lapse rate |
| γ | 1.4 | ratio of specific heats |
| 1 kt | 0.514444 m/s | knot |
| 1 ft | 0.3048 m | foot |
| 1 NM | 1852 m | nautical mile |

كل محطة ليها قائمة مراجعها الخاصة تحت، وأي تبسيط مكتوب جوه المحطة على الشاشة وفي الجدول هنا.

Each station's own references are listed below, and every simplification is stated inside the station on screen and in the table here.

---

## المراجع والتبسيط لكل محطة · Per-station references and simplifications

| # | Station | References | ما تم تبسيطه · What is simplified |
|---|---|---|---|
`;
for (const s of LAB.stations) {
  const refs = (s.sources || []).map(r => `[${r.label}](${r.url})`).join('<br>');
  const simp = s.simplified ? s.simplified.ar + '<br>' + s.simplified.en : 'لا يوجد تبسيط جوهري · no material simplification';
  so += `| ${s.num} | ${s.title.ar} / ${s.title.en} | ${refs} | ${simp} |\n`;
}
fs.writeFileSync('SOURCES.md', so);
console.log('wrote docs/stations.md and SOURCES.md', LAB.stations.length);
