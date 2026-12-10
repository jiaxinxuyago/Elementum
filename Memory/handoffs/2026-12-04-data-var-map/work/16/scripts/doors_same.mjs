// node doors_same.mjs <shots dir> : each page of the reading from the name against the same page from the seal, pixel by pixel.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const sharp = createRequire('/home/user/elementum/Elementum_App/package.json')('sharp');
const [dir] = process.argv.slice(2); let same = 0; const diff = [];
for (const f of fs.readdirSync(dir).filter((x) => /_name_p\d+\.png$/.test(x)).sort()) {
  const g = f.replace('_name_', '_seal_');
  if (!fs.existsSync(`${dir}/${g}`)) { diff.push(`${f}: no seal page`); continue; }
  const [a, b] = await Promise.all([sharp(`${dir}/${f}`).raw().toBuffer(), sharp(`${dir}/${g}`).raw().toBuffer()]);
  if (a.equals(b)) same++; else diff.push(`${f} against ${g} differ`);
}
console.log(`name door against seal door: ${same} pages pixel identical, ${diff.length} differ`); diff.forEach((d) => console.log('  ' + d));
