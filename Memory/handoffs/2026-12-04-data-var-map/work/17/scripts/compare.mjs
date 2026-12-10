// node compare.mjs <dir> <sufA> <sufB> : every png pair <key>_<sufA>.png and <key>_<sufB>.png, pixel by pixel, and the texts.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const sharp = createRequire('/home/user/elementum/Elementum_App/package.json')('sharp');
const [dir, a, b] = process.argv.slice(2);
const keys = fs.readdirSync(dir).filter((f) => f.endsWith(`_${a}.png`)).map((f) => f.slice(0, -(a.length + 5))).sort();
let same = 0; const diff = [];
for (const k of keys) {
  const fa = `${dir}/${k}_${a}.png`; const fb = `${dir}/${k}_${b}.png`;
  if (!fs.existsSync(fb)) { diff.push(`${k}: no ${b} capture`); continue; }
  const [x, y] = await Promise.all([sharp(fa).raw().toBuffer({ resolveWithObject: true }), sharp(fb).raw().toBuffer({ resolveWithObject: true })]);
  if (x.info.width !== y.info.width || x.info.height !== y.info.height) { diff.push(`${k}: size differs`); continue; }
  let n = 0; for (let i = 0; i < x.data.length; i++) if (x.data[i] !== y.data[i]) n++;
  if (n) diff.push(`${k}: ${n} channel values differ`); else same++;
}
const extraB = fs.readdirSync(dir).filter((f) => f.endsWith(`_${b}.png`)).map((f) => f.slice(0, -(b.length + 5))).filter((k) => !keys.includes(k));
const ta = JSON.parse(fs.readFileSync(`${dir}/texts_${a}.json`)); const tb = JSON.parse(fs.readFileSync(`${dir}/texts_${b}.json`));
const tdiff = [...new Set([...Object.keys(ta), ...Object.keys(tb)])].filter((k) => JSON.stringify(ta[k]) !== JSON.stringify(tb[k]));
console.log(`${a} against ${b}: ${keys.length} captures, ${same} pixel identical, ${diff.length} differ, ${extraB.length} only in ${b}. Texts: ${Object.keys(ta).length} keys, ${tdiff.length} differ.`);
for (const d of [...diff, ...extraB.map((k) => `${k}: only in ${b}`), ...tdiff.map((k) => `text ${k} differs`)]) console.log('  ' + d);
process.exit(diff.length || extraB.length || tdiff.length ? 1 : 0);
