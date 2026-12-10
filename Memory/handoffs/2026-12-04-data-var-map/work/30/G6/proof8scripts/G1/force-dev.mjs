// force-dev.mjs : a node loader hook for the resolver proof. It makes src/devtools.js say the dev tools are on, so the
// modules read DP2 (the dev link's design) as the dev build does. Used as: node --import ./register-dev.mjs resolvers.mjs ...
export async function load(url, context, nextLoad) {
  const r = await nextLoad(url, context);
  if (/\/src\/devtools\.js$/.test(url)) {
    const src = String(r.source);
    const out = src.replace(/export const IS_DEV_TOOLS = !!\([\s\S]*?\n\);/, 'export const IS_DEV_TOOLS = true;');
    if (out === src) throw new Error('force-dev: IS_DEV_TOOLS was not found in src/devtools.js');
    return { ...r, source: out };
  }
  return r;
}
