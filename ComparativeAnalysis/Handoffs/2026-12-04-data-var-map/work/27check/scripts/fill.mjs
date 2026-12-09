// type a word into rows marked to write of the md twins. Usage: fill.mjs <wt> <rows.json> one|eleven|all|<file with row indexes>
import fs from 'node:fs'; import path from 'node:path';
const [,, WT, rowsFile, mode, outFile] = process.argv; const MD = path.join(WT, 'Reading/Database/templates/by_axis/md');
const rows = JSON.parse(fs.readFileSync(rowsFile)).map((r, i) => ({ ...r, i })).filter((r) => r.key);
let pick;
if (mode === 'one') pick = [rows.find((r) => r.variable === 'ELEMENT_GOD.edge_latent')];
else if (mode === 'ten') { const seen = new Set(['ELEMENT_GOD.edge_latent']); pick = []; for (const r of rows) { if (seen.has(r.variable)) continue; seen.add(r.variable); const same = rows.filter((x) => x.variable === r.variable); pick.push(same[Math.floor(same.length / 2)]); } }
else pick = rows;
const done = []; const byFile = new Map(); for (const r of pick) (byFile.get(r.file) || byFile.set(r.file, []).get(r.file)).push(r);
for (const [file, rs] of byFile) { const f = path.join(MD, file.replace(/\.json$/, '.md')); let lines = fs.readFileSync(f, 'utf8').split('\n');
  for (const r of rs) { const mdkey = r.key.replace(/^candidates\./, ''); const head = `| \`${mdkey.replace(/\|/g, '\\|')}\` · to write |`; const idx = lines.findIndex((l) => l.startsWith(head)); if (idx < 0) throw new Error(`no md row for ${file} ${r.key}`); if (lines[idx] !== `${head}  |`) throw new Error(`md row not empty: ${lines[idx]}`);
    const word = `Checker line ${String(r.i).padStart(3, '0')}, typed in the md.`; lines[idx] = `${head} ${word} |`; done.push({ ...r, word }); }
  fs.writeFileSync(f, lines.join('\n')); }
fs.writeFileSync(outFile, JSON.stringify(done, null, 1)); console.log(`typed ${done.length} lines into ${byFile.size} md twins`);
