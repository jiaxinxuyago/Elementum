// B26 S2 proof (work/21/PLAN.md section 5, an S batch):
//  1. every new unit, read back with unit() from the content file at its map address, filled with real values, equals
//     the words the app code makes today for the same values, for every member and form (0 differences);
//  2. every unit of the file before S2 is unchanged (main's file against this one, variable by variable).
//   node proof.mjs <worktree>
import path from 'node:path';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { code, patterns } from './s2code.mjs';

const root = path.resolve(process.argv[2] || '.');
const { unit, fill, readingContent } = await import(pathToFileURL(path.join(root, 'Elementum_App/src/content/readingContentLoader.js')).href);
const k = code(root);
const P = patterns(root);

let checked = 0; const diffs = []; const used = new Set();
const U = (id, form = '-') => { used.add(`${id} > ${form}`); const w = unit(id, 'one', form); if (w == null) diffs.push(`${id} > one > ${form}: no unit in the content file`); return w; };
const same = (what, app, station) => { checked++; if (app !== station) diffs.push(`${what}\n    app:     ${JSON.stringify(app)}\n    station: ${JSON.stringify(station)}`); };

// every unit of the patterns is in the file at its address, word for word
for (const [id, p] of Object.entries(P)) for (const [f, w] of Object.entries(p.forms)) same(`${id} > ${f || '-'} (as read from the code)`, w, U(id, f || '-'));

const EL = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
const NAMES = ['Magistrate', 'General', 'Alchemist', 'Virtuoso', 'Mentor', 'Peer', 'Rival', 'Banker', 'Investor', 'Artist'];
const persona = (g) => NAMES[g];
const An = (el) => k.anC(el).replace(/^a/, 'A');

// stars claim
for (let n = 0; n <= 14; n++) for (const helper of [false, true]) {
  const form = `${n === 1 ? 'single' : 'many'}${helper ? '_helper' : ''}`;
  same(`stars_claim n=${n} helper=${helper}`, k.starsClaim(n, helper), fill(U('code.depthResolve.stars_claim', form), { Count: k.NUMW[n] || n }));
}
// rescue label: no decade, one, two, three
for (let m = 0; m <= 3; m++) for (let s = 0; s < 3; s++) {
  const decs = Array.from({ length: m }, (_, i) => ({ god: (s + i * 3) % 10, startYear: 1990 + s * 7 + i * 10, endYear: 1999 + s * 7 + i * 10 }));
  const station = [U('code.depthResolve.rescue_label', 'label'), ...decs.map((l) => fill(U('code.depthResolve.rescue_label', 'decade'), { god: persona(l.god), start_year: l.startYear, end_year: l.endYear }))].join(' · ');
  same(`rescue_label decades=${m} set=${s}`, k.rescueLabel(decs, persona), station);
}
// missing label: hour known or not, season or not, the four decade clauses
const age = 40;
for (const hu of [false, true]) for (const season of [false, true]) for (const dec of ['now', 'coming', 'lived', 'none']) for (const god of [0, 4, 9]) {
  const g = { god };
  const d = { startYear: 2020 + god, endYear: 2029 + god };
  const nowOrNext = dec === 'now' ? { ...d, startAge: 38, endAge: 47 } : dec === 'coming' ? { ...d, startAge: 48, endAge: 57 } : undefined;
  const decs = dec === 'none' ? [] : [{ ...d, startAge: dec === 'lived' ? 18 : 38, endAge: dec === 'lived' ? 27 : 47 }];
  const app = k.missingTag({ hu, seasonGods: new Set(season ? [god] : []), g, persona, nowOrNext, age, decs });
  const v = { god: persona(god), start_year: d.startYear, end_year: d.endYear };
  const clause = { now: 'decade_now', coming: 'decade_coming', lived: 'decade_lived', none: 'no_decade' }[dec];
  const station = [hu ? U('code.depthResolve.missing_label', 'hour_unknown') : fill(U('code.depthResolve.missing_label', 'no_god'), v), season ? U('code.depthResolve.missing_label', 'season') : null, fill(U('code.depthResolve.missing_label', clause), v)].filter(Boolean).join(' · ');
  same(`missing_label hu=${hu} season=${season} decade=${dec} god=${god}`, app, station);
}
// share words, over the whole range
for (let i = 0; i <= 200; i++) {
  const x = i / 200;
  const form = x >= 0.72 ? 'from_72' : x >= 0.6 ? 'from_60' : x >= 0.5 ? 'from_50' : 'under_50';
  same(`share x=${x}`, k.shareWords(x), U('code.depthResolve.shareWords', form));
}
// WHEN, every key the code holds
for (const [w, x] of Object.entries(k.WHEN)) same(`WHEN "${w}"`, x, U('code.depthResolve.WHEN', w.replace(/ /g, '_')));

// chapters claim: every chapter, with and without the energy and the decade, every element
for (const gate of Object.keys(k.CHAPTER)) for (const e of [null, ...EL]) for (const c of [null, ...EL]) {
  const chNow = e ? { energy: { el: e } } : (gate === 'day' ? {} : undefined);
  const cur = c ? { el: c } : null;
  const form = e && c ? 'carrying_decade' : e ? 'carrying' : c ? 'decade' : 'plain';
  same(`claim gate=${gate} energy=${e} decade=${c}`, k.chaptersClaim(gate, chNow, cur), fill(U('code.chaptersResolve.claim', form), { chapter: k.CHAPTER[gate], el: e, decade_el: c, an: c ? k.anC(c) : null }));
}
// decade label
for (const dt of ['now', 'lived', 'coming']) for (const el of EL) for (const s of [0, 11, 23]) {
  const l = { el, startAge: s, endAge: s + 9, startYear: 1990 + s };
  same(`decade_label dt=${dt} el=${el} start=${s}`, k.decadeLabel(dt, l), fill(U('code.chaptersResolve.decade_label', dt === 'now' ? 'now' : 'line'), { An: An(el), an: k.anC(el), el, start_age: l.startAge, end_age: l.endAge, start_year: l.startYear }));
}
// manual.brings
for (const el of EL) for (const b of ['now', 'coming', 'none']) {
  const brings = b === 'none' ? null : { startYear: 2031, t: b };
  same(`brings el=${el} decade=${b}`, k.brings(el, brings, (x) => x.t), fill(U('code.chaptersResolve.brings', b), { el, year: 2031 }));
}
same('brings with no element', k.brings(undefined, null, () => 'now'), null);
// YearCard
for (const el of EL) for (const status of ['now', 'coming', 'lived']) for (const nd of [null, ...EL]) {
  const y = { year: 2026, el, status, fn: 'Expression', newDecade: nd };
  same(`year_head head el=${el}`, k.yearHead(y), fill(U('code.ChaptersViews.year_head', 'head'), { year: y.year, an: k.anV(el), el }));
  same(`year_head small status=${status}`, k.yearSmall(y), status === 'now' ? fill(U('code.ChaptersViews.year_head', 'now'), { fn: y.fn }) : y.fn);
  if (nd) same(`year_head new decade ${nd}`, k.newDecade(y), fill(U('code.ChaptersViews.year_head', 'new_decade'), { el: nd }));
}
// the lock (both places in ChaptersViews.jsx)
for (const el of EL) for (const last of [2030, 2034]) {
  const nowYear = { year: 2026, el }; const L = { years: [{ year: 2027 }, { year: last }] };
  const station = fill(U('code.ChaptersViews.years_lock'), { year: 2026, an: k.anV(el), el, last_year: last });
  same(`years_lock ChaptersPaper el=${el} last=${last}`, k.lockB(nowYear, L), station);
  same(`years_lock EnergyChaptersPage el=${el} last=${last}`, k.lockA(nowYear, L), station);
}

// every unit of the ten variables in the file was used
const inFile = [];
for (const id of Object.keys(P)) for (const [f, alts] of Object.entries(readingContent.units(id).one)) for (const a of Object.keys(alts)) inFile.push(`${id} > ${f}${a === '-' ? '' : ` > ${a}`}`);
const unused = inFile.filter((x) => !used.has(x));

// 2. the units of main's file are unchanged
const mainText = execFileSync('git', ['-C', root, 'show', 'origin/main:Elementum_App/src/content/reading-content.json'], { encoding: 'utf8', maxBuffer: 64e6 });
const main = JSON.parse(mainText);
const now = JSON.parse(fs.readFileSync(path.join(root, 'Elementum_App/src/content/reading-content.json'), 'utf8'));
const changedVars = Object.keys(main.variables).filter((id) => JSON.stringify(main.variables[id]) !== JSON.stringify(now.variables[id]));
const added = Object.keys(now.variables).filter((id) => !(id in main.variables));
const leaves = (vs) => { let n = 0; for (const s of Object.values(vs)) for (const m of Object.values(s)) for (const f of Object.values(m)) for (const fm of Object.values(f)) n += Object.keys(fm).length; return n; };
const offSame = JSON.stringify(main.out_of_reach) === JSON.stringify(now.out_of_reach);

const out = [
  `B26 S2 proof, ${new Date().toISOString().slice(0, 10)}, worktree HEAD ${execFileSync('git', ['-C', root, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim()}`,
  `1. New units read back with unit() from Elementum_App/src/content/reading-content.json`,
  `   units of the ten variables in the file: ${inFile.length}, each used by a case: ${inFile.length - unused.length}${unused.length ? ` (unused: ${unused.join(', ')})` : ''}`,
  `   comparisons (station unit filled with real values against the app code's own expression): ${checked}`,
  `   differences: ${diffs.length}`,
  ...diffs.slice(0, 40).map((d) => `   ${d}`),
  `2. Units already in main's file (origin/main ${execFileSync('git', ['-C', root, 'rev-parse', '--short', 'origin/main'], { encoding: 'utf8' }).trim()})`,
  `   main: ${main.counts.units} units of ${main.counts.variables} variables. now: ${now.counts.units} units of ${now.counts.variables} variables`,
  `   main's variables changed: ${changedVars.length}${changedVars.length ? ` (${changedVars.join(', ')})` : ''}`,
  `   variables added: ${added.length} (${added.join(', ')}), ${leaves(Object.fromEntries(added.map((id) => [id, now.variables[id]])))} units`,
  `   out_of_reach the same: ${offSame}`,
];
console.log(out.join('\n'));
process.exit(diffs.length || unused.length || changedVars.length || !offSame || added.length !== 10 ? 1 : 0);
