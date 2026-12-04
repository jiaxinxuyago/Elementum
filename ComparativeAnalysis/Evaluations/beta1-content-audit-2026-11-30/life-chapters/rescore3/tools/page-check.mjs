// Copied 2026-12-04 from ../../rescore/tools/page-check.mjs for the Life Chapters final pass; unchanged (same depth).
// Copied 2026-12-04 from ../../batch-tools/page-check.mjs for the re-score corrective batch (ROOT one level deeper); otherwise unchanged.
// Life Chapters rewrite batch (2026-12-03): the per-page repetition check of ruling P-4 (LC-B7), run on the composed
// audit pages with the batch laid over the live station text.
//   node page-check.mjs <pages.json> [batch.json] [--list]
// pages.json comes from `node ComparativeAnalysis/Prompts/audit/pages.mjs --surface chapters --out <dir>` (live content).
// Each section's element fill is recovered by matching the live template to the page text, then the batch text is
// filled the same way. The check refuses a third use on one page of: a listed frame, a three-word unit opener
// (the domain chips and the ruled age frames excepted), or a carry word. It reads content only; it writes nothing.
import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../../../../..') + '/';
const args = process.argv.slice(2); const LIST = args.includes('--list'); const [pf, bf] = args.filter((x) => !x.startsWith('--'));
const station = JSON.parse(fs.readFileSync(ROOT + 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json', 'utf8')).candidates.units;
const over = {}; if (bf) for (const u of JSON.parse(fs.readFileSync(bf, 'utf8'))) if (u.old !== '') over[u.key] = u.new;
const EL = '(Wood|Fire|Earth|Metal|Water)'; const esc = (s) => s.replace(/[.*+?^$()[\]\\|]/g, '\\$&');
function refill(key, text) {
  const tpl = station[key]; if (tpl == null || over[key] == null) return text;
  const names = []; const re = new RegExp('^' + esc(tpl).replace(/\{(el|e|g)\}/g, (_, n) => { names.push(n); return EL; }) + '$');
  const m = text.match(re); if (!m && /\{/.test(tpl)) throw new Error('no match for ' + key);
  const fill = {}; names.forEach((n, i) => { fill[n === 'e' ? 'el' : n] = m[i + 1]; });
  return over[key].replace(/\{el\}|\{e\}/g, fill.el || '').replace(/\{g\}/g, fill.g || '');
}
const FRAMES = [['this chapter', /\bthis chapter\b/gi], ['whole year', /\bwhole year\b/gi], ['second year running', /\bsecond year running\b/gi], ['than your chart can use', /than your chart can use/gi],
  ['meet {el} as', /\b(meet|met|face|faced) EL (this decade |in that decade |in these years |in those years )?as\b/gi], ['this decade', /\bthis decade\b/gi], ['works against your chart', /works against your chart/gi],
  ['your chart does better without', /your chart does better without/gi], ['your chart welcomes', /your chart welcomes/gi], ['one … at a time', /\bat a time\b/gi]];
const CARRY = ['hands', 'hour', 'walk', 'alone', 'quiet', 'pace', 'evening', 'someone close'];
const pages = JSON.parse(fs.readFileSync(pf, 'utf8')).filter((p) => p.id !== 'L999');
const tally = {}; const bad = []; let unitsSeen = 0; const who = {}; let repeatPages = 0; const repeatKeys = {}; const WHO = args.includes('--who');
for (const p of pages) {
  const secs = p.sections.filter((s) => s.key && !s.nonProse).map((s) => ({ ...s, text: refill(s.key, s.text) })); unitsSeen += secs.length;
  const out = []; const norm = (t) => t.replace(new RegExp(EL, 'g'), 'EL');
  const hit = (label, list) => { if (new Set(list.map((s) => s.key)).size > 2) { out.push(`${label} ×${list.length}`); for (const s of list) { const k = label + ' <- ' + s.key.replace('ENERGY ', '').replace('TEMPLATED ', ''); who[k] = (who[k] || 0) + 1; } } };
  for (const [name, re] of FRAMES) hit(`frame "${name}"`, secs.filter((s) => norm(s.text).match(re)));
  for (const w of CARRY) { const re = new RegExp('\\b' + w + (w.includes(' ') ? '' : 's?') + '\\b', 'i'); hit(`carry "${w}"`, secs.filter((s) => re.test(s.text))); }
  const op = {}; for (const s of secs) { if (/chapter_domain|· chapter\./.test(s.key)) continue; const k = norm(s.text).split(/\s+/).slice(0, 3).join(' ').toLowerCase().replace(/[,.]/g, ''); (op[k] ||= []).push(s); }
  for (const [k, v] of Object.entries(op)) hit(`opener "${k}"`, v);
  // the same unit twice on a page is the open .b work (LC-2): counted apart, and not as a third use of a frame
  { const seen = {}; for (const s of secs) seen[s.key] = (seen[s.key] || 0) + 1; const d = Object.entries(seen).filter(([, n]) => n > 1); if (d.length) { repeatPages++; for (const [k] of d) repeatKeys[k] = (repeatKeys[k] || 0) + 1; } }
  for (const f of out) { const k = f.replace(/ ×\d+$/, ''); tally[k] = (tally[k] || 0) + 1; }
  if (out.length) bad.push(`${p.id} (${p.title.replace(/^Life Chapters · /, '').replace(/ · born.*/, '')}): ${out.join('; ')}`);
}
if (LIST) console.log(bad.join('\n'));
console.log(`\n${pages.length} pages, ${unitsSeen} prose units; ${pages.length - bad.length} pages clean, ${bad.length} with a third use.`);
for (const [k, v] of Object.entries(tally).sort((a, b) => b[1] - a[1])) console.log(`  ${String(v).padStart(4)} pages  ${k}`);
console.log(`Pages with one unit shown twice (the .b work, needs the resolver): ${repeatPages}; keys: ${Object.entries(repeatKeys).map(([k, n]) => k.replace(/^TEMPLATED \w+ · /, '') + ' ×' + n).join(', ')}`);
if (WHO) for (const [k, v] of Object.entries(who).sort()) console.log(`  ${String(v).padStart(4)}  ${k}`);
