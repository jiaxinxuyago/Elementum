import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const D = process.argv[2]; const sw = fs.readFileSync(path.join(D, 'sw.js'), 'utf8');
const urls = [...sw.matchAll(/url:"([^"]+)"/g)].map(m => m[1]);
let raw = 0, gz = 0, br = 0; const rows = [];
for (const u of new Set(urls)) { const p = path.join(D, u); if (!fs.existsSync(p)) { console.log('missing', u); continue; } const b = fs.readFileSync(p); const g = zlib.gzipSync(b).length; const r = zlib.brotliCompressSync(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }).length; raw += b.length; gz += g; br += r; rows.push([u, b.length, g]); }
console.log(D.split('/').pop(), 'precache entries', new Set(urls).size, 'raw KiB', (raw/1024).toFixed(1), 'gzip KiB', (gz/1024).toFixed(1), 'brotli q5 KiB', (br/1024).toFixed(1));
rows.sort((a,b)=>b[1]-a[1]); for (const r of rows.slice(0,6)) console.log('  ', r[0], (r[1]/1024).toFixed(1), (r[2]/1024).toFixed(1));
console.log('skipWaiting', /skipWaiting/.test(sw), 'clientsClaim', /clientsClaim/.test(sw), 'cleanupOutdatedCaches', /cleanupOutdatedCaches/.test(sw));
