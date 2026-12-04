// ===================================================================
// ELEMENTUM · dev-tools switch
// ===================================================================
// One gate for every dev-only surface (DevBar, window.__seedData/__goto
// hooks, the journey QA hooks, the Profile demo flip).
//
// True in `vite dev` as before, AND in a production build made with
// VITE_DEVTOOLS=1 — the elementum-dev Worker (deploy-dev.yml, on every push
// to `main`) is built that way so cloud sessions get a live staging site with
// the DevBar. The prod build (deploy.yml, same push) never sets the flag, so
// the tooling stays out of elementum.life exactly as before.
// ===================================================================
export const IS_DEV_TOOLS = !!(
  typeof import.meta !== 'undefined'
  && (import.meta.env?.DEV || import.meta.env?.VITE_DEVTOOLS === '1')
);

// Dev hook for tests (tools/qa-schema-sweep.mjs): window.__schemaPage() resolves to { ids, rows },
// the page templates of the data variable map that are on screen and the rows the dev bar's
// Schema tab shows for them. The reader loads on the first call, so it costs nothing until then.
if (IS_DEV_TOOLS && typeof window !== 'undefined') {
  window.__schemaPage = (opt) => import('./components/dev/schemaPage.js').then((m) => m.schemaPage(opt));
}
