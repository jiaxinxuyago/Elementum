// node allpairs.mjs <dir> <main runs, comma> <branch runs, comma> : for every capture key, the pixel content of each run, grouped.
// Passes when every render a branch run made was also made by a main run (so the branch never drew a screen main did not).
import fs from 'node:fs';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
const sharp = createRequire('/home/user/elementum/Elementum_App/package.json')('sharp');
const [dir, ms, bs] = process.argv.slice(2); const M = ms.split(','); const B = bs.split(',');
const keys = fs.readdirSync(dir).filter((f) => f.endsWith(`_${M[0]}.png`)).map((f) => f.slice(0, -(M[0].length + 5))).sort();
let ok = 0; const bad = []; const lines = [];
for (const k of keys) {
  const h = {};
  for (const r of [...M, ...B]) { const f = `${dir}/${k}_${r}.png`; h[r] = fs.existsSync(f) ? crypto.createHash('sha256').update(await sharp(f).raw().toBuffer()).digest('hex').slice(0, 12) : 'missing'; }
  const mains = new Set(M.map((r) => h[r])); const good = B.every((r) => mains.has(h[r]));
  if (good) ok++; else bad.push(k);
  lines.push(`${k}: ${[...M, ...B].map((r) => `${r}=${h[r]}`).join(' ')}${good ? '' : '  BRANCH RENDER NOT SEEN ON MAIN'}`);
}
fs.writeFileSync(`${dir}/allpairs.txt`, lines.join('\n') + '\n');
console.log(`${keys.length} captures. Main runs ${M.join(', ')}. Branch runs ${B.join(', ')}. Every branch render also made by main: ${ok} of ${keys.length}.`);
const distinct = lines.filter((l) => new Set(l.split(' ').slice(1).map((x) => x.split('=')[1])).size > 1).length;
console.log(`Captures where the runs did not all agree (run noise, seen on main against main too): ${distinct}.`);
bad.forEach((k) => console.log('  ' + k)); process.exit(bad.length ? 1 : 0);
