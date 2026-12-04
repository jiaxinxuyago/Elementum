#!/usr/bin/env python3
"""Phase 2A · build variables.json from work/1b, vars_def.py, axes.json and the engine facts."""
import json, os, sys, collections, glob, re
HERE = os.path.dirname(os.path.abspath(__file__)); BASE = os.path.dirname(HERE); sys.path.insert(0, HERE)
from vars_def import REG, REMEDY_SPLIT, UNIT, TPL, PER, CAL_ALONE, T, R_, V, TP
B1 = os.path.join(BASE, '..', '..', '1b') + '/'
VE = json.load(open(B1 + 'variables_existing.json')); ME = json.load(open(B1 + 'metrics_existing.json')); IE = json.load(open(B1 + 'icons_existing.json')); GE = json.load(open(B1 + 'images_existing.json'))
AX = {a['id']: a for a in json.load(open(BASE + '/axes.json'))['axes']}
F = json.load(open(BASE + '/facts.json'))
CARRY = ('NEW_AXIS', 'SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED')
out = []; problems = []; ids = set()
def mk(id, type, name, axis, forms=1, form_axis=None, alternates=1, units=None, written=None, status=None, source=None, notes='', wu=0, outcomes=None, flags=(), flag_note=None, extra=None):
    if axis not in AX: problems.append(f'{id}: axis {axis} not in axes.json'); return None
    count = AX[axis]['count']; calc = count * forms * alternates
    if units is None: units = calc
    if units != calc and not notes: problems.append(f'{id}: units {units} != {count}×{forms}×{alternates} and no reason')
    if written is None: written = units
    if written > units: problems.append(f'{id}: written {written} > units {units}')
    if status is None: status = 'live' if written >= units else 'partial'
    fl = []; fn = {}
    for ax_id in [axis] + ([form_axis] if form_axis else []):
        for f in AX[ax_id]['flags']:
            if f in CARRY and f not in fl and ax_id == axis: fl.append(f); fn[f] = f"{ax_id}: {AX[ax_id]['flag_note'][f]}"
    for f in flags:
        if f not in fl: fl.append(f)
    fn.update(flag_note or {})
    if form_axis and form_axis not in AX: problems.append(f'{id}: form axis {form_axis} not in axes.json')
    if id in ids: problems.append(f'{id}: id used twice')
    ids.add(id)
    v = {'id': id, 'type': type, 'name': name, 'axis': axis, 'count': count, 'forms': forms, 'form_axis': form_axis, 'alternates': alternates, 'units': units, 'written': written, 'status': status, 'source': source}
    if outcomes is not None: v['outcomes'] = outcomes
    v.update({'pages': [], 'flags': fl, 'flag_note': fn, 'notes': notes})
    if wu: v['written_unreachable'] = wu
    if extra: v.update(extra)
    out.append(v); return v
st = lambda path, key: {'kind': 'station', 'path': path, 'key': key}
code = lambda path, key: {'kind': 'code', 'path': path, 'key': key}
# ── 1 · the registry ──
reg = {r['id']: r for r in VE['registry']}; reg_seen = set()
for vid, (typ, name, axis, forms, fa, alt, units, wu, note) in REG.items():
    r = reg[vid]; counted = r['units'] + r['labels'] + r['labels_in_chinese']; reg_seen.add(vid)
    if vid in ('CONDITION.term', 'CONDITION.defline'): counted -= 2  # the two remedy files, recorded as REMEDY.term and REMEDY.defline
    if vid == 'POSITION.slot_zh': counted = 7
    written = counted - wu
    v = mk(vid, typ, name, axis, forms, fa, alt, units, written, None, st(f"{r['axis_folder']}/*.json", f"candidates.{r['key']}"), note, wu, extra={'read': r['read_by_new_design'], 'reader': r.get('reader') or []})
    if v and v['written'] != v['units']: problems.append(f"{vid}: registry written {v['written']} != units {v['units']} (station holds {counted})")
for vid, (twin, typ, name) in REMEDY_SPLIT.items():
    r = reg[twin]
    mk(vid, typ, name, 'REMEDY', 1, None, 1, None, 2, None, st('CONDITION/{channel,refill}.json', f"candidates.{r['key']}"), f'The remedy half of the station key {twin}: the folder CONDITION holds the two remedy files beside the three conditions (ruling 2).', extra={'read': r['read_by_new_design'], 'reader': r.get('reader') or [], 'station_twin_of': twin})
reg_not_read = [r['id'] for r in VE['registry'] if r['id'] not in reg_seen]
# ── 2 · templated files ──
tpl_obsolete = []; tpl_seen = 0
for t in VE['templated']:
    f = t['id']
    for x in t['templates']:
        name = x['name']; vid = f'{f} · {name}'; read = x['read_by_new_design']; key = f'{f}|{name}'
        is_unit = 'units' in x and 'strings' not in x
        if is_unit:
            if key not in UNIT: tpl_obsolete.append((vid, read)); continue
            typ, nm, axis, forms, fa, alt, units, wu, note = UNIT[key]; station = x['units']
            push = note == 'PUSH'
            if push: note = 'Read by the push worker (tools/build-push-copy.mjs) and sent as a notification. No page of the app draws it.'
            note = note.replace('{bridge_n}', f"{sum(v for k, v in F['structure']['bridge'].items() if k != 'none'):,}")
            shapes = '. Key shapes: ' + ', '.join(f"{s['key_shape']} {s['written']}" for s in x['key_shapes']) if len(x.get('key_shapes') or []) > 1 else ''
            fam = F['families'].get(f'{f} · {name}', {})
            eng = f"Engine: {fam.get('reached_with_young')} of {fam.get('written')} written units drawn in the main and young runs" if fam and not push else ''
            v = mk(vid, typ, nm, axis, forms, fa, alt, units, None, None, st(f'TEMPLATED/{f}.json', f"candidates.units[\"{x.get('example_key', name)}\"] and its family"), ((note.rstrip('. ') + shapes).strip('. ') + ('.' if (note + shapes).strip() else '')), wu,
                   extra={'read': read, 'reader': x.get('reader') or [], 'station_units': station, 'engine': eng, **({'surface': 'push'} if push else {})})
            if v and key in PER:
                # ruling 26: the axis is the chart class, units is the need of one sign, written is counted over every sign written
                signs = PER[key]; v['written'] = station - wu; v['status'] = 'live'
                per = {'per': 'JIAZI', 'per_count': AX['JIAZI']['count'], 'per_written': len(signs), 'per_signs_written': signs, 'shown_as': f"{AX[axis]['display']} × {AX[axis]['count']}, each year sign",
                       'per_due_next': 'By 4 February 2027 the lived form of 丙午. By 1 July 2027 the year after, 戊申 (ruling 24).'}
                for k2, x2 in per.items(): v[k2] = x2
                for f2 in ('NEW_AXIS', 'SPECIAL_FAMILY'):
                    if f2 not in v['flags']: v['flags'].append(f2)
                v['flag_note']['SPECIAL_FAMILY'] = (v['flag_note'].get('SPECIAL_FAMILY', '') + ' Written again for each year sign (JIAZI): ' + AX['JIAZI']['flag_note']['SPECIAL_FAMILY']).strip()
                v['flag_note'].setdefault('NEW_AXIS', 'JIAZI: ' + AX['JIAZI']['flag_note'].get('NEW_AXIS', 'No folder in the station and no name in REA_01.'))
                if v['units'] * len(signs) > v['written'] + wu or v['written'] > v['units'] * len(signs): problems.append(f"{vid}: per model: units {v['units']} × {len(signs)} signs against written {v['written']} + {wu}")
            elif v:
                w = station - wu; v['written'] = min(w, v['units']); v['status'] = 'live' if v['written'] >= v['units'] else 'partial'
                if w > v['units']: problems.append(f"{vid}: station {station} less {wu} unreachable = {w} > units {v['units']}")
                if key in CAL_ALONE:
                    v['ruling'] = CAL_ALONE[key]; v['notes'] = (v['notes'] + ' Keyed by the calendar class alone: one is due a year (ruling 26).').strip()
            tpl_seen += 1
        else:
            jsx21 = f in ('tpl_hour_chip', 'tpl_relation_row') and name == 'pattern'
            if read not in ('yes', 'reader_exists_not_drawn') and not jsx21: tpl_obsolete.append((vid, read)); continue
            o = TPL.get(key)
            axis = (o[2] if o else None) or x.get('axis') or 'TEMPLATED'; forms = o[3] if o else (x.get('forms') or 1); fa = o[4] if o else ('PART' if (x.get('forms') or 1) > 1 else None)
            typ = o[0] if o else (TP if x.get('slots') else R_); nm = o[1] if o else f"{f.replace('tpl_', '').replace('_', ' ')}: {name.replace('_', ' ')}"
            units = o[6] if o else None; note = o[8] if o else ''
            if x.get('slots'): note = (note + ' ' if note else '') + 'Slots: ' + ', '.join(x['slots']) + '.'
            src = st(f'TEMPLATED/{f}.json', f'candidates.{name}'); flags = []; fn = {}
            if jsx21:
                jsx = {'tpl_hour_chip': ('components/reading/ReadingPillarChartCard.jsx', 116, '"Cast without your hour. Close, not exact."'), 'tpl_relation_row': ('components/journey/JourneyStage.jsx', 560, '"{El} is your {function}." (also line 1198)')}[f]
                src = code(jsx[0], f'line {jsx[1]}: {jsx[2]}'); flags = ['NOT_IN_STATION']; fn = {'NOT_IN_STATION': 'The page writes the sentence in JSX and reads no station text.'}
                note = f'Ruling 21: the sentence is drawn from JSX. The station twin TEMPLATED/{f}.json holds it in older words that no code reads, and it is the home the code must come to read. The twin is not obsolete. ' + note
            v = mk(vid, typ, nm, axis, forms, fa, 1, units, None, None, src, note.strip(), 0, flags=flags, flag_note=fn, extra={'read': 'yes' if jsx21 else read, 'reader': x.get('reader') or [], 'station_units': x.get('strings')})
            if v and not jsx21:
                v['written'] = min(x['strings'], v['units']); v['status'] = 'live' if v['written'] >= v['units'] else 'partial'
                if x['strings'] != v['units']: problems.append(f"{vid}: station strings {x['strings']} != units {v['units']}")
            tpl_seen += 1
# ── 3 · measures (ruling 9: the mark is a metric with its outcomes) ──
M = F['measures']; eng = lambda path, key: {'kind': 'engine', 'path': path, 'key': key}
def metric(id, name, axis, outcomes, source, notes, aliases, flags=(), flag_note=None, units=None):
    return mk(id, 'metric', name, axis, 1, None, 1, units, 0, 'live', source, notes, 0, outcomes=outcomes, flags=flags, flag_note=flag_note, extra={'aliases': aliases, 'written_note': 'a metric is computed, never written'})
metric('metric.function_measure.level', 'Function measure: the level mark of a trait and the thread mark of a style', 'FUNCTION_MEASURE', [{'axis': 'LEVEL', 'count': 5, 'of': 'the ten trait measures'}, {'axis': 'THREAD_STAND', 'count': 5, 'of': 'the five style threads'}], eng('engine/functionMetrics.js', 'functionMetrics'),
       f"The rule stays in code (MMR-1 A). Engine, dense run: {M['function']['level_cells_reached_dense']} of 75 measure by level cells met. Not met: {', '.join(x.replace('|', ' at level ') for x in M['function']['levels_not_reached'])} (the Body style thread reads the core, which takes 2, 3 or 5: audit defect D1).", ['FUNCTION_MEASURE'] + [m['id'] for f in ME['families'] if f['id'] == 'FUNCTION_MEASURE' for m in f['members']])
metric('metric.day_measure.level', 'Day measure: the level mark and the thread mark', 'DAY_MEASURE', [{'axis': 'LEVEL', 'count': 5, 'of': 'Drive, Mood, Stamina, Intimacy'}, {'axis': 'THREAD_STAND', 'count': 5, 'of': 'Instinct against Intellect'}], eng('engine/dayMetrics.js', 'dayMetrics'),
       f"The rule is a draft and waits for a BaZi reader's check (MMR-2 A). Engine, main run: {M['day']['level_cells_reached']} of 25 measure by level cells met.", ['DAY_MEASURE'] + [m['id'] for f in ME['families'] if f['id'] == 'DAY_MEASURE' for m in f['members']])
metric('metric.pair_measure.level', 'Pair measure: the level mark and the thread mark', 'PAIR_MEASURE', [{'axis': 'LEVEL', 'count': 5, 'of': 'Chemistry, Comfort, Trust, Growth, Lasting'}, {'axis': 'THREAD_STAND', 'count': 5, 'of': 'Who gives, Who leads'}], eng('engine/compatMetrics.js', 'compatMetrics'),
       f"The rule is a draft and waits for a BaZi reader's check (MMR-2 A). Engine, main run: {M['pair']['level_cells_reached']} of 35 measure by level cells met.", ['PAIR_MEASURE'] + [m['id'] for f in ME['families'] if f['id'] == 'PAIR_MEASURE' for m in f['members']])
metric('metric.domain_measure.level', 'Domain measure: weight, this year, how it comes', 'DOMAIN_MEASURE', [{'axis': 'LEVEL', 'count': 5, 'of': 'Weight'}, {'axis': 'LEVEL', 'count': 4, 'of': 'This year: level 0 to 3, with a direction (open, tested, mixed, quiet)'}, {'axis': 'THREAD_STAND', 'count': 5, 'of': 'How it comes, or not shown'}], code('components/journey/JourneyStage.jsx', 'domMeasure'),
       f"Read inside the component, from numbers the engine holds. Engine, main run: weight met at {', '.join(M['domain']['weight'])}. How it comes met at 1 to 5 and not shown.", ['DOMAIN_MEASURE'] + [m['id'] for f in ME['families'] if f['id'] == 'DOMAIN_MEASURE' for m in f['members']])
rv = M['pair']['ring_values']
metric('metric.pair_ring.number', 'The pair\'s number in the ring', 'PAIR_MEASURE', {'range': '50 to 90 in steps of 2', 'count': 21}, eng('engine/compatMetrics.js', 'ringNumber'), f"Units 1, not 7: one number a pair, worked from the five level measures (MMR-3 A). Engine, main run: {len(rv)} of 21 values met, {rv[0]} to {rv[-1]}. The older table of 15 pairs stays as the fallback.", ['PAIR_RING', 'ring_number'], units=1)
metric('metric.element_share.percent', 'Element shares (the five percents of the wheel)', 'ELEMENT', {'range': 'five whole percents that sum to 100', 'count': None}, eng('engine/buildEnergyChart.js', 'buildEnergyChart'), 'One percent an element. The wheel\'s disc size and seat are drawn from it.', ['ELEMENT_SHARE', 'wheel_numbers'])
metric('metric.volume.band', 'Amount band of an energy', 'ELEMENT', {'axis': 'VOLUME', 'count': 5}, eng('engine/energyRoles.js', 'volumeOf'), 'One band an energy. Engine, dense run: 5 of 5 bands met, and the core met at all five.', ['VOLUME'])
metric('metric.role.pole', 'Role of an energy (grow, release, keep)', 'ELEMENT', {'axis': 'POLE', 'count': 3}, eng('engine/energyRoles.js', 'classifyEnergyRoles'), 'The engine gives one of five roles and the page folds them to grow, release or keep. Engine, dense run: 3 of 3 met.', ['ROLE', 'relation_mark'])
metric('metric.condition.band', 'The condition of the chart', 'TEMPLATED', {'axis': 'CONDITION', 'count': 3}, eng('engine/energyRoles.js', 'resolveBand'), 'One outcome a chart. Engine, dense run: all 30 Day Master by condition cells met, the rarest 797 charts.', ['CONDITION'])
metric('metric.dm_strength.score', 'The Day Master\'s strength score', 'TEMPLATED', {'range': '0 to 7', 'count': 8}, eng('engine/calculator.js', 'computeDMStrength'), f"Three tests (得令 4, 得地 2, 得势 1). Engine, main run: scores {', '.join(M['strength_score'])} met.", ['DM_STRENGTH'])
metric('metric.lift.step', 'The lift of a period', 'PERIOD', {'axis': 'LIFT', 'count': 5}, eng('engine/almanac/index.js', 'liftOf'), 'One step a period. Life Chapters reads it for a decade too. Engine, calendar run: 5 of 5 steps met.', ['LIFT', 'lift_arrows'])
metric('metric.loudness.level', 'Loudness of a period', 'PERIOD', {'range': '1 to 5 for a day, 1 to 4 for a month or a year', 'count': 5}, eng('engine/almanac/index.js', 'readPeriod'), f"Engine, calendar run: a day met {', '.join(F['period']['loud_day'])}. A month met {', '.join(F['period']['loud_month'])}.", ['LOUDNESS', 'ripples'])
metric('metric.parts_of_life.level', 'The eight parts of life of a period', 'DOMAIN', {'range': 'level 0 to 3 with a direction: open, tested, mixed, quiet', 'count': 10}, eng('engine/almanac/index.js', 'readPeriod'), f"One mark a part of life. Engine, main run: {len(F['period']['parts_of_life_cells']['day'])} level and direction pairs met for a day.", ['PARTS_OF_LIFE'])
metric('metric.period_keywords.words', 'The keywords of a day, a month, a year', 'TEMPLATED', {'range': 'two or three words from the ten trait names and five function names', 'count': None}, eng('engine/functionMetrics.js', 'periodKeywords'), 'MET4 A: the reader\'s own bar names, never written by hand. The words come from FUNCTION_METRICS.bars and the function names.', ['PERIOD_KEYWORDS'])
metric('metric.star_count.number', 'The count of stars in the chart', 'TEMPLATED', {'range': f"{M['star_count'][0]} to {M['star_count'][-1]} of 19", 'count': None}, eng('engine/depth/stars.js', 'starsOf'), f"Engine, main run: {M['star_count'][0]} to {M['star_count'][-1]} met.", ['STAR_COUNT'])
metric('metric.decade_strip.position', 'The decade strip (the decades, and the year of the decade)', 'TEMPLATED', {'range': '7 to 9 decades, year 1 to 10 of the decade', 'count': None}, code('components/reading/chaptersResolve.js', 'resolveEnergyChapters'), 'Drawn as beads (k of 10).', ['DECADE_STRIP', 'bead_count'])
metric('metric.blueprint_figures.marks', 'The Blueprint\'s figures (gates and bonds, share, season asks, seek and ease)', 'TEMPLATED', {'range': '1 or 2 top elements, 1 to 5 season asks, the bonds between gates', 'count': None}, code('components/reading/depthResolve.js', 'resolveBlueprint'), f"Engine, main run: a season asks for {', '.join(sorted(F['season']['asks_a_chart']))} stems.", ['BLUEPRINT_FIGURES', 'gates_figure'])
metric('metric.year_sign.figure', 'The year\'s sign and hexagram figures', 'JIAZI', {'axis': 'HEXAGRAM', 'count': 64}, eng('engine/almanac/yearSign.js', 'yearSign'), 'Units 1 a year, not 60: the figure of the year in progress, its animal, and the reader\'s hexagram with one of six lines. Engine: 384 of 384 hexagram lines met.', ['YEAR_SIGN', 'land_map'], units=1)
mk('derived.birth_chart', 'derived', 'The birth chart (four pillars, their gods and hidden stems)', 'NONE', 1, None, 1, 0, 0, 'live', eng('engine/calculator.js', 'calculateBaziChart'), 'Worked from the birth data, never written. A pillar\'s sign is one of JIAZI 60 and a seat\'s god one of GOD 10. Engine, dense run: all 60 signs met in each pillar.', extra={'aliases': ['BIRTH_CHART']})
# ── 4 · planned content the owner has ruled ──
def planned(id, typ, name, axis, forms, fa, alt, units, source, notes, ruling, written=0, flags=(), fn=None):
    return mk(id, typ, name, axis, forms, fa, alt, units, written, 'planned', source, notes, 0, flags=flags, flag_note=fn, extra={'ruling': ruling})
planned('MEASURES.function_line', R_, 'Function measure line (a line for each band of a measure)', 'FUNCTION_MEASURE_BAND', 1, None, 1, None, st('FUNCTION_METRICS/*.json', 'retired_gloss.lines (75 drafts to revive)'), 'CBR-1 A: a written line for each level of a measure. 75 drafts sit in the station under retired_gloss (10 traits by 2 sides by 3 bands, 5 style threads by 3 stands) and are to be revived, reviewed and gated. Not drawn today: the page shows the bar, its stand and the ask line.', 'CBR-1 A')
planned('MEASURES.day_line', R_, 'Day measure line (a line for each band, in two alternates)', 'DAY_MEASURE_BAND', 1, None, 2, None, st('(not in the station)', 'to be written'), 'CBR-1 A: 30 new lines. They wait for the methods tests and the BaZi reader\'s check of the day rules (MMR-2 A).', 'CBR-1 A')
planned('MEASURES.pair_line', R_, 'Pair measure line (a line for each band or stand)', 'PAIR_MEASURE_BAND', 1, None, 1, None, st('(not in the station)', 'to be written'), 'CBR-1 A: 21 new lines. They wait for the methods tests and the BaZi reader\'s check of the pair rules (MMR-2 A).', 'CBR-1 A')
planned('MEASURES.domain_line', R_, 'Domain measure line (a line for each band)', 'DOMAIN_MEASURE_BAND', 1, None, 1, None, st('(not in the station)', 'to be written'), 'CBR-1 A: 9 new lines. Today the page shows a cue word built in code.', 'CBR-1 A')
planned('MEASURES.day_ask', R_, 'Day measure ask line (what the measure measures)', 'DAY_MEASURE', 1, None, 1, None, st('(not in the station)', 'to be written'), 'CBR-1 A: 5 ask lines.', 'CBR-1 A')
planned('MEASURES.pair_ask', R_, 'Pair measure ask line (what the measure measures)', 'PAIR_MEASURE', 1, None, 1, None, st('(not in the station)', 'to be written'), 'CBR-1 A: 7 ask lines.', 'CBR-1 A')
planned('MEASURES.domain_ask', R_, 'Domain measure ask line (what the measure measures)', 'DOMAIN_MEASURE', 1, None, 1, None, st('(not in the station)', 'to be written'), 'CBR-1 A: 3 ask lines.', 'CBR-1 A')
planned('tpl_almanac · GOD · month_line', R_, 'Month line for a part of life (the fuller line)', 'GOD_DOMAIN_PERIOD_SIDE', 1, None, 1, None, st('TEMPLATED/tpl_almanac.json', 'to be written (60 new units)'), 'CBR-2 A: the fuller line for a part of life in a month, 10 gods by their 3 parts of life by 2 sides. The slot exists on the month page and shows the short pair (tpl_almanac · GOD · favours) today.', 'CBR-2 A')
planned('ELEMENT_GOD.edge_latent', R_, 'Edge lead for an energy to grow that the chart holds thin or absent', 'ELEMENT_GOD', 1, None, 1, None, st('ELEMENT_GOD/*.json', 'candidates.edge (a new key, to be written)'), 'CBR-3 A: 50 leads. Today the edge block is held back for such an energy.', 'CBR-3 A')
ux7 = 'UX7 A: a Free portrait of two personal paragraphs. Ruling 30: the grain is the period\'s energy by its function and its state, 17 cells, two paragraphs each, after the year\'s Free portrait (feel and makeup). It is the director\'s proposal and is listed with the judgement calls for the owner.'
planned('tpl_almanac · ENERGY · day_portrait', R_, 'Free portrait of a day (two paragraphs)', 'FAMILY_ENERGY_STATE', 2, 'PART', 1, None, st('TEMPLATED/tpl_almanac.json', 'to be written'), ux7, 'UX7 A')
planned('tpl_almanac · ENERGY · month_portrait', R_, 'Free portrait of a month (two paragraphs)', 'FAMILY_ENERGY_STATE', 2, 'PART', 1, None, st('TEMPLATED/tpl_almanac.json', 'to be written'), ux7, 'UX7 A')
# ── 5 · icons ──
ICON = {'el': ('Element mark', None), 'fn': ('Function mark', None), 'dom': ('Part-of-life mark', None), 'dm-measure': ('Day measure mark', None), 'cm': ('Pair measure mark', None), 'ic-condition': ('Condition mark', None), 'ar': ('Grow and release arrow', 'Units 2, not 3: grow draws ar-up, release ar-down, and keep has no arrow.'), 'sign': ('Day sign', None), 'inline-el': ('First run element sign (drawn inline)', None), 'inline-yy': ('Taichi mark (drawn inline)', None)}
fixed_icons = []; icon_obsolete = []
for f in IE['families']:
    fam = f['family']
    if fam in ICON:
        nm, note = ICON[fam]; axis = f['axis']; n_use = int(f['in_use']) if not isinstance(f['in_use'], int) else f['in_use']
        ids_use = [i for i in f['ids'] if i not in (f['not_in_use'] or [])]
        mk(f'icon.{fam}', 'icon', nm, axis, 1, None, 1, len(ids_use) if note else None, len(ids_use), None, {'kind': 'icon', 'path': 'icons/readingIcons.js' if int(f['in_reading_collection'] or 0) else ('components/journey/journeyDefs.js' if not fam.startswith('inline') else 'drawn inside a component'), 'key': ', '.join(ids_use)}, note or (f"The family also holds {', '.join(f['not_in_use'])}, which no page draws." if f['not_in_use'] else ''), 0, extra={'picked_by': f['picked_by']})
    elif f['axis'] == 'none' and int(f['in_use'] or 0) > 0: fixed_icons.append({'family': fam, 'name': f['name'], 'ids': [i for i in f['ids'] if i not in (f['not_in_use'] or [])], 'note': 'Fixed: it does not change with the chart. A page lists it under fixed.icons.'})
# ── 6 · pictures ──
IMG = {'Day Master paintings D1 to D3': ('image.dm_painting', 'Day Master painting (three a Day Master)', 'STEM', 3, 'PART', None, ''), 'Day Master stage': ('image.dm_stage', 'Day Master stage', 'STEM', 1, None, None, ''), 'Stem seal': ('image.stem_seal', 'Day Master seal', 'STEM', 1, None, None, ''),
       'Stem medallion': ('image.stem_medallion', 'Day Master medallion', 'STEM', 1, None, None, ''), 'Scroll strip': ('image.scroll_strip', 'Scroll strip (a Day Master with an energy)', 'STEM_ELEMENT', 1, None, None, 'ASR-1 A: the scroll strip stands for all fifty, and the pair painting slot retires.'),
       'Energy hero': ('image.energy_hero', 'Energy hero painting', 'ELEMENT_POLARITY', 1, None, None, ''), 'Domain painting': ('image.domain', 'Part-of-life painting', 'DOMAIN', 1, None, None, ''), 'Star family painting': ('image.star_family', 'Star family painting', 'STAR_FAMILY', 1, None, None, ''),
       'Life chapter painting': ('image.life_chapter', 'Life chapter painting', 'GATE', 1, None, None, ''), 'Compatibility painting': ('image.compat', 'Pair painting of the compatibility reading', 'COMPAT_ART', 1, None, None, 'Engine: compatArt over all 25 ordered pairs gives 11 pictures, and 11 are on disk.'),
       'Year element painting': ('image.year_element', 'Year element painting', 'ELEMENT', 1, None, None, 'The fallback where a year sign has no painting.'), 'Dot signs': ('image.dot_sign', 'Ink dot of an element', 'ELEMENT', 1, None, None, ''),
       'Year sign painting': ('image.year_sign', 'Year sign painting', 'JIAZI', 1, None, None, 'ASR-3 A: one painting a year sign. The Year page shows three years (2025, 2026, 2027), and one of the three is painted (the Fire Horse). The Fire Goat is due before 4 February 2027. The full class is 60 and grows one a year.'),
       'Library tiles': ('image.library_tile', 'Library tile (a pool of tiles an element)', 'ELEMENT', 1, None, 74, 'Units as counted: 74 files. A pool of tiles for each element, not one a variant.')}
fixed_images = []
for f in GE['families']:
    if f['family'] in IMG:
        vid, nm, axis, forms, fa, units, note = IMG[f['family']]; present = int(f['files_present'])
        v = mk(vid, 'image', nm, axis, forms, fa, 1, units, None, None, {'kind': 'asset', 'path': f['path_pattern'], 'key': f['helper']}, note, 0, extra={'files_on_disk': present, 'seen_new_design': f['seen_new_design'], 'fallback': f['fallback']})
        if v: v['written'] = min(present, v['units']); v['status'] = 'live' if v['written'] >= v['units'] else 'partial'
        if v and vid == 'image.year_sign': v['ruling'] = 'ASR-3 A'; v['notes'] += ' Keyed by the calendar class alone: one is due a year (ruling 26).'
    elif not f.get('obsolete_feed') or str(f.get('obsolete_feed')) == 'False':
        fixed_images.append({'family': f['family'], 'path': f['path_pattern'], 'files': int(f['files_present']), 'note': 'Fixed: it does not change with the chart. A page lists it under fixed.images.' + (' ' + f['status_basis'] if f.get('status_basis') and f['status_basis'] != 'None' else '')})
# ── 7 · text held in code (ruling 12) and the Mentor context (ruling 16) ──
NIS = {'NOT_IN_STATION': 'A reader sees this text and it lives in code, with no station file.'}
def ctext(id, typ, name, axis, forms, fa, units, path, key, notes, flags=('NOT_IN_STATION',), fn=None, written=None, extra=None):
    return mk(id, typ, name, axis, forms, fa, 1, units, written, 'live', code(path, key), notes, 0, flags=flags, flag_note={**NIS, **(fn or {})}, extra=extra)
ctext('code.CodexScreen.ENTRIES', R_, 'Codex entry (title, sign, body)', 'CODEX_ENTRY', 3, 'PART', None, 'components/dashboard/CodexScreen.jsx', 'ENTRIES', 'Eight teaching entries, each with a title, a Chinese sign and a body. Fixed text: the Five Elements entry lists the five elements.')
ctext('code.journeyData.words_sheet', R_, 'The words on this page (the words sheet of the Reading tab)', 'TEMPLATED', 8, 'PART', None, 'components/journey/journeyData.js', 'buildGlossary (lines 260 to 283)', 'Eight entries: Core, the condition, Grow, Release, Seat, Gate, Decade, Star. The condition entry prints CONDITION.defline and, for Balanced, CONDITION.fold_verdict.')
ctext('code.depthResolve.GLOSS', V, 'Short gloss of a god, printed inside reading lines', 'GOD', 1, None, None, 'components/reading/depthResolve.js', 'GLOSS', 'Ten glosses. Read by the draft lines of the resolvers and by the labels of Domains and the Blueprint.')
ctext('code.dayMetrics.STAGE_EN', V, 'English word of a life stage, printed in the facts of a day measure', 'LIFE_STAGE', 1, None, None, 'engine/dayMetrics.js', 'STAGE_EN', '')
ctext('code.dayMetrics.facts', TP, 'The facts behind a day measure (Advisor)', 'DAY_MEASURE', 1, None, 142, 'engine/dayMetrics.js', 'dayMetrics · bars[].facts', 'Units 142: the audit of 2026-12-03 counted 142 distinct sentences over 2,000 days. Sentence frames filled from the day and the chart. Not recounted here.', flags=('NOT_IN_STATION', 'COUNT_UNPROVEN'), fn={'COUNT_UNPROVEN': 'The 142 sentences are the audit\'s count, not recounted.'})
ctext('code.compatMetrics.facts', TP, 'The facts behind a pair measure', 'PAIR_MEASURE', 1, None, 53, 'engine/compatMetrics.js', 'compatMetrics · bars[].facts', 'Units 53: the audit of 2026-12-03 counted 53 distinct sentences over 1,797 pairs. Not recounted here.', flags=('NOT_IN_STATION', 'COUNT_UNPROVEN'), fn={'COUNT_UNPROVEN': 'The 53 sentences are the audit\'s count, not recounted.'})
ctext('code.CompatB1.WHERE', V, 'The word of a thread stand (You, clearly to Them, clearly)', 'THREAD_STAND', 1, None, None, 'components/dashboard/tabs/CompatB1.jsx', 'WHERE', '')
ctext('code.almanacResolve.LIFT_WORD', V, 'The word of a lift step (Weighs on you to Lifts you)', 'LIFT', 1, None, None, 'components/dashboard/almanac/almanacResolve.js', 'LIFT_WORD', 'chaptersResolve.js holds the same five words.')
ctext('code.compatMetrics.TIE_WORD', V, 'The word of a tie between two branches', 'TIE', 1, None, None, 'engine/compatMetrics.js', 'TIE_WORD', '')
ctext('code.MetricBars.stand_words', TP, 'The stand of a measure in words (N of 5, Leans X, Between the two)', 'LEVEL', 1, None, None, 'components/journey/MetricBars.jsx', 'the stand line', 'A sentence built from the level or the end a thread leans to.')
ctext('code.chartDepth.STRUCTURE_NAME', V, 'Name of a structure (Chinese and English)', 'STRUCTURE', 2, 'PART', None, 'engine/depth/chartDepth.js', 'STRUCTURE_NAME', 'Two of the eleven share the English name Rival structure.')
ctext('code.stars.STARS', V, 'Name of a star (Chinese and English)', 'STAR', 2, 'PART', None, 'engine/depth/stars.js', 'STARS[].en, STARS[].zh, DAY_PILLAR_STARS, and STAR_NAME in depthResolve.js', '')
ctext('code.positions.GATES', V, 'Name of a gate, of its chapter, and its part of life', 'GATE', 3, 'PART', None, 'content/positions.js', 'GATES, CHAPTERS, and GATE_LIFE in engine/almanac/index.js', '')
ctext('code.depthResolve.stars_claim', TP, 'Claim line of the Stars page', 'TEMPLATED', 1, None, None, 'components/reading/depthResolve.js', 'resolveStars · claim', 'Built in code and labelled with the key "TEMPLATED tpl_depth · stars.claim", which no station file holds. main run: drawn for every chart.')
ctext('code.chaptersResolve.claim', TP, 'Claim line of Life Chapters', 'TEMPLATED', 1, None, None, 'components/reading/chaptersResolve.js', 'resolveEnergyChapters · claim (line 199)', 'Built in code and labelled with the key "TEMPLATED tpl_chapters · claim", which no station file holds. main run: drawn for every chart.')
MC = {'pages_hint': 'guidance.mentor', 'field_hint': 'Mentor context (sent to the model, never drawn)'}
ctext('code.dailyGuidance.RELATIONS', R_, 'Daily guidance lines sent to the Mentor', 'FAMILY', 7, 'PART', 40, 'content/dailyGuidance.js', 'RELATIONS', 'Units as counted by work/1b: 35 lines and 5 labels (label, tone, narrative, do this, avoid, for each of five relations of the day stem to the Day Master). Sent to the Mentor by consultantPayload.js:102 and never drawn (ruling 16).', extra=MC)
ctext('code.facesContent.PERSONA_READING', R_, 'Persona reading sent to the Mentor', 'GOD', 5, 'PART', None, 'content/reading/facesContent.js', 'PERSONA_READING', 'Lede tail, r, pull and x lines for each god, 50 units. Sent to the Mentor by consultantPayload.js:155 and never drawn (ruling 16).', extra=MC)
ctext('code.archetypeSource.STEM_CARD_DATA.elementIntro', R_, 'Element intro of the Day Master sent to the Mentor', 'STEM', 2, 'PART', None, 'content/archetypeSource.js', 'STEM_CARD_DATA[stem].identity.elementIntro', 'A punch line and an expand line for each Day Master. Sent to the Mentor in authoredVoice by consultantPayload.js:148 and never drawn (ruling F). The station holds it only as retired content (STEM/*.json __ore.elementIntro). The other legacy fields of the table are in the obsolete list.', extra=MC)
# ── 8 · keys (ruling 15) ──
keys = [{'id': k['id'], 'station_path': k['station_path'].replace('by_axis/json/', ''), 'axis': k['axis'], 'files': k['files'], 'labels': k['labels'], 'steers': k['steers'], 'status': 'key'} for k in VE['keys']]
fixed = {'icons': fixed_icons, 'images': fixed_images, 'note': 'Families that never change with the chart. They are not variables: a page lists them under fixed.'}
json.dump({'variables': out, 'keys': keys, 'fixed': fixed}, open(BASE + '/variables.json', 'w'), ensure_ascii=False, indent=2)
json.dump({'registry_not_read': reg_not_read, 'templated_not_read': tpl_obsolete}, open(HERE + '/not_read.json', 'w'), ensure_ascii=False)
c = collections.Counter((v['type'], v['status']) for v in out)
print('variables', len(out), 'keys', len(keys), 'registry', len(reg_seen) + 2, 'templated', tpl_seen, 'not read: registry', len(reg_not_read), 'templated', len(tpl_obsolete))
print('by type and status', sorted(c.items()))
print('units', sum(v['units'] for v in out if v['type'].startswith('text')), 'written', sum(v['written'] for v in out if v['type'].startswith('text')), 'written unreachable', sum(v.get('written_unreachable', 0) for v in out))
print('PROBLEMS', len(problems)); [print('  ', p) for p in problems[:60]]
