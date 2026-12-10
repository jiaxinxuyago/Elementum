// coverage.mjs <stack worktree> <trace.json> ... : which units of the content file did the value proofs read at all?
// A unit no proof read is a word whose way from the content file to a screen no value proof has walked.
import fs from 'node:fs'; import path from 'node:path';
const [WT, ...TRACES] = process.argv.slice(2);
const c = JSON.parse(fs.readFileSync(path.join(WT, 'Elementum_App/src/content/reading-content.json'), 'utf8'));
const all = []; for (const [v, signs] of Object.entries(c.variables)) for (const [s, mem] of Object.entries(signs)) for (const [k, forms] of Object.entries(mem)) for (const [f, alts] of Object.entries(forms)) for (const a of Object.keys(alts)) all.push([v, [v, s, k, f, a].join(' > ')]);
const off = new Set(); for (const [v, list] of Object.entries(c.out_of_reach || {})) for (const [s, m, f, a] of list) off.add([v, s, m, f, a].join(' > '));
const hit = new Set(); const by = {};
for (const f of TRACES) { const t = JSON.parse(fs.readFileSync(f, 'utf8')); const name = path.basename(f).replace(/^trace\.|\.json$/g, ''); by[name] = t.hits.length; for (const [a] of t.hits) hit.add(a); }
const per = {}; for (const [v, a] of all) { const p = (per[v] ||= { n: 0, read: 0, off: 0, unread: [] }); p.n++; if (hit.has(a)) p.read++; else { if (off.has(a)) p.off++; p.unread.push(a); } }
const tot = all.length; const read = all.filter(([, a]) => hit.has(a)).length; const unreadOff = all.filter(([, a]) => !hit.has(a) && off.has(a)).length;
console.log(`units ${tot}, read by a value proof ${read}, never read ${tot - read} (${unreadOff} of them marked out of reach). Distinct addresses hit per trace: ${JSON.stringify(by)}`);
const whole = Object.entries(per).filter(([, p]) => p.read === 0); const part = Object.entries(per).filter(([, p]) => p.read > 0 && p.read < p.n);
console.log(`\nvariables read whole: ${Object.values(per).filter((p) => p.read === p.n).length}. Variables no proof read at all: ${whole.length} (${whole.reduce((n, [, p]) => n + p.n, 0)} units). Variables read in part: ${part.length} (${part.reduce((n, [, p]) => n + p.n - p.read, 0)} units not read)`);
console.log('\nno proof read at all:'); for (const [v, p] of whole) console.log(`  ${String(p.n).padStart(5)}  ${v}`);
console.log('\nread in part (units, not read, of them out of reach), then up to four of the unread:'); for (const [v, p] of part.sort((a, b) => (b[1].n - b[1].read) - (a[1].n - a[1].read))) { console.log(`  ${v}: ${p.n}, ${p.n - p.read}, ${p.off}`); for (const a of p.unread.filter((x) => !off.has(x)).slice(0, 4)) console.log(`        ${a}`); }
