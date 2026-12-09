import json, sys
p='Reading/Database/datamap/variables.json'
ITEMS={
'bond':[('"components/reading/depthResolve.js:330 自刑 (with 六合, 六冲, 六害, 刑, in a test or a bond made by the code.','"components/reading/depthResolve.js:330 自刑 (in a test or a bond made by the code.',1)],
'k2':[('The same five words also sit in journeyData.js FAMILY_FN, in engine/almanac/index.js FN_OF_FAMILY','journeyData.js FAMILY_FN reads the same five words from the content file (B26 G2). They are keys in engine/almanac/index.js FN_OF_FAMILY',1),
      ('falls back to FAMILY_FN (journeyData.js:38), which holds the same five words.','falls back to FAMILY_FN (journeyData.js:39), which reads the same five words from the content file.',1)],
'joined':[('so its place has left source.also. Code places in other files are left, so the lock stays until their batches switch them. B26 G3 (9 December 2026): almanacResolve.js reads the word from the content file (liftWord). Its list LIFT_STEP holds the five members as keys. Life Chapters still reads its own copy.',
  'so its place has left source.also. Code places in other files were left then, so the lock stayed until their batches switched them. B26 G3 (9 December 2026): almanacResolve.js reads the word from the content file (liftWord). Its list LIFT_STEP holds the five members as keys. Life Chapters read its own copy until G2 and G3 were joined.',1),
 ('so its place has left source.also. Code places in other files are left, so the lock stays until their batches switch them. B26 G3 (9 December 2026): almanacResolve.js reads the verb from the content file and sets its first letter small (landVerb). Life Chapters still reads its own copy.',
  'so its place has left source.also. Code places in other files were left then, so the lock stayed until their batches switched them. B26 G3 (9 December 2026): almanacResolve.js reads the verb from the content file and sets its first letter small (landVerb). Life Chapters read its own copy until G2 and G3 were joined.',1),
 ('so its place moved from source.also to engine_keys (owner Q35), and the file is unchanged. Code places in other files are left, so the lock stays until their batches switch them.',
  'so its place moved from source.also to engine_keys (owner Q35), and the file is unchanged. Code places in other files were left then, so the lock stayed until their batches switched them.',1)]}
s=open(p,encoding='utf8').read()
for a,b,n in ITEMS[sys.argv[1]]:
    c=s.count(a); assert c==n,(a[:60],c); s=s.replace(a,b)
json.loads(s); open(p,'w',encoding='utf8').write(s); print('applied',sys.argv[1])
