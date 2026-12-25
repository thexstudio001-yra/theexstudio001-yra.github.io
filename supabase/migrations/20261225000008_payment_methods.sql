-- ---------------------------------------------------------------------------
-- Payment methods: Cash on Delivery, UPI (Razorpay), Card (Razorpay), Online
-- payment (Razorpay) and Bank transfer.
--
-- 1. orders.payment_method accepts cod / upi / card / razorpay / bank_transfer.
-- 2. payments.provider accepts cod (cash collected at delivery) and keeps
--    razorpay for the online methods (upi, card, razorpay).
-- 3. Default payment_methods settings: COD, UPI, Card and Online payment on;
--    bank transfer stays off until the store enters its bank details.
-- 4. create_order: COD is accepted; online methods store provider razorpay.
-- 5. set_order_status: a COD order marked delivered is settled as paid (cash
--    collected on delivery).
-- ---------------------------------------------------------------------------

-- 1. Payment method constraints
alter table public.orders
  drop constraint if exists orders_payment_method_check;
alter table public.orders
  add constraint orders_payment_method_check
  check (payment_method in ('cod', 'upi', 'card', 'razorpay', 'bank_transfer'));

alter table public.payments
  drop constraint if exists payments_provider_check;
alter table public.payments
  add constraint payments_provider_check
  check (provider in ('razorpay', 'upi', 'bank_transfer', 'manual', 'cod'));

-- 2. Settings: enable the storefront payment options by default
insert into public.settings (key, value) values
  ('payment_methods', '{
     "cod": {"enabled": true, "message": "Pay in cash when your order arrives."},
     "upi": {"enabled": true, "message": "Pay instantly with Google Pay, PhonePe, Paytm or any UPI app."},
     "card": {"enabled": true, "message": "Pay securely by credit or debit card (Visa, Mastercard, RuPay, Amex)."},
     "bank_transfer": {"enabled": false, "account_name": "Kashmir Emporium", "account_number": "", "ifsc": "", "bank_name": "", "branch": "", "message": ""},
     "razorpay": {"enabled": true, "message": "Cards, UPI, netbanking, wallets and EMI via Razorpay."}
   }'::jsonb)
on conflict (key) do update
  set value = coalesce(public.settings.value, '{}'::jsonb) || jsonb_build_object(
    'cod', jsonb_build_object(
      'enabled', true,
      'message', 'Pay in cash when your order arrives.'
    ),
    'upi', jsonb_build_object(
      'enabled', true,
      'message', 'Pay instantly with Google Pay, PhonePe, Paytm or any UPI app.'
    ),
    'card', jsonb_build_object(
      'enabled', true,
      'message', 'Pay securely by credit or debit card (Visa, Mastercard, RuPay, Amex).'
    ),
    'bank_transfer', coalesce(
      public.settings.value->'bank_transfer',
      '{"enabled": false, "account_name": "Kashmir Emporium", "account_number": "", "ifsc": "", "bank_name": "", "branch": "", "message": ""}'::jsonb
    ),
    'razorpay', jsonb_build_object(
      'enabled', coalesce((public.settings.value->'razorpay'->>'enabled')::boolean, true),
      'message', 'Cards, UPI, netbanking, wallets and EMI via Razorpay.'
    )
  ),
  updated_at = now();

-- 3. create_order: accept COD and the new card / razorpay methods
create or replace function public.create_order(payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_items jsonb;
  v_customer jsonb;
  v_pm text;
  v_provider text;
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
  if v_pm not in ('cod', 'upi', 'card', 'razorpay', 'bank_transfer') then
    raise exception 'invalid_payment_method';
  end if;
  v_provider := case when v_pm in ('upi', 'card', 'razorpay') then 'razorpay' else v_pm end;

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
  values (v_order.id, v_provider, v_total, 'pending')
  returning * into v_payment;

  return jsonb_build_object(
    'order', to_jsonb(v_order),
    'items', v_out_items,
    'payment', to_jsonb(v_payment)
  );
end;
$$;

-- 4. set_order_status: deliver + collect cash for COD orders
create or replace function public.set_order_status(p_order_id uuid, p_status text, p_note text default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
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
          when p_status = 'delivered' and payment_method = 'cod' and payment_status in ('pending', 'failed') then 'paid'
          else payment_status
        end,
        notes = case when p_note is not null and length(trim(p_note)) > 0 then trim(p_note) else notes end,
        updated_at = now()
    where id = v_order.id
    returning * into v_order;

  -- Cash on delivery: collecting the cash at the door settles the payment row.
  if p_status = 'delivered' and v_order.payment_method = 'cod' and v_order.payment_status = 'paid' then
    update public.payments
      set status = 'captured',
          verified_at = coalesce(verified_at, now()),
          notes = case
            when trim(coalesce(notes, '')) = '' then 'Cash collected on delivery.'
            else notes || E'\nCash collected on delivery.'
          end,
          updated_at = now()
      where order_id = v_order.id and status in ('pending', 'failed');
  end if;

  return jsonb_build_object('order', to_jsonb(v_order), 'changed', true, 'previous_status', v_old);
end;
$$;

-- 5. Privileges: keep the new definitions service_role-only (same as 000002)
revoke execute on function public.create_order(jsonb) from public, anon, authenticated;
revoke execute on function public.set_order_status(uuid, text, text) from public, anon, authenticated;
grant execute on function public.create_order(jsonb) to service_role;
grant execute on function public.set_order_status(uuid, text, text) to service_role;
