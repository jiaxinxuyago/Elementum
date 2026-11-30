# The lead's own mechanical findings (no sealed auditor has read the pages yet): builds findings.json and checks each one.
# Every quote must be verbatim in a unit at its key; every TWEAK replacement must pass the law scan and keep its length band.
import json, re, os
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
pages = json.load(open(HERE + 'pages.json', encoding='utf8'))
units = {}
for p in pages:
    for s in p['sections']:
        if s.get('key') and not s.get('nonProse'): units.setdefault(s['key'], {'text': s['text'], 'pages': []})['pages'].append(p['id'])
LAW = re.compile(r"[—–;:]|\b(may|might|perhaps|probably|likely|tends? to|sometimes|often|fate|destiny|lucky|luck|fortune|verdict|tames?)\b|\byou can\b(?!['’]t)", re.I)
def U(key): return units[key]
def sub(key, a, b):
    t = U(key)['text']; assert t.count(a) == 1, (key, a); return t.replace(a, b)
F = []
def add(id, sev, crit, key, quote, problem, fix, pages=None, src='lead-mechanical'):
    ks = key if isinstance(key, list) else [key]
    for k in ks:
        if k.startswith('code') or k.startswith('screen'): continue
        assert k in units, ('no such key on the pages', k)
    if quote and not ks[0].startswith(('code', 'screen')): assert any(quote in U(k)['text'] for k in ks), ('quote not verbatim', id, quote)
    pg = pages or sorted({x for k in ks if k in units for x in U(k)['pages']})
    if sev == 'TWEAK':
        old = U(ks[0])['text']; assert not LAW.search(fix), ('replacement breaks a law', id, LAW.search(fix).group(0)); assert abs(len(fix.split()) - len(old.split())) <= 3, ('length moved', id)
    F.append({'id': id, 'severity': sev, 'criterion': crit, 'pages': pg, 'key': key if isinstance(key, str) else ' ; '.join(key), 'quote': quote, 'problem': problem, 'fix': fix, 'auditors': [src]})

DIAG = 'code journeyData.js · buildElementScreen diag (written in the screen model, not in the station)'
add('LM-01', 'MAJOR', 'A1 / D1 / B (test 5) · ENGINE', DIAG, 'More fuel on a full fire is friction. Ease off Earth.',
    'The "in your chart" line under The relation on every energy page (12 sentence patterns, 150 blocks on the 30 pages) is written in the screen model, not in the station, so no ruling, voice audit or language pass has reached it. It says "catalyst", "friction", "Seek it", "Ease off" and "Channel it" beside pills and rungs that say Grow it, Release it and Keep, it writes "overfueled" in lower case, the core pattern carries a colon and the Balanced pattern says "you can let it".',
    'Proposed ruling DM-A1. A (recommended): move the 12 patterns into the station (a slot template beside tpl_dx_line), rewritten in the Grow, Release and Keep words, then ruled. B: remove the line from The relation; rung 3 and "What it means now" already state the amount and the step. C: leave it for after Beta 1.',
    pages=[p['id'] for p in pages if not p['id'].startswith('D99')])
add('LM-02', 'MAJOR', 'D1 · ENGINE (not checked in a browser)', 'screen EnergyJourney.jsx NameRung', '',
    'The energy page cover prints `r.head` from the journey row (`m.byEl[el]`), and that row has no `head`: the ruled pair headline lives on the merged row (`buildMergedModel(...).rows[el].head`). Read from the code, the cover shows the caption with no headline before it, so the 50 ruled headlines appear on the sheet and not on the page they introduce.',
    'Proposed ruling DM-A2. A (recommended): pass the merged row\'s headline to the cover. B: drop the headline slot from the cover and keep the caption. Either is a one-line screen change for the coordinator; confirm in a browser first.',
    pages=[p['id'] for p in pages if not p['id'].startswith('D99')])
add('LM-03', 'TWEAK', 'A2 · law (no dash)', 'CONDITION overfueled · reading.helps', 'Give your extra force a place to go — aim it, don’t store it.', 'An em dash in reading text.', 'Give your extra force a place to go. Aim it, and do not store it.')
add('LM-04', 'TWEAK', 'A2 · law (no dash)', 'CONDITION underfueled · reading.helps', 'Take in what feeds you — intake isn’t a crutch, it’s your engine.', 'An em dash in reading text.', 'Take in what feeds you. Intake is your engine, and it is not a crutch.')
add('LM-05', 'TWEAK', 'A2 · law (no semicolon)', 'CONDITION balanced · reading.helps', 'Intake and burn hold each other; protect the equilibrium.', 'A semicolon in reading text.', 'Intake and burn hold each other. Protect the equilibrium.')
for i, (cell, a, b) in enumerate([('金_火', 'Fire tames metal', 'Fire overcomes metal'), ('木_土', 'Wood tames earth', 'Wood overcomes earth'), ('土_水', 'Earth tames water', 'Earth overcomes water')]):
    k = f'PAIR {cell} · mechanism.base'
    fix = sub(k, a, b)
    prob = 'The relation text says "tames", the word the owner locked out of the relation vocabulary (2026-10-20). The sister cell 金_木 says "metal overcomes wood" for the same classical 勝.'
    if LAW.search(fix):
        F.append({'id': f'LM-0{6 + i}', 'severity': 'MINOR', 'criterion': 'law (never "tames")', 'pages': sorted(set(U(k)['pages'])), 'key': k, 'quote': a, 'problem': prob, 'fix': fix, 'auditors': ['lead-mechanical'],
                  'note': f'Downgraded from TWEAK by the lead: with "tames" changed the unit still carries "{LAW.search(fix).group(0)}", so the replacement does not pass the law scan a TWEAK must pass. It goes to the polish round with LM-17.'})
    else: add(f'LM-0{6 + i}', 'TWEAK', 'law (never "tames")', k, a, prob, fix)
for id, cell, a, b in [('LM-09', '火_土', 'what you build tends to outlast the moment', 'what you build outlasts the moment'), ('LM-10', '土_土', 'you tend to do your best', 'you do your best'), ('LM-11', '土_火', 'so you tend to ask what it is for', 'so you ask what it is for')]:
    k = f'PAIR {cell} · cta_verdict'; add(id, 'TWEAK', 'law (no hedge)', k, a, 'The hedge "tend to" in a claim about the reader.', sub(k, a, b))
k = 'K2 土_偏财 · edge.lead'
add('LM-12', 'TWEAK', 'law (fate word)', k, 'the luck you hand round before it has cooled', '"Luck" in a reading line (FW rulings: luck is out of every reading line).', sub(k, 'the luck you hand round', 'the windfall you hand round'))
add('LM-13', 'MINOR', 'law (fate word) · LOCKED line', 'STEM 乙 · inscription', 'and they call it luck', 'The Vine\'s locked inscription carries "luck". It reports what other people say, and the Vine\'s ruled angle is "resilience read as ease or luck" (REA_16 §2b), so it is not a claim about fate.', 'Owner\'s call, small. A (recommended): keep it as written and record the exemption. B: "You find a way around what stops other people, and they call it easy."')
add('LM-14', 'MINOR', 'law (hedge words), for the read', ['TEMPLATED tpl_ladder · in_you.Body.abundant', 'STEM_BAND 庚_open · yourNature_desc', 'STEM_BAND 乙_balanced · yourNature_desc', 'STEM_BAND 庚_balanced · yourNature_desc', 'PAIR 水_水 · cta_verdict', 'PAIR 火_火 · mechanism_yin.friction_turn'], 'sometimes past the point it helps',
    'Six units carry "sometimes" or "often". REA_16 lets a frequency word stand inside a claim or a directive when the read supports it (owner 2026-09-21, Q0); the audit brief lists both words as hedges. Two read as reflex hedges: "You rely on yourself, sometimes past the point it helps." (a ruled ladder row, on 11 of 30 pages) and "More often than not, you leave the meeting quiet" (庚 Underfueled).',
    'Rewrite the two: "You have more than enough. You rely on yourself past the point it helps." and, in 庚_open, "You leave the meeting quiet and replay the true thing on the way home." Waive the other four ("you change your plans often and your goal rarely", "the honest remark you sometimes swallow", "more often than in company", "Dim yourself on purpose sometimes."): the frequency is the claim.')
add('LM-15', 'MINOR', 'law ("you can")', ['CONDITION balanced · reading.gifts[2]', 'CONDITION balanced · reading.scenes[0][1]'], 'You can push hard or hold back, as the moment asks.', 'Two lines of the Balanced condition reading open on "You can", the capacity form the voice law bans. They are on all ten Balanced pages.', 'Rewrites: "You push hard or hold back, as the moment asks." and "You lead a project or support one, and both feel natural."')
add('LM-16', 'MINOR', 'law ("you can"), recommend waive', ['TEMPLATED tpl_ladder · function_plain.Action', 'PAIR 木_土 · function.advise_friction', 'PAIR 土_水 · function.advise_catalyst', 'PAIR 金_木 · function.advise_balanced', 'PAIR 金_火 · function.advise_balanced'], 'results you can point to',
    'Five units use "you can" inside a relative clause ("results you can point to", "what you can bear", "money you can spare", "a size you can tend", "a pace you can meet"). None is a capacity close.', 'Waive, and record that the law is about "you can" as the main verb of a claim.')
COLON = [k for k, u in units.items() if ':' in u['text'] and re.match(r'PAIR \S+ · (mechanism(_yin)?\.base|function\.advise_friction)$|STEM \S+ · dm_overview$', k)]
add('LM-17', 'MINOR', 'law (colon outside the ruled fields)', sorted(COLON), '', f'{len(COLON)} units carry a colon where no ruling allows one: The relation texts (mechanism.base and mechanism_yin.base, left out of the language pass on purpose because they are third person), two remedy texts and the Jewel\'s locked sign paragraph.', 'One polish batch: each colon becomes a full stop or "because". The locked 辛 dm_overview needs the owner. The unit list is in this finding\'s key.')
NOW = [k for k in units if k.startswith('TEMPLATED tpl_now_line')]
add('LM-18', 'MINOR', 'D1 · unread text', NOW[:1] or ['TEMPLATED tpl_now_line · core.Overfueled'], '', f'The now line (tpl_now_line, {len(NOW)} clauses, ruled CC2 A on 2026-11-29) is not shown anywhere on the live build: the energy sheet is a cover (EJ_LIVE) and the cover leaves it out. The ruled text has no reader.', 'For the coordinator: either the page\'s state rung shows it, as the code comment says it would, or the field is recorded as not shown. No rewrite.', pages=['D999'])
json.dump(F, open(HERE + 'findings.json', 'w'), indent=1, ensure_ascii=False)
import collections; print(collections.Counter(f['severity'] for f in F)); print(len(COLON), 'colon units;', len(NOW), 'now-line clauses')
