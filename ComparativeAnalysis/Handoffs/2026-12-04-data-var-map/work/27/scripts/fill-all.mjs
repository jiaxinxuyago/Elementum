// Scratch proof: types a line into every row marked to write that names its own key (B32), and records what each
// row was (its variable, member and slot), so verify-all.mjs can check where each line is read.
//   node fill-all.mjs <repo root> <out json>
import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve(process.argv[2]);
const { twinTargets, toWritePlace } = await import(path.join(root, 'Elementum_App/tools/datamap/stationMd.mjs'));
const want = []; let n = 0;
for (const t of twinTargets()) {
  const j = JSON.parse(fs.readFileSync(t.json, 'utf8'));
  const rows = ((j.__to_write && j.__to_write.slots) || []).filter((x) => x.key !== undefined);
  if (!rows.length) continue;
  const lines = fs.readFileSync(t.md, 'utf8').split('\n');
  for (const x of rows) {
    const p = toWritePlace(j, x);
    if (!p.key) throw new Error(`${t.rel} ${x.slot}: ${p.why}`);
    const head = `| \`${p.key.replace(/\|/g, '\\|')}\` · to write |`;
    const at = lines.findIndex((l) => l === `${head}  |`);
    if (at < 0) throw new Error(`${t.rel}: no empty row at ${p.key}`);
    n++;
    const word = `Scratch line ${n} for ${x.variable}, ${x.slot}.`;
    lines[at] = `${head} ${word} |`;
    want.push({ file: path.relative(root, t.json).split(path.sep).join('/'), key: x.key, variable: x.variable, member: x.member, slot: x.slot, word });
  }
  fs.writeFileSync(t.md, lines.join('\n'));
}
fs.writeFileSync(process.argv[3], JSON.stringify(want, null, 1));
console.log(`typed ${n} lines into rows marked to write`);
