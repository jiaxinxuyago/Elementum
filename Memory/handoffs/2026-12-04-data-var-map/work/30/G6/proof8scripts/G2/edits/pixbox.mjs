// where two screenshots differ: the box of the differing pixels, for the screens the compare lists over the control
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp';
const [A, B, C, REPORT] = process.argv.slice(2);
const ld = (d) => { const j = JSON.parse(fs.readFileSync(d + '/screens.json', 'utf8')); return j.screens || j; };
const SA = ld(A), SB = ld(B), SC = ld(C);
const keys = fs.readFileSync(REPORT, 'utf8').split('\n').filter((l) => /pixels differ, control/.test(l)).map((l) => l.trim().replace(/: \d+ pixels differ, control \d+$/, ''));
const raw = async (d, f) => sharp(path.join(d, 'shots', f)).raw().toBuffer({ resolveWithObject: true });
const box = (x, y) => { const { width: w, height: h, channels: c } = x.info; let n = 0, x0 = w, y0 = h, x1 = -1, y1 = -1; if (x.info.width !== y.info.width || x.info.height !== y.info.height) return 'sizes differ'; for (let i = 0; i < w * h; i++) { let d = false; for (let k = 0; k < c; k++) if (x.data[i * c + k] !== y.data[i * c + k]) { d = true; break; } if (d) { n++; const px = i % w, py = (i / w) | 0; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; } } return n ? `${n} px in x ${x0}..${x1}, y ${y0}..${y1} of ${w}x${h}` : 'same pixels'; };
const sums = {};
for (const k of keys) {
  if (!SA[k]?.shot || !SB[k]?.shot) { console.log(k, 'no shot'); continue; }
  const a = await raw(A, SA[k].shot), b = await raw(B, SB[k].shot); const c = SC[k]?.shot ? await raw(C, SC[k].shot) : null;
  const ab = box(a, b); const ac = c ? box(a, c) : 'no control shot'; const bc = c ? box(b, c) : '';
  console.log(`${k.slice(0, 110)}\n    A-B: ${ab} | A-C: ${ac} | B-C: ${bc}`);
}
