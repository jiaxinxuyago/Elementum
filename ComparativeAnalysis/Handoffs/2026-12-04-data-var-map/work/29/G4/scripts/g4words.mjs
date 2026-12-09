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
const add = (group, file, keys, words, variable, f, piece, fills, note, field = keys[0]) => U.push({ group, file, keys, words, variable, place: `${f}:${lineOf(f, piece)}`, fills, note, field });

// ---- E2b: engine/compatMetrics.js, the number words of the lasting frames (S6 J list)
{
  const f = 'engine/compatMetrics.js'; const piece = "const NUM = ['', ";
  const NUM = grab(f, /const NUM = \[''((?:, '[^']+')+)\];/).match(/'([^']+)'/g).map((s) => s.slice(1, -1));
  const SEATS = grab(f, /const nSeats = \[''((?:, '[^']+')+)\]\[seats\.length\];/).match(/'([^']+)'/g).map((s) => s.slice(1, -1));
  if (NUM.length !== 4 || SEATS.length !== 4) throw new Error('NUM or nSeats changed shape');
  NUM.forEach((w, i) => add('E2b', '00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json', ['facts', 'lasting', 'number', i], w, 'code.compatMetrics.facts', f, piece, null,
    'number: the count of seats that join or clash, as a word with a capital, the {Number} of joins_one, joins_many, clashes_one and clashes_many (NUM). seats: the count of seats read, the {seats} of the same frames (nSeats: three, or four when both hours are known). A list, item n is the word of n.', 'facts.lasting'));
  SEATS.forEach((w, i) => add('E2b', '00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json', ['facts', 'lasting', 'seats', i], w, 'code.compatMetrics.facts', f, piece, null, null, 'facts.lasting'));
}

// ---- J4a: components/dashboard/ChartResonanceScreen.jsx, the hour finder's own words (S5 J list)
{
  const f = 'components/dashboard/ChartResonanceScreen.jsx'; const T = 'TEMPLATED/tpl_hour_finder.json';
  const para = grab(f, /<p style=\{pStyle\}>\n([\s\S]*?)\n\s*<\/p>/).split('\n').map((l) => l.trim()).filter(Boolean).join(' ');   // JSX joins the typed lines with one space
  const V = 'code.ChartResonanceScreen.intro';
  add('J4a', T, ['intro', 'eyebrow'], grab(f, /<Eyebrow>(Chart Resonance)<\/Eyebrow>/), V, f, '<Eyebrow>Chart Resonance</Eyebrow>', null, 'intro: the hour finder\'s own words. eyebrow, title, body and begin are the opening page (intro), count the line over each question (rounds), filled with the number of the round and the number of rounds.');
  add('J4a', T, ['intro', 'title'], grab(f, /<Title>(Discover your birth hour)<\/Title>/), V, f, '<Title>Discover your birth hour</Title>', null, null);
  add('J4a', T, ['intro', 'body'], para, V, f, 'Traditional readers recover an unknown birth hour', null, null);
  add('J4a', T, ['intro', 'begin'], grab(f, /style=\{cta\}>(Begin →)<\/button>/), V, f, '>Begin →</button>', null, null);
  add('J4a', T, ['intro', 'count'], slots(grab(f, /\n\s*(\{round \+ 1\} of \{ROUNDS\.length\})\n/), { '{round + 1}': 'n', '{ROUNDS.length}': 'N' }), V, f, '{round + 1} of {ROUNDS.length}', { n: 'the number of the round, 1 to 3', N: 'the number of rounds' }, null);
  const R = 'code.ChartResonanceScreen.result_templates';
  add('J4a', T, ['result', 'eyebrow'], grab(f, /<Eyebrow>(Your hour resonates with)<\/Eyebrow>/), R, f, '<Eyebrow>Your hour resonates with</Eyebrow>', null, 'eyebrow: over the found hour. hour_title: the title of the found hour on elementum.life (the design pass prints the clock window there).');
  add('J4a', T, ['result', 'hour_title'], slots(grab(f, /<>(The \{top\.animal\} Hour)<\/>/), { '{top.animal}': 'animal' }), R, f, '<>The {top.animal} Hour</>', { animal: 'the animal of the found hour' }, null);
}

// ---- J4b: components/dashboard/CodexScreen.jsx, the word of the polarity in two lines of the Codex (S6 J list)
{
  const f = 'components/dashboard/CodexScreen.jsx'; const re = /dm\.polarity === 'yin' \? '([^']+)' : '([^']+)'/;
  const a = grab(f, re, 1), b = grab(f, re, 2);
  const all = [...SRCB(f).matchAll(new RegExp(re.source, 'g'))].map((m) => `${m[1]}|${m[2]}`);
  if (all.length !== 2 || all.some((x) => x !== `${a}|${b}`)) throw new Error('the two polarity words of the Codex differ: stop and report');
  add('J4b', '00_NAMED/CODEX_ENTRY/codex.json', ['ref', 'polarity', 'yin'], a, 'code.CodexScreen.ref', f, "${dm.polarity === 'yin' ? 'Yin' : 'Yang'} ${dm.element}${band", null, 'polarity: the word of the Day Master\'s polarity that fills {polarity} in the lines of Day Master and Yin / Yang Polarity (CodexScreen.jsx, the same two words typed in both). The same for every entry.');
  add('J4b', '00_NAMED/CODEX_ENTRY/codex.json', ['ref', 'polarity', 'yang'], b, 'code.CodexScreen.ref', f, "${dm.polarity === 'yin' ? 'Yin' : 'Yang'} ${dm.element}.`", null, null);
}

// ---- J4d: components/journey/MetricBars.jsx, the labels around the measures (S6 J list); the same label of a level at CompatB1.jsx
{
  const f = 'components/journey/MetricBars.jsx'; const LV = '00_NAMED/LEVEL/levels.json'; const V = 'code.MetricBars.stand_words';
  const step = slots(grab(f, /aria-label=\{`(\$\{b\.label\}: step \$\{b\.level\} of 5)`\}/), { '${b.label}': 'label', '${b.level}': 'n' });
  const level = slots(grab(f, /aria-label=\{`(\$\{b\.label\}: level \$\{b\.level\} of 5)`\}/), { '${b.label}': 'label', '${b.level}': 'n' });
  const lv2 = slots(grab('components/dashboard/tabs/CompatB1.jsx', /aria-label=\{`(\$\{b\.label\}: level \$\{b\.level\} of 5)`\}/), { '${b.label}': 'label', '${b.level}': 'n' });
  if ([...SRCB(f).matchAll(/aria-label=\{`\$\{b\.label\}: level \$\{b\.level\} of 5`\}/g)].length !== 2 || lv2 !== level) throw new Error('the labels of a level differ: stop and report');
  const head = slots(grab(f, /<span className="laylab">(HOW YOUR \{String\(fnLabel \|\| mt\.functionLabel \|\| ''\)\.toUpperCase\(\)\} MEASURES)<\/span>/), { "{String(fnLabel || mt.functionLabel || '').toUpperCase()}": 'FN' });
  const or = `{first}${grab(f, /b\.ends\.join\('([^']+)'\)/)}{second}`;   // the words that join the two ends: the joiner as typed, between the two ends
  const note = 'frame: the words around the measures, the same for every level. aria.step and aria.level: what a screen reader reads on a thread and on a level ({label} the name of the measure, {n} its step or level, MetricBars.jsx and the pair page CompatB1.jsx). deep.head: the head of the measures read one at a time ({FN} the function, in capitals). deep.or: the name of a thread there, its two ends joined.';
  add('J4d', LV, ['stand', 'frame', 'aria', 'step'], step, V, f, ': step ${b.level} of 5', { label: 'the name of the measure', n: 'its step or level, 1 to 5' }, note, 'stand.frame');
  add('J4d', LV, ['stand', 'frame', 'aria', 'level'], level, V, f, ': level ${b.level} of 5', null, null, 'stand.frame');
  add('J4d', LV, ['stand', 'frame', 'deep', 'head'], head, V, f, 'HOW YOUR {', { FN: 'the name of the function, in capitals' }, null, 'stand.frame');
  add('J4d', LV, ['stand', 'frame', 'deep', 'or'], or, V, f, "b.ends.join('", { first: 'the first end of the thread', second: 'the second end' }, null, 'stand.frame');
}

const docs = new Map(); const rows = new Map(); let wrote = 0;
for (const u of U.filter((x) => !GROUPS.length || GROUPS.includes(x.group))) {
  const p = path.join(path.resolve(OUT), ST + u.file); if (!docs.has(p)) docs.set(p, JSON.parse(fs.readFileSync(p, 'utf8')));
  let at = docs.get(p).candidates;
  for (let i = 0; i < u.keys.length - 1; i++) { const k = u.keys[i]; if (typeof at[k] === 'string') throw new Error(`${u.keys.join('.')}: ${k} holds a word`); at = at[k] ||= (typeof u.keys[i + 1] === 'number' ? [] : {}); }
  const last = u.keys[u.keys.length - 1]; if (at[last] != null && at[last] !== u.words) throw new Error(`${u.file} ${u.keys.join('.')} holds other words`);
  if (at[last] == null) wrote++;
  at[last] = u.words;
  const field = u.field;
  const rk = `${p}|${field}|${u.variable}`; const r = rows.get(rk) || { p, field, variable: u.variable, places: new Set(), forms: [], fills: {}, notes: [] };
  r.places.add(u.place); r.forms.push(u.keys.slice(field.split('.').length).map((k) => (typeof k === 'number' ? k + 1 : k)).join('.')); Object.assign(r.fills, u.fills || {}); if (u.note) r.notes.push(u.note); rows.set(rk, r);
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
