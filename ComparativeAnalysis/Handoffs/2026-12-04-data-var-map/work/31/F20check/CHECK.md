# F20 check (commit 2fd7dce1)

Verdict: PASS WITH NOTES.

- Cause holds. An img or CSS background request is no-cors. A redirect to the Access origin taints it opaque, status 0, and the old rule kept it.
- vite.config.js:200,202 and push-sw.js:59-61 close it. Both built sw.js files carry elementum-art-v2, statuses [200] and importScripts("push-sw.js"). An extra activate listener sits beside skipWaiting, clientsClaim and cleanupOutdatedCaches without conflict.
- Regression: none. Fonts rule (216) and push handlers unchanged. No check test reads push-sw.js. Art downloads once more. Offline right after the update shows it missing.

Should-fix: wrangler.jsonc:24 SPA fallback answers a missing PNG with index.html, status 200. Scenario: a deploy renames a painting, an old tab requests it, and that page is cached under the art URL for 30 days. Keep only image/* responses with a cacheWillUpdate plugin.
