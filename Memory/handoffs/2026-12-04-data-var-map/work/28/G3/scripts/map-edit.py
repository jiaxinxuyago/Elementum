# G3: the records of the batch's own variables in Reading/Database/datamap/variables.json.
#   python3 map-edit.py <worktree>
# For each variable: the code places in G3's files leave source.also (the app reads the content file there now).
# A place where the engine keeps a name as a key (owner Q35) goes to engine_keys, with its line of today.
# When no code place is left, source.also and lock_base go (the lock comes off by itself). Run once: a second run changes nothing.
import json, re, sys, io
W = sys.argv[1]; P = W + '/Reading/Database/datamap/variables.json'; SRC = W + '/Elementum_App/src/'
raw = open(P, encoding='utf8').read(); doc = json.loads(raw); V = {r['id']: r for r in doc['variables']}
MINE = re.compile(r'^(components/dashboard/almanac/|engine/almanac/|engine/calculator\.js)')
Q35 = 'A key of the engine, never printed from here. By owner Q35 it stays in code.'
def line_of(file, needle, nth=1):
    n = 0
    for i, l in enumerate(open(SRC + file, encoding='utf8').read().split('\n'), 1):
        if needle in l:
            n += 1
            if n == nth: return i
    raise SystemExit('not found: %s in %s' % (needle, file))
def key(file, needle, name, why, nth=1): return '%s:%d %s (%s)' % (file, line_of(file, needle, nth), name, why)
NOTE = ' B26 G3 (9 December 2026): %s'
def edit(id, keys=(), note='', move_all=None, rekey=()):
    r = V[id]; also = r['source'].get('also', [])
    kept = [x for x in also if not MINE.match(x)]
    if move_all: kept = [x for x in kept if not move_all.match(x)]
    ek = list(r.get('engine_keys', []))
    for old_prefix, new in rekey:   # an engine key whose line moved
        hit = [i for i, x in enumerate(ek) if x.startswith(old_prefix)]
        assert len(hit) == 1, (id, old_prefix, hit)
        ek[hit[0]] = new + ek[hit[0]][ek[hit[0]].index(' ('):] if isinstance(new, str) and ' (' not in new else new
    for k in keys:
        if k.split(' ')[0] not in [x.split(' ')[0] for x in ek]: ek.append(k)
    if ek: r['engine_keys'] = ek
    if kept: r['source']['also'] = kept
    else:
        r['source'].pop('also', None); r.pop('lock_base', None)
    n = NOTE % note
    if n.strip() not in r.get('notes', ''): r['notes'] = (r.get('notes', '') + n).strip()
    return len(also) - len(kept), bool(kept)
A = 'components/dashboard/almanac/'; E = 'engine/almanac/'
out = {}
out['code.almanacResolve.LIFT_WORD'] = edit('code.almanacResolve.LIFT_WORD',
    keys=[key(A + 'almanacResolve.js', 'const LIFT_STEP', 'LIFT_STEP', 'the five members of the LIFT axis in the order of the lift: the address of each word in the content file. A key of the resolver, never printed from here. By owner Q35 it stays in code.')],
    note='almanacResolve.js reads the word from the content file (liftWord). Its list LIFT_STEP holds the five members as keys. Life Chapters still reads its own copy.')
out['code.almanacResolve.landing_clause'] = edit('code.almanacResolve.landing_clause', note='almanacResolve.js reads the frame from the content file and fills it. No code copy is left, so the lock is off.')
out['code.almanacResolve.ahead'] = edit('code.almanacResolve.ahead', note='almanacResolve.js reads the three frames from the content file and fills them. No code copy is left, so the lock is off.')
out['code.chaptersResolve.LAND_VERB'] = edit('code.chaptersResolve.LAND_VERB', note='almanacResolve.js reads the verb from the content file and sets its first letter small (landVerb). Life Chapters still reads its own copy.')
BK = 'the type branchBonds gives a bond. A key of the engine: the year page prints the station word found by it (almanacWords.js bondWord). By owner Q35 it stays in code.'
out['code.almanac.BOND_KIND'] = edit('code.almanac.BOND_KIND', move_all=re.compile(r'^engine/depth/chartDepth\.js:'),
    keys=[key('engine/depth/chartDepth.js', "type: '%s'" % t, t, BK) for t in ['六合', '六冲', '六害', '刑', '自刑', '三合', '半合']]
       + [key(E + 'index.js', "type: '伏吟'", '伏吟', 'the type of the bond the Almanac engine writes for the exact return of a pillar. A key of the engine: the year page prints the station word found by it (almanacWords.js bondWord). By owner Q35 it stays in code.')],
    rekey=[('engine/almanac/index.js:41 ', '%sindex.js:%d BOND_KIND' % (E, line_of(E + 'index.js', 'const BOND_KIND'))),
           ('engine/almanac/index.js:188 ', '%sindex.js:%d 六合' % (E, line_of(E + 'index.js', "b.type === '六合'"))),
           ('engine/almanac/index.js:223 ', '%sindex.js:%d 伏吟' % (E, line_of(E + 'index.js', "lead.type === '伏吟'")))],
    note='the year page prints the classical name through the content file (yearResolve.js, almanacWords.js bondWord: the kind and the engine name are the address). The names in the engine are keys only (engine_keys). No code copy is left, so the lock is off.')
out['code.almanac.RARITY'] = edit('code.almanac.RARITY', note='engine/almanac/index.js builds RARITY and RARITY_EXACT from the content file (the lead kinds stay in the engine as keys, RARITY_LEADS). No code copy is left, so the lock is off.')
out['code.positions.GATES'] = edit('code.positions.GATES', note='engine/almanac/index.js builds GATE_LIFE (the form life) from the content file. The other code places still hold their copies.')
FN = 'the five function names by family. The engine keys a function by its name (the station key of a unit, the push code). A key of the engine: the Almanac prints the station word found by it (almanacWords.js fnWord). By owner Q35 it stays in code.'
out['code.k2.K2_FUNCTIONS'] = edit('code.k2.K2_FUNCTIONS', keys=[key(E + 'index.js', 'const FN_OF_FAMILY', 'FN_OF_FAMILY', FN)], note='the Almanac pages print a function name through the content file (almanacWords.js fnWord). The engine keeps the name as its key (engine_keys).')
out['code.positions.DOMAIN_TAXONOMY'] = edit('code.positions.DOMAIN_TAXONOMY', keys=[key(E + 'index.js', 'export const DOMAINS', 'DOMAINS', 'the eight parts of life in the engine. The engine keys a part by its name (the weights, the ruling domains, the station key of a unit). A key of the engine: the Almanac prints the station word found by it (almanacWords.js domainWord). By owner Q35 it stays in code.')], note='the Almanac pages print the name of a part of life through the content file (almanacWords.js domainWord). The engine keeps the name as its key (engine_keys).')
out['code.yearSign.YEAR_ANIMAL'] = edit('code.yearSign.YEAR_ANIMAL', keys=[key(E + 'yearSign.js', 'export const YEAR_ANIMAL_KEY', 'YEAR_ANIMAL_KEY', 'the member of the ANIMAL axis for each year branch: the address of the word in the content file, and the name the painting of the year is filed under. ' + Q35)], note='engine/almanac/yearSign.js builds YEAR_ANIMAL (the word a page prints) from the content file, by YEAR_ANIMAL_KEY. AlmanacViews.jsx holds no copy any more. No code copy is left, so the lock is off.')
RX = 'the name the engine gives a reaction. A key of the engine (REACTION_ID turns it into the id): the year page prints the station word found by the id (almanacWords.js reactionWord). By owner Q35 it stays in code.'
rx_keys = [key(E + 'yearReactions.js', 'const TABLE = [', 'TABLE', 'the rows of the reaction table, each with the name the engine gives it, lines 40 to 48. ' + RX)]
for ln, nm in [(40, '食神制杀'), (41, '官杀混杂'), (42, '财生官杀'), (43, '伤官见官'), (44, '枭神夺食'), (45, '伤官配印'), (46, '比劫夺财'), (47, '财坏印'), (48, '比劫夺财'), (64, '羊刃驾杀'), (70, '比劫帮身')]:
    l = open(SRC + E + 'yearReactions.js', encoding='utf8').read().split('\n')[ln - 1]; assert nm in l, (ln, nm)
    rx_keys.append('%syearReactions.js:%d %s (%s)' % (E, ln, nm, RX))
out['code.yearReactions.REACTION_ID'] = edit('code.yearReactions.REACTION_ID', keys=rx_keys, note='the year page prints the classical name through the content file (yearResolve.js, almanacWords.js reactionWord: the id is the address). The names in the engine are keys only (engine_keys). No code copy is left, so the lock is off.')
out['code.heluo.GRID'] = edit('code.heluo.GRID', note='engine/almanac/heluo.js keeps the King Wen numbers and reads each name from the content file (hexName). yearReactions.js WORLD keeps the numbers of the entered years. No code copy is left, so the lock is off.')
out['code.archetypeSchema.ELEMENTS'] = edit('code.archetypeSchema.ELEMENTS', keys=[key('engine/calculator.js', 'export const STEM_ELEM', 'STEM_ELEM', 'the element of each stem. The engine keys an element by its name (the chart, the mix, the colours). A key of the engine: the Almanac prints the station word found by it (almanacWords.js elWord). By owner Q35 it stays in code.')], note='the Almanac pages print an element name through the content file (almanacWords.js elWord). The engine keeps the name as its key (engine_keys).')
out['code.AlmanacViews.CODEX_NOTE'] = edit('code.AlmanacViews.CODEX_NOTE', note='the Almanac pages read the note from the content file (almanacWords.js codexNote). The pair page still holds its copy.')
for id in ['code.AlmanacViews.energy_row', 'code.AlmanacViews.also_touched', 'code.AlmanacViews.season_month_line', 'code.AlmanacDayB1.condition_head', 'code.AlmanacDayB1.void_line', 'code.AlmanacMonthB1.landHead', 'code.AlmanacYearB2.lock_whole_year']:
    out[id] = edit(id, note='the Almanac pages read the words from the content file (almanacWords.js). No code copy is left, so the lock is off.')
out['code.AlmanacViews.CUE'] = edit('code.AlmanacViews.CUE', note='the Almanac pages read the four words from the content file (almanacWords.js CUE). A domain page still holds its copy.')
out['code.MetricBars.stand_words'] = edit('code.MetricBars.stand_words', note='the day page reads the words from the content file (almanacWords.js standWord). The energy page and the pair page still hold their copies.')
out['tpl_relation_row · pattern'] = edit('tpl_relation_row · pattern', note='the year page reads the sentence from the content file (almanacWords.js relationRow). The other screens still hold their copies.')
text = json.dumps(doc, ensure_ascii=False, indent=2) + ('\n' if raw.endswith('\n') else '')
# keep the file's own formatting: only write when the round trip of the untouched file is the same
assert json.dumps(json.loads(raw), ensure_ascii=False, indent=2) + ('\n' if raw.endswith('\n') else '') == raw, 'the file is not formatted as JSON.stringify(doc, null, 2): edit by another way'
open(P, 'w', encoding='utf8').write(text)
for k, (n, locked) in out.items(): print('%-45s places out of source.also: %2d   lock: %s' % (k, n, 'stays (other files hold copies)' if locked else 'OFF'))
