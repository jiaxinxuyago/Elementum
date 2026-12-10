# B26 G2: the switch of positions.js, journeyData.js and domainsResolve.js redone so that every line keeps its number
# (the map cites code lines of these files, and its recount warns when a cited line moves). Each word's line now
# holds its loader call, and the helpers are function declarations at the end of the file. No word is typed.
#   python3 edit_keep_lines.py <worktree root>      (reads main's file from git 29903c08, writes the worktree's)
import re, subprocess, sys
ROOT = sys.argv[1]; BASE = '29903c08'
def main_text(rel): return subprocess.run(['git', '-C', ROOT, 'show', f'{BASE}:{rel}'], capture_output=True, text=True, check=True).stdout
def one(lines, i, old, new):
    assert lines[i-1].count(old) == 1, (i, old[:50], lines[i-1][:120])
    lines[i-1] = lines[i-1].replace(old, new)
def whole(lines, i, starts, new):
    assert lines[i-1].startswith(starts), (i, starts, lines[i-1][:100])
    lines[i-1] = new
def finish(rel, lines, n_main, tail):
    assert len(lines) == n_main, (rel, len(lines), n_main)
    open(f'{ROOT}/{rel}', 'w', encoding='utf8').write('\n'.join(lines) + '\n' + tail)

# ───────────────────────── journeyData.js ─────────────────────────
rel = 'Elementum_App/src/components/journey/journeyData.js'
L = main_text(rel).rstrip('\n').split('\n'); N = len(L)
whole(L, 22, "import { DM_POOLS }", "import { unit } from '../../content/readingContentLoader.js';")
whole(L, 29, "export const EL_NAME", "export const EL_NAME = { metal: el('metal'), earth: el('earth'), wood: el('wood'), water: el('water'), fire: el('fire') };")
whole(L, 30, "export const EL_HZ", "export const EL_HZ = { metal: han('metal'), earth: han('earth'), wood: han('wood'), water: han('water'), fire: han('fire') };")
whole(L, 39, "export const FAMILY_FN", "export const FAMILY_FN = { self: fnWord('body'), resource: fnWord('mind'), output: fnWord('expression'), wealth: fnWord('action'), officer: fnWord('order') };")
whole(L, 124, "export const CONDITION =", "export const CONDITION = { concentrated: unit('CONDITION.term', 'Overfueled'), balanced: unit('CONDITION.term', 'Balanced'), open: unit('CONDITION.term', 'Underfueled') };")
whole(L, 125, "export const APPROACH =", "export const APPROACH = { concentrated: unit('REMEDY.term', 'Channel'), balanced: null, open: unit('REMEDY.term', 'Refill') };")
assert L[127] == "export const DEFLINE = {"
for i, c in ((129, 'Overfueled'), (130, 'Balanced'), (131, 'Underfueled')): whole(L, i, f"  {c}: '", f"  {c}: unit('CONDITION.defline', '{c}'),")
assert L[131].startswith("  Channel: '") and L[132].startswith("  Refill: '")   # the two remedy lines stay: REMEDY.defline is retired in the map
# CONDITION_READING, lines 146 to 228: each word's line names its unit
assert L[145] == "export const CONDITION_READING = {" and L[227] == "};"
cond = part = None; k = 0; words = 0
for i in range(147, 228):
    s = L[i-1]
    m = re.match(r"^  (Overfueled|Underfueled|Balanced): \{$", s)
    if m: cond = m.group(1); continue
    m = re.match(r"^    (mech|gifts|costs|scenes): \[$", s)
    if m: part = m.group(1); k = 0; continue
    if s in ("    ],", "  },") or s == "    status: 'ruled',": continue
    if re.match(r"^      \['.*', '.*'\],$", s) and part == 'scenes': k += 1; L[i-1] = f"      [cr('{cond}', 'scenes.{k}.1'), cr('{cond}', 'scenes.{k}.2')],"; words += 2; continue
    if re.match(r"^      '.*',$", s) and part in ('mech', 'gifts', 'costs'): k += 1; L[i-1] = f"      cr('{cond}', '{part}.{k}'),"; words += 1; continue
    m = re.match(r"^    (verb|helps|grow|release): (null|'.*'),$", s)
    if m:
        if m.group(2) != 'null': L[i-1] = f"    {m.group(1)}: cr('{cond}', '{m.group(1)}'),"; words += 1
        continue
    raise SystemExit(f'CONDITION_READING line {i} not understood: {s[:80]}')
assert words == 55, words
# the adjective lists, lines 244 to 257
for start, var in ((244, 'GOD.adj_catalyst'), (251, 'GOD.adj_friction')):
    assert L[start-1].startswith('export const ADJ_') and L[start+5] == '};'
    gods = 0
    for i in range(start+1, start+6):
        L[i-1], n = re.subn(r"'([^']+)': \['[^']*', '[^']*', '[^']*'\]", lambda m: f"'{m.group(1)}': adj('{var}', '{m.group(1)}')", L[i-1]); gods += n
    assert gods == 10, gods
whole(L, 260, "const W_CORE = '", "const W_CORE = sheet('core');")
whole(L, 263, "const W_CAT = '", "const W_CAT = sheet('cat');")
whole(L, 264, "const W_FRIC = '", "const W_FRIC = sheet('fric');")
assert L[267] == "function condGlossaryBody(cond) {" and L[274] == "}"
L[268:274] = [
    "  // the definition line of the condition, then its remedy clause: the frames cond and cond_balanced of the word sheet",
    "  const appr = cond === 'Overfueled' ? APPR_LINE.Channel",
    "    : cond === 'Underfueled' ? APPR_LINE.Refill",
    "      : null;",
    "  if (!appr) return sheet('cond_balanced', { defline: DEFLINE[cond], balanced_line: FOLD_VERDICT.Balanced });",
    "  return sheet('cond', { defline: DEFLINE[cond], remedy: appr.verb.toLowerCase(), tail: appr.tail });",
]
one(L, 280, "label: 'Grow'", "label: pill('grow', 'word')")
one(L, 281, "label: 'Release'", "label: pill('release', 'word')")
assert L[285] == "export const FOLD_VERDICT = {"
for i, c in ((287, 'Overfueled'), (288, 'Balanced'), (289, 'Underfueled')): whole(L, i, f"  {c}: '", f"  {c}: unit('CONDITION.fold_verdict', '{c}'),")
assert L[297] == "export const APPR_LINE = {"
for i, c in ((299, 'Channel'), (300, 'Refill')): whole(L, i, f"  {c}: {{ verb: '{c}', tail: '", f"  {c}: {{ verb: unit('REMEDY.term', '{c}'), tail: unit('CONDITION.appr_tail', '{c}') }},")
one(L, 510, "label: 'Release'", "label: pill('release', 'word')")
one(L, 511, "label: 'Grow'", "label: pill('grow', 'word')")
one(L, 512, "label: 'Grow'", "label: pill('grow', 'word')")
one(L, 658, "mechTitle: r.isCore ? 'The energy that is you' : `Why ${r.name} is your ${fnLabel}`,", "mechTitle: r.isCore ? frame('code.journeyData.mechTitle', 'core') : frame('code.journeyData.mechTitle', 'other', { element: r.name, function: fnLabel }),")
for i, w in ((853, 'release'), (854, 'grow'), (859, 'release'), (860, 'grow')):
    one(L, i, "verdict: '%s it.'" % w.capitalize(), "verdict: `${pill('%s', 'button')}.`" % w)
whole(L, 949, "const REL_HEAD_FALLBACK = {", "const REL_HEAD_FALLBACK = { own: relHead('body'), feeds: relHead('mind'), tames: relHead('order'), you_feed: relHead('expression'), you_tame: relHead('action') };")
whole(L, 1053, "  const pool = DM_POOLS[m.stem] || {};", "  const pool = { gifts: dmPool(m.stem, 'gifts'), shadows: dmPool(m.stem, 'shadows') }; // (no energy_faces: STEM.energy_faces is retired in the map)")
finish(rel, L, N, """
// ── the content file (B26, 9 December 2026) ────────────────────────
// The words of the map's live variables in this file are read from the one content file through the loader
// (src/content/readingContentLoader.js). Each table keeps its place and its lines: where a word was typed, its line
// now names the unit. The keys stay here (owner Q35), and the tables the map retired stay as they were typed. The
// helpers are function declarations, so the tables above can call them while the module loads.
function el(key) { return unit('code.archetypeSchema.ELEMENTS', key); }
function han(key) { return unit('code.journeyData.EL_HZ', key); }
function fnWord(key) { return unit('code.k2.K2_FUNCTIONS', key); }
function cr(condition, form) { return unit('CONDITION.reading', condition, form); }
// a list the station writes as items 1, 2, 3 …: its items in order
function adj(variable, god) { const out = []; for (let i = 1; ; i++) { const w = unit(variable, god, String(i)); if (w == null) return out; out.push(w); } }
// a line of a TEMPLATED family (its member is `one`), its fill-ins filled
function frame(variable, form, values) { return unit(variable, 'one', form, '-', values ? { values } : undefined); }
function sheet(form, values) { return frame('code.journeyData.words_sheet', form, values); }
// the role word of an energy (Grow, Release, Keep), alone (word) and on a button
function pill(role, form) { return unit('code.MergedViews.pillOf', role, form); }
// the plain head of a relation, by the function the energy runs (the station keys it by FAMILY)
function relHead(fn) { return unit('code.journeyData.REL_HEAD_FALLBACK', fn); }
// The Day Master pools (STEM.gifts, STEM.shadows): seven faces a stem, in the station's order, the same for all ten
// stems (REA_02 §5h): the door (the function) of each, Body and Mind doubled, their second face the big one (a
// gift's wide, a shadow's excess). The door and the face are keys of the code. The phrase and the line are the station's.
function dmPool(stem, kind) {
  const doors = ['body', 'body', 'mind', 'mind', 'expression', 'action', 'order'];
  return doors.map((door, i) => ({
    phrase: unit(`STEM.${kind}`, stem, `${i + 1}.phrase`), door,
    face: doors[i - 1] === door ? (kind === 'shadows' ? 'excess' : 'wide') : 'echo',
    desc: unit(`STEM.${kind}`, stem, `${i + 1}.desc`),
  })).filter((x) => x.phrase != null);
}
""")

# ───────────────────────── positions.js ─────────────────────────
rel = 'Elementum_App/src/content/positions.js'
L = main_text(rel).rstrip('\n').split('\n'); N = len(L)
whole(L, 8, "// Station truth:", "// Station truth: by_axis/json/POSITION/*.json. B26: the words of the live")
whole(L, 9, "// deliberate transcription", "// variables are read from the content file (the note at the end of the file).")
assert L[10] == ''
L[10] = "import { unit } from './readingContentLoader.js';"
whole(L, 12, "export const GATES = {", "export const GATES = { year: gate('year', 'name'), month: gate('month', 'name'), day: gate('day', 'name'), hour: gate('hour', 'name') };")
assert L[17] == "export const CHAPTERS = {"
whole(L, 19, "  year: 'The Early Chapter'", "  year: gate('year', 'chapter'), month: gate('month', 'chapter'),")
whole(L, 20, "  day: 'The Home Chapter'", "  day: gate('day', 'chapter'), hour: gate('hour', 'chapter'),")
whole(L, 32, "export const DOMAIN_TAXONOMY = [", "export const DOMAIN_TAXONOMY = ['Wealth', 'Health', 'Career', 'Love', 'Family', 'Social', 'Mind', 'Growth'].map(domainName);")
n = 0
for i in range(38, 45):
    L[i-1], k = re.subn(r"\{ id: '(\w+)', gate: '(\w+)', kind: '(\w+)', zh: '[^']+' \},", lambda m: f"{{ id: '{m.group(1)}', gate: '{m.group(2)}', kind: '{m.group(3)}', zh: slotZh('{m.group(1)}') }},", L[i-1]); n += k
assert n == 7
assert L[46] == "export const positionTerm = (persona, slot) =>"
whole(L, 48, "  `${persona} ${slot.kind", "  unit('POSITION.term', `${godOfPersona(persona)}_${slot.id}`);")
whole(L, 49, "export const positionZh", "export const positionZh = (godHz, slot) => unit('POSITION.term_zh', `${godId(godHz)}_${slot.id}`);")
cur = None; d = 0
for i in range(57, N + 1):
    m = re.match(r"^  (\w+_(?:year|month|day|hour)_(?:stem|branch)): \{$", L[i-1])
    if m: cur = m.group(1)
    if re.match(r"^    domains: \[[^\]]*\],$", L[i-1]): L[i-1] = f"    domains: domainsOf('{cur}'),"; d += 1
assert d == 70
finish(rel, L, N, """
// ── the content file (B26, 9 December 2026) ────────────────────────
// The words of the map's live variables in this file are read from the one content file through the loader: the
// gate and chapter names (code.positions.GATES), the eight domain names (code.positions.DOMAIN_TAXONOMY), the seven
// seat names (POSITION.slot_zh), the 70 seat terms (POSITION.term, POSITION.term_zh) and the domains of each seat
// (POSITION.domains). Each keeps its line above. The keys stay here (owner Q35). The other fields of
// POSITION_READINGS are tables the map retired (obsolete.json): they stay as they were typed. The helpers are
// function declarations, so the tables above can call them while the module loads.
function gate(key, form) { return unit('code.positions.GATES', key, form); }
// a domain key printed in the station's word for it (today the same word)
function domainName(key) { return unit('code.positions.DOMAIN_TAXONOMY', key); }
// the seat's Chinese name is written in each of the ten POSITION files of its seat, the same word in all ten: read from the first
function slotZh(id) { return unit('POSITION.slot_zh', id, 'bijian'); }
// the parts of life a seat rules: two or three, in the station's order
function domainsOf(id) { return [1, 2, 3].map((i) => unit('POSITION.domains', id, String(i))).filter((d) => d != null); }
// The callers name the god of a seat by its Chinese name (positionZh) or by its persona name (positionTerm), as
// before: both are turned into the god's key.
function godId(zh) { return { 比肩: 'bijian', 劫财: 'jiecai', 食神: 'shishen', 伤官: 'shangguan', 偏财: 'piancai', 正财: 'zhengcai', 七杀: 'qisha', 正官: 'zhengguan', 偏印: 'pianyin', 正印: 'zhengyin' }[zh]; }
function godOfPersona(persona) { return godId(['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印'].find((zh) => unit('GOD.persona_name', zh) === persona)); }
""")

# ───────────────────────── domainsResolve.js ─────────────────────────
rel = 'Elementum_App/src/components/reading/domainsResolve.js'
L = main_text(rel).rstrip('\n').split('\n'); N = len(L)
whole(L, 18, "// the labels built here do (Q8). Pure:", "// the labels built here do (Q8). Pure. B26 (9 December 2026): the words come from the one content file, by station")
whole(L, 19, "// function feeds the app", "// key (stationUnits.js) and through the loader. The `content` argument stays for the callers and is not read.")
assert L[20] == '' and L[28] == ''
L[20] = "import { unit as words } from '../../content/readingContentLoader.js';"
L[28] = "import { stationWords, seatDomain } from './stationUnits.js';"
whole(L, 45, "export const GATE_SPAN = {", "export const GATE_SPAN = Object.fromEntries(GATE_ORDER.map((g) => [g, words('code.positions.GATES', g, 'age_span')]));")
whole(L, 50, "const OWN = {", "const OWN = Object.fromEntries(['Wealth', 'Family', 'Career', 'Social', 'Mind', 'Growth', 'Health', 'Love'].map((d) => [d, words('code.domainsResolve.OWN', d)]));")
whole(L, 86, " * @param content ", " * @param content    not read since B26 (the words come from the content file)")
whole(L, 97, "  const S = content?.seats", "  // a seat's lines for a part of life, and a line of tpl_domains, each read from the content file by its station key")
whole(L, 98, "  const unit = (p, d) =>", "  const unit = (p, d) => seatDomain(p.id, d); const tpl = (key) => stationWords(`TEMPLATED tpl_domains · ${key}`);")
one(L, 109, "!!content?.waiting?.[d];", "!!tpl(`domain_waiting.${d}`);")
whole(L, 121, "      const pc = content?.patterns", "      const body = stationWords(`TG_PATTERN ${tp.key} · domain_lines.${d}`);")
whole(L, 122, "      const body = pc?.readings", "      const fusedLine = fused ? stationWords(`TG_PATTERN ${tp.key} · fused_line`) : null;")
whole(L, 123, "      if (body) pattern = {", "      if (body) pattern = { key: tp.key, src: `TG_PATTERN ${tp.key} · domain_lines.${d}${fusedLine ? ' + fused_line' : ''}`, text: fusedLine ? `${body} ${fusedLine}` : body };")
one(L, 126, "waiting ? (content?.waiting?.[d] || content?.unruled?.[d] || null) : (content?.unruled?.[d] || null);", "waiting ? (tpl(`domain_waiting.${d}`) || tpl(`domain_unruled.${d}`) || null) : (tpl(`domain_unruled.${d}`) || null);")
whole(L, 135, "    const decText = (l, tense) =>", "    const decText = (l, tense) => stationWords(`GOD ${GOD_ID[l.god]} · decade_lines.${d}.${l.pole}.${tense}`) || null;")
whole(L, 154, "      const g = content?.gaps", "      const g = tpl(`domain_gaps.${d}.${curGate}`);")
whole(L, 183, "    const N = content?.notes", "    const built = (form) => words('code.domainsResolve.notes', 'one', form, '-', { values: { own: OWN[d] } }); // the note the code built before the keys")
whole(L, 184, "    const aheadNote = (fallback)", "    const aheadNote = (form) => tpl(`domain_note.ahead.${d}`) || built(form);")
whole(L, 185, "    if (!laterSeat && seats.length && age < 48", "    if (!laterSeat && seats.length && age < 48 && !(hourUnknown && HOUR_DOMAINS.has(d))) notes.push(aheadNote('later_none'));")
whole(L, 186, "    if (d === 'Love') notes.push(", "    if (d === 'Love') notes.push(tpl(`domain_note.love.${age < 35 ? 'before35' : 'from35'}`) || built(age < 35 ? 'love_before35' : 'love_from35'));")
whole(L, 187, "    else if (!future.length && !notes.length && seats.length)", "    else if (!future.length && !notes.length && seats.length) notes.push(aheadNote(age >= 48 ? 'all_open' : 'later_none'));")
whole(L, 188, "    if (hourUnknown && HOUR_DOMAINS.has(d)) notes.push(", "    if (hourUnknown && HOUR_DOMAINS.has(d)) notes.push(built(seats.length ? 'hour_with_seats' : 'hour_no_seat'));")
one(L, 193, "(waiting ? content?.waitingHeadline?.[d] || null : seats.length ? null : content?.unruledHeadline?.[d] || null),", "(waiting ? tpl(`domain_waiting_headline.${d}`) || null : seats.length ? null : tpl(`domain_unruled_headline.${d}`) || null),")
assert not any('content?.' in x for x in L)
finish(rel, L, N, "")

# ───────────────────────── depthResolve.js and chaptersResolve.js: the lines past the ones already kept ─────────────────────────
for rel, pairs in (
  ('Elementum_App/src/components/reading/depthResolve.js', [("""export function resolveDomainView(page, chart, content, opts = {}) {
  // (the words come from the content file: `content` stays for the callers and is not read)
  const c = context(chart, opts); const { age, birthYear, nowYear, luck, cur } = c; const d = page.domain;
  const SM = (form, values) => one('code.depthResolve.seat_meta', form, values); const DI = 'code.depthResolve.domain_intro';
""", """export function resolveDomainView(page, chart, content, opts = {}) {
  const c = context(chart, opts); const { age, birthYear, nowYear, luck, cur } = c; const d = page.domain;
  const SM = (form, values) => one('code.depthResolve.seat_meta', form, values); const DI = 'code.depthResolve.domain_intro'; // (`content` stays for the callers and is not read: the words come from the content file)
""")]),
  ('Elementum_App/src/components/reading/chaptersResolve.js', [("""  // the claim: the chapter, then the energy it carries and the decade, each where the reader has one
  const claim = words(""", """  const claim = words(""")]),
):
    s = open(f'{ROOT}/{rel}', encoding='utf8').read()
    for a, b in pairs:
        if a in s: s = s.replace(a, b)
    open(f'{ROOT}/{rel}', 'w', encoding='utf8').write(s)
    n_main = main_text(rel).count('\n'); assert s.count('\n') == n_main, (rel, s.count('\n'), n_main)

# every line of each file at its number: the lines that differ from main, and the tail
for rel in ('Elementum_App/src/components/journey/journeyData.js', 'Elementum_App/src/content/positions.js', 'Elementum_App/src/components/reading/domainsResolve.js', 'Elementum_App/src/components/reading/depthResolve.js', 'Elementum_App/src/components/reading/chaptersResolve.js'):
    a = main_text(rel).rstrip('\n').split('\n'); b = open(f'{ROOT}/{rel}', encoding='utf8').read().rstrip('\n').split('\n')
    changed = sum(1 for i in range(len(a)) if a[i] != b[i])
    print(f'{rel.split("/")[-1]}: {len(a)} lines on main, the same {len(a)} first lines here, {changed} of them changed in place, {len(b) - len(a)} lines added at the end')
