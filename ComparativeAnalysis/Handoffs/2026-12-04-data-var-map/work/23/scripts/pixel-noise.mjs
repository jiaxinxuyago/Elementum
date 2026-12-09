// The pixel noise between two captures of tools/qa-words-same.mjs: how many screenshots differ, by how many pixels
// (a pixel differs when a channel moves by more than 16, as in the tool's compare), by route.
//   node pixel-noise.mjs <dirA> <dirB>      (run from Elementum_App: it needs sharp)
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const sharp = createRequire(path.join(process.cwd(), 'x.js'))('sharp');
const [a, b] = process.argv.slice(2); const A = JSON.parse(fs.readFileSync(path.join(a, 'screens.json'), 'utf8')); const B = JSON.parse(fs.readFileSync(path.join(b, 'screens.json'), 'utf8'));
const raw = (d, f) => sharp(path.join(d, 'shots', f)).raw().toBuffer({ resolveWithObject: true });
let n = 0; let same = 0; const diffs = []; const by = {};
for (const k of Object.keys(A)) {
  if (!(k in B) || !A[k].shot || !B[k].shot) continue; n++;
  if (fs.readFileSync(path.join(a, 'shots', A[k].shot)).equals(fs.readFileSync(path.join(b, 'shots', B[k].shot)))) { same++; continue; }
  const x = await raw(a, A[k].shot); const y = await raw(b, B[k].shot); let d = 0; const ch = x.info.channels;
  if (x.data.length !== y.data.length) d = Infinity; else for (let i = 0; i < x.data.length; i += ch) if (Math.abs(x.data[i] - y.data[i]) > 16 || Math.abs(x.data[i + 1] - y.data[i + 1]) > 16 || Math.abs(x.data[i + 2] - y.data[i + 2]) > 16) d++;
  diffs.push([k, d]); if (d) { const r = k.split('|')[2]; by[r] = (by[r] || 0) + 1; }
}
const over = diffs.filter(([, d]) => d > 0).sort((p, q) => q[1] - p[1]); const px = 390 * 844;
console.log(`${n} screenshots in both, ${same} the same file, ${diffs.length - over.length} with no pixel over the threshold, ${over.length} with pixels that differ`);
if (over.length) {
  const q = (f) => over[Math.min(over.length - 1, Math.floor(over.length * f))][1];
  console.log(`  pixels that differ on those: most ${over[0][1]} (${(100 * over[0][1] / px).toFixed(2)}% of the frame), median ${q(0.5)}, least ${over[over.length - 1][1]}`);
  console.log(`  by size: over 1000 px ${over.filter(([, d]) => d > 1000).length}, 101 to 1000 ${over.filter(([, d]) => d > 100 && d <= 1000).length}, 11 to 100 ${over.filter(([, d]) => d > 10 && d <= 100).length}, 1 to 10 ${over.filter(([, d]) => d <= 10).length}`);
  console.log(`  by route: ${Object.entries(by).sort((p, q2) => q2[1] - p[1]).map(([r, c]) => `${r} ${c}`).join(', ')}`);
  for (const [k, d] of over.slice(0, 5)) console.log(`    ${d}  ${k}`);
}
