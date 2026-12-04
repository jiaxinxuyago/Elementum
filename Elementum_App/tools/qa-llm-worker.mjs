// ===================================================================
// ELEMENTUM · the Consultant worker test (dev tooling, not shipped)
// ===================================================================
// Runs the real worker against a database held in memory. No network.
// It holds LLM-1 in place (owner 2026-12-04, DEV_03 S5): a message is counted before the
// model is called, the daily cap is exact under parallel requests, an aborted request
// is counted, and any failure of the usage step refuses the message.
//   node tools/qa-llm-worker.mjs        exit 0 clean · 1 a failure
// In `npm run check`.
// ===================================================================
// LLM-1 harness: imports the real worker module and replaces globalThis.fetch
// with an in-memory Supabase (auth, entitlements, the two rpcs of migration
// 0007 with the same atomic semantics) and a fake streaming Anthropic.
// No network: any URL the mock does not know throws.
import worker from '../workers/llm/index.js';

const SUPA = 'https://supabase.test';
const HOLD_IN = 4000, HOLD_OUT = 350;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const jres = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json' } });

let db, calls, rpcMode, anthropicMode;
function reset() {
  db = new Map();              // `${user}|${day}` -> { msgs, tokens_in, tokens_out }
  calls = { anthropic: 0, reserve: 0, addTokens: 0, oldTableRead: 0 };
  rpcMode = 'ok';              // ok | http500 | network | malformed | settle500
  anthropicMode = 'ok';        // ok | http529
}

// Same logic as public.llm_usage_reserve. The body between the awaits is
// synchronous, which is this mock's stand-in for the row lock and the single
// statement: no other call can interleave inside it.
function sqlReserve(a) {
  for (const k of ['p_user_id', 'p_day', 'p_daily_cap', 'p_monthly_budget_usd', 'p_price_in_per_mtok', 'p_price_out_per_mtok', 'p_hold_tokens_in', 'p_hold_tokens_out']) {
    if (a[k] === null || a[k] === undefined) throw new Error(`missing ${k}`);
  }
  const key = `${a.p_user_id}|${a.p_day}`;
  const row = db.get(key);
  if ((row?.msgs ?? 0) >= a.p_daily_cap) return { allowed: false, reason: 'cap', msgs: row?.msgs ?? 0 };
  const month = a.p_day.slice(0, 7);
  let tin = 0, tout = 0;
  for (const [k, r] of db) if (k.split('|')[1].startsWith(month)) { tin += r.tokens_in; tout += r.tokens_out; }
  const spend = (tin * a.p_price_in_per_mtok + tout * a.p_price_out_per_mtok) / 1e6;
  if (spend >= a.p_monthly_budget_usd) return { allowed: false, reason: 'budget', spend_usd: spend };
  if (!row) db.set(key, { msgs: 1, tokens_in: a.p_hold_tokens_in, tokens_out: a.p_hold_tokens_out });
  else if (row.msgs < a.p_daily_cap) { row.msgs += 1; row.tokens_in += a.p_hold_tokens_in; row.tokens_out += a.p_hold_tokens_out; }
  else return { allowed: false, reason: 'cap' };
  return { allowed: true, reason: null, msgs: db.get(key).msgs, spend_usd: spend };
}
function sqlAddTokens(a) {
  const row = db.get(`${a.p_user_id}|${a.p_day}`);
  if (!row) return false;
  row.tokens_in = Math.max(0, row.tokens_in + a.p_tokens_in);
  row.tokens_out = Math.max(0, row.tokens_out + a.p_tokens_out);
  return true;
}

function anthropicStream() {
  const enc = new TextEncoder();
  const events = [
    { type: 'message_start', message: { usage: { input_tokens: 1200, cache_creation_input_tokens: 0, cache_read_input_tokens: 2900 } } },
    { type: 'content_block_delta', delta: { type: 'text_delta', text: 'Hello ' } },
    { type: 'content_block_delta', delta: { type: 'text_delta', text: 'there.' } },
    { type: 'message_delta', usage: { output_tokens: 123 } },
    { type: 'message_stop' },
  ];
  let i = 0;
  return new ReadableStream({
    async pull(c) {
      await sleep(15);
      if (i >= events.length) return c.close();
      c.enqueue(enc.encode(`event: ${events[i].type}\ndata: ${JSON.stringify(events[i])}\n\n`));
      i += 1;
    },
  });
}

globalThis.fetch = async (url, init = {}) => {
  url = String(url);
  if (url === `${SUPA}/auth/v1/user`) {
    const tok = (init.headers?.Authorization || '').replace('Bearer ', '');
    return tok.startsWith('jwt-') ? jres({ id: tok.slice(4) }) : jres({}, 401);
  }
  if (url.startsWith(`${SUPA}/rest/v1/entitlements`)) {
    const uid = /user_id=eq\.([^&]+)/.exec(url)[1];
    return jres([{ user_id: uid, tier: 'advisor' }]);
  }
  if (url.startsWith(`${SUPA}/rest/v1/llm_usage`)) { calls.oldTableRead += 1; return jres([]); }
  if (url === `${SUPA}/rest/v1/rpc/llm_usage_reserve`) {
    calls.reserve += 1;
    if (rpcMode === 'network') throw new TypeError('fetch failed');
    await sleep(Math.random() * 20);            // requests arrive interleaved
    if (rpcMode === 'http500') return jres({ message: 'boom' }, 500);
    if (rpcMode === 'http404') return jres({ code: 'PGRST202', message: 'Could not find the function public.llm_usage_reserve' }, 404);
    if (rpcMode === 'malformed') return jres({ hello: 'world' });
    if (rpcMode === 'null') return jres(null);
    if (rpcMode === 'html') return new Response('<html>gateway</html>', { status: 200 });
    const out = sqlReserve(JSON.parse(init.body));
    await sleep(Math.random() * 20);
    return jres(out);
  }
  if (url === `${SUPA}/rest/v1/rpc/llm_usage_add_tokens`) {
    calls.addTokens += 1;
    if (rpcMode === 'settle500') return jres({ message: 'boom' }, 500);
    await sleep(Math.random() * 10);
    return jres(sqlAddTokens(JSON.parse(init.body)));
  }
  if (url === 'https://api.anthropic.com/v1/messages') {
    calls.anthropic += 1;
    if (anthropicMode === 'http529') return jres({ type: 'error', error: { type: 'overloaded_error' } }, 529);
    return new Response(anthropicStream(), { status: 200, headers: { 'content-type': 'text/event-stream' } });
  }
  throw new Error(`harness: unexpected network call to ${url}`);
};

const env = (over = {}) => ({
  SUPABASE_URL: SUPA, SUPABASE_SERVICE_ROLE_KEY: 'service', ANTHROPIC_API_KEY: 'k', MODEL: 'claude-sonnet-5',
  DAILY_CAP: '5', MONTHLY_BUDGET_USD: '150', OWNER_IDS: '', ...over,
});
const chat = (user, body = { context: 'ctx', messages: [{ role: 'user', content: 'hi' }] }) =>
  new Request('https://llm.test/chat', {
    method: 'POST',
    headers: { Authorization: `Bearer jwt-${user}`, 'Content-Type': 'application/json', Origin: 'https://elementum.life' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
const mkctx = () => { const p = []; return { waitUntil: (x) => p.push(x), all: () => Promise.all(p) }; };
const today = new Date().toISOString().slice(0, 10);
const row = (u) => db.get(`${u}|${today}`);

let failed = 0;
const check = (name, cond, detail = '') => {
  if (!cond) failed += 1;
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${detail ? `  [${detail}]` : ''}`);
};
// The worker logs loudly by design. Capture it so the output stays readable.
const logs = [];
console.error = (...a) => logs.push(a.join(' '));

// ── 1. 20 parallel requests against a cap of 5 ──────────────────────────────
reset();
{
  const ctxs = [];
  const rs = await Promise.all(Array.from({ length: 20 }, () => { const c = mkctx(); ctxs.push(c); return worker.fetch(chat('u1'), env(), c); }));
  const st = rs.map((r) => r.status);
  const n200 = st.filter((s) => s === 200).length, n429 = st.filter((s) => s === 429).length;
  await Promise.all(rs.filter((r) => r.status === 200).map((r) => r.text()));
  await Promise.all(ctxs.map((c) => c.all()));
  check('1a parallel: exactly 5 of 20 pass, 15 get 429', n200 === 5 && n429 === 15, `200 x${n200}, 429 x${n429}`);
  check('1b parallel: the model was called exactly 5 times', calls.anthropic === 5, `anthropic calls ${calls.anthropic}`);
  check('1c parallel: stored msgs is 5 (no lost update)', row('u1').msgs === 5, `msgs ${row('u1').msgs}`);
  check('1d parallel: tokens are the sum of 5 real replies', row('u1').tokens_in === 5 * 4100 && row('u1').tokens_out === 5 * 123, `in ${row('u1').tokens_in}, out ${row('u1').tokens_out}`);
  check('1e the old whole-table read is gone', calls.oldTableRead === 0, `llm_usage table reads ${calls.oldTableRead}`);
}

// ── 2. an aborted request is counted ────────────────────────────────────────
reset();
{
  const c = mkctx();
  const r = await worker.fetch(chat('u2'), env(), c);
  const reader = r.body.getReader();
  await reader.read();                       // headers and the first chunk only
  await reader.cancel('client went away');
  await sleep(300);                          // far longer than the fake stream
  check('2a abort: counted as one message', row('u2')?.msgs === 1, `msgs ${row('u2')?.msgs}`);
  check('2b abort: the hold stands as its cost (settle never ran)', row('u2').tokens_in === HOLD_IN && row('u2').tokens_out === HOLD_OUT && calls.addTokens === 0, `in ${row('u2').tokens_in}, out ${row('u2').tokens_out}, add_tokens calls ${calls.addTokens}`);
  // sequential abuse: abort five times, the sixth is refused
  for (let i = 0; i < 4; i += 1) { const x = await worker.fetch(chat('u2'), env(), mkctx()); await x.body.cancel(); }
  const sixth = await worker.fetch(chat('u2'), env(), mkctx());
  check('2c abort: after 5 aborted requests the 6th gets 429', sixth.status === 429 && row('u2').msgs === 5 && calls.anthropic === 5, `status ${sixth.status}, msgs ${row('u2').msgs}, anthropic calls ${calls.anthropic}`);
}

// ── 3. a failing usage rpc fails closed ─────────────────────────────────────
for (const mode of ['http500', 'http404', 'network', 'malformed', 'null', 'html']) {
  reset(); rpcMode = mode; logs.length = 0;
  const r = await worker.fetch(chat('u3'), env(), mkctx());
  const b = await r.json();
  check(`3 reserve ${mode}: 503, error body, no model call, logged`, r.status === 503 && typeof b.error === 'string' && calls.anthropic === 0 && logs.some((l) => l.includes('LLM USAGE RESERVE FAILED')), `status ${r.status}, body ${JSON.stringify(b)}, anthropic calls ${calls.anthropic}`);
}
reset(); logs.length = 0;
{
  const r = await worker.fetch(chat('u3'), env({ DAILY_CAP: 'ten' }), mkctx());
  check('3 unreadable DAILY_CAP: 503, no rpc, no model call', r.status === 503 && calls.reserve === 0 && calls.anthropic === 0, `status ${r.status}`);
}

// ── 4. cap refusal and budget refusal, as the client expects ────────────────
reset();
db.set(`u4|${today}`, { msgs: 5, tokens_in: 0, tokens_out: 0 });
{
  const r = await worker.fetch(chat('u4'), env(), mkctx());
  const b = await r.json();
  check('4a cap: 429 + the same body as before', r.status === 429 && b.error === 'daily limit reached — the consultant returns tomorrow' && calls.anthropic === 0 && r.headers.get('Access-Control-Allow-Origin') === 'https://elementum.life', `status ${r.status}, body ${JSON.stringify(b)}`);
}
reset(); logs.length = 0;
// another user's spend this month: 50M input tokens at $3 per Mtok is $150
db.set(`someone-else|${today.slice(0, 8)}01`, { msgs: 9, tokens_in: 50_000_000, tokens_out: 0 });
{
  const r = await worker.fetch(chat('u4'), env(), mkctx());
  const b = await r.json();
  check('4b budget: 503 + the same body as before, caller not counted', r.status === 503 && b.error === 'the consultant is resting this month' && calls.anthropic === 0 && !row('u4') && logs.some((l) => l.includes('MONTHLY LLM BUDGET REACHED: $150.00')), `status ${r.status}, body ${JSON.stringify(b)}, log "${logs[0]}"`);
}
reset();
db.set(`someone-else|${today.slice(0, 8)}01`, { msgs: 9, tokens_in: 49_990_000, tokens_out: 0 });
{
  const r = await worker.fetch(chat('u4'), env(), mkctx());
  check('4c just under the budget ($149.97): allowed', r.status === 200, `status ${r.status}`);
  await r.text();
}

// ── 5. a normal request streams and records tokens ──────────────────────────
reset();
{
  const c = mkctx();
  const r = await worker.fetch(chat('u5'), env(), c);
  const text = await r.text();
  await c.all();
  const deltas = text.split('\n').filter((l) => l.startsWith('data:')).map((l) => JSON.parse(l.slice(5))).filter((e) => e.type === 'content_block_delta').map((e) => e.delta.text).join('');
  check('5a normal: 200 text/event-stream, bytes passed through', r.status === 200 && r.headers.get('Content-Type') === 'text/event-stream' && deltas === 'Hello there.', `status ${r.status}, text "${deltas}"`);
  check('5b normal: 1 message, real tokens replace the hold', row('u5').msgs === 1 && row('u5').tokens_in === 4100 && row('u5').tokens_out === 123, `msgs ${row('u5').msgs}, in ${row('u5').tokens_in}, out ${row('u5').tokens_out}`);
}

// ── 6. edges ────────────────────────────────────────────────────────────────
reset();
{
  const r = await worker.fetch(chat('u6', '{not json'), env(), mkctx());
  check('6a bad json: 400 and not counted', r.status === 400 && calls.reserve === 0 && !row('u6'), `status ${r.status}, reserve calls ${calls.reserve}`);
}
reset(); anthropicMode = 'http529';
{
  const c = mkctx();
  const r = await worker.fetch(chat('u6'), env(), c);
  await c.all();
  check('6b model error: 502, message stays counted, hold given back', r.status === 502 && row('u6').msgs === 1 && row('u6').tokens_in === 0 && row('u6').tokens_out === 0, `status ${r.status}, msgs ${row('u6').msgs}, in ${row('u6').tokens_in}, out ${row('u6').tokens_out}`);
}
reset(); rpcMode = 'ok'; logs.length = 0;
{
  const c = mkctx();
  const r = await worker.fetch(chat('u6'), env(), c);
  rpcMode = 'settle500';
  await r.text(); await c.all();
  check('6c settle fails: reply still delivered, logged loudly, hold kept', r.status === 200 && logs.some((l) => l.includes('LLM USAGE NOT SETTLED')) && row('u6').tokens_in === HOLD_IN, `log "${logs[0]}"`);
}
reset();
{
  const r = await worker.fetch(new Request('https://llm.test/chat', { method: 'POST', body: '{}' }), env(), mkctx());
  check('6d no session: 401, nothing reserved', r.status === 401 && calls.reserve === 0, `status ${r.status}`);
}

console.log(failed ? `\n${failed} CHECK(S) FAILED` : '\nALL CHECKS PASSED');
process.exit(failed ? 1 : 0);
