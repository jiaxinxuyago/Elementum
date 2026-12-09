// G4: the words of my files that the map never counted (the J lists), written into the station.
//   node g4words.mjs <base worktree (the code as it was, 6416a8e6)> <worktree to write> [group ...]
// Every word is read from the code of the base worktree by the pattern beside it, never retyped. A fill-in of the code
// (`${x}`) becomes a named slot ({name}). The script refuses a key that already holds other words. Idempotent.
import fs from 'node:fs';
import path from 'node:path';
const [BASE, OUT, ...GROUPS] = process.argv.slice(2);
const SRCB = (f) => fs.readFileSync(path.join(path.resolve(BASE), 'Elementum_App/src', f), 'utf8');
const lineOf = (f, piece) => { const i = SRCB(f).split('\n').findIndex((l) => l.includes(piece)); if (i < 0) throw new Error(`not in ${f}: ${piece}`); return i + 1; };
const grab = (f, re, n = 1) => { const m = re.exec(SRCB(f)); if (!m) throw new Error(`pattern not in ${f}: ${re}`); return m[n]; };
const slots = (s, map) => Object.entries(map).reduce((t, [code, name]) => { if (!t.includes(code)) throw new Error(`no ${code} in ${JSON.stringify(s)}`); return t.split(code).join(`{${name}}`); }, s);
const ST = 'Reading/Database/templates/by_axis/json/';
const U = [];
// file (station), keys under candidates, words, variable, code file, piece (for its line), fills, note, group
const add = (group, file, keys, words, variable, f, piece, fills, note) => U.push({ group, file, keys, words, variable, place: `${f}:${lineOf(f, piece)}`, fills, note });

// ---- E2b: engine/compatMetrics.js, the number words of the lasting frames (S6 J list)
{
  const f = 'engine/compatMetrics.js'; const piece = "const NUM = ['', ";
  const NUM = grab(f, /const NUM = \[''((?:, '[^']+')+)\];/).match(/'([^']+)'/g).map((s) => s.slice(1, -1));
  const SEATS = grab(f, /const nSeats = \[''((?:, '[^']+')+)\]\[seats\.length\];/).match(/'([^']+)'/g).map((s) => s.slice(1, -1));
  if (NUM.length !== 4 || SEATS.length !== 4) throw new Error('NUM or nSeats changed shape');
  NUM.forEach((w, i) => add('E2b', '00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json', ['facts', 'lasting', 'number', i], w, 'code.compatMetrics.facts', f, piece, null,
    'number: the count of seats that join or clash, as a word with a capital, the {Number} of joins_one, joins_many, clashes_one and clashes_many (NUM). seats: the count of seats read, the {seats} of the same frames (nSeats: three, or four when both hours are known). A list, item n is the word of n.'));
  SEATS.forEach((w, i) => add('E2b', '00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json', ['facts', 'lasting', 'seats', i], w, 'code.compatMetrics.facts', f, piece, null, null));
}

const docs = new Map(); const rows = new Map(); let wrote = 0;
for (const u of U.filter((x) => !GROUPS.length || GROUPS.includes(x.group))) {
  const p = path.join(path.resolve(OUT), ST + u.file); if (!docs.has(p)) docs.set(p, JSON.parse(fs.readFileSync(p, 'utf8')));
  let at = docs.get(p).candidates;
  for (let i = 0; i < u.keys.length - 1; i++) { const k = u.keys[i]; if (typeof at[k] === 'string') throw new Error(`${u.keys.join('.')}: ${k} holds a word`); at = at[k] ||= (typeof u.keys[i + 1] === 'number' ? [] : {}); }
  const last = u.keys[u.keys.length - 1]; if (at[last] != null && at[last] !== u.words) throw new Error(`${u.file} ${u.keys.join('.')} holds other words`);
  if (at[last] == null) wrote++;
  at[last] = u.words;
  const field = u.keys.slice(0, 2).join('.');
  const rk = `${p}|${field}|${u.variable}`; const r = rows.get(rk) || { p, field, variable: u.variable, places: new Set(), forms: [], fills: {}, notes: [] };
  r.places.add(u.place); r.forms.push(u.keys.slice(2).map((k) => (typeof k === 'number' ? k + 1 : k)).join('.')); Object.assign(r.fills, u.fills || {}); if (u.note) r.notes.push(u.note); rows.set(rk, r);
}
for (const r of rows.values()) {
  const doc = docs.get(r.p); doc.$provenance ||= [];
  if (doc.$provenance.some((x) => x.field === r.field && x.batch === 'B26 G4')) continue;
  doc.$provenance.push({ field: r.field, variable: r.variable, forms: r.forms, adopted_from: `app code, the words as the app held them at commit 6416a8e6 (9 December 2026): ${[...r.places].join(' · ')}`, date: '2026-12-09',
    ruling: 'owner Q31 and Q33 (7 December 2026): every reading word has its station JSON as the one source. B26 batch G4 (work/21/PLAN.md section 10: the words of the J lists). Read from the code by work/29/G4/scripts/g4words.mjs, never retyped.',
    batch: 'B26 G4', ...(Object.keys(r.fills).length ? { fills: r.fills } : {}), note: r.notes.join(' ') });
}
for (const [p, doc] of docs) fs.writeFileSync(p, JSON.stringify(doc, null, 2) + '\n');
for (const u of U.filter((x) => !GROUPS.length || GROUPS.includes(x.group))) console.log(`${u.group} ${u.file} · ${u.keys.join('.')} = ${JSON.stringify(u.words)}   (${u.place})`);
console.log(`${wrote} words newly written into ${docs.size} station files`);
