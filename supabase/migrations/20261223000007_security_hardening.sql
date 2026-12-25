-- ---------------------------------------------------------------------------
-- Security hardening pass (companion to the API fixes in _lib/*.ts).
--
-- 1. Refund amounts can never be negative.
-- 2. One review per signed-in customer per product (closes the double-submit
--    race; guests are still moderated through the pending queue).
-- 3. Internal staff notes on orders live in their own column, so customer
--    facing views (lookup, history, payment verify) never expose them.
-- 4. SECURITY DEFINER functions get an empty search_path -- every table and
--    helper they touch is already schema-qualified, so no temporary/public
--    object can shadow them.
-- 5. New objects in public are only granted to service_role by default; the
--    gateway is the only DB consumer (anon/authenticated have no access).
-- ---------------------------------------------------------------------------

-- 1. Non-negative refunds
alter table public.returns
  drop constraint if exists returns_refund_amount_check;
alter table public.returns
  add constraint returns_refund_amount_check
  check (refund_amount is null or refund_amount >= 0);

-- 2. One review per user per product (signed-in reviews only)
create unique index if not exists reviews_one_per_user
  on public.reviews (product_id, user_id)
  where user_id is not null;

-- 3. Separate internal admin notes on orders
alter table public.orders
  add column if not exists admin_notes text not null default '';

-- 4. Empty search_path on every SECURITY DEFINER function in public
do $$
declare
  fn record;
begin
  for fn in
    select p.proname, pg_get_function_identity_arguments(p.oid) as args
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prosecdef
  loop
    execute format('alter function public.%I(%s) set search_path = ''''', fn.proname, fn.args);
  end loop;
end $$;

-- 5. Fail-closed default privileges for future objects
alter default privileges in schema public grant all on tables to service_role;
alter default privileges in schema public grant all on sequences to service_role;
alter default privileges in schema public grant execute on functions to service_role;
