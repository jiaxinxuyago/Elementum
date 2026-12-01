# Step 5c: the lead's consolidation. Reads findings-raw.json (collect.py), tweaks-checked.json (verify_tweaks.py) and
# scores.json (scores.py); merges duplicates, applies the lead's decisions (below, each with its reason), and writes
# findings.json and tweaks.json. report.py then writes REPORT.md.   python3 consolidate.py
import json, os, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
raw = {f['id']: f for f in json.load(open(HERE + 'findings-raw.json', encoding='utf8'))}
chk = {t['id']: t for t in json.load(open(HERE + 'tweaks-checked.json', encoding='utf8'))}

DROP = {
 'B-019': 'Dropped. 己 born in 戌 is R4-9, which the owner ruled A (2026-11-29): the cell stays as coded, with 癸 and 丙 as its regular supports in that order (徐乐吾: 癸丙为辅). The auditor asked for it to be dropped in that case.',
 'B-033': 'Dropped. The replacement fails the Domains gate (a five-word run shared with bond.bind.year_hour), and the unit is one of the 35 undated base bond lines X-023 retires.',
 'B-034': 'Dropped. The unit is one of the thirteen unreached notes B-007 rewrites or retires, the gate does not know the key, and the replacement keeps "The General" as its subject.',
}
MERGE = {  # duplicate → the finding that keeps it
 'X-001': 'D-002', 'X-025': 'D-006', 'X-004': 'D-005', 'X-017': 'B-028', 'B-029': 'X-023', 'S-004': 'X-009', 'S-038': 'X-005',
}
SEVERITY = {
 'B-007': ('MINOR', 'Downgraded from MAJOR: all thirteen notes are on B999. No chart of the 160 the assembler drew reaches one, so no reader is known to see them. It stays a batch (rewrite three, retire or rewrite ten).'),
 'D-004': ('MINOR', 'Downgraded from MAJOR: a label slip with low reader harm (the auditor says so). It is code, listed under engine matters.'),
}
HELD = {'S-012': 'Held, not in tweaks.json. The station records this line under DOM-FW2 A (owner 2026-11-29, "shipped as shown"), so its wording was put before the owner.'}
NOTE = {
 'B-018': 'Checked against the R4 packet: 辛 born in 子 is not one of the fifteen cases, so no ruling covers it and it stays. The research file (qiongtong-tiaohou.md, row 辛子) records the choice: the summary table and both commentaries put 丙 first, the body text says 壬丙两透 without an order, and the code kept the text order. It needs the owner\'s word, as the R4 cases did (R4-16 below).',
 'B-030': 'Verified with one exception to the slot check, on purpose: the replacement puts back the {when} slot that last run\'s TWEAK CR-043 typed over with "this decade". The three sister units and the engine (depthResolve.js line 198) use {when}.',
 'B-035': 'The Domains gate does not know a family-keyed STRUCTURE key and checks nothing on it. Checked by hand: 35 words, two sentences, laws hold.',
 'B-036': 'The Domains gate does not know a family-keyed STRUCTURE key and checks nothing on it. Checked by hand: 33 words, two sentences, laws hold.',
 'D-005': 'Same unit as X-004 (TEMPLATED tpl_depth · seat.heavy_decade), two rewrites. The lead keeps D-005\'s, which puts the reader first and gives "it" nothing to miss; X-004\'s was "A heavy decade runs through those same years, so you build this slowly and put in the effort before you see the return."',
 'D-006': 'Same unit as X-025; either rewrite passes the laws. D-006\'s is kept.',
 'X-009': 'Same unit as S-004. X-009\'s rewrite is kept, because S-004\'s keeps the sentence that is the Career headline word for word.',
 'X-005': 'Same unit as S-038. X-005\'s rewrite is kept, because S-038\'s still opens on the reader as the lifelong carer, which is what contradicts the Sage elsewhere. Its "The cost is that" joint is one of the frames X-003 counts, so vary it when it lands.',
 'D-002': 'One finding with X-001 (the cross-reader counted about twenty Day-seat units; auditor D met nine on pages).',
 'D-003': 'No owner question: AU-5 A already rules it. The batch is the 13 units named, then a subject check added to the Domains gate and run over all 117 decade lines.',
 'X-023': 'One finding with B-029. Code and content: retire the 35 undated base lines, or point each base key at its .coming text (depthResolve.js line 293 falls back to the base key).',
 'B-028': 'One finding with X-017.',
}
RULING = {
 'P-1': ['D-002', 'D-012', 'D-014', 'D-024', 'D-025', 'B-025', 'S-009'],
 'P-4': ['X-003', 'D-009', 'D-010', 'D-031', 'S-029', 'S-031'],
 'DOM-B1': ['S-001', 'S-008', 'S-024', 'S-025', 'X-005', 'S-040', 'S-041'],
 'DOM-B2': ['X-002', 'S-026', 'D-033'],
 'DOM-B3': ['S-002', 'S-023', 'S-037'],
 'DOM-B4': ['S-003', 'X-016'],
 'DOM-B5': ['B-004', 'X-020', 'X-021', 'B-021', 'B-024'],
 'DOM-B6': ['B-003', 'B-032'],
 'DOM-B7': ['D-001', 'B-001', 'B-010', 'B-011', 'B-012', 'B-002', 'B-005', 'B-023', 'B-006'],
 'R4-16': ['B-018'],
 'AU-5 (ruled)': ['D-003'],
}
ENGINE = ['D-001', 'D-004', 'B-001', 'B-010', 'B-011', 'B-012', 'B-002', 'B-005', 'B-023', 'B-006', 'B-015', 'B-026', 'B-027', 'X-023', 'B-003']
ruling_of = {i: code for code, ids in RULING.items() for i in ids}
SURF = {'D': 'Domains', 'B': 'Blueprint', 'S': 'Seat readings', 'X': 'across surfaces'}
out = []; absorbed = collections.defaultdict(list)
for dup, keep in MERGE.items(): absorbed[keep].append(dup)
for fid, f in raw.items():
    if fid in MERGE: continue
    g = {'id': fid, 'severity': f['severity'], 'criterion': f['criterion'], 'pages': f['pages'], 'key': f['key'], 'quote': f['quote'], 'problem': f['problem'], 'fix': f['fix'],
         'auditors': [f['auditor']] + [raw[d]['auditor'] for d in absorbed[fid]], 'surface': SURF[fid[0]], 'status': 'kept'}
    if absorbed[fid]: g['merged'] = [{k: raw[d][k] for k in ('id', 'severity', 'pages', 'key', 'quote', 'problem', 'fix')} for d in absorbed[fid]]
    if fid in SEVERITY: g['filed_as'] = g['severity']; g['severity'], g['note'] = SEVERITY[fid]
    if fid in DROP: g['status'] = 'dropped'; g['note'] = DROP[fid]
    if fid in HELD: g['status'] = 'held'; g['note'] = HELD[fid]
    if fid in NOTE: g['note'] = (g.get('note', '') + ' ' + NOTE[fid]).strip()
    if fid in ruling_of: g['ruling'] = ruling_of[fid]
    if fid in ENGINE: g['engine'] = True
    if f['severity'] == 'TWEAK' and fid in chk:
        c = chk[fid]; g['tweak_check'] = {'verified': bool(c['ok'] or fid == 'B-030') and g['status'] == 'kept', 'quoteVerbatim': c['checks'].get('quoteVerbatim'), 'gate': c['checks'].get('gate'), 'gateTool': c['checks'].get('gateTool'), 'words': c['checks'].get('words')}
    out.append(g)
order = {'MAJOR': 0, 'MINOR': 1, 'TWEAK': 2}
out.sort(key=lambda g: (g['status'] != 'kept', order[g['severity']], 'DBSX'.index(g['id'][0]), int(g['id'][2:])))
json.dump(out, open(HERE + 'findings.json', 'w'), indent=1, ensure_ascii=False)
tw = [{'id': g['id'], 'key': chk[g['id']]['key'], 'file': chk[g['id']]['file'], 'path': chk[g['id']]['path'], 'old': chk[g['id']]['old'], 'new': chk[g['id']]['new']}
      for g in out if g['severity'] == 'TWEAK' and g['status'] == 'kept' and g['tweak_check']['verified']]
json.dump(tw, open(HERE + 'tweaks.json', 'w'), indent=1, ensure_ascii=False)
kept = [g for g in out if g['status'] == 'kept']
print(len(raw), 'filed;', len(MERGE), 'merged;', len(out) - len(kept), 'dropped or held;', len(kept), 'kept', dict(collections.Counter(g['severity'] for g in kept)), '; tweaks.json', len(tw))
