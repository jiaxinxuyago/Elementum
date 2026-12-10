import fs from 'node:fs'; import path from 'node:path'
const ROOT=process.argv[2]; const all=JSON.parse(fs.readFileSync(process.argv[3],'utf8'))
// strict: member-file pointers. the file's own `key` (or name) must equal the leading part(s) of the member
let n=0,bad=[]; const seenPairs={}
for(const x of all){const s=x.s; if(s.state!=='pointer'||s.at.kind!=='station'||s.member==null||s.out_of_reach) continue
 const folder=s.at.file.split('/').slice(-2)[0]; if(folder==='TEMPLATED') continue; n++
 const base=path.basename(s.at.file,'.json'); const j=JSON.parse(fs.readFileSync(path.join(ROOT,s.at.file),'utf8')); const fk=String(j.key??'')
 const m=String(s.member)
 const ok = m===fk || m===base || m.startsWith(fk+'_')||m.startsWith(fk+'.')||m.startsWith(base+'_')||m.startsWith(base+'.') || m.toLowerCase()===base.toLowerCase() || m.toLowerCase().startsWith(base.toLowerCase()+'.')
 const sig=x.axis+' <- '+folder; (seenPairs[sig] ||= {ok:0,bad:0})[ok?'ok':'bad']++
 if(!ok) bad.push(`${x.var} | member ${m} | file ${folder}/${base}.json (key ${fk}) | ${s.at.key}`) }
console.log('member-file pointers checked strictly:',n,'not matching:',bad.length); console.log(seenPairs)
const byVar={}; for(const b of bad){const v=b.split(' | ')[0]; (byVar[v] ||= []).push(b)} for(const [v,l] of Object.entries(byVar)) console.log(v,l.length,'\n   ',l.slice(0,3).join('\n    '))
