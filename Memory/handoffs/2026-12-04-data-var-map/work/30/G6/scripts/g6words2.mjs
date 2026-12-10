// G6 S3, part two: the J list words of ReadingDayMasterCard.jsx (G5's list), read from the code, never retyped.
// usage: node g6words2.mjs <worktree> [--dry]
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const WT = path.resolve(process.argv[2]); const DRY = process.argv.includes('--dry');
const HEAD = execFileSync('git', ['-C', WT, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
const F = 'reading/ReadingDayMasterCard.jsx'; const text = fs.readFileSync(path.join(WT, 'Elementum_App/src/components', F), 'utf8');
const grab = (re) => { const m = re.exec(text); if (!m) throw new Error(`pattern not in ${F}: ${re}`); return m; };
const lineOf = (piece) => text.split('\n').findIndex((l) => l.includes(piece)) + 1;
const ST = path.join(WT, 'Reading/Database/templates/by_axis/json/');
const write = (file, edits, row) => {
  const p = ST + file; const t = fs.readFileSync(p, 'utf8'); const doc = JSON.parse(t);
  if (JSON.stringify(doc, null, 2) + '\n' !== t) throw new Error(`${file} is not in the layout written back`);
  for (const [keys, words] of edits) { let o = doc.candidates; for (const k of keys.slice(0, -1)) o = o[k]; const last = keys[keys.length - 1]; if (last in o && o[last] !== words) throw new Error(`${file} ${keys.join('.')} holds other words`); o[last] = words; }
  doc.$provenance = [...(doc.$provenance || []), { ...row, adopted_from: `app code, the words as the app held them at commit ${HEAD} (9 December 2026): components/${row.place}`, date: '2026-12-09', ruling: 'owner Q31 and Q33 (7 December 2026): every reading word has its station JSON as the one source. B26 G6, the check of G6 (S3): the J list words of ReadingDayMasterCard.jsx (G5). Read from the code by work/30/G6/scripts/g6words2.mjs, never retyped.', batch: 'B26 G6' }];
  delete doc.$provenance[doc.$provenance.length - 1].place;
  console.log(`${file}${DRY ? ' (dry)' : ''}: ${edits.map(([k, w]) => `${k.join('.')}=${JSON.stringify(w)}`).join(', ')}`);
  if (!DRY) fs.writeFileSync(p, JSON.stringify(doc, null, 2) + '\n');
};
// the titles of the three groups of energies (GROUP, lines 27 to 29): code.MergedViews.pillOf, a form group of each pole
const g = { release: grab(/friction: \{ pill: 'fric', icon: 'ar-down', label: 'Release', title: '([^']+)' \}/)[1], grow: grab(/catalyst: \{ pill: 'cat', icon: 'ar-up', label: 'Grow', title: '([^']+)' \}/)[1], keep: grab(/balanced: \{ pill: 'cond', icon: 'ic-balanced', label: 'Balanced', title: '([^']+)' \}/)[1] };
write('00_NAMED/POLE/poles.json', Object.entries(g).map(([pole, w]) => [['pill', pole, 'group'], w]), { field: 'pill', variable: 'code.MergedViews.pillOf', forms: ['group'], place: `${F}:${lineOf("title: 'Release these'")} to ${lineOf("title: 'Keep the mix'")}`, note: 'group: the title over a group of energies on the Day Master page (ReadingDayMasterCard.jsx GROUP), one for each pole.' });
// the tail of the aria label of an energy row (line 35): tpl_relation_row · aria_tail, a form beside open_page
write('TEMPLATED/tpl_relation_row.json', [[['aria_tail', 'open_reading'], grab(/aria-label=\{`\$\{row\.name\} is your \$\{row\.fn\}(, open its reading)`\}/)[1]]], { field: 'aria_tail', variable: 'tpl_relation_row · aria_tail', forms: ['open_reading'], place: `${F}:${lineOf(', open its reading')}`, note: 'open_reading: what a screen reader reads after the relation row of an energy on the Day Master page.' });
