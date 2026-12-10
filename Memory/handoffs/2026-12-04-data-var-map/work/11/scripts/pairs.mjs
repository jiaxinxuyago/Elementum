import fs from 'node:fs';
const f = process.argv[2] + '/Elementum_App/src/content/pairs.js'; const L = fs.readFileSync(f, 'utf8').split('\n'); const out = []; let inBlock = null; let removed = 0; let blockStart = -1; let kept = 0; let emptied = 0;
for (let i = 0; i < L.length; i++) {
  const l = L[i];
  if (!inBlock && /^    (carry|carry_yin): \{$/.test(l)) { inBlock = l.trim().split(':')[0]; blockStart = out.length; kept = 0; out.push(l); continue; }
  if (inBlock) {
    if (/^    \},$/.test(l)) { if (kept === 0 && inBlock === 'carry_yin') { out.length = blockStart; removed += 2; emptied++; } else out.push(l); inBlock = null; continue; }
    if (/^      (catalyst|friction): \{/.test(l)) { removed++; continue; }
    kept++; out.push(l); continue;
  }
  out.push(l);
}
fs.writeFileSync(f, out.join('\n')); console.log('lines removed', removed, 'emptied carry_yin blocks', emptied);
