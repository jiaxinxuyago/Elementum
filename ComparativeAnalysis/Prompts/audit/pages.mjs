// THE PAGE ASSEMBLER (REA_20 §4 step 2): build every page of a reading surface as the reader sees it,
// from the live content modules, so an audit reads pages, not fields.
//
//   node audit/pages.mjs --surface function --out <dir>        pages/<group>.md (for reading) + pages.json (for the checks)
//   node audit/pages.mjs --list                                the surfaces this assembler knows
//
// A surface is an assembler in SURFACES below. Its contract: return an array of pages
//   { id, group, title, sections: [{ head, sub, key, text }], exempt: [words exempt from the repetition count] }
// where `key` is the station address of the section's text, written as
//   K2 <cell> · <dotted path under candidates>   (ELEMENT_GOD)
//   PAIR <cell> · <dotted path under candidates> (ELEMENT_PAIR)
// so a finding quotes it and audit/apply-fixes.mjs can write a fix back. To audit a new surface
// (the element page, the domains, a future reading type), add an assembler that meets the contract.
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../..') + '/';
const A = ROOT + 'Elementum_App/src/content/';
const argv = process.argv.slice(2); const opt = (n) => { const i = argv.indexOf('--' + n); return i >= 0 ? argv[i + 1] : undefined; };

const EL = ['木', '火', '土', '金', '水']; const EN = { 木: 'Wood', 火: 'Fire', 土: 'Earth', 金: 'Metal', 水: 'Water' };
const GEN = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' }; const CTRL = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };
export const relation = (c, e) => c === e ? 'self' : GEN[c] === e ? 'output' : GEN[e] === c ? 'resource' : CTRL[c] === e ? 'wealth' : 'officer';
const GODS_OF = { self: ['比肩', '劫财'], output: ['食神', '伤官'], wealth: ['偏财', '正财'], officer: ['七杀', '正官'], resource: ['偏印', '正印'] };
const PERSONA = { 比肩: 'The Twin', 劫财: 'The Rival', 食神: 'The Artisan', 伤官: 'The Virtuoso', 偏财: 'The Horizon', 正财: 'The Steward', 七杀: 'The General', 正官: 'The Magistrate', 偏印: 'The Alchemist', 正印: 'The Sage' };
const FN = { self: 'Body', resource: 'Mind', output: 'Expression', wealth: 'Action', officer: 'Order' };
const ANG = ['drive', 'cost_self', 'cost_others'];
const head = (t) => (t.match(/[^.!?]+[.!?]+/g) || []).slice(0, 2).map((x) => x.trim()).join(' ');

// The units of a reading as the five generated modules held them (depth.js, depthChaptersEnergy.js, almanac.js,
// depthStars.js, domains.js, deleted in B26 G6): { station key: words }. The keys are the station's (the units of a
// TEMPLATED file, or the domain_climb lines of the POSITION seats), because the content file holds no index by key.
// The words are read from the app's content file (reading-content.json, through readingContentLoader.js) by the
// app's own readers of a station key: stationWords (stationUnits.js), almanacWords (almanacResolve.js), and for a
// reminder (PUSH · <code>[.<member>]) the address tools/build-push-copy.mjs reads it at. A key no reader reads is left out.
const STATION = ROOT + 'Reading/Database/templates/by_axis/json/';
const candidates = (file) => JSON.parse(fs.readFileSync(STATION + file, 'utf8')).candidates || {};
async function unitsOf(source) {
  const { stationWords } = await import(ROOT + 'Elementum_App/src/components/reading/stationUnits.js');
  const { almanacWords } = await import(ROOT + 'Elementum_App/src/components/dashboard/almanac/almanacResolve.js');
  const { unit } = await import(A + 'readingContentLoader.js');
  const push = (k) => { const m = /^PUSH · ([a-z_]+)(?:\.([a-z_]+))?$/.exec(k); return m ? unit(`tpl_almanac · PUSH · ${m[1]}`, m[2] || 'one', '-', '-', { optional: true }) : null; };
  let keys; let read = stationWords;
  if (source === 'domains') {
    keys = [];
    for (const f of fs.readdirSync(STATION + 'POSITION').filter((x) => x.endsWith('.json') && !x.endsWith('.template.json')).sort()) for (const [d, u] of Object.entries(candidates(`POSITION/${f}`).domain_climb || {})) for (const k of Object.keys(u)) keys.push(`POSITION ${f.slice(0, -5)} · domain_climb.${d}.${k}`);
  } else {
    keys = Object.keys(candidates(`TEMPLATED/${source}.json`).units || {});
    if (source === 'tpl_almanac') read = (k) => almanacWords(k) ?? push(k);
  }
  return Object.fromEntries(keys.map((k) => [k, read(k)]).filter(([, w]) => w != null));
}

// THE FUNCTION PAGE: every pair cell × both poles × (each god as the single face, and the 2+2 blend),
// the order the app renders (journeyData.buildElementScreen): definition, character, keywords, remedy or advice + edge.
async function functionSurface() {
  const { pickBlendRows } = await import(ROOT + 'Elementum_App/src/components/journey/journeyData.js');
  const { K2_CELLS } = await import(A + 'k2.js'); const { PAIR_CELLS } = await import(A + 'pairs.js'); const { FUNCTION_METRICS } = await import(A + 'metrics.js');
  const pages = []; let n = 0;
  for (const el of EL) for (const core of EL) {
    const r = relation(core, el); const [g1, g2] = GODS_OF[r]; const fnName = FN[r]; const p = PAIR_CELLS[`${core}_${el}`].function;
    for (const pole of ['friction', 'catalyst']) for (const [lead, minor] of [[g1, null], [g2, null], [g1, g2]]) {
      const L = K2_CELLS[`${el}_${lead}`]; const M = minor ? K2_CELLS[`${el}_${minor}`] : null;
      // the keywords as the app picks them (M4: a 2+2 page never sets a keyword beside its opposite)
      const picked = minor ? pickBlendRows(L.fnReading[pole].ledger, M.fnReading[pole].ledger, 2, lead, minor) : L.fnReading[pole].ledger.map((x) => ({ ...x, god: lead }));
      const rows = picked.map((x) => [x, x.god, (x.god === lead ? L : M).fnReading[pole].ledger.findIndex((y) => y.word === x.word)]);
      // the definition as the app builds it (M2): the pair's head + the persona's own tail; the 2+2 page reads the shared text
      const tail = minor ? null : L.fnReading[pole].define;
      const def = tail ? { key: `PAIR ${core}_${el} · function.definition_${pole} (sentences 1-2) + K2 ${el}_${lead} · fn_reading.${pole}.define`, text: `${head(p[`definition_${pole}`])} ${tail}` } : { key: `PAIR ${core}_${el} · function.definition_${pole}`, text: p[`definition_${pole}`] };
      const sections = [{ head: 'THE FUNCTION', sub: `${EN[el]} is your ${fnName}.`, ...def },
        { head: 'THE CHARACTER', sub: pole === 'friction' ? 'Friction · Release it.' : 'Catalyst · Grow it.', key: '', text: `Bars: ${(FUNCTION_METRICS[fnName]?.bars || []).map((b) => b.label).join(' · ')}`, nonProse: true }];
      rows.forEach(([x, g, ri], i) => sections.push({ head: `KEYWORD · ${x.word}`, sub: `(${PERSONA[g]}, ${ANG[i % 3]})`, key: `K2 ${el}_${g} · fn_reading.${pole}.ledger[${ri}].angles.${ANG[i % 3]}`, text: x.angles[ANG[i % 3]] }));
      if (pole === 'friction') sections.push({ head: 'THE REMEDY', sub: '', key: `PAIR ${core}_${el} · function.advise_friction`, text: p.advise_friction });
      // as the app renders it (THE EDGE ruling, owner 2026-10-15): a catalyst page ends on THE EDGE where the cell has one, else THE ADVICE
      else if (L.edge) sections.push({ head: 'THE EDGE', sub: L.edge.domains.join(' · '), key: `K2 ${el}_${lead} · edge.lead`, text: L.edge.lead }); else sections.push({ head: 'THE ADVICE', sub: '', key: `PAIR ${core}_${el} · function.advise_catalyst`, text: p.advise_catalyst });
      n++; pages.push({ id: `P${String(n).padStart(3, '0')}`, group: EN[el].toLowerCase(), title: `${EN[core]} core · ${EN[el]} page · ${pole} · ${minor ? `blend ${PERSONA[lead]}+${PERSONA[minor]} (2+2)` : PERSONA[lead]}`,
        sections, exempt: [...rows.map(([x]) => x.word), EN[el], fnName, ...Object.values(EN)] });
    }
  }
  // the Balanced chart (bug check S5, owner M2): verdict "Keep the mix.", the pair's balanced text, the catalyst keywords
  for (const el of EL) for (const core of EL) {
    const r = relation(core, el); const [g1] = GODS_OF[r]; const fnName = FN[r]; const p = PAIR_CELLS[`${core}_${el}`].function; const L = K2_CELLS[`${el}_${g1}`];
    if (!p.definition_balanced) continue;
    const sections = [{ head: 'THE FUNCTION', sub: `${EN[el]} is your ${fnName}.`, key: `PAIR ${core}_${el} · function.definition_balanced`, text: p.definition_balanced },
      { head: 'THE CHARACTER', sub: 'Balanced · Keep the mix.', key: '', text: `Bars: ${(FUNCTION_METRICS[fnName]?.bars || []).map((b) => b.label).join(' · ')}`, nonProse: true }];
    L.fnReading.catalyst.ledger.forEach((x, i) => sections.push({ head: `KEYWORD · ${x.word}`, sub: `(${PERSONA[g1]}, ${ANG[i % 3]})`, key: `K2 ${el}_${g1} · fn_reading.catalyst.ledger[${i}].angles.${ANG[i % 3]}`, text: x.angles[ANG[i % 3]] }));
    if (L.edge) sections.push({ head: 'THE EDGE', sub: L.edge.domains.join(' · '), key: `K2 ${el}_${g1} · edge.lead`, text: L.edge.lead }); else sections.push({ head: 'THE ADVICE', sub: '', key: `PAIR ${core}_${el} · function.advise_balanced`, text: p.advise_balanced || p.advise_catalyst });
    n++; pages.push({ id: `P${String(n).padStart(3, '0')}`, group: EN[el].toLowerCase(), title: `${EN[core]} core · ${EN[el]} page · balanced chart · ${PERSONA[g1]}`, sections, exempt: [...L.fnReading.catalyst.ledger.map((x) => x.word), EN[el], fnName, ...Object.values(EN)] });
  }
  return pages;
}

// THE DOMAINS (DOM-1, owner 2026-10-17): domain pages as the reader sees them, composed by domainsResolve.js from
// real birth charts. Charts are picked greedily so every unit the corpus holds is reached on some page; a unit no
// chart reaches (a low-ranked seat that never leads) is listed on a closing "unreached" page, so nothing goes unread.
async function domainsSurface() {
  // THE DOMAINS By position (owner B4 A; section audit R2 A 2026-10-21): each domain page as the app renders it
  // (depthResolve.resolveDomainView): the title and intro, How you are with the pair line, one block per ruling seat
  // in gate order with the gap row, the notes, and the Advisor tabs By decade and By year; the seat card (the seat
  // sheet's reading) closes each page for context. Greedy over real charts so every unit is reached.
  const { calculateBaziChart } = await import(ROOT + 'Elementum_App/src/engine/calculator.js');
  const { buildEnergyChart } = await import(ROOT + 'Elementum_App/src/engine/buildEnergyChart.js');
  const { buildJourneyModel } = await import(ROOT + 'Elementum_App/src/components/journey/journeyData.js');
  const { STEM_CARD_DATA } = await import(A + 'index.js');
  const { resolvePositions } = await import(ROOT + 'Elementum_App/src/components/reading/positionsResolve.js');
  const { resolveDomains } = await import(ROOT + 'Elementum_App/src/components/reading/domainsResolve.js');
  const { resolveDomainView } = await import(ROOT + 'Elementum_App/src/components/reading/depthResolve.js');
  const SEAT_UNITS = await unitsOf('domains'); const DEPTH_UNITS = await unitsOf('tpl_depth');
  const compose = (c, hu) => { const chart = calculateBaziChart(c); const ec = buildEnergyChart(chart); const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
    const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: 2026 };
    const pos = resolvePositions(chart, hu); const r = resolveDomains(chart, pos, null, opts);
    return { m, r, views: r.pages.map((p) => ({ p, v: resolveDomainView(p, chart, null, opts) })) }; };
  const sectionsOf = ({ p, v }) => {
    const sec = [{ head: 'TITLE', sub: v.intro, key: p.headlineSrc, text: v.headline || '(none)' }, { head: 'HOW YOU ARE', sub: '', key: p.howSrc, text: v.how || '(none)' }];
    if (v.pattern) sec.push({ head: 'HOW YOU ARE · the pair line', sub: '', key: v.pattern.src, text: v.pattern.text });
    for (const b of v.blocks) sec.push(b.kind === 'gap' ? { head: 'GAP ROW', sub: b.label + (b.decInGate ? ' (Seeker view only: the Advisor view shows the decade line in its place, AU-10)' : ''), key: b.src, text: b.text } : { head: 'SEAT', sub: `${b.name} · ${b.meta}`, key: b.src, text: b.text || '(none)' });
    for (const t of v.notes || []) sec.push({ head: 'NOTE', sub: '', key: '', text: t, nonProse: true });
    for (const x of v.byDecade) sec.push({ head: 'BY DECADE (Advisor)', sub: x.label, key: x.src, text: x.text });
    for (const x of v.byYear) sec.push({ head: 'BY YEAR (Advisor)', sub: x.label, key: x.key, text: x.draft ? '(placeholder)' : x.text });
    for (const st of p.seats) sec.push({ head: 'SEAT CARD (context)', sub: st.term, key: `POSITION ${st.id} · reading`, text: `${st.defline} ${st.reading}` });
    return sec;
  };
  const all = new Set();
  for (const k of Object.keys(SEAT_UNITS)) all.add(k);
  for (const k of Object.keys(DEPTH_UNITS)) if (/· year_domain\./.test(k)) all.add(k);
  const seen = new Set(); const pages = []; let i = 0;
  // the target reader first (owner audience 18 to 35, audit round 1): births 1986 to 2008, then the older band
  const YEARS = [...Array.from({ length: 18 }, (_, k) => 1991 + k), ...Array.from({ length: 33 }, (_, k) => 1958 + k)];
  for (const y of YEARS) for (const [mo, hr] of [[2, 3], [5, 9], [8, 15], [11, 21]]) { if (pages.length >= 240) break;
    i++; const hu = i % 9 === 0; const c = { year: y, month: mo, day: 1 + ((y * 7 + mo) % 27), hour: hr, location: 'Beijing', gender: i % 2 ? 'male' : 'female' };
    let res; try { res = compose(c, hu); } catch { continue; }
    for (const pv of res.views) {
      const sec = sectionsOf(pv); const fresh = sec.filter((x) => x.key && all.has(x.key) && !seen.has(x.key)); if (!fresh.length || pages.length >= 240) continue;
      sec.forEach((x) => x.key && seen.add(x.key));
      pages.push({ id: `D${String(pages.length + 1).padStart(3, '0')}`, group: pv.p.domain.toLowerCase(), title: `${pv.p.domain} · ${res.m.condition} · age ${res.r.age}${hu ? ' · no birth hour' : ''} · born ${c.year}-${c.month}-${c.day} ${c.hour}:00 ${c.gender}`, sections: sec, exempt: [pv.p.domain] });
    }
  }
  const miss = [...all].filter((x) => !seen.has(x));
  if (miss.length) {
    const get = (k) => SEAT_UNITS[k] ?? DEPTH_UNITS[k] ?? '';
    pages.push({ id: 'D999', group: 'unreached', title: `Units no sampled chart reaches (${miss.length}); read as a seat sheet`, sections: miss.map((k) => ({ head: 'UNIT', sub: '', key: k, text: get(k) || '' })), exempt: [] });
  }
  return pages;
}

// THE ENERGY BLUEPRINT (Advisor; section audit R2 A 2026-10-21): the four parts as depthResolve.resolveBlueprint composes
// them for real charts, greedy so every unit of tpl_depth the Blueprint reads (119 + 1 season readings, the structures,
// the strain notes, the god lines, the pairings, the bonds, the slot templates) is reached on some page.
async function blueprintSurface() {
  const { calculateBaziChart } = await import(ROOT + 'Elementum_App/src/engine/calculator.js');
  const { buildEnergyChart } = await import(ROOT + 'Elementum_App/src/engine/buildEnergyChart.js');
  const { buildJourneyModel } = await import(ROOT + 'Elementum_App/src/components/journey/journeyData.js');
  const { STEM_CARD_DATA } = await import(A + 'index.js');
  const { resolvePositions } = await import(ROOT + 'Elementum_App/src/components/reading/positionsResolve.js');
  const { resolveBlueprint } = await import(ROOT + 'Elementum_App/src/components/reading/depthResolve.js');
  const DEPTH_UNITS = await unitsOf('tpl_depth');
  const BP = /^(SEASON |STRUCTURE |TG_PATTERN \S+ · blueprint_line|GOD \S+ · (missing|seen|season_need)|TEMPLATED tpl_depth · (bond|seen\.close|structure_rule|rescue|strongest))/;
  const all = new Set(Object.keys(DEPTH_UNITS).filter((k) => BP.test(k)));
  const sectionsOf = (B) => {
    const { structure: s, runs: r, seen: sn, pairs } = B; const sec = [];
    const add = (head, sub, u) => u && sec.push({ head, sub, key: u.key, text: u.draft ? '(placeholder)' : u.text });
    add('1 · STRUCTURE', B.title, s.reading); add('1 · WHY', '', s.rule); add('1 · STATE', s.statusLabel, s.status); if (s.rescue) add('1 · WHAT PROTECTS IT', s.rescue.label, s.rescue);
    add('2 · STRONGEST', '', r.strongest); for (const x of r.missing) add('2 · MISSING', x.label, x);
    if (r.season) add('2 · SEASON', r.seasonCell?.name || '', r.season); if (r.bridge) add('2 · SEASON AND STRUCTURE (the bridge line, AU-14)', '', r.bridge); for (const x of r.needs) add('2 · SEASON NEED', x.label, x);
    for (const x of sn.plain) add('3 · IN PLAIN VIEW', x.label, x); for (const x of sn.inside) add('3 · INSIDE', x.label, x); add('3 · CLOSE', '', sn.close);
    for (const x of pairs.pairs) add('4 · PAIRING', x.label, x); for (const x of pairs.bonds) add('4 · BOND', x.label, x); if (pairs.noneHard) add('4 · NO HARD BOND', '', pairs.noneHard);
    return sec;
  };
  let sd = 20261021; const rnd = () => ((sd = (sd * 1103515245 + 12345) % 2147483648) / 2147483648);
  const seen = new Set(); const pages = [];
  for (let i = 0; i < 6000 && pages.length < 160; i++) {
    const c = { year: 1958 + Math.floor(rnd() * 50), month: 1 + Math.floor(rnd() * 12), day: 1 + Math.floor(rnd() * 28), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: rnd() < 0.5 ? 'male' : 'female' }; const hu = rnd() < 0.08;
    let chart; try { chart = calculateBaziChart(c); } catch { continue; }
    const ec = buildEnergyChart(chart); const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
    const B = resolveBlueprint(chart, resolvePositions(chart, hu), { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: 2026 });
    const sec = sectionsOf(B); if (!sec.some((x) => all.has(x.key) && !seen.has(x.key))) continue;
    sec.forEach((x) => seen.add(x.key));
    pages.push({ id: `B${String(pages.length + 1).padStart(3, '0')}`, group: 'blueprint', title: `Blueprint · ${B.title} · ${chart.pillars.day.stem} ${m.condition}${hu ? ' · no birth hour' : ''} · born ${c.year}-${c.month}-${c.day} ${c.hour}:00`, sections: sec, exempt: [] });
  }
  const miss = [...all].filter((k) => !seen.has(k));
  if (miss.length) pages.push({ id: 'B999', group: 'unreached', title: `Units no sampled chart reaches (${miss.length}), read raw`, sections: miss.map((k) => ({ head: 'UNIT', sub: '', key: k, text: DEPTH_UNITS[k] })), exempt: [] });
  return pages;
}

// LIFE CHAPTERS, energy first (owner 2026-10-21, L1–L10 A): the chapters page as composed by chaptersResolve.js for real
// birth charts, greedy so every unit the corpus holds is reached on some page (an Advisor reader: chapters, decades,
// years); a unit no sampled chart reaches is listed on a closing "unreached" page.
async function chaptersSurface() {
  const { calculateBaziChart } = await import(ROOT + 'Elementum_App/src/engine/calculator.js');
  const { buildEnergyChart } = await import(ROOT + 'Elementum_App/src/engine/buildEnergyChart.js');
  const { buildJourneyModel } = await import(ROOT + 'Elementum_App/src/components/journey/journeyData.js');
  const { STEM_CARD_DATA } = await import(A + 'index.js');
  const { resolvePositions } = await import(ROOT + 'Elementum_App/src/components/reading/positionsResolve.js');
  const { resolveEnergyChapters } = await import(ROOT + 'Elementum_App/src/components/reading/chaptersResolve.js');
  const ENERGY_CHAPTER_UNITS = await unitsOf('tpl_chapters');
  const compose = (c, hu) => { const chart = calculateBaziChart(c); const ec = buildEnergyChart(chart); const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
    return { m, L: resolveEnergyChapters(chart, resolvePositions(chart, hu), { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: 2026 }) }; };
  const sectionsOf = (L) => {
    const sec = [{ head: 'CLAIM', sub: '', key: '', text: L.claim.text, nonProse: true }];
    for (const c of L.chapters) {
      const sub = `${c.name} · ${c.status}${c.energy ? ` · ${c.energy.el}, ${c.energy.fn}, ${c.energy.dir}` : ' · closed'}`;
      if (c.energyU) sec.push({ head: 'CHAPTER', sub, key: c.energyU.key, text: c.energyU.text });
      if (c.groundU) sec.push({ head: 'UNDERNEATH', sub, key: c.groundU.key, text: c.groundU.text });
      for (const l of c.lines || []) sec.push({ head: 'WHERE IT LANDS', sub: l.domain, key: l.key, text: l.text });
      if (c.manual) sec.push({ head: 'WORKING WITH IT', sub: `seek ${c.manual.seek.map((x) => x.el).join(', ')}`, key: c.manual.key, text: c.manual.text });
      for (const d of c.decades) {
        sec.push({ head: 'DECADE', sub: d.label, key: d.key, text: d.text });
        if (d.ground) sec.push({ head: 'DECADE · UNDERNEATH', sub: d.label, key: d.ground.key, text: d.ground.text });
        for (const f of d.favours || []) sec.push({ head: 'DECADE FAVOURS', sub: f.domain, key: f.key, text: `${f.lean} over ${f.over}`, nonProse: true });
      }
    }
    for (const y of L.years) { sec.push({ head: 'YEAR', sub: `${y.year} · ${y.el}, ${y.fn}, ${y.state}`, key: y.key, text: y.text }); if (y.land) sec.push({ head: 'YEAR · LANDS', sub: y.land.label, key: y.land.key, text: y.land.text }); }
    return sec;
  };
  const all = new Set(Object.keys(ENERGY_CHAPTER_UNITS)); const seen = new Set(); const pages = []; let i = 0;
  // Beta 1 audit (2026-11-30): two tails appended, so the earlier page ids stay as they were: readers under 16 (M9, the
  // under-16 keys) and readers of 71 to 80, who are kept (FORCE) even when they reach no new unit.
  const YEARS = [...Array.from({ length: 18 }, (_, k) => 1991 + k), ...Array.from({ length: 33 }, (_, k) => 1958 + k), 2011, 2012, 2013, 2014, 2015, 2016, 1946, 1949, 1952, 1955];
  const FORCE = (y, mo) => y <= 1955 && (mo === 2 || mo === 8);
  for (const y of YEARS) for (const [mo, hr] of [[2, 3], [5, 9], [8, 15], [11, 21]]) { if (pages.length >= 160) break;
    i++; const hu = i % 9 === 0; const c = { year: y, month: mo, day: 1 + ((y * 7 + mo) % 27), hour: hr, location: 'Beijing', gender: i % 2 ? 'male' : 'female' };
    let res; try { res = compose(c, hu); } catch { continue; }
    const sec = sectionsOf(res.L); const fresh = sec.filter((s) => s.key && all.has(s.key) && !seen.has(s.key)); if (!fresh.length && !FORCE(y, mo)) continue;
    sec.forEach((s) => s.key && seen.add(s.key));
    pages.push({ id: `L${String(pages.length + 1).padStart(3, '0')}`, group: 'chapters', title: `Life Chapters · ${res.m.condition} · age ${res.L.age}${hu ? ' · no birth hour' : ''} · born ${c.year}-${c.month}-${c.day} ${c.hour}:00`, sections: sec, exempt: [] });
  }
  const miss = [...all].filter((k) => !seen.has(k));
  if (miss.length) pages.push({ id: 'L999', group: 'unreached', title: `Units no sampled chart reaches (${miss.length}), read raw`, sections: miss.map((k) => ({ head: 'UNIT', sub: '', key: k, text: ENERGY_CHAPTER_UNITS[k] })), exempt: [] });
  return pages;
}

// YOUR ALMANAC (EVT-1, owner rounds 1–4; section audit R1 A 2026-10-21): the Day, Month and Year pages and the reminder,
// as almanacResolve.js composes them for real charts on real dates; greedy, so every unit of tpl_almanac is reached on some
// page. The year's energy line and landing are Life Chapters' shared lines (L9 A) and the By-year domain lines the Domains
// section's: they are shown for context, keyed to their owners, and are not this audit's to fix.
async function almanacSurface() {
  process.env.TZ = 'Asia/Shanghai';
  const { calculateBaziChart } = await import(ROOT + 'Elementum_App/src/engine/calculator.js');
  const { resolveAlmanac } = await import(ROOT + 'Elementum_App/src/components/dashboard/almanac/almanacResolve.js');
  const ALMANAC_UNITS = await unitsOf('tpl_almanac');
  const { buildEnergyChart } = await import(ROOT + 'Elementum_App/src/engine/buildEnergyChart.js');
  const STEM_EL = { 甲: 'Wood', 乙: 'Wood', 丙: 'Fire', 丁: 'Fire', 戊: 'Earth', 己: 'Earth', 庚: 'Metal', 辛: 'Metal', 壬: 'Water', 癸: 'Water' };
  const all = new Set(Object.keys(ALMANAC_UNITS)); const seen = new Set(); const pages = [];
  const PUSHABLE = new Set(['clash', 'punish', 'harm', 'bind', 'frame', 'repeat', 'return', 'turned', 'mark']);
  const sectionsOf = (m, kind) => {
    const e = m.energy; const sec = [];
    sec.push({ head: 'HEADLINE', sub: `${e.el} · ${e.fn} · ${e.sign > 0 ? 'grow' : e.sign < 0 ? 'release' : 'even'} · lift ${m.lift.word} · loudness ${m.loud}`, key: m.head.keys.join(' + '), text: m.head.text });
    sec.push({ head: kind === 'year' ? 'THE YEAR CARRIES' : kind === 'month' ? 'THE MONTH CARRIES' : 'TODAY CARRIES', sub: `pillar ${m.stem}${m.branch} · ${e.el} over ${e.gel} · state ${e.state}`, key: m.line.key, text: m.line.text });
    sec.push({ head: 'UNDERNEATH', sub: e.ground, key: m.ground.key, text: m.ground.text });
    // Beta 1 audit 2026-11-30: the action line (ALM-AR1 A), the void note and the other screen-written lines, as AlmanacViews.jsx shows them
    if (m.rule?.text) sec.push({ head: 'USE IT', sub: 'the only line that may give advice', key: m.rule.key, text: m.rule.text });
    if (m.isVoid) sec.push({ head: 'VOID NOTE · screen text', sub: 'AlmanacViews.jsx', key: '', text: 'A Void day: what starts today arrives late or light.', nonProse: true });
    if (m.landing.clause) sec.push({ head: 'WHERE IT LANDS · engine clause', sub: `${m.lead.kind}${m.lead.gate ? ' · ' + m.lead.gate : ''} · ${m.rarity}`, key: '', text: m.landing.clause, nonProse: true });
    if (m.landing.body?.text) sec.push({ head: 'WHERE IT LANDS', sub: m.lead.kind, key: m.landing.body.key, text: m.landing.body.text });
    if (m.landing.echo?.text) sec.push({ head: 'ECHO', sub: '', key: m.landing.echo.key, text: m.landing.echo.text });
    for (const d of m.domains) {
      if (d.fav && d.fav.lean) sec.push({ head: `FAVOURS · ${d.domain}`, sub: `${d.dir} · weight ${d.lvl}`, key: d.fav.key, text: `${d.fav.lean} over ${d.fav.over}`, nonProse: true });
      if (d.line && !d.line.draft) sec.push({ head: `THE YEAR IN ${d.domain.toUpperCase()}`, sub: 'Domains section', key: d.line.key, text: d.line.text });
    }
    if (kind === 'month' && m.season) sec.push({ head: 'WHAT YOUR BIRTH SEASON ASKS FOR · screen text', sub: 'AlmanacViews.jsx', key: '', text: `${m.season.map((x) => x.el).join(' and ')}. ${m.season.some((x) => x.state === 'met') ? 'This month brings it.' : m.season.some((x) => x.state === 'trace') ? 'This month holds a trace.' : 'This month brings none.'}`, nonProse: true });
    if (kind === 'year' && m.decade) sec.push({ head: `YOUR DECADE · year ${m.decade.yearOf} of 10 · engine rows`, sub: `reader's age ${m.age}`, key: '', text: m.ahead.map((a) => `${a.when} · ${a.text}`).join(' / '), nonProse: true });
    if (kind === 'day' && m.hub) sec.push({ head: 'THE HUB TILES · the same headlines on the Today tab', sub: '', key: '', text: `Today: ${m.head.text} (${m.lift.word}) / This month: ${m.hub.month.head.text} / This year: ${m.hub.year.head.text}${m.ahead[0] ? ` / Next loud day: ${m.ahead[0].head.text}` : ''}`, nonProse: true });
    if (kind === 'day' && PUSHABLE.has(m.lead.kind) && m.loud >= 4) {
      const pk = `PUSH · ${m.lead.key}`; if (ALMANAC_UNITS[pk]) sec.push({ head: 'REMINDER', sub: `title: ${m.head.text}`, key: pk, text: ALMANAC_UNITS[pk] });
    }
    return sec;
  };
  const keysOf = (sec) => sec.flatMap((x) => (x.key ? x.key.split(' + ') : []));
  const add = (group, title, sec, force) => { const fresh = keysOf(sec).filter((k) => all.has(k) && !seen.has(k)); if (!fresh.length && !force) return; keysOf(sec).forEach((k) => seen.add(k)); pages.push({ id: `${group[0].toUpperCase()}${String(pages.length + 1).padStart(3, '0')}`, group, title, sections: sec, exempt: ['Wood', 'Fire', 'Earth', 'Metal', 'Water', 'Body', 'Mind', 'Expression', 'Action', 'Order'] }); };
  const pad = (n) => String(n).padStart(2, '0');
  let i = 0;
  for (const y of [1995, 1990, 1992, 1984, 2001, 1978, 1969, 1998, 1987, 2004, 1975, 1993]) for (const [mo, hr] of [[1, 2], [4, 18], [7, 11], [10, 6], [12, 22]]) {
    i++; const birth = { year: y, month: mo, day: 3 + ((y + mo * 5) % 25), hour: hr, location: 'Beijing', gender: i % 2 ? 'male' : 'female' };
    const hu = i % 11 === 0; let chart; try { chart = calculateBaziChart(birth); } catch { continue; }
    const bd = `${y}-${pad(mo)}-${pad(birth.day)}`; const dm = chart.pillars.day.stem; const band = buildEnergyChart(chart).band;
    const who = `born ${bd} ${hr}:00${hu ? ' · no birth hour' : ''} · ${birth.gender} · age ${2026 - y} · Day Master ${dm} ${STEM_EL[dm]} · ${{ concentrated: 'Overfueled', balanced: 'Balanced', open: 'Underfueled' }[band]} · pillars ${['year', 'month', 'day', 'hour'].map((g) => chart.pillars[g].stem + chart.pillars[g].branch).join(' ')}`;
    for (let k = 0; k < 60; k++) { const t = new Date(2026, 9, 1 + k * 7 + (i % 7)); const date = `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
      const m = resolveAlmanac(chart, { kind: 'hub', date, hourUnknown: hu, birthDate: bd }); add('day', `Day · ${date} · ${who}`, sectionsOf(m, 'day'));
      if (k % 4 === 0) { const mm = resolveAlmanac(chart, { kind: 'month', date, hourUnknown: hu, birthDate: bd }); add('month', `Month · ${mm.period.start} to ${mm.period.end} · ${who}`, sectionsOf(mm, 'month')); }
      if (k % 26 === 0) { const yy = resolveAlmanac(chart, { kind: 'year', date, hourUnknown: hu, birthDate: bd }); add('year', `Year · ${yy.period.start} to ${yy.period.end} · ${who}`, sectionsOf(yy, 'year')); }
    }
  }
  // Beta 1 audit 2026-11-30 (LEAD_BRIEF step 1): four more readers, always shown (two days, the month, the year), because the
  // greedy list above has no reader under 22 or over 51, one chart without a birth hour, and few 乙 辛 壬 pages.
  for (const [y, mo, dd, hr, gender, hu] of [[2012, 5, 14, 9, 'female', false], [1950, 2, 16, 20, 'male', false], [2000, 6, 12, 4, 'female', true], [1996, 3, 11, 12, 'male', true]]) {
    const chart = calculateBaziChart({ year: y, month: mo, day: dd, hour: hr, location: 'Beijing', gender, hourUnknown: hu });
    const bd = `${y}-${pad(mo)}-${pad(dd)}`; const dm = chart.pillars.day.stem; const band = buildEnergyChart(chart).band;
    const who = `born ${bd}${hu ? ' · no birth hour' : ` ${hr}:00`} · ${gender} · age ${2026 - y} · Day Master ${dm} ${STEM_EL[dm]} · ${{ concentrated: 'Overfueled', balanced: 'Balanced', open: 'Underfueled' }[band]} · pillars ${['year', 'month', 'day', 'hour'].map((g) => (chart.pillars[g].stem || '') + (chart.pillars[g].branch || '') || 'unknown').join(' ')}`;
    const kinds = new Set(); let nd = 0;
    for (let k = 0; k < 40 && nd < 2; k++) { const t = new Date(2026, 11, 1 + k); const date = `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
      const m = resolveAlmanac(chart, { kind: 'hub', date, hourUnknown: hu, birthDate: bd }); const lk = `${m.lead.kind}.${m.lead.gate || ''}`;
      if (kinds.has(m.lead.kind) || (nd === 0 && k < 39 && !m.lead.gate)) continue; kinds.add(m.lead.kind); nd++; add('day', `Day · ${date} · ${who}`, sectionsOf(m, 'day'), true); }
    const mm = resolveAlmanac(chart, { kind: 'month', date: '2026-12-10', hourUnknown: hu, birthDate: bd }); add('month', `Month · ${mm.period.start} to ${mm.period.end} · ${who}`, sectionsOf(mm, 'month'), true);
    const yy = resolveAlmanac(chart, { kind: 'year', date: '2026-12-10', hourUnknown: hu, birthDate: bd }); add('year', `Year · ${yy.period.start} to ${yy.period.end} · ${who}`, sectionsOf(yy, 'year'), true);
  }
  const miss = [...all].filter((k) => !seen.has(k));
  if (miss.length) pages.push({ id: 'U999', group: 'unreached', title: `Units no sampled page reaches (${miss.length}), read raw`, sections: miss.map((k) => ({ head: 'UNIT', sub: '', key: k, text: ALMANAC_UNITS[k] })), exempt: [] });
  return pages;
}

// THE DAY MASTER SECTION (Beta 1 content audit, 2026-11-30): one reader's whole Day Master reading in screen order, for
// real charts, through the live resolvers (buildJourneyModel, buildMergedModel, buildElementScreen, ladder.js, the band
// resolver): the revelation's cards, the Day Master page, "How am I running?", the type on the album, then each of the
// five energies with its sheet, its five rungs and the energy page under them. At least one chart per Day Master and
// condition where the engine yields it (the three review charts always in), then a few more that reach fresh units.
// Keys: STEM <stem> · <path>, STEM_BAND <stem_band> · <path>, PAIR <cell> · <path>, K2 <cell> · <path>,
// CONDITION <file> · <path>, TEMPLATED <file> · <path> (all under `candidates`). A page text that is not held whole in the
// station (engine-filled or joined) carries every station leaf found inside it. D999 lists the section's own units no
// sampled chart reaches; D998 the pair cells' turn and carry lines no sampled energy page shows. Both are read raw.
async function dayMasterSurface() {
  const APP = ROOT + 'Elementum_App/src/';
  const { calculateBaziChart } = await import(APP + 'engine/calculator.js');
  const { buildEnergyChart } = await import(APP + 'engine/buildEnergyChart.js');
  const J = await import(APP + 'components/journey/journeyData.js');
  const { buildIdentity } = await import(APP + 'components/reading/identity.js');
  const { resolveDayMasterReading } = await import(APP + 'components/reading/readingResolve.js');
  const { STEM_CARD_DATA } = await import(A + 'index.js'); const { DM_READING } = await import(A + 'reading/index.js');
  const { LADDER, STEM_LADDER, LADDER_NOTICE_BAND, ladderTry } = await import(A + 'ladder.js');
  const cap = (x) => (x ? x.charAt(0).toUpperCase() + x.slice(1) : x);
  // the station, read only: every text leaf under `candidates`, for the keys and the unreached pages
  const ST = ROOT + 'Reading/Database/templates/by_axis/json/'; const PRE = { STEM: 'STEM', STEM_BAND: 'STEM_BAND', ELEMENT_PAIR: 'PAIR', ELEMENT_GOD: 'K2', CONDITION: 'CONDITION', TEMPLATED: 'TEMPLATED' };
  const leaves = {}; const byText = {};
  const walk = (o, p, pre) => { if (typeof o === 'string') { const k = `${pre} · ${p}`; leaves[k] = o; if (o.length >= 24) (byText[o] ||= k); return; }
    if (Array.isArray(o)) return o.forEach((x, i) => walk(x, `${p}[${i}]`, pre));
    if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!k.startsWith('__') && !k.startsWith('$')) walk(v, p ? `${p}.${k}` : k, pre); };
  for (const [ax, pre] of Object.entries(PRE)) for (const f of fs.readdirSync(ST + ax)) { if (!f.endsWith('.json') || f.endsWith('.template.json')) continue; // a placeholder template of the data variable map is not a station file
    const d = JSON.parse(fs.readFileSync(ST + ax + '/' + f, 'utf8')); const id = ['CONDITION', 'TEMPLATED'].includes(ax) ? f.replace('.json', '') : (d.key || f.replace('.json', ''));
    if (ax === 'TEMPLATED' && !/^tpl_(ladder|type|codex_tests|now_line|rx_ribbon|cycle_line|dx_line)$/.test(id)) continue;
    walk(d.candidates || {}, '', `${pre} ${id}`); }
  const long = Object.entries(byText).filter(([t]) => t.length >= 30);
  // the key of a rendered text: the given address when the station holds the text there, else the leaf that equals it, else the leaves inside it
  const keyOf = (text, given) => { if (given && leaves[given] != null) return given; if (byText[text]) return byText[text];
    const inside = long.filter(([t]) => text.includes(t)).map(([, k]) => k); if (inside.length) return inside.join(' + ');
    const holder = text.length >= 30 ? long.find(([t]) => t.includes(text)) : null; return holder ? `${holder[1]} (part)` : (given || ''); };
  const BANDF = { Overfueled: 'concentrated', Balanced: 'balanced', Underfueled: 'open' }; const CONDF = { Overfueled: 'overfueled', Balanced: 'balanced', Underfueled: 'underfueled' };
  const POLAR = (s) => ('乙丁己辛癸'.includes(s) ? 'Yin' : 'Yang'); const PILL = { friction: 'Release it', catalyst: 'Grow it', balanced: 'Keep' };

  const compose = (birth, hu) => {
    const chart = calculateBaziChart({ ...birth, hourUnknown: hu }); const ec = buildEnergyChart(chart); const stem = chart.pillars.day.stem; const card = STEM_CARD_DATA[stem];
    const m = J.buildJourneyModel({ chart, ec, identity: buildIdentity(chart, card, { ...birth, hourUnknown: hu }), card }); const g = J.buildMergedModel(m, chart);
    return { chart, m, g, stem, card };
  };
  const sectionsOf = ({ chart, m, g, stem, card }) => {
    const sec = []; const add = (head, sub, key, text, nonProse) => { if (text == null || text === '') return; sec.push({ head, sub: sub || '', key: nonProse ? (key || '') : keyOf(text, key), text, ...(nonProse ? { nonProse: true } : {}) }); };
    const note = (head, text) => add(head, '', '', text, true);
    const sl = STEM_LADDER[stem] || {}; const core = m.core.name; const t = g.type; const cond = g.condition; const S = `STEM ${stem}`; const TL = 'TEMPLATED tpl_ladder'; const C = `CONDITION ${CONDF[cond]}`;
    const row = (table, fn, band) => (sl.overrides?.[`${table}.${fn}.${band}`] != null ? [sl.overrides[`${table}.${fn}.${band}`], `${S} · ladder.overrides.${table}.${fn}.${band}`] : [LADDER[table]?.[fn]?.[band], `${TL} · ${table}.${fn}.${band}`]);
    const byAmount = [...m.els].sort((x, y) => y.presence - x.presence).map((r) => r.el); const order = g.first ? [...byAmount.filter((el) => el !== g.first), g.first] : byAmount;
    const need = t?.need ? g.rows[t.need.el] : null; const claims = DM_READING[stem]?.claims || []; const lc = LADDER.condition[cond] || LADDER.condition.Balanced;
    const tryKey = (fn, pole, vol) => { const k = pole === 'friction' && ['absent', 'thin'].includes(vol) ? 'low_release' : pole === 'catalyst' && ['abundant', 'dominant'].includes(vol) ? 'high_grow' : null;
      return k && LADDER.try_bridged[fn]?.[k] ? `${TL} · bridge.${k} + ${TL} · try_bridged.${fn}.${k}` : `${TL} · try.${fn}.${{ catalyst: 'grow', friction: 'release', balanced: 'keep' }[pole]}`; };
    const typeBlock = (where) => {
      add(`${where} · TYPE NAME`, '', 'TEMPLATED tpl_type · name', t.name, true);
      add(`${where} · YOUR MODE`, `${t.mode.name} ${t.mode.presence}%`, `${TL} · mode_plain.${t.mode.fn}`, LADDER.mode_plain[t.mode.fn]);
      if (need) { const np = sl.overrides?.[`need_phrase.${need.fn}`]; const phrase = np ?? LADDER.need_phrase[need.fn];
        add(`${where} · WHAT YOU NEED`, `${need.name} ${need.presence}%, ${need.volume}`, `${TL} · need_pattern + ${np != null ? `${S} · ladder.overrides.need_phrase.${need.fn}` : `${TL} · need_phrase.${need.fn}`}`, LADDER.need_pattern.replace('{Mode}', t.mode.fn).replace('{El}', need.name).replace('{phrase}', phrase), false);
        sec[sec.length - 1].key = `${TL} · need_pattern + ${np != null ? `${S} · ladder.overrides.need_phrase.${need.fn}` : `${TL} · need_phrase.${need.fn}`}`;
        const tk = tryKey(need.fn, 'catalyst', need.volume); add(`${where} · START HERE (try)`, `pill "Start here" · ${need.name}, your ${need.fn}, ${need.volume}`, tk, ladderTry(need.fn, 'catalyst', need.volume)); sec[sec.length - 1].key = tk;
        add(`${where} · YOUR CIRCLE`, '', `TEMPLATED tpl_type · circle.head + ${TL} · circle_close`, `${t.circle.head}. ${LADDER.circle_close}`); sec[sec.length - 1].key = `TEMPLATED tpl_type · circle.head + ${TL} · circle_close`;
      } else if (where === 'REVELATION 9') { add(`${where} · YOUR CIRCLE`, 'Balanced chart: the Bond', 'TEMPLATED tpl_type · circle.balanced', `${t.circle.head}.`); sec[sec.length - 1].key = 'TEMPLATED tpl_type · circle.balanced'; }
    };
    // ── 1 · the revelation (LadderViews.LadderReading), after the Naming ──
    note('SCREEN 1 · THE REVELATION', `Nine cards after the Naming, tapped through one at a time. The archetype: ${m.archetype}.`);
    add('REVELATION 1 · WHO · the element', `${core} · your core energy`, `${TL} · element_heading.${core}`, LADDER.element_heading[core]);
    add('REVELATION 1 · WHO · as a…', 'followed on screen by the label "You might notice:"', `${S} · ladder.as_line`, sl.as_line);
    add('REVELATION 1 · WHO · notice 1', '', `${S} · ladder.behaviour`, sl.behaviour);
    claims.slice(0, 2).forEach((c, i) => add(`REVELATION 1 · WHO · notice ${i + 2}`, 'locked claim', `${S} · dm_claims[${i}]`, c));
    add('REVELATION 1 · WHO · contrast', '', `${S} · ladder.contrast`, sl.contrast);
    add('REVELATION 1 · WHO · inscription', 'locked', `${S} · inscription`, m.inscription);
    add('REVELATION 2 · THE FIVE ENERGIES · heading', '', `${TL} · model_heading`, LADDER.model_heading);
    for (const el of order) { const r = g.rows[el]; add(`REVELATION 2 · row · ${r.name}, your ${r.fn}`, `${r.presence}%`, `${TL} · function_short.${r.fn}`, LADDER.function_short[r.fn]); }
    add('REVELATION 2 · close', '', `${TL} · model_close`, LADDER.model_close);
    add('REVELATION 3 · HOW YOU RUN · heading', `dial at ${g.score} of 7 · ${cond}`, `${TL} · condition.${cond}.heading`, lc.heading);
    add('REVELATION 3 · HOW YOU RUN · body', '', `${TL} · condition.${cond}.body`, lc.body);
    add('REVELATION 3 · HOW YOU RUN · try', 'label "Try this:"', `${TL} · condition.${cond}.try`, lc.try);
    note('REVELATION 4 to 8 · ONE CARD PER ENERGY', `In this order: ${order.map((el) => `${g.rows[el].name} (${g.rows[el].fn})`).join(', ')}. Each card is the five rungs printed under that energy below (nature, function, in you, you might notice, try).`);
    typeBlock('REVELATION 9');
    // ── 2 · the Day Master page (MergedViews.DayMasterPage) ──
    note('SCREEN 2 · THE DAY MASTER PAGE', `"Your Day Master" · ${m.archetype}`);
    add('DAY MASTER · element line', '', `${S} · ladder.element_line`, sl.element_line || m.stemLit);
    add('DAY MASTER · recognition', '', `${S} · ladder.recognition`, sl.recognition);
    add('DAY MASTER · manifesto', 'locked; the station holds it as "L1 · L2"', `${S} · manifesto`, m.manifesto);
    add('DAY MASTER · what a Day Master is', '', `${TL} · naming_footnote`, LADDER.naming_footnote);
    add('DAY MASTER · THE SIGN', `opens on the element heading again ("${LADDER.element_heading[core]}")`, `${S} · dm_overview`, card?.identity?.overview);
    add('DAY MASTER · YOUR NATURE', 'opens on the inscription again; the same for every condition', `${S} · yourNature_desc`, card?.yourNature?.desc);
    note('DAY MASTER · YOUR NATURE, continued', 'Then the "as a…" line, "You might notice" with the same three notices, and the contrast line, as on revelation card 1.');
    add('DAY MASTER · THROUGH YOUR FIVE ENERGIES · lead', '', `${TL} · model_heading`, LADDER.model_heading, true);
    note('DAY MASTER · THROUGH YOUR FIVE ENERGIES · rows', 'One row per energy in the revelation order, each the five rungs printed under that energy below. Then "How you run" (the same heading, body and try as revelation card 3) with a door to "How am I running?".');
    add('DAY MASTER · HOW YOUR EDGE IS BUILT', 'locked', `${S} · dm_mechanism`, DM_READING[stem]?.edge);
    if (need) note('DAY MASTER · YOUR TYPE', `"Your type · ${t.name}", then the same mode sentence, need sentence, Start here step and circle line as revelation card 9.`);
    else { add('DAY MASTER · YOUR TYPE · mode', `Your type · ${t.name}`, `${TL} · mode_plain.${t.mode.fn}`, LADDER.mode_plain[t.mode.fn]); add('DAY MASTER · YOUR TYPE · line', 'Balanced chart', 'TEMPLATED tpl_type · pattern + TEMPLATED tpl_type · needs.balanced', t.line); sec[sec.length - 1].key = `TEMPLATED tpl_type · pattern + TEMPLATED tpl_type · mode.${g.rows[t.mode.el].rel} + TEMPLATED tpl_type · needs.balanced`; }
    // ── 3 · "How am I running?" (MergedViews.RunPage) ──
    note('SCREEN 3 · HOW AM I RUNNING?', `Pill: ${cond}. A balance drawing: "Adds to you" (Body, Mind) against "Spends you".`);
    add('RUN · headline', '', `${C} · run_headline`, g.runHeadline); sec[sec.length - 1].key = `${C} · run_headline`;
    const nature = resolveDayMasterReading(stem, chart, m.band)?.nature || card?.yourNature?.desc || '';
    add('RUN · THE BAND PARAGRAPH', `${m.archetype} · ${cond}`, `STEM_BAND ${stem}_${BANDF[cond]} · yourNature_desc`, nature);
    const R = g.reading; const sT = chart?.dayMaster?.strengthTests;
    if (R) {
      R.mech.forEach((x, i) => add(`RUN · WHAT ${cond.toUpperCase()} MEANS · how it works ${i + 1}`, '', `${C} · reading.mech[${i}]`, x));
      if (g.mind) note('RUN · on your chart', `For you, Body is ${g.body} and Mind is ${g.mind}.`);
      if (g.codex) { add('RUN · FROM THE CODEX (behind a tap) · score', '', 'TEMPLATED tpl_codex_tests · score', g.codex.score);
        sec[sec.length - 1].key = `TEMPLATED tpl_codex_tests · score + TEMPLATED tpl_codex_tests · reason.${sT.season.ok && sT.root.ok ? 'season_and_root' : !sT.season.ok && !sT.root.ok ? 'neither' : sT.season.ok ? 'season_only' : 'root_only'}`;
        const ck = { Season: sT.season.ok ? (sT.season.monthEl === core ? 'season.pass_same' : 'season.pass') : 'season.fail', Root: sT.root.ok ? 'root.pass' : 'root.fail', Allies: sT.allies.ok ? 'allies.pass' : 'allies.fail' };
        for (const x of g.codex.tests) { add(`RUN · CODEX · ${x.key} ${x.ok ? 'passed' : 'not passed'} ${x.pts}`, '', '', x.text); sec[sec.length - 1].key = `TEMPLATED tpl_codex_tests · ${ck[x.key]}`; } }
      R.gifts.forEach((x, i) => add(`RUN · gift ${i + 1}`, '', `${C} · reading.gifts[${i}]`, x)); R.costs.forEach((x, i) => add(`RUN · cost ${i + 1}`, '', `${C} · reading.costs[${i}]`, x));
      R.scenes.forEach(([k, x], i) => add(`RUN · YOU WILL RECOGNISE IT · ${k}`, '', `${C} · reading.scenes[${i}][1]`, x));
      add(`RUN · WHAT HELPS · ${R.verb}`, '', `${C} · reading.helps`, R.helps);
      if (R.grow) note('RUN · WHAT HELPS · rows', `Grow: ${R.grow}. Release: ${R.release}.`);
    }
    // ── 4 · the type on the album (V5Views, TypeChips, TypeLine) ──
    note('SCREEN 4 · THE TYPE ON THE ALBUM', `Chips: Archetype ${m.archetype} · Run ${cond}, ${g.score} of 7 · Mode ${t.mode.fn} (${t.mode.name} ${t.mode.presence}%)${t.need ? ` · Needs ${t.need.name} (${t.need.fn} ${t.need.presence}%)` : ''}. Run tile: "${g.runShort}".`);
    add('TYPE · the line', t.name, '', t.line); sec[sec.length - 1].key = `TEMPLATED tpl_type · pattern + TEMPLATED tpl_type · mode.${g.rows[t.mode.el].rel} + TEMPLATED tpl_type · needs.${g.balanced || !need ? 'balanced' : need.el === t.mode.el ? 'same' : need.volume}`;
    add('TYPE · what your chart asks for', 'tile "Start here"', '', g.rx); sec[sec.length - 1].key = g.balanced ? 'TEMPLATED tpl_rx_ribbon · clauses.balanced' : 'TEMPLATED tpl_rx_ribbon · pattern';
    add('TYPE · your circle', `button: ${t.circle.cta}`, '', t.circle.head); sec[sec.length - 1].key = `TEMPLATED tpl_type · circle.${need ? 'head' : 'balanced'}`;
    // ── 5 · the five energies: the sheet, the five rungs, the energy page under them ──
    const yin = POLAR(stem) === 'Yin';
    for (const el of order) {
      const r = g.rows[el]; const jr = m.byEl[el]; const cell = `${m.core.hz}_${r.hz}`; const s = J.buildElementScreen(m, el); const E = `ENERGY ${r.name}`;
      note(`SCREEN 5 · ${r.name.toUpperCase()}, YOUR ${r.fn.toUpperCase()}`, `${r.presence}% of the chart · amount band "${r.volume}" · pill "${PILL[r.pole]}" · relation label "${r.relLabel}"${g.first === el ? ' · the energy to start with' : ''}${t.mode.el === el ? ' · the mode' : ''}`);
      add(`${E} · SHEET · headline`, `${r.name} is your ${r.fn}${r.isCore ? ' · yourself' : ''}`, `PAIR ${cell} · ${yin ? 'head_yin' : 'head'}`, r.head); sec[sec.length - 1].key = `PAIR ${cell} · ${yin ? 'head_yin' : 'head'}`;
      add(`${E} · SHEET · story`, '', `PAIR ${cell} · ${yin ? 'story_yin' : 'story'}`, r.story);
      if (r.cycle) add(`${E} · SHEET · caption`, '', '', r.cycle, true);
      const nat = r.isCore ? [sl.self_nature, `${S} · ladder.self_nature`] : [LADDER.nature_pair[core]?.[r.name], `${TL} · nature_pair.${core}.${r.name}`];
      add(`${E} · RUNG 1 · nature`, '', nat[1], nat[0]);
      add(`${E} · RUNG 2 · function`, '', `${TL} · function_plain.${r.fn}`, LADDER.function_plain[r.fn]);
      const iy = row('in_you', r.fn, r.volume); add(`${E} · RUNG 3 · in you`, `${r.presence}% of your chart · ${r.volume}`, iy[1], iy[0]);
      const nt = row('notice', r.fn, LADDER_NOTICE_BAND[r.volume]); add(`${E} · RUNG 4 · you might notice`, `${LADDER_NOTICE_BAND[r.volume]} band`, nt[1], cap(nt[0])); sec[sec.length - 1].key = nt[1];
      const tk = tryKey(r.fn, r.pole, r.volume); add(`${E} · RUNG 5 · try`, `pill "${PILL[r.pole]}"`, tk, ladderTry(r.fn, r.pole, r.volume)); sec[sec.length - 1].key = tk;
      if (s) {
        note(`${E} · ENERGY PAGE · cover`, `${s.elName} is your ${s.fnLabel} energy.${jr?.head ? ` ${jr.head}` : ''}${s.mech?.image ? ` · ${s.mech.image}` : ''} Then the five rungs above.`);
        if (s.mech?.base) add(`${E} · ENERGY PAGE · THE RELATION`, r.isCore ? 'your core' : `${cap(s.mech.a)} ${s.mech.verb === 'feeds' ? 'feeds' : 'shapes'} ${cap(s.mech.b)}${s.mech.classic ? ` · 「${s.mech.classic}」` : ''}`, '', s.mech.base);
        if (s.diag) { add(`${E} · ENERGY PAGE · THE RELATION · in your chart`, '', '', s.diag); if (!sec[sec.length - 1].key) sec[sec.length - 1].key = 'code journeyData.js · buildElementScreen diag (written in the screen model, not in the station)'; }
        if (s.verdict) add(`${E} · ENERGY PAGE · THE FUNCTION (teaser card)`, `${s.elName} is your ${s.fnLabel}.`, '', s.verdict);
        if (s.mech?.turn) add(`${E} · ENERGY PAGE · WHAT IT MEANS NOW`, s.mech.turnLab || '', '', s.mech.turn);
        const fr = s.fnReading || {}; const friction = jr.role === 'friction' || jr.coreExcess;
        if (friction && fr.remedy && m.byEl[fr.remedy.el]) add(`${E} · ENERGY PAGE · THE REMEDY`, `${fr.characterLine?.verb || 'release'} ${s.elName} through ${fr.remedy.name}${fr.remedy.fn ? `, the ${fr.remedy.fn} energy` : ''}`, '', fr.remedy.rest);
        else if (!friction && fr.edge && (fr.edge.lead || fr.edge.body)) add(`${E} · ENERGY PAGE · THE EDGE`, (fr.edge.domains || []).join(' · '), '', fr.edge.lead || fr.edge.body);
        else if (fr.advise) add(`${E} · ENERGY PAGE · THE ADVICE`, '', '', fr.advise);
      }
    }
    return sec;
  };
  // the charts: the three review charts, then births from 1946 to 2008 (a reader of 18 to 80) until every Day Master has each condition the engine yields
  const pages = []; const seen = new Set(); const have = {}; const used = new Set();
  const STEMS = '甲乙丙丁戊己庚辛壬癸'; const OWN = (k) => /^(STEM|STEM_BAND|CONDITION) |^PAIR \S+ · (head|story)|^TEMPLATED tpl_(ladder|type|codex_tests|rx_ribbon)/.test(k);
  const push = (birth, hu, res, why) => { const { chart, m, g, stem } = res; const sec = sectionsOf(res); sec.forEach((x) => x.key && x.key.split(' + ').forEach((k) => seen.add(k)));
    const age = 2026 - birth.year - (birth.month > 11 ? 1 : 0); const p = chart.pillars;
    pages.push({ id: `D${String(pages.length + 1).padStart(3, '0')}`, group: 'daymaster', stem, condition: g.condition,
      title: `${stem} ${m.archetype} (${POLAR(stem)} ${m.core.name}) · ${g.condition}, ${g.score} of 7 · ${g.type.name} · born ${birth.year}-${String(birth.month).padStart(2, '0')}-${String(birth.day).padStart(2, '0')} ${hu ? 'no birth hour' : `${birth.hour}:00`} · ${birth.gender} · age ${age} · pillars ${['year', 'month', 'day', 'hour'].map((k) => (p[k].stem || '·') + (p[k].branch || '·')).join(' ')}${why ? ` · ${why}` : ''}`,
      sections: sec, exempt: ['Wood', 'Fire', 'Earth', 'Metal', 'Water', 'Body', 'Mind', 'Expression', 'Action', 'Order', ...(m.archetype || '').split(' ')] }); };
  const REVIEW = [[{ year: 1995, month: 4, day: 29, hour: 18, location: 'Beijing', gender: 'male' }, 'the golden chart'], [{ year: 1990, month: 9, day: 17, hour: 5, location: 'Beijing', gender: 'male' }, 'chart B'], [{ year: 1995, month: 5, day: 13, hour: 16, location: 'Beijing', gender: 'female' }, 'the Balanced review chart']];
  for (const [b, why] of REVIEW) { const res = compose(b, false); have[`${res.stem}|${res.g.condition}`] = 1; used.add(JSON.stringify(b)); push(b, false, res, why); }
  let sd = 20261130; const rnd = () => ((sd = (sd * 1103515245 + 12345) % 2147483648) / 2147483648); const pool = [];
  for (let i = 0; i < 6000; i++) { const y = 1946 + Math.floor(rnd() * 63); const birth = { year: y, month: 1 + Math.floor(rnd() * 12), day: 1 + Math.floor(rnd() * 28), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: i % 2 ? 'male' : 'female' }; const hu = i % 5 === 0;
    let res; try { res = compose(birth, hu); } catch { continue; } pool.push([birth, hu, res]); }
  for (const c of ['Underfueled', 'Overfueled', 'Balanced']) for (const st of STEMS) { if (have[`${st}|${c}`]) continue;
    // of the charts with this Day Master and condition, the one that reaches the most fresh units
    let best = null; let bn = -1; for (const x of pool.filter((x) => x[2].stem === st && x[2].g.condition === c).slice(0, 12)) { const n = new Set(sectionsOf(x[2]).flatMap((q) => (q.key ? q.key.split(' + ') : [])).filter((k) => !seen.has(k))).size; if (n > bn) { bn = n; best = x; } }
    if (best) { have[`${st}|${c}`] = 1; used.add(JSON.stringify(best[0])); push(best[0], best[1], best[2], ''); } }
  for (let extra = 0; extra < 6; extra++) { let best = null; let bn = 0;
    for (const x of pool.slice(0, 1500)) { if (used.has(JSON.stringify(x[0]))) continue; const n = new Set(sectionsOf(x[2]).flatMap((q) => (q.key ? q.key.split(' + ') : [])).filter((k) => OWN(k) && !seen.has(k))).size; if (n > bn) { bn = n; best = x; } }
    if (!best || bn < 3) break; used.add(JSON.stringify(best[0])); push(best[0], best[1], best[2], `added for ${bn} fresh units`); }
  // the unreached units, read raw
  const SHOWN = /^STEM \S+ · (ladder\.|dm_claims|dm_mechanism|dm_overview|yourNature_desc|inscription|manifesto)|^STEM_BAND \S+ · yourNature_desc|^PAIR \S+ · (head|story)(_yin)?$|^CONDITION (overfueled|underfueled|balanced) · (run_headline|reading\.(mech|gifts|costs|scenes|helps))|^TEMPLATED tpl_ladder · |^TEMPLATED tpl_type · (pattern|mode\.|needs\.|circle\.)|^TEMPLATED tpl_codex_tests · |^TEMPLATED tpl_rx_ribbon · |^TEMPLATED tpl_now_line · /;
  const miss = Object.keys(leaves).filter((k) => SHOWN.test(k) && !seen.has(k) && !/scenes\[\d\]\[0\]$/.test(k));
  if (miss.length) pages.push({ id: 'D999', group: 'unreached', title: `Units of the section no sampled chart reaches (${miss.length}), read raw. tpl_now_line is not shown on the live sheet (the cover replaced it); tpl_codex_tests rows are engine-filled, so a row listed here may be reached in filled form`, sections: miss.map((k) => ({ head: 'UNIT', sub: '', key: k, text: leaves[k] })), exempt: [] });
  const miss2 = Object.keys(leaves).filter((k) => /^PAIR \S+ · (carry(_yin)?\.\w+\.(clause|remedy)|mechanism(_yin)?\.(base|catalyst_turn|friction_turn)|cta_verdict|function\.advise_\w+)$/.test(k) && !seen.has(k));
  if (miss2.length) pages.push({ id: 'D998', group: 'unreached', title: `Energy-page lines of the pair cells no sampled energy page shows (${miss2.length}), read raw`, sections: miss2.map((k) => ({ head: 'UNIT', sub: '', key: k, text: leaves[k] })), exempt: [] });
  return pages;
}

export const SURFACES = { blueprint: { describe: 'THE ENERGY BLUEPRINT: the four parts as composed for real charts (greedy cover of the tpl_depth Blueprint units) plus the unreached units', build: blueprintSurface }, almanac: { describe: 'YOUR ALMANAC: the Day, Month and Year pages and the reminder as composed for real charts and dates (greedy cover of tpl_almanac) plus the unreached units', build: almanacSurface }, chapters: { describe: 'LIFE CHAPTERS, energy first: the chapters page as composed for real charts (greedy cover of every unit) plus the unreached units', build: chaptersSurface }, domains: { describe: 'THE DOMAINS By position: domain pages as the app renders them (By decade and By year included), greedy cover of every unit, plus the unreached units', build: domainsSurface }, function: { describe: 'the function page: definition, character, metric bars, keywords, remedy or advice and edge (150 compositions + 25 Balanced-chart pages)', build: functionSurface } };
SURFACES.daymaster = { describe: 'THE DAY MASTER SECTION: one reader\'s whole Day Master reading in screen order (the revelation, the Day Master page, How am I running, the type, the five energies with sheet, rungs and energy page) for real charts, every Day Master and condition, plus the unreached units', build: dayMasterSurface };

// STARS (神煞, the guests at the four gates; Beta 1 content audit 2026-11-30): one reader's Stars page in screen order
// (DepthViews.jsx StarsPage, an Advisor reader): the title and the page note, the guests who help, the guests who test
// (each with its name, its gate, its line and a reading per gate by tense, and the Empty Seat note), then the guests on
// their way with the decades and the years. Composed by depthResolve.resolveStars for real births, as
// tools/qa-reading-coverage.mjs builds them. Readers of 18 to 80 first (greedy until every unit they can reach is
// read, then topped up to a spread of ten Day Masters × three conditions, both genders, hour known and unknown), then
// a few readers under sixteen for the Year Gate "now" and Month Gate "coming" readings (S8). The rest is "unreached".
async function starsSurface() {
  const { calculateBaziChart } = await import(ROOT + 'Elementum_App/src/engine/calculator.js');
  const { buildEnergyChart } = await import(ROOT + 'Elementum_App/src/engine/buildEnergyChart.js');
  const { buildJourneyModel } = await import(ROOT + 'Elementum_App/src/components/journey/journeyData.js');
  const { STEM_CARD_DATA } = await import(A + 'index.js');
  const { resolveStars } = await import(ROOT + 'Elementum_App/src/components/reading/depthResolve.js');
  const STAR_UNITS = await unitsOf('tpl_stars');
  const TODAY = '2026-11-30'; const YEAR = 2026; const NOTE = 'The stars are an older, lighter layer of your reading. Each one is a guest that colours one part of your life at certain ages, and none of them outweighs the rest of your chart.';
  const all = new Set(Object.keys(STAR_UNITS));
  const sectionsOf = (S) => {
    const sec = []; const add = (head, sub, u) => u && sec.push({ head, sub, key: u.key, text: u.draft ? '(placeholder)' : u.text });
    add('TITLE', '', S.claim); sec.push({ head: 'PAGE NOTE', sub: '(fixed text on the screen)', key: '', text: NOTE, nonProse: true });
    for (const [label, list] of [['GUESTS WHO HELP', S.help], ['GUESTS WHO TEST', S.test]]) for (const s of list) {
      add(`${label} · ${s.en} (a star · ${s.zh})`, `${s.where} · chip line`, s.line);
      for (const r of s.readings) { add(`READING · ${s.en}`, r.label || s.where, r); if (r.emptyNote) add(`EMPTY SEAT NOTE · under ${s.en}`, '', r.emptyNote); }
    }
    for (const s of S.arriving) { add(`GUESTS ON THEIR WAY · decade · ${s.en} (a star · ${s.zh})`, `${s.where} · chip line`, s.line); add(`READING · ${s.en}`, s.where, s.reading); }
    for (const s of S.yearStars) add(`GUESTS ON THEIR WAY · year ${s.when ?? s.year} · ${s.en} · ${s.zh}`, '', s.reading);
    return sec;
  };
  let sd = 20261130; const rnd = () => ((sd = (sd * 1103515245 + 12345) % 2147483648) / 2147483648);
  const compose = (from, to) => {
    const c = { year: from + Math.floor(rnd() * (to - from + 1)), month: 1 + Math.floor(rnd() * 12), day: 1 + Math.floor(rnd() * 28), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: rnd() < 0.5 ? 'male' : 'female' }; const hu = rnd() < 0.25;
    let chart; try { chart = calculateBaziChart(c); } catch { return null; }
    const ec = buildEnergyChart(chart); const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
    const S = resolveStars(chart, { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: YEAR, today: TODAY });
    const p = chart.pillars; const sec = sectionsOf(S);
    return { c, hu, S, sec, stem: p.day.stem, condition: m.condition, cell: `${p.day.stem} ${m.condition}`,
      title: `Stars · ${p.day.stem} ${EN[{ 甲: '木', 乙: '木', 丙: '火', 丁: '火', 戊: '土', 己: '土', 庚: '金', 辛: '金', 壬: '水', 癸: '水' }[p.day.stem]]} Day Master · ${m.condition} · ${c.gender} · age ${S.age} · ${hu ? 'no birth hour' : 'hour known'} · born ${c.year}-${c.month}-${c.day} ${c.hour}:00 · pillars ${['year', 'month', 'day', ...(hu ? [] : ['hour'])].map((g) => p[g].stem + p[g].branch).join(' ')}` };
  };
  const seen = new Set(); const pages = []; const cells = {}; const push = (x, group) => { x.sec.forEach((s) => s.key && seen.add(s.key)); cells[x.cell] = (cells[x.cell] || 0) + 1; pages.push({ id: `T${String(pages.length + 1).padStart(3, '0')}`, group, title: x.title, sections: x.sec, exempt: [] }); };
  const fresh = (x) => x.sec.filter((s) => s.key && all.has(s.key) && !seen.has(s.key)).length;
  // 1 · readers of 18 to 80: greedy, the page that reaches the most unread units first
  const pool = []; for (let i = 0; i < 5000; i++) { const x = compose(1946, 2008); if (x && x.S.age >= 18 && x.S.age <= 80) pool.push(x); }
  for (;;) { let best = null; let bn = 0; for (const x of pool) { if (x.used) continue; const n = fresh(x); if (n > bn) { bn = n; best = x; } } if (!best) break; best.used = true; push(best, 'adult'); }
  // 2 · the spread: every Day Master × condition cell read at least three times, 112 adult pages in all
  for (const x of pool) { if (pages.length >= 112) break; if (x.used || (cells[x.cell] || 0) >= 3) continue; x.used = true; push(x, 'adult'); }
  for (const x of pool) { if (pages.length >= 112) break; if (x.used) continue; x.used = true; push(x, 'adult'); }
  // 3 · readers under sixteen (S8): greedy over the units only they reach, at most 8 pages
  const young = []; for (let i = 0; i < 1500; i++) { const x = compose(2011, 2018); if (x && x.S.age < 16) young.push(x); }
  for (let k = 0; k < 8; k++) { let best = null; let bn = 0; for (const x of young) { if (x.used) continue; const n = fresh(x); if (n > bn) { bn = n; best = x; } } if (!best) break; best.used = true; push(best, 'young'); }
  const miss = [...all].filter((k) => !seen.has(k)).sort();
  if (miss.length) pages.push({ id: 'T999', group: 'unreached', title: `Units no sampled page reaches (${miss.length}), read raw`, sections: miss.map((k) => ({ head: 'UNIT', sub: '', key: k, text: STAR_UNITS[k] })), exempt: [] });
  return pages;
}
SURFACES.stars = { describe: 'STARS: one reader\'s Stars page in screen order (guests who help, who test, on their way by decade and year) as composed by resolveStars for real births (greedy cover of tpl_stars, a spread of Day Masters, conditions, genders and ages 18 to 80, a few readers under sixteen) plus the unreached units', build: starsSurface };

export function toMarkdown(pages, group) {
  const parts = [`# ${group} · pages as read`, ''];
  for (const pg of pages) {
    parts.push(`## ${pg.id} · ${pg.title}`, '');
    for (const s of pg.sections) parts.push(`**${s.head}**${s.sub ? ' ' + s.sub : ''}${s.key ? ` [${s.key}]` : ''}\n${s.text}\n`);
    if (pg.check) parts.push(`_Compound check: ${pg.check.summary}_`, '');
  }
  return parts.join('\n');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (argv.includes('--list')) { for (const [k, v] of Object.entries(SURFACES)) console.log(`${k}: ${v.describe}`); process.exit(0); }
  const surface = opt('surface'); const out = opt('out'); if (!SURFACES[surface] || !out) { console.log('usage: node audit/pages.mjs --surface <name> --out <dir>   (--list for surfaces)'); process.exit(2); }
  const pages = await SURFACES[surface].build();
  const { checkPages } = await import('./page-check.mjs'); checkPages(pages);
  fs.mkdirSync(out + '/pages', { recursive: true }); fs.writeFileSync(out + '/pages.json', JSON.stringify(pages, null, 1));
  for (const g of [...new Set(pages.map((p) => p.group))]) fs.writeFileSync(`${out}/pages/${g}.md`, toMarkdown(pages.filter((p) => p.group === g), g));
  console.log(`${pages.length} pages of "${surface}" → ${out}/pages/*.md and pages.json`);
}
