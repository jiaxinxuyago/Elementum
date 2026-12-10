// loud-miss.mjs : a node loader hook. It makes the two doors of the content file (readingContentLoader.js and
// readingContentEager.js) behave as in a dev build: DEV_BUILD is true, so every miss the caller did not say it expects
// is written with console.error, once an address. Used as: node --import ./register-loud-miss.mjs <a proof script>.
// It shows, with no browser, which addresses a dev build would name in its console. No value changes: unit() gives
// null on a miss either way.
export async function load(url, context, nextLoad) {
  const r = await nextLoad(url, context);
  if (/\/src\/content\/readingContent(Loader|Eager)\.js$/.test(url)) {
    const src = String(r.source);
    const out = src.replace(/const DEV_BUILD = [^\n]*\n/, 'const DEV_BUILD = true;\n');
    if (out === src) throw new Error('loud-miss: DEV_BUILD was not found in ' + url);
    return { ...r, source: out };
  }
  return r;
}
