// B26 G6 (9 December 2026, the check's S1): back in tools/ and in npm run check. Many tables it compares now read the
// one content file, and those compare equal by construction. Others are still typed in code (positions.js
// POSITION_READINGS, k2.js, tgNames.js, facesContent.js, tgPatterns.js, elementalDraw.js, selfReportContent.js,
// metrics.js, mergedReading.js, cycles.js and more): for them this check is the guard that a station edit of a word the
// app still types fails npm run check (OWED) until the code is brought in step. The two tables of generated modules
// B26 G6 deleted (dmPools.js: STEM gifts, shadows, door_note, energy_faces, and almanac.js: tpl_almanac units) are no
// longer compared here: no code types them, the app reads them from the content file, and build-reading-content.mjs
// --check holds the file to the station. Never run --harvest.
// ===================================================================
// ELEMENTUM · station ↔ code transcription checker (+ bootstrap harvester)
// ===================================================================
// EDITING-SURFACE FLIP (owner-ruled 2026-08-04, Option B): the station
// (Reading/Database/templates/by_axis/json/) is THE editing surface for
// reading content. Live code (src/content) ships a deliberate manual
// transcription of it — never an auto-pipeline (REA_05 §1.3).
//
// DEFAULT MODE = CHECK (writes nothing). Field-level audit of every
// code-mapped candidate variable: station value ≠ live code value →
// `OWED` (a transcription is owed in src/content), exit 1. Fields that
// exist only in the station (pending authoring, e.g. future zh
// inscriptions) and the station's metadata/__ore are station-owned and
// never compared. `--check` is accepted as an alias of the default.
//
// --harvest  ⚠ DESTRUCTIVE BOOTSTRAP ONLY: rebuilds the whole station
// from live code + REA_02 locks, OVERWRITING any owner rulings that
// live only in the station JSONs. Also (re)emits _ORDER.json (canonical
// archetype order per axis, used by build-template-twins.mjs to order
// the by_variable pivot).
// STEM_BAND_PATTERN is HELD (owner 2026-07-30) — folder README only.
// After station edits run tools/build-template-twins.mjs.
// Spec: REA_05 §1–§3.
// ===================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '../../Reading/Database/templates/by_axis/json');
const HARVEST = process.argv.includes('--harvest');
const CHECK = !HARVEST;   // check is the default; '--check' remains a no-op alias
const REA03 = path.resolve(__dirname, '../../Reading/Documents/REA_03_Reading_Generation_Schema.md');

const { calculateBaziChart } = await import('../src/engine/calculator.js').catch(() => import('../src/engine/index.js'));
const engine = await import('../src/engine/index.js');
const calc = calculateBaziChart || engine.calculateBaziChart;
const { STEM_CARD_DATA, TG_CARD_DATA } = await import('../src/content/archetypeSource.js');
const { STEM_VARIANTS } = await import('../src/content/stemVariants.js');
const { buildIdentity } = await import('../src/components/reading/identity.js');
const { FACE_CARD, FAMILY_BRIEF, FAMILY_CLAUSE, FAMILY_ELEMENT, ENERGY_TILE } = await import('../src/content/reading/index.js');
const { DM_READING } = await import('../src/content/reading/readingContent.js');
const { TG_PERSONA, TG_DEFLINE } = await import('../src/content/tgNames.js');
const cyc = await import('../src/content/cycles.js');
const k2 = await import('../src/content/k2.js');
const pos = await import('../src/content/positions.js');
const pairs = await import('../src/content/pairs.js');
const tgp = await import('../src/content/tgPatterns.js');
const jd = await import('../src/components/journey/journeyData.js');
// the merged "Your reading" fields (owner 2026-10-18: "map all fields")
const mr = await import('../src/content/mergedReading.js');
// (dmPools.js, the Day Master pools, was deleted by B26 G6: the pools are read from the content file)
const ladder = await import('../src/content/ladder.js');

// ── taxonomy keys ──────────────────────────────────────────────────
const STEMS = [
  { hz: '甲', id: 'jia' }, { hz: '乙', id: 'yi' }, { hz: '丙', id: 'bing' }, { hz: '丁', id: 'ding' }, { hz: '戊', id: 'wu' },
  { hz: '己', id: 'ji' }, { hz: '庚', id: 'geng' }, { hz: '辛', id: 'xin' }, { hz: '壬', id: 'ren' }, { hz: '癸', id: 'gui' },
];
const GODS = [
  { hz: '比肩', id: 'bijian' }, { hz: '劫财', id: 'jiecai' }, { hz: '食神', id: 'shishen' }, { hz: '伤官', id: 'shangguan' },
  { hz: '偏财', id: 'piancai' }, { hz: '正财', id: 'zhengcai' }, { hz: '七杀', id: 'qisha' }, { hz: '正官', id: 'zhengguan' },
  { hz: '偏印', id: 'pianyin' }, { hz: '正印', id: 'zhengyin' },
];
const ELS = ['metal', 'earth', 'wood', 'water', 'fire'];
const EL_HZ = { metal: '金', earth: '土', wood: '木', water: '水', fire: '火' };
const BANDS = ['concentrated', 'balanced', 'open'];
const FAMILIES = [
  { id: 'core', family: 'self', zh: '比劫' }, { id: 'root', family: 'resource', zh: '印' },
  { id: 'drive', family: 'wealth', zh: '财' }, { id: 'voice', family: 'output', zh: '食伤' },
  { id: 'duty', family: 'officer', zh: '官杀' },
];
// (the old POSITIONS ×7 palace_frame stub axis was superseded by the
// god×slot POSITION construct, owner 2026-08-19 — see src/content/positions.js)

// GOD definition lines now live in src/content/tgNames.js (TG_DEFLINE) —
// rehomed 2026-08-19 when the Ruling Domains teaser began surfacing them.
const GOD_DEFLINE = TG_DEFLINE;
const GOD_CHARGE = { '比肩': 'steady', '劫财': 'fierce', '食神': 'gentle', '伤官': 'fierce', '偏财': 'dynamic', '正财': 'gentle', '七杀': 'fierce', '正官': 'gentle', '偏印': 'fierce', '正印': 'gentle' };

// CONDITION-axis locks (REA_02 §5c).
const CONDITIONS = {
  overfueled: { term: 'Overfueled', zh: '身强', defline: jd.DEFLINE.Overfueled, cond_tail: jd.COND_TAIL.Overfueled, fold_verdict: jd.FOLD_VERDICT.Overfueled, reading: jd.CONDITION_READING.Overfueled, run_line: mr.RUN_LINES.Overfueled.line, run_short: mr.RUN_LINES.Overfueled.short, run_headline: mr.RUN_LINES.Overfueled.headline, remedy: 'Channel' },
  balanced: { term: 'Balanced', zh: '中和', defline: jd.DEFLINE.Balanced, cond_tail: jd.COND_TAIL.Balanced, fold_verdict: jd.FOLD_VERDICT.Balanced, reading: jd.CONDITION_READING.Balanced, run_line: mr.RUN_LINES.Balanced.line, run_short: mr.RUN_LINES.Balanced.short, run_headline: mr.RUN_LINES.Balanced.headline, remedy: null },
  underfueled: { term: 'Underfueled', zh: '身弱', defline: jd.DEFLINE.Underfueled, cond_tail: jd.COND_TAIL.Underfueled, fold_verdict: jd.FOLD_VERDICT.Underfueled, reading: jd.CONDITION_READING.Underfueled, run_line: mr.RUN_LINES.Underfueled.line, run_short: mr.RUN_LINES.Underfueled.short, run_headline: mr.RUN_LINES.Underfueled.headline, remedy: 'Refill' },
  channel: { term: 'Channel', zh: '克泄耗', defline: jd.DEFLINE.Channel, appr_tail: jd.APPR_LINE.Channel.tail, kind: 'remedy verb' },
  refill: { term: 'Refill', zh: '生助', defline: jd.DEFLINE.Refill, appr_tail: jd.APPR_LINE.Refill.tail, kind: 'remedy verb' },
};

// identity fields via the real builder → per-stem seed charts
const SEED_DATES = { 甲: [5, 3], 乙: [5, 4], 丙: [5, 5], 丁: [5, 6], 戊: [5, 7], 己: [5, 8], 庚: [4, 29], 辛: [4, 30], 壬: [5, 1], 癸: [5, 2] };
const identities = {};
for (const [stem, [mo, da]] of Object.entries(SEED_DATES)) {
  const chart = calc({ year: 1995, month: mo, day: da, hour: 18, gender: 'male', longitude: 116.4, location: 'X' });
  identities[chart.dayMaster.stem] = buildIdentity(chart, STEM_CARD_DATA[chart.dayMaster.stem], {});
}
// element-generic mean lines via one built model
const gChart = calc({ year: 1995, month: 4, day: 29, hour: 18, gender: 'male', longitude: 116.4, location: 'X' });
const gEc = engine.buildEnergyChart(gChart);
const gId = buildIdentity(gChart, STEM_CARD_DATA[gChart.dayMaster.stem], {});
const gModel = jd.buildJourneyModel({ chart: gChart, ec: gEc, identity: gId, card: STEM_CARD_DATA[gChart.dayMaster.stem] });

// ELEMENT·GOD structural-interaction lines — parsed from REA_03 §4b (doc = source).
const interactionOf = {};
{
  const md = fs.readFileSync(REA03, 'utf8');
  for (const m of md.matchAll(/^\| ([金木水火土]_[一-鿿]{2}) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$/gm)) {
    interactionOf[m[1].trim()] = { persona: m[2].trim(), dm_element: m[3].trim(), interaction: m[4].trim() };
  }
}

// ── file writer ────────────────────────────────────────────────────
const CANDIDATE_NOTE = 'All variables below are CANDIDATES carried from the live corpus / REA_02 locks — the axis construct is TBD, ruled per-axis with the owner.';
let count = 0;
let drift = 0;
// Canonical archetype order per axis = seeder emission order; persisted as
// _ORDER.json so the by_variable pivot (build-template-twins.mjs) can list
// variants in taxonomy order instead of filesystem order.
const order = {};
function write(axis, name, body) {
  (order[axis] ||= []).push(name);
  const dir = path.join(OUT, axis);
  const fp = path.join(dir, `${name}.json`);
  count++;
  if (CHECK) {
    // Transcription audit (REA_05 sync law, station-first since 2026-08-04):
    // field-level, code-mapped candidates only. Station-only fields,
    // metadata, and __ore are station-owned — never compared.
    if (!fs.existsSync(fp)) { console.log(`MISSING  ${axis}/${name}.json (station file gone — restore from git or --harvest)`); drift++; return; }
    const disk = JSON.parse(fs.readFileSync(fp, 'utf8'));
    const { __ore: _codeOre, ...codeVars } = body.candidates || {};
    const stationVars = disk.candidates || {};
    // `dim` is authoring metadata on tagged-pool items (REA_16 §3) — it lives
    // station-side only and is stripped before comparing against code.
    const stripDim = (v) => Array.isArray(v)
      ? v.map((it) => { if (it && typeof it === 'object' && ('dim' in it || 'echo_of' in it)) { const { dim, echo_of, ...keep } = it; return keep; } return it; })
      : v;
    for (const [k, v] of Object.entries(codeVars)) {
      if (!(k in stationVars)) { console.log(`OWED     ${axis}/${name}.json :: ${k} (live-code field missing from station)`); drift++; }
      else if (JSON.stringify(stripDim(stationVars[k])) !== JSON.stringify(v)) { console.log(`OWED     ${axis}/${name}.json :: ${k}`); drift++; }
    }
    return;
  }
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(fp, JSON.stringify(body, null, 2) + '\n', 'utf8');
}
const file = (axis, name, key, canonical, candidates, sources, extra = {}) => write(axis, name, {
  $archetype: name, axis, key, canonical_name: canonical ?? null,
  construct: 'TBD — ruled per-axis with the owner', candidate_note: CANDIDATE_NOTE,
  sources, ...extra, candidates,
});

// fresh tree (harvest mode only) — DESTRUCTIVE, see header.
if (HARVEST) {
  console.log('⚠  HARVEST MODE: rebuilding the station from live code — owner rulings that live only in station JSONs WILL BE OVERWRITTEN.');
  fs.rmSync(OUT, { recursive: true, force: true });
}

// ── STEM ×10 ──
for (const s of STEMS) {
  const card = STEM_CARD_DATA[s.hz] || {};
  const idn = identities[s.hz] || {};
  const dm = DM_READING[s.hz] || {};
  file('STEM', s.id, s.hz, card.identity?.archetypeName ?? null, {
    archetype_name: card.identity?.archetypeName ?? null,
    manifesto: card.identity?.manifesto ?? null,
    inscription: idn.inscription ?? null,
    stem_keywords: card.identity?.keywords ?? null,
    pinyin_display: idn.pinyin ?? null,
    dm_claims: dm.claims ?? null,
    dm_mechanism: dm.edge ?? null,
    yourNature_desc: card.yourNature?.desc ?? null,
    dm_overview: card.identity?.overview ?? null,
    who: mr.STEM_WHO[s.hz] ?? null,
    // gifts, shadows, door_note, energy_faces: no longer compared (B26 G6, the generated dmPools.js is gone, the app
    // reads them from the content file)
    // the explanation ladder's stem lines (owner 2026-11-13; src/content/ladder.js)
    ladder: ladder.STEM_LADDER[s.hz] ?? null,
    __ore: {
      note: 'legacy corpus carried as mining material (fates pending rulings incl. §7 #4 / provisional R4)',
      subtitle: card.subtitle ?? null, chips: card.chips ?? null,
      yourNature_phrase: card.yourNature?.phrase ?? null,
      elementIntro: card.identity?.elementIntro ?? null,
      manual: card.manual ?? null, energy: card.energy ?? null,
      psych: card.psych ?? null, archetypes: card.archetypes ?? null,
      blocks: card.blocks ?? null,
    },
  }, ['Elementum_App/src/content/archetypeSource.js', 'src/content/reading/readingContent.js (DM_READING)', 'buildIdentity'],
  { status_note: 'manifesto + inscription: axis LOCKED STEM ×10 (identity-seal, owner 2026-08-03) — invariant under band/pattern; band nuance = yourNature_desc (R4)' });
}

// ── STEM_BAND ×30 ──
for (const s of STEMS) for (const b of BANDS) {
  file('STEM_BAND', `${s.id}_${b}`, `${s.hz}_${b}`, null, {
    yourNature_desc: STEM_VARIANTS[`${s.hz}_${b}`]?.yourNature?.desc ?? null,
    // self_card HIBERNATING in the station's __ore (retired 2026-10-17): no longer code-mapped.
  }, ['Elementum_App/src/content/stemVariants.js (STEM_VARIANTS band keys)'],
  { status_note: 'yourNature band variant (BAND-A) + self_card core-element band mirror (BAND-C; slot = core element screen) — band grain only; resolver falls band → STEM baseline' });
}

// ── STEM_BAND_PATTERN — HELD ──
if (!CHECK) {
  const dir = path.join(OUT, 'STEM_BAND_PATTERN');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'README.md'),
    '# STEM_BAND_PATTERN ×150 — HELD (owner 2026-07-30)\n\nThis axis is parked until its data ruling. Existing data at this grain: 15 hand-authored `yourNature.desc` variants (庚 only) in `Elementum_App/src/content/stemVariants.js` — they enter as candidates when the axis is ruled.\n', 'utf8');
}

// ── ELEMENT ×5 ──
for (const el of ELS) {
  // mean_line RETIRED 2026-08-19 (the depth-corpus overview owns the slot;
  // the MEAN table left journeyData with it).
  file('ELEMENT', el, EL_HZ[el], null, {
    energy_tile_hook: ENERGY_TILE[el]?.hook ?? null,
    energy_tile_tag: ENERGY_TILE[el]?.pol ?? null,
  }, ['src/content/reading/surfaceContent.js (ENERGY_TILE — interim, 庚-voiced)'],
  { status_note: 'interim copy — target grain is ELEMENT_GOD per the K2 pass' });
}

// ── GOD ×10 ──
for (const g of GODS) {
  const tg = TG_CARD_DATA[g.hz] || {};
  file('GOD', g.id, g.hz, TG_PERSONA[g.hz] ?? null, {
    persona_name: TG_PERSONA[g.hz] ?? null,
    domains: k2.GOD_DOMAINS[g.hz] ?? null,
    definition_line: GOD_DEFLINE[g.hz] ?? null,
    keyword: jd.KEYWORD[g.hz] ?? null,
    charge: GOD_CHARGE[g.hz] ?? null,
    pole_catalyst: jd.POLE_CATALYST[g.hz] ?? null,
    pole_friction: jd.POLE_FRICTION[g.hz] ?? null,
    adj_catalyst: jd.ADJ_CATALYST[g.hz] ?? null,
    adj_friction: jd.ADJ_FRICTION[g.hz] ?? null,
    face_kw: FACE_CARD[g.hz]?.kw ?? null,
    face_teaser: FACE_CARD[g.hz]?.teaser ?? null,
    family_brief: FAMILY_BRIEF?.[g.hz] ?? null,
    family_clause: FAMILY_CLAUSE?.[g.hz] ?? null,
    family_element: FAMILY_ELEMENT?.[g.hz] ?? null,
    __ore: {
      note: 'TG corpus — the K2 generation source (kept per REA_03 §2.4)',
      rulingRealm: tg.rulingRealm ?? null, chips: tg.chips ?? null,
      gifts: tg.gifts ?? null, shadows: tg.shadows ?? null,
      hiddenDynamic: tg.hiddenDynamic ?? null,
      outputs: tg.outputs ?? null, frictions: tg.frictions ?? null,
      domainSignatures: tg.domainSignatures ?? null, sixRelations: tg.sixRelations ?? null,
    },
  }, ['REA_02 §2/§4/§4b locks', 'src/content/tgNames.js', 'src/components/journey/journeyData.js', 'src/content/reading/facesContent.js', 'src/content/archetypeSource.js (TG_CARD_DATA)']);
}

// ── ELEMENT_GOD ×50 ──
for (const el of ELS) for (const g of GODS) {
  const key = `${EL_HZ[el]}_${g.hz}`;
  const info = interactionOf[key] || {};
  file('ELEMENT_GOD', key, key, info.persona ?? TG_PERSONA[g.hz] ?? null, {
    structural_interaction: info.interaction ?? null,
    dm_element: info.dm_element ?? null,
    k2_overview: k2.K2_CELLS[key]?.overview ?? null,
    k2_functional: k2.K2_CELLS[key]?.functional ?? null,
    adj_chips: k2.K2_CELLS[key]?.adj ?? null,
    // the god-grain function reading (owner 2026-09-03; adj_gloss retired
    // unlocked, absorbed into fn_reading's ledger)
    fn_reading: k2.K2_CELLS[key]?.fnReading ?? null,
    // THE EDGE (owner 2026-10-16, v8): catalyst pole only; the key exists only once the core's set is adopted
    ...(k2.K2_CELLS[key]?.edge ? { edge: k2.K2_CELLS[key].edge } : {}),
    k2_domain_readings: k2.K2_CELLS[key]?.domain_readings ?? null,
    k2_card: {
      face: null, persona: null, chips: null, rulingDomain: null,
      registers: {
        dominant: { r: null, x: null, gate: null, seeker: { shadow: null, work: null, bonds: null, season: null } },
        absent: { r: null, x: null, gate: null, seeker: { shadow: null, work: null, bonds: null, season: null } },
      },
    },
  }, ['REA_03 §4b (interaction seeds — parsed from the doc)', 'k2 construct: REA_03 §4 spec (unauthored)']);
}

// ── POSITION ×70 (10 gods × 7 slots — owner construct 2026-08-19) ──
// Named configurations ("The Alchemist inside the Career Gate · 偏印在月支");
// term/汉字/gate derive from the REA_02 §5e vocabulary; domains/defline/
// reading are authored per position (template = pianyin_month_branch).
for (const g of GODS) for (const s of pos.SLOTS) {
  const id = `${g.id}_${s.id}`;
  const auth = pos.POSITION_READINGS[id] || {};
  file('POSITION', id, pos.positionZh(g.hz, s), pos.positionTerm(TG_PERSONA[g.hz] ?? g.hz, s), {
    term: pos.positionTerm(TG_PERSONA[g.hz] ?? g.hz, s),
    term_zh: pos.positionZh(g.hz, s),
    gate: pos.GATES[s.gate],
    slot_zh: s.zh,
    slot_kind: s.kind,
    domains: auth.domains ?? null,
    defline: auth.defline ?? null,
    reading: auth.reading ?? null,
    teaser: auth.teaser ?? null,
    domain_readings: auth.domain_readings ?? null,
    life_chapter: auth.life_chapter ?? null,
    relations: auth.relations ?? null,
    turn_catalyst: auth.turn_catalyst ?? null,
    turn_friction: auth.turn_friction ?? null,
    shadow_line: auth.shadow_line ?? null,
    health_line: auth.health_line ?? null,
  }, ['REA_02 §5e (position vocabulary) · engine pillar gods'],
  { status_note: 'POSITION axis (owner construct 2026-08-19): domains declared from the canonical taxonomy ×8; template = pianyin_month_branch, the other 69 batch after its lock' });
}

// ── CONDITION ×3+2 ──
for (const [id, c] of Object.entries(CONDITIONS)) {
  file('CONDITION', id, c.zh, c.term, { ...c }, ['REA_02 §5c locks (via journeyData vocabulary tables)']);
}

// ── FAMILY ×5 ──
for (const f of FAMILIES) {
  file('FAMILY', f.id, f.zh, jd.RELATION_NOUN[f.family] ?? null, {
    relation_noun: jd.RELATION_NOUN[f.family] ?? null,
    shadow_noun: jd.SHADOW_NOUN[f.family] ?? null,
    family_line: jd.FAMILY_LINE[f.family] ?? null,
    family_key: f.family,
  }, ['REA_02 §5b locks (via journeyData vocabulary tables)']);
}


// ── ELEMENT_PAIR ×25 (element-page restructure, owner 2026-08-19: the
// mechanism + function corpus at DM-element × energy grain; LOCKED) ──
const PAIR_ELS = ['木', '火', '土', '金', '水'];
for (const dm of PAIR_ELS) {
  for (const en of PAIR_ELS) {
    const key = `${dm}_${en}`;
    const cell = pairs.PAIR_CELLS[key];
    file('ELEMENT_PAIR', key, key, null, {
      mechanism: cell?.mechanism ?? null,
      function: cell?.function ?? null,
      cta_verdict: cell?.cta_verdict ?? null,
      head: mr.PAIR_HEAD[key] ?? null, head_yin: mr.PAIR_HEAD_YIN[key] ?? null, story: mr.PAIR_STORY[key] ?? null, story_yin: mr.PAIR_STORY_YIN[key] ?? null,
      carry: cell?.carry ?? null,
      // sparse: only the 16 cells whose yang noun does not fit the yin sibling carry it
      ...(cell?.carry_yin ? { carry_yin: cell.carry_yin } : {}),
      ...(cell?.mechanism_yin ? { mechanism_yin: cell.mechanism_yin } : {}),
    }, ['src/content/pairs.js (PAIR_CELLS — regenerated wholesale from this station axis)'],
    { status_note: 'LOCKED ×25 (owner 2026-08-19: 金_水 template approved → batch) — element page sections 1–2' });
  }
}

// ── TG_PATTERN ×9 (the ten-god relation patterns — the 精华; owner
// directive 2026-08-19: conditionally triggered, first-class reading angle) ──
for (const tp of tgp.TG_PATTERNS) {
  file('TG_PATTERN', tp.key, tp.zh, tp.en, {
    name_zh: tp.zh,
    name_en: tp.en,
    trigger_gods: tp.gods,
    target_domains: tp.targets ?? null,
    line: tp.line,
    reading: tp.reading,
    fused_line: tp.fused_line,
  }, ['src/content/tgPatterns.js (TG_PATTERNS — classical pattern canon)'],
  { status_note: 'TG_PATTERN axis (owner 2026-08-19): triggered when both god sides sit among the chart\'s resolved positions; FUSED tier when they share a pillar; priority = canon order; one per seat' });
}

// ── TEMPLATED ×20 (the sentence patterns) ──
// Two patterns the app types inline in JSX are read from the JSX itself (B28, 7 December 2026: the B25 audit found
// the station behind the live screens while this check compared the station with literals of its own). A JSX change
// that moves away from the station's words makes the field OWED.
const jsxOf = (rel) => fs.readFileSync(path.resolve(__dirname, '../src', rel), 'utf8');
// A twin screen that reads the loader counts as in step (B26 L0, work/21/PLAN.md): a screen that imports
// readingContentLoader.js (or readingContentEager.js) and names the variable's id shows the content file's words,
// which build-reading-content --check holds to the station. For such a screen the check takes the station's words.
// B26 G5: the journey screens read the loader through journeyWords.js (helpers that name the variable's id). A screen
// that imports it, and no longer types the sentence itself, counts the same.
const readsLoader = (src, id) => (/from\s*['"][^'"]*readingContent(?:Loader|Eager)(?:\.js)?['"]/.test(src) && src.includes(id))
  || (/from\s*['"]\.\/journeyWords(?:\.js)?['"]/.test(src) && !/\{[\w.]+\} is your [{<]/.test(src) && jsxOf('components/journey/journeyWords.js').includes(id));
const stationWords = (rel, key) => JSON.parse(fs.readFileSync(path.join(OUT, rel), 'utf8')).candidates?.[key] ?? null;
const hourChipLive = (() => {
  const src = jsxOf('components/reading/ReadingPillarChartCard.jsx');
  if (readsLoader(src, 'tpl_hour_chip · pattern')) return stationWords('TEMPLATED/tpl_hour_chip.json', 'pattern');
  const m = /<div className="hour-chip">([\s\S]*?)<\/div>/.exec(src); return m ? m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : null;
})();
// "{El} is your {Fn}": the element's name, then the function it plays, in each screen that prints the row
const relationRowLive = (() => {
  const srcs = ['journey/RunSequence.jsx', 'journey/MergedViews.jsx', 'dashboard/almanac/AlmanacYearB2.jsx', 'journey/LadderViews.jsx', 'journey/EnergyJourney.jsx', 'journey/FunctionReading.jsx'].map((f) => jsxOf(`components/${f}`));
  const typed = srcs.filter((src) => !readsLoader(src, 'tpl_relation_row · pattern'));
  if (!typed.length) return stationWords('TEMPLATED/tpl_relation_row.json', 'pattern');
  return typed.every((src) => /\{[\w.]+\} is your [{<]/.test(src)) ? '{El} is your {Fn}' : null;
})();
const T = (name, status, budget, body) => file('TEMPLATED', name, name, null, body, ['REA_03 §5 (patterns)'], { status_note: status, budget });
T('tpl_cast_line', 'LIVE · R1 RULED (owner-locked 2026-08-03): month-name format', 'one line', { pattern: 'CAST FROM {y} · {MONTH-NAME} {d} · {hour-range} {tz}', example: 'CAST FROM 1995 · APRIL 29 · 17–19 CST', hour_unknown_fallback: 'CAST FROM {y} · {MONTH-NAME} {d} · HOUR UNSET', tz_derivation: 'birth-place IANA zone → Intl short abbr at the birth date (DST-aware); zones whose short form is a raw GMT offset fall back to the long name initials (Asia/Shanghai → CST); omitted only when no zone is stored (buildIdentity, identity.js)' });
T('tpl_core_energy_line', 'LIVE', 'one line', { pattern: 'Your Core Energy is {El}' });
T('tpl_core_own_element', 'LIVE', 'one line', { pattern: "Your core is {El} — the {Arch}'s own element." });
T('tpl_core_seal_explainer', 'LIVE', '1–2 sentences', { pattern: "The seal at the wheel's center is {El}'s sign — the day master you were cast with; its share leads the wheel." });
T('tpl_relation_row', 'LIVE', 'one line', { pattern: relationRowLive });
T('tpl_pill_title', 'LIVE', 'one line', { pattern: '{El} is Your {Relation}' });
T('tpl_dx_line', 'LIVE', 'one line', { pattern: 'Your {El} is {Cond} — {Remedy} it.', clauses: { mapping: 'role-driven (owner-ratified 2026-07-23): friction-side incl. core excess → Overfueled·Channel · catalyst-side incl. missing → Underfueled·Refill · Balanced chart → Balanced·keep the mix' } });
T('tpl_verdict_line', 'LIVE', 'one line', { pattern: '{connector} {pole} · {verb}', clauses: { connectors: { core_overfueled: 'curdling into', core_underfueled: 'reaching for', core_balanced: 'holding', friction: 'curdling into', catalyst: 'rising toward' }, verbs: { core_overfueled: 'channel it', core_underfueled: 'refill it', core_balanced: 'trust it', friction: 'loosen it', catalyst_missing: 'borrow it', catalyst_lead: 'feed it', catalyst_other: 'keep it close' } } });
T('tpl_share_coreline', 'LIVE', 'one line', { pattern: '{El} is your Core — {Cond}' });
T('tpl_dm_prescription', 'RETIRED → ore 2026-09-15 (superseded by the P4 carry card, REA_02 §5h); INTERIM (pending K2) — UNSURFACED since the J4 sub-screen retired (owner 2026-08-13); P4 renders no prescription cards', '1–2 sentences', { pattern: 'SEEK THIS · {EL} / SKIP THIS · {EL} + body', clauses: { seek_present: '{El} is the energy your chart asks for — thin in you and worth feeding. Seek it on purpose.', seek_missing: "{El} is the energy you don't carry — the one your chart asks for most. Borrow it daily{, through …}.", skip: '{El} is already rich in you — more of it weighs the core. Stop adding; let what you have ease.' } });
T('tpl_element_verdict', 'LIVE', '1 sentence', { clauses: { core: 'Balanced — nothing to force; keep the mix. / Underfueled — it burns more than it takes in; refill it.', core_excess: "Overfueled — honor it, don't feed it further.", friction: 'Already rich in you — more of it weighs the core; stop adding.', catalyst_missing: 'Cast with none — borrow it daily · with {others}.', catalyst_thin: 'Thin in you — worth feeding.', catalyst: 'Give it more to shape.' } });
T('tpl_hour_chip', 'LIVE', '≤12w', { pattern: hourChipLive });
// P4 — the lead line (P4 v3 carry card 2026-09-15; the P4 v4 diagnosis lead since 2026-10-17). Code-resident copy: journeyData.buildDiagnosisModel.
T('tpl_carry_lead', 'LIVE 2026-09-15 · P4 carry card lead line', '≤20w', {
  Overfueled: '{Core} runs Overfueled. {nEase} energies feed a core already full. {nSeek} are where the surplus should go.',
  Underfueled: '{Core} runs Underfueled. {nSeek} energies are what the core is asking for. {nEase} already carry weight.',
  Balanced: '{Core} runs Balanced. Your five energies hold each other, and none of them needs to grow or be released.',
});
// tpl_carry_row, tpl_pool_bridge, tpl_pool_note (RETIRED 2026-10-17 with the
// P4 v3 panel, their text kept in __ore.retired_2026-10-17_diagnosis) and
// tpl_presence_frames (RETIRED 2026-11-29, owner CC5 A) left the station on
// 2026-12-07 (ruling Q18 of the data variable map): the files were kept whole,
// with their md twins, in Reading/Database/_archive/templates/TEMPLATED/,
// deleted on 10 December 2026 (ruling Q49), in git history (last at 97e07a65).
// Nothing was code-mapped in them, so this check no longer audits them.
T('tpl_cycle_line', 'VOCABULARY LOCKED (REA_02 §5d, owner 2026-08-14) — the 生/克 cognition floor; surfaces pending (wheel arrows · seat derivations · team sentence · Codex chapter)', 'law verb + image line ≤8w · ×10', {
  pattern: '{ElA} {feeds|tames} {ElB} — {image line}',
  law_verbs: cyc.LAW_VERB, feeds: cyc.FEEDS, tames: cyc.TAMES,
  image_lines: cyc.CYCLE_LINE, team_nouns: cyc.TEAM_NOUN, family_teams: cyc.FAMILY_TEAM,
  relation_labels: mr.RELATION_LABELS,
});
T('tpl_rx_ribbon', 'RULED 2026-11-29 (owner CC2 A)', 'ribbon ≤14w + 10 fragments', { pattern: mr.RX_RIBBON.pattern, clauses: mr.RX_RIBBON.clauses });
T('tpl_now_line', 'RULED 2026-11-29 (owner CC2 A) · the energy sheet\'s now line', '≤20w', { fn_clause: mr.NOW_LINE.fn_clause, core: mr.NOW_LINE.core, volume_clause: mr.NOW_LINE.volume_clause });
T('tpl_codex_tests', 'RULED 2026-11-29 (owner CC2 A) · the Codex panel under How am I running?', '≤22w per line', { score: mr.CODEX_TESTS.score, reason: mr.CODEX_TESTS.reason, season: mr.CODEX_TESTS.season, root: mr.CODEX_TESTS.root, allies: mr.CODEX_TESTS.allies });
T('tpl_type', 'RULED 2026-10-27 (owner M1–M6 A; then the needs clauses ×7 and the opener "Your chart is heaviest in", replacing "Most of your chart") · the circle tile (K4 A) · the share card and the album (TYPE_V1)', 'name ≤6w · line ≤22w', { name: mr.TYPE_LINE.name, pattern: mr.TYPE_LINE.pattern, mode: mr.TYPE_LINE.mode, needs: mr.TYPE_LINE.needs, circle: mr.TYPE_LINE.circle, five: mr.TYPE_LINE.five });
T('tpl_ladder', 'RULED 2026-11-13 (owner: the Blade script V0–V9 A, then S1–S7 A) · the revelation\'s first pass, five rungs per label · not rendered until the design session\'s build', 'one sentence per rung, ≤28w; condition body ≤40w', ladder.LADDER);
// The three features whose words lived outside the station until 2026-11-29 (owner ST1 A, ST2 A).
const draw = await import('../src/content/elementalDraw.js');
const compat = await import('../src/content/compatContent.js');
const selfReport = await import('../src/content/selfReportContent.js');
T('tpl_elemental_draw', 'LIVE, NOT RULED · moved into the station 2026-11-29 (owner ST1 A, ST2 A), wording unchanged; for the Beta 1 content audit', 'question ≤18w · answer ≤45w', { decks: draw.DRAW_DECKS });
T('tpl_compat', 'LIVE, NOT RULED · moved into the station 2026-11-29 (owner ST1 A, ST2 A), wording unchanged; for the Beta 1 content audit', 'reading 3–4 sentences', { pairs: compat.COMPAT_PAIR_TEXT, teaser: compat.COMPAT_TEASER });
T('tpl_self_report', 'LIVE, NOT RULED · moved into the station 2026-11-29 (owner ST1 A, ST2 A), wording unchanged; for the Beta 1 content audit', 'one short paragraph each', { chapter_element: selfReport.CHAPTER_ELEMENT, domain_element: selfReport.DOMAIN_ELEMENT, catalyst_close: selfReport.CATALYST_CLOSE });
// tpl_pattern_conclusion (RETIRED 2026-11-29, owner CC5 A, never written) left the station on 2026-12-07
// (ruling Q18): kept whole in Reading/Database/_archive/templates/TEMPLATED/, deleted on 10 December 2026
// (ruling Q49), in git history (last at 97e07a65).
T('tpl_section_teasers', 'LIVE (curation v6, owner 2026-08-19) — ONE conclusive quoted line per section card', 'one line each', {
  pattern: 'mech: "{state turn, first sentence}" · fn: "{function body, first sentence}" · dom: "{lead seat defline}[ And {n-1 word} more seat(s) besides.]" — position rows above the dom line: {term} · {汉字} / "rules {declared domains}"',
  balanced_lines: { core: 'In your chart it holds its measure.', other: 'In your chart it runs balanced: nothing to force.' },
  dom_unseated: '{El} holds no seat in your pillars. It reaches you through the hidden stems, felt more than placed.',
});
// Your Almanac (EVT-1): no longer compared (B26 G6, the generated almanac.js is gone, the app reads tpl_almanac from the
// content file).
(order.TEMPLATED ||= []).push('tpl_almanac'); // its place in _ORDER.json, as before

// ── FUNCTION_METRICS ×5 (owner 2026-10-14; REA_19): the three bars per
// function, the trait labels and gloss lines; the levels are computed by
// src/engine/functionMetrics.js from the chart, the words transcribed from the
// station into src/content/metrics.js. Code-mapped field by field. ──
const metrics = await import('../src/content/metrics.js');
for (const name of ['Body', 'Mind', 'Expression', 'Action', 'Order']) {
  const m = metrics.FUNCTION_METRICS[name];
  file('FUNCTION_METRICS', name, m?.function ?? name.toLowerCase(), name, {
    function: m?.function ?? null, gods: m?.gods ?? null, element_note: m?.element_note ?? null, bars: m?.bars ?? null,
  }, ['REA_19 Function Metrics', 'REA_02 §5f'], { scale: metrics.FUNCTION_METRIC_SCALE });
}

// _ORDER.json — seeder-owned structural manifest (REA_01 taxonomy order).
const orderFp = path.join(OUT, '_ORDER.json');
const orderNext = JSON.stringify(order, null, 2) + '\n';
if (CHECK) {
  if (!fs.existsSync(orderFp)) { console.log('MISSING  _ORDER.json (run --harvest once to restore)'); drift++; }
  else if (fs.readFileSync(orderFp, 'utf8') !== orderNext) { console.log('OWED     _ORDER.json (taxonomy order changed in code)'); drift++; }
  if (drift) { console.log(`✗ ${drift} transcription(s) owed between the station and live code (${count} files audited) — station is the editing surface; resolve by transcribing to src/content (or fixing an unintended station edit)`); process.exit(1); }
  console.log(`✓ station ↔ live code: every code-mapped field in sync across ${count} files (station-only fields not compared — station-owned)`);
} else {
  fs.writeFileSync(orderFp, orderNext, 'utf8');
  console.log(`⚠  harvest complete: ${count} templates rebuilt from live code in ${OUT} — review git diff before committing`);
}
