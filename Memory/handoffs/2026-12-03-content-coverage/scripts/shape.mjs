// dump the top-level shape of every content module
import fs from 'node:fs';
const root = '/home/user/elementum/Elementum_App/src/content/';
const files = ['k2.js', 'pairs.js', 'ladder.js', 'mergedReading.js', 'dmPools.js', 'stemVariants.js', 'archetypeSource.js', 'cycles.js', 'compatContent.js', 'metrics.js', 'almanac.js', 'dailyGuidance.js', 'tgNames.js', 'tgPatterns.js', 'positions.js', 'domains.js', 'depth.js', 'depthChaptersEnergy.js', 'depthStars.js', 'index.js', 'reading/readingContent.js', 'reading/facesContent.js', 'reading/surfaceContent.js', 'reading/index.js'];
const shape = (v, d = 0) => {
  if (v == null) return String(v);
  if (typeof v === 'string') return `str(${v.split(/\s+/).length}w)`;
  if (typeof v !== 'object') return typeof v;
  if (Array.isArray(v)) return `[${v.length}]${v.length && d < 2 ? ' of ' + shape(v[0], d + 1) : ''}`;
  const ks = Object.keys(v);
  if (d >= 2) return `{${ks.length}: ${ks.slice(0, 6).join(',')}${ks.length > 6 ? ',…' : ''}}`;
  return `{${ks.length}: ` + ks.slice(0, 7).map((k) => `${k}=${shape(v[k], d + 1)}`).join(' | ') + (ks.length > 7 ? ' | …' : '') + '}';
};
for (const f of files) {
  try { const m = await import(root + f); console.log('=== ' + f); for (const [k, v] of Object.entries(m)) console.log('  ' + k + ': ' + (typeof v === 'function' ? 'fn' : shape(v)).slice(0, 420)); }
  catch (e) { console.log('=== ' + f + ' FAILED ' + String(e).slice(0, 160)); }
}
