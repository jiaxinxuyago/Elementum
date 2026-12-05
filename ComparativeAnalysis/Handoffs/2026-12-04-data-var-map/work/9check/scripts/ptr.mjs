import fs from 'node:fs'; import path from 'node:path'
const ROOT=process.argv[2]; const AX=path.join(ROOT,'Reading/Database/templates/by_axis/json')
const tpl=[]; const walk=(d)=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name); if(e.isDirectory()) walk(p); else if(e.name.endsWith('.template.json')) tpl.push(p)}}; walk(AX)
const cache=new Map(); const load=(f)=>{if(!cache.has(f)){try{cache.set(f,JSON.parse(fs.readFileSync(path.join(ROOT,f),'utf8')))}catch(e){cache.set(f,null)}} return cache.get(f)}
// resolve a key like candidates.a.b or candidates.units["x.y"] or candidates.a[0]
function resolve(obj,key){ let cur=obj; let rest=key
 while(rest.length){ let m
  if((m=/^\["((?:[^"\\]|\\.)*)"\]/.exec(rest))){cur=cur?.[JSON.parse('"'+m[1]+'"')]; rest=rest.slice(m[0].length)}
  else if((m=/^\[(\d+)\]/.exec(rest))){cur=cur?.[+m[1]]; rest=rest.slice(m[0].length)}
  else if((m=/^\.?([^.\[]+)/.exec(rest))){cur=cur?.[m[1]]; rest=rest.slice(m[0].length)}
  else return {bad:'cannot parse '+rest}
  if(cur===undefined) return {missing:true} }
 return {value:cur} }
const hasText=(v)=> typeof v==='string'? v.trim().length>0 : Array.isArray(v)? v.some(hasText) : v&&typeof v==='object'? Object.values(v).some(hasText) : typeof v==='number'
const stats={station:0,ok:0}; const bad=[]; const keyShapes={}; const dup=new Map()
const all=[]
for(const f of tpl){const t=JSON.parse(fs.readFileSync(f,'utf8')); const rel=path.relative(AX,f)
 for(const s of t.slots){ if(!s.at) continue; all.push({rel,t,s})
  if(s.at.kind==='station'&&s.state==='pointer'){stats.station++
   const shape=s.at.key.replace(/\["[^\]]*"\]/g,'["…"]').replace(/\[\d+\]/g,'[n]').split('.').slice(0,3).join('.'); keyShapes[shape]=(keyShapes[shape]||0)+1
   if(!s.at.file){bad.push([rel,s.slot,'no file',JSON.stringify(s.at)]);continue}
   const j=load(s.at.file); if(!j){bad.push([rel,s.slot,'file missing or not JSON',s.at.file]);continue}
   const r=resolve(j,s.at.key); if(r.bad||r.missing){bad.push([rel,s.slot,'key not found',s.at.file,s.at.key]);continue}
   if(!hasText(r.value)){bad.push([rel,s.slot,'key holds no text',s.at.file,s.at.key,JSON.stringify(r.value)]);continue}
   const id=s.at.file+'#'+s.at.key; if(!dup.has(id)) dup.set(id,[]); dup.get(id).push(rel+' :: '+s.slot)
   stats.ok++ } } }
console.log(stats,'bad',bad.length); for(const b of bad.slice(0,40)) console.log('  BAD',b.join(' | '))
console.log('key shapes (top):',Object.entries(keyShapes).sort((a,b)=>b[1]-a[1]).slice(0,25).map(([k,n])=>k+' '+n).join('  '))
const d2=[...dup.entries()].filter(([k,v])=>v.length>1); console.log('station places pointed at by more than one slot:',d2.length); for(const [k,v] of d2.slice(0,12)) console.log('  ',k,'<=',v.join('  &  '))
fs.writeFileSync(process.argv[3],JSON.stringify(all.map(x=>({rel:x.rel,var:x.t.$template,axis:x.t.axis.id,mode:x.t.slots_listed,s:x.s}))))
