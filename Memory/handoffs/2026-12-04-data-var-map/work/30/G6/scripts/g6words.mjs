// G6 S3 (the check of G6): words still typed in code, written into the station. Every word is read from the code of
// the given tree by the pattern beside it, never retyped. A key that holds other words stops the script. Each write
// adds a $provenance row. usage: node g6words.mjs <worktree> [--dry]
import fs from 'node:fs'; import path from 'node:path';
const WT = path.resolve(process.argv[2]); const DRY = process.argv.includes('--dry');
const SRC = path.join(WT, 'Elementum_App/src/components/'); const ST = path.join(WT, 'Reading/Database/templates/by_axis/json/');
const src = (f) => fs.readFileSync(SRC + f, 'utf8');
const grab = (f, re) => { const m = re.exec(src(f)); if (!m) throw new Error(`pattern not in ${f}: ${re}`); return m; };
const lineOf = (f, piece) => src(f).split('\n').findIndex((l) => l.includes(piece)) + 1;
const W = []; const HEAD = (await import('node:child_process')).execFileSync('git', ['-C', WT, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
// 1. the list label of the measures and its fallback (MetricBars.jsx:16, :29): code.MetricBars.stand_words frame
{ const a = grab('journey/MetricBars.jsx', /aria-label=\{`\$\{m\.functionLabel\}( metrics)`\}/);
  const b = grab('journey/MetricBars.jsx', /aria-label=\{`\$\{m\.functionLabel \|\| m\.function \|\| '([^']+)'\}( metrics)`\}/);
  if (a[1] !== b[2]) throw new Error('the two list labels differ: stop and report');
  W.push({ file: '00_NAMED/LEVEL/levels.json', keys: ['stand', 'frame', 'aria', 'list'], words: `{label}${a[1]}`, variable: 'code.MetricBars.stand_words', place: `journey/MetricBars.jsx:${lineOf('journey/MetricBars.jsx', '${m.functionLabel} metrics')}, :${lineOf('journey/MetricBars.jsx', "|| 'Function'} metrics")}`, note: 'aria.list: what a screen reader reads on the list of a function\'s measures. {label} is the function\'s name.' });
  W.push({ file: '00_NAMED/LEVEL/levels.json', keys: ['stand', 'frame', 'aria', 'list_fallback'], words: b[1], variable: 'code.MetricBars.stand_words', place: `journey/MetricBars.jsx:${lineOf('journey/MetricBars.jsx', "|| 'Function'} metrics")}`, note: 'aria.list_fallback: the {label} of aria.list when the measures name no function.' }); }
// 2. the number words (DepthViews.jsx:31 NUMW, the {number} of code.DepthViews.seatHead): one word for each count 0 to 10
{ const m = grab('journey/DepthViews.jsx', /const NUMW = \[([^\]]+)\];/); const words = [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
  if (words.length !== 11) throw new Error('NUMW is not eleven words');
  const n = grab('journey/DomainsViews.jsx', /const NUM = \[([^\]]+)\];/); const nw = [...n[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
  nw.forEach((w, i) => { if (w !== (i === 0 ? words[0].toLowerCase() : words[i])) throw new Error(`DomainsViews.jsx NUM[${i}] is not NUMW's word: stop and report`); });
  words.forEach((w, i) => W.push({ file: 'TEMPLATED/tpl_domains.json', keys: ['number_words', String(i)], words: w, variable: 'code.DepthViews.NUMW', place: `journey/DepthViews.jsx:${lineOf('journey/DepthViews.jsx', 'const NUMW = [')}`, note: i ? null : 'The number word of a count of seats, 0 to 10, as DepthViews.jsx NUMW typed it (capital first). The seat head takes it in lower case. DomainsViews.jsx NUM typed the same words to 7, with "no" in lower case.' })); }
const byFile = {};
for (const w of W) (byFile[w.file] ||= []).push(w);
for (const [file, list] of Object.entries(byFile)) {
  const p = ST + file; const text = fs.readFileSync(p, 'utf8'); const doc = JSON.parse(text);
  if (JSON.stringify(doc, null, 2) + '\n' !== text) throw new Error(`${file} is not in the layout written back`);
  const rows = new Map();
  for (const w of list) {
    let o = doc.candidates; for (const k of w.keys.slice(0, -1)) o = (o[k] ||= {});
    const last = w.keys[w.keys.length - 1];
    if (last in o && o[last] !== w.words) throw new Error(`${file} ${w.keys.join('.')} holds other words: stop and report`);
    o[last] = w.words;
    const top = w.keys.slice(0, w.keys[0] === 'stand' ? 3 : 1).join('.');
    const r = rows.get(top) || { field: top, variable: w.variable, forms: [], adopted_from: `app code, the words as the app held them at commit ${HEAD} (9 December 2026): components/${w.place}`, date: '2026-12-09', ruling: 'owner Q31 and Q33 (7 December 2026): every reading word has its station JSON as the one source. B26 G6, the check of G6 (S3): words still typed in code. Read from the code by work/30/G6/scripts/g6words.mjs, never retyped.', batch: 'B26 G6', note: '' };
    r.forms.push(w.keys.slice(w.keys[0] === 'stand' ? 3 : 1).join('.')); if (w.note) r.note = (r.note ? r.note + ' ' : '') + w.note; rows.set(top, r);
  }
  doc.$provenance = [...(doc.$provenance || []), ...rows.values()];
  console.log(`${file}: ${list.length} words${DRY ? ' (dry)' : ''}: ${list.map((w) => `${w.keys.join('.')}=${JSON.stringify(w.words)}`).join(', ')}`);
  if (!DRY) fs.writeFileSync(p, JSON.stringify(doc, null, 2) + '\n');
}
