#!/usr/bin/env python3
"""Phase 2A · the facts counts.md and build_base.py stand on: reached cells set against written units and against the code's own rules."""
import json, collections, os, glob, re
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ST = '/home/user/elementum/Reading/Database/templates/by_axis/json/'
S = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/2a/'
E = json.load(open(BASE + '/engine_counts.json')); D = json.load(open(BASE + '/dense_counts.json')); C = json.load(open(BASE + '/calendar_counts.json'))
units = json.load(open(S + 'ec_a.json'))['units']
F = {}
# 1 · the structure: the states the code can return (read from stateV2, chartDepth.js:117 to 179) against the states reached
code = {'正官': ['formed.cured.seal', 'formed.cured.output', 'broken.virtuoso.-', 'strained.virtuoso.-', 'strained.mixed.-', 'strained.heavy.-', 'formed.none.-'],
        '七杀': ['formed.cured.output', 'formed.cured.seal', 'strained.mixed.-', 'broken.money.-', 'strained.money.-', 'broken.unchecked.-', 'strained.unchecked.-', 'strained.heavy.-', 'strained.alchemist.-', 'formed.none.output', 'formed.none.seal'],
        '正印': ['strained.excess.-', 'formed.cured.peers', 'formed.cured.officer', 'strained.money.-', 'formed.none.drained', 'formed.none.officer', 'formed.none.-'],
        '食神': ['formed.cured.-', 'formed.none.shielded', 'broken.alchemist.-', 'strained.alchemist.-', 'strained.drained.-', 'formed.none.wealth', 'formed.none.general', 'formed.none.-'],
        '伤官': ['formed.cured.jinshui', 'formed.cured.shuimu', 'formed.cured.seal', 'broken.magistrate.-', 'strained.magistrate.-', 'strained.excess.-', 'strained.drained.-', 'formed.none.wealth', 'formed.none.seal', 'formed.none.-'],
        '月刃': ['formed.none.officer', 'formed.none.wealth', 'strained.idle.-']}
code['偏印'] = code['正印'] + ['strained.starved.-']
for k in ('正财', '偏财'): code[k] = ['formed.cured.seal', 'formed.cured.peers', 'strained.heavywealth.-', 'formed.cured.guarded', 'broken.peers.-', 'strained.peers.-', 'formed.cured.output', 'strained.general.-', 'formed.none.officer', 'formed.none.output', 'formed.none.-']
for k in ('建禄', '月劫'): code[k] = ['formed.none.officer', 'formed.none.general', 'strained.unchecked.-', 'formed.none.wealth', 'formed.none.branch', 'strained.idle.-']
code_cells = {f'{k}|{c.replace(".", "|")}' for k, v in code.items() for c in v}
dense = set(D['tallies']['STRUCTURE·STATUS·BREAKER·PATH']); main = set(E['tallies']['STRUCTURE·STATUS·BREAKER·PATH'])
K = D['structure_status_keys']
fam_level = [k for k in K['written_unreached'] if re.match(r'STRUCTURE (officer|output|seal|self|wealth) ', k)]
F['structure'] = {'structures_reached': len(D['tallies']['STRUCTURE']), 'structure_status_cells': {'possible': 33, 'reached_main': len(E['tallies']['STRUCTURE·STATUS']), 'reached_dense': len(D['tallies']['STRUCTURE·STATUS']), 'unreached': sorted({f'{s}|{t}' for s in code for t in ('formed', 'strained', 'broken')} - set(D['tallies']['STRUCTURE·STATUS']))},
  'structure_status_breaker_cells': {'reached_main': len(E['tallies']['STRUCTURE·STATUS·BREAKER']), 'reached_dense': len(D['tallies']['STRUCTURE·STATUS·BREAKER'])},
  'states_with_path': {'code_allows': len(code_cells), 'reached_main': len(main), 'reached_dense': len(dense), 'code_allows_not_reached': sorted(code_cells - dense), 'reached_not_in_code_list': sorted(dense - code_cells), 'rarest': sorted(D['tallies']['STRUCTURE·STATUS·BREAKER·PATH'].items(), key=lambda x: x[1])[:5]},
  'status_notes': {'written': K['written'], 'asked_dense': len(K['asked']), 'written_reached': len(K['written_reached']), 'written_unreached': len(K['written_unreached']), 'unreached_family_level_notes_of_the_older_rules': len(fam_level), 'unreached_structure_notes_a_path_note_replaces': len(K['written_unreached']) - len(fam_level), 'asked_not_written': K['asked_not_written'], 'unreached_keys': K['written_unreached']},
  'breakers_reached': sorted(D['tallies']['BREAKER']), 'breaker_details_reached': sorted(D['tallies']['BREAKER_DETAIL']), 'structure_rule_reached': sorted(D['tallies']['STRUCTURE_RULE']), 'rescue': E['tallies']['BLUEPRINT.rescue'], 'bridge': E['tallies']['BLUEPRINT.bridge']}
# 2 · the season
F['season'] = {'cells_reached_main': len(E['tallies']['SEASON.cell']), 'cells_reached_dense': len(D['tallies']['SEASON.cell']), 'fewest_charts_in_a_cell_dense': min(D['tallies']['SEASON.cell'].values()), 'asks_a_chart': E['tallies']['SEASON.asks'], 'ask_states': E['tallies']['SEASON.ask_state'], 'god_by_shown_cells': len(D['tallies']['GOD·SHOWN'])}
# 3 · carry lines
cells = collections.Counter(); yin = collections.Counter(); yin_units = collections.Counter(); READ = {'unrooted', 'missing', 'wide', 'spared', 'thin', 'excess'}
for f in glob.glob(ST + 'ELEMENT_PAIR/*.json'):
    c = json.load(open(f)).get('candidates', {})
    for st, v in (c.get('carry') or {}).items(): cells[st] += 1
    for st, v in (c.get('carry_yin') or {}).items(): yin[st] += 1; yin_units[st] += sum(1 for x in v.values() if x)
reached = collections.Counter(k.split('|')[1] for k in D['tallies']['ELEMENT_PAIR·CARRY_STATE'])
F['carry'] = {'written_cells_by_state': dict(cells), 'states_the_code_reads': sorted(READ), 'reached_cells_by_state_dense': {k: v for k, v in reached.items() if k in READ}, 'cells_read': sum(v for k, v in cells.items() if k in READ), 'cells_never_read': sum(v for k, v in cells.items() if k not in READ),
  'yin_cells_by_state': dict(yin), 'yin_units_by_state': dict(yin_units), 'yin_units_read': sum(v for k, v in yin_units.items() if k in READ), 'yin_units_never_read': sum(v for k, v in yin_units.items() if k not in READ)}
# 4 · families: main, young, both, and rule-based splits
fam = E['families']; both = E['both']['families']; young = E['young']['families']
rows = {}
for k, v in fam.items():
    rows[k] = {'written': v['written'], 'reached_main': v['reached'], 'reached_with_young': both[k]['reached'], 'unreached_keys': both[k]['unreached_keys']}
# tpl_almanac ENERGY · year carries the same keys as tpl_chapters ENERGY · year, which is read first (almanacResolve.js energyLine, chapterUnit)
rows['tpl_almanac · ENERGY · year'].update({'reached_main': 0, 'reached_with_young': 0, 'unreached_keys': sorted(k for k in units['tpl_almanac'] if k.startswith('ENERGY ') and ' · year.' in k), 'shadowed_by': 'tpl_chapters · ENERGY · year'})
F['families'] = rows
# bonds: a base key is never read when both its tense keys are written
dk = set(units['tpl_depth']); bond = [k for k in dk if ' · bond.' in k]
base = [k for k in bond if not re.search(r'\.(lived|coming|lived_past)$', k) and not k.endswith('none_hard')]
shadow = [k for k in base if (k + '.lived') in dk and (k + '.coming') in dk]
F['bond'] = {'written': len(bond), 'base_keys': len(base), 'base_keys_shadowed_by_both_tense_keys': len(shadow), 'reached_with_young': rows['tpl_depth · TEMPLATED · bond']['reached_with_young'], 'unreached_not_shadowed': sorted(set(rows['tpl_depth · TEMPLATED · bond']['unreached_keys']) - set(shadow))}
sk = units['tpl_stars']; rd = [k for k in sk if ' · reading.' in k]
F['star_reading'] = {'written': len(rd), 'hour_lived_written': sum(1 for k in rd if k.endswith('.hour.lived')), 'year_coming_written': sum(1 for k in rd if k.endswith('.year.coming')), 'reached_with_young': rows['tpl_stars · STAR · reading']['reached_with_young'], 'unreached_other': sorted(k for k in rows['tpl_stars · STAR · reading']['unreached_keys'] if not k.endswith('.hour.lived'))}
# 5 · the year, by sign
CT = C['tallies']; per = collections.defaultdict(set)
for k in CT['YEAR.lead']: p, c = k.split('|'); per[p].add(c)
F['year'] = {'lead_cells_by_sign': {p: len(v) for p, v in sorted(per.items())}, 'lead_cells_all_signs': sum(len(v) for v in per.values()), 'lead_cells_possible': 60 * 25, 'lead_kinds_any_sign': sorted(CT['YEAR.lead_any_sign']),
  'written_signs': {p: {'lead_cells_reachable': len(per[p]), 'unreachable_written': sorted(k for k in units['tpl_year'] if re.match(rf'(lived\.)?animal\.{p}\.', k) and k.split(p + '.')[1] not in per[p])} for p in ('乙巳', '丙午', '丁未')},
  'energy_cells_a_sign': sorted({len([1 for k in CT['YEAR.energy'] if k.startswith(p)]) for p in per}), 'seasons_cells_a_sign': sorted({len([1 for k in CT['YEAR.seasons'] if k.startswith(p)]) for p in per}), 'closing_cells_a_sign': sorted({len([1 for k in CT['YEAR.closing'] if k.startswith(p)]) for p in per}),
  'stars_that_arrive_with_a_year': sorted(CT['YEAR.star']), 'landings_any_rank': len(CT['YEAR.land']), 'god_domain_cells': len(CT['YEAR.god_domain']), 'reaction_cells': len(CT['YEAR_REACTION·FAMILY']), 'reaction_strength_cells': len(CT['YEAR_REACTION·FAMILY·STRENGTH']),
  'reaction_strength_written_unreached': sorted(k for k in units['tpl_year'] if k.startswith('react.') and k[6:] not in CT['YEAR_REACTION·FAMILY·STRENGTH']), 'meet_kinds': sorted(CT['MEET_KIND']), 'animals': len(CT['ANIMAL']), 'hexagram_line_cells': len([k for k in CT['HEXAGRAM·LINE'] if k != 'none']), 'lunar_sides': CT['LUNAR_SIDE'], 'turn_cells': len(CT['TURN_KIND·POLE'])}
F['period'] = {'family_energy_state_cells': {'day': sorted(CT['DAY.fn_state']), 'n_day': len(CT['DAY.fn_state']), 'n_month': len(CT['MONTH.fn_state']), 'n_year': len(CT['YEAR.fn_state_any_sign'])}, 'family_pole_cells': sorted(CT['DAY.fn_sign']),
  'day_lead_kinds': sorted(CT['DAY.lead_kind']), 'day_leads': sorted(set(CT['DAY.lead']) | {'mark.' + m for m in E['tallies']['MARK']}), 'month_lead_kinds': sorted(CT['MONTH.lead_kind']), 'month_leads': len(CT['MONTH.lead']), 'marks_that_lead': sorted(set(E['tallies']['MARK']) | {k[5:] for k in CT['DAY.lead'] if k.startswith('mark.')}), 'stars_that_lead_a_day': sorted(k[5:] for k in CT['DAY.lead'] if k.startswith('star.')),
  'loud_day': sorted(CT['DAY.loud']), 'loud_month': sorted(CT['MONTH.loud']), 'lift_steps': sorted(CT['DAY.lift']), 'ground': sorted(CT['DAY.ground']), 'heavy_decade_bow': CT['SEAT.heavy_decade'], 'parts_of_life_cells': {h: sorted(E['tallies'][f'PARTS_OF_LIFE.{h}']) for h in ('day', 'month', 'year')}}
# 6 · measures
T = E['tallies']
def miss(t, ids, sep='|'): return [f'{m}{sep}{l}' for m in ids for l in '12345' if f'{m}{sep}{l}' not in t]
fm = sorted({k.split('|')[0] for k in T['FUNCTION_MEASURE.level']}); pm = sorted({k.rsplit('|', 1)[0] for k in T['PAIR_MEASURE.level']}); dmm = sorted({k.split('|')[0] for k in T['DAY_MEASURE.level']})
F['measures'] = {'function': {'measures': len(fm), 'level_cells_reached': len(T['FUNCTION_MEASURE.level']), 'level_cells_reached_dense': len(D['tallies']['FUNCTION_MEASURE.level']), 'levels_not_reached': miss(D['tallies']['FUNCTION_MEASURE.level'], fm), 'band_cells_reached': len(D['tallies']['FUNCTION_MEASURE_BAND']), 'band_cells': sorted(D['tallies']['FUNCTION_MEASURE_BAND'])},
  'day': {'measures': len(dmm), 'level_cells_reached': len(T['DAY_MEASURE.level']), 'levels_not_reached': miss(T['DAY_MEASURE.level'], dmm)},
  'pair': {'measures': len(pm), 'level_cells_reached': len(T['PAIR_MEASURE.level']), 'levels_not_reached': miss(T['PAIR_MEASURE.level'], pm), 'ring_values': sorted(int(x) for x in T['PAIR_RING']), 'ties': sorted(T['TIE']), 'relations': sorted(T['PAIR_RELATION']), 'unordered_pairs': len(T['ELEMENT_PAIR_UNORDERED']), 'score_table_values': len(T['PAIR_SCORE_TABLE'])},
  'domain': {'weight': sorted({k.split('|')[1] for k in T['DOMAIN_MEASURE.weight']}), 'effort': sorted({k.split('|')[1] for k in T['DOMAIN_MEASURE.effort']}), 'weight_cells': len(T['DOMAIN_MEASURE.weight']), 'effort_cells': len(T['DOMAIN_MEASURE.effort']), 'empty_domains': sorted(k for k in T['DOMAIN.empty'] if k.endswith('true'))},
  'strength_score': sorted(T['DM_STRENGTH.score']), 'codex_tests': sorted(T['CODEX.test']), 'star_count': sorted(int(x) for x in T['STAR_COUNT']), 'life_stage': len(T['LIFE_STAGE'])}
# 7 · the pair's picture class
art = E['compat_art_all_pairs']; files = sorted(set(art.values()))
F['compat_art'] = {'ordered_pairs': len(art), 'distinct_pictures': len(files), 'reached_in_run': len(T['COMPAT_ART']), 'on_disk': sum(os.path.exists('/home/user/elementum/Elementum_App/public' + f) for f in files), 'files': files}
# 8 · chart classes
DT = D['tallies']
F['classes'] = {k: len(DT[k]) for k in ['STEM', 'STEM_BAND', 'CONDITION', 'STEM_MONTH', 'JIAZI.day', 'JIAZI.year', 'JIAZI.month', 'JIAZI.hour', 'VOLUME', 'ROLE', 'POLE', 'FAMILY_VOLUME', 'FAMILY_LEVEL_BAND', 'FAMILY_POLE', 'FAMILY_BRIDGE', 'CONDITION_FAMILY', 'ELEMENT_PAIR', 'STEM_ELEMENT', 'ELEMENT_GOD', 'GOD_POSITION', 'STAR.natal', 'STRUCTURE_RULE']}
F['classes']['ELEMENT_GOD·POLE (catalyst, friction)'] = sum(1 for k in DT['ELEMENT_GOD·POLE'] if not k.endswith('balanced')); F['classes']['roles'] = sorted(DT['ROLE']); F['classes']['core_volume'] = sorted(k for k in DT['CORE_VOLUME'] if k.startswith('core'))
F['classes']['fewest_charts_in_a_STEM_BAND_cell'] = min(DT['STEM_BAND'].values()); F['classes']['band_role_cells'] = sorted(DT['STEM_BAND·ROLE'])
F['classes']['DECADE_LINE (god, part of life, side, tense)'] = len(T['DECADE_LINE']); F['classes']['TYPE.need'] = T['TYPE.need']
F['drafts'] = {'asked_and_not_written_main': {k: len(v) for k, v in E['asked_not_written'].items()}, 'asked_and_not_written_young': {k: len(v) for k, v in E['young']['asked_not_written'].items()}, 'note': 'every key here is a lived.title probe of yearResolve.js:32, which falls back to the shared title. No draft line was drawn'}
F['runs'] = {'main': E['run'], 'young': E['young']['run'], 'dense': D['run'], 'calendar': C['run']}
json.dump(F, open(BASE + '/facts.json', 'w'), ensure_ascii=False, indent=1)
s = F['structure']; print('structure: states code', s['states_with_path']['code_allows'], 'reached dense', s['states_with_path']['reached_dense'], 'missing', s['states_with_path']['code_allows_not_reached'], 'extra', s['states_with_path']['reached_not_in_code_list'], '| notes', s['status_notes']['written'], s['status_notes']['written_reached'], s['status_notes']['unreached_family_level_notes_of_the_older_rules'], s['status_notes']['unreached_structure_notes_a_path_note_replaces'])
print('carry', F['carry']); print('bond', {k: v for k, v in F['bond'].items() if k != 'unreached_not_shadowed'}, F['bond']['unreached_not_shadowed'][:6]); print('star_reading', {k: (v if not isinstance(v, list) else v[:6]) for k, v in F['star_reading'].items()})
print('year', {k: v for k, v in F['year'].items() if k not in ('lead_cells_by_sign', 'written_signs', 'stars_that_arrive_with_a_year')}); print({p: (v['lead_cells_reachable'], len(v['unreachable_written'])) for p, v in F['year']['written_signs'].items()})
print('period', {k: v for k, v in F['period'].items() if k not in ('family_energy_state_cells', 'family_pole_cells', 'parts_of_life_cells', 'day_leads')}); print('measures', {k: ({a: b for a, b in v.items() if a != 'band_cells'} if isinstance(v, dict) else v) for k, v in F['measures'].items()})
print('art', {k: v for k, v in F['compat_art'].items() if k != 'files'}); print('classes', F['classes']); print('drafts', F['drafts'])
still = {k: (v['written'], v['reached_main'], v['reached_with_young']) for k, v in rows.items() if v['reached_with_young'] < v['written']}; print('still unreached with young:', still)
