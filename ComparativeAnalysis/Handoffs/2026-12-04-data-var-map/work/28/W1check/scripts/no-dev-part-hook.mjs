// no-dev-part-hook.mjs : a node loader hook that stands a tree as the LIVE build stands: the dev only part is never
// joined. src/content/readingContentDev.js gives the loader's own unit() and takes no part, so a dev only unit is a
// miss through either door, as it is on elementum.life (where the door and its callers are dropped). With it the
// value proofs say whether any resolver of the live design needs a dev only unit.
export async function load(url, context, nextLoad) {
  const r = await nextLoad(url, context);
  if (/\/src\/content\/readingContentDev\.js$/.test(url)) {
    const src = String(r.source); const out = src.replace(/import DEV from [^\n]*\n/, '').replace(/export const unit = [^\n]*/, 'export const unit = readingContent.unit;');
    if (out === src || /joinPart\(readingContent/.test(out)) throw new Error('no-dev-part-hook: the door was not as expected');
    return { ...r, source: out };
  }
  return r;
}
