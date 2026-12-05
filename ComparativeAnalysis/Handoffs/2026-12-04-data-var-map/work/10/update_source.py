#!/usr/bin/env python3
# Work 10 · the source of the data variable map, brought in step with the eight small fixes of 4 December
# (F1, F2, F6, F7, F8, F9, F14, the owner's rulings Q2, Q9, Q10, Q11, Q12, Q16 in BACKLOG.md).
#
#   python3 update_source.py <worktree>         the worktree is required (no default since b3: the old default was
#                                               another builder's tree)
#
# It edits Reading/Database/datamap/{pages,variables,obsolete,axes}.json and nothing else. Every target is found by
# its id. Every value is set, none is added to, so a second run changes nothing (it prints "0 changes").
# It stops with a message, and writes nothing, when a target is missing or holds a text it does not know.
# The map describes the new design (the design pass on), so it takes the new words. elementum.life is not described here.
#
# What changes, by fix:
#   F1  profile.chart            the note says the foot line opens the Codex
#   F2  profile                  the location reads "Not set" with no place picked (a label, and the field's note)
#   F6  almanac.year.unwritten   a NEW page: a year with no reading. almanac.year no longer answers to it (its signal),
#                                the nine variables it draws list it, and the sentence "meets the older year layout"
#                                is corrected wherever the map says it (the axis JIAZI, 17 variables, 32 fields).
#                                The six obsolete rows of the older year layouts say they are no longer reached.
#   F7  profile.hour.result      the clock window is the title and the field of the animal name leaves the page. The runner
#                                chips read by sign and clock. The two code variables' proof and notes
#   F8  upgrade.sheet, upgrade.welcome, guidance.mentor    the labels without the Energy Manual and the Elemental Draw
#   F9  guidance.mentor          the Self-Report labels go, the context field's note, the four parked rows' reason
#   F14 guidance.blueprint.season and five Life Chapters pages    Seek becomes Grow, Ease becomes Release
# Batch 3 (5 December), in the same run:
#   F1  codex.hub, codex.entry, profile.chart   the notes say where the Codex's Back goes (no label or field changes)
#   F6  almanac.year.unwritten   its signal says the page shows only for a year with no reading, and what a failed model shows
#   F9  legacy.selfreport        its reason says the screen's two lines no longer name the Mentor (they are not fields of the map)
import json, os, sys, copy

if len(sys.argv) != 2: sys.exit('usage: python3 update_source.py <worktree>   (no default)')
ROOT = os.path.abspath(sys.argv[1])
D = os.path.join(ROOT, 'Reading/Database/datamap')
def load(n): return json.load(open(os.path.join(D, n + '.json'), encoding='utf-8'))
RAW = {n: open(os.path.join(D, n + '.json'), encoding='utf-8').read() for n in ('pages', 'variables', 'obsolete', 'axes')}
P, V, O, A = (json.loads(RAW[n]) for n in ('pages', 'variables', 'obsolete', 'axes'))
PAGE = {p['id']: p for p in P['pages']}
VAR = {v['id']: v for v in V['variables']}
OBS = {o['id']: o for o in O['obsolete']}
AX = {a['id']: a for a in A['axes']}
problems = []
def need(d, k, what):
    if k not in d: problems.append(f'{what}: no {k}'); return None
    return d[k]

# set a text: `old` becomes `new`. Already `new` is fine. Anything else is a problem.
def swap(holder, key, old, new, where):   # `old` is one text or a tuple of texts it may replace
    cur = holder.get(key)
    if cur == new: return
    if cur not in (old if isinstance(old, tuple) else (old,)): problems.append(f'{where}: holds a text this script does not know: {str(cur)[:90]!r}'); return
    holder[key] = new
# replace a part of a text. The part already replaced is fine.
def part(holder, key, old, new, where):
    cur = holder.get(key) or ''
    if new in cur and old not in cur: return
    if old not in cur: problems.append(f'{where}: the words to replace are not there: {old[:70]!r}'); return
    holder[key] = cur.replace(old, new)
# a list of labels: swap, drop or add one by its text
def lab_swap(page, old, new):
    L = PAGE[page]['fixed']['labels']
    if new in L and old not in L: return
    if old not in L: problems.append(f'{page}: no label {old[:60]!r}'); return
    L[L.index(old)] = new
def lab_drop(page, old):
    L = PAGE[page]['fixed']['labels']
    if old in L: L.remove(old)
def lab_add(page, new, after=None):
    L = PAGE[page]['fixed']['labels']
    if new in L: return
    L.insert(L.index(after) + 1 if after in L else len(L), new)
def field(page, name, new_name=None):   # by its name, or by the name this script gives it
    for f in PAGE[page]['fields']:
        if f['field'] == name or (new_name and f['field'] == new_name): return f
    problems.append(f'{page}: no field {name!r}'); return {}

for pid in ('profile', 'profile.chart', 'profile.hour.result', 'upgrade.sheet', 'upgrade.welcome', 'guidance.mentor', 'guidance.blueprint.season',
            'guidance.chapters.board', 'guidance.chapters.chapter', 'guidance.chapters.decade', 'guidance.chapters.sections', 'guidance.chapters.years',
            'almanac.year', 'almanac.year.energy.open', 'almanac.year.zodiac.open'):
    if pid not in PAGE: problems.append(f'pages.json: no page {pid}')
if problems: print('Nothing written.'); [print('  ' + p) for p in problems]; sys.exit(1)

# ── F1 ──────────────────────────────────────────────────────────────────────────────────────────────────────────
CHART_B1 = "The seven seats: GOD_POSITION 70. The page is the index of the seats. Their full readings are not opened from here. The foot line What's a pillar? opens the Codex at its entry What is BaZi? (ReadingPillarChartCard.jsx:118, App.jsx openCodexAt)."
swap(PAGE['profile.chart'], 'note',
     ('The seven seats: GOD_POSITION 70. The page is the index of the seats. Their full readings are not opened from here.', CHART_B1),
     CHART_B1 + " The Codex's Back returns to this page.",   # batch 3
     'profile.chart note')
# batch 3: where the Codex's own Back goes
CODEX_OLD = 'Every string of the Codex is code text in CodexScreen.jsx, with no station file (ruling 12, NOT_IN_STATION). The entries do not vary with the chart. Only the line "In your chart" does.'
for pid in ('codex.hub', 'codex.entry'):
    if pid not in PAGE: problems.append(f'pages.json: no page {pid}'); continue
    swap(PAGE[pid], 'note', CODEX_OLD, CODEX_OLD + ' Its Back returns to the screen that opened it, and to the reading that opened it (Life Chapters, Stars, the Blueprint). A Codex opened by its address goes back to Guidance (App.jsx codexBack).', f'{pid} note')

# ── F2 ──────────────────────────────────────────────────────────────────────────────────────────────────────────
swap(field('profile', 'Birth data: location'), 'note',
     'The reader’s own data, shown once. The city the reader picked. It reads Beijing when none was picked (line 53).',
     'The reader’s own data, shown once. The city the reader picked. It reads Not set when none was picked (line 53), beside the notice that the location is not confirmed.',
     'profile · Birth data: location')
lab_add('profile', 'Not set', after='Location')

# ── F7 ──────────────────────────────────────────────────────────────────────────────────────────────────────────
# Ruling Q1 A of the director (4 December): the clock window is the title for all twelve hours and the small line is
# dropped. So the field of the animal name leaves the page, and the clock window field is the title.
lab_drop('profile.hour.result', 'The {Animal} Hour')
lab_swap('profile.hour.result', 'also resonant · {branch} {Animal}', 'also resonant · {branch} {clock window}')
HR = PAGE['profile.hour.result']
HR['fields'] = [f for f in HR['fields'] if f['field'] != 'Found hour: name']
f = field('profile.hour.result', 'Found hour: clock window')
swap(f, 'sel', 'div.el-shell > div.el-frame > div~16/400 > div~13/400', 'div.el-shell > div.el-frame > div~16/400 > div~26/400', 'profile.hour.result · Found hour: clock window sel')
swap(f, 'note', '', 'The title of the result, under the branch character (ChartResonanceScreen.jsx:148). No animal names the hour of the reader (ruling Q9 of 4 December), so the line `The {Animal} Hour` and the small clock line under it are not drawn.',
     'profile.hour.result · Found hour: clock window note')
swap(field('profile.hour.result', 'Runner chips'), 'note', '×2: the second and third best hours.',
     '×2: the second and third best hours, each by its branch character and its clock window.', 'profile.hour.result · Runner chips')
v = VAR.get('code.ChartResonanceScreen.HOURS') or problems.append('variables.json: no code.ChartResonanceScreen.HOURS') or {}
swap(v, 'proof',
     'ChartResonanceScreen.jsx:21 to 34 HOURS holds twelve rows: branch, animal, window, and the tags the answers score. The result page prints top.br (:146), `The {top.animal} Hour` (:148) and top.win (:150). The runner chips print h.br and h.animal (:161).',
     'ChartResonanceScreen.jsx:21 to 34 HOURS holds twelve rows: branch, animal, window, and the tags the answers score. The result page prints top.br (:146) and top.win as its title (:148). The runner chips print h.br and h.win (:161). The animal column is printed only where the design pass is off (:148, :150 and :161).',
     'code.ChartResonanceScreen.HOURS proof')
swap(v, 'notes',
     'Three parts a branch hour: the character, the animal name, the clock window. 36 units. The animal names repeat code.yearSign.YEAR_ANIMAL, here as the names of the twelve double-hours.',
     'Three parts a branch hour: the character, the animal name, the clock window. 36 units. The animal names repeat code.yearSign.YEAR_ANIMAL, here as the names of the twelve double-hours. The new design does not print the animal (ruling Q9 of 4 December): the hour reads by its character and its clock window. The twelve names stay in the table for the older version.',
     'code.ChartResonanceScreen.HOURS notes')
v = VAR.get('code.ChartResonanceScreen.result_templates') or problems.append('variables.json: no code.ChartResonanceScreen.result_templates') or {}
swap(v, 'proof',
     'ChartResonanceScreen.jsx:161 `also resonant · {branch} {animal}` (two chips) and :165 `Add this hour to my chart {(~)} →`, where (~) shows unless the outcome is high.',
     'ChartResonanceScreen.jsx:161 `also resonant · {branch} {clock window}` (two chips) and :165 `Add this hour to my chart {(~)} →`, where (~) shows unless the outcome is high.',
     'code.ChartResonanceScreen.result_templates proof')
swap(v, 'notes', 'Slots: the branch character and animal of a runner hour. The mark (~) by the outcome.',
     'Slots: the branch character and clock window of a runner hour. The mark (~) by the outcome.', 'code.ChartResonanceScreen.result_templates notes')

# ── F8 ──────────────────────────────────────────────────────────────────────────────────────────────────────────
lab_swap('upgrade.sheet', 'Energy Manual, full readings, Codex, unlimited Draw', 'Full readings and the Codex')
lab_drop('upgrade.sheet', 'Your Energy Manual: 5-domain living document')
lab_drop('upgrade.sheet', 'Unlimited Elemental Draw')
lab_drop('upgrade.welcome', 'Energy Manual: your 5-domain living document')
lab_swap('guidance.mentor', '✓ Full chart · ✓ Energy Manual', '✓ Full chart')
lab_swap('guidance.mentor', "I've read your chart and your Manual. I know what the chart says. Tell me what's actually ",
         "I've read your chart. I know what the chart says. Tell me what's actually on your mind.")

# ── F9 ──────────────────────────────────────────────────────────────────────────────────────────────────────────
lab_drop('guidance.mentor', "I've read your chart, your Manual, and your Self-Report. I know where you actually are right now, not just what the chart says. Tell me what's on your mind.")
lab_drop('guidance.mentor', '✓ Self-Report')
swap(PAGE['guidance.mentor'], 'note',
     'A utility page. Every string on it is fixed. What varies is the conversation, which is typed by the reader and written by the model, and the context sent with each message. The consent card and the context row still name the Energy Manual, which has no door in the new design.',
     'A utility page. Every string on it is fixed. What varies is the conversation, which is typed by the reader and written by the model, and the context sent with each message. The greeting and the context row name the chart alone: the Energy Manual has no door in the new design (ruling Q10 of 4 December) and the Self-Report is not read (ruling Q11).',
     'guidance.mentor note')
part(field('guidance.mentor', 'Mentor context (sent to the model, never drawn)'), 'note',
     ', and, for a reader who owns a Self-Report, the composed report (line 162, parked by ruling GD14, ruling 22).',
     '. The Self-Report is not sent: the keys selfReport (line 139) and composedReport (line 162) are left out of the context (ruling Q11 of 4 December).',
     'guidance.mentor · Mentor context')
SR_OLD = 'A reader who owns a Self-Report still has it sent to the Mentor (consultantPayload.js:162, ruling 22).'
SR_NEW = 'The new design no longer sends a Self-Report to the Mentor (ruling Q11 of 4 December, consultantPayload.js:139 and 162).'
for oid in ('tpl_self_report · chapter_element', 'tpl_self_report · domain_element', 'tpl_self_report · catalyst_close'):
    o = OBS.get(oid)
    if o is None: problems.append(f'obsolete.json: no {oid}'); continue
    part(o, 'why', SR_OLD, SR_NEW, f'{oid} why')
o = OBS.get('legacy.selfreport') or problems.append('obsolete.json: no legacy.selfreport') or {}
part(o, 'why', 'A reader who owns one still has it sent to the Mentor (consultantPayload.js:162).',
     'The new design no longer sends it to the Mentor (ruling Q11 of 4 December, consultantPayload.js:139 and 162).', 'legacy.selfreport why')
SRW_B1 = 'Parked by owner ruling GD14: the Self-Report has no door in the new design and its code stays (rulings 11 and 22). The new design no longer sends it to the Mentor (ruling Q11 of 4 December, consultantPayload.js:139 and 162).'
if o.get('why') == SRW_B1 or o.get('why', '').startswith(SRW_B1 + ' '):   # batch 3
    swap(o, 'why', SRW_B1, SRW_B1 + ' Its screen no longer says it does: the two lines of the purchase step that named the Mentor leave it out (PurchaseGate, SelfReportScreen.jsx).', 'legacy.selfreport why (batch 3)')

# ── F14 ─────────────────────────────────────────────────────────────────────────────────────────────────────────
f = field('guidance.blueprint.season', 'Seek and Ease: ink dots', 'Grow and Release: ink dots')
if f:
    f['field'] = 'Grow and Release: ink dots'
    part(f, 'note', 'the energies the chart grows under "Seek" and the ones it releases under "Ease", as ink dots.',
         'the energies the chart grows under "Grow" and the ones it releases under "Release", as ink dots.', 'guidance.blueprint.season · Grow and Release')
lab_swap('guidance.blueprint.season', 'Seek', 'Grow')
lab_swap('guidance.blueprint.season', 'Ease', 'Release')
part(PAGE['guidance.blueprint.season'], 'note', 'the Seek and Ease marks close the page before it', 'the Grow and Release marks close the page before it', 'guidance.blueprint.season note')
for pid in ('guidance.chapters.board', 'guidance.chapters.chapter', 'guidance.chapters.decade', 'guidance.chapters.sections', 'guidance.chapters.years'):
    lab_swap(pid, 'Seek', 'Grow')

# ── F6 ──────────────────────────────────────────────────────────────────────────────────────────────────────────
NEW_ID = 'almanac.year.unwritten'
# the sentence that is no longer true, wherever the map says it
OLD_S = 'Until each is written a Seeker or Advisor who picks that year meets the older year layout.'
NEW_S = 'Until each is written a reader who picks that year meets the page that says its reading is being written (almanac.year.unwritten).'
def walk(o):
    n = 0
    if isinstance(o, dict):
        for k, x in o.items():
            if isinstance(x, str):
                if OLD_S in x: o[k] = x.replace(OLD_S, NEW_S); n += 1
            else: n += walk(x)
    elif isinstance(o, list):
        for i, x in enumerate(o):
            if isinstance(x, str):
                if OLD_S in x: o[i] = x.replace(OLD_S, NEW_S); n += 1
            else: n += walk(x)
    return n
swapped = walk(P) + walk(V) + walk(A) + walk(O)

Y = PAGE['almanac.year']
Y['signal']['test'] = {'visible': 'main.al.yc', 'absent': ['main.al.yc .lf', 'main.al.yc .yc-unwritten']}
Y['signal']['how'] = 'route app-year. `main.al.yc` holds `div.yc-tile` and no `.alp-host` (page state null in AlmanacYearB2.jsx). A year with no reading holds `section.yc-unwritten` and is the page almanac.year.unwritten.'
part(Y, 'note', 'A year with no written reading falls back to the older layout (ruling 24, obsolete_pages_4.json).',
     'A year with no written reading opens the page almanac.year.unwritten in this layout (ruling Q12 of 4 December). The older layouts are no longer reached.', 'almanac.year note')

def take(page, name):
    for f in PAGE[page]['fields']:
        if f['field'] == name: return copy.deepcopy(f)
    problems.append(f'{page}: no field {name!r} to copy'); return None
def made(src_page, src_name, name, sel, note):
    f = take(src_page, src_name)
    if f is None: return None
    f['field'] = name; f['sel'] = sel; f['note'] = note; f['from'] = 'free'; f['locked_for'] = []; f['singleton'] = False
    return f
fields = [
    made('almanac.year', 'Year switch: year names', 'Year switch: year names', 'div.el-frame > main.al.yc > div.yr-switch > b~17/600',
         '×3 tabs, as on almanac.year. The picked year stays lit.'),
    made('almanac.year.zodiac.open', 'Painting of the year', 'Painting of the year', 'main.al.yc > section.alp.paper.yc-unwritten > div.alp-sec > img.paper-art.yc-art',
         'The painting a written year opens its zodiac reading on: useArtSrc(sectionArt yearsign `{element}_{animal}`, sectionArt year `{element}`), AlmanacYearB2.jsx:100.'),
    made('almanac.year.zodiac.open', 'Dates of the year', 'Dates of the year', 'section.alp.paper.yc-unwritten > div.alp-sec > span.paper-ey',
         'From periodOf(year) of the picked date: the year runs from one 立春 to the next.'),
    made('almanac.year.zodiac.open', 'Headline: year name', 'Headline: year name', 'section.alp.paper.yc-unwritten > div.alp-sec > h1.paper-h',
         '`The {element} {animal} year`, from the stem and the branch of the year (yearBare, at the foot of AlmanacYearB2.jsx). The animal is the sign of the year, never of the reader.'),
    made('almanac.year.energy.open', 'Ink dot of the year element', 'Ink dot of the year element', 'section.alp.paper.yc-unwritten > div.alp-sec > span.yc-pfn > span.al-dot.al-inkdot',
         'Dot, AlmanacViews.jsx:65: the ink dot of the element with its mark on it.'),
    made('almanac.year.energy.open', 'Function line', 'Function line', 'section.alp.paper.yc-unwritten > div.alp-sec > span.yc-pfn',
         '`{element} is your {function}`, from the model of the year (m.energy). Left out if the model fails.'),
]
if not problems:
    page = {
        'id': NEW_ID,
        'name': 'The Almanac, year: a year with no reading yet',
        'area': 'almanac',
        'kind': 'utility',
        'component': 'AlmanacYearB2',
        'file': 'src/components/dashboard/almanac/AlmanacYearB2.jsx',
        'reach': "__goto('app-year') and a year on the switch that has no written reading. With the clock of 4 December 2026 every offered year is written. From 4 February 2027 the year before (the Fire Horse year, lived) has none, and from 1 July 2027 the year after (the Earth Monkey year)",
        'tiers': ['free', 'seeker', 'advisor'],
        'from_code': True,
        'signal': {'route': 'app-year', 'screen': None, 'reader': None, 'selector': 'main.al.yc .yc-unwritten', 'text': 'The reading for the {Element} {Animal} year is being written.',
                   'test': {'visible': 'main.al.yc .yc-unwritten'},
                   'how': 'route app-year. `main.al.yc` holds `section.alp.paper.yc-unwritten` (YearUnwritten, at the foot of AlmanacYearB2.jsx), drawn only when resolveYear gives no reading for the picked year. When reading the year or its model fails, the page holds the Back row alone, as the other Almanac pages do (AlmanacYearB2.jsx:101).'},
        'fields': fields,
        'fixed': {'labels': ['Almanac · Year', 'The year after', 'The year before', 'This year', 'Seeker', 'from 1 July', 'The reading for the {Element} {Animal} year is being written.'],
                  'icons': ['jny-ico-chev-l', 'jny-ico-lock'], 'images': ['/backgrounds/bg-energymap-02-corner-quartet.png'], 'marks': []},
        'note': 'Ruling Q12 of 4 December: a year with no reading opens in the new layout, on the year the reader picked, with its name, dates and sign and one line in place of the reading. The line names the year, so it is true on each of the three tabs. Read from code and from a walk with the clock set to 1 March 2027 and 1 August 2027 (work/10). No singleton on this page: the dev bar shows every field (ruling 36).',
    }
    ids = [p['id'] for p in P['pages']]
    if NEW_ID in ids: P['pages'][ids.index(NEW_ID)] = page
    else: P['pages'].insert(ids.index('almanac.year') + 1, page)
    for f in fields:
        for e in f['vars']:
            v = VAR.get(e['var'])
            if v is None: problems.append(f'variables.json: no {e["var"]}'); continue
            L = v.setdefault('pages', [])
            if NEW_ID not in L: L.insert(L.index('almanac.year') + 1 if 'almanac.year' in L else len(L), NEW_ID)

# the sentence of the relation is typed in one more place of the same file
v = VAR.get('tpl_relation_row · pattern') or {}
al = (v.get('source') or {}).get('also')
if al is None: problems.append('tpl_relation_row · pattern: no source.also')
else:
    new = 'components/dashboard/almanac/AlmanacYearB2.jsx:171, 216 and 345'
    hit = [i for i, x in enumerate(al) if x.startswith('components/dashboard/almanac/AlmanacYearB2.jsx:')]
    if len(hit) == 1: al[hit[0]] = new
    else: problems.append('tpl_relation_row · pattern: source.also does not hold one entry for AlmanacYearB2.jsx')

# the six rows of the older year layouts
FB_OLD = 'AlmanacYearB2.jsx:101 draws this older layout (Fallback, AlmanacYearB1) when the picked year has no reading or the model fails. With the clock of today every year the switch offers has a reading, so no reader meets it. From 4 February 2027 the year before (the Fire Horse year in its lived form) and the year after (the Earth Monkey year) have none, and a Seeker or Advisor who picks one lands here. AlmanacYearB1 keeps its own switch state, so it opens on this year in the older layout. Picking the empty year again inside it falls through to AlmanacYearOld (line 530).'
FB_NEW = 'No longer reached (ruling Q12 of 4 December). Until then AlmanacYearB2.jsx:101 drew this older layout (Fallback, AlmanacYearB1) when the picked year had no reading or the model failed, and it opened on this year, not on the year picked. A year with no reading now opens the page almanac.year.unwritten in the new layout. AlmanacYearB1 stays in AlmanacViews.jsx with no caller, to be deleted on release.'
for oid in ('almanac.year.fallback.page', 'almanac.year.fallback.yr-sec', 'almanac.year.fallback.yr-close', 'almanac.year.fallback.lock', 'almanac.year.fallback.behind'):
    o = OBS.get(oid)
    if o is None: problems.append(f'obsolete.json: no {oid}'); continue
    part(o, 'why', FB_OLD, FB_NEW, f'{oid} why')
    if 'replaced_by' in o and o['replaced_by'] == 'almanac.year and its three readings (AlmanacYearB2.jsx)': o['replaced_by'] = 'almanac.year and its three readings, and almanac.year.unwritten for a year with no reading (AlmanacYearB2.jsx)'
o = OBS.get('almanac.year.old') or problems.append('obsolete.json: no almanac.year.old') or {}
part(o, 'why', 'With the design switch on it shows only as the last fallback: AlmanacYearB1 (line 530) hands over to it when the picked year has no reading.',
     'With the design switch on it is no longer reached (ruling Q12 of 4 December): AlmanacYearB1, which handed over to it (line 530), has no caller.', 'almanac.year.old why')
if o.get('for_the_owner') == 'Reached only through two fallbacks in a row. Listed for reference.': o['for_the_owner'] = 'Not reached where the design switch is on. It is the year page of elementum.life until the release. Listed for reference.'

if problems:
    print('Nothing written.'); [print('  ' + p) for p in problems]; sys.exit(1)
changed = 0
for n, d in (('pages', P), ('variables', V), ('obsolete', O), ('axes', A)):
    out = json.dumps(d, ensure_ascii=False, indent=2) + '\n'
    if out != RAW[n]:
        open(os.path.join(D, n + '.json'), 'w', encoding='utf-8').write(out); changed += 1
        print(f'wrote {n}.json')
print(f'{changed} changes' if changed else '0 changes')
