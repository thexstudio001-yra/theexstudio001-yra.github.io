-- Kashmir Emporium backend logic: triggers, atomic order/coupon/stock
-- functions and reporting helpers. Everything here is called by the `api`
-- Edge Function through the service role; EXECUTE is revoked from PUBLIC,
-- anon and authenticated.

-- ---------------------------------------------------------------------------
-- updated_at triggers
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
declare
  t text;
begin
  foreach t in array array[
    'profiles', 'categories', 'products', 'collections', 'inventory', 'coupons',
    'orders', 'payments', 'shipments', 'returns', 'reviews', 'contact_messages',
    'faqs', 'settings'
  ] loop
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format(
      'create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      t
    );
  end loop;
end;
$$;

-- ---------------------------------------------------------------------------
-- Profile bootstrap: every new auth user gets a profile row. New users are
-- customers; the role is only changed by admins through the API/scripts.
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, phone)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    nullif(trim(coalesce(new.raw_user_meta_data->>'phone', '')), '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.handle_user_email_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.profiles set email = coalesce(new.email, '') where id = new.id;
  return new;
end;
$$;

drop trigger if exists on_auth_user_email_changed on auth.users;
create trigger on_auth_user_email_changed
  after update of email on auth.users
  for each row
  when (old.email is distinct from new.email)
  execute function public.handle_user_email_change();

-- ---------------------------------------------------------------------------
-- Order number generator: KE-YYMMDD-0001
-- ---------------------------------------------------------------------------
create or replace function public.next_order_no()
returns text
language sql
volatile
security definer
set search_path = public
as $$
  select 'KE-' || to_char(now(), 'YYMMDD') || '-' || lpad(nextval('public.order_no_seq')::text, 4, '0');
$$;

-- ---------------------------------------------------------------------------
-- Coupon helpers
-- ---------------------------------------------------------------------------
create or replace function public.calc_coupon_discount(
  p_type text,
  p_value numeric,
  p_subtotal numeric,
  p_max_discount numeric
)
returns numeric
language sql
immutable
as $$
  select round(
    case
      when p_type = 'percent' then least(p_subtotal * p_value / 100.0, coalesce(p_max_discount, p_subtotal))
      else least(p_value, p_subtotal)
    end,
    2
  );
$$;

create or replace function public.validate_coupon(p_code text, p_subtotal numeric)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_code text := upper(trim(coalesce(p_code, '')));
  c public.coupons%rowtype;
begin
  if v_code = '' then
    return jsonb_build_object('valid', false, 'error', 'Enter a coupon code.');
  end if;
  if p_subtotal is null or p_subtotal < 0 then
    return jsonb_build_object('valid', false, 'error', 'Invalid order subtotal.');
  end if;

  select * into c from public.coupons where code = v_code;
  if not found then
    return jsonb_build_object('valid', false, 'code', v_code, 'error', 'Coupon code not found.');
  end if;
  if not c.is_active then
    return jsonb_build_object('valid', false, 'code', v_code, 'error', 'This coupon is no longer active.');
  end if;
  if c.starts_at is not null and now() < c.starts_at then
    return jsonb_build_object('valid', false, 'code', v_code, 'error', 'This coupon is not active yet.');
  end if;
  if c.expires_at is not null and now() > c.expires_at then
    return jsonb_build_object('valid', false, 'code', v_code, 'error', 'This coupon has expired.');
  end if;
  if c.usage_limit is not null and c.used_count >= c.usage_limit then
    return jsonb_build_object('valid', false, 'code', v_code, 'error', 'This coupon has reached its usage limit.');
  end if;
  if p_subtotal < c.min_order then
    return jsonb_build_object(
      'valid', false, 'code', v_code,
      'error', format('This coupon needs a minimum order of Rs.%s.', to_char(c.min_order, 'FM999999990'))
    );
  end if;

  return jsonb_build_object(
    'valid', true,
    'code', c.code,
    'discount_type', c.discount_type,
    'discount', public.calc_coupon_discount(c.discount_type, c.discount_value, p_subtotal, c.max_discount),
    'description', c.description
  );
end;
$$;

-- ---------------------------------------------------------------------------
-- create_order: the checkout transaction.
--
-- * prices and product names always come from the products table (never the
--   client), so a tampered payload cannot change what is charged;
-- * items are aggregated by product + variant;
-- * tracked inventory rows are locked with FOR UPDATE and decremented, an
--   insufficient row aborts the whole transaction;
-- * the coupon (if any) is locked, validated and its usage counter bumped;
-- * an order + items + pending payment row are created atomically.
--
-- Error message prefixes mapped by the Edge Function:
--   product_not_found:ID, price_on_request:NAME, variant_required:NAME,
--   invalid_variant:NAME:VARIANT, insufficient_stock:ID:VARIANT:LEFT,
--   coupon_invalid:REASON, payment_method_unavailable:REASON, invalid_customer:REASON
-- ---------------------------------------------------------------------------
create or replace function public.create_order(payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_items jsonb;
  v_customer jsonb;
  v_pm text;
  v_user_id uuid;
  v_coupon_code text;
  v_item jsonb;
  v_line record;
  v_lines jsonb := '[]'::jsonb;
  v_prod_id text;
  v_variant text;
  v_qty integer;
  v_product public.products%rowtype;
  v_coupon public.coupons%rowtype;
  v_order public.orders%rowtype;
  v_payment public.payments%rowtype;
  v_item_row public.order_items%rowtype;
  v_name text;
  v_email text;
  v_phone text;
  v_pincode text;
  v_addr jsonb;
  v_stock integer;
  v_subtotal numeric(12, 2) := 0;
  v_line_total numeric(12, 2);
  v_discount numeric(12, 2) := 0;
  v_shipping numeric(12, 2) := 0;
  v_total numeric(12, 2) := 0;
  v_items_out jsonb := '[]'::jsonb;
  v_out_items jsonb := '[]'::jsonb;
  v_shipping_cfg jsonb;
  v_flat numeric;
  v_free_from numeric;
  v_prev_uses integer;
  v_order_no text;
begin
  if payload is null or jsonb_typeof(payload) <> 'object' then
    raise exception 'invalid_payload';
  end if;

  v_items := payload->'items';
  v_customer := payload->'customer';
  v_pm := coalesce(payload->>'payment_method', '');

  if v_items is null or jsonb_typeof(v_items) <> 'array' or jsonb_array_length(v_items) = 0 then
    raise exception 'empty_order';
  end if;
  if jsonb_array_length(v_items) > 50 then
    raise exception 'too_many_items';
  end if;
  if v_pm = 'cod' then
    raise exception 'payment_method_unavailable:Cash on delivery is currently unavailable. Pay by UPI / bank transfer.';
  end if;
  if v_pm not in ('upi', 'bank_transfer', 'razorpay') then
    raise exception 'invalid_payment_method';
  end if;

  if v_customer is null or jsonb_typeof(v_customer) <> 'object' then
    raise exception 'invalid_customer:Delivery details are required.';
  end if;

  v_name := trim(coalesce(v_customer->>'name', ''));
  v_email := lower(trim(coalesce(v_customer->>'email', '')));
  v_phone := trim(coalesce(v_customer->>'phone', ''));
  v_pincode := trim(coalesce(v_customer->>'pincode', ''));
  if v_name = '' then
    raise exception 'invalid_customer:Full name is required.';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'invalid_customer:A valid email is required.';
  end if;
  if length(regexp_replace(v_phone, '\D', '', 'g')) < 10 then
    raise exception 'invalid_customer:A valid phone number is required.';
  end if;
  if v_pincode !~ '^\d{6}$' then
    raise exception 'invalid_customer:A 6-digit pincode is required.';
  end if;

  v_addr := jsonb_build_object(
    'door', trim(coalesce(v_customer->>'door', '')),
    'address', trim(coalesce(v_customer->>'address', '')),
    'city', trim(coalesce(v_customer->>'city', '')),
    'state', trim(coalesce(v_customer->>'state', '')),
    'pincode', v_pincode,
    'notes', trim(coalesce(v_customer->>'notes', ''))
  );
  if (v_addr->>'door') = '' or (v_addr->>'address') = '' or (v_addr->>'city') = '' or (v_addr->>'state') = '' then
    raise exception 'invalid_customer:Address, city and state are required.';
  end if;

  begin
    v_user_id := nullif(payload->>'user_id', '')::uuid;
  exception when others then
    raise exception 'invalid_user';
  end;

  -- Validate each requested line and collect them.
  for v_item in select * from jsonb_array_elements(v_items) loop
    if jsonb_typeof(v_item) <> 'object' then
      raise exception 'invalid_item';
    end if;
    v_prod_id := trim(coalesce(v_item->>'product_id', v_item->>'productId', ''));
    v_variant := trim(coalesce(v_item->>'variant', ''));
    begin
      v_qty := coalesce((v_item->>'qty')::integer, 0);
    exception when others then
      raise exception 'invalid_qty:%', v_prod_id;
    end;
    if v_qty < 1 or v_qty > 99 then
      raise exception 'invalid_qty:%', v_prod_id;
    end if;
    if v_prod_id = '' then
      raise exception 'product_not_found:';
    end if;
    v_lines := v_lines || jsonb_build_array(
      jsonb_build_object('product_id', v_prod_id, 'variant', v_variant, 'qty', v_qty)
    );
  end loop;

  -- Aggregate duplicate product/variant lines, lock stock and price lines.
  for v_line in
    select product_id, variant, sum(qty)::int as qty
    from jsonb_to_recordset(v_lines) as t(product_id text, variant text, qty int)
    group by product_id, variant
    order by product_id, variant
  loop
    if v_line.qty > 99 then
      raise exception 'invalid_qty:%', v_line.product_id;
    end if;

    select * into v_product from public.products where id = v_line.product_id;
    if not found then
      raise exception 'product_not_found:%', v_line.product_id;
    end if;
    if v_product.price is null then
      raise exception 'price_on_request:%', v_product.name;
    end if;

    if jsonb_array_length(v_product.variants) > 0 then
      v_variant := coalesce(v_line.variant, '');
      if v_variant = '' then
        raise exception 'variant_required:%', v_product.name;
      end if;
      if not exists (
        select 1 from jsonb_array_elements_text(v_product.variants) v where v = v_variant
      ) then
        raise exception 'invalid_variant:%:%', v_product.name, v_variant;
      end if;
    else
      v_variant := '';
    end if;

    select stock into v_stock
    from public.inventory
    where product_id = v_product.id and variant = v_variant
    for update;
    if found then
      if v_stock < v_line.qty then
        raise exception 'insufficient_stock:%:%:%', v_product.id, v_variant, v_stock;
      end if;
      update public.inventory
        set stock = stock - v_line.qty
        where product_id = v_product.id and variant = v_variant;
    end if;

    v_line_total := round(v_product.price * v_line.qty, 2);
    v_subtotal := v_subtotal + v_line_total;
    v_items_out := v_items_out || jsonb_build_object(
      'product_id', v_product.id,
      'name', v_product.name,
      'variant', v_variant,
      'qty', v_line.qty,
      'unit_price', v_product.price,
      'line_total', v_line_total,
      'image', v_product.image
    );
  end loop;

  -- Coupon
  v_coupon_code := nullif(upper(trim(coalesce(payload->>'coupon_code', ''))), '');
  if v_coupon_code is not null then
    select * into v_coupon from public.coupons where code = v_coupon_code for update;
    if not found then
      raise exception 'coupon_invalid:Coupon code not found.';
    end if;
    if not v_coupon.is_active then
      raise exception 'coupon_invalid:This coupon is no longer active.';
    end if;
    if v_coupon.starts_at is not null and now() < v_coupon.starts_at then
      raise exception 'coupon_invalid:This coupon is not active yet.';
    end if;
    if v_coupon.expires_at is not null and now() > v_coupon.expires_at then
      raise exception 'coupon_invalid:This coupon has expired.';
    end if;
    if v_coupon.usage_limit is not null and v_coupon.used_count >= v_coupon.usage_limit then
      raise exception 'coupon_invalid:This coupon has reached its usage limit.';
    end if;
    if v_subtotal < v_coupon.min_order then
      raise exception 'coupon_invalid:This coupon needs a minimum order of Rs.%', to_char(v_coupon.min_order, 'FM999999990');
    end if;
    if v_coupon.per_user_limit is not null then
      select count(*) into v_prev_uses
      from public.orders o
      where o.coupon_code = v_coupon.code
        and o.status <> 'cancelled'
        and ((v_user_id is not null and o.user_id = v_user_id) or lower(o.email) = v_email);
      if v_prev_uses >= v_coupon.per_user_limit then
        raise exception 'coupon_invalid:This coupon has already been used.';
      end if;
    end if;
    v_discount := public.calc_coupon_discount(
      v_coupon.discount_type, v_coupon.discount_value, v_subtotal, v_coupon.max_discount
    );
    if v_discount > v_subtotal then
      v_discount := v_subtotal;
    end if;
    update public.coupons set used_count = used_count + 1 where id = v_coupon.id;
  else
    v_coupon_code := null;
    v_discount := 0;
  end if;

  -- Shipping (flat fee until free_from is reached; both from settings.shipping)
  select value into v_shipping_cfg from public.settings where key = 'shipping';
  v_flat := coalesce((v_shipping_cfg->>'flat')::numeric, 0);
  v_free_from := coalesce((v_shipping_cfg->>'free_from')::numeric, 0);
  if v_flat > 0 and (v_free_from <= 0 or v_subtotal < v_free_from) then
    v_shipping := round(v_flat, 2);
  else
    v_shipping := 0;
  end if;

  v_total := greatest(round(v_subtotal - v_discount, 2), 0) + v_shipping;
  v_order_no := public.next_order_no();

  insert into public.orders (
    order_no, user_id, customer_name, email, phone, address,
    subtotal, discount, shipping, total, currency, coupon_code,
    payment_method, payment_status, status
  ) values (
    v_order_no, v_user_id, v_name, v_email, v_phone, v_addr,
    v_subtotal, v_discount, v_shipping, v_total, 'INR', v_coupon_code,
    v_pm, 'pending', 'placed'
  ) returning * into v_order;

  for v_item in select * from jsonb_array_elements(v_items_out) loop
    insert into public.order_items (order_id, product_id, name, variant, qty, unit_price, line_total, image)
    values (
      v_order.id,
      v_item->>'product_id',
      v_item->>'name',
      v_item->>'variant',
      (v_item->>'qty')::int,
      (v_item->>'unit_price')::numeric,
      (v_item->>'line_total')::numeric,
      v_item->'image'
    ) returning * into v_item_row;
    v_out_items := v_out_items || to_jsonb(v_item_row);
  end loop;

  insert into public.payments (order_id, provider, amount, status)
  values (v_order.id, v_pm, v_total, 'pending')
  returning * into v_payment;

  return jsonb_build_object(
    'order', to_jsonb(v_order),
    'items', v_out_items,
    'payment', to_jsonb(v_payment)
  );
end;
$$;

-- ---------------------------------------------------------------------------
-- replace_products: atomic save of the whole catalogue (compatibility route
-- PUT /api/products). Upserts every product in list order and deletes any
-- product that is no longer present. Order history is snapshotted in
-- order_items so deleting a product never rewrites past orders.
-- ---------------------------------------------------------------------------
create or replace function public.replace_products(p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
  v_deleted integer;
  v_invalid integer;
  v_bad text;
  v_ids text[];
  v_existing integer;
begin
  if p_payload is null or jsonb_typeof(p_payload) <> 'array' then
    raise exception 'invalid_payload:products must be an array';
  end if;
  v_count := jsonb_array_length(p_payload);
  if v_count = 0 then
    raise exception 'invalid_payload:products list cannot be empty';
  end if;

  select string_agg(id, ', ') into v_bad from (
    select x->>'id' as id
    from jsonb_array_elements(p_payload) as x
    group by 1
    having count(*) > 1
  ) d;
  if v_bad is not null then
    raise exception 'invalid_payload:duplicate product ids: %', v_bad;
  end if;

  select count(*) into v_invalid
  from jsonb_array_elements(p_payload) as x
  where coalesce(x->>'id', '') !~ '^[a-z0-9-]+$'
     or coalesce(btrim(x->>'name'), '') = ''
     or coalesce(x->>'category', '') = '';
  if v_invalid > 0 then
    raise exception 'invalid_payload:% product(s) have an invalid id, name or category', v_invalid;
  end if;

  select count(*) into v_invalid
  from jsonb_array_elements(p_payload) as x
  where not exists (select 1 from public.categories c where c.slug = x->>'category');
  if v_invalid > 0 then
    raise exception 'invalid_payload:% product(s) reference an unknown category', v_invalid;
  end if;

  select coalesce(array_agg(x->>'id'), '{}') into v_ids from jsonb_array_elements(p_payload) as x;

  -- Guard against a truncated payload wiping the catalogue: one replace may
  -- delete at most max(10, 25%) of the products currently in the table.
  select count(*) into v_existing from public.products;
  if v_count < v_existing and (v_existing - v_count) > greatest(10, v_existing / 4) then
    raise exception 'invalid_payload:refusing to delete % product(s) in one replace (max %)',
      (v_existing - v_count), greatest(10, v_existing / 4);
  end if;

  insert into public.products (
    id, name, short_name, category, craft, price, image, gallery, meta, badge,
    featured, description, details, variants, lead, position
  )
  select
    x->>'id',
    btrim(x->>'name'),
    btrim(coalesce(x->>'shortName', x->>'short_name', '')),
    x->>'category',
    btrim(coalesce(x->>'craft', '')),
    case when nullif(x->>'price', '') is null then null else round((x->>'price')::numeric, 2) end,
    case when jsonb_typeof(x->'image') = 'object' then x->'image' else '{}'::jsonb end,
    case when jsonb_typeof(x->'gallery') = 'array' then x->'gallery' else '[]'::jsonb end,
    coalesce(x->>'meta', ''),
    coalesce(x->>'badge', ''),
    case when coalesce(x->>'featured', '') in ('true', 't', '1', 'yes') then true else false end,
    coalesce(x->>'description', ''),
    case when jsonb_typeof(x->'details') = 'array' then x->'details' else '[]'::jsonb end,
    case when jsonb_typeof(x->'variants') = 'array' then x->'variants' else '[]'::jsonb end,
    coalesce(x->>'lead', ''),
    (ord - 1)::int
  from jsonb_array_elements(p_payload) with ordinality as t(x, ord)
  on conflict (id) do update set
    name = excluded.name,
    short_name = excluded.short_name,
    category = excluded.category,
    craft = excluded.craft,
    price = excluded.price,
    image = excluded.image,
    gallery = excluded.gallery,
    meta = excluded.meta,
    badge = excluded.badge,
    featured = excluded.featured,
    description = excluded.description,
    details = excluded.details,
    variants = excluded.variants,
    lead = excluded.lead,
    position = excluded.position,
    updated_at = now();

  delete from public.products where id <> all(v_ids);
  get diagnostics v_deleted = row_count;

  return jsonb_build_object('count', v_count, 'deleted', v_deleted);
end;
$$;

-- ---------------------------------------------------------------------------
-- set_order_status: guarded status changes. Cancelling a placed/confirmed/
-- packed order restocks tracked inventory and cancels pending payments.
-- ---------------------------------------------------------------------------
create or replace function public.set_order_status(p_order_id uuid, p_status text, p_note text default null)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order public.orders%rowtype;
  v_item public.order_items%rowtype;
  v_old text;
begin
  select * into v_order from public.orders where id = p_order_id for update;
  if not found then
    raise exception 'order_not_found';
  end if;
  v_old := v_order.status;

  if p_status is null or p_status not in ('placed', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled', 'returned') then
    raise exception 'invalid_status';
  end if;
  if p_status = v_old then
    if p_note is not null and length(trim(p_note)) > 0 then
      update public.orders set notes = trim(p_note) where id = v_order.id returning * into v_order;
    end if;
    return jsonb_build_object('order', to_jsonb(v_order), 'changed', false);
  end if;
  if v_old = 'cancelled' then
    raise exception 'invalid_transition:order is already cancelled';
  end if;
  if p_status = 'cancelled' then
    if v_old in ('shipped', 'delivered', 'returned') then
      raise exception 'invalid_transition:shipped or delivered orders cannot be cancelled; use a return instead';
    end if;
    for v_item in select * from public.order_items where order_id = v_order.id loop
      update public.inventory
        set stock = stock + v_item.qty
        where product_id = v_item.product_id and variant = v_item.variant;
    end loop;
    update public.payments
      set status = 'cancelled'
      where order_id = v_order.id and status in ('pending', 'created', 'authorized', 'pending_verification');
    if v_order.coupon_code is not null then
      update public.coupons
        set used_count = greatest(used_count - 1, 0)
        where code = v_order.coupon_code;
    end if;
  end if;
  if p_status = 'returned' and v_old not in ('shipped', 'delivered') then
    raise exception 'invalid_transition:only shipped or delivered orders can be marked returned';
  end if;
  -- Full transition allow-list: statuses only move forward along the
  -- fulfilment chain (or to cancelled/returned where checked above). Any
  -- other move (e.g. delivered -> confirmed) is rejected.
  if not (
    (v_old = 'placed' and p_status in ('confirmed', 'packed', 'shipped', 'cancelled'))
    or (v_old = 'confirmed' and p_status in ('packed', 'shipped', 'cancelled'))
    or (v_old = 'packed' and p_status in ('shipped', 'cancelled'))
    or (v_old = 'shipped' and p_status in ('delivered', 'returned'))
    or (v_old = 'delivered' and p_status = 'returned')
  ) then
    raise exception 'invalid_transition:% cannot move to %', v_old, p_status;
  end if;

  update public.orders
    set status = p_status,
        cancelled_at = case when p_status = 'cancelled' then now() else cancelled_at end,
        delivered_at = case when p_status = 'delivered' then coalesce(delivered_at, now()) else delivered_at end,
        payment_status = case
          when p_status = 'cancelled' and payment_status in ('pending', 'pending_verification', 'failed') then 'cancelled'
          else payment_status
        end,
        notes = case when p_note is not null and length(trim(p_note)) > 0 then trim(p_note) else notes end,
        updated_at = now()
    where id = v_order.id
    returning * into v_order;

  return jsonb_build_object('order', to_jsonb(v_order), 'changed', true, 'previous_status', v_old);
end;
$$;

-- ---------------------------------------------------------------------------
-- inventory_adjust: add (or remove) stock on a tracked product/variant.
-- Returns the new stock, or NULL when the variant is not tracked.
-- ---------------------------------------------------------------------------
create or replace function public.inventory_adjust(p_product_id text, p_variant text, p_delta integer)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_stock integer;
begin
  if p_delta is null or p_delta = 0 then
    select stock into v_stock from public.inventory where product_id = p_product_id and variant = p_variant;
    return v_stock;
  end if;
  update public.inventory
    set stock = stock + p_delta
    where product_id = p_product_id and variant = p_variant
    returning stock into v_stock;
  return v_stock;
end;
$$;

-- ---------------------------------------------------------------------------
-- Reporting helpers
-- ---------------------------------------------------------------------------
create or replace function public.report_overview(p_from timestamptz, p_to timestamptz)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_from timestamptz := coalesce(p_from, date_trunc('month', now()));
  v_to timestamptz := coalesce(p_to, now());
  v_result jsonb;
begin
  select jsonb_build_object(
    'range', jsonb_build_object('from', v_from, 'to', v_to),
    'orders', jsonb_build_object(
      'total', (select count(*) from public.orders where placed_at >= v_from and placed_at <= v_to),
      'paid', (select count(*) from public.orders where placed_at >= v_from and placed_at <= v_to and payment_status = 'paid'),
      'cancelled', (select count(*) from public.orders where placed_at >= v_from and placed_at <= v_to and status = 'cancelled'),
      'by_status', coalesce((
        select jsonb_object_agg(s.status, s.cnt)
        from (
          select status, count(*) as cnt from public.orders
          where placed_at >= v_from and placed_at <= v_to
          group by status
        ) s
      ), '{}'::jsonb)
    ),
    'revenue', jsonb_build_object(
      'gross', coalesce((select sum(total) from public.orders where placed_at >= v_from and placed_at <= v_to and status <> 'cancelled'), 0),
      'collected', coalesce((select sum(total) from public.orders where placed_at >= v_from and placed_at <= v_to and payment_status = 'paid' and status <> 'cancelled'), 0),
      'pending', coalesce((select sum(total) from public.orders where placed_at >= v_from and placed_at <= v_to and payment_status in ('pending', 'pending_verification') and status <> 'cancelled'), 0)
    ),
    'aov', coalesce((
      select round(avg(total), 2) from public.orders
      where placed_at >= v_from and placed_at <= v_to and payment_status = 'paid' and status <> 'cancelled'
    ), 0),
    'customers', jsonb_build_object(
      'total', (select count(*) from public.profiles where role = 'customer'),
      'new', (select count(*) from public.profiles where created_at >= v_from and created_at <= v_to)
    ),
    'moderation', jsonb_build_object(
      'pending_reviews', (select count(*) from public.reviews where status = 'pending'),
      'open_returns', (select count(*) from public.returns where status in ('requested', 'approved', 'received')),
      'new_messages', (select count(*) from public.contact_messages where status = 'new')
    ),
    'inventory', jsonb_build_object(
      'tracked_skus', (select count(*) from public.inventory),
      'out_of_stock', (select count(*) from public.inventory where stock = 0),
      'low_stock', (select count(*) from public.inventory where stock > 0 and stock <= low_stock_threshold)
    )
  ) into v_result;
  return v_result;
end;
$$;

create or replace function public.report_sales(p_from timestamptz, p_to timestamptz, p_group text default 'day')
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_from timestamptz := coalesce(p_from, now() - interval '30 days');
  v_to timestamptz := coalesce(p_to, now());
  v_group text := coalesce(p_group, 'day');
  v_series jsonb;
begin
  if v_group not in ('day', 'week', 'month') then
    raise exception 'invalid_group:group must be day, week or month';
  end if;
  select coalesce(jsonb_agg(to_jsonb(s) order by s.bucket), '[]'::jsonb) into v_series
  from (
    select
      to_char(date_trunc(v_group, placed_at), 'YYYY-MM-DD') as bucket,
      count(*)::int as orders,
      coalesce(sum(total), 0) as gross,
      coalesce(sum(total) filter (where payment_status = 'paid'), 0) as collected
    from public.orders
    where placed_at >= v_from and placed_at <= v_to and status <> 'cancelled'
    group by 1
  ) s;
  return jsonb_build_object(
    'range', jsonb_build_object('from', v_from, 'to', v_to),
    'group', v_group,
    'series', v_series
  );
end;
$$;

create or replace function public.report_top_products(p_from timestamptz, p_to timestamptz, p_limit integer default 10)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_from timestamptz := coalesce(p_from, now() - interval '30 days');
  v_to timestamptz := coalesce(p_to, now());
  v_limit integer := greatest(1, least(coalesce(p_limit, 10), 100));
  v_result jsonb;
begin
  select coalesce(jsonb_agg(to_jsonb(t) order by t.revenue desc, t.product_id), '[]'::jsonb) into v_result
  from (
    select
      oi.product_id,
      max(oi.name) as name,
      sum(oi.qty)::int as qty,
      round(sum(oi.line_total), 2) as revenue
    from public.order_items oi
    join public.orders o on o.id = oi.order_id
    where o.placed_at >= v_from and o.placed_at <= v_to and o.status <> 'cancelled'
    group by oi.product_id
    order by revenue desc
    limit v_limit
  ) t;
  return v_result;
end;
$$;

create or replace function public.report_low_stock(p_threshold integer default null)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_result jsonb;
begin
  select coalesce(jsonb_agg(to_jsonb(t) order by t.stock asc, t.product_id, t.variant), '[]'::jsonb) into v_result
  from (
    select
      i.product_id,
      p.name as product_name,
      i.variant,
      i.stock,
      i.low_stock_threshold,
      (i.stock = 0) as out_of_stock
    from public.inventory i
    join public.products p on p.id = i.product_id
    where case
      when p_threshold is null then i.stock <= i.low_stock_threshold
      else i.stock <= p_threshold
    end
  ) t;
  return v_result;
end;
$$;

-- ---------------------------------------------------------------------------
-- Privileges: functions are for the API gateway (service_role) only.
-- ---------------------------------------------------------------------------
revoke execute on function public.set_updated_at() from public, anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.handle_user_email_change() from public, anon, authenticated;
revoke execute on function public.next_order_no() from public, anon, authenticated;
revoke execute on function public.calc_coupon_discount(text, numeric, numeric, numeric) from public, anon, authenticated;
revoke execute on function public.validate_coupon(text, numeric) from public, anon, authenticated;
revoke execute on function public.create_order(jsonb) from public, anon, authenticated;
revoke execute on function public.replace_products(jsonb) from public, anon, authenticated;
revoke execute on function public.set_order_status(uuid, text, text) from public, anon, authenticated;
revoke execute on function public.inventory_adjust(text, text, integer) from public, anon, authenticated;
revoke execute on function public.report_overview(timestamptz, timestamptz) from public, anon, authenticated;
revoke execute on function public.report_sales(timestamptz, timestamptz, text) from public, anon, authenticated;
revoke execute on function public.report_top_products(timestamptz, timestamptz, integer) from public, anon, authenticated;
revoke execute on function public.report_low_stock(integer) from public, anon, authenticated;

grant execute on function public.set_updated_at() to service_role;
grant execute on function public.handle_new_user() to service_role;
grant execute on function public.handle_user_email_change() to service_role;
grant execute on function public.next_order_no() to service_role;
grant execute on function public.calc_coupon_discount(text, numeric, numeric, numeric) to service_role;
grant execute on function public.validate_coupon(text, numeric) to service_role;
grant execute on function public.create_order(jsonb) to service_role;
grant execute on function public.replace_products(jsonb) to service_role;
grant execute on function public.set_order_status(uuid, text, text) to service_role;
grant execute on function public.inventory_adjust(text, text, integer) to service_role;
grant execute on function public.report_overview(timestamptz, timestamptz) to service_role;
grant execute on function public.report_sales(timestamptz, timestamptz, text) to service_role;
grant execute on function public.report_top_products(timestamptz, timestamptz, integer) to service_role;
grant execute on function public.report_low_stock(integer) to service_role;
