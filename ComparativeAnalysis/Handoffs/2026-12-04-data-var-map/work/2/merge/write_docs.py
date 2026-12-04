#!/usr/bin/env python3
"""Phase 2M · the three documents, made from the map: FLAGS.md, FOUND_ON_THE_WAY.md, SUMMARY.md.
The lists and totals come from work/2/datamap by script. The judgement calls and the found rows are hand-written data
(merge/judgement_calls.json, merge/found.json). Run after merge.py and validate.py."""
import collections, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.path.dirname(HERE); sys.path.insert(0, HERE)
from lib import load
A = load(W + '/datamap/axes.json')['axes']; VJ = load(W + '/datamap/variables.json'); V = VJ['variables']; P = load(W + '/datamap/pages.json')['pages']; O = load(W + '/datamap/obsolete.json')['obsolete']
D = load(HERE + '/decisions.json'); JC = load(HERE + '/judgement_calls.json')['calls']; FOUND = load(HERE + '/found.json'); REP = load(HERE + '/report.json'); RM = load(W + '/remap.json')
BV = load(W + '/base/variables.json')['variables']; BA = load(W + '/base/axes.json')['axes']
AX = {a['id']: a for a in A}; VAR = {v['id']: v for v in V}; C = collections.Counter
keyed = collections.defaultdict(list)
for v in V:
    keyed[v['axis']].append(v)
    if v.get('per'): keyed[v['per']].append(v)
fields_of = collections.defaultdict(list)   # variable id -> [(page, field)]
for p in P:
    for f in p['fields']:
        for e in f['vars']: fields_of[e['var']].append((p['id'], f['field']))
def tick(s): return f'`{s}`'
def members(a):
    if 'members' in a: return ', '.join(str(m) for m in a['members'])
    return a.get('members_rule', '')
def n(x): return f'{x:,}'
def where(vs):
    out = []
    for v in vs:
        s = v['source']; t = ('station ' if s['kind'] == 'station' else 'code ' if s['kind'] in ('code', 'engine') else s['kind'] + ' ') + str(s.get('path'))
        if t not in out: out.append(t)
    return ', '.join(out[:3]) + (f' and {len(out) - 3} more' if len(out) > 3 else '')
def pages_of(vs):
    ps = []
    for v in vs:
        for q in v['pages']:
            if q not in ps: ps.append(q)
    return ps
def by_page(pairs):
    g = collections.OrderedDict()
    for pg, fd in pairs: g.setdefault(pg, []).append(fd) if fd not in g.get(pg, []) else None
    return g

# ============ FLAGS.md ============
L = []; new = [a for a in A if 'NEW_AXIS' in a['flags']]; tw = [a for a in new if a['new_axis_tier'] == 'to_write']; th = [a for a in new if a['new_axis_tier'] == 'to_home']; po = [a for a in new if a['new_axis_tier'] == 'part_only']
sp_fields = [(p['id'], f) for p in P for f in p['fields'] if 'SPECIAL_FAMILY' in f['flags']]
L += ['# The data variable map: flags for the owner', '', 'Date 2026-12-04. Made by `work/2/merge/write_docs.py` from `work/2/datamap/`. The validator `work/2/validate.py` passes on the map these lists are made from.', '',
      f"The map holds {len(A)} axes, {len(V)} variables, {len(P)} pages and {n(sum(len(p['fields']) for p in P))} fields. {len(new)} axes are new: {len(tw)} have content still to write, {len(th)} are written and need only a name and a home, and {len(po)} are parts or sets of outcomes. {len(sp_fields)} fields home to a special family.", '',
      'Read in this order: section 1 is the work to plan. Sections 2 and 3 need a name and a home and no writing. Section 4 lists the fields whose home is not a plain archetype family. Section 5 holds the other flags. Section 6 is every judgement call, with the choice not taken.', '']
L += ['## 1. New axes with content still to write', '', 'A ruling asks for content keyed by each of these classes and it is not all written. Units missing are counted on the variables that wait. A line written again for each year sign is counted as the need of one sign.', '']
for a in tw:
    vs = keyed[a['id']]; ask = [v for v in vs if v['status'] in ('planned', 'partial')]
    L += [f"### {tick(a['id'])} × {a['count']}" + ('  (also a special family)' if 'SPECIAL_FAMILY' in a['flags'] else ''), '', f"- Name: {a['name']}. Kind: {a['kind']}.", f"- Members: {members(a)}", f"- Basis: {a['basis']}"]
    if 'SPECIAL_FAMILY' in a['flags']: L.append(f"- Why special: {a['flag_note']['SPECIAL_FAMILY']}")
    wr = [v for v in vs if v not in ask]
    L.append(f"- Written today: {len(wr)} of its {len(vs)} variables are whole" + (': ' + ', '.join(tick(v['id']) for v in wr[:8]) + (f' and {len(wr) - 8} more' if len(wr) > 8 else '') if wr else '') + '.')
    for v in ask:
        if v.get('per') or v['axis'] in ('JIAZI', 'WORLD_YEAR'):
            miss = f"{v['written']} of {v['units']} written. One {'sign' if v['axis'] == 'JIAZI' else 'entry'} is due a year"
        else: miss = f"{v['units'] - v['written']} of {v['units']} units missing"
        fl = by_page(fields_of[v['id']]); fs = '. Fields: ' + ' / '.join(f"{pg} · {', '.join(fd)}" for pg, fd in fl.items()) if fl else '. No field yet: ' + (v.get('notes') or '')[-120:].strip()
        L.append(f"- Missing: {tick(v['id'])} ({v['status']}, {v.get('ruling', 'no ruling code')}), {v['shown_as']}: {miss}{fs}")
    if a['id'] == 'JIAZI':
        per = [v for v in V if v.get('per') == 'JIAZI']
        L.append(f"- Written again each year sign: {len(per)} variables, {sum(v['units'] for v in per if 'lived.' not in v['id'])} units for a sign in progress and {sum(v['units'] for v in per if 'lived.' in v['id'])} for its lived form. Signs written today: {', '.join(per[0].get('per_signs_written', []))} for the year in progress or ahead. Due next: {per[0].get('per_due_next')}")
    L.append('')
total_missing = sum(v['units'] - v['written'] for v in V if v['status'] in ('planned', 'partial') and not v.get('per') and v['axis'] not in ('JIAZI', 'WORLD_YEAR'))
L += [f"Units to write on chart classes, all planned variables: {n(total_missing)}. The year sign classes add the need of one sign a year (see `SUMMARY.md`).", '']
L += ['## 2. New axes that are written and need only a name and a home', '', 'Each class below has variables keyed by it and nothing waits to be written. The content lives inside a `TEMPLATED` file or in code, or is a mark the engine works out. (S) marks a special family.', '']
r55 = [AX[i] for i in D['axis_new_by_ruling_55']['ids']]
L += ['Five compounds are new by ruling 55: their content is written and drawn, and it sits today inside the folder of a coarser class, so none has a home of its own. ' + ' '.join(f"{tick(a['id'])} × {a['count']} is held in the folder `{a['station_folder']}`{' (it is in section 1, since a planned line is keyed by it)' if a['new_axis_tier'] == 'to_write' else ''}." for a in r55), '',
      '| Axis | Count | Kind | Variables | Folder that holds it today | Where the content lives | Pages |', '|---|---|---|---|---|---|---|']
for a in th:
    vs = keyed[a['id']]; ps = pages_of(vs)
    L.append(f"| {tick(a['id'])}{' (S)' if 'SPECIAL_FAMILY' in a['flags'] else ''} | {a['count']} | {a['kind']} | {len(vs)} | {a.get('station_folder') or 'none'} | {where(vs)} | {len(ps)}{': ' + ', '.join(ps[:2]) + (' and more' if len(ps) > 2 else '') if ps else ''} |")
L += ['', '## 3. Parts and sets', '', 'No variable is keyed by these alone. Each is a part of a compound or a set of outcomes a metric shows. They need a name in the axis catalogue and nothing else.', '']
for a in po:
    L.append(f"- {tick(a['id'])} × {a['count']}{' (S)' if 'SPECIAL_FAMILY' in a['flags'] else ''}: {a['name']}. " + (('Part of ' + ', '.join(a['used_by']['part_of'][:5]) + '.') if a['used_by']['part_of'] else 'A set of outcomes.'))
L += ['', '## 4. Fields that home to a special family', '', f"{len(sp_fields)} fields draw a variable whose home is not a plain archetype family: a class of the calendar, of two charts at once, or an outcome the engine works out. The table groups them by family with the reason. The appendix at the end of this file lists every field, page by page.", '',
      '| Family | Count | Kind | Fields | Pages | Why it is special |', '|---|---|---|---|---|---|']
fam = collections.OrderedDict()
for pg, f in sp_fields:
    for e in f['vars']:
        v = VAR[e['var']]
        if 'SPECIAL_FAMILY' not in v['flags']: continue
        k = v['axis'] if 'SPECIAL_FAMILY' in AX[v['axis']]['flags'] else (v['per'] if v.get('per') else v['id'])
        fam.setdefault(k, []).append((pg, f['field']))
order = [a['id'] for a in A]; APP = ['', '## Appendix: the fields of each special family, page by page', '']
for kind_, title in (('calendar', 'Keyed by the calendar'), ('pair', 'Keyed by two charts at once'), ('computed', 'Keyed by an outcome the engine works out'), (None, 'Other')):
    ks = [k for k in sorted(fam, key=lambda x: order.index(x) if x in order else 999) if (AX[k]['kind'] if k in AX and AX[k]['kind'] in ('calendar', 'pair', 'computed') else None) == kind_]
    if not ks: continue
    L.append(f'| **{title}** | | | | | |')
    for k in ks:
        g = by_page(fam[k]); nf = sum(len(x) for x in g.values())
        why = AX[k]['flag_note']['SPECIAL_FAMILY'] if k in AX else VAR[k]['flag_note']['SPECIAL_FAMILY']
        L.append(f"| {tick(k)} | {AX[k]['count'] if k in AX else ''} | {AX[k]['kind'] if k in AX else 'variable'} | {nf} | {len(g)} | {why} |")
        APP += [f"### {tick(k)}" + (f" × {AX[k]['count']}" if k in AX else '') + f': {nf} field{"s" if nf > 1 else ""} on {len(g)} page{"s" if len(g) > 1 else ""}', '']
        APP += [f"- {pg}: {', '.join(fd)}" for pg, fd in g.items()] + ['']
L.append('')
L += ['## 5. The other flags', '', '### AXIS_CHANGED', '', 'An axis whose count or name in the older map (REA_01, REA_03, the contract file) differs from what the code does. The flag sits on the axis and on its variables. Fields do not carry it.', '']
for a in A:
    if 'AXIS_CHANGED' in a['flags']: L.append(f"- {tick(a['id'])} × {a['count']} ({a['status']}): {a['flag_note']['AXIS_CHANGED']} Variables: {len(keyed[a['id']])}.")
nd = [o for o in O if 'NO_DOOR' in (o.get('flags') or [])]
L += ['', '### NO_DOOR', '', f"{len(nd)} rows of the obsolete list are written content that no page of the new design opens. By status: {', '.join(f'{k} {c}' for k, c in C(o['status'] for o in nd).most_common())}. No variable of the map carries this flag. The rows are in `datamap/obsolete.json`.", '']
big = sorted([o for o in nd if isinstance(o.get('units'), int)], key=lambda o: -o['units'])[:12]
L += ['The largest, by units: ' + ', '.join(f"{tick(o['id'])} {o['units']}" for o in big) + '.', '']
nis = [v for v in V if 'NOT_IN_STATION' in v['flags']]
L += ['### NOT_IN_STATION', '', f"{len(nis)} variables are text a reader sees (or the Mentor is sent) that lives in code and has no station file, or whose station twin no code reads. {n(sum(v['units'] for v in nis))} units. The rule since 2026-11-29 is that every line a reader sees comes from the station. This task records where each lives and moves nothing.", '',
      '| Variable | Axis × count | Units | Status | Code home | Pages |', '|---|---|---|---|---|---|']
for v in nis:
    s = v['source']; L.append(f"| {tick(v['id'])} | {v['shown_as']} | {v['units']} | {v['status']} | {s.get('path')}{' (and ' + str(len(s['also'])) + ' more)' if s.get('also') else ''} | {len(v['pages'])} |")
cu = [v for v in V if 'COUNT_UNPROVEN' in v['flags']] ; cua = [a for a in A if 'COUNT_UNPROVEN' in a['flags']]
L += ['', '### COUNT_UNPROVEN', '', f"No axis carries it: every count of an axis is proven from the code or by a run of the engine. {len(cu)} variables carry it for their units:", '']
L += [f"- {tick(v['id'])}: {v['flag_note']['COUNT_UNPROVEN']}" for v in cu]
twv = [v for v in V if v.get('to_write')]
L += ['', '### Written for fewer members than the axis holds (to_write)', '', f"{len(twv)} variables are read for fewer members than their axis holds, and nothing else is keyed by the rest (ruling 57). The count stays the count of the axis, and every display adds the number to write. This is not a flag and not a gap: the units of each are right.", '',
      '| Variable | Shown as | Units | Members left out |', '|---|---|---|---|']
L += [f"| {tick(v['id'])} | {v['shown_as']} | {v['units']} | {v['to_write_note']} |" for v in twv]
L += ['', '## 6. Judgement calls', '', f'{len(JC)} choices between two reasonable homes. Each row gives the choice the map holds, the choice not taken, and the reason.', '']
for i, j in enumerate(JC, 1):
    L += [f"{i}. **{j['t']}.** Taken: {j['taken']}. Not taken: {j['other']}. Reason: {j['why']} ({j['from']})"]
open(W + '/FLAGS.md', 'w', encoding='utf-8').write('\n'.join(L + APP) + '\n')

# ============ FOUND_ON_THE_WAY.md ============
F = ['# Found on the way', '', 'Date 2026-12-04. Ruling 38: every defect, contradiction, duplicate copy and dead link the five builders and the merge met while they mapped the app. One row each, with its code line under `Elementum_App/src/`. Nothing here is fixed in this task. Made by `work/2/merge/write_docs.py` from `work/2/merge/found.json`.', '',
     f"{sum(len(g['rows']) for g in FOUND['groups'])} rows in {len(FOUND['groups'])} groups.", '']
for g in FOUND['groups']:
    F += [f"## {g['title']}", '', '| # | What | Code line | Met by |', '|---|---|---|---|']
    F += [f"| {i} | {r['what']} | {r['line']} | {r['from']} |" for i, r in enumerate(g['rows'], 1)] + ['']
open(W + '/FOUND_ON_THE_WAY.md', 'w', encoding='utf-8').write('\n'.join(F) + '\n')

# ============ SUMMARY.md ============
S = ['# Phase 2: the merged map', '', 'Date 2026-12-04. Built by `work/2/merge.py` from the base (`work/2/base/`), the four page builders and the decisions in `work/2/merge/decisions.json`. `work/2/validate.py` passes. Nothing outside `work/2/` was written. The four source files are in `work/2/datamap/`.', '', '## Totals', '']
S.append(f"- Axes: {len(A)}. By kind: {', '.join(f'{k} {c}' for k, c in C(a['kind'] for a in A).most_common())}. By status: {', '.join(f'{k} {c}' for k, c in C(a['status'] for a in A).items())}. New axes {len(new)}: to write {len(tw)}, to home {len(th)}, part only {len(po)}.")
S.append(f"- Variables: {len(V)}, and {len(VJ['keys'])} keys. By status: {', '.join(f'{k} {c}' for k, c in C(v['status'] for v in V).most_common())}. {sum(1 for v in V if v.get('to_write'))} carry to_write (ruling 57) and {sum(1 for v in V if v.get('units_reason'))} carry units_reason.")
S.append(f"- Pages: {len(P)}. By area: {', '.join(f'{k} {c}' for k, c in C(p['area'] for p in P).most_common())}. By kind: {', '.join(f'{k} {c}' for k, c in C(p['kind'] for p in P).most_common())}. {sum(1 for p in P if p.get('from_code'))} were read from code and not walked.")
nf = sum(len(p['fields']) for p in P)
S.append(f"- Fields: {n(nf)}, with {n(sum(len(f['vars']) for p in P for f in p['fields']))} bindings to variables. By type: {', '.join(f'{k} {c}' for k, c in C(f['type'] for p in P for f in p['fields']).most_common())}. Singleton {sum(1 for p in P for f in p['fields'] if f['singleton'])}, shown whole {sum(1 for p in P for f in p['fields'] if f.get('all_shown'))}.")
S.append(f"- Obsolete rows: {len(O)}. {', '.join(f'{k} {c}' for k, c in C(o['status'] for o in O).most_common())}.")
S.append(f"- The census: 3,359 raw fields, all traced (`work/2/trace.json`): {', '.join(f'{k} {n(c)}' for k, c in C(t['to'] for t in load(W + '/trace.json')['trace']).most_common())}. 140 pages and 4 obsolete pages: 134 are pages of the map, 9 are rows of the obsolete list (3 legacy pages, the 5 fallback ids of the older year page and almanac.year.old), 1 is folded (almanac.day.sits.days into almanac.day.sits.week). One page of the map is not in the census: almanac.year.zodiac.meetings (ruling 34).")
S += ['', '## Variables by type and status, units', '', 'Units of chart classes are what must exist once. A line written again for each year sign, and a variable keyed by the calendar alone (JIAZI, WORLD_YEAR), is counted apart as the need of one year. Dormant variables are written and cannot show: nobody writes for them.', '',
      '| Type | Variables | Live | Partial | Planned | Dormant | Units (chart classes) | Written | Missing | Dormant units | Need of one year | Written over the years written |', '|---|---|---|---|---|---|---|---|---|---|---|---|']
YEAR = ('JIAZI', 'WORLD_YEAR'); tot = collections.Counter()
for t in ('text.reading', 'text.vocab', 'text.template', 'text.teaser', 'icon', 'image', 'metric', 'derived'):
    vs = [v for v in V if v['type'] == t]; st = C(v['status'] for v in vs); wr = t not in ('metric', 'derived')
    a = [v for v in vs if not v.get('per') and v['axis'] not in YEAR and v['status'] != 'dormant']; dm = [v for v in vs if v['status'] == 'dormant']; b = [v for v in vs if v.get('per')]; c = [v for v in vs if not v.get('per') and v['axis'] in YEAR]
    row = [len(vs), st['live'], st['partial'], st['planned'], st['dormant'], sum(v['units'] for v in a), sum(v['written'] for v in a), sum(v['units'] - v['written'] for v in a) if wr else 0, sum(v['units'] for v in dm),
           sum(v['units'] for v in b) + (sum(v['forms'] * v['alternates'] for v in c) if wr else 0), sum(v['written'] for v in b + c)]
    for i, x in enumerate(row): tot[i] += x
    S.append(f'| {t} | ' + ' | '.join(n(x) for x in row) + ' |')
S.append('| all | ' + ' | '.join(n(tot[i]) for i in range(11)) + ' |')
pl = [v for v in V if v['status'] == 'planned']; pa = [v for v in V if v['status'] == 'partial']; per = [v for v in V if v.get('per')]
S += ['', f"Planned and not written: {len(pl)} variables, {sum(v['units'] for v in pl)} units. " + ' '.join(f"{v.get('ruling')}: {v['id']} {v['units']}." for v in pl),
      f"Partial: {len(pa)} variables, all keyed by the calendar alone (the year sign's title, tease and painting, the world's sign). " + ' '.join(f"{v['id']} {v['written']} of {v['units']}." for v in pa),
      f"Each year sign: {len(per)} variables carry per JIAZI. A sign in progress needs {sum(v['units'] for v in per if 'lived.' not in v['id'])} of their units and its lived form {sum(v['units'] for v in per if 'lived.' in v['id'])}. Due by 4 February 2027: the lived form of the Fire Horse year and the Fire Goat painting. Due by 1 July 2027: the Earth Monkey year (ruling 37)."]
S += ['', '## Flags', '', f"- On axes: {', '.join(f'{k} {c}' for k, c in C(f for a in A for f in a['flags']).most_common())}.", f"- On variables: {', '.join(f'{k} {c}' for k, c in C(f for v in V for f in v['flags']).most_common())}.",
      f"- On fields: {', '.join(f'{k} {c}' for k, c in C(f for p in P for x in p['fields'] for f in x['flags']).most_common())}.", f"- NO_DOOR sits on {sum(1 for o in O if 'NO_DOOR' in (o.get('flags') or []))} rows of the obsolete list and on no variable. COUNT_UNPROVEN is left on 2 variables (the sentence counts of the day and pair measure facts) and on no axis.", '- The lists are in `FLAGS.md`. The defects and copies met on the way are in `FOUND_ON_THE_WAY.md`.']
bd = REP['report']['by decision']; bb = REP['report']['bindings']
base_ids = {v['id'] for v in BV}; now_ids = set(VAR)
S += ['', '## What the merge changed against the base', '',
      f"- Variables: {len(BV)} in the base, {len(V)} now. {REP['report']['proposed variables']} were proposed by the page builders and {bd.get('fold', 0)} of them were folded into a base variable. {bd.get('split', 0)} base variables were split, which made {sum(len(s['new']) for s in RM['splits']) - sum(1 for s in RM['splits'] if s['parent_kept'])} new ids and dropped 2 old ones. 2 were added by the merge. {len(RM['variables']) - 2 - len(D['to_keys'])} went to the obsolete list and {len(D['to_keys'])} to the keys.",
      '- Splits (rulings 32 and 44): ' + ' '.join(f"{tick(s['old'])} into {', '.join(tick(x) for x in s['new'])}." for s in RM['splits']),
      '- Folds (rulings 48 and 50): ' + ' '.join(f"{tick(f['old'])} into {tick(f['new'])}." for f in RM['folds']) + ' No other twin id was found: the proposals were compared by source file, by axis and by words. Where the same words are typed in two or more files the map holds one variable with every home in `source.also` (' + str(sum(1 for v in V if v['source'].get('also'))) + ' variables).',
      '- Renames: no variable id was renamed. Two ids left by a split (`tpl_almanac · TEMPLATED · head`, `metric.year_sign.figure`), and `work/2/remap.json` maps each old id to the new.',
      '- Axes: ' + str(len(BA)) + ' in the base, ' + str(len(A)) + ' now. Added: CHART × 1 (ruling 41), PAIR × 1 (46), TIME_SPAN × 5 (52), PILLAR_ECHO × 2 (45), DOMAIN_STATE × 4 (47). The alias rows BAND and PAIRING_RULE left the list and sit under their axis (ruling 60). Five compounds held inside a coarser folder became new axes (ruling 55). Eight new axes moved from part only to home, because code text is keyed by them alone (ruling 31 and the proposals): BRANCH, DIRECTION, STRUCTURE_STATUS, BOND, SHOWN, YEAR_REACTION, EVENT_KIND, ANIMAL.',
      '- Axis moves of a variable: ' + ' '.join(f"{tick(m['id'])} {m['old']} to {m['new']}." for m in RM['axis_moves']),
      '- Counts: `code.CodexScreen.ENTRIES` 24 to 40 units (five parts an entry). `code.positions.GATES` 12 to 16 (the age span is a fourth form). Two derived facts were set to 0 units.',
      '- Sources: `POSITION.term`, `POSITION.term_zh` and `POSITION.slot_zh` are built in code and their station keys are unread twins (ruling 33). `tpl_relation_row · pattern` cites the six files the new design draws.',
      f"- Dormant (ruling 51): {', '.join(tick(d['id']) for d in D['dormant'])}. {bb.get('dormant bindings taken off a field', 0)} bindings to a dormant variable were taken off their fields and named in the field note.",
      f"- Fields: {bb.get('bindings remapped by a split', 0)} bindings were moved by a split, {bb.get('bindings remapped by a fold', 0)} by a fold, {bb.get('bindings added by a decision', 0)} were added, {bb.get('twin bindings joined on a field', 0)} twin bindings were joined. Every binding now takes its axis and count from its variable. The page `almanac.year.zodiac.meetings` was added with two fields lifted from the stars page. 9 fields carry all_shown.",
      '- Flags were worked out again by script: an axis flag goes to every variable keyed by it and every field that draws it. The flag reasons the builders wrote into field notes were taken off the notes and written as `flag_note`.']
S += ['', '## Variables with no field', '', 'Fifteen variables of the base are drawn by no field. Each was checked against its reader in the code before it was settled.', '',
      '- Retired to the obsolete list: `REMEDY.defline` (written_no_page, NO_DOOR: no code reads the two remedy lines), `GOD.keyword` (written_no_page, NO_DOOR: its only reader is the older domains section of an energy, the obsolete page legacy.energy.domains) and `image.library_tile` (image_unused: four files are fixed pictures, no page picks a tile by the element).',
      '- Moved to the keys: `CONDITION.remedy` (it holds the id of the remedy a condition takes).',
      '- Dormant: `CONDITION.run_line`, `tpl_almanac · ENERGY · year`, `tpl_depth · TEMPLATED · year_bond`, `code.depthResolve.GLOSS`.',
      '- Kept with a surface and no page: the five push lines of `tpl_almanac`. Kept planned with no page: `MEASURES.day_ask`, `MEASURES.pair_ask`.',
      '- No field was found missing on a page of the map, so no field was added for them.']
S += ['', '## After the Phase 2 check', '', 'The check (`QA.md`) found no wrong variable, axis, count or status. Its two blockers, nine should-fix items and the notes are applied through `decisions.json`, with rulings 54 to 61 and the five points of `DIRECTOR_NOTES.md`.', '',
      "- B1: on `guidance.mentor` the reader's messages are from Free, and the Mentor's answers are locked for Free and Seeker. B2: five fields on `guidance.chapters.sections`, `guidance.chapters.years` and `almanac.year.zodiac.meetings` take the lowest tier of their page. The tiers of `app.error` were empty and are now all three.",
      f"- Tiers are true to the page (ruling 54): {bb.get('fields whose locked_for lost a tier the page does not list', 0)} fields lost from locked_for a tier their page does not list.",
      '- S2: `tpl_chapters · ENERGY · decade` has 9 forms and 2 alternates, `tpl_chapters · TEMPLATED · land` 3 forms and 2 alternates. Every variable was tested for a and b keys counted as forms: no other has the fault. Five code variables whose units stood above the product with one form were given their forms.',
      f"- to_write (ruling 57): {sum(1 for v in V if v.get('to_write'))} variables, found by script from the units, the reach of one sign and the station keys. `tpl_year · lived.animal` reads 13 of 25 for a Snake year: that is its reach, not a gap.",
      "- Types and flags sit on each binding (the director's notes 1 and 2). A field keeps the union of the flags without AXIS_CHANGED, and the type of its first binding. Four question lines of add-a-person moved to `fixed.labels` with `{name}` (ruling 59), so the map has " + n(nf) + " fields.",
      "- A variable carries `shown_as`, the one display form: `STAR_DAY × 8 (5 to write)`, `FAMILY·ENERGY_STATE × 17, each year sign`, and `no axis` for a derived number or date (the director's note 3).",
      '- Eight obsolete rows that hold no text have the status held_empty (ruling 58). PERIOD_SIDE has its true basis (ruling 56).',
      '- `validate.py` now tests: units_reason, the product of a compound, the tiers of a field and of a page, the type of a field and of each binding, one signal test a page, a fixed trace row in a list that holds something, NEW_AXIS from the disk and REA_01, SPECIAL_FAMILY on every variable of a computed, calendar or pair axis, the order of the census, and that the place an obsolete row names exists.']
S += ['', '## The page signal', '', 'Every page has a `signal` with the key `test`, copied from `work/2/qa/signals_fix.json` (ruling 61). Phase 5 builds the page finder from `test` alone. Its keys: `hash`, `screen`, `reader`, `visible`, `absent`, `text`, `no_text`, `guide`, `no_guide`, `tab`, `no_tab`. The older keys (`route`, `screen`, `reader`, `selector`, `text`, `how`) stay as the builders wrote them, in one form. The route is null on the 26 pages of Domains, Life Chapters, Stars and the Blueprint, the 13 year pages inside a reader carry their reader id, and `app.tabbar` carries `overlay: true`: it is a bar, not a page. 125 of the 127 signals the check could walk hold on their own page and on no other. `codex.hub` and `codex.entry` are one screen. Not tested, since no walk reaches them: `profile.recovery`, `upgrade.ceremony`, `upgrade.welcome`, `app.error`.', '',
      'Three things Phase 5 must know (from `QA.md`, S1):', '',
      '- "On screen" must leave out an inactive journey screen (`.jscreen:not(.active)`) and a card the reader has turned off (`[data-lf-off]`). Every page of a reader is in the DOM at once.',
      '- The readers of Life Chapters, Domains, Stars, the Blueprint and the Almanac pack blocks onto pages by the height of the screen. A block (a decade, the board, the year cards) can land on a page beside another. The page templates follow the census order of precedence (gap, then chapter head, board, decade, years, sections), and the tests write that order as `absent` lists. The finder should be ready to show the fields of a second block on the same page.',
      '- The chosen tab of a domain page (`.dpp-tab.on`) sits on the opening page, which is turned off on later pages. Read it from the DOM, seen or not.']
S += ['', '## Not settled', '',
      '- The grain of the Free portrait of a day and of a month (UX7 A) is the director\'s proposal: 34 units each, for the owner to confirm (ruling 30).',
      '- `CONDITION.run_line` is held dormant. The owner may prefer to retire it: its reader is the older first reading, kept as a fallback that cannot mount.',
      '- GOD_DOMAIN_PERIOD_SIDE is new by ruling 55 and its tier is to_write, not to_home as the ruling says of all five: the planned month line (CBR-2 A, 60 units) is keyed by it, and the rule of ruling 29 decides the tier.',
      '- FUNCTION_MEASURE × 15 is not flagged new: its folder FUNCTION_METRICS is taken as its home. The check notes it as the same case as the five compounds, and ruling 55 does not name it.',
      '- The sentence counts of the measure facts (142 for a day, 53 for a pair) are the audit\'s and carry COUNT_UNPROVEN.',
      '- One structure state the code allows was not met in 337,129 charts, and 23 written units were not met in 51,000 (`base/counts.md` section 12).',
      '- Four signal tests repeat the text signal of the map and were not walked: `profile.recovery`, `upgrade.ceremony`, `upgrade.welcome`, `app.error`.',
      '- The page `almanac.year.zodiac.meetings` and the 6 pages the census marks from_code were read from the component, not walked.',
      f'- {len(JC)} judgement calls are listed in `FLAGS.md` section 6, each with the choice not taken.']
open(W + '/SUMMARY.md', 'w', encoding='utf-8').write('\n'.join(S) + '\n')
# prose check of the three documents
BAD = re.compile(r'(?<![\w.·`])(fate|destiny|lucky|fortune|verdict)(?![\w])', re.I); bad = []
for fn in ('FLAGS.md', 'FOUND_ON_THE_WAY.md', 'SUMMARY.md'):
    for i, line in enumerate(open(W + '/' + fn, encoding='utf-8'), 1):
        if '—' in line or '–' in line: bad.append(f'{fn}:{i} dash')
        if ';' in line: bad.append(f'{fn}:{i} semicolon')
        if BAD.search(line): bad.append(f'{fn}:{i} banned word {BAD.search(line).group(0)}')
        if re.search(r'(?<![\w`*])\*[^*\s][^*]*\*(?!\*)', line) and '**' not in line: bad.append(f'{fn}:{i} italic')
    print(fn, sum(1 for _ in open(W + '/' + fn, encoding='utf-8')), 'lines')
print('prose:', bad[:30] or 'clean')
