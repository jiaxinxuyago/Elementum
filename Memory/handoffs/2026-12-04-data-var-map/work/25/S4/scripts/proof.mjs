// B26 S4 proof: every new unit, read back with unit() from the built content file, equals the code words.
// node proof.mjs <worktree root>
//  1. The 25 units of spec.mjs (9 code.* variables): the source piece (and its from piece) is in the code file as it
//     stands (the app files of the worktree are main's), and unit(variable, 'one', form) gives exactly the words the
//     piece holds once its fill-ins are named. Then the render: the code's own expression, run on test values with
//     its helpers taken from the code (listJoin, FORM, say, WHO), equals fill(unit, values), with the code's glue.
//  2. The 5 (B) records, every member: POSITION.term and term_zh against positionTerm and positionZh of
//     content/positions.js for the 10 gods by 7 seats (persona TG_PERSONA, the god ids GOD_ID of positionsResolve.js),
//     slot_zh against SLOTS[].zh for each seat and each of the 10 god files. tpl_hour_chip against the text of
//     div.hour-chip in ReadingPillarChartCard.jsx. tpl_relation_row: every code place of source.also holds
//     "<name> is your <function>" on its line, and fill(unit, { El, Fn }) gives the code's sentence for test values.
//  3. The content file against origin/main's: main's units unchanged (bag of words by variable too), the added units
//     are exactly the units of the 14 variables, out_of_reach equal.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { UNITS, wordsOf, linesOf, fromsOf } from './spec.mjs';

const ROOT = path.resolve(process.argv[2] || '.');
const APP = path.join(ROOT, 'Elementum_App');
const { createReadingContent, fill } = await import(path.join(APP, 'src/content/readingContentLoader.js'));
const data = JSON.parse(fs.readFileSync(path.join(APP, 'src/content/reading-content.json'), 'utf8'));
const rc = createReadingContent(data);
const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const src = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const defOf = (file, name) => {
  const m = new RegExp(`^\\s*(?:export )?const ${name} = (.*);\\s*(?://.*)?$`, 'm').exec(src(file));
  if (!m) throw new Error(`${name} is not defined in ${file}`);
  return new Function(`return (${m[1]});`)();
};
const AM = 'Elementum_App/src/components/dashboard/almanac/AlmanacMonthB1.jsx';
const AV = 'Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx';
const CB = 'Elementum_App/src/components/dashboard/tabs/CompatB1.jsx';
const listJoin = defOf(AM, 'listJoin');
const WHO = defOf(AV, 'WHO');
const FORM = defOf(CB, 'FORM');
const say = new Function('FORM', `return (${/const say = (.*);/.exec(src(CB))[1]});`)(FORM);
const seasonOf = (states) => states.map((s, i) => ({ el: ['Wood', 'Fire'][i], state: s }));

const out = []; const bad = [];
// ---- 0. the app files are main's
const appDiff = git('diff', '--name-only', 'origin/main', '--', 'Elementum_App/src').split('\n').filter((f) => f && !/reading-content\.json$|dataVarMap\.generated\.json$/.test(f));
out.push(`app source files that differ from origin/main (but the content file and the dev map): ${appDiff.length}${appDiff.length ? ' ' + appDiff.join(', ') : ''}`);

// ---- 1. the 25 units
const CASES = {
  'condition_head.top_low': { env: { top: { label: 'Focus' }, low: { label: 'Rest' } }, values: { top: 'Focus', low: 'Rest' } },
  'condition_head.even': {},
  'landing_clause': { env: { who: "The day's", r: { energy: { gel: 'Fire' } }, VERB: { clash: 'strikes' }, L: { kind: 'clash', gate: 'day' }, seat: { el: 'Metal' }, GATES: { day: 'Day Gate' }, GATE_LIFE: { day: 'your home and your partner' } }, values: { Period: "The day's", ground: 'Fire', verb: 'strikes', seat: 'Metal', gate: 'Day Gate', life: 'your home and your partner' } },
  'also_touched.also': { env: { rest: [{ domain: 'Love' }, { domain: 'Career' }] }, values: { names: 'Love, Career' }, glue: (s) => `${s} ` },
  'also_touched.quiet': { env: { quiet: [{ domain: 'Health' }, { domain: 'Wealth' }] }, values: { names: 'Health, Wealth' } },
  'also_touched.all_quiet': { env: { WHO, hor: 'month' }, values: { when: WHO.month } },
  'land_head.pair': { env: { listJoin, lead: ['Love', 'Career'] }, values: { first: 'Love', second: 'Career' } },
  'land_head.one': { env: { listJoin, lead: ['Love'] }, values: { part: 'Love' } },
  'land_head.none': {},
  'season_month.brings': { env: { m: { season: seasonOf(['met', 'none']) } }, values: { elements: 'Wood and Fire' } },
  'season_month.trace': { env: { m: { season: seasonOf(['trace', 'none']) } }, values: { elements: 'Wood and Fire' } },
  'season_month.none': { env: { m: { season: seasonOf(['none', 'none']) } }, values: { elements: 'Wood and Fire' } },
  'void_line': {},
  'ahead.year': { env: { nextYear: { energy: { el: 'Earth' } } }, values: { A: 'An', element: 'Earth' } },
  'ahead.year#2': { form: 'year', env: { nextYear: { energy: { el: 'Wood' } } }, values: { A: 'A', element: 'Wood' } },
  'ahead.gate': { env: { GATES: { day: 'Day Gate' }, g: ['day', 35] }, values: { gate: 'Day Gate', age: 35 } },
  'ahead.decade': { env: { nextDec: { startAge: 38 } }, values: { age: 38 } },
  'lock_whole_year': { env: { y: { name: 'The Year of the Fire Horse' } }, values: { year: 'the Year of the Fire Horse' } },
  'measures_head.you_give': { expr: 'say(b)', env: { say, b: { key: 'gives', level: 1 } } },
  'measures_head.they_give': { expr: 'say(b)', env: { say, b: { key: 'gives', level: 5 } } },
  'measures_head.you_lead': { expr: 'say(b)', env: { say, b: { key: 'leads', level: 2 } } },
  'measures_head.they_lead': { expr: 'say(b)', env: { say, b: { key: 'leads', level: 4 } } },
  'measures_head.highest': { env: { say, lean: [{ key: 'gives', level: 1 }], top: { label: 'Trust' } }, values: { label: 'Trust' }, glue: (s) => `You give more. ${s}` },
  'measures_head.top_low': { env: { top: { label: 'Trust' }, low: { label: 'Comfort' } }, values: { top: 'Trust', low: 'Comfort' } },
  'measures_head.even': {}, 'measures_head.even_between': {},
};
let wordsOk = 0; let renderOk = 0;
const specKeys = new Set();
for (const u of UNITS) {
  const id = u.form ? `${u.key}.${u.form}` : u.key;
  const text = src(u.file);
  const lines = linesOf(text, u.src);
  const fromsIn = fromsOf(u).every((f) => linesOf(text, f).length > 0);
  const want = wordsOf(u);
  const got = rc.unit(u.variable, 'one', u.form || '-', '-');
  specKeys.add([u.variable, '-', 'one', u.form || '-', '-'].join(' > '));
  if (lines.length && fromsIn && got === want) wordsOk++; else bad.push(`${u.variable} ${id}: code "${want}" (found at ${lines.join(', ') || 'nowhere'}${fromsIn ? '' : ', a from piece is not in the file'}), unit() "${got}"`);
  const rends = [];
  for (const [cid, c] of Object.entries(CASES).filter(([k]) => k === id || k.startsWith(`${id}#`))) {
    let expr = c.expr || (u.jsx ? '`' + u.src.replace(/\{/g, '${') + '`' : /^[`'"]/.test(u.src) ? u.src : null);
    if (!expr && u.key === 'season_month') expr = '`' + u.src.replace(/\{/g, '${') + '`';
    const env = c.env || {};
    const code = new Function(...Object.keys(env), `return (${expr});`)(...Object.values(env));
    const filled = fill(got, c.values || {});
    const mine = c.glue ? c.glue(filled) : filled;
    if (code === mine) { renderOk++; rends.push(`"${code}"`); } else bad.push(`${cid}: the code renders "${code}", the unit filled "${mine}"`);
  }
  if (!rends.length) bad.push(`${id}: no render case`);
  out.push(`${lines.length && got === want ? 'ok ' : 'BAD'} ${u.variable} · one · ${u.form || '-'} = "${got}" · ${u.file.replace(/^Elementum_App\/src\//, '')}:${lines.join(', ')} · render ${rends.join(' and ')}`);
}

// ---- 2. the 5 (B) records
const pos = await import(path.join(APP, 'src/content/positions.js'));
const { TG_PERSONA } = await import(path.join(APP, 'src/content/tgNames.js'));
const PR = 'Elementum_App/src/components/reading/positionsResolve.js';
const GOD_ID = new Function(`return (${/const GOD_ID = (\{[\s\S]*?\});/.exec(src(PR))[1]});`)();
let bOk = 0; let bAll = 0;
const bKeys = new Set();
for (const [hz, gid] of Object.entries(GOD_ID)) for (const slot of pos.SLOTS) {
  const m = `${gid}_${slot.id}`;
  const checks = [
    ['POSITION.term', m, '-', pos.positionTerm(TG_PERSONA[hz] || hz, slot)],
    ['POSITION.term_zh', m, '-', pos.positionZh(hz, slot)],
    ['POSITION.slot_zh', slot.id, gid, slot.zh],
  ];
  for (const [v, mem, form, code] of checks) {
    bAll++; bKeys.add([v, '-', mem, form, '-'].join(' > '));
    const got = rc.unit(v, mem, form, '-');
    if (got === code) bOk++; else bad.push(`${v} ${mem} ${form}: code "${code}", unit() "${got}"`);
  }
}
out.push('', `POSITION.term, term_zh, slot_zh: ${bOk} of ${bAll} units equal the code (positionTerm, positionZh, SLOTS[].zh) for 10 gods by 7 seats`);
const chip = /<div className="hour-chip">([\s\S]*?)<\/div>/.exec(src('Elementum_App/src/components/reading/ReadingPillarChartCard.jsx'));
const chipText = chip ? chip[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : null;
const chipUnit = rc.unit('tpl_hour_chip · pattern', 'one', '-', '-');
bKeys.add(['tpl_hour_chip · pattern', '-', 'one', '-', '-'].join(' > '));
out.push(`tpl_hour_chip · pattern: div.hour-chip "${chipText}", unit() "${chipUnit}": ${chipText === chipUnit ? 'equal' : 'DIFFER'}`);
if (chipText !== chipUnit) bad.push('tpl_hour_chip differs');
// the relation row: every place of source.also
const rec = JSON.parse(src('Reading/Database/datamap/variables.json')).variables.find((v) => v.id === 'tpl_relation_row · pattern');
const rr = rc.unit('tpl_relation_row · pattern', 'one', '-', '-');
bKeys.add(['tpl_relation_row · pattern', '-', 'one', '-', '-'].join(' > '));
const ROW = /(\$?\{[\w.]+\}|<b>\{[\w.]+\}<\/b>) is your (\$?\{[\w.]+\}|<b>\{[\w.]+\}<\/b>|<FnText text=\{[\w.]+\}[^>]*\/>|\{focus \? <FnText text=\{[\w.]+\}[^>]*\/> : [\w.]+\})/;
const tails = [];
for (const a of rec.source.also) {
  const [, f, ln] = /^(\S+?):(\d+)/.exec(a);
  const line = src(`Elementum_App/src/${f}`).split('\n')[Number(ln) - 1];
  const m = ROW.exec(line);
  if (!m) { bad.push(`tpl_relation_row: ${f}:${ln} holds no relation sentence`); continue; }
  // render: the line's own two fill-ins as test values, the sentence as the code prints it
  const after = line.slice(m.index + m[0].length).match(/^(\. Open its page|\. Read what it means in you|, open its reading| energy\.|\.)?/)[0];
  const code = `Fire is your Mind${after}`;
  const mine = fill(rr, { El: 'Fire', Fn: 'Mind' }) + after;
  if (code !== mine) bad.push(`tpl_relation_row ${f}:${ln}: "${code}" against "${mine}"`);
  tails.push(`${f}:${ln}${after ? ` "${after}"` : ''}`);
}
out.push(`tpl_relation_row · pattern: unit() "${rr}". ${tails.length} of ${rec.source.also.length} code places hold "<name> is your <function>" on their line, each equal to fill(unit) with what the code adds after it: ${tails.join(', ')}`);

// ---- 3. the content file against main's
const main = JSON.parse(git('show', 'origin/main:Elementum_App/src/content/reading-content.json'));
const leaves = (o, p = [], acc = []) => { if (typeof o === 'string') acc.push([p.join(' > '), o]); else for (const [k, x] of Object.entries(o || {})) leaves(x, [...p, k], acc); return acc; };
const before = new Map(leaves(main.variables)); const after = new Map(leaves(data.variables));
let changed = 0; let gone = 0; const added = [];
for (const [k, t] of before) { if (!after.has(k)) gone++; else if (after.get(k) !== t) changed++; }
for (const k of after.keys()) if (!before.has(k)) added.push(k);
const mine = new Set([...specKeys, ...bKeys]);
const addedNotMine = added.filter((k) => !mine.has(k));
const mineMissing = [...mine].filter((k) => !after.has(k));
const bag = (vars) => { const m = {}; for (const [k, t] of leaves(vars)) { const v = k.split(' > ')[0]; (m[v] ||= []).push(t); } for (const v in m) m[v].sort(); return m; };
const bm = bag(main.variables); const ba = bag(data.variables);
const bagDiff = Object.keys(bm).filter((v) => JSON.stringify(bm[v]) !== JSON.stringify(ba[v]));
out.push('');
out.push(`the 9 code.* variables: ${UNITS.length} units, ${wordsOk} read back with unit() equal to the code words, ${renderOk} renders by the code's own expression equal to fill(unit)`);
out.push(`content file: main ${main.counts.units} units of ${main.counts.variables} variables, now ${data.counts.units} of ${data.counts.variables}. Main's units changed ${changed}, removed ${gone}. Added ${added.length} (S4's ${mine.size}), of them not S4's ${addedNotMine.length}, S4's missing ${mineMissing.length}. Variables whose bag of words differs from main's: ${bagDiff.length}. out_of_reach equal: ${JSON.stringify(main.out_of_reach) === JSON.stringify(data.out_of_reach)}`);
const n = bad.length + changed + gone + addedNotMine.length + mineMissing.length + bagDiff.length + appDiff.length + (JSON.stringify(main.out_of_reach) === JSON.stringify(data.out_of_reach) ? 0 : 1);
out.push(`differences: ${n}`);
for (const b of bad) out.push(`BAD ${b}`);
console.log(out.join('\n'));
process.exit(n ? 1 : 0);
