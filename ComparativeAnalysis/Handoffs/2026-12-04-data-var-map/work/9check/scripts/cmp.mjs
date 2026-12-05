import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'
const walk=(d,b=d,o=[])=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name); e.isDirectory()?walk(p,b,o):o.push(path.relative(b,p))}return o}
const [A,B]=process.argv.slice(2)
const fa=walk(A), fb=walk(B)
// hash in file names: name-XXXXXXXX.ext (8 chars base64url-ish)
const HASH=/-([A-Za-z0-9_-]{8})(\.[a-z0-9]+)$/
const stem=(f)=>f.replace(HASH,'-#$2')
const names=new Set()
for(const f of [...fa,...fb]){const m=HASH.exec(f); if(m) names.add(path.basename(f))}
// normalise: replace every known hashed basename with its stem, in content
const esc=(s)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
const list=[...names].sort((a,b)=>b.length-a.length)
const map=new Map(list.map(n=>[n,stem(n)]))
const re=new RegExp(list.map(esc).join('|'),'g')
const normText=(buf)=>{let s=buf.toString('latin1'); s=s.replace(re,(m)=>map.get(m)); return s}
const h=(s)=>crypto.createHash('sha1').update(s).digest('hex')
const ma=new Map(fa.map(f=>[stem(f),f])), mb=new Map(fb.map(f=>[stem(f),f]))
if(ma.size!==fa.length||mb.size!==fb.length) console.log('WARN stem collision',ma.size,fa.length,mb.size,fb.length)
let sameRaw=0,sameName=0,diffNorm=[],onlyA=[],onlyB=[],renamed=0
for(const [k,f] of ma){ if(!mb.has(k)){onlyA.push(f);continue}
 const g=mb.get(k); const x=fs.readFileSync(path.join(A,f)), y=fs.readFileSync(path.join(B,g))
 if(f===g) sameName++; else renamed++
 if(f===g && x.equals(y)){sameRaw++;continue}
 if(h(normText(x))!==h(normText(y))) diffNorm.push([f,g,x.length,y.length]) }
for(const [k,f] of mb) if(!ma.has(k)) onlyB.push(f)
console.log({filesA:fa.length,filesB:fb.length,sameNameAndBytes:sameRaw,sameName,renamed,onlyA,onlyB,diffAfterNormalising:diffNorm})
