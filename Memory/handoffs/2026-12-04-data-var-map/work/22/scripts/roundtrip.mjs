// roundtrip.mjs <repo copy>: read every twin back, put every editable word it holds into its JSON (even when
// unchanged), write the JSON in its own layout, and compare the bytes with the file on disk. Proves the md
// encoding loses nothing for every word and the writer keeps every station file byte for byte.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(process.argv[2]);
const m = await import(path.join(root, 'Elementum_App/tools/datamap/stationMd.mjs'));
let files = 0, words = 0, bad = [];
for (const x of m.twinTargets()) {
  const text = fs.readFileSync(x.json, 'utf8');
  const t = JSON.parse(text);
  const p = m.parseTwin(fs.readFileSync(x.md, 'utf8'));
  const leaf = new Map(m.leavesOf(t.candidates).map((l) => [l.key, l]));
  for (const r of p.rows) {
    if (r.toWrite) continue; // a row marked to write: no word in the JSON yet
    const l = leaf.get(r.key);
    if (!l) { bad.push(`${x.rel} ${r.key}: no leaf`); continue; }
    let o = t.candidates; for (const s of l.steps.slice(0, -1)) o = o[s];
    o[l.steps[l.steps.length - 1]] = r.word; words++;
  }
  const indent = (/^\{\r?\n( +|\t)/.exec(text) || [null, '  '])[1];
  const out = JSON.stringify(t, null, indent) + (text.endsWith('\n') ? '\n' : '');
  if (out !== text) bad.push(`${x.rel}: bytes differ`);
  files++;
}
console.log(`${files} station files, ${words} words read back from the md and written in: ${bad.length ? `${bad.length} differ` : 'every file byte for byte the same'}`);
for (const b of bad.slice(0, 20)) console.log('  ' + b);
process.exit(bad.length ? 1 : 0);
