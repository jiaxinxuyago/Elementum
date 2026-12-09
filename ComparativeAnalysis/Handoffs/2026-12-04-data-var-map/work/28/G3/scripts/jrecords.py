# G3, the J list: the map records for the words jwords.mjs wrote into the station.
#   python3 jrecords.py <worktree>
# One new variable (code.almanacResolve.who) with its two page bindings, and the counts and notes of the six records
# that gained words. Run once: a second run changes nothing.
import json, sys, copy
W = sys.argv[1]
def load(p):
    raw = open(W + '/' + p, encoding='utf8').read(); d = json.loads(raw)
    assert json.dumps(d, ensure_ascii=False, indent=2) + '\n' == raw, p
    return d
def save(p, d): open(W + '/' + p, 'w', encoding='utf8').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
VP = 'Reading/Database/datamap/variables.json'; PP = 'Reading/Database/datamap/pages.json'
doc = load(VP); vs = doc['variables']; V = {r['id']: r for r in vs}
G3 = ' B26 G3 (9 December 2026), the J list: '
def bump(id, add, note, **more):
    r = V[id]
    if G3.strip() in r.get('notes', '') and note in r['notes']: return
    r['units'] += add; r['written'] += add
    for k, v in more.items():
        if v is None: r.pop(k, None)
        else: r[k] = v
    r['notes'] = (r.get('notes', '') + G3 + note).strip()
bump('code.AlmanacViews.also_touched', 3, 'the three words for the period that fill {when} (today, this month, this year), read from WHO in AlmanacViews.jsx by script, are in the station under candidates.also_touched.when. The pages read them from the content file.', forms=6)
bump('code.almanacResolve.ahead', 2, 'the two articles that fill {A} (A, An), read from almanacResolve.js by script, are in the station under candidates.ahead.article. The resolver reads them from the content file.', forms=5)
bump('code.AlmanacMonthB1.landHead', 1, 'the tail of the month tile label (aria_tail), read from AlmanacMonthB1.jsx by script, is in the station under candidates.land_head.aria_tail. The page reads it from the content file.', forms=4)
r = V['code.AlmanacViews.CODEX_NOTE']
if 'door' not in (r.get('members_beside_axis') or {}):
    bump('code.AlmanacViews.CODEX_NOTE', 3, 'the fifth door note (The Council, the ten gods, typed at the door of the day condition page) and the two words of the door itself (door.label, door.fallback), read from AlmanacDayB1.jsx and AlmanacViews.jsx by script, are in the station under candidates.almanac_note. The Almanac pages read them from the content file. The pair page and the Blueprint still type the door label.',
         members_beside_axis={'door': 'The words of the Codex door itself: its label and the note of a door whose entry has no note. The same for every entry.'},
         cells_with_no_line=[c for c in r['cells_with_no_line'] if c != 'The Council'], to_write=3, shown_as='CODEX_ENTRY × 8 (3 to write)',
         to_write_note='Left out: three entries no Almanac page names. Five are named here.',
         units_reason='Units 7: five of the eight Codex entries are named on an Almanac page (three can show on a day, two on a month, one on the year, one on the day condition page), and the two words of the door itself, which no entry keys (door.label, door.fallback).')
r = V['code.AlmanacViews.CUE']
if 'label' not in (r.get('members_beside_axis') or {}):
    bump('code.AlmanacViews.CUE', 3, 'the three frames of the label a screen reader reads on a stroke (label.part, label.bare, label.read), read from AlmanacViews.jsx and AlmanacYearB2.jsx by script, are in the station under candidates.cue.label. The Almanac pages read them from the content file.',
         members_beside_axis={'label': 'The frames of the label a screen reader reads on the stroke of a part of life: the part with its cue and weight, the cue and weight alone, and the words added when the stroke opens a page. The same for every state.'},
         units_reason='Units 7: one word a state (4), and the three frames of the stroke label, which no state keys (label.part, label.bare, label.read).')
r = V['code.yearSign.YEAR_ANIMAL']
if 'frame' not in (r.get('members_beside_axis') or {}):
    bump('code.yearSign.YEAR_ANIMAL', 3, 'the three frames around the animal (frame.year, frame.animal, frame.unwritten), read from yearResolve.js and AlmanacYearB2.jsx by script, are in the station under candidates.name.frame. The resolver and the year page read them from the content file.',
         members_beside_axis={'frame': 'The frames around the animal of a year: the name of the year, the title of the zodiac tile, and the line of a year whose reading is not written. The same for every animal.'},
         units_reason='Units 15: one name an animal (12), and the three frames around it, which no animal keys (frame.year, frame.animal, frame.unwritten).')
if 'code.almanacResolve.who' not in V:
    src = V['code.almanacResolve.landing_clause']; n = copy.deepcopy(src)
    n.update({'id': 'code.almanacResolve.who', 'name': 'Whose energy lands (The day\'s, The month\'s, The year\'s)', 'forms': 3, 'form_axis': 'PART', 'units': 3, 'written': 3,
              'source': {'kind': 'station', 'path': 'TEMPLATED/tpl_almanac.json', 'key': 'candidates.landing_period'},
              'notes': 'Three words, one a period: the {Period} of the landing clause (code.almanacResolve.landing_clause). B26 G3 (9 December 2026), the J list: found by the S4 check as words the map never counted. Read from almanacResolve.js (landing, who) by script, never retyped: 3 units, each a form (day, month, year), in TEMPLATED/tpl_almanac.json candidates.landing_period, a key of its own beside units. The resolver reads them from the content file, so no code copy is left and the words are not locked.',
              'proof': 'almanacResolve.js landing(): the frame of landing_clause takes {Period} from the word of the page\'s period. AlmanacViews.jsx Workings and LandingCard print the clause.',
              'proposed_by': 'G3'})
    for k in ('lock_base', 'engine_keys', 'aliases'): n.pop(k, None)
    vs.insert(vs.index(src) + 1, n)
save(VP, doc)
pg = load(PP); done = 0
for p in pg['pages']:
    for f in p.get('fields', []):
        vars_ = f.get('vars') or []
        if any(x.get('var') == 'code.almanacResolve.landing_clause' for x in vars_) and not any(x.get('var') == 'code.almanacResolve.who' for x in vars_):
            i = [x.get('var') for x in vars_].index('code.almanacResolve.landing_clause')
            vars_.insert(i + 1, {'var': 'code.almanacResolve.who', 'type': 'text.template', 'axis': 'TEMPLATED', 'count': 1, 'flags': [], 'when': 'slot: whose energy lands, by the period of the page'}); done += 1
save(PP, pg)
print('records done, page fields bound:', done)
