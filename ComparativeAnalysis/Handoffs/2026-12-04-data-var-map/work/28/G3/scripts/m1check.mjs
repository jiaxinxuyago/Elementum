// G3, for the proof tool's fault M1 (work/28/L0check/CHECK.md): the text of the batch against the base, screen by
// screen, read from the job files, with no forgiving by the tool. node m1check.mjs <A> <B> [<control>]
// A screen passes only when B's text and labels equal A's. A screen that differs is named, with whether B equals the
// control on it. A screen in one run and not the other is named, with whether the control holds it.
// Only the cases and tiers both A and B walked are held against each other.
import fs from 'node:fs'; import path from 'node:path';
const [A, B, C] = process.argv.slice(2);
const load = (d) => { const out = {}; const jobs = new Set(); for (const f of fs.readdirSync(path.join(d, 'jobs'))) { jobs.add(f.replace(/\.json$/, '')); Object.assign(out, JSON.parse(fs.readFileSync(path.join(d, 'jobs', f), 'utf8')).screens); } return { out, jobs }; };
const a = load(A), b = load(B), c = C ? load(C) : null;
const words = (S, k) => { const r = S[k]; const f = r && r.same_as ? S[r.same_as] : r; return f && typeof f.text === 'string' ? `${f.text}\u0000${f.labels}` : null; };
const both = [...a.jobs].filter((j) => b.jobs.has(j)); const inJob = (k) => both.includes(k.split('|').slice(0, 2).join('__'));
const ka = Object.keys(a.out).filter(inJob), kb = Object.keys(b.out).filter(inJob);
let same = 0; const differ = [], onlyA = [], onlyB = [];
for (const k of ka) { if (!(k in b.out)) onlyA.push(k); else if (words(a.out, k) === words(b.out, k)) same++; else differ.push(k); }
for (const k of kb) if (!(k in a.out)) onlyB.push(k);
console.log(`A ${A}\nB ${B}${C ? `\ncontrol ${C}` : ''}`);
console.log(`jobs (case and tier) in both: ${both.length} (${[...new Set(both.map((j) => j.split('__')[0]))].join(', ')})`);
console.log(`screens of A in those jobs: ${ka.length}, of B: ${kb.length}. Same text and labels: ${same}. Differ: ${differ.length}. Only in A: ${onlyA.length}. Only in B: ${onlyB.length}`);
const ctl = (k) => (!c ? '' : !(k in c.out) ? ' · the control does not hold this screen' : words(c.out, k) === words(b.out, k) ? ' · B EQUALS THE CONTROL here (a second walk of the base reads as B does)' : words(c.out, k) === words(a.out, k) ? ' · the control equals A here: B alone differs' : ' · the control differs from both');
for (const k of differ) console.log(`  differs: ${k}${ctl(k)}`);
for (const k of onlyA) console.log(`  only in A: ${k}${c ? (k in c.out ? ' · the control holds it: B alone lacks it' : ' · the control lacks it too') : ''}`);
for (const k of onlyB) console.log(`  only in B: ${k}${c ? (k in c.out ? ' · the control holds it too' : ' · the control lacks it: B alone holds it') : ''}`);
