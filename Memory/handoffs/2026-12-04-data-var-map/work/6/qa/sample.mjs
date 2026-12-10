// Seeded sample of pages and fields from pages.json. Seed 20261204.
import fs from 'node:fs';
const R='/home/user/elementum/';
const pg=JSON.parse(fs.readFileSync(R+'Reading/Database/datamap/pages.json','utf8')).pages;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=mulberry32(20261204);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// ten pages: shuffle pages that have at least 3 fields, take one per area first so every area with fields is touched, then fill
const withF=pg.filter(p=>p.fields.length>=3);
const byArea={};for(const p of shuffle(withF)){(byArea[p.area]??=[]).push(p)}
const areas=shuffle(Object.keys(byArea));
const pick=[];for(const a of areas){if(pick.length<10)pick.push(byArea[a][0])}
for(const p of shuffle(withF)){if(pick.length>=10)break;if(!pick.includes(p))pick.push(p)}
const out=[];
// 25 fields: 2 from each page, then 5 more from a shuffle of the rest
const rest=[];
for(const p of pick){const f=shuffle(p.fields);f.slice(0,2).forEach(x=>out.push([p,x]));f.slice(2).forEach(x=>rest.push([p,x]))}
shuffle(rest).slice(0,5).forEach(x=>out.push(x));
let n=0;
for(const [p,f] of out){n++;console.log(`${n}. [${p.id}] (${p.kind}, ${p.file}) FIELD: ${f.field} | type ${f.type} | from ${f.from} lock ${JSON.stringify(f.locked_for)} | singleton ${f.singleton} | sel ${f.sel}`);for(const v of f.vars)console.log(`      VAR ${v.var} | ${v.type} | ${v.axis} x ${v.count} | ${JSON.stringify(v.flags)}`);if(f.note)console.log('      note: '+String(f.note).slice(0,300))}
fs.writeFileSync('sample.json',JSON.stringify(out.map(([p,f])=>({page:p.id,file:p.file,field:f})),null,1));
