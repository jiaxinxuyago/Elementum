// Checker's own compare: words read from the app code at the given tree vs unit() from the content file.
import fs from 'node:fs';
import path from 'node:path';
const WT = process.argv[2];
const APP = path.join(WT, 'Elementum_App/src');
const { readingContent: rc } = await import(path.join(APP, 'content/readingContentLoader.js'));
const S = (f) => fs.readFileSync(path.join(APP, f), 'utf8');
const lineOf = (f, needle) => { const ls = S(f).split('\n').filter((l) => l.includes(needle)); if (ls.length !== 1) throw new Error(`${f}: ${ls.length} lines with ${needle}`); return ls[0]; };
// object or array literal named NAME in file, evaluated
const literal = (f, name) => {
  const t = S(f); const m = t.match(new RegExp(`(?:export )?const ${name} = `)); if (!m) throw new Error(`no ${name} in ${f}`);
  let i = m.index + m[0].length; const open = t[i]; const close = open === '{' ? '}' : ']'; let d = 0, q = null, j = i;
  for (; j < t.length; j++) { const c = t[j];
    if (q) { if (c === '\\') { j++; continue; } if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; continue; }
    if (c === open) d++; else if (c === close) { d--; if (!d) break; } }
  return new Function(`return ${t.slice(i, j + 1)}`)();
};
const ev = (scope, expr) => new Function(...Object.keys(scope), `return (${expr});`)(...Object.values(scope));
const fill = rc.fill;
const res = {}; let total = 0, bad = 0; const seen = {};
const cmp = (v, member, form, codeWords, values = null) => {
  const w = rc.unit(v, member, form, '-');
  const got = w == null ? null : values ? fill(w, values) : w;
  res[v] ??= { checks: 0, diffs: [] }; res[v].checks++; total++;
  (seen[v] ??= new Set()).add(`${member}|${form}`);
  if (got !== codeWords) { bad++; res[v].diffs.push({ member, form, code: codeWords, station: got }); }
};
// the family member names come from the code's own FAMILY_FN (journeyData.js)
const FAMILY_FN = literal('components/journey/journeyData.js', 'FAMILY_FN');
const famMember = (fam) => FAMILY_FN[fam === 'seal' ? 'resource' : fam].toLowerCase();

// ---- S1 ----
{ const FAM_REL = literal('components/journey/journeyData.js', 'FAM_REL'); const T = literal('components/journey/journeyData.js', 'REL_HEAD_FALLBACK');
  const fillT = ev({}, lineOf('components/journey/journeyData.js', 'const fillT =').replace(/^const fillT = /, '').replace(/;\s*$/, ''));
  for (const [fam, rel] of Object.entries(FAM_REL)) for (const vals of [{ El: 'Fire', 'the archetype': 'the Oak' }, { El: 'Water', 'the archetype': 'the Lantern' }]) {
    cmp('code.journeyData.REL_HEAD_FALLBACK', famMember(fam), '-', fillT(T[rel], vals), vals); } }
{ const { RELATIONS } = await import(path.join(APP, 'content/dailyGuidance.js'));
  for (const [fam, r] of Object.entries(RELATIONS)) { const m = famMember(fam);
    cmp('code.dailyGuidance.RELATIONS', m, 'label', r.label);
    for (const [dm, today] of [['Wood', 'Fire'], ['Metal', 'Earth']]) cmp('code.dailyGuidance.RELATIONS', m, 'narrative', r.narrative(dm, today), { dm, today });
    r.doThis.forEach((x, i) => cmp('code.dailyGuidance.RELATIONS', m, `doThis.${i + 1}`, x));
    r.avoid.forEach((x, i) => cmp('code.dailyGuidance.RELATIONS', m, `avoid.${i + 1}`, x)); } }
{ const { K2_FUNCTIONS } = await import(path.join(APP, 'content/k2.js')); for (const f of K2_FUNCTIONS) cmp('code.k2.K2_FUNCTIONS', f.key, '-', f.label); }
{ // RelationMark: the code's own `said` expression, and the core form's words
  const f = 'components/journey/EnergyJourney.jsx'; const saidX = lineOf(f, 'const said = ').replace(/^\s*const said = /, '').replace(/;\s*$/, '');
  const EL_NAME = literal('components/journey/journeyData.js', 'EL_NAME');
  const core = lineOf(f, 'rm-own').match(/<em>([^<]+)<\/em>/)[1];
  cmp('code.EnergyJourney.RelationMark', 'body', '-', core);
  // FEEDS cycle: wood feeds fire feeds earth feeds metal feeds water; shapes: wood shapes earth, earth water, water fire, fire metal, metal wood
  const coreEl = 'wood';
  const cases = [['water', 'wood', 'feeds', 'mind'], ['wood', 'fire', 'feeds', 'expression'], ['wood', 'earth', 'shapes', 'action'], ['metal', 'wood', 'shapes', 'order']];
  for (const [a, b, verb, m] of cases) { const feeds = verb === 'feeds'; const other = a === coreEl ? b : a;
    cmp('code.EnergyJourney.RelationMark', m, '-', ev({ a, b, coreEl, feeds, EL_NAME }, saidX), { El: EL_NAME[other] }); } }
{ const T = literal('components/reading/chaptersResolve.js', 'FN_WORD'); for (const [k, w] of Object.entries(T)) cmp('code.chaptersResolve.FN_WORD', k.toLowerCase(), '-', w); }
{ const T = literal('components/reading/depthResolve.js', 'FAMILY_NOUN'); for (const [k, w] of Object.entries(T)) cmp('code.depthResolve.FAMILY_NOUN', famMember(k), '-', w); }
{ const T = literal('components/journey/journeyData.js', 'EL_HZ'); for (const [k, w] of Object.entries(T)) cmp('code.journeyData.EL_HZ', k, '-', w); }
{ const { ELEMENTS } = await import(path.join(APP, 'contract/archetypeSchema.js')); for (const w of ELEMENTS) cmp('code.archetypeSchema.ELEMENTS', w.toLowerCase(), '-', w); }
{ const T = literal('content/dailyGuidance.js', 'ELEMENT_HOURS'); for (const [k, rows] of Object.entries(T)) rows.forEach(([time, line], i) => { cmp('code.dailyGuidance.ELEMENT_HOURS', k.toLowerCase(), `${i + 1}.time`, time); cmp('code.dailyGuidance.ELEMENT_HOURS', k.toLowerCase(), `${i + 1}.line`, line); }); }
{ const T = literal('components/reading/depthResolve.js', 'GLOSS'); for (const [k, w] of Object.entries(T)) cmp('code.depthResolve.GLOSS', k, '-', w); }
{ const { PERSONA_READING } = await import(path.join(APP, 'content/reading/facesContent.js'));
  for (const [g, p] of Object.entries(PERSONA_READING)) for (const [k, w] of Object.entries(p)) { if (Array.isArray(w)) w.forEach((x, i) => cmp('code.facesContent.PERSONA_READING', g, `${k}.${i + 1}`, x)); else cmp('code.facesContent.PERSONA_READING', g, k, w); } }
{ const { STEM_CARD_DATA } = await import(path.join(APP, 'content/archetypeSource.js'));
  for (const [s, c] of Object.entries(STEM_CARD_DATA)) for (const [k, w] of Object.entries(c.identity.elementIntro)) cmp('code.archetypeSource.STEM_CARD_DATA.elementIntro', s, k, w); }

// ---- S2 ----
const DR = 'components/reading/depthResolve.js';
const NUMW = literal(DR, 'NUMW');
const pl = (n, one, many) => (n === 1 ? one : many); const an = (w) => (/^[AEIOU]/.test(w) ? 'an' : 'a');
{ // stars claim: the code's own line
  const x = lineOf(DR, 'const claim = `').replace(/^\s*const claim = /, '').replace(/;\s*$/, '');
  for (const n of [1, 2, 3, 7]) for (const helper of [false, true])
    cmp('code.depthResolve.stars_claim', 'one', `${n === 1 ? 'single' : 'many'}${helper ? '_helper' : ''}`, ev({ NUMW, n, pl, helper }, x), { Count: NUMW[n] }); }
{ // rescue label
  const x = lineOf(DR, "label: rescueDecs.length ?").replace(/^\s*label: /, '').replace(/,\s*$/, '');
  const persona = (g) => g;
  for (const rescueDecs of [[], [{ god: 'Alchemist', startYear: 2010, endYear: 2019 }], [{ god: 'General', startYear: 2030, endYear: 2039 }, { god: 'Magistrate', startYear: 2040, endYear: 2049 }]]) {
    const code = ev({ rescueDecs, persona }, x);
    const st = [rc.unit('code.depthResolve.rescue_label', 'one', 'label'), ...rescueDecs.map((l) => fill(rc.unit('code.depthResolve.rescue_label', 'one', 'decade'), { god: l.god, start_year: l.startYear, end_year: l.endYear }))].join(' · ');
    res['code.depthResolve.rescue_label'] ??= { checks: 0, diffs: [] }; res['code.depthResolve.rescue_label'].checks++; total++;
    (seen['code.depthResolve.rescue_label'] ??= new Set()).add('one|label'); if (rescueDecs.length) seen['code.depthResolve.rescue_label'].add('one|decade');
    if (st !== code) { bad++; res['code.depthResolve.rescue_label'].diffs.push({ code, station: st }); } } }
{ // missing label: the code's own tag expression
  const x = lineOf(DR, 'const tag = [hu ?').replace(/^\s*const tag = /, '') + ' ' + lineOf(DR, "nowOrNext ? (nowOrNext.startAge <= age ?").trim().replace(/;\s*$/, '');
  const persona = (g) => g; const g = { god: 'Alchemist' }; const age = 40;
  const U = (f, vals) => fill(rc.unit('code.depthResolve.missing_label', 'one', f), vals || {});
  const decsCases = { none: [], lived: [{ startAge: 10, endAge: 19, startYear: 2000, endYear: 2009 }], now: [{ startAge: 35, endAge: 44, startYear: 2025, endYear: 2034 }], coming: [{ startAge: 55, endAge: 64, startYear: 2045, endYear: 2054 }] };
  for (const hu of [false, true]) for (const inSeason of [false, true]) for (const [kind, decs] of Object.entries(decsCases)) {
    const nowOrNext = decs.find((l) => l.endAge >= age); const seasonGods = new Set(inSeason ? ['Alchemist'] : []);
    const code = ev({ hu, persona, g, seasonGods, nowOrNext, age, decs }, x);
    const d = decs[0]; const yrs = d ? { start_year: d.startYear, end_year: d.endYear, god: 'Alchemist' } : {};
    const st = [hu ? U('hour_unknown') : U('no_god', { god: 'Alchemist' }), inSeason ? U('season') : null, kind === 'none' ? U('no_decade') : U(`decade_${kind}`, yrs)].filter(Boolean).join(' · ');
    const v = 'code.depthResolve.missing_label'; res[v] ??= { checks: 0, diffs: [] }; res[v].checks++; total++;
    (seen[v] ??= new Set()); seen[v].add(hu ? 'one|hour_unknown' : 'one|no_god'); if (inSeason) seen[v].add('one|season'); seen[v].add(kind === 'none' ? 'one|no_decade' : `one|decade_${kind}`);
    if (st !== code) { bad++; res[v].diffs.push({ code, station: st }); } } }
{ const x = lineOf(DR, 'const shareWords = ').replace(/^const shareWords = /, '').replace(/;\s*$/, ''); const f = ev({}, x);
  for (const [v, form] of [[0.9, 'from_72'], [0.72, 'from_72'], [0.7, 'from_60'], [0.6, 'from_60'], [0.55, 'from_50'], [0.5, 'from_50'], [0.49, 'under_50'], [0.3, 'under_50']]) cmp('code.depthResolve.shareWords', 'one', form, f(v)); }
{ const T = literal(DR, 'WHEN'); for (const [k, w] of Object.entries(T)) cmp('code.depthResolve.WHEN', 'one', k.replace(/ /g, '_'), w); }
const CR = 'components/reading/chaptersResolve.js';
{ const CHAPTER = literal(CR, 'CHAPTER'); const x = lineOf(CR, 'const claim = `You are in').replace(/^\s*const claim = /, '').replace(/;\s*$/, '');
  for (const gateNow of ['year', 'day']) for (const chNow of [null, { energy: { el: 'Fire' } }]) for (const cur of [null, { el: 'Wood' }, { el: 'Earth' }]) {
    const form = chNow && cur ? 'carrying_decade' : chNow ? 'carrying' : cur ? 'decade' : 'plain';
    cmp('code.chaptersResolve.claim', 'one', form, ev({ CHAPTER, gateNow, chNow, cur, an }, x), { chapter: CHAPTER[gateNow], el: chNow?.energy.el, an: cur && an(cur.el), decade_el: cur?.el }); } }
{ const x = lineOf(CR, "label: `${dt === 'now' ? 'Now · ' : ''}").replace(/^\s*label: /, '').replace(/,\s*$/, '');
  for (const dt of ['now', 'lived', 'coming']) for (const el of ['Wood', 'Earth']) { const l = { el, startAge: 25, endAge: 34, startYear: 2020 };
    cmp('code.chaptersResolve.decade_label', 'one', dt === 'now' ? 'now' : 'line', ev({ dt, an, l }, x), { An: an(el).replace(/^a/, 'A'), an: an(el), el, start_age: 25, end_age: 34, start_year: 2020 }); } }
{ const x = lineOf(CR, 'brings: first ? (brings ?').replace(/^\s*brings: /, '').replace(/ };\s*$/, '');
  for (const [first, brings, t, form] of [['Fire', null, null, 'none'], ['Fire', { startYear: 2031 }, 'now', 'now'], ['Water', { startYear: 2041 }, 'coming', 'coming']])
    cmp('code.chaptersResolve.brings', 'one', form, ev({ first, brings, decTense: () => t }, x), { el: first, year: brings?.startYear }); }
const CV = 'components/journey/ChaptersViews.jsx';
const jsx = (s) => '`' + s.replace(/(?<!\$)\{/g, '${') + '`';
{ const l116 = lineOf(CV, '<b>{y.year}, {an(y.el)} {y.el} year</b>');
  const head = l116.match(/<b>(.*?)<\/b>/)[1]; const small = l116.match(/<small>(.*?)<\/small>/)[1];
  const nd = lineOf(CV, 'A new decade begins').match(/className="lc-newdec">(.*?)<\/span>/)[1];
  for (const el of ['Fire', 'Earth']) { const y = { year: 2027, el, status: 'now', fn: 'Mind', newDecade: el };
    cmp('code.ChaptersViews.year_head', 'one', 'head', ev({ y, an }, jsx(head)), { year: 2027, an: an(el), el });
    cmp('code.ChaptersViews.year_head', 'one', 'now', ev({ y, an }, jsx(small)), { fn: 'Mind' });
    cmp('code.ChaptersViews.year_head', 'one', 'new_decade', ev({ y, an }, jsx(nd)), { el }); }
  const lk = S(CV).split('\n').filter((l) => l.includes('what it brings you, and each year to')).map((l) => l.match(/what=\{(`[^`]+`)\}/)[1]);
  for (const x of new Set(lk)) for (const el of ['Fire', 'Earth']) { const nowYear = { year: 2027, el }; const L = { years: [{ year: 2027 }, { year: 2031 }] };
    cmp('code.ChaptersViews.years_lock', 'one', '-', ev({ nowYear, an, L }, x), { year: 2027, an: an(el), el, last_year: 2031 }); } }

// ---- S3 ----
{ const f = 'components/journey/DomainsViews.jsx'; const list = ev({}, lineOf(f, 'const list = (xs)').replace(/^const list = /, '').replace(/;\s*$/, ''));
  const x = lineOf(f, 'const claim = tops.length >= 2').replace(/^\s*const claim = /, '').replace(/;\s*$/, '');
  cmp('code.DomainsViews.claim', 'one', 'even', ev({ tops: [], list }, x));
  cmp('code.DomainsViews.claim', 'one', 'single', ev({ tops: ['Wealth'], list }, x), { domain: 'Wealth' });
  cmp('code.DomainsViews.claim', 'one', 'pair', ev({ tops: ['Wealth', 'Love', 'Mind'], list }, x), { first: 'Wealth', second: 'Love' });
  // the other places print the same sentence without its full stop
  const j = lineOf('components/journey/JourneyStage.jsx', 'domains: v5Top.length === 2').replace(/^\s*domains: /, '').replace(/,\s*$/, '');
  const one = ev({ v5Top: [{ domain: 'Wealth', seats: [1, 2] }, { domain: 'Love', seats: [1] }] }, j); const two = ev({ v5Top: [{ domain: 'Wealth', seats: [1] }, { domain: 'Love', seats: [1] }] }, j);
  cmp('code.DomainsViews.claim', 'one', 'single', one + '.', { domain: 'Wealth' }); cmp('code.DomainsViews.claim', 'one', 'pair', two + '.', { first: 'Wealth', second: 'Love' }); }
{ const CHAPTER = literal(DR, 'CHAPTER'); const xw = lineOf(DR, "const where = per.length === 1 ?").replace(/^\s*const where = /, '') + ' ' + lineOf(DR, ": `${per.map(([g, k], i)").trim().replace(/;\s*$/, '');
  const xi = lineOf(DR, 'const intro = n ?').replace(/^\s*const intro = /, '').replace(/;\s*$/, '');
  const U = (f, vals) => fill(rc.unit('code.depthResolve.domain_intro', 'one', f), vals || {});
  const v = 'code.depthResolve.domain_intro'; const d = 'Career';
  for (const per of [[], [['month', 1]], [['day', 2]], [['hour', 3]], [['year', 1], ['day', 1]], [['month', 2], ['hour', 1]], [['year', 1], ['month', 2], ['day', 1]]]) {
    const n = per.reduce((s, [, k]) => s + k, 0);
    const where = ev({ per, n, NUMW, pl, CHAPTER }, xw); const code = ev({ n, NUMW, pl, d, where }, xi);
    let w; if (per.length === 1) w = n === 1 ? U('sits_one', { chapter: CHAPTER[per[0][0]] }) : n === 2 ? U('sits_both', { chapter: CHAPTER[per[0][0]] }) : U('sits_all', { number: NUMW[n].toLowerCase(), chapter: CHAPTER[per[0][0]] });
    else { const parts = per.map(([g, k], i) => (i === 0 ? U(k === 1 ? 'split_first_one' : 'split_first_many', { Number: NUMW[k], chapter: CHAPTER[g] }) : U('split_next', { number: NUMW[k].toLowerCase(), chapter: CHAPTER[g] })));
      w = `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}.`; }
    const st = n ? `${U(n === 1 ? 'rules_one' : 'rules_many', { Number: NUMW[n], domain: d })} ${w}` : U('rules_none', { domain: d });
    res[v] ??= { checks: 0, diffs: [] }; res[v].checks++; total++; if (st !== code) { bad++; res[v].diffs.push({ code, station: st }); } }
  seen[v] = new Set(['rules_many', 'rules_none', 'rules_one', 'sits_all', 'sits_both', 'sits_one', 'split_first_many', 'split_first_one', 'split_next'].map((f) => `one|${f}`)); }
const DV = 'components/journey/DepthViews.jsx'; const NUMWV = literal(DV, 'NUMW');
{ const x = lineOf(DV, 'const seatHead = seatBlocks.length > 0').replace(/^\s*const seatHead = /, '').replace(/;\s*$/, '');
  for (const [n, form] of [[0, 'none'], [1, 'one'], [2, 'many'], [4, 'many']]) { const seatBlocks = Array(Math.min(n, 1)).fill({}); const v = { domain: 'Love' };
    cmp('code.DepthViews.seatHead', 'one', form, ev({ seatBlocks, seatCount: n, NUMW: NUMWV, v }, x), { number: NUMWV[n]?.toLowerCase(), domain: 'Love' }); }
  // the live page's JSX copy (DomainReadingCards)
  const jl = lineOf(DV, 'dp-stepey dp-stephead">The {seatCount').match(/dp-stephead">(.*?)<\/span>/)[1];
  for (const n of [1, 3]) cmp('code.DepthViews.seatHead', 'one', n === 1 ? 'one' : 'many', ev({ seatCount: n, NUMW: NUMWV, v: { domain: 'Love' } }, jsx(jl)), { number: NUMWV[n].toLowerCase(), domain: 'Love' }); }
{ const GS = (await import(path.join(APP, 'components/reading/domainsResolve.js'))); const { GATE_START, GATE_SPAN } = GS; const CHAPTER = literal(DR, 'CHAPTER');
  const x = lineOf(DR, 'const meta = [CHAPTER[p.gateKey]').replace(/^\s*const meta = /, '').replace(/;\s*$/, '');
  const U = (f, vals) => fill(rc.unit('code.depthResolve.seat_meta', 'one', f), vals || {}); const v = 'code.depthResolve.seat_meta';
  for (const t of ['coming', 'now', 'lived']) for (const birthYear of [null, 1990]) for (const kind of ['stem', 'branch']) { const p = { gateKey: 'day', kind };
    const code = ev({ CHAPTER, p, t, GATE_START, GATE_SPAN, birthYear }, x);
    const st = [CHAPTER.day, t === 'coming' ? (birthYear == null ? U('from', { age: GATE_START.day }) : U('from_year', { age: GATE_START.day, year: birthYear + GATE_START.day })) : GATE_SPAN.day, kind === 'stem' ? U('plain_view') : null, U(`tense_${t}`)].filter(Boolean).join(' · ');
    res[v] ??= { checks: 0, diffs: [] }; res[v].checks++; total++; if (st !== code) { bad++; res[v].diffs.push({ code, station: st }); } }
  seen[v] = new Set(['from', 'from_year', 'plain_view', 'tense_coming', 'tense_lived', 'tense_now'].map((f) => `one|${f}`));
  // gap label
  const xg = lineOf(DR, "label: `${CHAPTER[gateNow]} · ${GATE_START[gateNow]} to now").match(/label: (`[^`]+`)/)[1];
  for (const gateNow of ['month', 'day', 'hour']) cmp('code.depthResolve.gap_label', 'one', '-', ev({ CHAPTER, GATE_START, gateNow, d: 'Health' }, xg), { chapter: CHAPTER[gateNow], age: GATE_START[gateNow], domain: 'Health' });
  // period labels
  const persona = (g) => g; const xd = lineOf(DR, 'const decLabel = ').replace(/^const decLabel = /, '').replace(/;\s*$/, ''); const decLabel = ev({ an, persona }, xd);
  const xn = lineOf(DR, "return { label: `${decLabel(l)}${l === cur ? ' · now' : ''}`").match(/label: (`[^`]+`)/)[1];
  const xy = lineOf(DR, 'label: `${y.year} · ${an(persona(y.god))}').match(/label: (`[^`]+`)/)[1];
  for (const god of ['Alchemist', 'General']) { const l = { god, startYear: 2020, endYear: 2029 }; const A = an(god).replace(/^a/, 'A');
    cmp('code.depthResolve.period_label', 'one', 'decade', ev({ decLabel, l, cur: null }, xn), { A, persona: god, start: 2020, end: 2029 });
    cmp('code.depthResolve.period_label', 'one', 'decade_now', ev({ decLabel, l, cur: l }, xn), { A, persona: god, start: 2020, end: 2029 });
    cmp('code.depthResolve.period_label', 'one', 'year', ev({ y: { year: 2027, god }, an, persona }, xy), { year: 2027, a: an(god), persona: god }); } }
{ const f = 'components/reading/domainsResolve.js'; const OWN = literal(f, 'OWN'); const v = 'code.domainsResolve.notes';
  const t = S(f); const grab = (re) => { const m = t.match(re); if (!m) throw new Error('notes ' + re); return m[1]; };
  const laterNone = [...t.matchAll(/`(Nothing in your later chapters rules \$\{OWN\[d\]\}[^`]*)`/g)].map((m) => m[1]);
  const allOpen = grab(/`(All four of your chapters have opened[^`]*)`/);
  const loveB = grab(/'(Love has no decade of its own, and you read[^']*)'/); const loveF = grab(/'(Love has no decade of its own, and the pattern[^']*)'/);
  const hourW = grab(/'(Your Late Chapter opens once[^']*)'/); const hourN = grab(/`(Your Late Chapter, and what it holds[^`]*)`/);
  for (const d of ['Wealth', 'Health']) { const tl = (s) => ev({ OWN, d }, '`' + s + '`');
    for (const s of laterNone) cmp(v, 'one', 'later_none', tl(s), { own: OWN[d] });
    cmp(v, 'one', 'all_open', tl(allOpen), { own: OWN[d] }); cmp(v, 'one', 'hour_no_seat', tl(hourN), { own: OWN[d] }); }
  cmp(v, 'one', 'love_before35', loveB); cmp(v, 'one', 'love_from35', loveF); cmp(v, 'one', 'hour_with_seats', hourW); }
{ const v = 'code.DepthViews.domain_frames'; const t = S(DV); const vv = { domain: 'Love' }; const vals = { domain: 'Love', DOMAIN: 'LOVE' };
  const tl = (s) => ev({ v: vv }, '`' + s + '`');
  const one = (re) => { const m = [...t.matchAll(re)]; if (!m.length) throw new Error('frames ' + re); return m.map((x) => x[1]); };
  for (const s of one(/<span className="paper-ey"><Use[^>]*\/>(The domains · \{v\.domain\})<\/span>/g)) cmp(v, 'one', 'eyebrow', ev({ v: vv }, jsx(s)), vals);
  for (const s of one(/(THE DOMAINS · \{v\.domain\.toUpperCase\(\)\})<\/span>/g)) cmp(v, 'one', 'eyebrow_caps', ev({ v: vv }, jsx(s)), vals);
  for (const s of one(/<Door[^>]*>(See your \{v\.domain\} across your Life Chapters)<\/Door>/g)) cmp(v, 'one', 'door', ev({ v: vv }, jsx(s)), vals);
  for (const s of one(/`(Your \$\{v\.domain\} seats, what they have already done[^`]*)`/g)) cmp(v, 'one', 'seats_lock', tl(s), vals);
  for (const s of one(/`(No decade in your reading window rules your \$\{v\.domain\}\.)`/g)) cmp(v, 'one', 'decade_none', tl(s), vals);
  for (const s of one(/`(Your \$\{v\.domain\} decade by decade opens with Advisor\.)`/g)) cmp(v, 'one', 'decade_lock', tl(s), vals);
  for (const s of one(/`(No year left in this decade touches your \$\{v\.domain\} directly\.)`/g)) cmp(v, 'one', 'year_none', tl(s), vals);
  for (const s of one(/`(Your \$\{v\.domain\} year by year opens with Advisor\.)`/g)) cmp(v, 'one', 'year_lock', tl(s), vals);
  for (const s of one(/>(This seat’s \{v\.domain\} reading opens with Seeker\.)</g)) cmp(v, 'one', 'seat_lock', ev({ v: vv }, jsx(s)), vals);
  for (const s of one(/>(Read \{p\.domain\}) </g)) cmp(v, 'one', 'read', ev({ p: vv }, jsx(s)), vals);
  const js = S('components/journey/JourneyStage.jsx'); for (const m of js.matchAll(/'(YOUR DOMAINS · )'\}\{(dom\w+)\.domain\.toUpperCase\(\)\}/g)) cmp(v, 'one', 'back', m[1] + 'LOVE', vals); }
{ const v = 'code.depthResolve.star_where'; const { GATE_START } = await import(path.join(APP, 'components/reading/domainsResolve.js')); const { GATES } = await import(path.join(APP, 'content/positions.js')); const CHAPTER = literal(DR, 'CHAPTER');
  const gateTense = (g, age) => (age < GATE_START[g] ? 'coming' : ({ year: 15, month: 34, day: 47, hour: 999 }[g] >= age ? 'now' : 'lived'));
  const x = lineOf(DR, 'const gateWhere = ').replace(/^const gateWhere = /, '').replace(/;\s*$/, ''); const gw = ev({ gateTense, GATES, CHAPTER, GATE_START }, x);
  const U = (f, vals) => fill(rc.unit(v, 'one', f), vals);
  for (const [g, age, by] of [['month', 20, 1990], ['hour', 20, 1990], ['hour', 20, null], ['year', 30, 1990]]) { const t = gateTense(g, age);
    cmp(v, 'one', t === 'now' ? 'gate_now' : t === 'coming' && by != null ? 'gate_from' : 'gate', gw(g, age, by), { gate: GATES[g], chapter: CHAPTER[g], year: by != null ? by + GATE_START[g] : null }); }
  const xa = lineOf(DR, 'where: `With your ${persona(l.god)} decade').match(/where: (`[^`]+`)/)[1];
  cmp(v, 'one', 'decade', ev({ persona: (g) => g, l: { god: 'Alchemist', startYear: 2020, endYear: 2029 } }, xa), { persona: 'Alchemist', start: 2020, end: 2029 });
  const xb = lineOf(DR, 'a.where = `With your').replace(/^\s*a\.where = /, '').replace(/;\s*$/, '');
  for (const ds of [[{ persona: 'Alchemist' }, { persona: 'General' }], [{ persona: 'Alchemist' }, { persona: 'Alchemist' }]]) { const a = { decades: ds, decade: { startYear: 2020 } }; const b = { decade: { endYear: 2039 } };
    const personas = ds.map((d) => d.persona).filter((x, k, all) => all.indexOf(x) === k).join(' and ');
    cmp(v, 'one', 'decades', ev({ a, b, pl }, xb), { personas, start: 2020, end: 2039 }); } }
{ const v = 'code.DepthViews.stars_years_lock'; for (const s of new Set(S(DV).split('\n').filter((l) => l.includes('The guests your years bring')).map((l) => l.match(/what=\{(`[^`]+`)\}/)[1])))
    cmp(v, 'one', '-', ev({ years: [2026, 2027, 2030] }, s), { first: 2026, last: 2030 }); }

// coverage: every unit in the content file for these variables was reached by a check
const out = { total, bad, perVariable: {} };
for (const [v, r] of Object.entries(res)) { const all = []; for (const [m, fs] of Object.entries(rc.units(v) || {})) for (const f of Object.keys(fs)) all.push(`${m}|${f}`);
  const unchecked = all.filter((k) => !seen[v]?.has(k)); out.perVariable[v] = { checks: r.checks, units: all.length, unchecked, diffs: r.diffs }; }
console.log(JSON.stringify(out, null, 1));
