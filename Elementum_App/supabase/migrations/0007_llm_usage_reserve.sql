-- ─────────────────────────────────────────────────────────────────────────────
-- 0007_llm_usage_reserve.sql: the AI Consultant counts a message BEFORE the
-- model is called (owner ruling LLM-1 A, 2026-12-04, DEV_03 S5, INF_01 §4.3).
-- Run once in the Supabase SQL editor BEFORE deploying the llm worker that
-- calls these functions. Safe to run again (create or replace).
-- ─────────────────────────────────────────────────────────────────────────────
-- Why: the worker used to read llm_usage, decide, call the model, and write the
-- count after the reply. Parallel requests all read the same count and all
-- passed, an aborted request was never written, and a failed read let everyone
-- through. The decision and the count are now one database step.
--
-- llm_usage_reserve     decides and counts in one call. It refuses with reason
--                       'cap' when the caller has used today's messages, and
--                       with reason 'budget' when the month's recorded spend of
--                       ALL users has reached the budget. Otherwise it adds one
--                       message to the caller's row for the day, together with
--                       a token hold (the worker's estimate of one message), so
--                       a request that is aborted and never settled still
--                       counts toward the budget. Returns
--                       { allowed, reason, msgs, spend_usd }.
-- llm_usage_add_tokens  adds a signed token difference to the caller's row in
--                       one UPDATE. The worker calls it after a reply with
--                       (real tokens minus the hold). Returns false when the
--                       row does not exist.
--
-- Units are the ones 0003 and the worker already use: msgs is a count, the
-- token columns are tokens, the budget is US dollars, the prices are US dollars
-- per million tokens. The prices and the hold are parameters so that their one
-- home stays workers/llm/index.js (DEV_03 A2).
--
-- Access: service role only. The functions run as their owner (security
-- definer) with an empty search_path, so every name below is schema-qualified.
-- Supabase grants execute on new public functions to anon and authenticated by
-- default, which would let any signed-in user call them through /rest/v1/rpc,
-- so those grants are revoked by name at the end.
-- ─────────────────────────────────────────────────────────────────────────────

create or replace function public.llm_usage_reserve(
  p_user_id            uuid,
  p_day                date,
  p_daily_cap          integer,
  p_monthly_budget_usd numeric,
  p_price_in_per_mtok  numeric,
  p_price_out_per_mtok numeric,
  p_hold_tokens_in     bigint,
  p_hold_tokens_out    bigint
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_month_start date := date_trunc('month', p_day)::date;
  v_msgs        integer;
  v_spend_usd   numeric;
begin
  -- A missing argument must never read as "no limit".
  if p_user_id is null or p_day is null or p_daily_cap is null
     or p_monthly_budget_usd is null or p_price_in_per_mtok is null
     or p_price_out_per_mtok is null or p_hold_tokens_in is null
     or p_hold_tokens_out is null
     or p_hold_tokens_in < 0 or p_hold_tokens_out < 0 then
    raise exception 'llm_usage_reserve: every argument is required';
  end if;

  -- Cap first, as the worker has always answered (429 before 503). This read
  -- only picks the reason and covers a cap of zero. The exact enforcement is
  -- the guarded upsert below.
  select u.msgs into v_msgs
    from public.llm_usage u
   where u.user_id = p_user_id and u.day = p_day;
  if coalesce(v_msgs, 0) >= p_daily_cap then
    return jsonb_build_object('allowed', false, 'reason', 'cap',
                              'msgs', coalesce(v_msgs, 0));
  end if;

  -- The month's spend, summed here and not in the worker (no row limit can
  -- truncate it). It includes the holds of requests still in flight that have
  -- committed. Requests reserving at the same instant do not see each other, so
  -- the budget can be passed by at most one message per such request.
  select (coalesce(sum(u.tokens_in), 0)  * p_price_in_per_mtok
        + coalesce(sum(u.tokens_out), 0) * p_price_out_per_mtok) / 1000000.0
    into v_spend_usd
    from public.llm_usage u
   where u.day >= v_month_start
     and u.day <  (v_month_start + interval '1 month')::date;
  if v_spend_usd >= p_monthly_budget_usd then
    return jsonb_build_object('allowed', false, 'reason', 'budget',
                              'spend_usd', round(v_spend_usd, 4));
  end if;

  -- The exact step. Concurrent calls for the same user and day queue on the
  -- row lock, and each one tests msgs < cap against the row as the previous
  -- call left it, so the count can never pass the cap.
  insert into public.llm_usage as u (user_id, day, msgs, tokens_in, tokens_out)
  values (p_user_id, p_day, 1, p_hold_tokens_in, p_hold_tokens_out)
  on conflict (user_id, day) do update
     set msgs       = u.msgs + 1,
         tokens_in  = u.tokens_in  + excluded.tokens_in,
         tokens_out = u.tokens_out + excluded.tokens_out
   where u.msgs < p_daily_cap
  returning u.msgs into v_msgs;

  if not found then
    return jsonb_build_object('allowed', false, 'reason', 'cap');
  end if;
  return jsonb_build_object('allowed', true, 'reason', null, 'msgs', v_msgs,
                            'spend_usd', round(v_spend_usd, 4));
end;
$$;

create or replace function public.llm_usage_add_tokens(
  p_user_id    uuid,
  p_day        date,
  p_tokens_in  bigint,
  p_tokens_out bigint
) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_user_id is null or p_day is null
     or p_tokens_in is null or p_tokens_out is null then
    raise exception 'llm_usage_add_tokens: every argument is required';
  end if;

  -- One UPDATE, so parallel replies add up instead of overwriting each other.
  -- The difference may be negative (a reply cheaper than its hold). The floor
  -- at zero keeps a wrong difference from turning the month's sum negative.
  update public.llm_usage u
     set tokens_in  = greatest(0, u.tokens_in  + p_tokens_in),
         tokens_out = greatest(0, u.tokens_out + p_tokens_out)
   where u.user_id = p_user_id and u.day = p_day;
  return found;
end;
$$;

-- Worker only (service role). No client may reserve or settle usage.
revoke all on function public.llm_usage_reserve(uuid, date, integer, numeric, numeric, numeric, bigint, bigint)
  from public, anon, authenticated;
revoke all on function public.llm_usage_add_tokens(uuid, date, bigint, bigint)
  from public, anon, authenticated;
grant execute on function public.llm_usage_reserve(uuid, date, integer, numeric, numeric, numeric, bigint, bigint)
  to service_role;
grant execute on function public.llm_usage_add_tokens(uuid, date, bigint, bigint)
  to service_role;

-- PostgREST serves /rest/v1/rpc from a cached schema. Ask it to reload so the
-- two functions are callable as soon as this has run.
notify pgrst, 'reload schema';
