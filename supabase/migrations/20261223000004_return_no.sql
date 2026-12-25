-- Return number generator: RET-YYMMDD-0001 (mirrors next_order_no). Used by
-- the API gateway when a customer opens a return request.
create or replace function public.next_return_no()
returns text
language sql
volatile
security definer
set search_path = public
as $$
  select 'RET-' || to_char(now(), 'YYMMDD') || '-' || lpad(nextval('public.return_no_seq')::text, 4, '0');
$$;

revoke execute on function public.next_return_no() from public, anon, authenticated;
grant execute on function public.next_return_no() to service_role;
