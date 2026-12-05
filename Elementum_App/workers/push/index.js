// ─────────────────────────────────────────────────────────────────────────────
// ELEMENTUM · Web Push service (INF_01 §4.4)
// ─────────────────────────────────────────────────────────────────────────────
// Routes and jobs:
//   POST /subscribe    {subscription, utcHour, userId?} → upsert push_subscriptions
//   POST /unsubscribe  {endpoint}                       → delete row
//   POST /schedule     {endpoint, schedule, tzOffset}   → Your Almanac codes (ALMANAC_PUSH=1 only)
//   POST /send-now     {endpoint}                       → one preview push to a stored row
//   POST /report       {subject, text} + x-report-key   → QA report email to the owner
//   GET  /message      → today's DATE-BASED reading hook (no PII, the same for all)
//   cron (hourly)      → an encrypted push to the subs whose utc_hour matches, up
//                        to CRON_ROW_LIMIT a run. The service worker shows the
//                        payload (/message is the fallback text source).
//
// Sends carry RFC 8291 aes128gcm payloads with VAPID auth (ES256 JWT): Apple
// silently drops payload-less pushes (INF_01 §4.4). Dead subscriptions (404/410
// from the push service) and rows whose keys cannot encrypt are pruned.
//
// Input rules (PUSH-1 A, owner 2026-12-04, DEV_03 S5): every route that takes an
// endpoint accepts only an https URL on PUSH_SERVICE_HOSTS, bodies and fields
// are size capped, and /subscribe checks the key lengths before it writes. The
// worker never fetches a URL a caller chose outside that list.
//
// Secrets and vars: see wrangler.jsonc (SUPABASE_SERVICE_ROLE_KEY,
// VAPID_PRIVATE_JWK, REPORT_KEY, and the public vars).
// ─────────────────────────────────────────────────────────────────────────────

import { ALMANAC_COPY } from './almanacCopy.js';

// ── Your Almanac reminders (EVT-1, owner P1 A · P2 A · P3 A · P4 A) ──────────
// OFF unless the env var ALMANAC_PUSH is '1' (and migration 0004 is applied).
// The phone posts a schedule of codes ('2026-10-27' → 'Wood.action.grow:
// clash.month'): no birth data, only dates and codes. On a scheduled local
// date the cron sends the composed line; while a schedule is current the
// subscription gets nothing on other days; once it runs out (the reader has
// not opened the app for five weeks) the generic daily line resumes.
const CODE_RE = /^(Wood|Fire|Earth|Metal|Water)\.(body|mind|expression|action|order)\.(grow|release|even):([a-z]+(?:\.[a-z]+)?)$/;
export function almanacMessage(code) {
  const m = CODE_RE.exec(code || ''); if (!m) return null;
  const [, el, fn, sign, lead] = m;
  const a = (ALMANAC_COPY.HEAD_ENERGY[`${fn}.${sign}`] || `{el} ${sign === 'grow' ? 'lifts' : sign === 'release' ? 'weighs on' : 'steadies'} you`).replace(/\{el\}/g, el);
  const landKey = /^(clash|punish|harm|bind|frame|repeat)\./.test(lead) ? `land.${lead}` : lead;
  const b = ALMANAC_COPY.HEAD_LAND[landKey];
  return { title: b ? `${a}, and ${b}` : a, body: ALMANAC_COPY.PUSH[lead] || 'Read your day.', url: '/#/app-day' };
}
const almanacOn = (env) => env.ALMANAC_PUSH === '1';
function cleanSchedule(list) {
  if (!Array.isArray(list)) return null;
  return list.filter((x) => x && /^\d{4}-\d{2}-\d{2}$/.test(x.date) && CODE_RE.test(x.code)).slice(0, 40).map((x) => ({ date: x.date, code: x.code }));
}
const localDate = (tzOffsetMin) => new Date(Date.now() + (Number(tzOffsetMin) || 0) * 60000).toISOString().slice(0, 10);

const HS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const STEM_META = [
  { el: 'Wood',  name: 'the Oak',      line: 'Wood runs today — growth wants a direction. One deliberate step counts double.' },
  { el: 'Wood',  name: 'the Vine',     line: 'Yin Wood runs today — progress bends around obstacles instead of breaking on them.' },
  { el: 'Fire',  name: 'the Sun',      line: 'Fire runs today — visibility is cheap and attention is warm. Show the thing.' },
  { el: 'Fire',  name: 'the Ember',    line: 'Yin Fire runs today — a small sustained warmth outlasts a blaze. Tend one thing.' },
  { el: 'Earth', name: 'the Mountain', line: 'Earth runs today — steadiness reads as strength. Hold your position.' },
  { el: 'Earth', name: 'the Field',    line: 'Yin Earth runs today — quiet tending compounds. Feed what is already planted.' },
  { el: 'Metal', name: 'the Blade',    line: 'Metal runs today — the current favors clean cuts and honest edges.' },
  { el: 'Metal', name: 'the Jewel',    line: 'Yin Metal runs today — refinement over force. Polish beats effort.' },
  { el: 'Water', name: 'the Ocean',    line: 'Water runs today — momentum comes from flowing around, not pushing through.' },
  { el: 'Water', name: 'the Rain',     line: 'Yin Water runs today — soft persistence wears through stone. Stay with it.' },
];

// Sexagenary day stem — same anchor as the engine (1995-04-29 = 庚, index 6).
function todayStemIndex(now = new Date()) {
  const days = Math.floor((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - Date.UTC(1995, 3, 29)) / 86400000);
  return ((6 + days) % 10 + 10) % 10;
}
function dailyMessage() {
  const i = todayStemIndex();
  const m = STEM_META[i];
  return {
    title: `${m.el} day · ${HS[i]}`,
    body: `${m.line} See what it stirs in your chart.`,
    url: '/#/app-today',
  };
}

// ── VAPID (RFC 8292) — ES256 JWT per push-service origin ────────────────────
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const enc = new TextEncoder();

// One signed header per push service, reused while it has more than an hour
// left (HK-5, 2026-12-05). An hourly run sends to many subscriptions on the
// same service, and each used to import the key and sign anew. Keyed by the
// private key too, so a rotated key is never served an old header.
const VAPID_CACHE = new Map();
const VAPID_REUSE_MARGIN_S = 3600;
async function vapidHeader(audience, env) {
  const cacheKey = `${audience} ${env.VAPID_SUBJECT} ${env.VAPID_PUBLIC} ${env.VAPID_PRIVATE_JWK}`;
  const hit = VAPID_CACHE.get(cacheKey);
  if (hit && hit.exp - Math.floor(Date.now() / 1000) > VAPID_REUSE_MARGIN_S) return hit.header;
  const signed = await signVapid(audience, env);
  if (VAPID_CACHE.size > 32) VAPID_CACHE.clear();
  VAPID_CACHE.set(cacheKey, signed);
  return signed.header;
}

async function signVapid(audience, env) {
  const key = await crypto.subtle.importKey(
    'jwk', JSON.parse(env.VAPID_PRIVATE_JWK), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']
  );
  const header = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const exp = Math.floor(Date.now() / 1000) + 12 * 3600;
  const claims = b64u(enc.encode(JSON.stringify({ aud: audience, exp, sub: env.VAPID_SUBJECT })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(`${header}.${claims}`));
  return { exp, header: `vapid t=${header}.${claims}.${b64u(sig)}, k=${env.VAPID_PUBLIC}` };
}

// ── RFC 8291 payload encryption (aes128gcm) ─────────────────────────────────
// Apple's push service silently drops payload-less pushes, so every send
// carries the message encrypted to the subscription's keys. One ephemeral
// ECDH keypair per message; body = salt(16) | rs(4) | idlen(1) | asPub(65) | ct.
const fromB64u = (s) => {
  const pad = '='.repeat((4 - (s.length % 4)) % 4);
  return Uint8Array.from(atob((s + pad).replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
};
const concat = (...arrs) => {
  const out = new Uint8Array(arrs.reduce((n, a) => n + a.length, 0));
  let o = 0;
  for (const a of arrs) { out.set(a, o); o += a.length; }
  return out;
};

async function hkdf(salt, ikm, info, bits) {
  const key = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, key, bits));
}

// PUSH-1: a row whose own keys cannot encrypt can never receive a push, so the
// callers delete it. Only the steps that read the row's keys raise this error
// (decode, the RFC 8291 lengths, the curve import, the ECDH step). A fault in
// our own VAPID key or in the network must never look like a bad row, or one
// bad deploy would empty the table.
export class BadKeysError extends Error {}
// A stored endpoint that is off PUSH_SERVICE_HOSTS: skipped, never fetched.
export class OffListError extends Error {}

async function encryptPayload(sub, plaintextStr) {
  const eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
  let uaPub, authSecret, ecdh;
  try {
    uaPub = fromB64u(String(sub.p256dh));        // user agent public key (65B)
    authSecret = fromB64u(String(sub.auth));     // 16B auth secret
    if (uaPub.length !== P256DH_BYTES || authSecret.length !== AUTH_BYTES) throw new Error('key length');
    const uaKey = await crypto.subtle.importKey('raw', uaPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, eph.privateKey, 256));
  } catch (err) {
    throw new BadKeysError(`subscription keys cannot encrypt: ${String(err).slice(0, 120)}`);
  }

  // IKM = HKDF(authSecret, ecdh, "WebPush: info" || 0x00 || uaPub || asPub)
  const ikm = await hkdf(authSecret, ecdh, concat(enc.encode('WebPush: info\0'), uaPub, asPub), 256);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 128);
  const nonce = await hkdf(salt, ikm, enc.encode('Content-Encoding: nonce\0'), 96);

  // Single record: plaintext || 0x02 (last-record delimiter)
  const aesKey = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: nonce }, aesKey, concat(enc.encode(plaintextStr), new Uint8Array([2]))
  ));

  // aes128gcm header: salt | rs=4096 | idlen=65 | asPub
  const header = concat(salt, new Uint8Array([0, 0, 16, 0]), new Uint8Array([asPub.length]), asPub);
  return concat(header, ct);
}

// Encrypted push (RFC 8291): the notification content rides in the body.
// The endpoint is checked again here, at the one place the worker fetches a
// stored URL, so a row planted before PUSH-1 cannot be used as a relay either.
// Throws OffListError or BadKeysError before any network call.
async function sendPush(sub, env, message) {
  const offList = endpointProblem(sub.endpoint);
  if (offList) throw new OffListError(offList);
  const audience = new URL(sub.endpoint).origin;
  const body = await encryptPayload(sub, JSON.stringify(message));
  const res = await fetch(sub.endpoint, {
    method: 'POST',
    headers: {
      Authorization: await vapidHeader(audience, env),
      'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream',
      TTL: '86400',
      Urgency: 'normal',
    },
    body,
  });
  return res.status;
}

// ── Input validation (PUSH-1 A, owner 2026-12-04, DEV_03 S5) ────────────────
// The write routes are unauthenticated by design (a reader subscribes before
// any account exists), so what they accept is the whole defence. Before PUSH-1
// a caller could store any URL with keys of any size, which let a script fill
// the table, stall an hour's sends, and make the worker POST to a URL of its
// choice.

// The Web Push services browsers really hand out. An entry with a leading dot
// matches any subdomain of that name, any other entry matches the exact host.
// A new browser's service is added here and nowhere else.
export const PUSH_SERVICE_HOSTS = [
  'fcm.googleapis.com',                // Chrome and the Chromium browsers on Firebase Cloud Messaging
  'updates.push.services.mozilla.com', // Firefox (Mozilla autopush)
  '.push.apple.com',                   // Safari and the installed iOS PWA (web.push.apple.com)
  '.notify.windows.com',               // Edge on Windows (WNS, wns2-*.notify.windows.com)
];
// Longest endpoint accepted. Real ones run about 120 to 600 characters (WNS is
// the long one), and the column is the table's primary key.
const MAX_ENDPOINT_CHARS = 2048;
// RFC 8291: p256dh is an uncompressed P-256 point (65 bytes, first byte 0x04)
// and auth is 16 bytes. As unpadded base64url that is 87 and 22 characters, so
// the string caps below refuse a megabyte value before any decoding.
const P256DH_BYTES = 65;
const AUTH_BYTES = 16;
const MAX_P256DH_CHARS = 100;
const MAX_AUTH_CHARS = 32;
// Request body caps, enforced while reading. A subscription is under 1 KB.
// /schedule carries up to 40 date and code pairs, about 3 KB.
const MAX_BODY_BYTES = 8 * 1024;
const MAX_SCHEDULE_BODY_BYTES = 16 * 1024;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const B64U_RE = /^[A-Za-z0-9_-]+={0,2}$/;
const TZ_OFFSET_MAX = 840; // minutes, the same bound as the tz_offset check in migration 0004

export function pushHostAllowed(hostname) {
  return PUSH_SERVICE_HOSTS.some((h) => (h.startsWith('.')
    ? hostname.length > h.length && hostname.endsWith(h)   // the dot stops attackerpush.apple.com
    : hostname === h));                                    // exact, so a.b.attacker.net never passes
}

// Returns null when the endpoint is acceptable, or a short reason.
export function endpointProblem(endpoint) {
  if (typeof endpoint !== 'string' || !endpoint) return 'endpoint required';
  if (endpoint.length > MAX_ENDPOINT_CHARS) return 'endpoint too long';
  if (!/^[\x21-\x7e]+$/.test(endpoint)) return 'endpoint has invalid characters';
  let u;
  try { u = new URL(endpoint); } catch { return 'endpoint is not a URL'; }
  if (u.protocol !== 'https:') return 'endpoint must be https';
  if (u.username || u.password) return 'endpoint must not carry credentials';
  if (!pushHostAllowed(u.hostname)) return 'endpoint host is not a known push service';
  // The raw text must open with exactly https://host/ so that no port (even
  // :443), no userinfo and no parser trick sits between the scheme and the path.
  if (!endpoint.toLowerCase().startsWith(`https://${u.hostname}/`)) return 'endpoint must be https://host/path with no port';
  return null;
}

function decodeKey(value, maxChars) {
  if (typeof value !== 'string' || !value || value.length > maxChars || !B64U_RE.test(value)) return null;
  try { return fromB64u(value.replace(/=+$/, '')); } catch { return null; }
}

// Returns null when the keys are a usable RFC 8291 pair, or a short reason.
export async function keysProblem(keys) {
  if (!keys || typeof keys !== 'object') return 'subscription keys required';
  const pub = decodeKey(keys.p256dh, MAX_P256DH_CHARS);
  if (!pub || pub.length !== P256DH_BYTES || pub[0] !== 0x04) return 'p256dh must be a 65 byte P-256 point in base64url';
  const auth = decodeKey(keys.auth, MAX_AUTH_CHARS);
  if (!auth || auth.length !== AUTH_BYTES) return 'auth must be 16 bytes in base64url';
  // The import refuses a point that is not on the curve, which is the same
  // failure the send would hit later.
  try { await crypto.subtle.importKey('raw', pub, { name: 'ECDH', namedCurve: 'P-256' }, false, []); }
  catch { return 'p256dh is not a valid P-256 point'; }
  return null;
}

// Reads at most maxBytes of the body and parses it. Returns { body } or
// { error }. The count happens while reading, so an oversized post is dropped
// without being buffered or parsed.
async function readJson(request, maxBytes) {
  if (Number(request.headers.get('Content-Length')) > maxBytes) return { error: 'body too large' };
  const reader = request.body?.getReader();
  if (!reader) return { error: 'bad json' };
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > maxBytes) { try { await reader.cancel(); } catch { /* already closed */ } return { error: 'body too large' }; }
    chunks.push(value);
  }
  let body;
  try { body = JSON.parse(new TextDecoder().decode(concat(...chunks))); } catch { return { error: 'bad json' }; }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { error: 'bad json' };
  return { body };
}

// tzOffset as stored: an integer inside the column's check, 0 when absent or
// not an integer (as before), and undefined when out of range so the route
// answers 400 where the database would have answered 500.
function cleanTzOffset(v) {
  if (!Number.isInteger(v)) return 0;
  return Math.abs(v) <= TZ_OFFSET_MAX ? v : undefined;
}

// Constant time comparison for the shared secret on /report (review S-16).
// Both sides are hashed first, so the loop length never depends on the input.
async function sameSecret(a, b) {
  const [x, y] = await Promise.all([a, b].map(async (v) => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(String(v))))));
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

// ── Cron limits ──────────────────────────────────────────────────────────────
// The worker runs on the Workers Free plan (INF_02 §1.2, Workers Paid deferred
// 2026-10-23), which allows 50 subrequests per invocation. One cron run spends
// 1 on the select and 1 per send, and 1 more for each row it prunes. So a run
// reads at most CRON_ROW_LIMIT rows for the hour, oldest first, and keeps the
// remaining 9 calls for prunes. Prunes past the budget wait for the next run.
// Before PUSH-1 the select had no order and no limit, so past this size the
// loop died part way through on whichever rows the database returned first.
// On Workers Paid (1,000 subrequests) raise both numbers together and keep
// CRON_ROW_LIMIT below SUBREQUEST_BUDGET.
const SUBREQUEST_BUDGET = 50;
export const CRON_ROW_LIMIT = 40;

// ── Supabase REST (service-role) ─────────────────────────────────────────────
const sb = (env) => ({
  headers: {
    apikey: env.SUPABASE_SERVICE_ROLE_KEY,
    Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
    'Content-Type': 'application/json',
  },
  url: `${env.SUPABASE_URL}/rest/v1/push_subscriptions`,
});

// CORS — the app origin only (plus localhost for dev builds).
function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '';
  const ok = origin === 'https://elementum.life' || /^http:\/\/localhost(:\d+)?$/.test(origin);
  return {
    'Access-Control-Allow-Origin': ok ? origin : 'https://elementum.life',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}
const json = (obj, status, cors) => new Response(JSON.stringify(obj), {
  status, headers: { 'Content-Type': 'application/json', ...cors },
});

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const { pathname } = new URL(request.url);

    if (request.method === 'GET' && pathname === '/message') {
      return json(dailyMessage(), 200, cors);
    }

    // Auth model (DEV_03 S5, PUSH-1 A): unauthenticated write, bounded by
    // validation. A reader subscribes before any account exists, so there is
    // no caller to authenticate. What is enforced instead: the body is at most
    // MAX_BODY_BYTES, the endpoint is an https URL on PUSH_SERVICE_HOSTS with
    // no port or credentials, p256dh is a 65 byte P-256 point and auth is 16
    // bytes, utcHour is an integer 0 to 23 (8 when absent), userId is a UUID
    // or absent. Anything else is answered 400 and nothing is written. A row
    // is therefore small, can only ever make the worker POST to a real push
    // service, and carries the fixed public daily message (no PII, no spend).
    // userId grants nothing. Not enforced: a rate limit. A script can still
    // add well formed rows with made up tokens. Those prune on the push
    // service's 404 or 410 and sort after older rows in the cron.
    if (request.method === 'POST' && pathname === '/subscribe') {
      const parsed = await readJson(request, MAX_BODY_BYTES);
      if (parsed.error) return json({ error: parsed.error }, 400, cors);
      const body = parsed.body;
      const s = body.subscription;
      if (!s || typeof s !== 'object') return json({ error: 'bad subscription' }, 400, cors);
      const problem = endpointProblem(s.endpoint) || await keysProblem(s.keys);
      if (problem) return json({ error: problem }, 400, cors);
      let utcHour = 8;
      if (body.utcHour != null) {
        if (!Number.isInteger(body.utcHour) || body.utcHour < 0 || body.utcHour > 23) return json({ error: 'utcHour must be an integer 0 to 23' }, 400, cors);
        utcHour = body.utcHour;
      }
      if (body.userId && (typeof body.userId !== 'string' || !UUID_RE.test(body.userId))) return json({ error: 'userId must be a UUID' }, 400, cors);
      const tzOffset = cleanTzOffset(body.tzOffset);
      if (tzOffset === undefined) return json({ error: 'tzOffset out of range' }, 400, cors);
      const { url, headers } = sb(env);
      const res = await fetch(`${url}?on_conflict=endpoint`, {
        method: 'POST',
        headers: { ...headers, Prefer: 'resolution=merge-duplicates' },
        body: JSON.stringify([{
          endpoint: s.endpoint, p256dh: s.keys.p256dh, auth: s.keys.auth,
          user_id: body.userId || null, utc_hour: utcHour,
          ...(almanacOn(env) && cleanSchedule(body.schedule) ? { schedule: cleanSchedule(body.schedule), tz_offset: tzOffset } : {}),
        }]),
      });
      return json({ ok: res.ok }, res.ok ? 200 : 500, cors);
    }

    // Your Almanac: the phone refreshes its schedule each time the app opens.
    // Auth model (DEV_03 S5): unguessable capability URL, the same reasoning
    // as /unsubscribe. Only the endpoint's owner can name it, and the row
    // holds dates and codes, never birth data. Enforced (PUSH-1 A): body at
    // most MAX_SCHEDULE_BODY_BYTES, endpoint on PUSH_SERVICE_HOSTS, schedule
    // cut to 40 well formed entries, tzOffset inside the column's range.
    if (request.method === 'POST' && pathname === '/schedule') {
      if (!almanacOn(env)) return json({ ok: false, disabled: true }, 200, cors);
      const parsed = await readJson(request, MAX_SCHEDULE_BODY_BYTES);
      if (parsed.error) return json({ error: parsed.error }, 400, cors);
      const body = parsed.body;
      const schedule = cleanSchedule(body.schedule);
      if (!body.endpoint || !schedule) return json({ error: 'endpoint and schedule required' }, 400, cors);
      const problem = endpointProblem(body.endpoint);
      if (problem) return json({ error: problem }, 400, cors);
      const tzOffset = cleanTzOffset(body.tzOffset);
      if (tzOffset === undefined) return json({ error: 'tzOffset out of range' }, 400, cors);
      const { url, headers } = sb(env);
      const res = await fetch(`${url}?endpoint=eq.${encodeURIComponent(body.endpoint)}`, {
        method: 'PATCH', headers: { ...headers, Prefer: 'return=minimal' },
        body: JSON.stringify({ schedule, tz_offset: tzOffset }),
      });
      return json({ ok: res.ok }, res.ok ? 200 : 500, cors);
    }

    // One-off send to a single subscription (testing / "send me a preview").
    // Auth model (DEV_03 S5): unguessable capability URL. Only the endpoint's
    // owner (or our own server) can name a stored one, and the content is the
    // fixed daily message. Enforced (PUSH-1 A): the endpoint must be on
    // PUSH_SERVICE_HOSTS before the row is even looked up, and sendPush checks
    // the stored value again, so this route can only ever POST to a real push
    // service and report that service's status. Before PUSH-1, /subscribe
    // followed by /send-now was an open relay and a status oracle. A row whose
    // keys cannot encrypt is deleted here as in the cron.
    if (request.method === 'POST' && pathname === '/send-now') {
      const parsed = await readJson(request, MAX_BODY_BYTES);
      if (parsed.error) return json({ error: parsed.error }, 400, cors);
      const body = parsed.body;
      const problem = endpointProblem(body.endpoint);
      if (problem) return json({ error: problem }, 400, cors);
      const { url, headers } = sb(env);
      const res = await fetch(`${url}?endpoint=eq.${encodeURIComponent(body.endpoint)}&select=endpoint,p256dh,auth`, { headers });
      const subs = res.ok ? await res.json() : [];
      if (!subs.length) return json({ error: 'unknown subscription' }, 404, cors);
      try {
        const status = await sendPush(subs[0], env, dailyMessage());
        return json({ pushServiceStatus: status }, 200, cors);
      } catch (err) {
        if (err instanceof BadKeysError) {
          await fetch(`${url}?endpoint=eq.${encodeURIComponent(subs[0].endpoint)}`, { method: 'DELETE', headers });
          return json({ error: 'subscription keys unusable, row removed' }, 410, cors);
        }
        if (err instanceof OffListError) return json({ error: err.message }, 400, cors);
        // Network failure or a fault on our side: the row stays.
        console.error('send-now failed', String(err));
        return json({ error: 'push send failed' }, 502, cors);
      }
    }

    // QA report → email. Called by tools/daily-qa-routine.ps1 and the daily
    // triage agent. Auth model (DEV_03 S5): shared secret header. The
    // x-report-key header must equal the REPORT_KEY secret, compared in
    // constant time (review S-16), and the mail only ever goes to the fixed
    // owner address (REPORT_TO var), so this is not an open relay.
    if (request.method === 'POST' && pathname === '/report') {
      if (!env.REPORT_KEY || !(await sameSecret(request.headers.get('x-report-key') || '', env.REPORT_KEY))) {
        return json({ error: 'unauthorized' }, 401, cors);
      }
      let body;
      try { body = await request.json(); } catch { return json({ error: 'bad json' }, 400, cors); }
      if (!body?.subject || !body?.text) return json({ error: 'subject and text required' }, 400, cors);
      try {
        await env.EMAIL.send({
          to: env.REPORT_TO,
          from: { email: 'qa@elementum.life', name: 'Elementum QA' },
          subject: String(body.subject).slice(0, 200),
          text: String(body.text).slice(0, 100000),
        });
        return json({ ok: true }, 200, cors);
      } catch (err) {
        return json({ ok: false, error: String(err).slice(0, 300) }, 502, cors);
      }
    }

    // Auth model (DEV_03 S5): unguessable capability URL, the same reasoning
    // as /send-now. Only the endpoint's owner (or our own server) can name it,
    // and deleting a row you can name is at worst self-service unsubscribe.
    // Enforced (PUSH-1 A): body at most MAX_BODY_BYTES and an endpoint on
    // PUSH_SERVICE_HOSTS, so the value that reaches the database filter is a
    // bounded, well formed URL.
    if (request.method === 'POST' && pathname === '/unsubscribe') {
      const parsed = await readJson(request, MAX_BODY_BYTES);
      if (parsed.error) return json({ error: parsed.error }, 400, cors);
      const body = parsed.body;
      const problem = endpointProblem(body.endpoint);
      if (problem) return json({ error: problem }, 400, cors);
      const { url, headers } = sb(env);
      const res = await fetch(`${url}?endpoint=eq.${encodeURIComponent(body.endpoint)}`, { method: 'DELETE', headers });
      return json({ ok: res.ok }, res.ok ? 200 : 500, cors);
    }

    return json({ service: 'elementum-push', today: dailyMessage().title }, 200, cors);
  },

  // Hourly: send to the subscriptions whose preferred UTC hour is now, oldest
  // first, at most CRON_ROW_LIMIT a run (see Cron limits above, DEV_03 P7).
  // Pruned here: 404 or 410 from the push service, and rows whose keys cannot
  // encrypt (PUSH-1). Kept: rows that hit a network failure or a 5xx, since
  // those say nothing about the row.
  async scheduled(_event, env, ctx) {
    ctx.waitUntil((async () => {
      const hour = new Date().getUTCHours();
      const { url, headers } = sb(env);
      const cols = almanacOn(env) ? 'endpoint,p256dh,auth,schedule,tz_offset' : 'endpoint,p256dh,auth';
      // One row past the limit is asked for so an overflow is seen, and
      // count=exact puts the hour's true total in Content-Range at no extra call.
      const res = await fetch(
        `${url}?utc_hour=eq.${hour}&select=${cols}&order=created_at.asc,endpoint.asc&limit=${CRON_ROW_LIMIT + 1}`,
        { headers: { ...headers, Prefer: 'count=exact' } },
      );
      if (!res.ok) { console.error('sub fetch failed', res.status); return; }
      const rows = await res.json();
      const subs = rows.slice(0, CRON_ROW_LIMIT);
      if (rows.length > CRON_ROW_LIMIT) {
        const total = (res.headers.get('Content-Range') || '').split('/')[1] || `more than ${CRON_ROW_LIMIT}`;
        console.error(`PUSH CRON OVER LIMIT hour=${hour} rows=${total} limit=${CRON_ROW_LIMIT}: only the oldest ${CRON_ROW_LIMIT} subscriptions get today's push. Raise CRON_ROW_LIMIT (needs Workers Paid) or check the table for a flood.`);
      }
      const daily = dailyMessage();
      let sent = 0, pruned = 0, quiet = 0, skipped = 0, deferred = 0;
      let calls = 1;        // subrequests spent so far: the select
      const toPrune = [];   // deleted after the sends, so a prune never costs a live row its push
      for (const sub of subs) {
        let message = daily;
        if (almanacOn(env) && Array.isArray(sub.schedule) && sub.schedule.length) {
          const today = localDate(sub.tz_offset);
          const hit = sub.schedule.find((x) => x.date === today);
          const current = sub.schedule.some((x) => x.date >= today);
          if (hit) message = almanacMessage(hit.code) || daily;
          else if (current) { quiet += 1; continue; }   // a quiet day inside a current schedule
        }
        try {
          let status;
          try { status = await sendPush(sub, env, message); }
          catch (err) {
            if (err instanceof BadKeysError) {
              // The row's own keys cannot encrypt: it can never get a push.
              console.warn('push keys unusable, pruning', String(sub.endpoint).slice(0, 60));
              toPrune.push(sub);
              continue;
            }
            if (err instanceof OffListError) {
              // A row stored before PUSH-1 with a host off the list. Never
              // fetched, and kept so the owner can judge it: a real service
              // missing from PUSH_SERVICE_HOSTS shows up in this line.
              skipped += 1;
              console.error('push endpoint off the allow list, skipped', String(sub.endpoint).slice(0, 80));
              continue;
            }
            calls += 1;   // the fetch was attempted, or a fault on our side: keep the row
            throw err;
          }
          calls += 1;
          if (status === 404 || status === 410) toPrune.push(sub);
          else if (status >= 200 && status < 300) sent += 1;
          else console.warn('push non-2xx', status, sub.endpoint.slice(0, 60));
        } catch (err) { console.error('push failed', String(err)); }
      }
      for (const sub of toPrune) {
        if (calls >= SUBREQUEST_BUDGET) { deferred += 1; continue; }   // the next run retries it
        calls += 1;
        try {
          await fetch(`${url}?endpoint=eq.${encodeURIComponent(sub.endpoint)}`, { method: 'DELETE', headers });
          pruned += 1;
        } catch (err) { console.error('prune failed', String(err)); }
      }
      console.log(`push cron hour=${hour} subs=${subs.length} sent=${sent} quiet=${quiet} pruned=${pruned} skipped=${skipped} pruneDeferred=${deferred}`);
    })());
  },
};
