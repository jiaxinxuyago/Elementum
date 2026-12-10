// R7: journeyData.js reads the loader. No word is typed: tables are cut and expressions put in their place.
import fs from 'node:fs';
const F = process.argv[2];
let s = fs.readFileSync(F, 'utf8');
const rep = (from, to) => { const n = s.split(from).length - 1; if (n !== 1) throw new Error(`found ${n} times: ` + from.slice(0, 70)); s = s.replace(from, () => to); };
// cut from a start marker through an end marker (both kept out), put `to` in
const cut = (start, end, to) => { const a = s.indexOf(start); const b = s.indexOf(end, a); if (a < 0 || b < 0 || s.indexOf(start, a + 1) >= 0) throw new Error('cut: ' + start.slice(0, 60)); s = s.slice(0, a) + to + s.slice(b + end.length); };

rep(`import { DM_POOLS } from '../../content/dmPools.js';`, `import { unit } from '../../content/readingContentLoader.js';`);

rep(`export const EL_NAME = { metal: 'Metal', earth: 'Earth', wood: 'Wood', water: 'Water', fire: 'Fire' };
export const EL_HZ = { metal: '金', earth: '土', wood: '木', water: '水', fire: '火' };`,
`// B26 (9 December 2026): the words of the map's live variables in this file are read from the one content file
// through the loader. The keys stay here (owner Q35). The tables the map retired stay as they were typed.
const NONE = '-';
// a list written in the station as items 1, 2, 3 …: its items in order (\`form\` gives the form of item i)
const listOf = (variable, member, form = (i) => String(i)) => { const out = []; for (let i = 1; ; i++) { const w = unit(variable, member, form(i)); if (w == null) return out; out.push(w); } };
const EL_KEYS = ['metal', 'earth', 'wood', 'water', 'fire'];
export const EL_NAME = Object.fromEntries(EL_KEYS.map((e) => [e, unit('code.archetypeSchema.ELEMENTS', e)]));
export const EL_HZ = Object.fromEntries(EL_KEYS.map((e) => [e, unit('code.journeyData.EL_HZ', e)]));`);

rep(`export const FAMILY_FN = { self: 'Body', resource: 'Mind', output: 'Expression', wealth: 'Action', officer: 'Order' };`,
`const fnLabelOf = (key) => unit('code.k2.K2_FUNCTIONS', key);
export const FAMILY_FN = { self: fnLabelOf('body'), resource: fnLabelOf('mind'), output: fnLabelOf('expression'), wealth: fnLabelOf('action'), officer: fnLabelOf('order') };`);

rep(`export const CONDITION = { concentrated: 'Overfueled', balanced: 'Balanced', open: 'Underfueled' };
export const APPROACH = { concentrated: 'Channel', balanced: null, open: 'Refill' };`,
`export const CONDITION = { concentrated: unit('CONDITION.term', 'Overfueled'), balanced: unit('CONDITION.term', 'Balanced'), open: unit('CONDITION.term', 'Underfueled') };
export const APPROACH = { concentrated: unit('REMEDY.term', 'Channel'), balanced: null, open: unit('REMEDY.term', 'Refill') };`);

// DEFLINE: the three condition lines from the loader. The two remedy lines stay: REMEDY.defline is retired in the map (no reader).
{
  const a = s.indexOf(`export const DEFLINE = {`); const b = s.indexOf(`};`, a);
  const body = s.slice(a, b + 2).split('\n');
  const keep = body.filter((l) => /^  (Channel|Refill): /.test(l));
  if (keep.length !== 2 || body.length !== 7) throw new Error('DEFLINE shape');
  s = s.slice(0, a) + `export const DEFLINE = {
  Overfueled: unit('CONDITION.defline', 'Overfueled'),
  Balanced: unit('CONDITION.defline', 'Balanced'),
  Underfueled: unit('CONDITION.defline', 'Underfueled'),
  // the two remedy lines are no variable of the map (REMEDY.defline is retired: no screen looks a remedy up here)
${keep.join('\n')}
};` + s.slice(b + 2);
}

cut(`export const CONDITION_READING = {`, `\n};\n\n// ── Round 2 (2026-07-23)`, `// Each reading is built from the station's units of CONDITION.reading. \`status\` is a mark of the code, not a word.
const conditionReading = (c) => {
  const u = (form) => unit('CONDITION.reading', c, form);
  const list = (part) => listOf('CONDITION.reading', c, (i) => \`\${part}.\${i}\`);
  return {
    status: 'ruled',
    mech: list('mech'), gifts: list('gifts'), costs: list('costs'),
    scenes: list('scenes').length ? [] : listOf('CONDITION.reading', c, (i) => \`scenes.\${i}.1\`).map((head, i) => [head, u(\`scenes.\${i + 1}.2\`)]),
    verb: u('verb'), helps: u('helps'), grow: u('grow'), release: u('release'),
  };
};
export const CONDITION_READING = { Overfueled: conditionReading('Overfueled'), Underfueled: conditionReading('Underfueled'), Balanced: conditionReading('Balanced') };

// ── Round 2 (2026-07-23)`);

// ADJ tables
const GODS = `['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印']`;
cut(`export const ADJ_CATALYST = {`, `\n};\nexport const ADJ_FRICTION = {`, `const GOD_KEYS = ${GODS};
export const ADJ_CATALYST = Object.fromEntries(GOD_KEYS.map((g) => [g, listOf('GOD.adj_catalyst', g)]));
export const ADJ_FRICTION = {`);
cut(`export const ADJ_FRICTION = {`, `\n};\n\n// Glossary sheet definitions`, `export const ADJ_FRICTION = Object.fromEntries(GOD_KEYS.map((g) => [g, listOf('GOD.adj_friction', g)]));

// Glossary sheet definitions`);

// the word sheet
{
  const a = s.indexOf(`const W_CORE = '`); const b = s.indexOf(`\n`, a);
  s = s.slice(0, a) + `const WORDS_SHEET = 'code.journeyData.words_sheet';\nconst W_CORE = unit(WORDS_SHEET, 'one', 'core');` + s.slice(b);
  const c = s.indexOf(`const W_CAT = '`); const d = s.indexOf(`\n`, c);
  s = s.slice(0, c) + `const W_CAT = unit(WORDS_SHEET, 'one', 'cat');` + s.slice(d);
  const e = s.indexOf(`const W_FRIC = '`); const f = s.indexOf(`\n`, e);
  s = s.slice(0, e) + `const W_FRIC = unit(WORDS_SHEET, 'one', 'fric');` + s.slice(f);
}
rep(`function condGlossaryBody(cond) {
  const remedy = cond === 'Overfueled'
    ? \`So \${APPR_LINE.Channel.verb.toLowerCase()} it: \${APPR_LINE.Channel.tail}\`
    : cond === 'Underfueled'
      ? \`So \${APPR_LINE.Refill.verb.toLowerCase()} it: \${APPR_LINE.Refill.tail}\`
      : \`Nothing to force; \${FOLD_VERDICT.Balanced}\`;
  return \`\${DEFLINE[cond]} \${remedy}\`;
}`, `function condGlossaryBody(cond) {
  const appr = cond === 'Overfueled' ? APPR_LINE.Channel : cond === 'Underfueled' ? APPR_LINE.Refill : null;
  return appr
    ? unit(WORDS_SHEET, 'one', 'cond', NONE, { values: { defline: DEFLINE[cond], remedy: appr.verb.toLowerCase(), tail: appr.tail } })
    : unit(WORDS_SHEET, 'one', 'cond_balanced', NONE, { values: { defline: DEFLINE[cond], balanced_line: FOLD_VERDICT.Balanced } });
}
// the role word of an energy (Grow, Release, Keep), alone and on a button
const PILL = 'code.MergedViews.pillOf';`);
rep(`    cat: { label: 'Grow', tint: 't-cat', pill: 'cat', icon: 'ar-up', body: W_CAT },
    fric: { label: 'Release', tint: 't-fric', pill: 'fric', icon: 'ar-down', body: W_FRIC },`,
`    cat: { label: unit(PILL, 'grow', 'word'), tint: 't-cat', pill: 'cat', icon: 'ar-up', body: W_CAT },
    fric: { label: unit(PILL, 'release', 'word'), tint: 't-fric', pill: 'fric', icon: 'ar-down', body: W_FRIC },`);

cut(`export const FOLD_VERDICT = {`, `\n};`, `export const FOLD_VERDICT = {
  Overfueled: unit('CONDITION.fold_verdict', 'Overfueled'),
  Balanced: unit('CONDITION.fold_verdict', 'Balanced'),
  Underfueled: unit('CONDITION.fold_verdict', 'Underfueled'),
};`);
cut(`export const APPR_LINE = {`, `\n};`, `export const APPR_LINE = {
  Channel: { verb: unit('REMEDY.term', 'Channel'), tail: unit('CONDITION.appr_tail', 'Channel') },
  Refill: { verb: unit('REMEDY.term', 'Refill'), tail: unit('CONDITION.appr_tail', 'Refill') },
};`);

rep(`    if (r.role === 'friction' || r.coreExcess) r.chips.push({ k: 'fric', label: 'Release' });
    if ((r.role === 'catalyst' || r.role === 'ally' || r.coreCatalyst) && !r.isCore) r.chips.push({ k: 'cat', label: 'Grow', major: r.major });
    if (r.isCore && r.coreCatalyst) r.chips.push({ k: 'cat', label: 'Grow', major: false });`,
`    if (r.role === 'friction' || r.coreExcess) r.chips.push({ k: 'fric', label: unit(PILL, 'release', 'word') });
    if ((r.role === 'catalyst' || r.role === 'ally' || r.coreCatalyst) && !r.isCore) r.chips.push({ k: 'cat', label: unit(PILL, 'grow', 'word'), major: r.major });
    if (r.isCore && r.coreCatalyst) r.chips.push({ k: 'cat', label: unit(PILL, 'grow', 'word'), major: false });`);

rep(`    mechTitle: r.isCore ? 'The energy that is you' : \`Why \${r.name} is your \${fnLabel}\`,`,
`    mechTitle: r.isCore ? unit('code.journeyData.mechTitle', 'one', 'core') : unit('code.journeyData.mechTitle', 'one', 'other', NONE, { values: { element: r.name, function: fnLabel } }),`);

rep(`  if (r.isCore) {
    return condition === 'Overfueled' ? { pole: 'cond', verdict: 'Release it.', dir: 'release', verb: 'release' }
      : condition === 'Underfueled' ? { pole: 'cond', verdict: 'Grow it.', dir: 'grow', verb: 'grow' }
        : { pole: 'cond', verdict: 'Keep the mix.', dir: 'keep', verb: 'keep' };
  }
  if (condition === 'Balanced') return { pole: 'cond', verdict: 'Keep the mix.', dir: 'keep', verb: 'keep' };
  const friction = r.role === 'friction' || r.coreExcess;
  if (friction) return { pole: 'friction', verdict: 'Release it.', dir: 'release', verb: 'release' };
  return { pole: 'catalyst', verdict: 'Grow it.', dir: 'grow', verb: 'grow' };`,
`  // the verdict is the button word of the role with a full stop
  const verdictOf = (role) => \`\${unit(PILL, role, 'button')}.\`;
  if (r.isCore) {
    return condition === 'Overfueled' ? { pole: 'cond', verdict: verdictOf('release'), dir: 'release', verb: 'release' }
      : condition === 'Underfueled' ? { pole: 'cond', verdict: verdictOf('grow'), dir: 'grow', verb: 'grow' }
        : { pole: 'cond', verdict: 'Keep the mix.', dir: 'keep', verb: 'keep' };
  }
  if (condition === 'Balanced') return { pole: 'cond', verdict: 'Keep the mix.', dir: 'keep', verb: 'keep' };
  const friction = r.role === 'friction' || r.coreExcess;
  if (friction) return { pole: 'friction', verdict: verdictOf('release'), dir: 'release', verb: 'release' };
  return { pole: 'catalyst', verdict: verdictOf('grow'), dir: 'grow', verb: 'grow' };`);

rep(`const REL_HEAD_FALLBACK = { own: '{El} strengthens {the archetype}', feeds: '{El} feeds {the archetype}', tames: '{El} shapes {the archetype}', you_feed: '{El} draws from {the archetype}', you_tame: '{El} is shaped by {the archetype}' };`,
`// the plain head of a relation, by the function the energy runs (the station keys it by FAMILY)
const relHead = (fn) => unit('code.journeyData.REL_HEAD_FALLBACK', fn);
const REL_HEAD_FALLBACK = { own: relHead('body'), feeds: relHead('mind'), tames: relHead('order'), you_feed: relHead('expression'), you_tame: relHead('action') };`);

rep(`  const BIG = new Set(['abundant', 'dominant']);
  const pool = DM_POOLS[m.stem] || {};
  const faces = order.map((r) => {
    const row = rows[r.el]; const kind = row.pole === 'friction' ? 'shadows' : 'gifts';
    const atDoor = (pool[kind] || []).filter((x) => x.door === row.fnKey);`,
`  const BIG = new Set(['abundant', 'dominant']);
  const faces = order.map((r) => {
    const row = rows[r.el]; const kind = row.pole === 'friction' ? 'shadows' : 'gifts';
    const atDoor = dmPool(m.stem, kind).filter((x) => x.door === row.fnKey);`);
rep(`    const cell = pool.energy_faces?.[row.fnKey]?.[row.pole === 'friction' ? 'friction' : 'catalyst'] || null;`,
`    // (the station holds no energy_faces cell today: STEM.energy_faces is retired in the map, so no cell is read)
    const cell = null;`);
rep(`const YIN_STEMS = '乙丁己辛癸';`, `const YIN_STEMS = '乙丁己辛癸';
// The Day Master pools (STEM.gifts, STEM.shadows): seven faces a stem, in the station's order, the same for all ten
// stems (REA_02 §5h): the door (the function) of each, Body and Mind doubled, their second face the big one (a
// gift's wide, a shadow's excess). The door and the face are keys of the code. The phrase and the line are the station's.
const POOL_DOORS = ['body', 'body', 'mind', 'mind', 'expression', 'action', 'order'];
const dmPool = (stem, kind) => POOL_DOORS.map((door, i) => ({
  phrase: unit(\`STEM.\${kind}\`, stem, \`\${i + 1}.phrase\`), door,
  face: POOL_DOORS[i - 1] === door ? (kind === 'shadows' ? 'excess' : 'wide') : 'echo',
  desc: unit(\`STEM.\${kind}\`, stem, \`\${i + 1}.desc\`),
})).filter((x) => x.phrase != null);`);
fs.writeFileSync(F, s);
console.log('journeyData.js edited');
