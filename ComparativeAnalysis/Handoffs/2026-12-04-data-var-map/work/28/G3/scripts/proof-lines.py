# G3: the `proof` sentences of seven of the batch's records named code lines that moved or constants that are gone
# (the recount warned). They are brought in step with the code of the batch. python3 proof-lines.py <worktree>
import json, sys, re
W = sys.argv[1]; P = W + '/Reading/Database/datamap/variables.json'; SRC = W + '/Elementum_App/src/'
raw = open(P, encoding='utf8').read(); d = json.loads(raw); V = {r['id']: r for r in d['variables']}
def L(f, needle):
    for i, l in enumerate(open(SRC + f, encoding='utf8').read().split('\n'), 1):
        if needle in l: return i
    raise SystemExit('not found ' + needle)
def sub(id, a, b):
    r = V[id]
    if b in r['proof']: return
    assert a in r['proof'], (id, a, r['proof']); r['proof'] = r['proof'].replace(a, b)
E = 'engine/almanac/'; A = 'components/dashboard/almanac/'
sub('code.archetypeSchema.ELEMENTS', 'engine/almanac/index.js:28 ELEMENTS', 'engine/almanac/index.js:%d ELEMENTS' % L(E + 'index.js', 'export const ELEMENTS'))
sub('code.positions.DOMAIN_TAXONOMY', 'engine/almanac/index.js:29 DOMAINS', 'engine/almanac/index.js:%d DOMAINS' % L(E + 'index.js', 'export const DOMAINS'))
V['code.almanac.RARITY']['proof'] = 'engine/almanac/index.js:%d RARITY is built from the content file: a phrase for each lead of a day (11), a month (7) and a year (7). RARITY_EXACT reads 2 more for an exact pillar repeat. readPeriod picks one. Workings prints it beside "Where it lands" (AlmanacViews.jsx).' % L(E + 'index.js', 'export const RARITY')
V['code.AlmanacViews.CODEX_NOTE']['proof'] = 'almanacWords.js:%d CODEX_ENTRY names the Codex entry of each key a door opens, and codexNote reads its note from the content file. Behind (AlmanacViews.jsx) prints the one for the key the page hands it: a Void day gives voidbranch, a period with a landing gives clashescombos, any other gives fiveelements (AlmanacDayB1.jsx, AlmanacMonthB1.jsx). The year door opens luckcycles, the door of the day condition page tengods.' % L(A + 'almanacWords.js', 'const CODEX_ENTRY')
V['code.yearSign.YEAR_ANIMAL']['proof'] = 'engine/almanac/yearSign.js:%d YEAR_ANIMAL holds the word of each year branch, read from the content file by YEAR_ANIMAL_KEY (the line above). AlmanacViews.jsx hands both to the year page in its kit. AlmanacYearB2.jsx prints `The zodiac · the {S.animal}`.' % L(E + 'yearSign.js', 'export const YEAR_ANIMAL =')
sub('code.AlmanacViews.CUE', 'AlmanacViews.jsx:174 CUE = { quiet, open, tested, mixed }.', 'almanacWords.js:%d CUE holds the four words (quiet, open, tested, mixed), read from the content file.' % L(A + 'almanacWords.js', 'export const CUE'))
V['code.heluo.GRID']['proof'] = 'heluo.js:%d GRID holds the 64 King Wen numbers, eight trigrams by eight (TRI), and hexName reads the name of each from the content file. yearSign.js passes h.hex.zh to the page, and yearReactions.js:%d WORLD holds the number of the world sign of each entered year, 9 of the 64. AlmanacYearB2.jsx prints the name in the sign box.' % (L(E + 'heluo.js', 'const GRID = {'), L(E + 'yearReactions.js', 'const WORLD = {'))
assert json.dumps(json.loads(raw), ensure_ascii=False, indent=2) + '\n' == raw
open(P, 'w', encoding='utf8').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n'); print('proof sentences in step')
