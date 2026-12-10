import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import { DP2_LIVE } from './src/liveFlags.js';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// ── Deploy-only prune ───────────────────────────────────────────────
// public/ carries the mirrored design system (Design/Library previews,
// brush samples, reference art) for the dev preview — none of it is
// referenced by the app at runtime (see src/styles/backgrounds.js for
// the runtime set). Strip it from dist/ so the deployable build ships
// only live assets. (Legend/moodboard mirrors retired 2026-07-29 —
// design cleanup Phase 2; the Library/ entry covers the new mirrors.)
const DEV_ONLY_PUBLIC = [
  'tokens.css',
  'brush-samples',
  'ChatGPT_Backgrounds_v1',
  'Library',
  'atmospheric-depth',
  'Stem Thumbnail',
  'concept-arts/five-elements',
  'concept-arts/scenes',
  // Guard entries: UNTRACKED local artifacts some machines carry in public/
  // (never committed, so absent from fresh clones/worktrees — keep pruning
  // them or the 20MB preview bundle breaks the PWA precache; 2026-07-29).
  '_d13-preview.html',
];

function pruneDevAssets() {
  let outDir = 'dist';
  return {
    name: 'elementum-prune-dev-assets',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      for (const rel of DEV_ONLY_PUBLIC) {
        const target = path.join(outDir, rel);
        if (fs.existsSync(target)) fs.rmSync(target, { recursive: true });
      }
      // The data variable map's slim copy is read by the dev bar's Schema tab only. A build without the
      // dev tools (elementum.life) carries no dev bar, so the file is taken out of it (2026-12-04).
      if (process.env.VITE_DEVTOOLS !== '1') {
        const assets = path.join(outDir, 'assets');
        if (fs.existsSync(assets)) for (const f of fs.readdirSync(assets)) if (/^dataVarMap\.generated-.*\.json$/.test(f)) fs.rmSync(path.join(assets, f));
      }
      console.log(`\n[prune] removed ${DEV_ONLY_PUBLIC.length} dev-only public entries from ${outDir}`);
    },
  };
}

// ── Painting manifest ───────────────────────────────────────────────
// `virtual:art-manifest` lists every painting under public/concept-arts, read
// when the server starts or the build runs. The app uses it to know at once
// whether a painting exists, so a page reserves its picture's place on the
// first frame and nothing jumps when the picture arrives (motion pass 2026-12-02).
function artManifest() {
  const ID = 'virtual:art-manifest'; const RID = '\0' + ID;
  const walk = (dir, base, out) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const rel = base + '/' + e.name;
      if (e.isDirectory()) walk(path.join(dir, e.name), rel, out);
      else if (/\.(png|jpe?g|webp)$/i.test(e.name)) out.push(rel);
    }
    return out;
  };
  return {
    name: 'elementum-art-manifest',
    resolveId(id) { return id === ID ? RID : null; },
    load(id) {
      if (id !== RID) return null;
      const root = path.resolve(process.cwd(), 'public/concept-arts');
      const list = fs.existsSync(root) ? walk(root, '/concept-arts', []).filter((f) => !/^\/concept-arts\/(five-elements|scenes)\//.test(f)) : [];
      return `export default new Set(${JSON.stringify(list.sort())});`;
    },
  };
}

// ── Dev-tools build (the elementum-dev Worker) ──────────────────────
// VITE_DEVTOOLS=1 turns on IS_DEV_TOOLS (src/devtools.js) in a production
// build. The build is marked noindex and ships a disallow-all robots.txt so
// the staging site never gets indexed; the PWA manifest is renamed so an
// installed dev app is never mistaken for the real one.
const DEVTOOLS = process.env.VITE_DEVTOOLS === '1';

function devToolsBuild() {
  let outDir = 'dist';
  return {
    name: 'elementum-devtools-build',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      if (!DEVTOOLS) return html;
      return html.replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n    <meta name="robots" content="noindex, nofollow" />');
    },
    closeBundle() {
      if (!DEVTOOLS) return;
      fs.writeFileSync(path.join(outDir, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
      console.log('\n[devtools] VITE_DEVTOOLS=1 build: noindex meta + robots.txt disallow-all written');
    },
  };
}

// https://vite.dev/config/
// __DP_BUILD__ — whether this build can show the Beta 1 design pass at all: the dev server, the dev
// site's build (VITE_DEVTOOLS=1) or a released pass (DP2_LIVE). It is the build-time half of DP2
// (src/designPass.js), written as a literal so the bundler can drop the pass's pages and content
// from a build that never shows them (PERF-1, owner 2026-12-04: about 430 KB off elementum.life's
// first load). Used only at the few doors where the pass's heavy modules come in.
const dpBuild = (command) => command === 'serve' || process.env.VITE_DEVTOOLS === '1' || DP2_LIVE;

export default defineConfig(({ command }) => ({
  define: { __DP_BUILD__: JSON.stringify(dpBuild(command)) },
  // Subpath-hosting override (e.g. GitHub Pages: ELEMENTUM_BASE=/Elementum/).
  // elementum.life and dev.elementum.life both serve from '/'.
  base: process.env.ELEMENTUM_BASE || '/',
  // Honor a harness-assigned dev port (launch.json autoPort sets PORT); Vite
  // ignores the PORT env var by default. No PORT → Vite's usual 5173+.
  server: { port: Number(process.env.PORT) || undefined },
  // The reading content (station-built data modules, about 1.4 MB of source) ships in its
  // own chunk, so the app shell stays well under workbox's 2 MiB per-file default (the main
  // chunk was 2.21 MB with it, 2026-11-29). Data modules only: none of them imports app code.
  build: {
    rollupOptions: {
      output: {
        // Three groups, the higher priority first (B26 G1, 9 December 2026). A group takes its modules and what they
        // import, unless a group of higher priority holds it. So a data module of `content` that reads the loader does
        // not pull the content file, the loader or the core into its own chunk (with one manualChunks function it did:
        // the content file joined `content`, and the first screens, which read the core, loaded all of it).
        codeSplitting: {
          groups: [
            // The core of the two doors (readingContentCore.js, about 1 KB): the first screens read it through the early
            // slice, so it stays out of the two large chunks below. Its chunk is named readingCore, not reading-content,
            // so the size guard (tools/qa-words-same.mjs sizes) still means the whole file when it names that chunk.
            { name: 'readingCore', test: /[\\/]src[\\/]content[\\/]readingContentCore\.js$/, priority: 30 },
            // The one content file (B26 L0, work/21/PLAN.md section 3) goes with its loader into a chunk named
            // reading-content: fetched once, with the app core, and precached. Its early slice
            // (reading-content.eager.json) is not matched: it rides with the first screens that read it.
            { name: 'reading-content', test: /[\\/]src[\\/]content[\\/](reading-content\.json|readingContentLoader\.js)(\?.*)?$/, priority: 20 },
            // The dev only part of the content file (9 December 2026): a chunk of its own, named reading-dev. Only the
            // file is matched, not its door (readingContentDev.js, a few bytes that ride with whoever reads through it):
            // a build that reaches no reader of the design pass drops the file, and then there is no such chunk at all
            // (the live build: tools/qa-words-same.mjs sizes holds it to that).
            { name: 'reading-dev', test: /[\\/]src[\\/]content[\\/]reading-content\.dev\.json(\?.*)?$/, priority: 15 },
            { name: 'content', test: /[\\/]src[\\/]content[\\/](k2|archetypeSource|domains|positions|pairs|depthChaptersEnergy|depth|depthStars|almanac|dmPools)\.js$/, priority: 10 },
          ],
        },
      },
    },
  },
  plugins: [
    artManifest(),
    react(),
    pruneDevAssets(),
    devToolsBuild(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        name: DEVTOOLS ? 'Elementum Dev' : 'Elementum',
        short_name: DEVTOOLS ? 'Elementum Dev' : 'Elementum',
        description: 'Your elemental energy, read from the moment you were born.',
        theme_color: '#F1E9D6',      // silk — matches the app ground
        background_color: '#F1E9D6',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Web Push handlers (INF_01 §4.4) ride into the generated SW.
        importScripts: ['push-sw.js'],
        // Precache the app shell only (code + vector assets). The painted
        // art library is far too large to precache — it runtime-caches below.
        globPatterns: ['**/*.{js,css,html,svg}'],
        // The dev bar is dev tooling: its chunk loads on demand when the dev tools are on and is never
        // precached for readers (2026-12-04, with the Schema tab of the data variable map).
        // The dev build precaches no page either (F21, 10 December 2026). dev.elementum.life is behind Cloudflare
        // Access, and with index.html precached the service worker answered every page load itself: when the Access
        // session lapsed, no page load reached Access to ask for sign-in, the update of sw.js was refused (a
        // redirected service worker script is not allowed), and every painting fetched behind the lapsed session drew
        // broken. Now a page load on the dev build always goes to the network, and Access sees it.
        globIgnores: ['**/DevBar-*.js', ...(DEVTOOLS ? ['**/*.html'] : [])],
        // The main chunk passed workbox's 2 MiB default (2.10 MB, 2026-11-14,
        // with the Domains content); 3 MiB keeps it precached for offline use.
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        // Single index.html, no client-side routes. The dev build precaches no page (F21), so a navigateFallback
        // set here would make the dev service worker fail to install, and push on dev would stop with it.
        navigateFallback: undefined,
        runtimeCaching: [
          // The dev build keeps no painting in a cache (F21): each painting comes from the network, so none is served
          // from a cache that outlives the Access session. elementum.life keeps the rule.
          ...(DEVTOOLS ? [] : [{
            // Painted art (plates, library tiles, seals) — immutable PNGs.
            urlPattern: /\/(art|assets|backgrounds|concept-arts|icons)\/.*\.(png|jpe?g)$/i,
            // Only a real 200 is kept (F20, 10 December 2026). The art is same-origin, so a status 0
            // (opaque) answer is never the painting: behind Cloudflare Access it was the sign-in page,
            // which the old rule stored under the art's URL for 30 days and every page then drew broken.
            // The cache was renamed so those entries are never read again. push-sw.js deletes the old one.
            handler: 'CacheFirst',
            options: {
              cacheName: 'elementum-art-v2',
              expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [200] },
              // and only an image: the Worker answers a missing PNG with index.html and a 200 (SPA fallback),
              // which must never be stored as a painting (F20 check, should fix 4).
              plugins: [{ cacheWillUpdate: async ({ response }) => (response && response.status === 200 && (response.headers.get('content-type') || '').startsWith('image/') ? response : null) }],
            },
          }]),
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\//,
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'google-fonts-css' },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\//,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-files',
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
}));
