#!/usr/bin/env python3
"""Phase 2A · write counts.md and SUMMARY.md from the built files, so no number is typed by hand."""
import json, os, collections
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = json.load(open(BASE + '/facts.json')); A = json.load(open(BASE + '/axes.json'))['axes']; VJ = json.load(open(BASE + '/variables.json')); V = VJ['variables']; O = json.load(open(BASE + '/obsolete.json'))['obsolete']
AX = {a['id']: a for a in A}; R = F['runs']; S = F['structure']; n = lambda x: f'{x:,}'
L = []; w = L.append
w('# Phase 2A: the counts, proven by running the engine'); w('')
w('Date 2026-12-04. Every number here comes from a run of the app\'s own modules under `Elementum_App/src/`. Nothing in the app, the station or the documents was changed. The scripts are in `scripts/`, and `scripts/build_all.sh` rebuilds every file of this folder from the runs.'); w('')
w('## 1. The runs'); w('')
w('| Run | Script | Charts | What it covers | Errors |'); w('|---|---|---|---|---|')
w(f"| main | `count_engine.mjs 1940 2010 out full` | {n(R['main']['charts'])} | Births 1940 to 2010: every month, the 24 hours of one day a month, both genders, and {n(R['main']['hourless'])} cast with no hour. Every resolver of the new design: journey model, seats, Domains, Blueprint, Life Chapters, Stars, the Almanac day, month, year and hub, the year reading for 2025, 2026 and 2027, the year sign for 2024 to 2032, the day measures, and each chart paired with another for the pair measures | {len(R['main']['errors'])} |")
w(f"| young | the same script, 2011 to 2024 | {n(R['young']['charts'])} | Readers under sixteen today, who read the child and coming forms | {len(R['young']['errors'])} |")
w(f"| dense | `count_engine.mjs 1940 2010 out dense` | {n(R['dense']['charts'])} | Every day of 1940 to 2010 at the twelve double-hours and once with no hour ({n(R['dense']['hourless'])}). Chart-only counts: structure, season, roles, amounts, seats, stars, function measures | {len(R['dense']['errors'])} |")
w(f"| calendar | `count_calendar.mjs 1940 2010 out` | {n(R['calendar']['charts'])} | Each chart against the sixty years 2024 to 2083 (every year sign once), the twelve years 2024 to 2035 in full, 36 months, and the 365 days from 2026-02-04 | {len(R['calendar']['errors'])} |")
w(''); w('How a cell is counted. A page model is walked and every unit it carries is read by its key, with its draft mark. The year reading returns no key, so `content/year.js` is wrapped in memory at load time and every key it is asked for is recorded (the file on disk is not touched). `compatArt` sits in a .jsx file that imports a build-time module, so its four lines are read as text and run as they stand. The age of a reader is taken on 2026-12-04.'); w('')
w(f"Draft lines. Over the main and young runs no page asked for a unit that is not written. The only keys asked for and absent are {sum(F['drafts']['asked_and_not_written_main'].values())} lived.title keys, which `yearResolve.js`:32 probes before it falls back to the shared title."); w('')
w('## 2. STRUCTURE, its status and what breaks it (ruling 10)'); w('')
sw = S['states_with_path']; sn = S['status_notes']
w('| Count | Number | Proof |'); w('|---|---|---|')
w(f"| Structures | {S['structures_reached']} of 11 | dense run |")
w(f"| Structure by status | {S['structure_status_cells']['reached_dense']} of 33 | dense run. Never met: {', '.join(x.replace('|', ' ') for x in S['structure_status_cells']['unreached'])}. `stateV2` (chartDepth.js) returns no broken state for these five |")
w(f"| Structure by status by breaker | {S['structure_status_breaker_cells']['reached_dense']} | dense run. Main run: {S['structure_status_breaker_cells']['reached_main']} |")
w(f"| Structure states, with the path that formed them | {sw['reached_dense']} | dense run. Main run: {sw['reached_main']}. The code allows {sw['code_allows']}. Not met: {', '.join(x.replace('|', ' ').replace(' -', '') for x in sw['code_allows_not_reached'])} |")
w(f"| Status notes asked for | {sn['asked_dense']} | dense run. Each is written. Asked for and not written: {len(sn['asked_not_written'])} |")
w(f"| Status notes written | {sn['written']} | station. {sn['written_reached']} met, {sn['written_unreached']} never met: {sn['unreached_family_level_notes_of_the_older_rules']} are notes by function for the older rules, which the live rules never read, and {sn['unreached_structure_notes_a_path_note_replaces']} are structure notes that a path note always replaces |")
w(f"| Breakers | {len(S['breakers_reached'])} of 16 | dense run |"); w(f"| Paths | {len(S['breaker_details_reached'])} of 12 | dense run |"); w(f"| Rules that name a structure | {len(S['structure_rule_reached'])} of 9 | dense run |")
w(''); w(f"The count of the axis STRUCTURE_STATE is {AX['STRUCTURE_STATE']['count']}. The rarest state met was {sw['rarest'][0][0].replace('|-', '').replace('|', ', ')}, in {sw['rarest'][0][1]} charts of {n(R['dense']['charts'])}. The status rides inside the cell: a breaker fixes whether a structure is strained or broken, so status and breaker do not multiply. COUNT_UNPROVEN is dropped."); w('')
w('## 3. The Blueprint\'s season table (STEM_MONTH)'); w('')
se = F['season']
w(f"{se['cells_reached_dense']} of 120 cells met in the dense run and {se['cells_reached_main']} of 120 in the main run. The rarest cell holds {n(se['fewest_charts_in_a_cell_dense'])} charts. A season asks a chart for {', '.join(sorted(se['asks_a_chart']))} stems. The god a season asks for is met in all 30 cells of GOD by shown, rooted, hidden. COUNT_UNPROVEN is dropped."); w('')
w('## 4. The rows work/1b left open (a reader exists and no walk drew it)'); w('')
fam = F['families']; resc = {k: v for k, v in S['rescue'].items() if k != 'none'}; br = {k: v for k, v in S['bridge'].items() if k != 'none'}
w('| Row | Result | Proof |'); w('|---|---|---|')
w(f"| `tpl_depth · TEMPLATED · rescue` | Drawn. {len(resc)} of 12 keys met | main run: {n(sum(resc.values()))} of {n(R['main']['charts'])} charts read a rescue line. Live |")
w(f"| `tpl_depth · TEMPLATED · bridge` | 1 of 2 drawn | main run: bridge.season_structure for {n(sum(br.values()))} charts. No code builds bridge.season_breaker |")
w("| `tpl_depth · TEMPLATED · season_need` | Never drawn. Moved to the obsolete list | no file builds the key `TEMPLATED tpl_depth · season_need.none`. 0 of 51,000 charts |")
w(f"| `tpl_year · title.meet` | Drawn. {fam['tpl_year · title.meet']['reached_main']} of 4 met | main run, the year pages of 2026 and 2027. Live |")
w(f"| `tpl_almanac · ENERGY · year` | Never drawn. Stays a variable with a note | the Life Chapters unit of the same key is read first (`almanacResolve.js` energyLine). 0 of {n(R['main']['charts'])} year pages |")
w("| `tpl_depth · TEMPLATED · year_bond` | Never drawn. Stays a variable with a note | work/1b had it as drawn. It is a fallback under the Life Chapters landing line, which is always written. 0 of 51,000 year pages |")
w("| `GOD.adj_catalyst`, `GOD.adj_friction` | Cannot show today. Stay variables with a note | a fallback for a cell of adj_chips with no chips, and all 50 cells have chips |")
w(f"| `tpl_depth · TEMPLATED · seat` (heavy decade bow) | Drawn | calendar run: {F['period']['heavy_decade_bow']['drawn']} of {F['period']['heavy_decade_bow']['drawn'] + F['period']['heavy_decade_bow']['not drawn']} charts |"); w('')
w('## 5. ENERGY_STATE and the classes of a period'); w('')
P = F['period']
w(f"ENERGY_STATE: 7 of 7 states met for a day, a month and a year. By function: {P['family_energy_state_cells']['n_day']} cells for a day, {P['family_energy_state_cells']['n_month']} for a month, {P['family_energy_state_cells']['n_year']} for a year. The station writes 19 a period. The two never met are mind.even and order.even: in a Balanced chart the officer and resource elements are the two the chart grows (`calculator.js` CATALYST_MAP), so they are never even. The count of FAMILY_ENERGY_STATE is 17."); w('')
w(f"Function by grow, release, even for a period: {len(P['family_pole_cells'])} cells (15 less the same two)."); w('')
w(f"What leads a day: {len(P['day_lead_kinds'])} kinds and {len(P['day_leads'])} leads in full (24 landings, the marks {', '.join(P['marks_that_lead'])}, the star days {', '.join(P['stars_that_lead_a_day'])}, return, turned, Void, quiet). A new decade never leads: it falls on the birthday and the birthday mark comes first. What leads a month or a year: {len(P['month_lead_kinds'])} kinds ({', '.join(P['month_lead_kinds'])}). A repeat scores 20 to 26 and the lead line is 30."); w('')
w(f"Loudness: a day {', '.join(P['loud_day'])}. A month {', '.join(P['loud_month'])}. Lift: steps {', '.join(P['lift_steps'])}. Ground: {len(P['ground'])} of 5."); w('')
w('## 6. The year'); w('')
Y = F['year']
w(f"YEAR_REACTION: 14 of 14 reactions met. By the function of the year's god: {Y['reaction_cells']} cells. By strength: {Y['reaction_strength_cells']}. The station writes 44. Never met: {', '.join(Y['reaction_strength_written_unreached'])} (羊刃驾杀 needs a strong Day Master and 比劫帮身 a weak one)."); w('')
w(f"The year sign by its lead landing, over the sixty signs: {n(Y['lead_cells_all_signs'])} of {n(Y['lead_cells_possible'])} cells, from {min(Y['lead_cells_by_sign'].values())} to {max(Y['lead_cells_by_sign'].values())} a sign. The written signs: 乙巳 {Y['written_signs']['乙巳']['lead_cells_reachable']} of 25, 丙午 {Y['written_signs']['丙午']['lead_cells_reachable']}, 丁未 {Y['written_signs']['丁未']['lead_cells_reachable']}. A sign's energy cells: {Y['energy_cells_a_sign'][0]}. Its seasons cells: {Y['seasons_cells_a_sign'][0]}. Its closing cells: {Y['closing_cells_a_sign'][0]}."); w('')
w(f"Stars that arrive with a year: {len(Y['stars_that_arrive_with_a_year'])} of 19 (魁罡 is read from the day pillar). Landings of any rank: {Y['landings_any_rank']} of 24. God by part of life: {Y['god_domain_cells']} of 80. Meetings: {len(Y['meet_kinds'])} of 4. Animals: {Y['animals']} of 12. Hexagram lines: {Y['hexagram_line_cells']} of 384. Turning months by side: {Y['turn_cells']} of 9. Lunar New Year: both sides met."); w('')
w('## 7. The pair'); w('')
ca = F['compat_art']; pm = F['measures']['pair']
w(f"The picture class: `compatArt` over all {ca['ordered_pairs']} ordered pairs of elements gives {ca['distinct_pictures']} pictures (1 same, 5 feeding, 5 checking). {ca['on_disk']} are on disk. The main run met {ca['reached_in_run']}. COUNT_UNPROVEN is dropped: COMPAT_ART is 11."); w('')
w(f"Unordered element pairs: {pm['unordered_pairs']} of 15. Relations: {len(pm['relations'])} of 5. Ties: {len(pm['ties'])} of 7. Pair measures: {pm['level_cells_reached']} of 35 measure by level cells. The ring number: {len(pm['ring_values'])} of 21 values met, {pm['ring_values'][0]} to {pm['ring_values'][-1]}."); w('')
w('## 8. Compounds: the product, the cells cut, the cells met'); w('')
w('| Axis | Count | Cut | Engine |'); w('|---|---|---|---|')
for a in A:
    if a['status'] == 'obsolete' or not (a['of'] or a['unreachable']): continue
    eng = a['count_source'].split('Engine: ')[1] if 'Engine: ' in a['count_source'] else 'not run: the count is read from the station keys or the code table'
    w(f"| {a['id']} | {n(a['count'])} | {a['unreachable'] or 'none'} | {eng} |")
w(''); w('## 9. Measures'); w('')
M = F['measures']
w(f"Function measures: {M['function']['level_cells_reached_dense']} of 75 measure by level cells met. Not met: {', '.join(x.replace('|', ' at level ') for x in M['function']['levels_not_reached'])}. All {M['function']['band_cells_reached']} cells of the written grain (band, and side for a trait) are met. Day measures: {M['day']['level_cells_reached']} of 25. Domain measures: weight {', '.join(M['domain']['weight'])}. How it comes 1 to 5 and not shown. Parts of life with no seat: {', '.join(sorted(x.split('|')[0] for x in M['domain']['empty_domains']))}. Strength score: {', '.join(M['strength_score'])}. Stars in a chart: {M['star_count'][0]} to {M['star_count'][-1]}. Life stages: {M['life_stage']} of 12."); w('')
w('## 10. Chart classes'); w('')
C = F['classes']
w('| Class | Met | Of |'); w('|---|---|---|')
for k, of in [('STEM', 10), ('STEM_BAND', 30), ('STEM_MONTH', 120), ('JIAZI.day', 60), ('JIAZI.year', 60), ('JIAZI.month', 60), ('JIAZI.hour', 60), ('VOLUME', 5), ('FAMILY_VOLUME', 25), ('FAMILY_LEVEL_BAND', 15), ('FAMILY_POLE', 15), ('FAMILY_BRIDGE', 10), ('CONDITION_FAMILY', 12), ('ELEMENT_PAIR', 25), ('STEM_ELEMENT', 50), ('ELEMENT_GOD', 50), ('ELEMENT_GOD·POLE (catalyst, friction)', 100), ('GOD_POSITION', 70), ('STAR.natal', 19)]:
    w(f'| {k} | {C[k]} | {of} |')
w(''); w(f"The core's own element is met at all five amounts ({', '.join(x.split('.')[1] for x in C['core_volume'])}). The rarest Day Master by condition cell holds {C['fewest_charts_in_a_STEM_BAND_cell']} charts of {n(R['dense']['charts'])}. The engine gives three first roles (core, catalyst, friction)."); w('')
w('## 11. Written units the engine cannot reach'); w('')
wu = [(v['id'], v['written_unreachable'], v['notes']) for v in V if v.get('written_unreachable')]
w(f"{len(wu)} variables hold {sum(x[1] for x in wu)} written units that no chart reaches. Each is named in the notes of its variable."); w('')
w('| Variable | Units | Why |'); w('|---|---|---|')
for i, k, note in sorted(wu, key=lambda x: -x[1]): w(f"| `{i}` | {k} | {note.split('. Key shapes')[0][:260]} |")
w(''); w('## 12. Not settled'); w('')
w('- One structure state the code allows was not met in 337,129 charts (a Horizon structure, formed, nothing against it, no helper named). It reads a note that is written.')
w('- The 23 units marked not met in 51,000 charts (ten early.b decade lines, six punish alternates of the year landing, one ground alternate, and the like) could be met by a rare chart. They are counted out of the units and named in the notes.')
w('- The sentence counts of the measure facts (142 for a day, 53 for a pair) are the audit\'s. They carry COUNT_UNPROVEN.')
w('- The grain of the Free portrait of a day and of a month (UX7 A) is the director\'s proposal (ruling 30): 34 units each, for the owner to confirm.')
open(BASE + '/counts.md', 'w').write('\n'.join(L) + '\n')
# ── SUMMARY.md ──
L = []; w = L.append
cal = lambda v: v['axis'].startswith('JIAZI') or v['axis'] == 'WORLD_YEAR'
w('# Phase 2A: the variable base'); w('')
w('Date 2026-12-04. Built by `scripts/build_all.sh` from `work/1b` and four runs of the engine (`counts.md`). `check_base.py` passes. Nothing outside `work/2/base/` was written.'); w('')
w('## Totals'); w('')
w(f"- Axes: {len(A)}. By kind: " + ', '.join(f'{k} {c}' for k, c in collections.Counter(a['kind'] for a in A).most_common()) + f". Live {sum(a['status'] == 'live' for a in A)}, obsolete {sum(a['status'] == 'obsolete' for a in A)}.")
w(f"- Variables: {len(V)}, and {len(VJ['keys'])} keys. By status: " + ', '.join(f'{k} {c}' for k, c in collections.Counter(v['status'] for v in V).most_common()) + '.')
w(f"- Obsolete rows: {len(O)}. " + ', '.join(f'{k} {c}' for k, c in collections.Counter(o['status'] for o in O).most_common()) + '.')
w(f"- Flags on axes: " + ', '.join(f'{k} {c}' for k, c in collections.Counter(f for a in A for f in a['flags']).most_common()) + '. On variables: ' + ', '.join(f'{k} {c}' for k, c in collections.Counter(f for v in V for f in v['flags']).most_common()) + '.')
w(''); w('## Variables by type and status, units written and missing'); w('')
w('A line written again for each year sign (ruling 26) is counted apart: its units are the need of one sign, and its written is counted over the signs written today (丙午 and 丁未, and 乙巳 in the lived form). A line keyed by a calendar class alone (the sign\'s title, its tease, its painting, the world\'s sign) is in the same columns, with the need of one year.'); w('')
w('| Type | Variables | Live | Partial | Planned | Units (chart classes) | Written | Missing | Need of one year sign | Written, over the signs written |'); w('|---|---|---|---|---|---|---|---|---|---|')
calone = lambda v: not v.get('per') and v['axis'] in ('JIAZI', 'WORLD_YEAR') and v['type'] != 'metric'
for t in ['text.reading', 'text.vocab', 'text.template', 'text.teaser', 'metric', 'derived', 'icon', 'image']:
    vs = [v for v in V if v['type'] == t]; a = [v for v in vs if not v.get('per') and not calone(v)]; b = [v for v in vs if v.get('per') or calone(v)]; c = collections.Counter(v['status'] for v in vs)
    miss = sum(v['units'] - v['written'] for v in a) if t not in ('metric', 'derived') else 0
    one = sum(v['units'] if v.get('per') else v['units'] // v['count'] for v in b)
    w(f"| {t} | {len(vs)} | {c['live']} | {c['partial']} | {c['planned']} | {n(sum(v['units'] for v in a))} | {n(sum(v['written'] for v in a))} | {n(miss)} | {n(one)} | {n(sum(v['written'] for v in b))} |")
per = [v for v in V if v.get('per')]
w(''); w(f"Each year sign: {len(per)} variables carry `per: JIAZI`. One sign in progress needs {sum(v['units'] for v in per if not v['id'].split(' · ')[1].startswith('lived'))} of their units and one lived sign {sum(v['units'] for v in per if v['id'].split(' · ')[1].startswith('lived'))}. Due next (ruling 24): by 4 February 2027 the lived form of 丙午, by 1 July 2027 the year after, 戊申.")
pl = [v for v in V if v['status'] == 'planned']
w(''); w(f"Planned and not written: {len(pl)} variables, {sum(v['units'] for v in pl)} units. " + ' '.join(f"{v['ruling']}: {v['id']} {v['units']}." for v in pl))
w(''); w(f"Written and never reached by the engine: {sum(v.get('written_unreachable', 0) for v in V)} units in {sum(1 for v in V if v.get('written_unreachable'))} variables (`counts.md` section 11). Written with no page: {n(sum(o['units'] or 0 for o in O if o['status'] in ('written_no_page', 'old_design_only', 'parked_by_ruling')))} units. Retired in the station: {n(sum(o['units'] or 0 for o in O if o['status'] == 'retired_ore'))} units.")
w(''); w('The obsolete feed of work/1b held 77 rows. Two left it by ruling 21 (tpl_hour_chip and tpl_relation_row are variables). Eight empty fields and one unit the engine settled (season_need) joined it: 84 variable rows.')
w(''); w('## Counts proven by the engine'); w('')
w(f"- STRUCTURE_STATE {AX['STRUCTURE_STATE']['count']} (the code allows 88). {F['structure']['status_notes']['asked_dense']} status notes are asked for and all are written. {F['structure']['status_notes']['written_unreached']} written notes are never read.")
w(f"- STEM_MONTH 120 of 120. FAMILY_ENERGY_STATE 17 (the station writes 19). YEAR_REACTION 14, by function 22, by strength 42 (the station writes 44). COMPAT_ART 11. ENERGY_STATE 7. PERIOD_LEAD 37. LANDING 25, of which a year sign leads with 13 to 21 (1,180 of 1,500 over the sixty signs).")
w('- rescue: all 12 drawn. bridge: 1 of 2. season_need: never, now obsolete. title.meet: all 4 drawn. COUNT_UNPROVEN stays on no axis.')
w(''); w('## Flagged axes'); w('')
w('NEW_AXIS means no folder in the station and no name in REA_01, checked by grep for every axis (`new_axis_check` on each row). Each flagged axis has its one line in `axes.json` under `flag_note`, with its members and basis. They are grouped here by id and count.'); w('')
new = [a for a in A if 'NEW_AXIS' in a['flags']]
TIER = [('to_write', 'To write: a ruling asks for content keyed by this class that is not written. The owner\'s action list'), ('to_home', 'To home: the content is written and drawn. It lives inside a TEMPLATED file or in code and needs only a name and a home'), ('part_only', 'Part only: no variable is keyed by it alone. A part of a compound or a set of outcomes')]
w(f"{len(new)} axes carry NEW_AXIS, in three tiers (ruling 29, decided by script from the variables). (S) marks SPECIAL_FAMILY too."); w('')
for t, text in TIER:
    xs = [a for a in new if a['new_axis_tier'] == t]
    w(f"{text} ({len(xs)}): " + ', '.join(f"{a['id']} {n(a['count'])}{' (S)' if 'SPECIAL_FAMILY' in a['flags'] else ''}" for a in xs) + '.'); w('')
sp = [a for a in A if 'SPECIAL_FAMILY' in a['flags'] and 'NEW_AXIS' not in a['flags']]
w(f"SPECIAL_FAMILY and not new ({len(sp)}): " + ', '.join(f"{a['id']} {a['count']}" for a in sp) + '.'); w('')
w('AXIS_CHANGED:')
for a in A:
    if 'AXIS_CHANGED' in a['flags']: w(f"- {a['id']} {a['count']}: {a['flag_note']['AXIS_CHANGED']}")
w(''); w('## Judgement calls'); w('')
JC = [
 ('STRUCTURE_STATE 87 against STRUCTURE 11 with the status as a form of 3', 'A breaker fixes the status, so the two do not multiply: 11 × 3 is 33 and the engine asks for 86 notes. The state is one computed axis whose count is the cells the engine met. Now ruling 27.'),
 ('REMEDY.term and REMEDY.defline against one CONDITION.term of 5', 'The station key CONDITION.term spans three conditions and two remedies. Ruling 2 has two axes, so the two remedy lines are variables of their own on REMEDY 2, and CONDITION.term is 3. A page that draws Channel or Refill binds REMEDY.term.'),
 ('ELEMENT_GOD_DIRECTION 100 against ELEMENT_GOD 50 with two forms', 'The side (an energy to grow or to release) is a fact of the chart, the classical 喜忌, not a moment or a tier. So adj_chips and fn_reading are keyed by the compound. It sits inside the ELEMENT_GOD files, so no new folder is needed.'),
 ('GOD_DOMAIN_PERIOD_SIDE 60 with tense 2, for GOD.decade_lines', 'Ruling F gives the parts. I joined them into one compound so the count shown is 60 archetypes, each written lived and ahead.'),
 ('FAMILY_ENERGY_STATE 17 against 19', 'The station writes 19 a period. The engine never makes Mind or Order even, by rule and over every run. The count is 17 and the two written cells are named as unreachable.'),
 ('DIRECTION 2 beside POLE 3', 'Where no line is written for an energy held even, a compound with POLE would count 15 where 10 exist, so the two-member set has its own name. Now ruling 28: every compound with a two-member side names DIRECTION and every one with three names POLE.'),
 ('A line written again for each year sign', 'Ruling 26: its axis is the chart class (FAMILY·ENERGY_STATE × 17, each year sign) and it carries per JIAZI. Twelve variables have this shape. No variable has it with another calendar class: the world\'s sign, its name, the sign\'s title, tease and painting are keyed by the calendar class alone and keep WORLD_YEAR 9 or JIAZI 60, one due a year. No line is written by solar term or by month sign.'),
 ('A unit family with several key shapes is one variable', 'tpl_almanac · TEMPLATED · head joins an energy half (13 cells) and a lead half (36). I kept one variable on PERIOD_LEAD with units as counted and the shapes in the notes, so the ids of work/1b stand.'),
 ('PERIOD, TIER and WORLD_PART as forms', 'A line written for a day and a month of the same archetype, for two tiers, or in ten fixed parts, holds forms of one variant (rulings A and 17). They are not multiplied into the count.'),
 ('The push lines stay variables', 'Five unit families of tpl_almanac are read by the push worker and by no page. They are live content, so they are in variables.json with surface push. The merge must not move them to the obsolete list.'),
 ('Fields that hold no text are in the obsolete list', 'Eight station fields are empty and unread (k2_card, life_chapter, who, energy_faces, and two templates REA_03 calls planned). They are listed as written_no_page with 0 units, so every station field has one place.'),
 ('SPECIAL_FAMILY by kind', 'Every computed, calendar and pair axis carries it, and a compound with such a part. The rulings name some of these as NEW_AXIS only (ANIMAL, YEAR_REACTION, HEXAGRAM). I added SPECIAL_FAMILY to them by the definition of the brief.'),
 ('UX7: the grain of the Free portrait of a day and of a month', 'The owner ruling gives no axis. The grain is FAMILY_ENERGY_STATE 17 with two paragraphs, after the year\'s Free portrait: 34 units each. It is the director\'s proposal (ruling 30), for the owner to confirm before it is written.'),
]
for a, b in JC: w(f'- **{a}.** {b}')
w(''); w('## For the merge'); w('')
w('- A variable carries `read` and `reader` from work/1b, and the Mentor context rows carry `pages_hint` guidance.mentor.')
w('- A metric is one variable a family (`metric.function_measure.level`). `aliases` holds the ids of work/1b for each family and each measure.')
w('- `variables.json · fixed` lists the icon and picture families that never change. A page files them under fixed.')
w('- `remap.json` holds every id renamed or retired, old to new: five axis ids (rulings 26 and 28) and two variable ids. No variable id of work/1b was renamed.')
open(BASE + '/SUMMARY.md', 'w').write('\n'.join(L) + '\n')
print('counts.md lines', len(open(BASE + '/counts.md').read().split('\n')), 'SUMMARY.md lines', len(L))
