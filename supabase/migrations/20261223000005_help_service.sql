-- Help & customer-service data: managed content for the static site's help
-- pages (shipping & returns, care & repair, terms, privacy), repair requests
-- opened from the Care & repair page, and image credit records.

-- ---------------------------------------------------------------------------
-- Site pages (content for the static help / policy pages)
-- ---------------------------------------------------------------------------
create table if not exists public.site_pages (
  slug text primary key check (slug ~ '^[a-z0-9-]+$' and length(slug) between 2 and 80),
  title text not null,
  description text not null default '',
  eyebrow text not null default '',
  heading text not null,
  intro text not null default '',
  note text not null default '',
  link_label text not null default '',
  link_href text not null default '',
  blocks jsonb not null default '[]'::jsonb,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (jsonb_typeof(blocks) = 'array')
);
create index if not exists site_pages_sort_idx on public.site_pages (sort_order, slug);

-- ---------------------------------------------------------------------------
-- Repair requests (Care & repair page: "Ask about a repair")
-- ---------------------------------------------------------------------------
create sequence if not exists public.repair_no_seq start 1;

create table if not exists public.repair_requests (
  id uuid primary key default gen_random_uuid(),
  repair_no text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text,
  phone text,
  order_no text,
  product_id text references public.products(id) on update cascade on delete set null,
  craft text not null default 'other'
    check (craft in ('pashmina', 'carpet', 'papier-mache', 'walnut', 'other')),
  item text not null,
  issue text not null,
  details text not null default '',
  photo_urls jsonb not null default '[]'::jsonb,
  status text not null default 'requested'
    check (status in ('requested', 'reviewing', 'quoted', 'approved', 'in_progress', 'completed', 'declined', 'cancelled')),
  admin_note text not null default '',
  quote_amount numeric(12, 2) check (quote_amount is null or quote_amount >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  resolved_at timestamptz,
  check (email is not null or phone is not null),
  check (jsonb_typeof(photo_urls) = 'array')
);
create index if not exists repair_requests_status_idx on public.repair_requests (status);
create index if not exists repair_requests_email_idx on public.repair_requests (lower(email));
create index if not exists repair_requests_user_idx on public.repair_requests (user_id);
create index if not exists repair_requests_created_idx on public.repair_requests (created_at desc);

-- ---------------------------------------------------------------------------
-- Image credits (the /credits page records)
-- ---------------------------------------------------------------------------
create table if not exists public.image_credits (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  creator text not null default '',
  date text not null default '',
  license text not null default '',
  license_code text not null default '',
  license_url text not null default '',
  source_url text not null default '',
  via text not null default '',
  original_file text not null default '',
  original_url text not null default '',
  thumb_url text not null default '',
  credit text not null default '',
  credit_required boolean not null default false,
  notes jsonb not null default '[]'::jsonb,
  is_visible boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (jsonb_typeof(notes) = 'array')
);
create index if not exists image_credits_order_idx on public.image_credits (sort_order, created_at);

-- ---------------------------------------------------------------------------
-- Repair number generator: REP-YYMMDD-0001 (mirrors next_return_no).
-- ---------------------------------------------------------------------------
create or replace function public.next_repair_no()
returns text
language sql
volatile
security definer
set search_path = public
as $$
  select 'REP-' || to_char(now(), 'YYMMDD') || '-' || lpad(nextval('public.repair_no_seq')::text, 4, '0');
$$;

revoke execute on function public.next_repair_no() from public, anon, authenticated;
grant execute on function public.next_repair_no() to service_role;

-- ---------------------------------------------------------------------------
-- updated_at triggers + RLS + grants for the new tables
-- ---------------------------------------------------------------------------
do $$
declare
  t text;
begin
  foreach t in array array['site_pages', 'repair_requests', 'image_credits'] loop
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format(
      'create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      t
    );
    execute format('alter table public.%I enable row level security', t);
  end loop;
end;
$$;

revoke all on table public.site_pages, public.repair_requests, public.image_credits from anon, authenticated;
revoke all on sequence public.repair_no_seq from anon, authenticated;
grant all on table public.site_pages, public.repair_requests, public.image_credits to service_role;
grant usage, select on sequence public.repair_no_seq to service_role;
