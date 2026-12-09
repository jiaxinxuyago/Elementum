# G4: the records of the batch's own variables in Reading/Database/datamap/variables.json (and pages.json where a
# J word gets a field). python3 g4records.py <worktree> [group ...]
# For each variable: the code places in G4's files leave source.also (the app reads the content file there now).
# A place where the code keeps a key (owner Q35) goes to engine_keys, with its line of today. When no code place is
# left, source.also and lock_base go (the lock comes off by itself). Idempotent: a second run changes nothing.
import json, re, sys
W = sys.argv[1]; GROUPS = sys.argv[2:]
VP = W + '/Reading/Database/datamap/variables.json'; PP = W + '/Reading/Database/datamap/pages.json'; SRC = W + '/Elementum_App/src/'
def load(p):
    raw = open(p, encoding='utf8').read(); d = json.loads(raw)
    assert json.dumps(d, ensure_ascii=False, indent=2) + '\n' == raw, p
    return d
doc = load(VP); V = {r['id']: r for r in doc['variables']}
MINE = re.compile(r'^(engine/dayMetrics\.js|engine/compatMetrics\.js|engine/depth/chartDepth\.js|engine/depth/stars\.js|components/dashboard/tabs/CompatB1\.jsx|components/journey/MetricBars\.jsx|components/dashboard/CodexScreen\.jsx|components/dashboard/tabs/ProfileScreen\.jsx|components/dashboard/ChartResonanceScreen\.jsx|components/reading/ReadingPillarChartCard\.jsx|components/onboarding/OnboardingSteps\.jsx|components/dashboard/CompatFriendSteps\.jsx|components/dashboard/CompatFriendB1\.jsx):')
Q35 = 'By owner Q35 it stays in code.'
def line_of(file, needle, nth=1):
    n = 0
    for i, l in enumerate(open(SRC + file, encoding='utf8').read().split('\n'), 1):
        if needle in l:
            n += 1
            if n == nth: return i
    raise SystemExit('not found: %s in %s' % (needle, file))
def key(file, needle, name, why, nth=1): return '%s:%d %s (%s)' % (file, line_of(file, needle, nth), name, why)
NOTE = ' B26 G4 (9 December 2026): %s'
def edit(id, files, keys=(), note='', more=None):
    """files: a regex of the code places of this batch that leave source.also"""
    r = V[id]; also = r['source'].get('also', [])
    kept = [x for x in also if not re.match(files, x)]
    ek = list(r.get('engine_keys', []))
    for k in keys:
        if k.split(' ')[0] not in [x.split(' ')[0] for x in ek]: ek.append(k)
    if ek: r['engine_keys'] = ek
    if kept: r['source']['also'] = kept
    else:
        r['source'].pop('also', None); r.pop('lock_base', None)
    for k, v in (more or {}).items():
        if v is None: r.pop(k, None)
        else: r[k] = v
    n = NOTE % note
    if n.strip() not in r.get('notes', ''): r['notes'] = (r.get('notes', '') + n).strip()
    return len(also) - len(kept), bool(kept)
def devnote(id, reader):
    r = V[id]
    for old in ('No code reads the unit yet: its batch reads it through the dev part.', 'No code reads the unit yet: its screen batch reads it through the dev part.'):
        if isinstance(r.get('dev_only'), str) and old in r['dev_only']: r['dev_only'] = r['dev_only'].replace(old, '%s reads it through the dev part (B26 G4).' % reader)
out = {}
def on(g): return not GROUPS or g in GROUPS
if on('E2a'):
    out['code.stars.STARS'] = edit('code.stars.STARS', r'^engine/depth/stars\.js:',
        keys=[key('engine/depth/stars.js', "export const STARS = [", 'STARS', "the id of each star (tianyi to guasu, and kuigang, kongwang below): the member of the STAR axis, the address of its two names in the content file. The kind, the base and the rules of each star stay with it. A key of the engine, never printed from here. " + Q35)],
        note='engine/depth/stars.js builds STARS and DAY_PILLAR_STARS with the two names of each star read from the content file by its id, and the Empty Seat of starsOf and arrivingStars the same way. No code copy is left, so the lock is off.')
    out['code.chartDepth.STRUCTURE_NAME'] = edit('code.chartDepth.STRUCTURE_NAME', r'^engine/depth/chartDepth\.js:',
        keys=[key('engine/depth/chartDepth.js', 'export const STRUCTURE_NAME', 'STRUCTURE_NAME', 'the eleven keys of the structures (正官 to 月劫), lines 36 to 38: the member of the STRUCTURE axis, the address of the two names in the content file. A key of the engine, never printed from here. ' + Q35)],
        note='engine/depth/chartDepth.js builds STRUCTURE_NAME (the same export, the same shape) from the content file by its eleven keys. No code copy is left, so the lock is off.')
if on('E2b'):
    r = V['code.compatMetrics.facts']
    out['code.compatMetrics.facts'] = edit('code.compatMetrics.facts', r'^engine/compatMetrics\.js:',
        note='engine/compatMetrics.js reads every frame from the content file, through its early slice (the engine barrel loads with the first screens, so the variable is on the list EAGER of tools/build-reading-content.mjs), and fills it. The J list: the number words that fill {Number} and {seats} of the lasting frames (NUM and nSeats, compatMetrics.js:135), read from the code by script, are in the station under candidates.facts.lasting.number and seats (8 units, forms number.1 to number.4 and seats.1 to seats.4). No code copy is left, so the lock is off.',
        more={'units': 43, 'written': 43, 'units_reason': '43: 35 frames of 56 cells (the station holds the sentence frames with their fill-ins, not the 53 sentences the audit of 2026-12-03 counted over 1,797 pairs: Chemistry 5, Comfort 5, Trust 4, Growth 5, Lasting 8, Who gives 3, Who leads 5), and the 8 number words of the lasting frames (number.1 to 4, seats.1 to 4).'} if r['units'] == 35 else None)
    out['code.compatMetrics.labels'] = edit('code.compatMetrics.labels', r'^engine/compatMetrics\.js:',
        note='engine/compatMetrics.js reads the label and the two ends of each measure from the content file, through its early slice (list EAGER). No code copy is left, so the lock is off.')
    out['code.compatMetrics.TIE_WORD'] = edit('code.compatMetrics.TIE_WORD', r'^engine/compatMetrics\.js:',
        keys=[key('engine/compatMetrics.js', 'const TIE_KINDS', 'TIE_KINDS', 'the seven kinds of a tie branchTie gives: the member of the TIE axis, the address of the word and the verb in the content file, and what the count test of the axis reads. A key of the engine, never printed from here. ' + Q35)],
        note='engine/compatMetrics.js reads the word of a tie from the content file, through its early slice (list EAGER).')
if on('E2c'):
    DEVN = 'engine/dayMetrics.js reads it from the content file through the door of the dev only part (readingContentDev.js), inside dayMetrics() only: its one reader in the app is the day page of the design pass (AlmanacDayB1.jsx), which the live build drops, so the live build holds neither the call nor the part.'
    out['code.dayMetrics.STAGE_EN'] = edit('code.dayMetrics.STAGE_EN', r'^engine/dayMetrics\.js:', note=DEVN + ' The twelve stages stay in the engine as keys (STAGES, STAGE_V). No code copy is left, so the lock is off.')
    out['code.dayMetrics.facts'] = edit('code.dayMetrics.facts', r'^engine/dayMetrics\.js:', note=DEVN + ' The engine keeps which frames a day shows, their order and their fill-ins. No code copy is left, so the lock is off.')
    out['code.dayMetrics.labels'] = edit('code.dayMetrics.labels', r'^engine/dayMetrics\.js:', note=DEVN + ' The keys of the five measures stay in the engine. No code copy is left, so the lock is off.')
    for i in ('code.dayMetrics.STAGE_EN', 'code.dayMetrics.facts', 'code.dayMetrics.labels'): devnote(i, 'engine/dayMetrics.js (dayMetrics)')
    out['code.compatMetrics.TIE_WORD'] = edit('code.compatMetrics.TIE_WORD', r'^engine/dayMetrics\.js:', note='engine/dayMetrics.js reads the verb of a tie from the content file (through the dev door, the joined reader, inside dayMetrics()). No code copy is left, so the lock is off. BlueprintFigures.jsx TIE_WORD is another table (keyed by bond kind), not this variable.')
import copy
pg = load(PP); PG = {x['id']: x for x in pg['pages']}
def field(name, var, sel, note, vtype='text.template'):
    vr = V[var]
    return {'field': name, 'vars': [{'var': var, 'type': vr['type'], 'axis': vr['axis'], 'count': vr['count'], 'flags': []}], 'type': vtype, 'from': 'free', 'locked_for': [], 'singleton': False, 'sel': sel, 'flags': [], 'flag_note': {}, 'note': note}
def put_field(page, f):
    P_ = PG[page]
    if not any(x['field'] == f['field'] for x in P_['fields']): P_['fields'].append(f)
def drop_label(page, label):
    fx = PG[page].get('fixed') or {}
    if label in fx.get('labels', []): fx['labels'].remove(label)
if on('J4a'):
    CR = r'^components/dashboard/ChartResonanceScreen\.jsx:'
    F = 'components/dashboard/ChartResonanceScreen.jsx'
    out['code.ChartResonanceScreen.HOURS'] = edit('code.ChartResonanceScreen.HOURS', CR,
        keys=[key(F, 'const HOURS = [', 'HOURS', 'the twelve branches of the rows (br), lines 22 to 33, with the representative hour and the tags the answers score: the member of the BRANCH axis, the address of the sign, the animal and the clock window in the content file. Keys of the hour finder, never printed from here. ' + Q35)],
        note='ChartResonanceScreen.jsx reads the sign, the animal and the clock window of each hour from the content file (H, by the branch). The page prints the sign read from the station (top.sign, h.sign). No code copy is left, so the lock is off.')
    out['code.ChartResonanceScreen.ROUNDS'] = edit('code.ChartResonanceScreen.ROUNDS', CR,
        note='ChartResonanceScreen.jsx reads every question and answer from the content file (R, by the round and the answer). The tags each answer scores stay in code. No code copy is left, so the lock is off.')
    out['code.ChartResonanceScreen.confNote'] = edit('code.ChartResonanceScreen.confNote', CR,
        note='ChartResonanceScreen.jsx reads the line from the content file by the outcome (high, moderate, approximate). No code copy is left, so the lock is off.')
    r = V['code.ChartResonanceScreen.result_templates']
    out['code.ChartResonanceScreen.result_templates'] = edit('code.ChartResonanceScreen.result_templates', CR,
        note='ChartResonanceScreen.jsx reads the runner chip and the add button from the content file and fills them, printed as the same pieces as before (fillParts). The mark (~) stays in code. The J list: the eyebrow of the result page (eyebrow) and the title of the found hour that elementum.life prints (hour_title: The {animal} Hour), read from the code by script, are in the station under candidates.result. No code copy is left, so the lock is off.',
        more={'forms': 4, 'units': 4, 'written': 4, 'name': 'Result page patterns of the hour finder (the eyebrow, the title of the found hour, the runner chip, the add button)'} if r['units'] == 2 else None)
    if 'code.ChartResonanceScreen.intro' not in V:
        n = copy.deepcopy(V['code.ChartResonanceScreen.confNote'])
        n.update({'id': 'code.ChartResonanceScreen.intro', 'type': 'text.template', 'name': "The hour finder's own words (its opening page, and the count over each question)", 'forms': 5, 'units': 5, 'written': 5,
                  'source': {'kind': 'station', 'path': 'TEMPLATED/tpl_hour_finder.json', 'key': 'candidates.intro'},
                  'pages': ['profile.hour.intro', 'profile.hour.question'],
                  'notes': "Five forms: the eyebrow, the title, the paragraph and the button of the opening page (eyebrow, title, body, begin), and the line over each question (count: {n} of {N}). B26 G4 (9 December 2026), the J list (work/25/S5/SUMMARY.md): words the map had held as fixed labels of the two pages. Read from ChartResonanceScreen.jsx by script (work/29/G4/scripts/g4words.mjs), never retyped: 5 units in TEMPLATED/tpl_hour_finder.json candidates.intro. The page reads them from the content file, so no code copy is left and the words are not locked.",
                  'proof': "ChartResonanceScreen.jsx:99 to 107 prints the eyebrow, the title, the paragraph and the button of the opening page (intro). :118 prints the count over each question, filled with the number of the round and the number of rounds.",
                  'proposed_by': 'G4'})
        for k in ('lock_base', 'engine_keys', 'aliases'): n.pop(k, None)
        doc['variables'].insert(doc['variables'].index(V['code.ChartResonanceScreen.confNote']), n); V[n['id']] = n
    out['tpl_hour_chip · pattern'] = edit('tpl_hour_chip · pattern', r'^components/reading/ReadingPillarChartCard\.jsx:',
        note='ReadingPillarChartCard.jsx reads the sentence from the content file and prints it as before: its last sentence (the link) in the span (hourChip). No code copy is left, so the lock is off.')
    IV = 'code.ChartResonanceScreen.intro'; SH = 'div.el-shell > div.el-frame > div~16/400 > '
    for lab, fn, sel, nt in [('Chart Resonance', 'Eyebrow', 'div~10/500', 'The eyebrow of the opening page (intro.eyebrow).'), ('Discover your birth hour', 'Title', 'h1~28/400', 'The title of the opening page (intro.title).'),
                             (None, 'Opening paragraph', 'p~15/400', 'The paragraph of the opening page (intro.body), one text node.'), ('Begin →', 'Begin button', 'button~15/500', 'The button that starts the rounds (intro.begin).')]:
        put_field('profile.hour.intro', field(fn, IV, SH + sel, nt))
    fx = PG['profile.hour.intro']['fixed']; fx['labels'] = [x for x in fx['labels'] if x in ('Back',)]
    if PG['profile.hour.intro'].get('note') == 'No data field. Every string is an interface label.': PG['profile.hour.intro']['note'] = 'Four fields of the hour finder\'s own words (code.ChartResonanceScreen.intro, B26 G4). Back is an interface label.'
    put_field('profile.hour.question', field('Round count', IV, SH + 'div~11/400', 'The line over each question: {n} of {N} (intro.count).'))
    drop_label('profile.hour.question', '{k} of 3')
    put_field('profile.hour.result', field('Eyebrow', 'code.ChartResonanceScreen.result_templates', SH + 'div~10/500', 'Over the found hour (result.eyebrow).'))
    drop_label('profile.hour.result', 'Your hour resonates with')
    fv = [x for x in PG['profile.hour.result']['fields'] if x['field'] == 'Found hour: clock window'][0]
    if not any(v['var'] == 'code.ChartResonanceScreen.result_templates' for v in fv['vars']):
        rv = V['code.ChartResonanceScreen.result_templates']; fv['vars'].append({'var': rv['id'], 'type': rv['type'], 'axis': rv['axis'], 'count': rv['count'], 'flags': []})
        fv['note'] += ' Where the design pass is off (elementum.life) the line is the title of the found hour, The {animal} Hour (result.hour_title).'
    open(PP, 'w', encoding='utf8').write(json.dumps(pg, ensure_ascii=False, indent=2) + '\n')
if on('J4b'):
    CX = r'^components/dashboard/CodexScreen\.jsx:'; F = 'components/dashboard/CodexScreen.jsx'
    out['code.CodexScreen.ENTRIES'] = edit('code.CodexScreen.ENTRIES', CX,
        keys=[key(F, 'const ENTRIES = [', 'ENTRIES', 'the key, the title, the tier and the line of each of the eight entries. The title (What is BaZi? to Yin / Yang Polarity) is the member of the CODEX_ENTRY axis, the address of the words in the content file, and what the count test and the member lists of the map read. The page prints the title read from the station. A key of the page, never printed from here. ' + Q35)],
        note='CodexScreen.jsx reads the title, the hanzi, the definition and the two paragraphs of each entry from the content file by its title (W, and the getters of ENTRIES). No code copy is left, so the lock is off.')
    r = V['code.CodexScreen.ref']
    out['code.CodexScreen.ref'] = edit('code.CodexScreen.ref', CX,
        note='CodexScreen.jsx reads each line from the content file and fills it (REF), every value as the typed template set it. The J list: the word of the polarity that fills {polarity} (Yin, Yang, CodexScreen.jsx:52 and :124), read from the code by script, is in the station under candidates.ref.polarity, a member beside the axis. No code copy is left, so the lock is off.',
        more={'units': 12, 'written': 12, 'members_beside_axis': {'polarity': 'The word of the Day Master\'s polarity that fills {polarity} in the lines of Day Master and Yin / Yang Polarity (yin, yang). The same for every entry.'},
              'units_reason': '12: 10 lines of 16 cells (seven entries have a line, three of them a second form: Day Master band and no_band, The Five Elements dominant and no_dominant, Clashes & Combinations many and one. The Void entry has no line), and the two words of the polarity that fill {polarity} (polarity, yin and yang).'} if r['units'] == 10 else None)
if on('J4c'):
    out['code.ProfileScreen.energy_current'] = edit('code.ProfileScreen.energy_current', r'^components/(dashboard/tabs/ProfileScreen|onboarding/OnboardingSteps|dashboard/CompatFriendSteps|dashboard/CompatFriendB1)\.jsx:',
        note='the profile, the step of the energy current in the onboarding and the two friend forms read the two words from the content file by the polarity (yang, yin). The onboarding loads with the first screens, so it reads the early slice: the variable is on the list EAGER of tools/build-reading-content.mjs. The small labels beside the choices (Outward, Receptive) stay fixed labels of their pages. No code copy is left, so the lock is off.')
if on('J4d'):
    CB = r'^components/dashboard/tabs/CompatB1\.jsx:'; FC = 'components/dashboard/tabs/CompatB1.jsx'
    r = V['code.MetricBars.stand_words']
    out['code.MetricBars.stand_words'] = edit('code.MetricBars.stand_words', r'^components/(journey/MetricBars|dashboard/tabs/CompatB1)\.jsx:',
        note='MetricBars.jsx and the pair page of the design pass (CompatB1.jsx, through the dev door) read the words of a level from the content file. The J list: the words around the measures (the label a screen reader reads on a thread and on a level, the head of the measures read one at a time, the words that join the two ends of a thread: MetricBars.jsx:18, 22, 36, 62, 66, and the same label of a level at CompatB1.jsx:157), read from the code by script, are in the station under candidates.stand.frame, a member beside the axis. No code copy is left, so the lock is off.',
        more={'units': 14, 'written': 14, 'members_beside_axis': {'frame': 'The words around the measures, the same for every level: what a screen reader reads on a thread and on a level (aria.step, aria.level), the head of the measures read one at a time (deep.head), and the two ends of a thread joined (deep.or).'},
              'units_reason': '14: two words a level (trait and style, 10), and the four frames around the measures, which no level keys (frame: aria.step, aria.level, deep.head, deep.or).'} if r['units'] == 10 else None)
    out['code.CompatB1.WHERE'] = edit('code.CompatB1.WHERE', CB,
        keys=[key(FC, 'const WHERE = [', 'WHERE', 'the stand of each level of a thread, 1 to 5: the member of THREAD_STAND, the address of its words in the content file, and what the count test of the axis reads. A key of the page, never printed from here. ' + Q35)],
        note='CompatB1.jsx reads the words of a stand from the content file through the dev door (stand), by the member WHERE names for the level. No code copy is left, so the lock is off.')
    out['code.CompatB1.TIE'] = edit('code.CompatB1.TIE', CB,
        keys=[key(FC, 'const TIE = {', 'TIE', 'the five relations of the tie, each with the side that acts and its verb (feeds, shapes, matches), lines 95 to 99: the member of PAIR_RELATION, the address of the sign and the words in the content file. Keys of the page, never printed from here. ' + Q35)],
        note='CompatB1.jsx reads the sign and the words of the tie from the content file through the dev door, inside PairMark, by the relation. No code copy is left, so the lock is off.')
    out['code.CompatB1.measuresHead'] = edit('code.CompatB1.measuresHead', CB,
        keys=[key(FC, 'const FORM = {', 'FORM', 'the two threads the headline can say (give, lead): the part of the name of the frames you_give, they_give, you_lead, they_lead. A key of the page, never printed from here. ' + Q35)],
        note='CompatB1.jsx reads every frame of the headline from the content file through the dev door (head, say) and fills it. No code copy is left, so the lock is off.')
    out['tpl_type · circle'] = edit('tpl_type · circle', CB,
        note='CompatB1.jsx reads the headline of the door (the cta form) from the content file through the dev door, and breaks it after its second word as before (cta).')
    out['code.AlmanacViews.CODEX_NOTE'] = edit('code.AlmanacViews.CODEX_NOTE', CB,
        note='the pair page of the design pass (CompatB1.jsx) reads the door label and the note of Clashes & Combinations from the content file through the dev door. The Blueprint still types the door label (DepthViews.jsx), so the lock stays.')
    for i in ('code.CompatB1.WHERE', 'code.CompatB1.TIE', 'code.CompatB1.measuresHead'): devnote(i, 'components/dashboard/tabs/CompatB1.jsx (the pair page of the design pass)')
text = json.dumps(doc, ensure_ascii=False, indent=2) + '\n'
open(VP, 'w', encoding='utf8').write(text)
for k, (n, locked) in out.items(): print('%-48s places out of source.also: %2d   lock: %s' % (k, n, 'stays (other code places)' if locked else 'OFF'))
