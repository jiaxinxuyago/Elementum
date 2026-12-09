// pix.mjs <dirA> <dirB> [route filter] : for the screens both walks hold, where the screenshots differ (bounding box), and the words
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const require = createRequire('/home/user/elementum/Elementum_App/package.json'); const sharp = require('sharp');
const [a, b, filt] = process.argv.slice(2);
const A = JSON.parse(fs.readFileSync(path.join(a, 'screens.json'), 'utf8')), B = JSON.parse(fs.readFileSync(path.join(b, 'screens.json'), 'utf8'));
const w = (S, k) => { const r = S[k]; const f = r.same_as ? S[r.same_as] : r; return f ? f.text + '\u0000' + f.labels : null; };
let n = 0, ident = 0, textSame = 0; const rows = [];
for (const k of Object.keys(A)) {
  if (!(k in B) || (filt && !k.includes(filt))) continue; n++;
  if (w(A, k) === w(B, k)) textSame++;
  const sa = A[k].shot, sb = B[k].shot; if (!sa || !sb) continue;
  const fa = path.join(a, 'shots', sa), fb = path.join(b, 'shots', sb);
  if (fs.readFileSync(fa).equals(fs.readFileSync(fb))) { ident++; continue; }
  const x = await sharp(fa).raw().toBuffer({ resolveWithObject: true }), y = await sharp(fb).raw().toBuffer({ resolveWithObject: true });
  if (x.info.width !== y.info.width || x.info.height !== y.info.height) { rows.push([k, 'size differs']); continue; }
  const ch = x.info.channels; let c = 0, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let i = 0, p = 0; i < x.data.length; i += ch, p++) if (Math.abs(x.data[i] - y.data[i]) > 16 || Math.abs(x.data[i + 1] - y.data[i + 1]) > 16 || Math.abs(x.data[i + 2] - y.data[i + 2]) > 16) { c++; const px = p % x.info.width, py = (p / x.info.width) | 0; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; }
  if (c) rows.push([k, `${c} px in box x ${x0}..${x1}, y ${y0}..${y1} of ${x.info.width}x${x.info.height}`]); else ident++;
}
console.log(`${n} screens in both, ${textSame} the same words, ${ident} screenshots identical or within the tool's tolerance, ${rows.length} apart`);
for (const [k, s] of rows) console.log(`  ${k}: ${s}`);
