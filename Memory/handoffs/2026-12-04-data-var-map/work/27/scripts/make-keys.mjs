// B32: gives each row marked to write that has no station key a key of its own.
// For every station file that holds rows of the 11 planned variables: the key is made under candidates, holding
// null (the station's word for a value not written), each row gains `key` (the address), and one $provenance row
// names B32. No word is written, copied or generated. Run again: it changes nothing.
//   node make-keys.mjs <repo root> [--dry]
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || '.');
const DRY = process.argv.includes('--dry');
const JSON_DIR = path.join(root, 'Reading/Database/templates/by_axis/json');
const DAY = '2026-12-09';
const IDENT = /^[A-Za-z_$][\w$]*$/;
const addr = (steps) => 'candidates' + steps.map((k) => (typeof k === 'number' ? `[${k}]` : IDENT.test(k) ? `.${k}` : `[${JSON.stringify(k)}]`)).join('');

// the steps of the key of one row, from the row itself (its member and its slot) and the name of its file
const RULES = {
  'ELEMENT_GOD.edge_latent': (x, file) => { if (x.member !== file) throw new Error(`${x.member} in ${file}`); return ['edge_latent']; },
  'MEASURES.function_line': (x, file) => { const p = x.member.split('.'); if (p[0] !== file || p.length < 3 || p.length > 4) throw new Error(`${x.member} in ${file}`); return ['function_line', ...p.slice(1)]; },
  'MEASURES.day_ask': (x) => ['ask', x.member],
  'MEASURES.pair_ask': (x) => ['ask', x.member],
  'MEASURES.domain_ask': (x) => ['ask', x.member],
  'MEASURES.day_line': (x) => { const m = /^(.*) · ([ab])$/.exec(x.slot); if (!m || m[1] !== x.member) throw new Error(x.slot); return ['line', x.member, m[2]]; },
  'MEASURES.pair_line': (x) => ['line', x.member],
  'MEASURES.domain_line': (x) => ['line', x.member],
  'tpl_almanac · GOD · month_line': (x) => { const p = x.member.split('.'); if (p.length !== 3) throw new Error(x.member); return ['month_line', ...p]; },
  'tpl_almanac · ENERGY · day_portrait': (x) => portrait('day_portrait', x),
  'tpl_almanac · ENERGY · month_portrait': (x) => portrait('month_portrait', x),
};
function portrait(key, x) {
  const m = /^(.*) · part ([12])$/.exec(x.slot); const p = x.member.split('.');
  if (!m || m[1] !== x.member || p.length !== 2) throw new Error(x.slot);
  return [key, ...p, Number(m[2]) - 1];
}
const WHAT = {
  edge_latent: 'ELEMENT_GOD.edge_latent', function_line: 'MEASURES.function_line', month_line: 'tpl_almanac · GOD · month_line',
  day_portrait: 'tpl_almanac · ENERGY · day_portrait', month_portrait: 'tpl_almanac · ENERGY · month_portrait',
};

const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.json') && !e.name.endsWith('.template.json') && !e.name.startsWith('_')) files.push(p); } };
walk(JSON_DIR);
let rows = 0; let keys = 0; let changed = 0; const perVar = {};
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  const t = JSON.parse(text);
  const slots = t.__to_write && Array.isArray(t.__to_write.slots) ? t.__to_write.slots : [];
  const mine = slots.filter((x) => RULES[x.variable] && x.state === 'empty');
  if (!mine.length) continue;
  const indent = (/^\{\r?\n( +|\t)/.exec(text) || [null, '  '])[1];
  const write = (o) => JSON.stringify(o, null, indent) + (/\n$/.test(text) ? '\n' : '');
  if (write(t) !== text) throw new Error(`${f}: not in a layout the script writes back byte for byte`);
  const name = path.basename(f, '.json');
  const cand = (t.candidates ||= {});
  const made = new Map(); // top key -> variable
  let touched = false;
  for (const x of mine) {
    const steps = RULES[x.variable](x, name);
    const key = addr(steps);
    if (x.key !== undefined && x.key !== key) throw new Error(`${f}: the row ${x.slot} names ${x.key}, and its key is ${key}`);
    // the way down: an object a step, a list where the next step is a number. A value that is there is never changed.
    let at = cand;
    for (let i = 0; i < steps.length; i++) {
      const k = steps[i]; const last = i === steps.length - 1;
      const has = Object.prototype.hasOwnProperty.call(at, k);
      if (last) {
        if (has && at[k] !== null) throw new Error(`${f}: ${key} already holds a value`);
        if (!has) { at[k] = null; keys++; touched = true; }
      } else {
        if (has && (at[k] === null || typeof at[k] !== 'object')) throw new Error(`${f}: ${addr(steps.slice(0, i + 1))} is not a place for keys`);
        if (!has) {
          if (i === 0 && Object.prototype.hasOwnProperty.call(cand, '__ore')) throw new Error(`${f}: candidates holds __ore, the new key must come before it`);
          at[k] = typeof steps[i + 1] === 'number' ? [] : {}; touched = true;
        }
        at = at[k];
      }
    }
    made.set(steps[0], x.variable);
    if (x.key === undefined) {
      // `key` goes right after `member`, so the row reads in order
      const out = {};
      for (const [k, v] of Object.entries(x)) { out[k] = v; if (k === 'member') out.key = key; }
      if (!('key' in out)) out.key = key;
      for (const k of Object.keys(x)) delete x[k];
      Object.assign(x, out); touched = true;
    }
    rows++; perVar[x.variable] = (perVar[x.variable] || 0) + 1;
  }
  if (!touched) continue;
  if (t.$provenance !== undefined && !Array.isArray(t.$provenance)) throw new Error(`${f}: $provenance is not a list`);
  for (const [top, variable] of made) {
    if ((t.$provenance || []).some((p) => p && p.batch === 'B32' && p.field === top)) continue;
    (t.$provenance ||= []).push({ field: top, variable, date: DAY, ruling: 'owner Q32 and Q37 (7 December 2026): every archetype with no words yet has an empty entry marked to write, and the reading words are edited in the md twin. B32: each row marked to write has a station key of its own.', batch: 'B32', note: 'An empty place, not content: every leaf under this key holds null, and each is named by the `key` of its row under __to_write. No word was written, copied or generated. A line typed into its row of the md twin and synced lands at the key (tools/sync-md-to-station.mjs).' });
  }
  if (!DRY) fs.writeFileSync(f, write(t));
  changed++;
}
console.log(`${DRY ? 'would change' : 'changed'} ${changed} station files: ${keys} empty keys made, ${rows} rows name their key.`);
for (const [v, n] of Object.entries(perVar).sort()) console.log(`  ${v}: ${n}`);
