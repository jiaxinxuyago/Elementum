// s1-domain-lock.mjs: the checker's S1 on the wave 2 stack (work/29/M2check/CHECK.md). The eight domain names of
// code.positions.DOMAIN_TAXONOMY are still the keys domainsResolve.js matches the seats by and prints (RULING at :47,
// the pages built and matched at :102). Those two places go into source.also and one sentence into notes. The lock base
// is then written by the tool (lockBase.mjs --write) and must equal origin/main's. No word of the station is read or written.
import fs from 'node:fs'
const FILE = 'Reading/Database/datamap/variables.json'
const text = fs.readFileSync(FILE, 'utf8'); const j = JSON.parse(text)
if (JSON.stringify(j, null, 2) + '\n' !== text) throw new Error('variables.json is not in the layout this script writes back')
const v = j.variables.find((x) => x.id === 'code.positions.DOMAIN_TAXONOMY')
if (v.source.also || v.lock_base) throw new Error('the record already has places or a lock')
v.source.also = [
  'components/reading/domainsResolve.js:47 RULING (the eight names typed as keys: the ruling domains of each god, which give a seat its domains)',
  'components/reading/domainsResolve.js:102 DOMAIN_TAXONOMY (each page is built for a name of the list and matched against the seat domains by that name, then printed as it is: domain: d at :192, drawn by DepthViews.jsx)',
]
v.notes += ' B26 M2 (9 December 2026, the check of wave 2, S1): the names are still the keys domainsResolve.js matches the seats by and prints, so an edit in the md twin would break the domain pages. The two places are in source.also and the lock is back as main held it.'
fs.writeFileSync(FILE, JSON.stringify(j, null, 2) + '\n')
console.log('source.also 2 places, notes one sentence')
