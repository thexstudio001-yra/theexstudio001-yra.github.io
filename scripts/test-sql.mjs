#!/usr/bin/env node
// Applies supabase/migrations/*.sql to an in-memory PostgreSQL (PGlite) and
// exercises the important database logic: catalogue seed, profiles trigger,
// coupon validation, atomic order creation, stock decrement/restock, status
// transitions, catalogue replacement and reports.
//
// Run: npm run test:sql
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIGRATIONS = path.join(ROOT, 'supabase', 'migrations');

let passed = 0;
const failures = [];

function check(name, condition, detail = '') {
  if (condition) {
    passed += 1;
    console.log('  ok  ' + name);
  } else {
    failures.push(name + (detail ? ' — ' + detail : ''));
    console.error('FAIL  ' + name + (detail ? ' — ' + detail : ''));
  }
}

function section(title) {
  console.log('\n== ' + title);
}

async function expectError(name, pattern, fn) {
  try {
    await fn();
    check(name, false, 'expected an error matching ' + pattern + ' but succeeded');
  } catch (err) {
    const msg = String(err?.message || err);
    check(name + ' [' + msg.split('\n')[0].slice(0, 110) + ']', pattern.test(msg), 'error was: ' + msg);
  }
}

const db = new PGlite();

// Minimal stand-ins for the schemas Supabase provides before migrations run.
await db.exec(`
  create role anon;
  create role authenticated;
  create role service_role;

  create schema if not exists auth;
  create table auth.users (
    id uuid primary key default gen_random_uuid(),
    email text,
    raw_user_meta_data jsonb default '{}'::jsonb
  );
  create function auth.uid() returns uuid language sql stable as $$ select null::uuid $$;

  create schema if not exists storage;
  create table storage.buckets (
    id text primary key,
    name text not null,
    public boolean not null default false,
    file_size_limit bigint,
    allowed_mime_types text[]
  );
`);

const migrationFiles = fs.readdirSync(MIGRATIONS).filter((f) => f.endsWith('.sql')).sort();
console.log('Applying migrations:', migrationFiles.join(', '));
for (const file of migrationFiles) {
  const sql = fs.readFileSync(path.join(MIGRATIONS, file), 'utf8');
  const t0 = Date.now();
  try {
    await db.exec(sql);
  } catch (err) {
    console.error('\nMigration failed: ' + file + '\n' + (err?.message || err));
    process.exit(1);
  }
  console.log('  applied ' + file + ' (' + (Date.now() - t0) + ' ms)');
}

const one = async (sql, params = []) => {
  const res = await db.query(sql, params);
  return res.rows[0];
};
const all = async (sql, params = []) => (await db.query(sql, params)).rows;

// ---------------------------------------------------------------------------
section('Catalogue seed');

const counts = await one(`
  select
    (select count(*)::int from public.products) as products,
    (select count(*)::int from public.categories) as categories,
    (select count(*)::int from public.faqs) as faqs,
    (select count(*)::int from public.collections) as collections,
    (select count(*)::int from public.collection_products) as collection_products,
    (select count(*)::int from public.settings) as settings
`);
check('141 products seeded', counts.products === 141, JSON.stringify(counts));
check('4 categories seeded', counts.categories === 4, JSON.stringify(counts));
check('22 FAQs seeded across six sections', counts.faqs === 22, JSON.stringify(counts));
check('2 collections seeded', counts.collections === 2, JSON.stringify(counts));
check('starter collection membership seeded', counts.collection_products === 12, JSON.stringify(counts));
check('3 settings documents seeded', counts.settings === 3, JSON.stringify(counts));

const rls = await one(`
  select count(*)::int as total, count(*) filter (where c.relrowsecurity)::int as enabled
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind = 'r'
`);
check('RLS enabled on every public table', rls.total === rls.enabled && rls.total >= 20, JSON.stringify(rls));

const nullPrices = await one(`select count(*)::int as n from public.products where price is null`);
check('13 on-request products kept price NULL', nullPrices.n === 13, JSON.stringify(nullPrices));

const decoded = await one(`select description, details, lead from public.products where id = 'kani-indigo'`);
check('mojibake decoded in seed data', decoded.lead.includes('3–5 working days') && decoded.details.some((d) => d[1].includes('×')), JSON.stringify(decoded).slice(0, 200));

const faqSections = await one(`
  select
    count(distinct category)::int as sections,
    count(*) filter (where question like 'Q1. %')::int as firsts,
    count(*) filter (where question like 'Q22. %')::int as lasts,
    count(*) filter (where question ilike '%cash on delivery%' or answer ilike '%cash on delivery%')::int as cod
  from public.faqs
`);
check(
  'FAQ seed has six categories, Q1–Q22 and no COD promise',
  faqSections.sections === 6 && faqSections.firsts === 1 && faqSections.lasts === 1 && faqSections.cod === 0,
  JSON.stringify(faqSections),
);

const buckets = await all(`select id, public from storage.buckets`);
check('products storage bucket created (public)', buckets.length === 1 && buckets[0].id === 'products' && buckets[0].public === true, JSON.stringify(buckets));

// ---------------------------------------------------------------------------
section('Payment methods (000008)');

const pmSettings = (await one(`select value from public.settings where key = 'payment_methods'`)).value;
check(
  'payment_methods defaults enable COD, UPI, card and razorpay; bank transfer stays off',
  pmSettings?.cod?.enabled === true &&
    pmSettings?.upi?.enabled === true &&
    pmSettings?.card?.enabled === true &&
    pmSettings?.razorpay?.enabled === true &&
    pmSettings?.bank_transfer?.enabled === false,
  JSON.stringify(pmSettings),
);
check(
  'payment method messages describe each option',
  /cash/i.test(pmSettings?.cod?.message || '') &&
    /UPI app/i.test(pmSettings?.upi?.message || '') &&
    /card/i.test(pmSettings?.card?.message || '') &&
    /Razorpay/i.test(pmSettings?.razorpay?.message || ''),
  JSON.stringify(pmSettings),
);
const ordersPmDef = (await one(`
  select pg_get_constraintdef(oid) as def from pg_constraint
  where conname = 'orders_payment_method_check' and conrelid = 'public.orders'::regclass
`))?.def || '';
check(
  'orders payment_method check lists all five methods',
  ['cod', 'upi', 'card', 'bank_transfer', 'razorpay'].every((m) => ordersPmDef.includes(`'${m}'`)),
  ordersPmDef,
);
const paymentsProvDef = (await one(`
  select pg_get_constraintdef(oid) as def from pg_constraint
  where conname = 'payments_provider_check' and conrelid = 'public.payments'::regclass
`))?.def || '';
check(
  'payments provider check adds cod and keeps razorpay/upi/bank_transfer/manual',
  ['cod', 'razorpay', 'upi', 'bank_transfer', 'manual'].every((m) => paymentsProvDef.includes(`'${m}'`)),
  paymentsProvDef,
);

// ---------------------------------------------------------------------------
section('Profiles trigger');

const userId = (await one(`insert into auth.users (email, raw_user_meta_data) values ('buyer@example.com', '{"full_name":"Test Buyer","phone":"9840012345"}') returning id`)).id;
const profile = await one(`select * from public.profiles where id = $1`, [userId]);
check('profile auto-created on signup', profile && profile.role === 'customer' && profile.full_name === 'Test Buyer' && profile.phone === '9840012345' && profile.email === 'buyer@example.com', JSON.stringify(profile));

await db.query(`update auth.users set email = 'buyer2@example.com' where id = $1`, [userId]);
const profile2 = await one(`select email from public.profiles where id = $1`, [userId]);
check('profile email synced on auth email change', profile2.email === 'buyer2@example.com', JSON.stringify(profile2));

// ---------------------------------------------------------------------------
section('Coupons');

await db.query(`
  insert into public.coupons (code, description, discount_type, discount_value, min_order, max_discount, usage_limit, per_user_limit)
  values ('WELCOME10', '10% off', 'percent', 10, 1000, 2000, 5, 1),
         ('FLAT500', 'Flat 500 off', 'fixed', 500, 25000, null, null, null)
`);

const vc1 = (await one(`select public.validate_coupon('welcome10', 5000) as v`)).v;
check('validate_coupon lowercases to uppercase and computes percent discount', vc1.valid === true && vc1.code === 'WELCOME10' && Number(vc1.discount) === 500, JSON.stringify(vc1));
const vc2 = (await one(`select public.validate_coupon('WELCOME10', 50000) as v`)).v;
check('percent coupon respects max_discount cap', vc2.valid === true && Number(vc2.discount) === 2000, JSON.stringify(vc2));
const vc3 = (await one(`select public.validate_coupon('WELCOME10', 500) as v`)).v;
check('coupon rejected below min_order', vc3.valid === false, JSON.stringify(vc3));
const vc4 = (await one(`select public.validate_coupon('NOPE', 5000) as v`)).v;
check('unknown coupon rejected', vc4.valid === false, JSON.stringify(vc4));
const vc5 = (await one(`select public.validate_coupon('FLAT500', 30000) as v`)).v;
check('fixed coupon discount computed', vc5.valid === true && Number(vc5.discount) === 500, JSON.stringify(vc5));
const vc6 = (await one(`select public.validate_coupon('FLAT500', 24500) as v`)).v;
check('fixed coupon rejected below min_order', vc6.valid === false, JSON.stringify(vc6));

// ---------------------------------------------------------------------------
section('Orders, stock and cancellation');

const prod = await one(`select * from public.products where id = 'pash-pure-pashmina-border-shawl'`);
check('fixture product found with variants and price', !!prod && Number(prod.price) > 0 && Array.isArray(prod.variants) && prod.variants.length > 0, JSON.stringify(prod)?.slice(0, 160));
const variant0 = prod.variants[0];

const baseCustomer = {
  name: 'Test Buyer',
  email: 'buyer2@example.com',
  phone: '9840012345',
  door: '12A',
  address: '1 Test Street',
  city: 'Chennai',
  state: 'Tamil Nadu',
  pincode: '600002',
};

await db.query(`insert into public.inventory (product_id, variant, stock) values ($1, $2, 2)`, [prod.id, variant0]);

const altProd = await one(`
  select id, variants from public.products p
  where p.id <> $1 and p.price is not null and jsonb_array_length(p.variants) > 0
    and not exists (select 1 from public.inventory i where i.product_id = p.id)
  order by p.position limit 1`, [prod.id]);

const orderPayload = (over = {}) => JSON.stringify({
  items: [{ product_id: prod.id, variant: variant0, qty: 2 }],
  customer: baseCustomer,
  payment_method: 'upi',
  ...over,
});

await expectError('order rejected when stock is insufficient', /insufficient_stock/, () =>
  db.query(`select public.create_order($1::jsonb) as v`, [orderPayload({ items: [{ product_id: prod.id, variant: variant0, qty: 3 }] })])
);
let inv = await one(`select stock from public.inventory where product_id = $1 and variant = $2`, [prod.id, variant0]);
check('stock untouched after failed order', inv.stock === 2, JSON.stringify(inv));

await expectError('order rejected for an unknown payment method', /invalid_payment_method/, () =>
  db.query(`select public.create_order($1::jsonb) as v`, [orderPayload({ payment_method: 'bogus' })])
);
const codCreated = (await one(`select public.create_order($1::jsonb) as v`, [
  orderPayload({ payment_method: 'cod', items: [{ product_id: altProd.id, variant: altProd.variants[0], qty: 1 }] }),
])).v;
check(
  'cash on delivery order accepted with provider cod',
  codCreated.order?.payment_method === 'cod' &&
    codCreated.order?.payment_status === 'pending' &&
    codCreated.payment?.provider === 'cod' &&
    codCreated.payment?.status === 'pending',
  JSON.stringify({ order: codCreated.order?.payment_method, payment: codCreated.payment }),
);
const cardCreated = (await one(`select public.create_order($1::jsonb) as v`, [
  orderPayload({ payment_method: 'card', items: [{ product_id: altProd.id, variant: altProd.variants[0], qty: 1 }] }),
])).v;
check(
  'card order accepted with provider razorpay',
  cardCreated.order?.payment_method === 'card' && cardCreated.payment?.provider === 'razorpay',
  JSON.stringify({ order: cardCreated.order?.payment_method, payment: cardCreated.payment?.provider }),
);
await db.query(`delete from public.orders where id = $1`, [codCreated.order.id]);
await db.query(`delete from public.orders where id = $1`, [cardCreated.order.id]);
await expectError('order rejected for on-request (null price) product', /price_on_request/, async () => {
  const onRequest = await one(`select id from public.products where price is null limit 1`);
  return db.query(`select public.create_order($1::jsonb) as v`, [orderPayload({ items: [{ product_id: onRequest.id, variant: '', qty: 1 }] })]);
});
await expectError('order rejected for missing variant', /variant_required/, () =>
  db.query(`select public.create_order($1::jsonb) as v`, [orderPayload({ items: [{ product_id: prod.id, variant: '', qty: 1 }] })])
);
await expectError('order rejected for bad variant', /invalid_variant/, () =>
  db.query(`select public.create_order($1::jsonb) as v`, [orderPayload({ items: [{ product_id: prod.id, variant: 'Not A Variant', qty: 1 }] })])
);
await expectError('order rejected for bad pincode', /invalid_customer/, () =>
  db.query(`select public.create_order($1::jsonb) as v`, [orderPayload({ customer: { ...baseCustomer, pincode: '123' } })])
);

const payload = {
  items: [
    { product_id: prod.id, variant: variant0, qty: 1 },
    { product_id: prod.id, variant: variant0, qty: 1 },
  ],
  customer: baseCustomer,
  payment_method: 'upi',
  coupon_code: 'welcome10',
  user_id: userId,
};
const created = (await one(`select public.create_order($1::jsonb) as v`, [JSON.stringify(payload)])).v;
check('order created with order number KE-YYMMDD-NNNN', /^KE-\d{6}-\d{4,}$/.test(created.order?.order_no || ''), JSON.stringify(created.order?.order_no));
check('duplicate lines aggregated to qty 2', created.items?.length === 1 && created.items[0].qty === 2, JSON.stringify(created.items));
check('subtotal = server price x qty (49000)', Number(created.order.subtotal) === Number(prod.price) * 2, JSON.stringify(created.order.subtotal));
check('coupon discount capped at 2000', Number(created.order.discount) === 2000 && created.order.coupon_code === 'WELCOME10', JSON.stringify({ d: created.order.discount, c: created.order.coupon_code }));
check('total = subtotal - discount + shipping', Number(created.order.total) === Number(created.order.subtotal) - Number(created.order.discount) + Number(created.order.shipping), JSON.stringify(created.order.total));
check(
  'UPI order stores payment row with provider razorpay',
  created.order?.payment_method === 'upi' &&
    created.payment?.provider === 'razorpay' &&
    created.payment?.status === 'pending' &&
    created.order.payment_status === 'pending',
  JSON.stringify(created.payment),
);
check('user_id linked', created.order.user_id === userId, JSON.stringify(created.order.user_id));

inv = await one(`select stock from public.inventory where product_id = $1 and variant = $2`, [prod.id, variant0]);
check('tracked stock decremented to 0', inv.stock === 0, JSON.stringify(inv));
let coupon = await one(`select used_count from public.coupons where code = 'WELCOME10'`);
check('coupon used_count incremented', coupon.used_count === 1, JSON.stringify(coupon));

await expectError('per-user coupon limit enforced on second order', /coupon_invalid/, () =>
  db.query(`select public.create_order($1::jsonb) as v`, [orderPayload({ coupon_code: 'WELCOME10', items: [{ product_id: altProd.id, variant: altProd.variants[0], qty: 1 }] })])
);

const tracked = await one(`select count(*)::int as n from public.orders`);
check('only one order persisted after rejected attempts', tracked.n === 1, JSON.stringify(tracked));

// Status transitions
const orderId = created.order.id;
await expectError('cannot cancel via generic transition to invalid status', /invalid_status/, () =>
  db.query(`select public.set_order_status($1::uuid, 'bogus', null) as v`, [orderId])
);
const packedRes = (await one(`select public.set_order_status($1::uuid, 'packed', 'ready to pack') as v`, [orderId])).v;
check('placed -> packed allowed', packedRes.changed === true && packedRes.order.status === 'packed' && packedRes.order.notes === 'ready to pack', JSON.stringify(packedRes.order?.status));

const cancelRes = (await one(`select public.set_order_status($1::uuid, 'cancelled', 'buyer cancelled') as v`, [orderId])).v;
check('packed -> cancelled allowed', cancelRes.changed === true && cancelRes.order.status === 'cancelled', JSON.stringify(cancelRes.order?.status));
check('cancelled order payment_status cancelled', cancelRes.order.payment_status === 'cancelled', JSON.stringify(cancelRes.order?.payment_status));
check('cancelled order payment row cancelled', (await one(`select status from public.payments where order_id = $1`, [orderId])).status === 'cancelled');
inv = await one(`select stock from public.inventory where product_id = $1 and variant = $2`, [prod.id, variant0]);
check('stock restocked on cancellation', inv.stock === 2, JSON.stringify(inv));
coupon = await one(`select used_count from public.coupons where code = 'WELCOME10'`);
check('coupon usage released on cancellation', coupon.used_count === 0, JSON.stringify(coupon));
await expectError('cancelled order cannot change status again', /invalid_transition/, () =>
  db.query(`select public.set_order_status($1::uuid, 'confirmed', null) as v`, [orderId])
);

// Second order (no coupon) to test shipping + fulfilment flow
await db.query(`update public.settings set value = '{"flat": 250, "free_from": 100000}'::jsonb where key = 'shipping'`);
const created2 = (await one(`select public.create_order($1::jsonb) as v`, [orderPayload({ payment_method: 'razorpay', items: [{ product_id: prod.id, variant: variant0, qty: 1 }] })])).v;
check('flat shipping applied from settings', Number(created2.order.shipping) === 250 && Number(created2.order.total) === Number(prod.price) + 250, JSON.stringify({ s: created2.order.shipping, t: created2.order.total }));
check(
  'razorpay order stores payment row with provider razorpay',
  created2.order?.payment_method === 'razorpay' && created2.payment?.provider === 'razorpay',
  JSON.stringify(created2.payment),
);
await db.query(`update public.settings set value = '{"flat": 0, "free_from": 0}'::jsonb where key = 'shipping'`);

const shipped = (await one(`select public.set_order_status($1::uuid, 'shipped', null) as v`, [created2.order.id])).v;
check('razorpay order shipped', shipped.order.status === 'shipped');
await expectError('shipped order cannot be cancelled', /invalid_transition/, () =>
  db.query(`select public.set_order_status($1::uuid, 'cancelled', null) as v`, [created2.order.id])
);
const delivered = (await one(`select public.set_order_status($1::uuid, 'delivered', null) as v`, [created2.order.id])).v;
check('delivered sets delivered_at', delivered.order.status === 'delivered' && !!delivered.order.delivered_at, JSON.stringify(delivered.order.delivered_at));
await expectError('delivered order cannot move back to confirmed', /invalid_transition/, () =>
  db.query(`select public.set_order_status($1::uuid, 'confirmed', null) as v`, [created2.order.id])
);

// inventory_adjust (stock is 1 after the fulfilled order; -1 leaves 0)
const adjusted = (await one(`select public.inventory_adjust($1, $2, -1) as stock`, [prod.id, variant0])).stock;
check('inventory_adjust decrements to 0', adjusted === 0, String(adjusted));
const noTrack = (await one(`select public.inventory_adjust($1, 'does-not-exist', 5) as stock`, [prod.id])).stock;
check('inventory_adjust ignores untracked variant', noTrack === null, String(noTrack));

// Reviews / returns / contact / notification fixtures
await db.query(`insert into public.reviews (product_id, user_id, author_name, rating, title, body) values ($1, $2, 'Test Buyer', 5, 'Lovely', 'Very soft')`, [prod.id, userId]);
await db.query(`insert into public.returns (return_no, order_id, email, reason) values ('RT-TEST-0001', $1, $2, 'changed mind')`, [created2.order.id, baseCustomer.email]);
await db.query(`insert into public.contact_messages (name, email, message) values ('Test Buyer', 'buyer2@example.com', 'Hello there')`);
await db.query(`insert into public.notifications (to_email, subject, body) values ('buyer2@example.com', 'Test', 'Body')`);

// ---------------------------------------------------------------------------
section('Reports');

const overview = (await one(`select public.report_overview(null, null) as v`)).v;
check('report_overview returns expected shape', !!overview.orders && typeof overview.orders.total === 'number' && !!overview.revenue && !!overview.customers && overview.moderation.pending_reviews === 1 && overview.moderation.open_returns === 1 && overview.moderation.new_messages === 1, JSON.stringify(overview).slice(0, 400));
check('report_overview counts paid/collected 0 (nothing paid yet)', Number(overview.revenue.collected) === 0 && Number(overview.revenue.gross) === Number(created2.order.total), JSON.stringify(overview.revenue));

await db.query(`update public.orders set payment_status = 'paid' where id = $1`, [created2.order.id]);
const overview2 = (await one(`select public.report_overview(null, null) as v`)).v;
check('report_overview reflects paid order', overview2.orders.paid === 1 && Number(overview2.revenue.collected) === Number(created2.order.total), JSON.stringify(overview2.revenue));

const sales = (await one(`select public.report_sales(null, null, 'day') as v`)).v;
check('report_sales groups by day', Array.isArray(sales.series) && sales.series.length >= 1 && typeof sales.series[0].bucket === 'string' && sales.series[0].orders >= 1, JSON.stringify(sales).slice(0, 300));
await expectError('report_sales rejects bad group', /invalid_group/, () => db.query(`select public.report_sales(null, null, 'year') as v`));

const top = (await one(`select public.report_top_products(null, null, 5) as v`)).v;
check('report_top_products ranks by revenue (cancelled order excluded)', Array.isArray(top) && top.length >= 1 && top[0].product_id === prod.id && top[0].qty === 1, JSON.stringify(top).slice(0, 300));

const low = (await one(`select public.report_low_stock(null) as v`)).v;
check('report_low_stock reports the variant at stock 0 (threshold 3)', Array.isArray(low) && low.some((r) => r.product_id === prod.id && r.variant === variant0 && r.stock === 0 && r.out_of_stock === true), JSON.stringify(low).slice(0, 300));

// ---------------------------------------------------------------------------
section('Cash on delivery lifecycle');

const codFlow = (await one(`select public.create_order($1::jsonb) as v`, [
  orderPayload({ payment_method: 'cod', items: [{ product_id: altProd.id, variant: altProd.variants[0], qty: 1 }] }),
])).v;
check(
  'COD order starts placed with payment pending and provider cod',
  codFlow.order?.status === 'placed' &&
    codFlow.order?.payment_status === 'pending' &&
    codFlow.order?.payment_method === 'cod' &&
    codFlow.payment?.provider === 'cod' &&
    codFlow.payment?.status === 'pending',
  JSON.stringify({ order: codFlow.order?.status, ps: codFlow.order?.payment_status, provider: codFlow.payment?.provider }),
);
const codShipped = (await one(`select public.set_order_status($1::uuid, 'shipped', null) as v`, [codFlow.order.id])).v;
check(
  'COD order can ship while cash is still due',
  codShipped.order?.status === 'shipped' && codShipped.order?.payment_status === 'pending',
  JSON.stringify({ s: codShipped.order?.status, ps: codShipped.order?.payment_status }),
);
const codDelivered = (await one(`select public.set_order_status($1::uuid, 'delivered', null) as v`, [codFlow.order.id])).v;
const codPayment = await one(`select status, verified_at, notes from public.payments where order_id = $1`, [codFlow.order.id]);
check(
  'COD order delivered marks payment paid and captures the payment row',
  codDelivered.order?.status === 'delivered' &&
    codDelivered.order?.payment_status === 'paid' &&
    codPayment?.status === 'captured' &&
    !!codPayment?.verified_at &&
    /Cash collected on delivery/i.test(codPayment?.notes || ''),
  JSON.stringify({ order: codDelivered.order?.status, ps: codDelivered.order?.payment_status, pay: codPayment }),
);
await expectError('payments provider constraint rejects an unknown provider', /payments_provider_check|check constraint/i, () =>
  db.query(`insert into public.payments (order_id, provider, amount, status) values ($1, 'bogus', 10, 'pending')`, [codFlow.order.id])
);

// ---------------------------------------------------------------------------
section('Featured and Best Collection sync (000013)');

const featuredIds = ['pash-moon-light-stole', 'pash-pashmina-jali-red', 'pash-pure-pashmina-border-shawl', 'pash-soozni-work-pure-pashmina'];
const featuredRows = await all(`select id from public.products where featured = true order by id`);
check(
  'exactly the four curated products are featured',
  featuredRows.map((r) => r.id).join(',') === featuredIds.join(','),
  JSON.stringify(featuredRows),
);
const bestRows = await all(`select product_id, sort_order from public.collection_products where collection_slug = 'best-collection' order by sort_order`);
check(
  'best-collection contains the four featured products in order',
  bestRows.map((r) => r.product_id).join(',') === ['pash-pashmina-jali-red', 'pash-moon-light-stole', 'pash-soozni-work-pure-pashmina', 'pash-pure-pashmina-border-shawl'].join(','),
  JSON.stringify(bestRows),
);

// ---------------------------------------------------------------------------
section('Catalogue replacement (PUT /api/products compatibility)');

const allProducts = await all(`select * from public.products order by position`);
const compat = allProducts.map((p) => ({
  id: p.id, name: p.name, shortName: p.short_name, category: p.category, craft: p.craft,
  price: p.price === null ? null : Number(p.price), image: p.image, gallery: p.gallery,
  meta: p.meta, badge: p.badge, ...(p.featured ? { featured: true } : {}),
  description: p.description, details: p.details, variants: p.variants, lead: p.lead,
}));

const subset = compat.slice(0, 3).map((p) => ({ ...p, name: p.name + ' (edited)' }));
const trimmed = compat.slice(0, 140).map((p, i) => (i === 0 ? { ...p, name: p.name + ' (edited)' } : p));
const replaced = (await one(`select public.replace_products($1::jsonb) as v`, [JSON.stringify(trimmed)])).v;
check('replace_products upserts edits and deletes removed products', replaced.count === 140 && replaced.deleted === 1, JSON.stringify(replaced));
const after = await all(`select id, name, position from public.products order by position`);
check('replacement keeps order and edits', after.length === 140 && after[0].id === trimmed[0].id && after[0].name.endsWith('(edited)') && after[139].position === 139, JSON.stringify(after.slice(0, 1)));

await expectError('replace_products refuses a catalogue-wiping payload', /refusing to delete/, () =>
  db.query(`select public.replace_products($1::jsonb) as v`, [JSON.stringify(subset)])
);

const itemsLeft = await one(`select count(*)::int as n from public.order_items where product_id = $1`, [prod.id]);
check('historical order items survive product deletion', itemsLeft.n >= 1, JSON.stringify(itemsLeft));

await expectError('replace_products rejects empty list', /invalid_payload/, () => db.query(`select public.replace_products('[]'::jsonb) as v`));
await expectError('replace_products rejects duplicate ids', /duplicate/, () => db.query(`select public.replace_products($1::jsonb) as v`, [JSON.stringify([subset[0], subset[0]])]));
await expectError('replace_products rejects unknown category', /unknown category/, () => db.query(`select public.replace_products($1::jsonb) as v`, [JSON.stringify([{ ...subset[0], category: 'nope' }])]));

const restore = (await one(`select public.replace_products($1::jsonb) as v`, [JSON.stringify(compat)])).v;
check('replace_products can restore full catalogue', restore.count === 141 && (await one(`select count(*)::int as n from public.products`)).n === 141, JSON.stringify(restore));

// ---------------------------------------------------------------------------
section('Return numbers');

const retNo1 = (await one(`select public.next_return_no() as v`)).v;
const retNo2 = (await one(`select public.next_return_no() as v`)).v;
check(
  'next_return_no formats RET-YYMMDD-NNNN and increments',
  /^RET-\d{6}-\d{4}$/.test(retNo1) && retNo2 !== retNo1 && Number(retNo2.slice(-4)) === Number(retNo1.slice(-4)) + 1,
  retNo1 + ' / ' + retNo2,
);

// ---------------------------------------------------------------------------
section('Help pages, image credits and repair requests');

const helpCounts = await one(`
  select
    (select count(*)::int from public.site_pages) as pages,
    (select count(*)::int from public.image_credits) as credits
`);
check('5 help pages seeded', helpCounts.pages === 5, JSON.stringify(helpCounts));
check('12 image credits seeded', helpCounts.credits === 12, JSON.stringify(helpCounts));

const shipping = await one(`select * from public.site_pages where slug = 'shipping'`);
const shippingText = JSON.stringify(shipping);
check(
  'shipping page has four highlight cards, ten policy sections and the delivery table',
  Array.isArray(shipping.blocks) &&
    shipping.blocks[0]?.type === 'cards' &&
    shipping.blocks[0].items?.length === 4 &&
    shipping.blocks.filter((b) => b.type === 'heading').length === 10 &&
    shipping.blocks.some((b) => b.type === 'table' && Array.isArray(b.rows) && b.rows.length === 4),
  JSON.stringify(shipping.blocks?.map((b) => b.type)),
);
check(
  'shipping page has no old CTA buttons or copy left',
  shipping.link_label === '' &&
    shipping.link_href === '' &&
    !shipping.blocks.some((b) => b.type === 'cta') &&
    !/Packed in Chennai|At a glance|If a piece is not right|Contact the shop|Read the FAQ|about-cta/.test(shippingText),
  shippingText.slice(0, 150),
);

const care = await one(`select blocks from public.site_pages where slug = 'care'`);
const careText = JSON.stringify(care);
check(
  'care page has the six new sections and old cards/callout removed',
  Array.isArray(care.blocks) &&
    care.blocks.filter((b) => b.type === 'heading').map((b) => b.id).join(',') ===
      'shawl-care,embroidery-care,repair-services,request-repair,important-information,our-promise' &&
    !care.blocks.some((b) => ['cards', 'callout', 'cta'].includes(b.type)) &&
    /A Tradition Woven with Love/.test(careText),
  JSON.stringify(care.blocks?.map((b) => b.type)),
);

const terms = await one(`select intro, note, blocks from public.site_pages where slug = 'terms'`);
const termsText = JSON.stringify(terms);
const termsIds = ['website-usage', 'products-descriptions', 'pricing-payments', 'orders-confirmation', 'shipping-delivery', 'returns-exchanges-refunds', 'intellectual-property', 'user-accounts', 'privacy-security', 'product-authenticity', 'limitation-liability', 'changes-to-terms', 'governing-law', 'contact-information'];
check(
  'terms page has fourteen sections, updated heading and no COD clause',
  Array.isArray(terms.blocks) &&
    terms.blocks.length === 31 &&
    termsIds.every((id) => terms.blocks.some((b) => b.type === 'heading' && b.id === id)) &&
    !/cash on delivery/i.test(termsText),
  JSON.stringify(terms.blocks?.length),
);
check(
  'terms page uses the new Terms & Conditions copy and contact block',
  /Welcome to Kashmir Emporium/.test(terms.intro) &&
    /Last Updated: 24 December 2026/.test(terms.note) &&
    /shibiramarts@hotmail.com/.test(termsText) &&
    /Spencer Plaza/.test(termsText) &&
    /A Tradition Woven with Love/.test(termsText) &&
    !/Prototype draft|Terms of sale|Ask a question/.test(termsText),
  termsText.slice(0, 160),
);

const privacy = await one(`select heading, intro, note, blocks from public.site_pages where slug = 'privacy'`);
const privacyText = JSON.stringify(privacy);
const privacyIds = ['information-we-collect', 'how-we-use-your-information', 'payment-security', 'cookies', 'sharing-of-information', 'data-protection', 'your-privacy-rights', 'third-party-websites', 'childrens-privacy', 'changes-to-this-privacy-policy', 'contact-us'];
check(
  'privacy page has eleven sections, updated copy and 32 blocks',
  Array.isArray(privacy.blocks) &&
    privacy.blocks.length === 32 &&
    privacyIds.every((id) => privacy.blocks.some((b) => b.type === 'heading' && b.id === id)) &&
    privacy.heading === 'Privacy Policy' &&
    /At Kashmir Emporium, we respect your privacy/.test(privacy.intro) &&
    /Last Updated: 24 December 2026/.test(privacy.note) &&
    /© Kashmir Emporium\. All Rights Reserved\./.test(privacyText) &&
    !/Prototype draft|design prototype|What we keep|Ask the shop|\[Your Official Email\]/.test(privacyText),
  JSON.stringify(privacy.blocks?.length),
);

const creditsPage = await one(`select description, intro, blocks from public.site_pages where slug = 'credits'`);
const creditsText = JSON.stringify(creditsPage);
check(
  'credits page uses production copy, not design-prototype placeholder wording',
  /Image credits, licences and sources/.test(creditsPage.description) &&
    /Reference images on this site show the kind of object the shop carries/.test(creditsPage.intro) &&
    !/design prototype|will be replaced/i.test(creditsText),
  creditsText.slice(0, 200),
);

const creditThumbs = await one(`select count(*)::int as n from public.image_credits where thumb_url like '/theexstudio001-yra.github.io/assets/img/%' and sort_order between 0 and 12`);
check('every image credit has a mapped thumb and ordered position', creditThumbs.n === 12, JSON.stringify(creditThumbs));
const migratedImages = await one(`
  select
    (select count(*)::int from public.products where image->>'src' like '%/assets/img/%' and gallery::text not like '%assets/opt/%') as products,
    (select count(*)::int from public.image_credits where thumb_url like '%assets/opt/%') as credits
`);
check(
  '46 catalogue products and 12 credits use responsive assets/img paths',
  migratedImages.products === 46 && migratedImages.credits === 0,
  JSON.stringify(migratedImages),
);

await db.query(`
  insert into public.site_pages (slug, title, heading) values ('test-page', 'Original', 'Heading')
  on conflict (slug) do update set title = excluded.title
`);
await db.query(`
  insert into public.site_pages (slug, title, heading) values ('test-page', 'Updated', 'Heading')
  on conflict (slug) do update set title = excluded.title, updated_at = now()
`);
check('site_pages upsert on slug works', (await one(`select title from public.site_pages where slug = 'test-page'`)).title === 'Updated');
await expectError('site_pages slug must be lowercase kebab-case', /check constraint|violates check/i, () =>
  db.query(`insert into public.site_pages (slug, title, heading) values ('Not A Slug', 'Bad', 'Heading')`)
);

const repNo1 = (await one(`select public.next_repair_no() as v`)).v;
const repNo2 = (await one(`select public.next_repair_no() as v`)).v;
check(
  'next_repair_no formats REP-YYMMDD-NNNN and increments',
  /^REP-\d{6}-\d{4}$/.test(repNo1) && repNo2 !== repNo1 && Number(repNo2.slice(-4)) === Number(repNo1.slice(-4)) + 1,
  repNo1 + ' / ' + repNo2,
);

const repair = await one(
  `insert into public.repair_requests (repair_no, name, phone, craft, item, issue) values ($1, 'Test Buyer', '9840012345', 'pashmina', 'Border shawl', 'Loose fringe') returning *`,
  [repNo1],
);
check(
  'repair request accepts phone-only contact with defaults',
  repair.status === 'requested' && repair.email === null && repair.phone === '9840012345' && repair.details === '' && repair.admin_note === '' && Array.isArray(repair.photo_urls) && repair.quote_amount === null,
  JSON.stringify(repair).slice(0, 200),
);
await expectError('repair request requires email or phone', /check constraint|violates check/i, () =>
  db.query(`insert into public.repair_requests (repair_no, name, craft, item, issue) values ('REP-TEST-0001', 'Test Buyer', 'other', 'Shawl', 'Frayed')`)
);
await expectError('repair_no must be unique', /duplicate key|unique/i, () =>
  db.query(`insert into public.repair_requests (repair_no, name, email, craft, item, issue) values ($1, 'Other', 'x@example.com', 'other', 'X', 'Y')`, [repNo1])
);
await expectError('repair craft constrained to known crafts', /check constraint|violates check/i, () =>
  db.query(`insert into public.repair_requests (repair_no, name, email, craft, item, issue) values ('REP-TEST-0002', 'Other', 'x@example.com', 'silk', 'X', 'Y')`)
);
await expectError('repair status constrained', /check constraint|violates check/i, () =>
  db.query(`insert into public.repair_requests (repair_no, name, email, craft, item, issue, status) values ('REP-TEST-0003', 'Other', 'x@example.com', 'other', 'X', 'Y', 'bogus')`)
);

// ---------------------------------------------------------------------------
section('Security hardening (000007)');

const secFns = await all(`
  select p.proname, coalesce(array_to_string(p.proconfig, ','), '') as cfg
  from pg_proc p join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.prosecdef
`);
const unpinned = secFns.filter((f) => !f.cfg.split(',').includes('search_path=""'));
check('every SECURITY DEFINER function pins an empty search_path', secFns.length > 0 && unpinned.length === 0, JSON.stringify(unpinned));

check('returns refund_amount is constrained non-negative',
  (await one(`select count(*)::int as n from pg_constraint where conname = 'returns_refund_amount_check'`)).n === 1);
await expectError('negative refund_amount rejected', /returns_refund_amount_check|check constraint/i, () =>
  db.query(`insert into public.returns (return_no, order_id, email, reason, refund_amount) values ('RT-TEST-NEG', $1, 'x@example.com', 'x', -5)`, [created2.order.id])
);
check('orders.admin_notes column exists with empty default',
  (await one(`select count(*)::int as n from information_schema.columns where table_schema = 'public' and table_name = 'orders' and column_name = 'admin_notes' and column_default = '''''::text'`)).n === 1);
check('reviews_one_per_user partial unique index exists',
  (await one(`select count(*)::int as n from pg_indexes where schemaname = 'public' and indexname = 'reviews_one_per_user'`)).n === 1);
const rvProd = (await one(`select id from public.products order by position limit 1`)).id;
await db.query(`insert into public.reviews (product_id, user_id, author_name, rating, title, body) values ($1, $2, 'Test Buyer', 5, 'First', 'First')`, [rvProd, userId]);
await expectError('second review by same user for same product rejected', /reviews_one_per_user|duplicate key/i, () =>
  db.query(`insert into public.reviews (product_id, user_id, author_name, rating, title, body) values ($1, $2, 'Test Buyer', 4, 'Again', 'Again')`, [rvProd, userId])
);
const guestOk = await one(`insert into public.reviews (product_id, user_id, author_name, rating, title, body) values ($1, null, 'Guest', 5, 'Guest review', 'Guest review') returning id`, [rvProd]);
check('guest reviews (user_id null) still allowed repeatedly', !!guestOk.id);

await db.query(`create table public._priv_probe (id int)`);
const probePrivs = await one(`
  select has_table_privilege('anon', 'public._priv_probe', 'select') as anon_sel,
         has_table_privilege('authenticated', 'public._priv_probe', 'select') as auth_sel,
         has_table_privilege('service_role', 'public._priv_probe', 'select') as svc_sel
`);
check('new public tables default to service_role only', probePrivs.anon_sel === false && probePrivs.auth_sel === false && probePrivs.svc_sel === true, JSON.stringify(probePrivs));
await db.query(`drop table public._priv_probe`);

// ---------------------------------------------------------------------------
section('Admin coverage (000009)');

// Product media + variants are synced from the products jsonb columns.
const prodCount = (await one(`select count(*)::int as n from public.products`)).n;
const imgTotal = (await one(`select count(*)::int as n from public.product_images`)).n;
check('product_images backfilled from the catalogue', imgTotal >= prodCount, `${imgTotal} images / ${prodCount} products`);
const varTotal = (await one(`select count(*)::int as n from public.product_variants`)).n;
check('product_variants backfilled from the catalogue', varTotal > 0, String(varTotal));
const missingImages = await one(`
  select count(*)::int as n from public.products p
  where not exists (select 1 from public.product_images i where i.product_id = p.id)
    and (coalesce(p.image->>'src', '') <> '' or jsonb_array_length(p.gallery) > 0)
`);
check('no product with photos is missing image rows', missingImages.n === 0, JSON.stringify(missingImages));
const primCount = (await one(`select count(*)::int as n from public.product_images where product_id = $1 and is_primary`, [prod.id])).n;
check('exactly one primary photo per product', primCount === 1, String(primCount));
const firstSrc = (await one(`select src from public.product_images where product_id = $1 order by sort_order limit 1`, [prod.id])).src;
check('primary photo is the first gallery entry', firstSrc === (prod.image?.src || prod.gallery?.[0]?.src), `${firstSrc}`);
const variantRows = await all(`select variant from public.product_variants where product_id = $1 order by sort_order`, [prod.id]);
check(
  'product_variants matches products.variants',
  variantRows.length === prod.variants.length && variantRows.map((r) => r.variant).join('|') === prod.variants.join('|'),
  JSON.stringify(variantRows.map((r) => r.variant)),
);

// Updating gallery / variants re-syncs the child tables (dupes dropped, empty skipped).
const syncProd = await one(`select image, gallery from public.products where id = $1`, [prod.id]);
const origImageSrc = String(syncProd.image?.src || '');
const origGallery = JSON.stringify(syncProd.gallery ?? []);
const origImageCount = (await one(`select count(*)::int as n from public.product_images where product_id = $1`, [prod.id])).n;
const newGallery = JSON.stringify([
  { src: origImageSrc || '/assets/test-a.jpg', alt: 'Main' },
  { src: '', alt: 'skipped' },
  { src: '/assets/test-b.jpg', alt: 'Second' },
  { src: origImageSrc || '/assets/test-a.jpg', alt: 'duplicate' },
]);
await db.query(`update public.products set gallery = $1::jsonb, variants = $2::jsonb where id = $3`, [
  newGallery,
  JSON.stringify(['Alpha', 'Beta']),
  prod.id,
]);
const synced = await all(`select src, sort_order, is_primary from public.product_images where product_id = $1 order by sort_order`, [prod.id]);
const syncedVariants = await all(`select variant from public.product_variants where product_id = $1 order by sort_order`, [prod.id]);
check(
  'gallery update re-syncs product_images (deduped, empty skipped)',
  synced.length === 2 && synced[0].is_primary === true && synced[0].sort_order === 0 && synced[1].sort_order === 1,
  JSON.stringify(synced),
);
check('variants update re-syncs product_variants', syncedVariants.map((r) => r.variant).join(',') === 'Alpha,Beta', JSON.stringify(syncedVariants));
await db.query(`update public.products set gallery = $1::jsonb where id = $2`, [origGallery, prod.id]);
const restored = (await one(`select count(*)::int as n from public.product_images where product_id = $1`, [prod.id])).n;
check('restoring the gallery restores its image rows', restored === origImageCount, `${restored} vs ${origImageCount}`);

await expectError('product_images rejects an empty src', /check constraint|violates check/i, () =>
  db.query(`insert into public.product_images (product_id, src) values ($1, '')`, [prod.id])
);

// Addresses
const addr1 = await one(
  `insert into public.addresses (user_id, name, phone, door, address, city, state, pincode, is_default)
   values ($1, 'Test Buyer', '9840012345', '12A', '1 Test Street', 'Chennai', 'Tamil Nadu', '600002', true) returning *`,
  [userId],
);
check('first address saved as default', addr1.is_default === true, JSON.stringify(addr1).slice(0, 160));
const addr2 = await one(
  `insert into public.addresses (user_id, name, phone, address, city, state, pincode)
   values ($1, 'Test Buyer', '9840012345', '2 Test Street', 'Chennai', 'Tamil Nadu', '600003') returning *`,
  [userId],
);
check('second address is not default', addr2.is_default === false, String(addr2.is_default));
await expectError('only one default address per user', /addresses_one_default|duplicate key/i, () =>
  db.query(`insert into public.addresses (user_id, name, phone, address, city, state, pincode, is_default) values ($1, 'X', '9840012345', '3 St', 'Chennai', 'TN', '600004', true)`, [userId])
);
await expectError('address pincode must be 6 digits', /addresses_pincode_check|check constraint/i, () =>
  db.query(`insert into public.addresses (user_id, name, phone, address, city, state, pincode) values ($1, 'X', '9840012345', '3 St', 'Chennai', 'TN', '123')`, [userId])
);

// Carts + cart items
const cartA = await one(`insert into public.carts (token, status) values ('cart_test_token_a', 'active') returning *`);
await db.query(`insert into public.cart_items (cart_id, product_id, variant, qty) values ($1, $2, $3, 3)`, [cartA.id, prod.id, variant0]);
await expectError('duplicate cart line rejected', /cart_items_cart_id_product_id_variant_key|duplicate key/i, () =>
  db.query(`insert into public.cart_items (cart_id, product_id, variant, qty) values ($1, $2, $3, 1)`, [cartA.id, prod.id, variant0])
);
await expectError('cart qty capped at 99', /cart_items_qty_check|check constraint/i, () =>
  db.query(`insert into public.cart_items (cart_id, product_id, variant, qty) values ($1, $2, $3, 100)`, [cartA.id, prod.id, 'Another'])
);
await one(`insert into public.carts (user_id, token, status) values ($1, 'cart_user_a', 'active')`, [userId]);
await expectError('one active cart per signed-in user', /carts_one_active_per_user|duplicate key/i, () =>
  db.query(`insert into public.carts (user_id, token, status) values ($1, 'cart_user_b', 'active')`, [userId])
);
await db.query(`delete from public.carts where id = $1`, [cartA.id]);
const orphanItems = (await one(`select count(*)::int as n from public.cart_items where cart_id = $1`, [cartA.id])).n;
check('deleting a cart removes its items', orphanItems === 0, String(orphanItems));

// Wishlists
await one(`insert into public.wishlists (user_id, product_id) values ($1, $2) returning id`, [userId, prod.id]);
await expectError('one wishlist row per user + product', /wishlists_user_id_product_id_key|duplicate key/i, () =>
  db.query(`insert into public.wishlists (user_id, product_id) values ($1, $2)`, [userId, prod.id])
);

// Refunds
const rf1 = (await one(`select public.next_refund_no() as v`)).v;
const rf2 = (await one(`select public.next_refund_no() as v`)).v;
check(
  'next_refund_no formats RF-YYMMDD-NNNN and increments',
  /^RF-\d{6}-\d{4}$/.test(rf1) && rf2 !== rf1 && Number(rf2.slice(-4)) === Number(rf1.slice(-4)) + 1,
  rf1 + ' / ' + rf2,
);
const refundRow = await one(`insert into public.refunds (refund_no, order_id, amount) values ($1, $2, 100.5) returning *`, [rf1, created2.order.id]);
check(
  'refund row saved with manual provider and processed status',
  refundRow.provider === 'manual' && refundRow.status === 'processed' && Number(refundRow.amount) === 100.5,
  JSON.stringify(refundRow).slice(0, 200),
);
await expectError('refund amount must be positive', /refunds_amount_check|check constraint/i, () =>
  db.query(`insert into public.refunds (refund_no, order_id, amount) values ('RF-TEST-0001', $1, -1)`, [created2.order.id])
);
await expectError('refund provider constrained', /refunds_provider_check|check constraint/i, () =>
  db.query(`insert into public.refunds (refund_no, order_id, amount, provider) values ('RF-TEST-0002', $1, 10, 'paypal')`, [created2.order.id])
);

// Showrooms
const showroom = await one(`select * from public.showrooms where slug = 'spencer-plaza'`);
check(
  'Chennai showroom seeded and active',
  Boolean(showroom) && showroom.is_active === true && showroom.pincode === '600002' && showroom.phone !== '' && showroom.hours !== '',
  JSON.stringify(showroom).slice(0, 200),
);
await expectError('showroom slug must be kebab-case', /showrooms_slug_check|check constraint/i, () =>
  db.query(`insert into public.showrooms (slug, name, address) values ('Not A Slug', 'X', 'Y')`)
);
await expectError('showroom slug must be unique', /showrooms_slug_key|duplicate key/i, () =>
  db.query(`insert into public.showrooms (slug, name, address) values ('spencer-plaza', 'X', 'Y')`)
);

// Stories
const story = await one(
  `insert into public.stories (slug, title, status, tags) values ('test-story', 'Test Story', 'published', '["Kashmir","weaving"]') returning *`
);
check(
  'published story saved with tags',
  story.status === 'published' && Array.isArray(story.tags) && story.tags.length === 2,
  JSON.stringify(story).slice(0, 200),
);
await expectError('story slug must be kebab-case', /stories_slug_check|check constraint/i, () =>
  db.query(`insert into public.stories (slug, title) values ('Not A Slug', 'X')`)
);
await expectError('story status constrained', /stories_status_check|check constraint/i, () =>
  db.query(`insert into public.stories (slug, title, status) values ('test-story-2', 'X', 'bogus')`)
);
await expectError('story tags must be a json array', /stories_tags_check|check constraint/i, () =>
  db.query(`insert into public.stories (slug, title, tags) values ('test-story-3', 'X', '{"a":1}')`)
);
await db.query(`delete from public.stories where slug = 'test-story'`);

// shipping alias view
const shipCounts = await one(
  `select (select count(*)::int from public.shipping) as v, (select count(*)::int from public.shipments) as s`
);
check('shipping view mirrors shipments', shipCounts.v === shipCounts.s, JSON.stringify(shipCounts));

// Privileges and RLS for every new table
const newTables = ['product_images', 'product_variants', 'addresses', 'carts', 'cart_items', 'wishlists', 'refunds', 'showrooms', 'stories', 'rate_limits', 'email_verifications'];
const privRows = await all(
  `select c.relname,
          has_table_privilege('anon', 'public.' || c.relname, 'select') as anon_sel,
          has_table_privilege('authenticated', 'public.' || c.relname, 'select') as auth_sel,
          has_table_privilege('service_role', 'public.' || c.relname, 'select') as svc_sel,
          c.relrowsecurity as rls
   from pg_class c join pg_namespace n on n.oid = c.relnamespace
   where n.nspname = 'public' and c.relname = any($1) and c.relkind = 'r'`,
  [newTables],
);
check('all new tables exist', privRows.length === newTables.length, `${privRows.length}/${newTables.length}: ${JSON.stringify(privRows.map((r) => r.relname))}`);
const badPrivs = privRows.filter((r) => r.anon_sel === true || r.auth_sel === true || r.svc_sel !== true);
check('new tables are service_role only', badPrivs.length === 0, JSON.stringify(badPrivs));
const noRls = privRows.filter((r) => r.rls !== true);
check('RLS enabled on all new tables', noRls.length === 0, JSON.stringify(noRls));

const viewPrivs = await one(`
  select has_table_privilege('anon', 'public.shipping', 'select') as anon_sel,
         has_table_privilege('service_role', 'public.shipping', 'select') as svc_sel
`);
check('shipping view is service_role only', viewPrivs.anon_sel === false && viewPrivs.svc_sel === true, JSON.stringify(viewPrivs));

const seqPrivs = await one(`
  select has_sequence_privilege('anon', 'public.refund_no_seq', 'usage') as anon_use,
         has_sequence_privilege('service_role', 'public.refund_no_seq', 'usage') as svc_use
`);
check('refund_no_seq usage limited to service_role', seqPrivs.anon_use === false && seqPrivs.svc_use === true, JSON.stringify(seqPrivs));

const fnPrivs = await one(`
  select has_function_privilege('anon', 'public.next_refund_no()', 'execute') as anon_exec,
         has_function_privilege('anon', 'public.sync_product_children()', 'execute') as sync_anon_exec,
         has_function_privilege('service_role', 'public.next_refund_no()', 'execute') as svc_exec,
         has_function_privilege('service_role', 'public.sync_product_children()', 'execute') as sync_svc_exec
`);
check(
  'new functions execute only as service_role',
  fnPrivs.anon_exec === false && fnPrivs.sync_anon_exec === false && fnPrivs.svc_exec === true && fnPrivs.sync_svc_exec === true,
  JSON.stringify(fnPrivs),
);

// Abuse resistance + COD reservations (000010)
const rl1 = (await one(`select public.hit_rate_limit('test_bucket', 'k1', 2, 600) as v`)).v;
const rl2 = (await one(`select public.hit_rate_limit('test_bucket', 'k1', 2, 600) as v`)).v;
const rl3 = (await one(`select public.hit_rate_limit('test_bucket', 'k1', 2, 600) as v`)).v;
check(
  'hit_rate_limit allows up to the limit then blocks with retry_after',
  rl1.allowed === true && rl1.hits === 1 && rl2.allowed === true && rl2.hits === 2 && rl3.allowed === false && rl3.hits === 3 && rl3.retry_after > 0,
  JSON.stringify({ rl1, rl2, rl3 }),
);

const codProd = await one(
  `select * from public.products where id <> $1 and price is not null and jsonb_array_length(variants) > 0 order by id limit 1`,
  [prod.id],
);
const codVariant = codProd.variants[0];
await db.query(`insert into public.inventory (product_id, variant, stock) values ($1, $2, 2)
  on conflict (product_id, variant) do update set stock = 2`, [codProd.id, codVariant]);
const codCustomer = { ...baseCustomer, email: 'cod-reserve@example.com' };
const codOrder = (await one(`select public.create_order($1::jsonb) as v`, [
  orderPayload({ payment_method: 'cod', coupon_code: null, customer: codCustomer, items: [{ product_id: codProd.id, variant: codVariant, qty: 1 }] }),
])).v;
check(
  'COD order reserves stock with an expiry and decrements inventory',
  Boolean(codOrder.order?.stock_reserved_until) &&
    (await one(`select stock from public.inventory where product_id = $1 and variant = $2`, [codProd.id, codVariant])).stock === 1,
  JSON.stringify({ reserved: codOrder.order?.stock_reserved_until }),
);
const confirmed = (await one(`select public.set_order_status($1::uuid, 'confirmed', null) as v`, [codOrder.order.id])).v;
check('confirming a COD order clears the stock reservation', confirmed.order?.stock_reserved_until === null && confirmed.order?.status === 'confirmed');

const codOrder2 = (await one(`select public.create_order($1::jsonb) as v`, [
  orderPayload({ payment_method: 'cod', coupon_code: null, customer: codCustomer, items: [{ product_id: codProd.id, variant: codVariant, qty: 1 }] }),
])).v;
await db.query(`update public.orders set stock_reserved_until = now() - interval '1 minute' where id = $1`, [codOrder2.order.id]);
const expired = (await one(`select public.expire_stale_cod_reservations(10) as v`)).v;
const stale = await one(`select o.status, o.payment_status, o.stock_reserved_until, p.status as pay_status from public.orders o join public.payments p on p.order_id = o.id where o.id = $1`, [codOrder2.order.id]);
const stockBack = (await one(`select stock from public.inventory where product_id = $1 and variant = $2`, [codProd.id, codVariant])).stock;
check(
  'expire_stale_cod_reservations cancels the order, cancels payment and restores stock',
  expired.expired >= 1 && stale.status === 'cancelled' && stale.pay_status === 'cancelled' && stale.stock_reserved_until === null && stockBack === 1,
  JSON.stringify({ expired, stale, stockBack }),
);

const abusePrivs = await one(`
  select has_function_privilege('anon', 'public.hit_rate_limit(text, text, integer, integer)', 'execute') as anon_exec,
         has_function_privilege('service_role', 'public.hit_rate_limit(text, text, integer, integer)', 'execute') as svc_exec
`);
check('hit_rate_limit executes only as service_role', abusePrivs.anon_exec === false && abusePrivs.svc_exec === true, JSON.stringify(abusePrivs));

// ---------------------------------------------------------------------------
console.log('\n' + '-'.repeat(60));
if (failures.length) {
  console.error(failures.length + ' check(s) failed, ' + passed + ' passed');
  for (const f of failures) console.error('  - ' + f);
  process.exit(1);
}
console.log('All ' + passed + ' SQL checks passed.');
await db.close();
