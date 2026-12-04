import fs from 'node:fs'; import { LIST, parsePath } from './lib.mjs';
const run = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const retired = new Map(); for (const r of LIST.units) { if (!r.file.endsWith('.json') || !/TEMPLATED\//.test(r.file)) continue; const p = parsePath(r.key); if (p[1] === 'units') retired.set(p[2], r); }
const keys = run.tallies.keys || {}; let hits = 0; const byAction = {};
for (const [k, n] of Object.entries(keys)) { const [flag, key] = [k[0], k.slice(2)]; const r = retired.get(key); if (r && flag === 'W') { hits++; (byAction[r.action] ||= []).push(`${key} ×${n}`); } }
for (const [k, v] of Object.entries(run.year_reads)) { const r = retired.get(k); if (r && r.file.endsWith('tpl_year.json')) { hits++; (byAction[r.action] ||= []).push(`year:${k} ×${v[0]} has=${v[1]}`); } }
console.log('charts', run.charts, 'listed keys drawn as written:', hits); for (const [a, v] of Object.entries(byAction)) console.log(' ', a, v.length, v.slice(0, 12).join(' | '));
