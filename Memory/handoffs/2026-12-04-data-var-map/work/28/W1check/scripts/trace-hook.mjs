// trace-hook.mjs : a node loader hook for the checker's miss proof. It changes no value. In the stack's modules it
//   - makes unit() of readingContentCore.js push every address it is asked, with hit or miss and the station key in
//     hand, onto globalThis.__TRACE (when that list exists)
//   - makes the five key lookups (stationWords, almanacWords, chapterWords, depthWords, yearWords) note the station
//     key they were asked, so a miss can be traced back to the key of main's old generated module.
export async function load(url, context, nextLoad) {
  const r = await nextLoad(url, context);
  const swap = (src, from, to) => { const out = src.replace(from, to); if (out === src) throw new Error('trace-hook: pattern not found in ' + url); return out; };
  if (/\/src\/content\/readingContentCore\.js$/.test(url)) {
    return { ...r, source: swap(String(r.source), "if (typeof words !== 'string') {", "if (globalThis.__TRACE) globalThis.__TRACE.push([[variable, sign, member, form, alternate].join(' > '), typeof words === 'string', globalThis.__KEY ?? null, globalThis.__WHO ?? null]);\n      if (typeof words !== 'string') {") };
  }
  if (!/\/chkW1\/w1\//.test(url)) return r;
  if (/\/components\/reading\/stationUnits\.js$/.test(url)) return { ...r, source: swap(String(r.source), 'export function stationWords(key) {', "export function stationWords(key) { globalThis.__KEY = key; globalThis.__WHO = 'stationWords';") };
  if (/\/almanac\/yearResolve\.js$/.test(url)) return { ...r, source: swap(String(r.source), 'export function yearWords(key, baziYear = null) {', "export function yearWords(key, baziYear = null) { globalThis.__KEY = key; globalThis.__WHO = 'yearWords';") };
  if (/\/almanac\/almanacResolve\.js$/.test(url)) { let s = String(r.source); for (const f of ['almanacWords', 'chapterWords', 'depthWords']) s = swap(s, `export function ${f}(key) {`, `export function ${f}(key) { globalThis.__KEY = key; globalThis.__WHO = '${f}';`); return { ...r, source: s }; }
  return r;
}
