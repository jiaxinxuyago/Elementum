# Builds tweaks.json: the TWEAKs of the consolidated audit, each checked against the station.
# For every entry: the old text is the station leaf at the key, read now; the quoted words are in it; the new text passes
# the law patterns (the colon is allowed only in the ruled-colon fields), stays within the field's word budget and within
# four words of the old length, and differs from the old text only near the quoted words.   python3 tweaks_build.py
import json, re, glob, os, difflib
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'; ROOT = os.path.abspath(HERE + '../../../..') + '/'
B = 'Reading/Database/templates/by_axis/json/'
AX = {'PAIR': 'ELEMENT_PAIR', 'K2': 'ELEMENT_GOD', 'CONDITION': 'CONDITION', 'STEM': 'STEM', 'STEM_BAND': 'STEM_BAND', 'TEMPLATED': 'TEMPLATED'}
def locate(key):
    pre, rest = key.split(' ', 1); idn, path = rest.split(' · ')
    for f in sorted(glob.glob(ROOT + B + AX[pre] + '/*.json')):
        d = json.load(open(f, encoding='utf8'))
        if d.get('key') == idn or f.endswith('/' + idn + '.json'):
            o = d['candidates']
            for part in re.findall(r'[^.\[\]]+', path): o = o[int(part)] if part.isdigit() else o[part]
            return f[len(ROOT):], o
    raise KeyError(key)
LAW = re.compile(r"[—–;]|\b(may|might|perhaps|probably|likely|tends? to|sometimes|often|fate|destiny|lucky|luck|fortune|verdict|tam(?:e|es|ed|ing))\b|\byou can\b(?!['’]t)", re.I)
COLON_OK = re.compile(r'tpl_ladder · (nature_pair|function_plain|function_short|mode_plain|need_phrase|condition\.\w+\.(heading|try))|ladder\.self_nature|run_headline')
BUDGET = [(r'^STEM_BAND', 50, 75), (r'^TEMPLATED tpl_ladder', 0, 28), (r'^PAIR \S+ · story', 0, 25), (r'^PAIR \S+ · head', 0, 7)]
src = {r['id']: r for r in json.load(open(HERE + 'audit_rows.json', encoding='utf8'))}
def fixof(i): return src[i]['fix'].strip().strip('"').strip()
# (ids of the auditors who filed it, key, quoted words, new text or (old fragment, new fragment), note)
T = [
 (['LM-03', 'GA-043', 'GB-044', 'GC-010', 'GD-044', 'GE-044', 'X-035'], 'CONDITION overfueled · reading.helps', '— aim it', 'Give your extra force a place to go. Aim it, and do not store it.', 'ruled 2026-10-20 (Q7) with the dash; punctuation law'),
 (['LM-04', 'GA-042', 'GB-043', 'GC-009', 'GD-043', 'GE-043', 'X-035'], 'CONDITION underfueled · reading.helps', '— intake', 'Take in what feeds you. Intake is your engine, not a crutch.', 'ruled 2026-10-20 (Q7) with the dash; punctuation law'),
 (['LM-05', 'GA-044', 'GB-045', 'GC-011', 'GD-045', 'GE-045', 'X-035'], 'CONDITION balanced · reading.helps', 'each other; protect', 'Intake and burn hold each other. Protect the equilibrium.', 'ruled 2026-10-20 with the semicolon; the minimal fix. Four auditors also want "burn" and "equilibrium" gone: see the MINOR list'),
 (['LM-15', 'GA-045', 'GB-046', 'GC-015', 'GD-056', 'GE-046', 'X-036'], 'CONDITION balanced · reading.gifts[2]', 'You can push', ('You can push', 'You push'), ''),
 (['LM-15', 'GA-046', 'GB-047', 'GC-016', 'GD-057', 'GE-047', 'X-036'], 'CONDITION balanced · reading.scenes[0][1]', 'You can lead', ('You can lead', 'You lead'), ''),
 (['LM-09', 'GB-052', 'X-038'], 'PAIR 火_土 · cta_verdict', 'tends to outlast', ('what you build tends to outlast', 'what you build outlasts'), ''),
 (['LM-10', 'GC-013', 'X-038'], 'PAIR 土_土 · cta_verdict', 'you tend to do', ('you tend to do your best', 'you do your best'), ''),
 (['LM-11', 'GC-014', 'X-038'], 'PAIR 土_火 · cta_verdict', 'you tend to ask', ('so you tend to ask', 'so you ask'), ''),
 (['LM-14', 'GA-048', 'GB-051', 'GD-054', 'GE-050'], 'TEMPLATED tpl_ladder · in_you.Body.abundant', 'sometimes past', ('yourself, sometimes past', 'yourself past'), 'the cross-reader (X-030) and GC-046 want a different rewrite; this is the four-auditor form'),
 (['LM-06', 'GD-046', 'X-037'], 'PAIR 金_火 · mechanism.base', 'Fire tames metal', ('Fire tames metal', 'Fire overcomes metal'), ''),
 (['LM-08', 'GC-008', 'X-037'], 'PAIR 土_水 · mechanism.base', 'Earth tames water', ('Earth tames water', 'Earth overcomes water'), 'GC-008 offers "holds water to a course", X-037 "holds"; "overcomes" matches the sister cells and 勝'),
 (['LM-07', 'GA-039', 'X-037'], 'PAIR 木_土 · mechanism.base', 'Wood tames earth', fixof('GA-039'), 'also clears the colon'),
 (['LM-12', 'GA-041', 'X-021'], 'K2 土_偏财 · edge.lead', 'the luck you hand round', ('the luck you hand round', 'the windfall you hand round'), ''),
 (['X-018', 'GC-024'], 'STEM_BAND 己_open · yourNature_desc', 'than you used to', ('than you used to', 'than most'), 'a claim about the past the chart cannot know'),
 (['GB-057'], 'PAIR 火_火 · mechanism_yin.catalyst_turn', 'apologize', ('apologize', 'apologise'), 'British spelling'),
 (['GE-054'], 'STEM_BAND 壬_concentrated · yourNature_desc', 'harbor', ('harbor', 'harbour'), 'British spelling'),
 (['GD-055'], 'STEM_BAND 辛_balanced · yourNature_desc', "jeweler's", ("jeweler's", "jeweller's"), 'British spelling'),
 (['GB-058'], 'PAIR 火_土 · carry.wide.clause', 'was meant to warm', ('the ground your fire was meant to warm', 'the ground your fire warms best'), 'fate phrasing (FW3)'),
 (['GB-059', 'GE-058'], 'TEMPLATED tpl_ladder · try_bridged.Expression.high_grow', 'ut one finished piece in front of people', None, 'the bridge before it ends "Put it to use."'),
 (['GE-059'], 'TEMPLATED tpl_ladder · try_bridged.Action.low_release', 'eave one new opportunity alone', None, 'the bridge before it ends "Leave it that way."'),
 (['GE-049'], 'TEMPLATED tpl_ladder · nature_pair.Water.Fire', 'turns to steam', ('what water cools and turns to steam', 'what water cools and puts out'), 'as written, water turns the fire to steam'),
 (['GE-051', 'X-015'], 'PAIR 水_水 · function.advise_friction', 'Earth is the bank: it gives', ('Earth is the bank: it gives', 'Earth is the bank that gives'), 'colon'),
 (['GB-053'], 'PAIR 火_木 · mechanism.base', 'once the branch takes the flame', ('once the branch takes the flame', 'once the branch takes, the flame'), 'missing comma'),
 (['GA-050'], 'PAIR 木_火 · story', 'the logs that keep', ('they become the logs that keep a hearth', 'they become the firewood that keeps a hearth'), 'fallen branches are firewood; the story was ruled CC1 A on 2026-11-29'),
]
# the colon in The relation (no ruling allows it there): the auditors' whole-unit replacements
for i, k in [('GA-040', 'PAIR 木_金 · mechanism.base'), ('GA-052', 'PAIR 木_金 · mechanism_yin.base'), ('GA-053', 'PAIR 木_木 · mechanism_yin.base'), ('GA-054', 'PAIR 木_土 · mechanism_yin.base'), ('GA-055', 'PAIR 木_火 · mechanism_yin.base'), ('GA-056', 'PAIR 木_水 · mechanism_yin.base'),
             ('GC-039', 'PAIR 土_木 · mechanism_yin.base'), ('GC-040', 'PAIR 土_金 · mechanism_yin.base'), ('GC-041', 'PAIR 土_火 · mechanism_yin.base'), ('GD-047', 'PAIR 金_木 · mechanism.base'), ('GD-048', 'PAIR 金_水 · mechanism.base'), ('GD-049', 'PAIR 金_金 · mechanism.base'),
             ('GD-050', 'PAIR 金_木 · mechanism_yin.base'), ('GD-051', 'PAIR 金_金 · mechanism_yin.base'), ('GD-052', 'PAIR 金_火 · mechanism_yin.base'), ('GD-053', 'PAIR 金_土 · mechanism_yin.base'), ('GE-052', 'PAIR 水_水 · mechanism.base'), ('GE-053', 'PAIR 水_火 · mechanism.base'),
             ('GB-054', 'PAIR 火_金 · mechanism.base'), ('GB-055', 'PAIR 火_水 · mechanism.base'), ('GB-056', 'PAIR 火_木 · mechanism_yin.base')]:
    T.append(([i, 'LM-17', 'X-015'], k, None, fixof(i), 'colon in The relation' + (', and a broken idiom' if i == 'GA-040' else '')))
out = []; dropped = []
for ids, key, quote, new, note in T:
    f, old = locate(key)
    if new is None:   # the two bridged steps: the station holds the step in lower case
        new = {'TEMPLATED tpl_ladder · try_bridged.Expression.high_grow': 'show one finished piece to people this week.', 'TEMPLATED tpl_ladder · try_bridged.Action.low_release': 'let one new opportunity go by this month.'}[key]
    if isinstance(new, tuple):
        a, b = new
        if old.count(a) != 1: dropped.append((ids[0], key, f'the fragment "{a}" is not in the station text exactly once')); continue
        new = old.replace(a, b)
    why = None
    if quote and quote not in old: why = f'the quoted words "{quote}" are not in the station text'
    elif new == old: why = 'no change'
    elif LAW.search(new): why = f'the replacement carries "{LAW.search(new).group(0)}"'
    elif ':' in new and not COLON_OK.search(key): why = 'the replacement still carries a colon'
    elif re.search(r'\{\w+\}', old) and sorted(re.findall(r'\{\w+\}', old)) != sorted(re.findall(r'\{\w+\}', new)): why = 'a slot was lost'
    else:
        n0, n1 = len(old.split()), len(new.split())
        if abs(n1 - n0) > 4: why = f'length moved from {n0} to {n1} words'
        for pat, lo, hi in BUDGET:
            if re.search(pat, key) and not lo <= n1 <= hi: why = f'{n1} words, outside the field band {lo} to {hi}'
        ratio = difflib.SequenceMatcher(None, old.split(), new.split()).ratio()
        if ratio < 0.80 and n0 > 20: why = f'the replacement rewrites the unit (word match {ratio:.2f}), so it is a MINOR, not a TWEAK'
    if why: dropped.append((ids[0], key, why)); continue
    sm = difflib.SequenceMatcher(None, old.split(), new.split()); ch = [(' '.join(old.split()[i1:i2]), ' '.join(new.split()[j1:j2])) for tag, i1, i2, j1, j2 in sm.get_opcodes() if tag != 'equal']
    out.append({'key': key, 'file': f, 'old': old, 'new': new, 'changes': [{'from': a, 'to': b} for a, b in ch], 'auditors': ids, **({'note': note} if note else {})})
json.dump(out, open(HERE + 'tweaks.json', 'w'), ensure_ascii=False, indent=1)
json.dump([{'id': a, 'key': b, 'why': c} for a, b, c in dropped], open(HERE + 'tweaks_dropped.json', 'w'), ensure_ascii=False, indent=1)
print(len(out), 'verified;', len(dropped), 'dropped')
for a, b, c in dropped: print('  DROPPED', a, b, '|', c)
for o in out:
    if len(o['changes']) > 2 or any(len(c['from'].split()) > 4 for c in o['changes']): print('  REVIEW', o['key'], o['changes'])
