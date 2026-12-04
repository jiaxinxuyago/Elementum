#!/usr/bin/env python3
# Work 7 (B1) · bring the source of the data variable map up to date with the station as the recount finds it
# on 2026-12-04, about 22:00 UTC. Run from the repo root:  python3 ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/7/update_source.py
# It edits Reading/Database/datamap/variables.json (part 1, B1) and pages.json (part 2, B6) and nothing else.
# It can be run again: every value is set, none is added to.
#
# What the recount found (node Elementum_App/tools/qa-data-var-map.mjs): five variables behind the station.
# What each new key is read by, and whether a chart reaches it, is proven by work/7/reach_new_keys.mjs
# (51,000 charts: births 1940 to 2010 and 2011 to 2024, Life Chapters, the Blueprint and the Domains pages as read on 2026-12-04).
#
#   variable                                  the station gained                          read by
#   tpl_chapters · ENERGY · chapter           10 keys chapter.day.{side}.coming.early     chaptersResolve.js:154 (a reader under sixteen, the Home Chapter ahead)
#   tpl_chapters · ENERGY · year              38 keys year.{state}.early and .b.early     chaptersResolve.js:202 (a reader under sixteen)
#   tpl_chapters · TEMPLATED · land           1 key land.year.frame.year.early.b          chaptersResolve.js:197 (the second year card on one landing)
#   tpl_chapters · TEMPLATED · ground         4 keys ground.{relation}.{side}.c           chaptersResolve.js:170 (the third use of one ground line on a page)
#   tpl_depth · TEMPLATED · bond.none_hard    1 key bond.none_hard.nohour                 nothing: stored and unread (ENG-Q3)
# A sixth is corrected though its count agrees: tpl_domains · domain_note holds 10 lines and one of them
# (ahead.Love) is reached by no chart, so its units are 9 and one line is out of reach.
#
# Before it writes, the script counts the station again and stops if a family no longer holds what is written below,
# so it cannot put a stale number into the source.
import json, re, sys, os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../../..'))
VP = os.path.join(ROOT, 'Reading/Database/datamap/variables.json')
ST = os.path.join(ROOT, 'Reading/Database/templates/by_axis/json/TEMPLATED/')
REACH = os.path.join(os.path.dirname(__file__), 'reach_new_keys.json')
RUN = 'work/7/reach_new_keys.mjs, 51,000 charts, 2026-12-04'

def units(file):
    return json.load(open(ST + file + '.json', encoding='utf-8'))['candidates']['units']
CH = units('tpl_chapters'); DE = units('tpl_depth')
DOM = json.load(open(ST + 'tpl_domains.json', encoding='utf-8'))['candidates']['domain_note']
drawn = json.load(open(REACH, encoding='utf-8'))['drawn']
def fam(u, rx):
    return [k for k in u if re.search(rx, k)]
def reach(keys):
    return sum(1 for k in keys if k in drawn)

chapter = fam(CH, r'^ENERGY \w+ · chapter\.')
year = fam(CH, r'^ENERGY \w+ · year\.')
land = fam(CH, r' · land\.')
ground = fam(CH, r' · ground\.')
none_hard = fam(DE, r' · bond\.none_hard(\.|$)')
note_lines = sum(len(v) for v in DOM.values())
note_reached = sum(1 for k in drawn if k.startswith('domain_note.'))

# the station as this script expects it: (lines held, lines a chart reaches)
EXPECT = {
    'chapter': (len(chapter), reach(chapter), 110, 110),
    'year': (len(year), reach(year), 76, 68),
    'land': (len(land), reach(land), 67, 61),
    'ground': (len(ground), reach(ground), 44, 43),
    'bond.none_hard': (len(none_hard), reach(none_hard), 2, 1),
    'domain_note': (note_lines, note_reached, 10, 9),
}
bad = [f'{k}: the station holds {a} and a chart reaches {b}, this script was written for {c} and {d}' for k, (a, b, c, d) in EXPECT.items() if (a, b) != (c, d)]
if bad:
    print('Nothing written. The station or the reach run has changed since this script was written:')
    for b in bad: print('  ' + b)
    print('Run node work/7/reach_new_keys.mjs again, read the code that reads the new keys, and bring the numbers below in step.')
    sys.exit(1)

EDITS = {
    'tpl_chapters · ENERGY · chapter': {
        'forms': 4, 'form_axis': 'TENSE', 'alternates': 1, 'units': 110, 'written': 110, 'station_units': 110,
        'units_reason': 'Units 110, not 160: the Year Gate is never coming and the Hour Gate is never lived (100 lines in the three tenses), and the child form of a coming line is written for the Home Chapter alone (10 lines).',
        'notes': 'Units 110, not 160: the Year Gate is never coming and the Hour Gate is never lived (100 lines in the three tenses). The fourth form is the child line chapter.day.{side}.coming.early, written on 2026-12-04 for the ten cells of the Home Chapter: a reader under sixteen reads it for the Home Chapter ahead (components/reading/chaptersResolve.js:154). Recount of 2026-12-04: 110 of 110 lines met.',
        'engine': f'Engine: 110 of 110 written units drawn ({RUN})',
    },
    'tpl_chapters · ENERGY · year': {
        'forms': 2, 'form_axis': 'TENSE', 'alternates': 2, 'units': 68, 'written': 68, 'written_unreachable': 8, 'station_units': 76,
        'units_reason': None,
        'notes': 'Two forms: the year line, and its child form .early for a reader under sixteen, written on 2026-12-04 (components/reading/chaptersResolve.js:202). The second year of a pair reads the b line, in both forms. The station also writes mind.even and order.even in every form and alternate (8 lines), which the engine never reaches. Key shapes: FAMILY×5.ENERGY_STATE×7 19, with .b 19, with .early 19, with .b.early 19. Recount of 2026-12-04: 68 of 76 lines met.',
        'engine': f'Engine: 68 of 76 written units drawn ({RUN})',
    },
    'tpl_chapters · TEMPLATED · land': {
        'forms': 3, 'form_axis': 'TENSE', 'alternates': 2, 'units': 61, 'written': 61, 'written_unreachable': 6, 'station_units': 67,
        'units_reason': 'Units as counted: 61 met of 67 written. Three moments: 24 base lines, 18 early lines for a reader under sixteen and 12 late lines. b versions: 8 base, 4 late and 1 early.',
        'notes': 'Units as counted: 61 met of 67 written. Three moments: 24 base lines, 18 early lines for a reader under sixteen and 12 late lines. b versions: 8 base, 4 late and 1 early (land.year.frame.year.early.b, written on 2026-12-04: the second year card on one landing reads it, components/reading/chaptersResolve.js:197). Six punish alternates (b and late.b) were not met in 51,000 charts.',
        'engine': f'Engine: 61 of 67 written units drawn ({RUN})',
    },
    'tpl_chapters · TEMPLATED · ground': {
        'forms': 2, 'form_axis': 'TENSE', 'alternates': 3, 'units': 43, 'written': 43, 'written_unreachable': 1, 'station_units': 44,
        'units_reason': 'Units 43 of 44 written. Two moments (the line and its lived form) in an a and a b version are 40 lines, and four cells have a c version for a third use on one page. ground.matches.grow.lived.b was not met in 51,000 charts.',
        'notes': 'Units 43 of 44 written. Two moments (the line and its lived form) in an a and a b version are 40 lines. A ground line read a second time on a page reads its b version and a third time its c version where one is written (components/reading/chaptersResolve.js:170). Four c lines were written on 2026-12-04: feeds.release, matches.release, presses.grow and resists.grow, each met. ground.matches.grow.lived.b was not met in 51,000 charts. The axis ALTERNATE lists a and b only.',
        'engine': f'Engine: 43 of 44 written units drawn ({RUN})',
    },
    'tpl_depth · TEMPLATED · bond.none_hard': {
        'forms': 1, 'alternates': 1, 'units': 1, 'written': 1, 'written_unreachable': 1, 'station_units': 2,
        'units_reason': None,
        'notes': 'One line, drawn when no clash, punishment or harm sits between the gates (components/reading/depthResolve.js:336). The station also holds bond.none_hard.nohour since 2026-12-04, a version for a reader with no birth hour. No code builds its key: it is stored and unread (ENG-Q3), so it is counted as out of reach and not as a unit.',
        'engine': f'Engine: 1 of 2 written units drawn ({RUN})',
    },
    'tpl_domains · domain_note': {
        'forms': 3, 'form_axis': 'PART', 'alternates': 1, 'units': 9, 'written': 9, 'written_unreachable': 1, 'station_units': 10,
        'units_reason': 'Units 9 of 10 written: one line for what lies ahead for seven parts of life, and two lines for Love by the age of the reader (before 35, from 35). The ahead line of Love is written and no chart reaches it.',
        'notes': 'Units 9 of 10 written: one line for what lies ahead for seven parts of life, and two lines for Love by the age of the reader (before 35, from 35). The ahead line of Love is written and no chart reaches it as the resolver stands (0 of 51,000 charts). Written on 2026-12-04, after the map was counted (the final check, finding 1). The code reads these lines first and falls back to the sentences of code.domainsResolve.notes (components/reading/domainsResolve.js:182 to 189).',
        'engine': f'Engine: 9 of 10 written units drawn ({RUN})',
    },
}

raw = open(VP, encoding='utf-8').read()
V = json.loads(raw)
by_id = {v['id']: v for v in V['variables']}
changed = []
for vid, edit in EDITS.items():
    v = by_id[vid]
    before = json.dumps(v, ensure_ascii=False, sort_keys=True)
    out = {}
    # the keys keep their order. A new key goes in after the key it belongs beside.
    for k, val in v.items():
        if k == 'units_reason' and 'units_reason' in edit and edit['units_reason'] is None: continue
        out[k] = edit[k] if k in edit and edit[k] is not None else val
        if k == 'units' and edit.get('units_reason') and 'units_reason' not in v: out['units_reason'] = edit['units_reason']
        if k == 'written' and 'written_unreachable' in edit and 'written_unreachable' not in v: out['written_unreachable'] = edit['written_unreachable']
    for k in ('station_units', 'engine'):
        if k in edit and k not in out: out[k] = edit[k]
    prod = out['count'] * out['forms'] * out['alternates']
    assert (out['units'] == prod) == ('units_reason' not in out), vid
    assert out['status'] == 'live' and out['written'] == out['units'], vid
    v.clear(); v.update(out)
    if json.dumps(v, ensure_ascii=False, sort_keys=True) != before: changed.append(vid)
new = json.dumps(V, ensure_ascii=False, indent=2) + ('\n' if raw.endswith('\n') else '')
if new != raw: open(VP, 'w', encoding='utf-8').write(new)
print(f'{len(changed)} variables changed' + (': ' + ', '.join(changed) if changed else ' (the source already holds these values)'))
for vid in EDITS:
    v = by_id[vid]
    print(f"  {vid}: forms {v['forms']}, alternates {v['alternates']}, units {v['units']}, written {v['written']}, out of reach {v.get('written_unreachable', 0)}")

# ---------------------------------------------------------------------------------------------------------------
# Part 2 (B6) · two small corrections to pages.json, from the final check, finding 8.
#   a. The eight pages guidance.chapters.* named DepthViews.jsx as their file. That file holds the host,
#      ChaptersPage. The cards are drawn by ChaptersPaper in ChaptersViews.jsx: the page now names that file and
#      component, and its note names the host.
#   b. The welcome screen gained three interface labels on 2026-12-04 for a reader with a chart and no account
#      (APP-ANON): "Open Your Reading", "Have an account?", "Start a new chart". They join the fixed labels of
#      firstrun.welcome, each beside the label it stands in for.
PP = os.path.join(ROOT, 'Reading/Database/datamap/pages.json')
SRC = os.path.join(ROOT, 'Elementum_App/src/components/')
views = open(SRC + 'journey/ChaptersViews.jsx', encoding='utf-8').read()
welcome = open(SRC + 'onboarding/WelcomeScreen.jsx', encoding='utf-8').read()
assert 'export function ChaptersPaper(' in views, 'ChaptersViews.jsx no longer exports ChaptersPaper'
LABELS = [('Open Your Reading', 'Discover Yours'), ('Have an account?', 'Already mapped?'), ('Start a new chart', 'Continue as {email}')]
for new_label, _ in LABELS: assert new_label in welcome, f'WelcomeScreen.jsx no longer holds "{new_label}"'
HOST = 'The host is ChaptersPage in DepthViews.jsx. The cards are drawn by ChaptersPaper in ChaptersViews.jsx, the file named here.'
rawp = open(PP, encoding='utf-8').read()
P = json.loads(rawp)
done = []
for i, p in enumerate(P['pages']):
    before = json.dumps(p, ensure_ascii=False)
    if p['id'].startswith('guidance.chapters.'):
        p['component'] = 'ChaptersPaper'
        p['file'] = 'src/components/journey/ChaptersViews.jsx'
        note = p.get('note', '')
        if HOST not in note:
            note = (note + ' ' + HOST).strip()
            out = {}
            for k, v in p.items():   # the note sits after the tiers, as on the other pages
                if k == 'note': continue
                out[k] = v
                if k == 'tiers': out['note'] = note
            p.clear(); p.update(out)
    if p['id'] == 'firstrun.welcome':
        labels = p['fixed']['labels']
        for new_label, after in LABELS:
            if new_label not in labels: labels.insert(labels.index(after) + 1, new_label)
    if json.dumps(p, ensure_ascii=False) != before: done.append(p['id'])
newp = json.dumps(P, ensure_ascii=False, indent=2) + ('\n' if rawp.endswith('\n') else '')
if newp != rawp: open(PP, 'w', encoding='utf-8').write(newp)
print(f'{len(done)} pages changed' + (': ' + ', '.join(done) if done else ' (the source already holds these values)'))
