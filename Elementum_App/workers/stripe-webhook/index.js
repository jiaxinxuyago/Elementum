// ─────────────────────────────────────────────────────────────────────────────
// ELEMENTUM · Stripe webhook → Supabase entitlements (INF_01 §4.2)
// ─────────────────────────────────────────────────────────────────────────────
// Stripe POSTs events here. On a verified checkout.session.completed carrying
// a client_reference_id (the buyer's Supabase user id — attached by the app's
// purchase flow), write the entitlement server-side (migration 0005):
//   Founding Pass → tier=seeker · has_founding · advisor_until = +12 months (S5 A)
//   Self-Report   → has_self_report
//   Subscription  → sub_tier · sub_status · stripe_customer_id (S6 A); later
//                   customer.subscription.* events find the row by customer id.
// This makes "paid" server-truth: the client can only READ its entitlement
// (RLS); only this Worker (service-role) can write it. Idempotent — Stripe
// retries and duplicate events converge on the same row state.
//
// PAY-2 (owner A, 2026-12-04; review S-4, S-6, S-7, S-8). Four guards:
//   · a grant never lowers `tier` (an early founder keeps Advisor for life)
//   · a subscription event older than the one already applied is ignored
//     (`sub_event_at`, migration 0006: apply it BEFORE deploying this version)
//   · a one-time product is routed by its US dollar amount only
//   · a delayed payment method is granted when it settles
//     (checkout.session.async_payment_succeeded: add this event to the
//     endpoint in the Stripe dashboard, with the four it already sends)
// ─────────────────────────────────────────────────────────────────────────────

const enc = new TextEncoder();

// Stripe signature scheme: header "t=<unix>,v1=<hmac>,..." where
// v1 = HMAC-SHA256(secret, `${t}.${rawBody}`) hex. Reject stale timestamps.
async function verifyStripeSignature(rawBody, header, secret, toleranceSec = 300) {
  if (!header || !secret) return false;
  let t = null;
  const v1s = [];
  for (const part of header.split(',')) {
    const [k, v] = part.split('=', 2);
    if (k === 't') t = v;
    else if (k === 'v1') v1s.push(v);
  }
  if (!t || v1s.length === 0) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > toleranceSec) return false;

  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(`${t}.${rawBody}`));
  const expected = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');

  // Constant-time-ish compare against each candidate signature.
  return v1s.some((v1) => {
    if (v1.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < expected.length; i++) diff |= v1.charCodeAt(i) ^ expected.charCodeAt(i);
    return diff === 0;
  });
}

// Upsert entitlement fields (on_conflict=user_id ⇒ idempotent; merge-duplicates
// updates ONLY the provided columns, so a Self-Report grant never touches tier).
async function grantEntitlement(env, userId, fields) {
  const res = await fetch(`${env.SUPABASE_URL}/rest/v1/entitlements?on_conflict=user_id`, {
    method: 'POST',
    headers: {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=representation',
    },
    body: JSON.stringify([{
      user_id: userId,
      ...fields,
      updated_at: new Date().toISOString(),
    }]),
  });
  if (!res.ok) throw new Error(`supabase upsert failed: ${res.status} ${await res.text()}`);
  return res.json();
}

// ── Product routing ──────────────────────────────────────────────────────────
// The owner uses Stripe Payment Links (no API integration). This Worker runs
// without a Stripe API key, so products are routed by amount (cents). Routing
// keys on amount_subtotal (the PRE-DISCOUNT price) so promotion codes — incl.
// the 100%-off testing coupon — still identify the product; amount_total is
// the fallback for events without a subtotal.
// ⚠ If a price changes in Stripe, change it here IN THE SAME DEPLOY.
// Founding buyers before 2026-10-22 hold tier 'advisor' for life and are never
// touched: `tier` is raised by raiseTier and never written by a grant. From the
// S5 A ruling a new pass is Seeker for life plus 12 months of Advisor
// (src/infra/entitlement.js reads advisor_until). The 12 months count from the
// event's own time, so a resent event writes the same date again.
const YEAR_MS = 365 * 24 * 60 * 60 * 1000;
const PRODUCTS = {
  900: { name: 'founding-pass', raise: 'seeker', fields: (at) => ({ has_founding: true, advisor_until: new Date(at + YEAR_MS).toISOString() }) }, // $9.00
  699: { name: 'self-report',   fields: () => ({ has_self_report: true }) },                                                                        // $6.99
};

// The amount a one-time product is routed by, in US cents, or null when the
// checkout was not priced in dollars (S-6). The prices above are dollar prices:
// 900 yen is not a Founding Pass. Where Stripe converted the price for the
// buyer (Adaptive Pricing) it sends the original dollar amounts in
// `currency_conversion`, and those are used.
function usdCentsOf(session) {
  const cur = (session.currency || 'usd').toLowerCase();
  if (cur === 'usd') return session.amount_subtotal ?? session.amount_total;
  const conv = session.currency_conversion;
  if (conv && (conv.source_currency || '').toLowerCase() === 'usd') return conv.amount_subtotal ?? conv.amount_total ?? null;
  return null;
}

// Subscriptions (S6 A). Routed by the recurring price (PLANS); a `plan`
// metadata key (seeker|advisor) on the Payment Link or the subscription wins
// when present, but is optional.
// ⚠ Same rule as PRODUCTS: a price change in Stripe ships with this table.
const PLANS = {
  999: 'seeker', 5999: 'seeker',     // $9.99/mo · $59.99/yr
  1999: 'advisor', 11999: 'advisor', // $19.99/mo · $119.99/yr
};
const planOf = (obj) => {
  const meta = obj?.metadata?.plan;
  if (meta === 'seeker' || meta === 'advisor') return meta;
  const price = obj?.items?.data?.[0]?.price;
  return PLANS[price?.unit_amount ?? obj?.amount_subtotal] || null;
};

const sbHeaders = (env) => ({
  apikey: env.SUPABASE_SERVICE_ROLE_KEY,
  Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
  'Content-Type': 'application/json',
  Prefer: 'return=representation',
});

// Raise the lifetime base tier to `to`, and only raise it (S-8): the row is
// matched only while it sits BELOW `to`, so an Advisor is never written down to
// Seeker by a resent or repeated Founding event.
const TIER_ORDER = ['free', 'seeker', 'advisor'];
async function raiseTier(env, userId, to) {
  const below = TIER_ORDER.slice(0, TIER_ORDER.indexOf(to));
  if (!below.length) return;
  const res = await fetch(`${env.SUPABASE_URL}/rest/v1/entitlements?user_id=eq.${encodeURIComponent(userId)}&tier=in.(${below.join(',')})`, {
    method: 'PATCH', headers: sbHeaders(env),
    body: JSON.stringify({ tier: to, updated_at: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`supabase tier raise failed: ${res.status} ${await res.text()}`);
}

// Apply a subscription's state to the row that holds this Stripe customer,
// unless a newer event has already been applied (S-4). Stripe does not promise
// order, and this handler's own 500 makes Stripe send an event again later: a
// late `updated` snapshot must not switch a canceled subscription back on.
// `at` is the event's own time (event.created, seconds). The row is matched
// when it has no event time yet, or an older one. An event of the very same
// second is applied too, except over a cancellation, which stays.
// Returns 'applied', 'stale' (the row exists and is newer) or 'unlinked' (no
// row holds this customer yet).
async function applySubscription(env, customerId, fields, at, ended) {
  const iso = new Date(at * 1000).toISOString();
  const newer = ended
    ? `(sub_event_at.is.null,sub_event_at.lte.${iso})`
    : `(sub_event_at.is.null,sub_event_at.lt.${iso},and(sub_event_at.eq.${iso},sub_status.neq.canceled))`;
  const base = `${env.SUPABASE_URL}/rest/v1/entitlements?stripe_customer_id=eq.${encodeURIComponent(customerId)}`;
  const res = await fetch(`${base}&or=${encodeURIComponent(newer)}`, {
    method: 'PATCH', headers: sbHeaders(env),
    body: JSON.stringify({ ...fields, sub_event_at: iso, updated_at: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`supabase update failed: ${res.status} ${await res.text()}`);
  if ((await res.json()).length) return 'applied';
  const seen = await fetch(`${base}&select=user_id`, { headers: sbHeaders(env) });
  if (!seen.ok) throw new Error(`supabase read failed: ${seen.status} ${await seen.text()}`);
  return (await seen.json()).length ? 'stale' : 'unlinked';
}

const SUB_EVENTS = new Set(['customer.subscription.created', 'customer.subscription.updated', 'customer.subscription.deleted']);
// A delayed payment method (a bank debit, a voucher) completes checkout unpaid
// and settles later with its own event (S-7).
const CHECKOUT_EVENTS = new Set(['checkout.session.completed', 'checkout.session.async_payment_succeeded']);

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') {
      return new Response('elementum-stripe-webhook: POST only', { status: 405 });
    }

    const rawBody = await request.text();
    const ok = await verifyStripeSignature(
      rawBody, request.headers.get('stripe-signature'), env.STRIPE_WEBHOOK_SECRET
    );
    if (!ok) return new Response('invalid signature', { status: 400 });

    let event;
    try { event = JSON.parse(rawBody); } catch { return new Response('bad payload', { status: 400 }); }
    const eventAt = Number(event.created) || Math.floor(Date.now() / 1000);

    if (CHECKOUT_EVENTS.has(event.type)) {
      const session = event.data?.object || {};
      const userId = session.client_reference_id;
      // 'no_payment_required' = a zero-total checkout (100%-off promotion
      // code) — legitimate and complete; Stripe never marks those 'paid'.
      const settled = session.payment_status === 'paid' || session.payment_status === 'no_payment_required';
      if (userId && session.mode === 'subscription') {
        // A subscription checkout (a trial completes with nothing paid yet).
        // A yearly trial checks out at $0, so the plan may be unknown here; the
        // customer link is stored either way and customer.subscription.created
        // sets the plan from its price.
        const plan = planOf(session);
        try {
          // The customer link is written only here and only when Stripe sends one:
          // the subscription events find the row by it, so nothing may blank it.
          if (session.customer) await grantEntitlement(env, userId, { stripe_customer_id: session.customer });
          // The plan goes through the same ordering guard as the subscription
          // events, so a checkout event that arrives late cannot undo them.
          const applied = plan && session.customer
            ? await applySubscription(env, session.customer, { sub_tier: plan, sub_status: session.payment_status === 'paid' ? 'active' : 'trialing' }, eventAt, false)
            : 'left to the subscription event';
          console.log(`subscription checkout: user=${userId} plan=${plan || 'from the subscription event'} ${applied} session=${session.id}`);
        } catch (err) {
          console.error(String(err));
          return new Response('entitlement write failed', { status: 500 });
        }
      } else if (settled && userId) {
        const cents = usdCentsOf(session);
        const product = PRODUCTS[cents];
        if (!product) {
          // Unknown amount — a price changed in Stripe without updating PRODUCTS,
          // a checkout priced in another currency, or an unexpected checkout. Log
          // loudly for manual grant; ack so Stripe doesn't retry forever (the data
          // is safe in the Stripe dashboard).
          console.error(`UNKNOWN AMOUNT currency=${session.currency} subtotal=${session.amount_subtotal} total=${session.amount_total} user=${userId} session=${session.id} — grant manually + update PRODUCTS`);
          return new Response('received (unknown product — logged)', { status: 200 });
        }
        try {
          // No stripe_customer_id here: a one-time checkout carries no customer (or a
          // new one), and writing it would cut a subscriber's row off from their
          // renewal and cancellation events (review 2026-12-04, S1).
          await grantEntitlement(env, userId, product.fields(eventAt * 1000));
          if (product.raise) await raiseTier(env, userId, product.raise);
          console.log(`${product.name} granted: user=${userId} session=${session.id}`);
        } catch (err) {
          // 500 → Stripe retries with backoff; nothing is lost.
          console.error(String(err));
          return new Response('entitlement write failed', { status: 500 });
        }
      } else if (userId) {
        // Checkout is complete and the money is not in yet (a delayed method).
        // Nothing is granted now. checkout.session.async_payment_succeeded grants it.
        console.log(`checkout awaiting payment: user=${userId} status=${session.payment_status} session=${session.id}`);
      } else {
        // Paid but no user id = a checkout that bypassed the app's account gate
        // (e.g. the bare Payment Link opened directly). Log for manual backfill.
        // The buyer's email is in the Stripe dashboard under this session id.
        console.warn(`checkout completed without client_reference_id: session=${session.id}`);
      }
    }

    if (SUB_EVENTS.has(event.type)) {
      // Renewals, plan changes, failed cards and cancellations (the Customer
      // Portal and dunning both end here).
      const sub = event.data?.object || {};
      const ended = event.type === 'customer.subscription.deleted';
      const plan = planOf(sub);
      const fields = { sub_status: ended ? 'canceled' : sub.status };
      if (plan) fields.sub_tier = plan;
      try {
        const outcome = sub.customer ? await applySubscription(env, sub.customer, fields, eventAt, ended) : 'unlinked';
        if (outcome === 'unlinked') {
          // A fresh event usually beat its own checkout.session.completed: ask
          // Stripe to retry. Past an hour (or a cancellation) the customer never
          // came through the app: log for manual backfill and acknowledge.
          const fresh = Date.now() / 1000 - eventAt < 3600;
          console.warn(`${event.type}: no entitlement row for customer=${sub.customer}${fresh && !ended ? ' yet — Stripe will retry' : ' — backfill by hand'}`);
          if (fresh && !ended) return new Response('customer not linked yet', { status: 500 });
          return new Response('received (customer not linked — logged)', { status: 200 });
        }
        if (outcome === 'stale') {
          console.log(`${event.type}: customer=${sub.customer} older than the state already applied, ignored`);
          return new Response('received (older event — ignored)', { status: 200 });
        }
        console.log(`${event.type}: customer=${sub.customer} status=${fields.sub_status} plan=${plan || 'unchanged'}`);
      } catch (err) {
        console.error(String(err));
        return new Response('entitlement write failed', { status: 500 });
      }
    }

    // Acknowledge everything else so Stripe doesn't retry irrelevant events.
    return new Response('received', { status: 200 });
  },
};
