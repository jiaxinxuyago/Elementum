# Infra chunk (④)

The external-infrastructure boundary. Everything that connects the app to the
outside world lives here (client side) or is documented here (deploy / server
side), so it can be branched and iterated without touching engine, content, or
UI.

## Client side (this folder — `src/infra/`)

| File | Owns |
|---|---|
| `endpoints.js` | Third-party API URLs the client fetches (e.g. Open-Meteo geocoding). |
| `links.js` | Outbound links — Stripe checkout (live), social profiles, app-store listings. `null` until wired. |
| `pricing.js` | Display prices and tier labels (the Stripe links themselves are in `links.js`). |
| `entitlement.js` | `effectiveTier()`: what an entitlement row unlocks. Shared with the llm worker. |
| `supabase.js` | The one Supabase client (auth, entitlement reads). `null` when unconfigured. |
| `push.js` | Web Push client: subscribe, unsubscribe, preview. |
| `analytics.js` | `track()`: first-party events to the analytics worker. |
| `monitoring.js` | Sentry, loaded only when a DSN is set. |
| `index.js` | Public barrel. Import via `../infra/index.js`; deep imports are lint-blocked. |

**Rule:** no external URL or link is hard-coded in a service/component. Add it
here and import it. `null` link = "not yet available" → hide/disable the UI.

## Deploy / server side (documented, not in this folder)

- **`Elementum_App/wrangler.jsonc`** — the Cloudflare Worker deploy manifest.
  Stays at the app root because `tools/sync-live.ps1` runs `wrangler deploy`
  from there; do **not** move it.
- **Server / Worker code** lives in `Elementum_App/workers/` (outside `src/`,
  since it is not part of the React bundle): `stripe-webhook`, `llm`, `push`
  and `analytics`, each with its own entry and bindings. The database
  migrations are in `Elementum_App/supabase/`.
  See `Operations/Infrastructure/INF_01_Backend_Architecture.md`.
