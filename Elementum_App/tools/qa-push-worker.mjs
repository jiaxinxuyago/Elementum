// ===================================================================
// ELEMENTUM · the push worker test (dev tooling, not shipped)
// ===================================================================
// Runs the real worker against a database held in memory. No network.
// It holds PUSH-1 in place (owner 2026-12-04, DEV_03 S5): only the push services' hosts are
// accepted, keys and sizes are checked, a row with unusable keys is removed, and a
// network failure removes nothing.
//   node tools/qa-push-worker.mjs        exit 0 clean · 1 a failure
// In `npm run check`.
// ===================================================================
// PUSH-1 harness. No network: globalThis.fetch is replaced by an in-memory
// Supabase REST table and a fake push service.
import { webcrypto as wc, createECDH, randomBytes } from 'node:crypto';
const mod = await import('../workers/push/index.js');
const worker = mod.default;

const b64u = (buf) => Buffer.from(buf).toString('base64url');
const SB = 'https://sb.test';
let table = [];            // push_subscriptions rows
let pushLog = [];          // { url, bytes }
let offListFetches = [];   // any fetch that is neither Supabase nor an allow listed host
let pushBehaviour = () => 201;
let lastSelect = '';
let now = 0;

globalThis.fetch = async (input, init = {}) => {
  const url = String(input); const method = init.method || 'GET';
  if (url.startsWith(SB + '/rest/v1/push_subscriptions')) {
    const q = new URL(url).searchParams;
    const ep = q.get('endpoint')?.replace(/^eq\./, '');
    if (method === 'POST') {
      for (const row of JSON.parse(init.body)) {
        const i = table.findIndex((r) => r.endpoint === row.endpoint);
        if (i >= 0) table[i] = { ...table[i], ...row }; else table.push({ created_at: ++now, ...row });
      }
      return new Response(null, { status: 201 });
    }
    if (method === 'DELETE') { table = table.filter((r) => r.endpoint !== ep); return new Response(null, { status: 204 }); }
    if (method === 'PATCH') { const r = table.find((x) => x.endpoint === ep); if (r) Object.assign(r, JSON.parse(init.body)); return new Response(null, { status: 204 }); }
    lastSelect = url;
    let rows = table.slice();
    if (ep) rows = rows.filter((r) => r.endpoint === ep);
    if (q.get('utc_hour')) rows = rows.filter((r) => r.utc_hour === Number(q.get('utc_hour').replace('eq.', '')));
    const total = rows.length;
    if (q.get('order')) rows.sort((a, b) => a.created_at - b.created_at || (a.endpoint < b.endpoint ? -1 : 1));
    if (q.get('limit')) rows = rows.slice(0, Number(q.get('limit')));
    return new Response(JSON.stringify(rows), { status: 200, headers: { 'Content-Range': `0-${rows.length - 1}/${total}` } });
  }
  const host = new URL(url).hostname;
  if (!mod.pushHostAllowed(host)) { offListFetches.push(url); return new Response('relay', { status: 200 }); }
  const st = pushBehaviour(url);
  if (st === 'network') throw new TypeError('fetch failed (simulated network error)');
  pushLog.push({ url, bytes: init.body.length, auth: init.headers.Authorization.slice(0, 8), authFull: init.headers.Authorization, enc: init.headers['Content-Encoding'] });
  return new Response(null, { status: st });
};

// VAPID test key pair, generated here.
const vk = await wc.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const env = {
  SUPABASE_URL: SB, SUPABASE_SERVICE_ROLE_KEY: 'test-role',
  VAPID_PRIVATE_JWK: JSON.stringify(await wc.subtle.exportKey('jwk', vk.privateKey)),
  VAPID_PUBLIC: b64u(await wc.subtle.exportKey('raw', vk.publicKey)), VAPID_SUBJECT: 'mailto:test@example.invalid',
  REPORT_KEY: 'report-secret', REPORT_TO: 'owner@example.invalid',
  EMAIL: { send: async (m) => { env.mail = m; } },
};
const realKeys = () => { const e = createECDH('prime256v1'); e.generateKeys(); return { p256dh: b64u(e.getPublicKey()), auth: b64u(randomBytes(16)) }; };
const tok = (n) => b64u(randomBytes(n));
const ENDPOINTS = {
  Chrome: `https://fcm.googleapis.com/fcm/send/${tok(8)}:APA91b${tok(100)}`,
  Firefox: `https://updates.push.services.mozilla.com/wpush/v2/gAAAAAB${tok(130)}`,
  Safari: `https://web.push.apple.com/Q${tok(60)}`,
  Edge: `https://wns2-by3p.notify.windows.com/w/?token=BQYAAAD${encodeURIComponent(randomBytes(240).toString('base64'))}`,
};
const post = (path, body, headers = {}) => worker.fetch(new Request('https://push.test' + path, {
  method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://elementum.life', ...headers },
  body: typeof body === 'string' ? body : JSON.stringify(body) }), env);
const runCron = async () => { let p; await worker.scheduled({}, env, { waitUntil: (x) => { p = x; } }); await p; };

let pass = 0, fail = 0;
const check = (name, ok, extra = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? '  [' + extra + ']' : ''}`); };
const hour = new Date().getUTCHours();

console.log('── 1. real-shaped subscriptions are accepted');
for (const [name, endpoint] of Object.entries(ENDPOINTS)) {
  const r = await post('/subscribe', { subscription: { endpoint, expirationTime: null, keys: realKeys() }, utcHour: hour, userId: null });
  check(`${name} accepted (${endpoint.length} chars, ${new URL(endpoint).hostname})`, r.status === 200 && table.some((x) => x.endpoint === endpoint), `status ${r.status}`);
}
{
  const r = await post('/subscribe', { subscription: { endpoint: ENDPOINTS.Chrome + 'u', keys: realKeys() }, utcHour: 3, userId: '3f2b8c1e-9a4d-4e6f-8b7a-1c2d3e4f5a6b' });
  check('signed-in subscribe with a UUID userId accepted', r.status === 200 && table.at(-1).user_id === '3f2b8c1e-9a4d-4e6f-8b7a-1c2d3e4f5a6b' && table.at(-1).utc_hour === 3);
  table.pop();
}
check('four rows stored', table.length === 4);

console.log('── 2. refused with 400, nothing written');
const good = () => ({ endpoint: `https://fcm.googleapis.com/fcm/send/${tok(40)}`, keys: realKeys() });
const refuse = async (name, body) => {
  const before = JSON.stringify(table); const nPush = pushLog.length;
  const r = await post('/subscribe', body); const j = await r.json().catch(() => ({}));
  check(name, r.status === 400 && JSON.stringify(table) === before && offListFetches.length === 0 && pushLog.length === nPush, `status ${r.status}, "${j.error}"`);
};
const withEp = (endpoint) => ({ subscription: { ...good(), endpoint }, utcHour: hour });
const withKeys = (k) => { const g = good(); return { subscription: { ...g, keys: { ...g.keys, ...k } }, utcHour: hour }; };
await refuse('http endpoint', withEp('http://fcm.googleapis.com/fcm/send/abc'));
await refuse('host not on the list', withEp('https://attacker.example/collect'));
await refuse('look-alike evil-notify.windows.com.attacker.net', withEp('https://evil-notify.windows.com.attacker.net/w/?token=x'));
await refuse('look-alike attackerpush.apple.com', withEp('https://attackerpush.apple.com/abc'));
await refuse('look-alike fcm.googleapis.com.attacker.net', withEp('https://fcm.googleapis.com.attacker.net/fcm/send/x'));
await refuse('bare push.apple.com.evil.io', withEp('https://web.push.apple.com.evil.io/x'));
await refuse('endpoint with a port', withEp('https://fcm.googleapis.com:8443/fcm/send/abc'));
await refuse('endpoint with the default port spelled out', withEp('https://fcm.googleapis.com:443/fcm/send/abc'));
await refuse('endpoint with credentials', withEp('https://user:pw@fcm.googleapis.com/fcm/send/abc'));
await refuse('credentials trick (allowed host as userinfo)', withEp('https://fcm.googleapis.com@attacker.example/x'));
await refuse('internal address', withEp('https://169.254.169.254/latest/meta-data'));
await refuse('oversized endpoint (3000 chars)', withEp('https://fcm.googleapis.com/fcm/send/' + 'a'.repeat(3000)));
await refuse('endpoint not a string', withEp({ href: 'https://fcm.googleapis.com/x' }));
await refuse('p256dh wrong length (64 bytes)', withKeys({ p256dh: b64u(randomBytes(64)) }));
await refuse('p256dh 65 bytes not starting 0x04', withKeys({ p256dh: b64u(Buffer.concat([Buffer.from([2]), randomBytes(64)])) }));
await refuse('p256dh 65 bytes, 0x04, not on the curve', withKeys({ p256dh: b64u(Buffer.concat([Buffer.from([4]), Buffer.alloc(64, 1)])) }));
await refuse('p256dh not base64url', withKeys({ p256dh: '!'.repeat(87) }));
await refuse('auth wrong length (15 bytes)', withKeys({ auth: b64u(randomBytes(15)) }));
await refuse('auth wrong length (32 bytes)', withKeys({ auth: b64u(randomBytes(32)) }));
await refuse('megabyte p256dh (body cap)', withKeys({ p256dh: 'A'.repeat(1024 * 1024) }));
await refuse('megabyte auth (body cap)', withKeys({ auth: 'A'.repeat(1024 * 1024) }));
await refuse('5,000 char p256dh inside the body cap (field cap)', withKeys({ p256dh: 'A'.repeat(5000) }));
await refuse('5,000 char auth inside the body cap (field cap)', withKeys({ auth: 'A'.repeat(5000) }));
check('megabyte key direct to the key check', (await mod.keysProblem({ p256dh: 'A'.repeat(1024 * 1024), auth: b64u(randomBytes(16)) })) !== null);
await refuse('hour of 24', { subscription: good(), utcHour: 24 });
await refuse('hour of -1', { subscription: good(), utcHour: -1 });
await refuse('hour of 7.5', { subscription: good(), utcHour: 7.5 });
await refuse('hour as a string', { subscription: good(), utcHour: '7' });
await refuse('userId not a UUID', { subscription: good(), utcHour: 1, userId: 'x'.repeat(500) });
await refuse('oversized body (padding field, 20 KB)', { subscription: good(), utcHour: 1, pad: 'x'.repeat(20000) });
await refuse('body is an array', [1, 2, 3]);
await refuse('body is not JSON', '{nope');
{
  const r = await post('/subscribe', { subscription: good() });
  check('hour absent still defaults to 8 (unchanged)', r.status === 200 && table.at(-1).utc_hour === 8); table.pop();
}

console.log('── 3. /send-now, /unsubscribe, /schedule cannot be aimed off the list');
{
  // a row planted before the fix, straight into the table
  const k = realKeys();
  table.push({ created_at: ++now, endpoint: 'https://attacker.example/hook', ...k, utc_hour: 99 });
  let r = await post('/send-now', { endpoint: 'https://attacker.example/hook' });
  check('/send-now refuses an off-list endpoint even when a row exists', r.status === 400 && offListFetches.length === 0, `status ${r.status}`);
  r = await post('/send-now', { endpoint: 'http://127.0.0.1:8080/admin' });
  check('/send-now refuses http://127.0.0.1:8080', r.status === 400 && offListFetches.length === 0);
  r = await post('/unsubscribe', { endpoint: 'https://attacker.example/hook' });
  check('/unsubscribe refuses an off-list endpoint', r.status === 400);
  r = await post('/schedule', { endpoint: 'https://attacker.example/hook', schedule: [] });
  check('/schedule (ALMANAC_PUSH off) unchanged: disabled', r.status === 200 && (await r.json()).disabled === true);
  env.ALMANAC_PUSH = '1';
  r = await post('/schedule', { endpoint: 'https://attacker.example/hook', schedule: [{ date: '2026-12-10', code: 'Wood.action.grow:clash.month' }] });
  check('/schedule (ALMANAC_PUSH on) refuses an off-list endpoint', r.status === 400);
  r = await post('/schedule', { endpoint: ENDPOINTS.Safari, schedule: [{ date: '2026-12-10', code: 'Wood.action.grow:clash.month' }], tzOffset: 480 });
  check('/schedule (ALMANAC_PUSH on) still works for a real endpoint', r.status === 200 && table.find((x) => x.endpoint === ENDPOINTS.Safari).tz_offset === 480);
  table.find((x) => x.endpoint === ENDPOINTS.Safari).schedule = null;
  delete env.ALMANAC_PUSH;
  table = table.filter((x) => x.utc_hour !== 99);

  pushLog = [];
  r = await post('/send-now', { endpoint: ENDPOINTS.Safari }); const j = await r.json();
  check('/send-now to a real stored subscription sends an encrypted push', r.status === 200 && j.pushServiceStatus === 201 && pushLog.length === 1 && pushLog[0].enc === 'aes128gcm' && pushLog[0].bytes > 100, `bytes ${pushLog[0]?.bytes}`);
  r = await post('/send-now', { endpoint: 'https://fcm.googleapis.com/fcm/send/unknown' });
  check('/send-now unknown subscription still 404', r.status === 404);
}

console.log('── 4. cron: junk-key row deleted, the others still get their push');
{
  const junk = 'https://fcm.googleapis.com/fcm/send/junk-keys-row';
  const junk2 = 'https://fcm.googleapis.com/fcm/send/megabyte-key-row';
  const offl = 'https://attacker.example/planted-before-fix';
  table.unshift({ created_at: -3, endpoint: junk, p256dh: 'not-a-key', auth: 'zzzz', utc_hour: hour });
  table.unshift({ created_at: -2, endpoint: junk2, p256dh: 'A'.repeat(1024 * 1024), auth: b64u(randomBytes(16)), utc_hour: hour });
  table.unshift({ created_at: -1, endpoint: offl, ...realKeys(), utc_hour: hour });
  pushLog = []; offListFetches = [];
  await runCron();
  check('select carries an order and a limit', /order=created_at\.asc,endpoint\.asc&limit=41/.test(lastSelect), lastSelect.split('?')[1]);
  check('junk-key row deleted', !table.some((x) => x.endpoint === junk));
  check('megabyte-key row deleted', !table.some((x) => x.endpoint === junk2));
  check('all four real subscriptions got a push', Object.values(ENDPOINTS).every((e) => pushLog.some((p) => p.url === e)) && pushLog.length === 4, `${pushLog.length} pushes`);
  check('four real rows still stored', Object.values(ENDPOINTS).every((e) => table.some((x) => x.endpoint === e)));
  check('planted off-list row never fetched (and kept, logged)', offListFetches.length === 0 && table.some((x) => x.endpoint === offl));
  table = table.filter((x) => x.endpoint !== offl);
}
{
  const junk = 'https://fcm.googleapis.com/fcm/send/junk-keys-row-2';
  table.push({ created_at: ++now, endpoint: junk, p256dh: 'not-a-key', auth: 'zzzz', utc_hour: hour });
  const r = await post('/send-now', { endpoint: junk });
  check('/send-now on a junk-key row deletes it (410)', r.status === 410 && !table.some((x) => x.endpoint === junk), `status ${r.status}`);
}

console.log('── 5. cron: network failure, 503, 500 keep the row. 404 and 410 prune');
{
  pushBehaviour = (u) => (u === ENDPOINTS.Chrome ? 'network' : u === ENDPOINTS.Firefox ? 503 : u === ENDPOINTS.Edge ? 500 : 201);
  pushLog = [];
  await runCron();
  check('network failure does not delete the row', table.some((x) => x.endpoint === ENDPOINTS.Chrome));
  check('503 does not delete the row', table.some((x) => x.endpoint === ENDPOINTS.Firefox));
  check('500 does not delete the row', table.some((x) => x.endpoint === ENDPOINTS.Edge));
  check('the healthy row was still sent', pushLog.some((p) => p.url === ENDPOINTS.Safari));
  let r = await post('/send-now', { endpoint: ENDPOINTS.Chrome });
  check('/send-now network failure: 502, row kept', r.status === 502 && table.some((x) => x.endpoint === ENDPOINTS.Chrome));
  r = await post('/send-now', { endpoint: ENDPOINTS.Firefox });
  check('/send-now 503: reported, row kept', (await r.json()).pushServiceStatus === 503 && table.some((x) => x.endpoint === ENDPOINTS.Firefox));
  // a broken VAPID key on our side must not prune anything
  const keep = env.VAPID_PRIVATE_JWK; env.VAPID_PRIVATE_JWK = '{broken'; pushBehaviour = () => 201;
  await runCron();
  check('a broken VAPID secret (our fault) deletes nothing', table.length === 4);
  env.VAPID_PRIVATE_JWK = keep;
  pushBehaviour = (u) => (u === ENDPOINTS.Chrome ? 410 : u === ENDPOINTS.Firefox ? 404 : 201);
  await runCron();
  check('410 and 404 still prune (unchanged)', !table.some((x) => x.endpoint === ENDPOINTS.Chrome || x.endpoint === ENDPOINTS.Firefox) && table.length === 2);
  pushBehaviour = () => 201;
}

console.log('── 6. cron at scale: limit, order, budget');
{
  table = [];
  for (let i = 0; i < 60; i++) table.push({ created_at: i, endpoint: `https://fcm.googleapis.com/fcm/send/real-${String(i).padStart(3, '0')}`, ...realKeys(), utc_hour: hour });
  pushLog = []; const errs = []; const oe = console.error; console.error = (...a) => errs.push(a.join(' '));
  await runCron(); console.error = oe;
  check(`60 rows in the hour: exactly ${mod.CRON_ROW_LIMIT} sent, the oldest ones`, pushLog.length === mod.CRON_ROW_LIMIT && pushLog.every((p, i) => p.url.endsWith(`real-${String(i).padStart(3, '0')}`)));
  check('overflow logged loudly with the true total', errs.some((e) => /PUSH CRON OVER LIMIT/.test(e) && /rows=60/.test(e)), errs[0]?.slice(0, 60));
  // every row dead: sends plus prunes must stay inside 50 subrequests
  let calls = 0; const f = globalThis.fetch; globalThis.fetch = (...a) => { calls++; return f(...a); };
  pushBehaviour = () => 410; await runCron(); pushBehaviour = () => 201; globalThis.fetch = f;
  check('all 40 rows dead: run stays within 50 subrequests, 9 pruned, rest wait', calls <= 50 && table.length === 51, `${calls} calls, ${table.length} rows left`);
}

console.log('── 7. unchanged routes');
{
  let r = await post('/report', { subject: 's', text: 't' });
  check('/report without key 401', r.status === 401);
  r = await post('/report', { subject: 's', text: 't' }, { 'x-report-key': 'report-secreT' });
  check('/report wrong key 401', r.status === 401);
  r = await post('/report', { subject: 's', text: 't' }, { 'x-report-key': 'report-secret' });
  check('/report right key sends to REPORT_TO', r.status === 200 && env.mail.to === 'owner@example.invalid');
  r = await post('/report', { subject: 's', text: 'x'.repeat(50000) }, { 'x-report-key': 'report-secret' });
  check('/report keeps accepting a long report (no new body cap)', r.status === 200 && env.mail.text.length === 50000);
  r = await worker.fetch(new Request('https://push.test/message', { headers: { Origin: 'https://evil.example' } }), env);
  check('/message 200, CORS still pinned to elementum.life', r.status === 200 && r.headers.get('Access-Control-Allow-Origin') === 'https://elementum.life' && !!(await r.json()).title);
  table = []; const g = good(); await post('/subscribe', { subscription: g, utcHour: 5 });
  r = await post('/unsubscribe', { endpoint: g.endpoint });
  check('/unsubscribe deletes a real row', r.status === 200 && table.length === 0);
}
// HK-5: one signed VAPID header per push service, reused across a run, and a
// header that verifies against the public key with the service as audience.
{
  const verify = async (auth, aud) => {
    const t = auth.match(/^vapid t=([^,]+), k=/)[1]; const [h, c, s] = t.split('.');
    const claims = JSON.parse(Buffer.from(c, 'base64url').toString());
    const ok = await wc.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, vk.publicKey, Buffer.from(s, 'base64url'), new TextEncoder().encode(`${h}.${c}`));
    return ok && claims.aud === aud && claims.exp > Date.now() / 1000 + 11 * 3600;
  };
  pushLog.length = 0;
  for (const ep of [ENDPOINTS.Chrome, ENDPOINTS.Chrome + 'x', ENDPOINTS.Firefox]) {
    await post('/subscribe', { subscription: { endpoint: ep, keys: realKeys() }, utcHour: 7 });
    await post('/send-now', { endpoint: ep });
  }
  const [a, b, c] = pushLog.map((p) => p.authFull);
  check('VAPID header reused for two sends to one service', !!a && a === b);
  check('VAPID header differs for another service', !!c && c !== a);
  check('VAPID headers verify, audience and 12 hour expiry right', await verify(a, new URL(ENDPOINTS.Chrome).origin) && await verify(c, new URL(ENDPOINTS.Firefox).origin));
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
