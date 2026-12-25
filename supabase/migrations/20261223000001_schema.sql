-- Kashmir Emporium backend schema (Supabase / PostgreSQL).
--
-- Every table in this schema is reached through the `api` Edge Function using
-- the service-role key. Row Level Security is enabled on every table and no
-- policies are created, so the anon/authenticated keys cannot read or write
-- any of these tables directly. Customer auth is handled by Supabase Auth
-- (auth.users) and the gateway.

-- ---------------------------------------------------------------------------
-- Accounts / profiles
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null default '',
  full_name text not null default '',
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin', 'superadmin')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Catalogue
-- ---------------------------------------------------------------------------
create table if not exists public.categories (
  slug text primary key check (slug ~ '^[a-z0-9-]+$'),
  label text not null,
  title text not null default '',
  lede text not null default '',
  filters jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id text primary key check (id ~ '^[a-z0-9-]+$'),
  name text not null,
  short_name text not null default '',
  category text not null references public.categories(slug) on update cascade,
  craft text not null default '',
  price numeric(12, 2) check (price is null or price >= 0),
  image jsonb not null default '{}'::jsonb,
  gallery jsonb not null default '[]'::jsonb,
  meta text not null default '',
  badge text not null default '',
  featured boolean not null default false,
  description text not null default '',
  details jsonb not null default '[]'::jsonb,
  variants jsonb not null default '[]'::jsonb,
  lead text not null default '',
  position integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists products_category_idx on public.products (category);
create index if not exists products_position_idx on public.products (position);

create table if not exists public.collections (
  slug text primary key check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  description text not null default '',
  badge text not null default '',
  hero_image jsonb,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.collection_products (
  collection_slug text not null references public.collections(slug) on update cascade on delete cascade,
  product_id text not null references public.products(id) on update cascade on delete cascade,
  sort_order integer not null default 0,
  primary key (collection_slug, product_id)
);
create index if not exists collection_products_product_idx on public.collection_products (product_id);

-- ---------------------------------------------------------------------------
-- Inventory: a row exists only for tracked product/variant combinations.
-- Products/variants without a row are treated as unlimited (not tracked).
-- ---------------------------------------------------------------------------
create table if not exists public.inventory (
  product_id text not null references public.products(id) on update cascade on delete cascade,
  variant text not null default '',
  stock integer not null default 0 check (stock >= 0),
  low_stock_threshold integer not null default 3 check (low_stock_threshold >= 0),
  updated_at timestamptz not null default now(),
  primary key (product_id, variant)
);

-- ---------------------------------------------------------------------------
-- Coupons
-- ---------------------------------------------------------------------------
create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code = upper(code) and length(code) between 2 and 40),
  description text not null default '',
  discount_type text not null check (discount_type in ('percent', 'fixed')),
  discount_value numeric(12, 2) not null check (discount_value > 0),
  min_order numeric(12, 2) not null default 0 check (min_order >= 0),
  max_discount numeric(12, 2) check (max_discount is null or max_discount > 0),
  starts_at timestamptz,
  expires_at timestamptz,
  usage_limit integer check (usage_limit is null or usage_limit > 0),
  per_user_limit integer check (per_user_limit is null or per_user_limit > 0),
  used_count integer not null default 0 check (used_count >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (expires_at is null or starts_at is null or expires_at > starts_at)
);

-- ---------------------------------------------------------------------------
-- Orders
-- ---------------------------------------------------------------------------
create sequence if not exists public.order_no_seq start 1;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_no text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  email text not null,
  phone text not null,
  address jsonb not null default '{}'::jsonb,
  subtotal numeric(12, 2) not null check (subtotal >= 0),
  discount numeric(12, 2) not null default 0 check (discount >= 0),
  shipping numeric(12, 2) not null default 0 check (shipping >= 0),
  total numeric(12, 2) not null check (total >= 0),
  currency text not null default 'INR',
  coupon_code text,
  payment_method text not null check (payment_method in ('upi', 'bank_transfer', 'razorpay')),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'pending_verification', 'paid', 'failed', 'refunded', 'partially_refunded', 'cancelled')),
  status text not null default 'placed'
    check (status in ('placed', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled', 'returned')),
  notes text not null default '',
  placed_at timestamptz not null default now(),
  delivered_at timestamptz,
  cancelled_at timestamptz,
  updated_at timestamptz not null default now()
);
create index if not exists orders_email_idx on public.orders (lower(email));
create index if not exists orders_user_idx on public.orders (user_id);
create index if not exists orders_status_idx on public.orders (status);
create index if not exists orders_payment_status_idx on public.orders (payment_status);
create index if not exists orders_placed_at_idx on public.orders (placed_at desc);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null,
  name text not null,
  variant text not null default '',
  qty integer not null check (qty > 0),
  unit_price numeric(12, 2) not null check (unit_price >= 0),
  line_total numeric(12, 2) not null check (line_total >= 0),
  image jsonb,
  created_at timestamptz not null default now()
);
create index if not exists order_items_order_idx on public.order_items (order_id);
create index if not exists order_items_product_idx on public.order_items (product_id);

-- ---------------------------------------------------------------------------
-- Payments (Razorpay online, UPI / bank transfer with manual verification).
-- Cash on delivery is intentionally not a supported provider.
-- ---------------------------------------------------------------------------
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  provider text not null check (provider in ('razorpay', 'upi', 'bank_transfer', 'manual')),
  amount numeric(12, 2) not null check (amount >= 0),
  status text not null default 'pending'
    check (status in ('pending', 'created', 'authorized', 'captured', 'pending_verification', 'verified', 'failed', 'refunded', 'partially_refunded', 'cancelled')),
  razorpay_order_id text,
  razorpay_payment_id text,
  razorpay_signature text,
  upi_id text,
  utr text,
  bank_reference text,
  proof_url text,
  notes text not null default '',
  verified_by uuid references auth.users(id) on delete set null,
  verified_at timestamptz,
  raw jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists payments_order_idx on public.payments (order_id);
create index if not exists payments_razorpay_order_idx on public.payments (razorpay_order_id);
create index if not exists payments_razorpay_payment_idx on public.payments (razorpay_payment_id);
create index if not exists payments_status_idx on public.payments (status);

-- ---------------------------------------------------------------------------
-- Shipping / tracking (one shipment per order)
-- ---------------------------------------------------------------------------
create table if not exists public.shipments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders(id) on delete cascade,
  carrier text not null default '',
  tracking_number text not null default '',
  tracking_url text not null default '',
  status text not null default 'pending'
    check (status in ('pending', 'ready', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'rto', 'lost')),
  shipped_at timestamptz,
  delivered_at timestamptz,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Returns & refunds
-- ---------------------------------------------------------------------------
create sequence if not exists public.return_no_seq start 1;

create table if not exists public.returns (
  id uuid primary key default gen_random_uuid(),
  return_no text not null unique,
  order_id uuid not null references public.orders(id) on delete cascade,
  order_item_id uuid references public.order_items(id) on delete set null,
  user_id uuid references auth.users(id) on delete set null,
  email text not null,
  reason text not null,
  details text not null default '',
  status text not null default 'requested'
    check (status in ('requested', 'approved', 'rejected', 'received', 'refunded', 'cancelled')),
  admin_note text not null default '',
  refund_amount numeric(12, 2),
  refund_reference text,
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  updated_at timestamptz not null default now()
);
create index if not exists returns_order_idx on public.returns (order_id);
create index if not exists returns_status_idx on public.returns (status);

-- ---------------------------------------------------------------------------
-- Reviews & ratings
-- ---------------------------------------------------------------------------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  author_name text not null,
  rating integer not null check (rating between 1 and 5),
  title text not null default '',
  body text not null default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists reviews_product_idx on public.reviews (product_id, status);
create index if not exists reviews_status_idx on public.reviews (status);

-- ---------------------------------------------------------------------------
-- Contact messages
-- ---------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  subject text not null default '',
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'spam', 'closed')),
  admin_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (email is not null or phone is not null)
);
create index if not exists contact_messages_status_idx on public.contact_messages (status);
create index if not exists contact_messages_email_idx on public.contact_messages (email);

-- ---------------------------------------------------------------------------
-- FAQs
-- ---------------------------------------------------------------------------
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  category text not null default 'General',
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists faqs_sort_idx on public.faqs (sort_order);

-- ---------------------------------------------------------------------------
-- Notifications (transactional email outbox; sent with Resend when configured)
-- ---------------------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  channel text not null default 'email' check (channel in ('email')),
  to_email text not null,
  subject text not null,
  body text not null,
  template text not null default '',
  status text not null default 'queued' check (status in ('queued', 'sent', 'failed', 'skipped')),
  provider text,
  provider_id text,
  error text,
  attempts integer not null default 0,
  order_id uuid references public.orders(id) on delete set null,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);
create index if not exists notifications_status_idx on public.notifications (status);
create index if not exists notifications_order_idx on public.notifications (order_id);

-- ---------------------------------------------------------------------------
-- Settings (plain JSON documents editable by admins through the API)
-- ---------------------------------------------------------------------------
create table if not exists public.settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

insert into public.settings (key, value) values
  ('payment_methods', '{
     "cod": {"enabled": false, "message": "Cash on delivery is currently unavailable."},
     "upi": {"enabled": false, "payee_name": "Kashmir Emporium", "upi_id": ""},
     "bank_transfer": {"enabled": false, "account_name": "Kashmir Emporium", "account_number": "", "ifsc": "", "bank_name": "", "branch": ""},
     "razorpay": {"enabled": true}
   }'::jsonb),
  ('shipping', '{"flat": 0, "free_from": 0}'::jsonb),
  ('store', '{
     "name": "Kashmir Emporium",
     "phone": "+91 98401 68196",
     "whatsapp": "+919840168196",
     "email": "shibiramarts@hotmail.com",
     "address": "F 110 & F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002",
     "hours": "Daily, 9:30am-9:00pm",
     "instagram": "https://www.instagram.com/kashmir_emporium_chennai/"
   }'::jsonb)
on conflict (key) do nothing;

-- ---------------------------------------------------------------------------
-- Storage bucket for product images uploaded through POST /upload
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'products', 'products', true, 6291456,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- ---------------------------------------------------------------------------
-- Row Level Security: enabled everywhere, no public policies. The service
-- role used by the Edge Function bypasses RLS; everybody else is denied.
-- ---------------------------------------------------------------------------
alter table public.profiles            enable row level security;
alter table public.categories          enable row level security;
alter table public.products            enable row level security;
alter table public.collections         enable row level security;
alter table public.collection_products enable row level security;
alter table public.inventory           enable row level security;
alter table public.coupons             enable row level security;
alter table public.orders              enable row level security;
alter table public.order_items         enable row level security;
alter table public.payments            enable row level security;
alter table public.shipments           enable row level security;
alter table public.returns             enable row level security;
alter table public.reviews             enable row level security;
alter table public.contact_messages    enable row level security;
alter table public.faqs                enable row level security;
alter table public.notifications       enable row level security;
alter table public.settings            enable row level security;

-- Defence in depth: anon/authenticated do not even get table privileges.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;
