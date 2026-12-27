// build.mjs — يدمج القالب والمحرّك والمحطات في ملف HTML واحد.
import fs from 'fs';
const rd = p => fs.readFileSync(p, 'utf8');
const tpl = rd('src/template.html');
const core = rd('src/core.js');
const viz = rd('src/viz.js');
const dir = 'src/stations';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'))
  .sort((a, b) => parseInt(a.match(/station-(\d+)/)[1]) - parseInt(b.match(/station-(\d+)/)[1]));
const st = files.map(f => rd(dir + '/' + f)).join('\n');
try { new Function('LAB','window', st); } catch (e) { console.error('STATION SYNTAX ERROR:', e.message); process.exit(1); }
const banner = "window.LAB=window.LAB||{};LAB.VERSION='1.0.0';\n";
const out = tpl
  .replace('/*__CORE__*/', () => banner + core + '\n' + viz)
  .replace('/*__STATIONS__*/', () => st);
fs.writeFileSync('Aviation-Lab.html', out);
const nums = files.map(f => parseInt(f.match(/station-(\d+)/)[1]));
console.log('stations:', files.length, 'range', nums[0] + '-' + nums[nums.length - 1]);
const missing = []; for (let i = 1; i <= 100; i++) if (!nums.includes(i)) missing.push(i);
if (missing.length) console.log('missing:', missing.join(','));
console.log('size:', (out.length / 1024).toFixed(0) + ' KB');
