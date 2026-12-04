"""findings.json: the three re-score reports' findings, merged by unit and by class, each with what the batch does."""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(H)
batch = json.load(open(os.path.join(R, 'batch.json'))); nk = json.load(open(os.path.join(R, 'batch-new-keys.json'))); held = json.load(open(os.path.join(R, 'batch-held.json')))
REP = {'sample-D.md': 'Domains (sample-D)', 'sample-B.md': 'Blueprint (sample-B)', 'sample-S.md': 'Seat readings (sample-S)'}
finds = []
for f, surf in REP.items():
    for line in open(os.path.join(R, 'audit', f)):
        m = re.match(r'^\| (R[DBS]-\d{3}) \| (MAJOR|MINOR|TWEAK) \| (.*?) \| (.*?) \| (.*?) \| (.*?) \| (.*?) \| (.*) \|\s*$', line)
        if m:
            i, sev, crit, pages, keys, quoted, what, fix = m.groups()
            finds.append({'id': i, 'report': surf, 'severity': sev, 'criterion': crit, 'pages': pages, 'station_keys': keys, 'quoted': quoted, 'what_is_wrong': what, 'auditor_fix': fix})
ENGINE = {
 'RD-005': 'Needs the engine: DOM-7 fix 1 (two seats in one gate read the lead seat\'s beat). Built on the dev site in commit 72e42b28 by the DOM-7 batch, behind DOM7_LIVE; not part of this batch.',
 'RB-002': 'Needs the engine: R2 extended to the paths (stateHoldsPairing). Built on the dev site in commit 8d4fb831 (DOM-7 item 2); not part of this batch.',
 'RB-003': 'Needs the engine: confirmed in code (DEC_MAX = 75 in domainsResolve.js; 9 pillars in calculator.js, so every absent character comes in some computed decade). A working-tree change to depthResolve.js by the DOM-7 session already reads every computed decade; not part of this batch. Life Chapters (chaptersResolve.js line 157) has the same label.',
 'RB-006': 'Needs the engine: a no-hour variant of bond.none_hard and the condition to read it. Not written (the task lists it for the engine).',
 'RB-007': 'Needs the engine: the bridge held where the season asks for the same element. Built on the dev site in commit 94f92666 (DOM-7 item 3).',
 'RB-009': 'Needs the engine: 枭神夺食 beside a state formed through output. Covered on the dev site by commit 8d4fb831 (DOM-7 item 2: the pairing needs the Alchemist on a stem or the month branch, and never beside a state formed through output).',
 'RB-010': 'Needs the engine: 食神制杀 beside a state that overrules it. B076 (食神格 formed.cured) is covered by commit 8d4fb831; B014 (月刃格 whose only control is the General) is not, and needs one more condition.',
 'RB-012': 'Needs the engine or a ruling: a bridge where the season need is the state\'s breaker or excess (B022, B133). Not written.',
 'RB-013': 'Needs the engine: the 伤官 weak + peers + wealth chart takes the peers path (B025), with a new status.formed.none.peers unit. Not written.',
 'RB-016': 'Left: retiring the pathless cured notes and the family-keyed notes needs a resolver reachability check (as B-007 and B-028 were left on 2026-12-03). The "you can" in officer · status.broken.unchecked and the noun "friction" in zhengguan_ge · status.formed.cured are fixed in case they still print.',
 'RS-004': 'Needs a ruling: AU-16 rules the defline as naming. Listed in batch-held.json with RS-004\'s draft.',
 'RS-005': 'Not changed: the line is the owner\'s DOM-1 sample (zhengcai_hour_stem · domain_readings.Family), which the gate comment records as the ruled shape for "the people after you" with no era.',
 'RD-030': 'Not changed: the line is the owner\'s P-4 sample, and a TWEAK is not one of rules 1 to 9.',
 'RD-006': 'HELD for the owner (AU-11 approved the sentence word for word). Proposal in batch-held.json.',
 'RB-004': 'Text half in the batch (the harm, punish and self-punish lived and past lines open on the act; the Hour people phrase varied). Composer half needs the engine: group bond lines under one chapter sub-label and cap part 4 at four lines.',
 'RB-015': 'In the batch: the 13 unversioned Day and Hour bond units that stated a partner or a household are rewritten tense-neutral, not retired (retiring needs a reachability check).',
}
rows_by = {}
for x in batch + nk:
    for fid in re.findall(r'R[DBS]-\d{3}', x['finding']): rows_by.setdefault(fid, []).append(x['id'])
for f in finds:
    ids = rows_by.get(f['id'], [])
    note = ENGINE.get(f['id'])
    if ids and note: act = f'{note} Batch rows: {", ".join(ids)}.'
    elif ids: act = f'In the batch: {len(ids)} row(s), {", ".join(ids)}.'
    else: act = note or 'Not in the batch.'
    f['batch'] = act; f['batch_rows'] = ids
# merged by unit: every station key the batch, the new keys and the held list touch, with the findings that name it
by_unit = {}
for x in batch: by_unit[x['key']] = {'batch_row': x['id'], 'rule': x['rule'], 'findings': x['finding'], 'old': x['old'], 'new': x['new']}
for x in nk: by_unit[x['key']] = {'batch_row': x['id'], 'rule': x['rule'], 'findings': x['finding'], 'old': '', 'new': x['new'], 'new_key': True}
for x in held: by_unit[x['key']] = {'batch_row': x['id'], 'rule': x['status'], 'findings': x['finding'], 'old': x['old'], 'new': x.get('new')}
# merged by class: the same fault filed by more than one auditor
CLASSES = [
 ('A partner or a household stated as fact at the Day seat or the Day Gate (P-1)', ['RD-001', 'RS-001', 'RB-001', 'RB-015', 'RD-016', 'RS-016', 'RB-020', 'RD-021', 'RD-019'], 'MAJOR'),
 ('Hour seats true at any age (DOM-1)', ['RD-002', 'RS-005', 'RS-010', 'RS-026'], 'MAJOR'),
 ('The Late Chapter as provision for a time after (DOM-2)', ['RD-007', 'RD-008', 'RS-003', 'RS-004', 'RS-007', 'RS-008', 'RS-009', 'RS-006'], 'MAJOR (RS pattern 5, RD pattern 3)'),
 ('Best-when advice (DOM-3)', ['RD-004', 'RS-012', 'RS-013', 'RS-014', 'RS-015', 'RS-020', 'RS-023'], 'MAJOR'),
 ('The teaser restated (AU-12)', ['RS-002', 'RD-014'], 'MAJOR'),
 ('Templates that explain the system (person first, 2026-12-02)', ['RD-003', 'RD-015', 'RD-006'], 'MAJOR'),
 ('Lived beats that retell the recognition, and Month ages (AU-2)', ['RD-009', 'RD-011', 'RD-012', 'RD-013', 'RD-017', 'RD-018', 'RD-010'], 'MINOR'),
 ('Composition: two right units that contradict on one page (DOM-7 and R2)', ['RD-005', 'RB-002', 'RB-007', 'RB-009', 'RB-010', 'RB-011', 'RB-012', 'RB-013', 'RB-006'], 'MAJOR'),
 ('Repeated frames down a Blueprint page (R16, AU-9)', ['RB-004', 'RB-005', 'RB-014'], 'MAJOR'),
 ('The nouns Catalyst and Friction, "you can", tense (WM8, voice)', ['RB-017', 'RB-018', 'RB-019', 'RB-021', 'RB-022', 'RB-023', 'RB-025', 'RB-016'], 'TWEAK'),
 ('The "no decade of yours" label (RB-003)', ['RB-003'], 'MAJOR'),
]
fx = {f['id']: f for f in finds}
merged = [{'class': c, 'severity': sev, 'auditor_ids': ids, 'reports': sorted({fx[i]['report'] for i in ids if i in fx}), 'batch_rows': sorted({r for i in ids for r in fx.get(i, {}).get('batch_rows', [])})} for c, ids, sev in CLASSES]
out = {'note': 'The three sealed re-score reports of 2026-12-04 (rescore/audit/sample-D.md, sample-B.md, sample-S.md). "findings" keeps each auditor finding with what the corrective batch does with it; "merged" groups the same fault across the reports; "by_unit" lists every station unit the batch, the new keys and the held list touch.',
       'counts': {r: {s: sum(1 for f in finds if f['report'] == r and f['severity'] == s) for s in ('MAJOR', 'MINOR', 'TWEAK')} for r in REP.values()},
       'merged': merged, 'findings': finds, 'by_unit': by_unit}
json.dump(out, open(os.path.join(R, 'findings.json'), 'w'), indent=1, ensure_ascii=False)
print(out['counts']); print(len(finds), 'findings;', sum(1 for f in finds if not f['batch_rows'] and f['id'] not in ENGINE), 'with no action:', [f['id'] for f in finds if not f['batch_rows'] and f['id'] not in ENGINE])
