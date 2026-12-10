import fs from 'node:fs'; import path from 'node:path'
const ROOT=process.argv[2]; const AXJ=path.join(ROOT,'Reading/Database/templates/by_axis/json')
const all=JSON.parse(fs.readFileSync(process.argv[3],'utf8'))
const alias=new Map(); const add=(a,b)=>{a=String(a).toLowerCase();b=String(b).toLowerCase(); if(!alias.has(a))alias.set(a,new Set()); alias.get(a).add(b); if(!alias.has(b))alias.set(b,new Set()); alias.get(b).add(a)}
for(const d of ['STEM','GOD']) for(const f of fs.readdirSync(path.join(AXJ,d)).filter(f=>f.endsWith('.json')&&!f.endsWith('.template.json'))){const j=JSON.parse(fs.readFileSync(path.join(AXJ,d,f),'utf8')); add(f.replace('.json',''),j.key)}
for(const [a,b] of Object.entries({木:'wood',火:'fire',土:'earth',金:'metal',水:'water',子:'zi',丑:'chou',寅:'yin',卯:'mao',辰:'chen',巳:'si',午:'wu',未:'wei',申:'shen',酉:'you',戌:'xu',亥:'hai'})) add(a,b)
const axes=JSON.parse(fs.readFileSync(path.join(ROOT,'Reading/Database/datamap/axes.json'),'utf8')).axes
for(const a of axes) for(const [m,l] of Object.entries(a.aliases||{})) for(const x of l) add(m,x)
const tok=(s)=>String(s).toLowerCase().split(/[._|×\s·\[\]"\/]+/).filter(Boolean)
let checked=0, nomember=0; const fails={}
for(const x of all){const s=x.s; if(s.state!=='pointer'||s.at.kind!=='station') continue; if(s.member==null){nomember++;continue} checked++
 const hay=new Set(tok(path.basename(s.at.file,'.json')+' '+s.at.key)); let fileKey=''; try{fileKey=JSON.parse(fs.readFileSync(path.join(ROOT,s.at.file),'utf8')).key||''}catch{}; for(const t of tok(fileKey)) hay.add(t)
 const hayStr=[...hay].join(' ')
 const need=tok(s.member); const miss=need.filter(t=>!(hay.has(t)||[...(alias.get(t)||[])].some(a=>hay.has(a)||tok(a).every(z=>hay.has(z)))))
 if(miss.length){ if(s.out_of_reach) continue; (fails[x.var] ||= []).push(`${s.member} -> ${path.basename(s.at.file)} ${s.at.key}  (missing ${miss.join(',')})`) } }
console.log('station pointers with a member checked:',checked,' with member null:',nomember)
for(const [v,l] of Object.entries(fails)) console.log(`\n${v}: ${l.length} of its pointers do not spell their member, e.g.\n   `+l.slice(0,4).join('\n   '))
