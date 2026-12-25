-- ---------------------------------------------------------------------------
-- Admin coverage (000009)
--
-- Adds the records the admin dashboard and customer account pages expect but
-- the base schema kept embedded or only in the browser:
--   * product_images / product_variants - queryable children of products,
--     kept in sync with products.image / gallery / variants by a trigger.
--   * carts / cart_items - server-side shopping bags (signed-in or guest token).
--   * wishlists - saved pieces per signed-in customer.
--   * addresses - saved delivery addresses per customer (auto-filled at checkout).
--   * refunds - ledger row for every refund issued against a payment or return.
--   * showrooms - physical store locations (seeded with Spencer Plaza).
--   * stories - journal / editorial posts with draft/published/archived states.
--   * shipping - read-only alias view over shipments.
-- ---------------------------------------------------------------------------

-- ---------------------------------------------------------------------------
-- 1. Product photos and variants (synced from the products jsonb columns)
-- ---------------------------------------------------------------------------
create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on update cascade on delete cascade,
  src text not null check (length(src) between 1 and 1000),
  alt text not null default '',
  sort_order integer not null default 0 check (sort_order >= 0),
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  unique (product_id, src)
);
create index if not exists product_images_product_idx on public.product_images (product_id, sort_order);
create unique index if not exists product_images_one_primary on public.product_images (product_id) where is_primary;

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on update cascade on delete cascade,
  variant text not null check (length(variant) between 1 and 120),
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  unique (product_id, variant)
);
create index if not exists product_variants_product_idx on public.product_variants (product_id, sort_order);

-- Keeps product_images / product_variants in step with the jsonb columns the
-- site bundle writes to products. The main image is always the first photo;
-- any gallery entry with an empty src is skipped and duplicates are dropped.
create or replace function public.sync_product_children()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_gallery jsonb;
  v_variants jsonb;
begin
  v_gallery := case when jsonb_typeof(new.gallery) = 'array' then new.gallery else '[]'::jsonb end;
  if coalesce(new.image->>'src', '') <> '' and not exists (
    select 1 from jsonb_array_elements(v_gallery) e where coalesce(e->>'src', '') = new.image->>'src'
  ) then
    v_gallery := jsonb_build_array(
      jsonb_build_object('src', new.image->>'src', 'alt', coalesce(new.image->>'alt', ''))
    ) || v_gallery;
  end if;

  delete from public.product_images where product_id = new.id;
  with picked as (
    select distinct on (e->>'src')
      e->>'src' as src,
      coalesce(e->>'alt', '') as alt,
      ord
    from jsonb_array_elements(v_gallery) with ordinality as t(e, ord)
    where coalesce(e->>'src', '') <> ''
    order by e->>'src', ord
  )
  insert into public.product_images (product_id, src, alt, sort_order, is_primary)
  select new.id,
    src,
    alt,
    (row_number() over (order by ord))::int - 1,
    row_number() over (order by ord) = 1
  from picked;

  v_variants := case when jsonb_typeof(new.variants) = 'array' then new.variants else '[]'::jsonb end;
  delete from public.product_variants where product_id = new.id;
  with picked as (
    select distinct on (v)
      v,
      ord
    from (
      select btrim(value) as v, ord
      from jsonb_array_elements_text(v_variants) with ordinality as t(value, ord)
    ) s
    where v <> ''
    order by v, ord
  )
  insert into public.product_variants (product_id, variant, sort_order)
  select new.id, v, (row_number() over (order by ord))::int - 1
  from picked;

  return new;
end;
$$;

revoke execute on function public.sync_product_children() from public, anon, authenticated;
grant execute on function public.sync_product_children() to service_role;

drop trigger if exists products_sync_children on public.products;
create trigger products_sync_children
  after insert or update of image, gallery, variants on public.products
  for each row execute function public.sync_product_children();

-- Backfill the existing catalogue (the UPDATE fires the trigger via `of gallery`).
update public.products set gallery = gallery;

-- ---------------------------------------------------------------------------
-- 2. Saved delivery addresses (one default per customer)
-- ---------------------------------------------------------------------------
create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text not null default 'Home' check (length(label) between 1 and 40),
  name text not null check (length(name) between 1 and 120),
  phone text not null check (length(phone) between 6 and 30),
  door text not null default '',
  address text not null check (length(address) between 3 and 300),
  city text not null check (length(city) between 1 and 100),
  state text not null check (length(state) between 1 and 100),
  pincode text not null check (pincode ~ '^[0-9]{6}$'),
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists addresses_user_idx on public.addresses (user_id, created_at);
create unique index if not exists addresses_one_default on public.addresses (user_id) where is_default;

-- ---------------------------------------------------------------------------
-- 3. Server-side carts (signed-in user or guest token) and cart items
-- ---------------------------------------------------------------------------
create table if not exists public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  token text not null unique check (length(token) between 8 and 80),
  status text not null default 'active' check (status in ('active', 'converted', 'abandoned')),
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists carts_user_idx on public.carts (user_id, status);
create unique index if not exists carts_one_active_per_user on public.carts (user_id) where user_id is not null and status = 'active';

create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts(id) on delete cascade,
  product_id text not null references public.products(id) on update cascade on delete cascade,
  variant text not null default '',
  qty integer not null default 1 check (qty between 1 and 99),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (cart_id, product_id, variant)
);
create index if not exists cart_items_cart_idx on public.cart_items (cart_id);
create index if not exists cart_items_product_idx on public.cart_items (product_id);

-- ---------------------------------------------------------------------------
-- 4. Wishlists (saved pieces per signed-in customer)
-- ---------------------------------------------------------------------------
create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null references public.products(id) on update cascade on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);
create index if not exists wishlists_user_idx on public.wishlists (user_id, created_at desc);
create index if not exists wishlists_product_idx on public.wishlists (product_id);

-- ---------------------------------------------------------------------------
-- 5. Refund ledger (written by the payment refund and return refund flows)
-- ---------------------------------------------------------------------------
create sequence if not exists public.refund_no_seq start 1;

create or replace function public.next_refund_no()
returns text
language sql
volatile
security definer
set search_path = ''
as $$
  select 'RF-' || to_char(now(), 'YYMMDD') || '-' || lpad(nextval('public.refund_no_seq')::text, 4, '0');
$$;

revoke execute on function public.next_refund_no() from public, anon, authenticated;
grant execute on function public.next_refund_no() to service_role;

create table if not exists public.refunds (
  id uuid primary key default gen_random_uuid(),
  refund_no text not null unique,
  order_id uuid not null references public.orders(id) on delete cascade,
  payment_id uuid references public.payments(id) on delete set null,
  return_id uuid references public.returns(id) on delete set null,
  amount numeric(12, 2) not null check (amount > 0),
  status text not null default 'processed' check (status in ('pending', 'processed', 'failed')),
  provider text not null default 'manual' check (provider in ('razorpay', 'upi', 'bank_transfer', 'manual', 'cod')),
  reference text not null default '',
  notes text not null default '',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists refunds_order_idx on public.refunds (order_id, created_at desc);
create index if not exists refunds_payment_idx on public.refunds (payment_id);
create index if not exists refunds_return_idx on public.refunds (return_id);

-- ---------------------------------------------------------------------------
-- 6. Showrooms (physical stores) — seeded with the Chennai showroom
-- ---------------------------------------------------------------------------
create table if not exists public.showrooms (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$' and length(slug) between 2 and 80),
  name text not null,
  tagline text not null default '',
  address text not null,
  city text not null default '',
  state text not null default '',
  pincode text not null default '' check (pincode = '' or pincode ~ '^[0-9]{6}$'),
  phone text not null default '',
  whatsapp text not null default '',
  email text not null default '',
  hours text not null default '',
  map_url text not null default '',
  image jsonb,
  is_active boolean not null default true,
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists showrooms_active_idx on public.showrooms (is_active, sort_order);

insert into public.showrooms (slug, name, tagline, address, city, state, pincode, phone, whatsapp, email, hours, sort_order)
values (
  'spencer-plaza',
  'Kashmir Emporium — Spencer Plaza',
  'A family counter for pashmina, carpets and Kashmir crafts',
  'First floor, Spencer Plaza, 769 Anna Salai',
  'Chennai',
  'Tamil Nadu',
  '600002',
  '+91 98401 68196',
  '+919840168196',
  'shibiramarts@hotmail.com',
  'Daily, 9:30am-9:00pm',
  0
)
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------------
-- 7. Stories / journal posts
-- ---------------------------------------------------------------------------
create table if not exists public.stories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$' and length(slug) between 2 and 100),
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  cover_image jsonb,
  author text not null default '',
  tags jsonb not null default '[]'::jsonb check (jsonb_typeof(tags) = 'array'),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  is_featured boolean not null default false,
  published_at timestamptz,
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists stories_status_idx on public.stories (status, published_at desc);
create index if not exists stories_sort_idx on public.stories (sort_order);

-- ---------------------------------------------------------------------------
-- 8. `shipping` alias view (the admin checklist calls shipments "shipping")
-- ---------------------------------------------------------------------------
create or replace view public.shipping with (security_invoker = true) as
select * from public.shipments;

-- ---------------------------------------------------------------------------
-- 9. updated_at triggers, RLS and grants for the new tables
-- ---------------------------------------------------------------------------
do $$
declare
  t text;
begin
  foreach t in array array['addresses', 'carts', 'cart_items', 'refunds', 'showrooms', 'stories'] loop
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format(
      'create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      t
    );
  end loop;
  foreach t in array array['product_images', 'product_variants', 'addresses', 'carts', 'cart_items', 'wishlists', 'refunds', 'showrooms', 'stories'] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end;
$$;

revoke all on table public.product_images, public.product_variants, public.addresses, public.carts,
  public.cart_items, public.wishlists, public.refunds, public.showrooms, public.stories, public.shipping
  from public, anon, authenticated;
revoke all on sequence public.refund_no_seq from public, anon, authenticated;
grant all on table public.product_images, public.product_variants, public.addresses, public.carts,
  public.cart_items, public.wishlists, public.refunds, public.showrooms, public.stories, public.shipping
  to service_role;
grant usage, select on sequence public.refund_no_seq to service_role;
