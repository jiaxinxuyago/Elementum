# G5, the J lists: the map records for the words jwords.mjs wrote into the station.
#   python3 jrecords.py <worktree>
# Eleven new variables with their page bindings (each bound in the fields that bind its sibling, `when` saying where the
# words stand), and the counts, notes and dev only marks of the three records that gained words. Run once: a second
# run changes nothing.
import json, sys, copy
W = sys.argv[1]
def load(p):
    raw = open(W + '/' + p, encoding='utf8').read(); d = json.loads(raw)
    assert json.dumps(d, ensure_ascii=False, indent=2) + '\n' == raw, p
    return d
def save(p, d): open(W + '/' + p, 'w', encoding='utf8').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
VP = 'Reading/Database/datamap/variables.json'; PP = 'Reading/Database/datamap/pages.json'
doc = load(VP); vs = doc['variables']; V = {r['id']: r for r in vs}
G5 = ' B26 G5 (9 December 2026), the J list: '
TPL_FLAG_NOTE = V['code.V5Views.AcrossChart']['flag_note']
J = 'B26 G5 (9 December 2026), the J list: found by the S batches as words the map never counted. Read from the code by script (work/29/G5/scripts/jwords.mjs), never retyped: '
NEW = [
  # id, type, name, axis, forms (list), path, key, sibling (bound next to it), pages and field numbers, when, notes, proof, dev_only / dormant
  dict(id='code.EnergyJourney.relation_words', type='text.template', name='The relation mark between two energies that are not the core, and the label of the core mark',
       forms=['feeds', 'shapes', 'own', 'own_none'], path='TEMPLATED/tpl_journey.json', key='candidates.relation_words', sib='code.EnergyJourney.RelationMark',
       when='the caption and label of a mark between two energies neither of which is the core (feeds, shapes), and the label of the core mark (own, own_none)',
       notes=J + '4 units, each a form, in TEMPLATED/tpl_journey.json candidates.relation_words. EnergyJourney.jsx RelationMark reads them from the content file.',
       proof='EnergyJourney.jsx:193 said, the third case: "{El} feeds {El2}" or "{El} shapes {El2}" (code.EnergyJourney.RelationMark holds the four cases with the core). :187 the label of the core mark: "{El} is your own energy", "This energy" when the mark knows no element.'),
  dict(id='tpl_relation_row · aria_tail', type='text.vocab', name='What the label of a relation row adds after the sentence (. Open its page, . Read what it means in you)',
       forms=['open_page', 'read_meaning'], path='TEMPLATED/tpl_relation_row.json', key='candidates.aria_tail', sib='tpl_relation_row · pattern', bind=[('reading.dm.energies', 9), ('reading.energy', 15)],
       when='the tail of the label a screen reader reads on the row (read only by a screen reader)',
       notes=J + '2 units, each a form, in TEMPLATED/tpl_relation_row.json candidates.aria_tail. RunSequence.jsx and EnergyJourney.jsx read them from the content file. ReadingDayMasterCard.jsx:35 types a third tail (", open its reading"), in a file no batch owns.',
       proof='RunSequence.jsx:93 the label of an energy row: the relation sentence, then ". Open its page". EnergyJourney.jsx:247 the label of the function tile: the sentence, then ". Read what it means in you".'),
  dict(id='code.JourneyStage.decade_clause', type='text.template', name='The decade after the chapter ( · a Fire decade)',
       forms=['-'], path='TEMPLATED/tpl_journey.json', key='candidates.next_decade', sib='code.JourneyStage.v5Next',
       when='the decade after the chapter, where the line names it (the album tile, the older beats)',
       notes=J + '1 unit in TEMPLATED/tpl_journey.json candidates.next_decade. {an} is chosen in code by the first letter of the name, as for the other year and decade heads. V5Views.jsx and DepthViews.jsx read it from the content file.',
       proof='V5Views.jsx:173 and DepthViews.jsx:135: after "You are in your {chapter}", " · {a|an} {persona} decade" (in DepthViews.jsx the name in bold).'),
  dict(id='code.EnergyJourney.chart_asks', type='text.vocab', name='Label of the thread of grow and release (Your chart asks)',
       forms=['-'], path='TEMPLATED/tpl_journey.json', key='candidates.chart_asks', sib='FUNCTION_METRICS.bars', bind=[('reading.energy', 20)],
       when='the label of the thread whose two ends are the role words, on the energy page',
       notes=J + '1 unit in TEMPLATED/tpl_journey.json candidates.chart_asks. EnergyJourney.jsx reads it from the content file. Its two ends are code.MergedViews.pillOf.',
       proof='EnergyJourney.jsx:325: "Your chart asks", then the thread with the ends Release and Grow.'),
  dict(id='code.DepthViews.stars_seeker_lock', type='text.vocab', name='Seeker lock lines of the stars (the page, a guest card)',
       forms=['page', 'card'], path='TEMPLATED/tpl_stars.json', key='candidates.seeker_lock', sib='code.DepthViews.stars_years_lock',
       when='the Seeker lock of the page, and the lock line on a guest card',
       notes=J + '2 units, each a form, in TEMPLATED/tpl_stars.json candidates.seeker_lock. DepthViews.jsx reads them from the content file.',
       proof='DepthViews.jsx:404 and :457: "Every guest’s reading, and the guests your decades bring, open with Seeker." DepthViews.jsx:367: "Its full reading opens with Seeker."'),
  dict(id='code.DomainsViews.life_key', type='text.vocab', name='The stretch of life of each gate under the older life line (childhood, working prime, home years, late life)',
       axis='GATE', forms=['-'], path='00_NAMED/GATE/gates.json', key='candidates.life_key', sib=None, dormant='DOMAINS_V2 (JourneyStage.jsx): the older domains hub and its life line draw these words, and the switch is off on both sites',
       dev_only='"childhood", "working prime", "home years", "late life": main\'s live build does not hold DomainsViews.jsx (the older domains hub, drawn on neither site). DomainsViews.jsx reads them through the dev part.',
       notes=J + '4 units, one a gate, in 00_NAMED/GATE/gates.json candidates.life_key, in gate order. DomainsViews.jsx reads them from the dev part.',
       proof='DomainsViews.jsx:24 KEY, printed under the four gates of the life line (:61), in gate order.'),
  dict(id='code.BlueprintFigures.CAP', type='text.vocab', name='Caption of each gate on the gates figure (Year, Month, Day, Hour)',
       axis='GATE', forms=['-'], path='00_NAMED/GATE/gates.json', key='candidates.cap', sib='metric.blueprint_figures.marks', bind=[('guidance.blueprint.seen', 1), ('guidance.blueprint.structure', 1), ('guidance.blueprint.unseen', 1), ('guidance.blueprint.pairings', 1)],
       when='the caption of each gate column (over the stems, or under the branches on the ties figure)',
       notes=J + '4 units, one a gate, in 00_NAMED/GATE/gates.json candidates.cap. BlueprintFigures.jsx reads them from the content file.',
       proof='BlueprintFigures.jsx:24 CAP, printed over each column (:101) and, on the ties figure, under each branch (:89).'),
  dict(id='code.BlueprintFigures.TIE_WORD', type='text.vocab', name='Verb of a tie on the ties figure (binds, joins, clashes, punishes, harms, repeats)',
       axis='BOND', forms=['-'], path='00_NAMED/BOND/bonds.json', key='candidates.tie_word', sib='code.BlueprintFigures.TIE_ZH',
       when='the title over the sign of each tie',
       notes=J + '6 units, one a bond kind, in 00_NAMED/BOND/bonds.json candidates.tie_word. BlueprintFigures.jsx reads them from the content file.',
       proof='BlueprintFigures.jsx:26 TIE_WORD, the title of the sign of a tie (:67).'),
  dict(id='code.BlueprintFigures.row_label', type='text.vocab', name='Labels of the two rows of the gates figure (in plain view, inside)',
       forms=['stems', 'branches'], path='TEMPLATED/tpl_depth.json', key='candidates.figure_rows', sib='metric.blueprint_figures.marks', bind=[('guidance.blueprint.seen', 1), ('guidance.blueprint.structure', 1), ('guidance.blueprint.unseen', 1)],
       when='the labels of the row of stems and the row of branches',
       notes=J + '2 units, each a form, in TEMPLATED/tpl_depth.json candidates.figure_rows. BlueprintFigures.jsx reads them from the content file. The same words stand in code.depthResolve.seat_meta (plain_view) and code.depthResolve.need_label (rooted, figure) with other meanings: not joined.',
       proof='BlueprintFigures.jsx:102 "in plain view" over the stems, :104 "inside" over the branches.'),
  dict(id='code.depthResolve.blueprint_title', type='text.template', name='Title of the Blueprint: the structure\'s name with its article and its Chinese name',
       forms=['-'], path='TEMPLATED/tpl_depth.json', key='candidates.blueprint_title', sib='code.chartDepth.STRUCTURE_NAME',
       when='the frame of the title: the article and the dot before the Chinese name',
       notes=J + '1 unit in TEMPLATED/tpl_depth.json candidates.blueprint_title. {An} is chosen in code by the first letter of the name. depthResolve.js reads it from the content file.',
       proof='depthResolve.js:339: title "{A|An} {name} · {zh}". BlueprintPage and the album tile print it (the tile cuts it at the dot).'),
  dict(id='code.chaptersResolve.land_label', type='text.template', name='Landing label of a year card ({verb} your {gate})',
       forms=['-'], path='TEMPLATED/tpl_chapters.json', key='candidates.land_label', sib='code.chaptersResolve.LAND_VERB', only=['guidance.chapters.decade', 'guidance.chapters.years'],
       when='the frame of the landing label',
       notes=J + '1 unit in TEMPLATED/tpl_chapters.json candidates.land_label. chaptersResolve.js reads it from the content file.',
       proof='chaptersResolve.js:203: the landing label "{verb} your {gate}" of a year card.'),
  dict(id='code.journeyData.keep_line', type='text.vocab', name='Line of an energy on a Balanced chart (Keep the mix.)',
       forms=['-'], path='TEMPLATED/tpl_journey.json', key='candidates.keep_line', sib='code.MergedViews.pillOf', bind=[('reading.energy', 21)],
       when='the line of the energy\'s character on a Balanced chart',
       notes=J + '1 unit in TEMPLATED/tpl_journey.json candidates.keep_line. journeyData.js characterLine reads it from the content file. CONDITION.fold_verdict of Balanced ends with "keep the mix." with a small k: another word, not joined.',
       proof='journeyData.js:855 and :857 characterLine: the verdict of an energy on a Balanced chart.'),
]
AX = {'TEMPLATED': 1, 'GATE': 4, 'BOND': 6}
pg = load(PP); P = {p['id']: p for p in pg['pages']}
def fields_of(var):
    return [(p['id'], i) for p in pg['pages'] for i, f in enumerate(p.get('fields', [])) if any(x.get('var') == var for x in f.get('vars', []))]
for n in NEW:
    if n['id'] in V: continue
    axis = n.get('axis', 'TEMPLATED'); cnt = AX[axis]; nf = len(n['forms']); units = cnt * nf
    binds = [] if n.get('dormant') else (n.get('bind') or [b for b in fields_of(n['sib']) if not n.get('only') or b[0] in n['only']])
    rec = {'id': n['id'], 'type': n['type'], 'name': n['name'], 'axis': axis, 'count': cnt, 'shown_as': f'{axis} × {cnt}', 'forms': nf, 'form_axis': 'PART' if nf > 1 else None,
           'alternates': 1, 'units': units, 'written': units, 'status': 'dormant' if n.get('dormant') else 'live'}
    if n.get('dormant'): rec['waits_behind'] = n['dormant']
    rec['source'] = {'kind': 'station', 'path': n['path'], 'key': n['key']}
    rec['pages'] = sorted({b[0] for b in binds}, key=lambda q: [p['id'] for p in pg['pages']].index(q))
    rec['flags'] = ['AXIS_CHANGED'] if axis == 'TEMPLATED' else []
    rec['flag_note'] = TPL_FLAG_NOTE if axis == 'TEMPLATED' else {}
    rec['notes'] = n['notes']; rec['proof'] = n['proof']; rec['proposed_by'] = 'G5'
    if n.get('dev_only'): rec['dev_only'] = n['dev_only']
    after = V.get(n['sib']) if n.get('sib') in V else V['code.positions.GATES']
    vs.insert(vs.index(after) + 1, rec); V[n['id']] = rec
    for (pid, i) in binds:
        f = P[pid]['fields'][i]; vars_ = f['vars']
        if any(x.get('var') == n['id'] for x in vars_): continue
        at = [x.get('var') for x in vars_].index(n['sib']) + 1 if n.get('sib') in [x.get('var') for x in vars_] else len(vars_)
        vars_.insert(at, {'var': n['id'], 'type': n['type'], 'axis': axis, 'count': cnt, 'flags': [], 'when': n['when']})
def bump(id, add, note, **more):
    r = V[id]
    if 'B26 G5' in r.get('notes', '') and note in r['notes']: return
    r['units'] += add; r['written'] += add
    for k, v in more.items():
        if v is None: r.pop(k, None)
        else: r[k] = v
    r['notes'] = (r.get('notes', '') + G5 + note).strip()
r = V['code.V5Views.AcrossChart']
bump('code.V5Views.AcrossChart', 4, 'the four labels around the lines (head "{NAME} ACROSS YOUR CHART", comes, age, returns), read from V5Views.jsx:259, 262, 265 and 273 by script, are in the station under candidates.across_chart. V5Views.jsx reads them from the content file. "Age" is drawn only where the design pass is on, and main\'s live build holds it (the same chunk draws both designs), so it stays in the live part.', forms=r['forms'] + 4)
r = V['code.AlmanacViews.CUE']
bump('code.AlmanacViews.CUE', 1, 'the label of the year row of a domain\'s measures (label.year, "This year: {cue}, weight {n} of 3"), read from DepthViews.jsx:224 by script, is in the station under candidates.cue.label. DepthViews.jsx reads it from the content file.',
     units_reason='Units 8: one word a state (4), and the four frames of the stroke label, which no state keys (label.part, label.bare, label.read, label.year).')
r = V['code.DomainsViews.claim']
if 'one > rule_each' not in (r.get('dev_only_units') or {}):
    why = 'the sub line of the older domains hub (DomainsViews.jsx:74 to 76, hubClaim): main\'s live build does not hold DomainsViews.jsx (drawn on neither site). It reads the unit through the dev part.'
    dou = dict(r.get('dev_only_units') or {}); dou.update({f'one > {k}': why for k in ['rule_each', 'rule_one', 'hang_many', 'hang_one', 'none_many', 'none_one']})
    bump('code.DomainsViews.claim', 6, 'the six sentences of the hub\'s sub line (rule_each, rule_one, hang_many, hang_one, none_many, none_one), read from DomainsViews.jsx:74 to 76 by script, are in the station under candidates.claim, dev only. {number} is a number word of DomainsViews.jsx NUM, {names} the parts joined in code.', forms=r['forms'] + 6, dev_only_units=dou)
save(VP, doc); save(PP, pg)
print('records:', len(NEW), 'new,', 3, 'extended. bindings:', sum(1 for p in pg['pages'] for f in p.get('fields', []) for x in f['vars'] if x['var'] in {n['id'] for n in NEW}))
