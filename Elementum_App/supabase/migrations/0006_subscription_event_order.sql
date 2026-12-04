-- ─────────────────────────────────────────────────────────────────────────────
-- 0006_subscription_event_order.sql — the time of the last subscription event
-- applied to a row (PAY-2, owner A 2026-12-04; review finding S-4).
-- Run once in the Supabase SQL editor BEFORE deploying the stripe-webhook worker
-- that writes and reads this column. Safe to run again.
-- ─────────────────────────────────────────────────────────────────────────────
-- sub_event_at  the `created` time of the newest Stripe subscription event the
--               webhook has applied to this row. Stripe does not promise order
--               and sends an event again after a failed delivery. The webhook
--               writes a subscription state only when the event is not older
--               than this time, so a late "active" snapshot cannot switch a
--               canceled subscription back on.
-- Rows written before this migration hold null, which every event is newer than.
-- ─────────────────────────────────────────────────────────────────────────────

alter table public.entitlements
  add column if not exists sub_event_at timestamptz;
