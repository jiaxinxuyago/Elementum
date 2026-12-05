import fs from 'node:fs'; import path from 'node:path'
const ROOT=process.argv[2]; const all=JSON.parse(fs.readFileSync(process.argv[3],'utf8'))
const fcache=new Map(); const read=(f)=>{if(!fcache.has(f)){let t=null; try{const p=path.join(ROOT,f); t=fs.statSync(p).isFile()?fs.readFileSync(p,'utf8'):'<DIR>'}catch{} fcache.set(f,t)} return fcache.get(f)}
const groups={}; const noFile=[]; const keyMiss=new Map(); const entryMiss=new Map(); const wheres={}
for(const x of all){const s=x.s; const k=s.state+':'+s.at.kind; if(s.at.kind==='station') continue; (groups[k] ||= {n:0,files:new Set()}).n++
 if(!s.at.file){wheres[x.var]=(s.at.where||'')+' | '+s.at.key; continue}
 groups[k].files.add(s.at.file)
 if(s.at.kind==='picture'){ if(/[{*]/.test(s.at.file)){ (groups[k].pattern ||= new Set()).add(x.var+' '+s.at.file) } else if(read(s.at.file)===null) noFile.push([x.var,s.slot,s.at.file]); continue }
 const src=read(s.at.file); if(src===null){noFile.push([x.var,s.slot,s.at.file]);continue}
 if(src==='<DIR>') continue
 // identifiers named in the key: words of 3+ chars that look like code names
 const ids=[...String(s.at.key).matchAll(/[A-Za-z_][A-Za-z0-9_]{2,}/g)].map(m=>m[0]).filter(w=>!/^(line|lines|and|the|called|read|its|keys|key|every|said|form|core|with|from|for|body|function|table|each|one|two|per|not|this|that|then|when|under|after|over|page|tile|headline|condition|components|reading|engine|content|src|jsx|inline)$/i.test(w))
 const hit=ids.filter(w=>src.includes(w)); if(ids.length&&!hit.length){ if(!keyMiss.has(x.var)) keyMiss.set(x.var,[s.at.file,s.at.key]) }
 const m=/line (\d+)/.exec(s.at.key); if(m&& +m[1]>src.split('\n').length) noFile.push([x.var,s.slot,'line past end',s.at.file,s.at.key])
 if(s.at.entry!=null && !src.includes(String(s.at.entry))){ if(!entryMiss.has(x.var)) entryMiss.set(x.var,{file:s.at.file,key:s.at.key,miss:[],n:0}); const e=entryMiss.get(x.var); e.n++; if(e.miss.length<6) e.miss.push(String(s.at.entry)) }
}
for(const [k,g] of Object.entries(groups)) console.log(k,g.n,'slots in',g.files.size,'files', g.pattern?('; pattern paths: '+[...g.pattern].length):'')
console.log('\nFILE MISSING:',noFile.length); for(const r of noFile.slice(0,30)) console.log('  ',r.join(' | '))
console.log('\nKEY names nothing found in the file:',keyMiss.size); for(const [v,r] of keyMiss) console.log('  ',v,'|',r.join(' | '))
console.log('\nno file, a "where":',Object.keys(wheres).length); for(const [v,r] of Object.entries(wheres)) console.log('  ',v,'|',r)
console.log('\nENTRY (member) not found as text in the file:',entryMiss.size); for(const [v,e] of entryMiss) console.log('  ',v,'|',e.file.replace('Elementum_App/src/',''),'|',e.key.slice(0,60),'|',e.n,'entries e.g.',e.miss.join(', '))
for(const [k,g] of Object.entries(groups)) if(g.pattern) console.log('\n',k,'pattern paths:\n  '+[...g.pattern].join('\n  '))
