// ===================================================================
// ELEMENTUM · the Stripe webhook test (dev tooling, not shipped)
// ===================================================================
// Runs the real worker (workers/stripe-webhook/index.js) against a
// database held in memory, with events signed as Stripe signs them. No
// network. It holds the money path's rules in place (DEV_03 S1 to S3,
// and PAY-1, PAY-2, owner 2026-12-04):
//   · a one-time purchase never blanks a subscriber's customer link
//   · an older subscription event never undoes a newer one
//   · a grant never lowers a tier, and a resent event changes nothing
//   · a one-time product is routed by its US dollar amount only
//   · a delayed payment is granted when it settles, not before
// The mock answers the few PostgREST filters the worker sends (eq, in,
// or with is.null, lt, lte, and) and throws on any other, so a new query
// in the worker must be added here too.
//   node tools/qa-stripe-webhook.mjs        exit 0 clean · 1 a failure
// In `npm run check`.
// ===================================================================
import { createHmac } from 'node:crypto';
import worker from '../workers/stripe-webhook/index.js';
const env = { SUPABASE_URL: 'https://sb.test', SUPABASE_SERVICE_ROLE_KEY: 'svc', STRIPE_WEBHOOK_SECRET: 'whsec_test' };
let rows = []; const calls = [];
const ts = (v) => (v == null ? null : Date.parse(v));
function cond(row, c) { // "col.op.value"
  const [col, op, ...rest] = c.split('.'); const val = rest.join('.');
  const cur = row[col];
  if (op === 'is' && val === 'null') return cur == null;
  if (cur == null) return false;
  if (col.endsWith('_at')) { const a = ts(cur), b = ts(val); return op === 'lt' ? a < b : op === 'lte' ? a <= b : op === 'eq' ? a === b : false; }
  if (op === 'eq') return String(cur) === val; if (op === 'neq') return String(cur) !== val;
  throw new Error('mock: op ' + op);
}
function orExpr(row, expr) { // (a,b,and(c,d))
  const inner = expr.slice(1, -1); const parts = []; let depth = 0, cur = '';
  for (const ch of inner) { if (ch === '(') depth++; if (ch === ')') depth--; if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; } else cur += ch; } parts.push(cur);
  return parts.some((p) => p.startsWith('and(') ? p.slice(4, -1).split(',').every((c) => cond(row, c)) : cond(row, p));
}
globalThis.fetch = async (url, init = {}) => {
  const u = new URL(url); const q = u.searchParams; const method = init.method || 'GET'; calls.push(method + ' ' + u.search);
  const body = init.body ? JSON.parse(init.body) : null;
  const match = (r) => [...q.entries()].every(([k, v]) => {
    if (k === 'on_conflict' || k === 'select') return true;
    if (k === 'or') return orExpr(r, v);
    if (v.startsWith('eq.')) return String(r[k]) === v.slice(3);
    if (v.startsWith('in.(')) return v.slice(4, -1).split(',').includes(String(r[k]));
    throw new Error('mock: filter ' + k + '=' + v);
  });
  let out;
  if (method === 'POST') { out = body.map((b) => { let r = rows.find((x) => x.user_id === b.user_id); if (!r) { r = { user_id: b.user_id, tier: 'free', has_founding: false, has_self_report: false, stripe_customer_id: null, sub_event_at: null }; rows.push(r); } Object.assign(r, b); return r; }); }
  else if (method === 'PATCH') { out = rows.filter(match); out.forEach((r) => Object.assign(r, body)); }
  else out = rows.filter(match);
  return new Response(JSON.stringify(out), { status: 200 });
};
const send = async (type, object, created, { badSig = false } = {}) => {
  const raw = JSON.stringify({ type, created, data: { object } }); const t = Math.floor(Date.now() / 1000);
  const sig = createHmac('sha256', badSig ? 'wrong' : env.STRIPE_WEBHOOK_SECRET).update(`${t}.${raw}`).digest('hex');
  const res = await worker.fetch(new Request('https://hook.test', { method: 'POST', body: raw, headers: { 'stripe-signature': `t=${t},v1=${sig}` } }), env);
  return `${res.status} ${await res.text()}`;
};
let fail = 0; const check = (ok, line) => { console.log(`${ok ? '✓' : '✗'} ${line}`); if (!ok) fail++; };
const row = (id) => rows.find((r) => r.user_id === id);
const now = Math.floor(Date.now() / 1000);
const quiet = console.log, qw = console.warn, qe = console.error; const mute = (on) => { console.log = on ? () => {} : quiet; console.warn = on ? () => {} : qw; console.error = on ? () => {} : qe; };
const run = async (...a) => { mute(true); const r = await send(...a); mute(false); return r; };

// 1 · the customer link survives a one-time purchase, and the cancellation lands (S-1)
await run('checkout.session.completed', { id: 'cs1', client_reference_id: 'u1', mode: 'subscription', customer: 'cus_A', payment_status: 'no_payment_required', amount_subtotal: 0 }, now - 500);
await run('customer.subscription.created', { customer: 'cus_A', status: 'trialing', items: { data: [{ price: { unit_amount: 11999 } }] } }, now - 499);
await run('checkout.session.completed', { id: 'cs2', client_reference_id: 'u1', mode: 'payment', customer: null, payment_status: 'paid', currency: 'usd', amount_subtotal: 699 }, now - 400);
check(row('u1').stripe_customer_id === 'cus_A' && row('u1').has_self_report === true, `Self-Report bought by a subscriber: customer link kept (${row('u1').stripe_customer_id}), report granted`);
await run('customer.subscription.deleted', { customer: 'cus_A', status: 'canceled' }, now - 300);
check(row('u1').sub_status === 'canceled', `the cancellation lands: sub_status ${row('u1').sub_status}`);

// 2 · order (S-4)
let r = await run('customer.subscription.updated', { customer: 'cus_A', status: 'active', items: { data: [{ price: { unit_amount: 11999 } }] } }, now - 350);
check(row('u1').sub_status === 'canceled' && r.includes('older event'), `a late "active" from before the cancellation is ignored: ${r}`);
r = await run('customer.subscription.updated', { customer: 'cus_A', status: 'active' }, now - 300);
check(row('u1').sub_status === 'canceled', `an "active" of the same second as the cancellation is ignored: ${row('u1').sub_status}`);
r = await run('checkout.session.completed', { id: 'cs1', client_reference_id: 'u1', mode: 'subscription', customer: 'cus_A', payment_status: 'paid', amount_subtotal: 11999 }, now - 500);
check(row('u1').sub_status === 'canceled', `the first checkout event sent again does not switch it back on: ${row('u1').sub_status}`);
await run('customer.subscription.created', { customer: 'cus_A', status: 'active', items: { data: [{ price: { unit_amount: 999 } }] } }, now - 100);
check(row('u1').sub_status === 'active' && row('u1').sub_tier === 'seeker', `a real new subscription later is applied: ${row('u1').sub_tier} ${row('u1').sub_status}`);
await run('customer.subscription.deleted', { customer: 'cus_A', status: 'canceled' }, now - 90);
await run('customer.subscription.deleted', { customer: 'cus_A', status: 'canceled' }, now - 90);
check(row('u1').sub_status === 'canceled', 'a cancellation delivered twice is applied both times with the same result');

// 3 · a grant never lowers a tier (S-8)
rows.push({ user_id: 'founder', tier: 'advisor', has_founding: true, has_self_report: false, stripe_customer_id: null, sub_event_at: null });
await run('checkout.session.completed', { id: 'cs3', client_reference_id: 'founder', mode: 'payment', payment_status: 'paid', currency: 'usd', amount_subtotal: 900 }, now - 50);
check(row('founder').tier === 'advisor', `an early founder who pays again stays ${row('founder').tier}`);
await run('checkout.session.completed', { id: 'cs4', client_reference_id: 'new', mode: 'payment', payment_status: 'paid', currency: 'usd', amount_subtotal: 900 }, now - 50);
const until1 = row('new').advisor_until;
await run('checkout.session.completed', { id: 'cs4', client_reference_id: 'new', mode: 'payment', payment_status: 'paid', currency: 'usd', amount_subtotal: 900 }, now - 50);
check(row('new').tier === 'seeker' && row('new').has_founding && row('new').advisor_until === until1 && Date.parse(until1) === (now - 50) * 1000 + 365 * 86400000, `a new founder: tier ${row('new').tier}, Advisor until a year from the event, the same date when the event is sent again`);
rows.push({ user_id: 'seeker', tier: 'seeker', has_founding: false, has_self_report: false, stripe_customer_id: null, sub_event_at: null });
await run('checkout.session.completed', { id: 'cs5', client_reference_id: 'seeker', mode: 'payment', payment_status: 'paid', currency: 'usd', amount_subtotal: 699 }, now - 50);
check(row('seeker').tier === 'seeker' && row('seeker').has_self_report, 'a Self-Report grant does not touch the tier');

// 4 · currency (S-6)
r = await run('checkout.session.completed', { id: 'cs6', client_reference_id: 'jp', mode: 'payment', payment_status: 'paid', currency: 'jpy', amount_subtotal: 900 }, now - 40);
check(!row('jp') && r.startsWith('200'), `900 yen is not a Founding Pass: nothing granted, ${r}`);
await run('checkout.session.completed', { id: 'cs7', client_reference_id: 'eu', mode: 'payment', payment_status: 'paid', currency: 'eur', amount_subtotal: 845, currency_conversion: { source_currency: 'usd', amount_subtotal: 900, amount_total: 900 } }, now - 40);
check(row('eu')?.has_founding === true && row('eu').tier === 'seeker', 'a dollar price shown in euros (currency_conversion) is granted by its dollar amount');

// 5 · delayed payment (S-7)
r = await run('checkout.session.completed', { id: 'cs8', client_reference_id: 'late', mode: 'payment', payment_status: 'unpaid', currency: 'usd', amount_subtotal: 699 }, now - 30);
check(!row('late'), `an unpaid checkout grants nothing: ${r}`);
await run('checkout.session.async_payment_succeeded', { id: 'cs8', client_reference_id: 'late', mode: 'payment', payment_status: 'paid', currency: 'usd', amount_subtotal: 699 }, now - 20);
check(row('late')?.has_self_report === true, 'and is granted when the payment settles');

// 6 · the paths that were already right
r = await run('customer.subscription.updated', { customer: 'cus_none', status: 'active' }, now - 10);
check(r.startsWith('500'), `a fresh event for a customer with no row asks Stripe to retry: ${r}`);
r = await run('customer.subscription.deleted', { customer: 'cus_none', status: 'canceled' }, now - 10);
check(r.startsWith('200'), `a cancellation for a customer with no row is acknowledged: ${r}`);
r = await run('checkout.session.completed', { id: 'x', client_reference_id: 'u1', mode: 'payment', payment_status: 'paid', currency: 'usd', amount_subtotal: 900 }, now, { badSig: true });
check(r.startsWith('400'), `a bad signature is refused before anything is read: ${r}`);
r = await run('checkout.session.completed', { id: 'cs9', client_reference_id: 'promo', mode: 'payment', payment_status: 'no_payment_required', currency: 'usd', amount_subtotal: 900, amount_total: 0 }, now - 5);
check(row('promo')?.has_founding === true, 'the 100%-off test coupon still grants the Founding Pass');
console.log(fail ? `\n${fail} FAILED` : '\n✓ all webhook cases pass');
process.exit(fail ? 1 : 0);
