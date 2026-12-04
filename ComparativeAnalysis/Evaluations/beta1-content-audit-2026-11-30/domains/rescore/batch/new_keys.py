"""batch-new-keys.json (rule 6): the Domains NOTE texts, built in code today, become station keys a person-first line can
fill. Not part of the landing set: each needs the resolver change named in its `code`. And batch-held.json: lines for the
owner (HELD), not in the landing set."""
import json, os, re
from station import load
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(H)
F = 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_domains.json'
CODE_AHEAD = ("Elementum_App/src/components/reading/domainsResolve.js lines 182 and 184 (as of 2026-12-04): push "
              "content.notes.ahead[d] in place of the two template strings \"Nothing in your later chapters rules ${OWN[d]}, so your decades set "
              "its course from here.\" and \"All four of your chapters have opened, so ${OWN[d]} moves with your decades from here.\" "
              "(one line serves both conditions). tools/build-domains-content.mjs line 43: add notes: tpl.domain_note to the content object. "
              "tools/qa-domains-gate.mjs section 3: walk domain_note.* as kind 'note' (gate.mjs BUDGET: note [6, 24, 1, 1]).")
CODE_LOVE = ("domainsResolve.js line 183: push content.notes.love[age < 35 ? 'before35' : 'from35'] in place of the two \"Love has no decade of "
             "its own …\" strings. Build and gate as for domain_note.ahead.")
AHEAD = {
    'Wealth': "From here your money follows the life you are living, and you shape it with the choices you make.",
    'Family': "From here you shape your family ties by how you show up for them.",
    'Career': "From here your work goes where your own choices take it.",
    'Social': "From here your circle follows the life you lead.",
    'Mind': "From here your mind follows the questions your life puts to you.",
    'Growth': "From here you grow through the choices you make, one year at a time.",
    'Health': "From here your body follows the habits you keep.",
}
rows = []
for i, (d, t) in enumerate(AHEAD.items(), 1):
    rows.append({'id': f'NK-{i:03d}', 'finding': 'RD-003', 'rule': '6 · person first (2026-12-02)', 'key': f'TEMPLATED tpl_domains · domain_note.ahead.{d}', 'file': F, 'old': '',
                 'new': t, 'note': 'New key. Replaces the code-built notes "Nothing in your later chapters rules …, so your decades set its course from here." and "All four of your chapters have opened, so … moves with your decades from here." (RD-003: the "later chapters" notes on 6 pages). The Social line is the auditor\'s sample, reworded off "the years you are in".', 'code': CODE_AHEAD})
rows.append({'id': 'NK-008', 'finding': 'RD-003', 'rule': '6 · person first (2026-12-02)', 'key': 'TEMPLATED tpl_domains · domain_note.love.before35', 'file': F, 'old': '',
             'new': "What you look for in love is already part of you, and it grows clearer with the years.", 'note': 'New key. Replaces "Love has no decade of its own, and you read it from your Home Chapter alone." (RD-003, the Love note on 4 pages). Shown under 35.', 'code': CODE_LOVE})
rows.append({'id': 'NK-009', 'finding': 'RD-003', 'rule': '6 · person first (2026-12-02)', 'key': 'TEMPLATED tpl_domains · domain_note.love.from35', 'file': F, 'old': '',
             'new': "What you look for in love holds steady through the years.", 'note': 'New key, the auditor\'s sample as filed. Replaces "Love has no decade of its own, and the pattern of your Home Chapter is the one your love life keeps." Shown from 35.', 'code': CODE_LOVE})
LAW = [r'[—–;:]', r'\b(may|might|perhaps|probably|likely|tends? to|often|usually|sometimes|should)\b', r'\byou can\b', r'\b(decade|character|chapter|gate|seat)s?\b', r',\s+so\b', r'\d']
for r in rows:
    for p in LAW:
        if re.search(p, r['new'], re.I): print('LAW', r['key'], p)
json.dump(rows, open(os.path.join(R, 'batch-new-keys.json'), 'w'), indent=1, ensure_ascii=False)
# HELD: proposals for the owner. Not in batch.json.
S = load()
held = [
    {'id': 'HELD-1', 'finding': 'RD-006 (MINOR)', 'key': 'TEMPLATED tpl_depth · seat.heavy_decade', 'file': S['TEMPLATED tpl_depth · seat.heavy_decade'][0], 'old': S['TEMPLATED tpl_depth · seat.heavy_decade'][1],
     'new': "In those years you also carry more weight on this side of yourself, reaching it slowly and with more effort.",
     'status': 'HELD for the owner', 'note': 'AU-11 approved this sentence word for word, so it changes only on the owner\'s word. RD-006: "it" has no referent, "earn it … pay for it first" makes no sense after a Health or a spending beat, and the decade, not the reader, is the subject. The auditor\'s draft ("… so you reach all of this slowly …") carries ", so", which the Domains gate bars, and names the decade; this one keeps the reader as subject, explains no mechanism and reads on a Health page. Gate: passes the domains gate as kind "lived" (one sentence, reader subject).'},
    {'id': 'HELD-2', 'finding': 'S-012 (first audit)', 'key': 'POSITION shishen_year_stem · turn_catalyst', 'file': S['POSITION shishen_year_stem · turn_catalyst'][0], 'old': S['POSITION shishen_year_stem · turn_catalyst'][1], 'new': None,
     'status': 'HELD (since 2026-12-01)', 'note': 'Not touched by this batch, as instructed.'},
]
for key, why in [('POSITION zhengcai_hour_stem · defline', 'RS-004, RD-007: "Your later life is ordered and well provided for." is the provided-for picture the Late Chapter ruling removes.'),
                 ('POSITION zhengcai_hour_branch · defline', 'RD-007: "a quiet habit of keeping everything provided for".'),
                 ('POSITION jiecai_hour_branch · defline', 'RD-002, sample-D section 5: "What you build in later life you will share, and you will defend your part of it." forecasts with "will" twice.'),
                 ('POSITION shishen_hour_branch · defline', 'RS section 5: "Your later life settles into good food, deep sleep …" (softer).')]:
    held.append({'id': f'HELD-{len(held)+1}', 'finding': why.split(':')[0], 'key': key, 'file': S[key][0], 'old': S[key][1], 'new': None, 'status': 'needs a ruling (AU-16 rules the defline as naming)',
                 'note': why + ' AU-16 protects the defline as two whole sentences of naming, so no rewrite is offered in the landing set; see the report\'s "needs the engine or a ruling" (RS-004). A draft for the first, from RS-004: "The Steward stands at your Hour Gate, in plain view. In later life people see how carefully you look after what you have."' if 'zhengcai_hour_stem' in key else why + ' AU-16 protects the defline as naming; listed for the owner with RS-004.'})
json.dump(held, open(os.path.join(R, 'batch-held.json'), 'w'), indent=1, ensure_ascii=False)
print(len(rows), 'new keys;', len(held), 'held')
