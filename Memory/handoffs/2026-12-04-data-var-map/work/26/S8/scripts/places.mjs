// B26 S8: every line of the app source that holds a word of one of the ten variables anywhere in it (not only as a
// whole string), set against the lines listed under source.also. A second net under scan-copies.mjs, after the
// round 3 check found places that way. Words of one character and words that are common English are left to
// scan-copies.mjs (exact strings and keys), since a search inside a line cannot tell them from other text.
//   node places.mjs <worktree root>
import fs from 'node:fs';
import path from 'node:path';
const root = process.argv[2];
const SRC = path.join(root, 'Elementum_App/src');
const vars = JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/datamap/variables.json'), 'utf8')).variables;
const content = JSON.parse(fs.readFileSync(path.join(SRC, 'content/reading-content.json'), 'utf8')).variables;
const IDS = ['code.chaptersResolve.LAND_VERB', 'code.almanac.BOND_KIND', 'code.almanac.RARITY', 'code.CompatB1.TIE', 'code.yearSign.YEAR_ANIMAL', 'code.AlmanacViews.CUE', 'code.yearReactions.REACTION_ID', 'code.heluo.GRID', 'code.ProfileScreen.energy_current', 'code.ChartResonanceScreen.HOURS'];
const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(js|jsx)$/.test(e.name)) files.push(path.relative(SRC, p)); } };
walk(SRC);
// the generated content modules hold station text of other variables, not copies of these words
const GENERATED = /^content\/(almanac|depth|depthChaptersEnergy|depthStars|year|domains|dmPools)\.js$/;
const lines = new Map(files.filter((f) => !GENERATED.test(f)).map((f) => [f, fs.readFileSync(path.join(SRC, f), 'utf8').split('\n')]));
const code = (l) => l.replace(/\/\/.*$/, ''); // a comment is not a place
let unlisted = 0;
for (const id of IDS) {
  const v = vars.find((x) => x.id === id);
  const all = [...v.source.also, ...(v.engine_keys || [])]; // a place where the word is only a key of the engine is listed under engine_keys
  const listed = new Set(all.map((a) => /^([\w./-]+):(\d+)/.exec(a)).filter(Boolean).map((m) => `${m[1]}:${m[2]}`));
  const tables = all.map((a) => /^([\w./-]+):(\d+) [A-Za-z_$]/.exec(a)).filter(Boolean).map((m) => [m[1], Number(m[2])]); // a named table: its next lines are its rows
  const inTable = (f, n) => tables.some(([tf, tn]) => tf === f && n > tn && n <= tn + 12);
  const words = new Set();
  const leaves = (x) => (typeof x === 'string' ? words.add(x) : Object.values(x).forEach(leaves));
  leaves(content[id]);
  const searched = [...words].filter((w) => [...w].length >= 2 && !/^(Open|Mixed|Tested|Quiet|Joins|Repeats|Ox|Dog|Pig|Rat)$/.test(w));
  const left = [...words].filter((w) => !searched.includes(w));
  const hits = [];
  for (const [f, ls] of lines) ls.forEach((l, i) => { const c = code(l); const ws = searched.filter((w) => c.includes(w) || (id === 'code.chaptersResolve.LAND_VERB' && c.includes(w.toLowerCase()))); if (ws.length) hits.push({ place: `${f}:${i + 1}`, f, n: i + 1, ws }); });
  const out = hits.filter((h) => !listed.has(h.place) && !inTable(h.f, h.n));
  console.log(`\n${id}: ${searched.length} words searched inside every line${left.length ? ` (${left.length} left to the exact scan: ${left.join(' ')})` : ''}, ${hits.length} lines hold one, ${out.length} of them not listed under source.also or engine_keys`);
  for (const h of out) { unlisted++; console.log(`  ${h.place}: ${h.ws.slice(0, 4).join(', ')} | ${lines.get(h.f)[h.n - 1].trim().slice(0, 150)}`); }
}
console.log(`\n${unlisted} lines hold a word and are not listed. Each is read by hand in SUMMARY.md.`);
