// G3, the J list: words of the Almanac files that the map never counted, written into the station.
//   node jwords.mjs <base worktree (the code as it was, 29903c08)> <worktree to write>
// Every word is read from the code of the base worktree by the pattern beside it, never retyped. A fill-in of the
// code (`${r.domain}`) becomes a named slot (`{domain}`). The script refuses a key that already holds other words.
import fs from 'node:fs';
import path from 'node:path';
const [BASE, OUT] = process.argv.slice(2).map((p) => path.resolve(p));
const A = 'Elementum_App/src/components/dashboard/almanac/';
const src = (f) => fs.readFileSync(path.join(BASE, A + f), 'utf8');
const lineOf = (f, piece) => { const i = src(f).split('\n').findIndex((l) => l.includes(piece)); if (i < 0) throw new Error(`not in ${f}: ${piece}`); return i + 1; };
const grab = (f, re, n = 1) => { const m = re.exec(src(f)); if (!m) throw new Error(`pattern not in ${f}: ${re}`); return m[n]; };
const slots = (s, map) => Object.entries(map).reduce((t, [code, name]) => { if (!t.includes(code)) throw new Error(`no ${code} in ${JSON.stringify(s)}`); return t.split(code).join(`{${name}}`); }, s);
const ST = 'Reading/Database/templates/by_axis/json/';
// [station file, key path under candidates, words, variable, code place, what the fill-ins stand for, note]
const WHO = /const WHO = \{ day: '([^']+)', month: '([^']+)', year: '([^']+)' \};/;
const who = /const who = \{ day: "([^"]+)", month: "([^"]+)", year: "([^"]+)" \}\[hor\];/;
const U = [];
const add = (file, keys, words, variable, f, piece, fills, note) => U.push({ file, keys, words, variable, place: `${A.replace('Elementum_App/src/', '')}${f}:${lineOf(f, piece)}`, fills, note });
['day', 'month', 'year'].forEach((h, i) => add('TEMPLATED/tpl_almanac.json', ['also_touched', 'when', h], grab('AlmanacViews.jsx', WHO, i + 1), 'code.AlmanacViews.also_touched', 'AlmanacViews.jsx', 'const WHO = {', null, 'when: the word for the period, the {when} of all_quiet (WHO, AlmanacViews.jsx). The door "How {when} was read from your chart" prints the same word.'));
['day', 'month', 'year'].forEach((h, i) => add('TEMPLATED/tpl_almanac.json', ['landing_period', h], grab('almanacResolve.js', who, i + 1), 'code.almanacResolve.who', 'almanacResolve.js', 'const who = {', null, 'Whose ground energy lands: the {Period} of landing_clause, by the period of the page.'));
add('TEMPLATED/tpl_almanac.json', ['ahead', 'article', 'an'], grab('almanacResolve.js', /\? '(An)' : '(A)'\} \$\{nextYear\.energy\.el\} year begins/, 1), 'code.almanacResolve.ahead', 'almanacResolve.js', "? 'An' : 'A'}", null, 'article: the {A} of year, An before an element name that opens with a vowel, else A.');
add('TEMPLATED/tpl_almanac.json', ['ahead', 'article', 'a'], grab('almanacResolve.js', /\? '(An)' : '(A)'\} \$\{nextYear\.energy\.el\} year begins/, 2), 'code.almanacResolve.ahead', 'almanacResolve.js', "? 'An' : 'A'}", null, null);
add('TEMPLATED/tpl_almanac.json', ['land_head', 'aria_tail'], grab('AlmanacMonthB1.jsx', /aria-label=\{`Where this month lands in your life\. \$\{landHead\}(\. Read each part)`\}/), 'code.AlmanacMonthB1.landHead', 'AlmanacMonthB1.jsx', '. Read each part`}', null, 'aria_tail: what the label of the month tile says after the head (read by a screen reader only).');
add('00_NAMED/CODEX_ENTRY/codex.json', ['almanac_note', 'The Council'], grab('AlmanacDayB1.jsx', /<b>The terms, in the Codex<\/b><small>(The ten gods)<\/small>/), 'code.AlmanacViews.CODEX_NOTE', 'AlmanacDayB1.jsx', '<small>The ten gods</small>', null, 'The Council: the note of the Codex door on the day condition page (AlmanacDayB1.jsx), which opens the entry of the ten gods.');
add('00_NAMED/CODEX_ENTRY/codex.json', ['almanac_note', 'door', 'label'], grab('AlmanacViews.jsx', /<span className="al-doortxt"><b>(The terms, in the Codex)<\/b><small>\{CODEX_NOTE\[codexKey\]/), 'code.AlmanacViews.CODEX_NOTE', 'AlmanacViews.jsx', "<b>The terms, in the Codex</b><small>{CODEX_NOTE[codexKey]", null, 'door.label: the label of the Codex door. The Almanac pages print it (AlmanacViews.jsx, AlmanacYearB2.jsx, AlmanacDayB1.jsx). The pair page and the Blueprint still hold their own copy.');
add('00_NAMED/CODEX_ENTRY/codex.json', ['almanac_note', 'door', 'fallback'], grab('AlmanacViews.jsx', /\{CODEX_NOTE\[codexKey\] \|\| '(How a chart is read)'\}/), 'code.AlmanacViews.CODEX_NOTE', 'AlmanacViews.jsx', "|| 'How a chart is read'}", null, 'door.fallback: the note of a door whose Codex key has no note of its own.');
add('00_NAMED/DOMAIN_STATE/domain_states.json', ['cue', 'label', 'part'], slots(grab('AlmanacViews.jsx', /role="listitem" aria-label=\{`(\$\{r\.domain\}: \$\{CUE\[r\.dir\]\}, weight \$\{r\.lvl\} of 3)`\}/), { '${r.domain}': 'domain', '${CUE[r.dir]}': 'cue', '${r.lvl}': 'n' }), 'code.AlmanacViews.CUE', 'AlmanacViews.jsx', 'role="listitem" aria-label={`${r.domain}: ${CUE[r.dir]}, weight ${r.lvl} of 3`}', { domain: 'the name of the part of life', cue: 'the cue word of its state', n: 'its weight, 1 to 3' }, 'label.part: the label a screen reader reads on the stroke of a part of life.');
add('00_NAMED/DOMAIN_STATE/domain_states.json', ['cue', 'label', 'bare'], slots(grab('AlmanacYearB2.jsx', /aria-label=\{on \? `(\$\{kit\.CUE\[r\.dir\]\}, weight \$\{r\.lvl\} of 3)` : 'Quiet'\}/), { '${kit.CUE[r.dir]}': 'cue', '${r.lvl}': 'n' }), 'code.AlmanacViews.CUE', 'AlmanacYearB2.jsx', "aria-label={on ? `${kit.CUE[r.dir]}, weight ${r.lvl} of 3` : 'Quiet'}", { cue: 'the cue word of its state', n: 'its weight, 1 to 3' }, 'label.bare: the same label on a page that already names the part.');
add('00_NAMED/DOMAIN_STATE/domain_states.json', ['cue', 'label', 'read'], grab('AlmanacYearB2.jsx', /\$\{go \? '(\. Read it)' : ''\}/), 'code.AlmanacViews.CUE', 'AlmanacYearB2.jsx', "${go ? '. Read it' : ''}", null, 'label.read: added to the label of a stroke that opens its page.');
add('00_NAMED/ANIMAL/animals.json', ['name', 'frame', 'year'], slots(grab('yearResolve.js', /const yearName = `(The \$\{sign\.element\} \$\{sign\.animal\} year)`;/), { '${sign.element}': 'element', '${sign.animal}': 'animal' }), 'code.yearSign.YEAR_ANIMAL', 'yearResolve.js', 'const yearName = `The ${sign.element} ${sign.animal} year`;', { element: 'the element of the year', animal: 'the animal of the year' }, 'frame.year: the name of a year (yearResolve.js, twice, and the page of a year not yet written, AlmanacYearB2.jsx).');
add('00_NAMED/ANIMAL/animals.json', ['name', 'frame', 'animal'], slots(grab('AlmanacYearB2.jsx', /<span className="yc-thead lg">\{free\.animal\?\.title \|\| `(The \$\{S\.animal\})`\}<\/span>/), { '${S.animal}': 'animal' }), 'code.yearSign.YEAR_ANIMAL', 'AlmanacYearB2.jsx', '<span className="yc-thead lg">{free.animal?.title || `The ${S.animal}`}</span>', { animal: 'the animal of the year' }, 'frame.animal: the title of the zodiac tile when the year has no title of its own (three places in AlmanacYearB2.jsx).');
add('00_NAMED/ANIMAL/animals.json', ['name', 'frame', 'unwritten'], slots(grab('AlmanacYearB2.jsx', /<p className="paper-p">(The reading for the \{sign\.element\} \{sign\.animal\} year is being written\.)<\/p>/), { '{sign.element}': 'element', '{sign.animal}': 'animal' }), 'code.yearSign.YEAR_ANIMAL', 'AlmanacYearB2.jsx', 'year is being written.</p>', { element: 'the element of the year', animal: 'the animal of the year' }, 'frame.unwritten: the one line of a year whose reading is not written yet.');
// the unwritten page prints the year name in JSX with the same words as frame.year: checked, not written twice
const h1 = slots(grab('AlmanacYearB2.jsx', /<h1 className="paper-h">(The \{sign\.element\} \{sign\.animal\} year)<\/h1>/), { '{sign.element}': 'element', '{sign.animal}': 'animal' });
if (h1 !== U.find((u) => u.keys.join('.') === 'name.frame.year').words) throw new Error('the two year names differ: stop and report');
const docs = new Map(); const rows = new Map();
for (const u of U) {
  const p = path.join(OUT, ST + u.file); if (!docs.has(p)) docs.set(p, JSON.parse(fs.readFileSync(p, 'utf8')));
  let at = docs.get(p).candidates; for (const k of u.keys.slice(0, -1)) { if (typeof at[k] === 'string') throw new Error(`${u.keys.join('.')}: ${k} holds a word`); at = at[k] ||= {}; }
  const last = u.keys[u.keys.length - 1]; if (at[last] != null && at[last] !== u.words) throw new Error(`${u.file} ${u.keys.join('.')} holds other words`);
  at[last] = u.words;
  const rk = `${p}|${u.keys[0]}|${u.variable}`; const r = rows.get(rk) || { p, field: u.keys[0], variable: u.variable, places: new Set(), forms: [], fills: {}, notes: [] };
  r.places.add(u.place); r.forms.push(u.keys.slice(1).join('.')); Object.assign(r.fills, u.fills || {}); if (u.note) r.notes.push(u.note); rows.set(rk, r);
}
for (const r of rows.values()) {
  const doc = docs.get(r.p); doc.$provenance ||= [];
  if (doc.$provenance.some((x) => x.field === r.field && x.batch === 'B26 G3')) continue;
  doc.$provenance.push({ field: r.field, variable: r.variable, forms: r.forms, adopted_from: `app code, the words as the app held them at commit 29903c08 (9 December 2026): ${[...r.places].join(' · ')}`, date: '2026-12-09',
    ruling: 'owner Q31 and Q33 (7 December 2026): every reading word has its station JSON as the one source. B26 batch G3 (work/21/PLAN.md section 10: the words of the J lists). Read from the code by work/28/G3/scripts/jwords.mjs, never retyped.',
    batch: 'B26 G3', ...(Object.keys(r.fills).length ? { fills: r.fills } : {}), note: r.notes.join(' ') });
}
for (const [p, doc] of docs) fs.writeFileSync(p, JSON.stringify(doc, null, 2) + '\n');
for (const u of U) console.log(`${u.file} · ${u.keys.join('.')} = ${JSON.stringify(u.words)}   (${u.place})`);
console.log(`${U.length} words written into ${docs.size} station files`);
