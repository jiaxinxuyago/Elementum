# The owner's steps after the rulings of 2026-12-04

Nine items were ruled A. The code for each is on `main`. Some need a step only the owner can take: a database migration in the Supabase SQL editor, a worker deploy from the laptop, or a dashboard setting. This page lists them in the order to do them. Each worker deploys with the command in its own `wrangler.jsonc`.

Nothing here changes what a reader sees. Do steps 1 to 3 in one sitting.

## 1 · The Stripe webhook (PAY-1 and PAY-2)

What it fixes: a one-time purchase blanked a subscriber's customer link, so their cancellation never landed. A resent Founding event could lower an early founder to Seeker. A late event could switch a canceled subscription back on. A buyer charged in another currency or by a delayed method paid and got nothing.

1. In the Supabase SQL editor, run `Elementum_App/supabase/migrations/0006_subscription_event_order.sql`. It adds one column and is safe to run twice.
2. From `Elementum_App/`: `npx wrangler deploy --config workers/stripe-webhook/wrangler.jsonc`.
3. In the Stripe dashboard, Developers, Webhooks, the Elementum endpoint: add the event `checkout.session.async_payment_succeeded` to the events it sends.
4. Check it: make one test purchase with the 100%-off coupon on the Self-Report link while signed in. In Supabase the row should show `has_self_report` true and its `stripe_customer_id` unchanged. In the worker's logs (Cloudflare dashboard, the worker, Logs) the line reads `self-report granted`.
5. Repair rows the old version damaged. In the SQL editor:
   ```sql
   select user_id, tier, sub_tier, sub_status, updated_at
   from public.entitlements
   where sub_status is not null and stripe_customer_id is null;
   ```
   Each row returned is a subscriber whose link was blanked. Find the customer in Stripe by the account's email (Supabase, Authentication, the user id), copy the customer id (`cus_...`) and the subscription's real status, then:
   ```sql
   update public.entitlements
   set stripe_customer_id = 'cus_...', sub_status = 'the status in Stripe'
   where user_id = '...';
   ```
   An empty result means no row was damaged.

The order matters: the migration first. The new worker writes the new column and its writes fail without it.

One thing to confirm in Stripe: the worker reads the dollar amount of a price shown in another currency from the checkout's `currency_conversion` field. If Adaptive Pricing is off in the Stripe settings, this never applies. If it is on, make one test purchase from a non-dollar card or region and check the log line.

## 2 · The Consultant's spend caps (LLM-1)

What it fixes: the daily cap and the monthly budget could be passed by parallel or aborted requests, and a failed read let everything through. Now each message is counted in the database before the model is called, and any failure refuses the message.

1. In the Supabase SQL editor, run all of `Elementum_App/supabase/migrations/0007_llm_usage_reserve.sql`. The worker that is live today ignores the new functions, so this step changes nothing by itself.
2. Check it in the SQL editor:
   ```sql
   select proname, prosecdef,
     has_function_privilege('anon', oid, 'execute') anon,
     has_function_privilege('authenticated', oid, 'execute') authed,
     has_function_privilege('service_role', oid, 'execute') svc
   from pg_proc where proname like 'llm_usage_%';
   ```
   Expect two rows, each with `prosecdef` true, anon false, authed false, svc true.
3. From `Elementum_App/`: `npx wrangler deploy --config workers/llm/wrangler.jsonc`.
4. Send one Consultant message in the app as an Advisor. It should stream as before.
5. `select * from llm_usage where day = (now() at time zone 'utc')::date;` Your row's `msgs` is up by 1.

If the worker is deployed before the migration, every message answers "the consultant is momentarily unavailable". Run step 1 and it recovers.

Also set the outer wall, which needs no code: Anthropic console, the workspace of the `elementum-llm` key, Limits, a monthly spend limit (HK-3 suggests at least $150).

Things to know. The daily cap is exact. The monthly budget can be passed by a few cents when many requests land in the same instant. A message the model fails to answer still counts against the day (no refund). A request with a malformed body is refused before it is counted.

## 3 · The push worker (PUSH-1)

What it fixes: anyone could write any address and any size into the subscriptions table and make the worker post to it. Now only the four push services' hosts are accepted, fields are checked and capped, and a row whose keys cannot be used is removed.

1. Before the deploy, look at what is stored. In the SQL editor:
   ```sql
   select split_part(endpoint,'/',3) as host, count(*) from push_subscriptions group by 1 order by 2 desc;
   select utc_hour, count(*) from push_subscriptions group by 1 order by 2 desc;
   ```
   Hosts should be `fcm.googleapis.com`, `updates.push.services.mozilla.com`, `web.push.apple.com` or a name ending in `.notify.windows.com`. A row on any other host gets no push after the deploy and is kept and logged, not deleted. Delete junk hosts by hand. If a real browser's service shows up that is not in the list (for example `jmt17.google.com`), tell the next session: adding it is one line.
2. From `Elementum_App/`: `npx wrangler deploy --config workers/push/wrangler.jsonc`. No migration, no new secret.
3. Check it. This should answer 400 with "endpoint host is not a known push service":
   ```
   curl -s -X POST https://elementum-push.jiaxinxuyago.workers.dev/subscribe -H "Content-Type: application/json" -d '{"subscription":{"endpoint":"https://example.com/x","keys":{"p256dh":"a","auth":"b"}},"utcHour":8}'
   ```
   Then on a real phone turn notifications off and on in Profile. The preview should arrive.

Things to know. The hourly run now sends to at most 40 subscribers an hour, the oldest first, and logs `PUSH CRON OVER LIMIT` when an hour holds more. That limit is sized to the free Workers plan (about 50 outbound requests a run). If the second query above shows an hour near 40, move to Workers Paid and raise the two constants at the top of `workers/push/index.js`. There is still no rate limit on the subscribe endpoint: a script can post well-formed rows on allowed hosts. They are small and are removed when the push service rejects them.

## 4 · dev.elementum.life behind a login (DEV-ACCESS)

What it fixes: the dev site is public and its dev bar unlocks every paid page.

1. Cloudflare dashboard, Zero Trust (free plan, up to 50 users), Access, Applications, Add an application, Self-hosted.
2. Application domain: `dev.elementum.life`. Session duration: one month.
3. Add a policy: Action Allow, Include, Emails, your own address (and anyone else who reviews the dev site).
4. Save. Open dev.elementum.life in a private window: it should ask for the email and send a one-time code.
5. For cloud sessions that look at the dev site: Access, Service Auth, Create Service Token. Add a second policy on the application: Action Service Auth, Include, Service Token, that token. Store the token's id and secret as environment secrets of the cloud environment (`CF_ACCESS_CLIENT_ID`, `CF_ACCESS_CLIENT_SECRET`). A session then sends them as the headers `CF-Access-Client-Id` and `CF-Access-Client-Secret`. Sessions that run the app locally in their own container, as the QA sweeps do, need nothing.

elementum.life is not touched by any of this.

## 5 · Rulings that wait on you

- **ENG6-LIVE** (`PM_04`): the birth instant is built and shows on the dev link only. Read `BIRTH_INSTANT_IMPACT.md` beside this file, check three of its births on a reference site, then rule the release.
