#!/usr/bin/env node
// End-to-end smoke test against a running Kashmir Emporium API gateway.
//
// Usage:
//   API_URL=https://YOUR-PROJECT-REF.supabase.co/functions/v1/api npm run smoke
//   (or fill API_URL, SMOKE_ADMIN_EMAIL / SMOKE_ADMIN_PASSWORD, optionally
//    SUPABASE_ANON_KEY and SMOKE_TURNSTILE_TOKEN in .env; admin creds fall back
//    to ADMIN_EMAIL / ADMIN_PASSWORD). If the target API enforces Turnstile, set
//    SMOKE_TURNSTILE_TOKEN to a token accepted by that target (e.g. a Cloudflare
//    test-secret dummy token on staging); every JSON request body receives it.
//
// WARNING: this script WRITES to the target project. It creates a temporary
// category, product, coupon, two customer accounts (one unverified signup, one
// pre-verified through /admin/users), order, shipment, return, review, contact
// message, help page, image credit, repair request and tracked inventory row
// (untracked again during the run). Two orders are placed: one is returned
// (not deletable through the API), the second is cancelled then deleted. It
// enables bank transfer payments during the run and restores the original
// payment_methods setting afterwards. It deletes everything it can through the
// API, but a completed return cannot be deleted through the API, so one
// "returned" order (with its payment/shipment/return rows) and one uploaded 1x1
// PNG in the `products` storage bucket are left behind. Use it on a staging
// project or clean those rows from the Supabase dashboard afterwards.
//
// Requires the 46-product seeded catalogue and a superadmin account
// (npm run create-admin).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function loadDotEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const rawLine of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

loadDotEnv(path.join(ROOT, '.env'));

const API = String(process.env.API_URL ?? '').trim().replace(/\/+$/, '');
if (!API) {
  console.error('API_URL is required, e.g. https://YOUR-PROJECT-REF.supabase.co/functions/v1/api');
  console.error('Set it in .env (see .env.example) or the environment.');
  process.exit(1);
}

const ADMIN_EMAIL = String(process.env.SMOKE_ADMIN_EMAIL || process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const ADMIN_PASSWORD = String(process.env.SMOKE_ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || '');
if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('Admin credentials are required: set SMOKE_ADMIN_EMAIL + SMOKE_ADMIN_PASSWORD');
  console.error('(or ADMIN_EMAIL + ADMIN_PASSWORD) to the superadmin account created by `npm run create-admin`.');
  process.exit(1);
}

const APKEY = String(process.env.SUPABASE_ANON_KEY ?? '').trim();
const TURNSTILE_TOKEN = String(process.env.SMOKE_TURNSTILE_TOKEN ?? '').trim();

const state = { passed: 0, failed: 0, failures: [] };
const cleanups = [];

function short(value) {
  let text;
  try {
    text = typeof value === 'string' ? value : JSON.stringify(value);
  } catch {
    text = String(value);
  }
  if (text === undefined || text === null) text = String(value);
  return text.length > 240 ? text.slice(0, 237) + '...' : text;
}

function check(name, ok, detail = '') {
  if (ok) {
    state.passed += 1;
    console.log(`PASS  ${name}`);
  } else {
    state.failed += 1;
    state.failures.push(name);
    console.log(`FAIL  ${name}${detail ? ` — ${short(detail)}` : ''}`);
  }
  return Boolean(ok);
}

class StepFailure extends Error {}

function ensure(name, value) {
  const ok = Boolean(value);
  check(name, ok);
  if (!ok) throw new StepFailure(name);
  return value;
}

async function call(method, pathname, { token, body, headers } = {}) {
  const h = { Accept: 'application/json', ...(headers ?? {}) };
  if (APKEY) h.apikey = APKEY;
  if (token) h.Authorization = `Bearer ${token}`;
  let payload;
  if (body !== undefined) {
    h['Content-Type'] = 'application/json';
    const outBody =
      TURNSTILE_TOKEN && body && typeof body === 'object' && !Array.isArray(body)
        ? { ...body, turnstile_token: TURNSTILE_TOKEN }
        : body;
    payload = JSON.stringify(outBody);
  }
  let res;
  try {
    res = await fetch(API + pathname, { method, headers: h, body: payload });
  } catch (err) {
    throw new Error(`Network error on ${method} ${pathname}: ${err?.message || err}`);
  }
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  return { status: res.status, ok: res.ok, data, headers: res.headers };
}

async function callOk(name, method, pathname, opts = {}, expected = [200]) {
  const res = await call(method, pathname, opts);
  const ok = expected.includes(res.status);
  check(name, ok, `HTTP ${res.status} — ${short(res.data)}`);
  if (!ok) throw new StepFailure(name);
  return res;
}

async function expectStatus(name, method, pathname, opts, expected) {
  const res = await call(method, pathname, opts);
  check(name, res.status === expected, `expected ${expected}, got ${res.status} — ${short(res.data)}`);
  return res;
}

function addCleanup(label, method, pathname, opts, expected = [200]) {
  cleanups.push({
    label,
    run: async () => {
      const res = await call(method, pathname, typeof opts === 'function' ? opts() : opts);
      check(`cleanup: ${label}`, expected.includes(res.status), `HTTP ${res.status} — ${short(res.data)}`);
    },
  });
}

async function runCleanups() {
  if (cleanups.length === 0) return;
  console.log('\nCleanup:');
  for (const item of cleanups.reverse()) {
    try {
      await item.run();
    } catch (err) {
      check(`cleanup: ${item.label}`, false, err?.message || String(err));
    }
  }
}

const tag = Date.now().toString(36).toLowerCase() + Math.random().toString(36).slice(2, 4);
const PRODUCT_TAG = tag;
const customerEmail = `smoke.${tag}@example.com`;
const customerPassword = 'Smoke-Test-Pass-123!';
const newCustomerPassword = 'Smoke-Test-Pass-456!';
const signupEmail = `smoke.signup.${tag}@example.com`;
const signupPassword = 'Smoke-Test-Pass-789!';
const PNG_1X1 =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

const results = { orderNo: null, returnNo: null, uploadedFile: null };

async function main() {
  console.log(`Smoke testing ${API}`);
  console.log(`Run id: ${tag}\n`);

  // -------------------------------------------------------------------------
  // 1. Health, CORS and public catalogue
  // -------------------------------------------------------------------------
  const health = await callOk('GET /health responds', 'GET', '/health');
  check('health payload reports ok', health.data?.ok === true && typeof health.data?.service === 'string');

  const pre = await call(
    'OPTIONS',
    '/health',
    { headers: { Origin: 'https://example.com', 'Access-Control-Request-Method': 'GET' } },
  );
  check(
    'OPTIONS preflight returns 204 with CORS headers',
    pre.status === 204 && /GET/.test(pre.headers.get('access-control-allow-methods') || ''),
    `HTTP ${pre.status}`,
  );

  const root = await callOk('GET / returns API info', 'GET', '/');
  check('API root identifies the service', root.data?.ok === true && typeof root.data?.name === 'string');

  const productsRes = await callOk('GET /products (public catalogue)', 'GET', '/products');
  const products = Array.isArray(productsRes.data) ? productsRes.data : [];
  check('catalogue has the seeded products', products.length >= 46, `count=${products.length}`);
  check(
    'catalogue items use the compat shape',
    products.every(
      (p) =>
        p &&
        typeof p.id === 'string' &&
        typeof p.name === 'string' &&
        typeof p.image?.src === 'string' &&
        Array.isArray(p.variants) &&
        Array.isArray(p.details),
    ),
    'some items are missing id/name/image.src/variants/details',
  );

  const seed = products.find((p) => p.id === 'pash-embroidered-black-gold');
  check('seeded product "pash-embroidered-black-gold" is present', Boolean(seed), 'run the catalog seed migration');
  const reviewProduct = seed || products.find((p) => p && typeof p.id === 'string');
  if (!reviewProduct) throw new StepFailure('no product available for baseline checks');

  const categoriesRes = await callOk('GET /categories', 'GET', '/categories');
  const categories = Array.isArray(categoriesRes.data) ? categoriesRes.data : [];
  check(
    'categories seeded (pashmina, carpets, objects, neckscarf)',
    ['pashmina', 'carpets', 'objects', 'neckscarf'].every((slug) => categories.some((c) => c.slug === slug)),
    `got: ${categories.map((c) => c.slug).join(', ')}`,
  );

  const collectionsRes = await callOk('GET /collections', 'GET', '/collections');
  const collections = Array.isArray(collectionsRes.data) ? collectionsRes.data : [];
  check(
    'collections seeded',
    collections.length >= 1 && collections.every((c) => typeof c.slug === 'string' && Array.isArray(c.product_ids)),
    `count=${collections.length}`,
  );
  if (collections[0]) {
    const colRes = await callOk(
      `GET /collections/${collections[0].slug}`,
      'GET',
      `/collections/${encodeURIComponent(collections[0].slug)}`,
    );
    check(
      'collection detail returns a product list',
      colRes.data?.slug === collections[0].slug && Array.isArray(colRes.data?.products),
    );
  }

  const faqsRes = await callOk('GET /faqs', 'GET', '/faqs');
  const faqs = Array.isArray(faqsRes.data) ? faqsRes.data : [];
  check(
    '22 FAQs seeded across six sections',
    faqs.length === 22 && new Set(faqs.map((f) => f.category)).size === 6,
    `count=${faqs.length}`,
  );
  check(
    'FAQ no longer mentions cash on delivery',
    !faqs.some((f) => /cash on delivery/i.test(`${f.question || ''} ${f.answer || ''}`)),
    'COD FAQ still present',
  );

  const settingsRes = await callOk('GET /settings (public)', 'GET', '/settings');
  const pubSettings = settingsRes.data ?? {};
  check('cash on delivery is enabled in public settings', pubSettings.payment_methods?.cod?.enabled === true);
  check('store profile is populated', typeof pubSettings.store?.name === 'string' && pubSettings.store.name.length > 0);
  check(
    'shipping settings are numeric',
    typeof pubSettings.shipping?.flat === 'number' && typeof pubSettings.shipping?.free_from === 'number',
  );

  const baseReviews = await callOk(
    `GET /products/${reviewProduct.id}/reviews (public)`,
    'GET',
    `/products/${encodeURIComponent(reviewProduct.id)}/reviews`,
  );
  check(
    'review summary has average, count and distribution',
    typeof baseReviews.data?.average === 'number' &&
      typeof baseReviews.data?.count === 'number' &&
      typeof baseReviews.data?.distribution === 'object' &&
      Array.isArray(baseReviews.data?.reviews),
  );

  // -------------------------------------------------------------------------
  // 2. Auth: admin login, refresh, customer register, profile, password change
  // -------------------------------------------------------------------------
  await expectStatus('GET /auth/me without a token is 401', 'GET', '/auth/me', undefined, 401);
  await expectStatus(
    'POST /auth/login with a wrong password is 401',
    'POST',
    '/auth/login',
    { body: { email: ADMIN_EMAIL, password: 'definitely-not-the-password' } },
    401,
  );

  const adminLogin = await callOk('POST /auth/login (admin)', 'POST', '/auth/login', {
    body: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD },
  });
  let adminToken = adminLogin.data?.session?.access_token;
  ensure('admin login returns a session token', adminToken);
  check(
    'admin profile has an admin role',
    ['admin', 'superadmin'].includes(adminLogin.data?.profile?.role),
    `role=${adminLogin.data?.profile?.role}`,
  );

  const adminMe = await callOk('GET /auth/me (admin)', 'GET', '/auth/me', { token: adminToken });
  check('admin /auth/me reports admin rights', adminMe.data?.is_admin === true);

  const refreshToken = adminLogin.data?.session?.refresh_token;
  if (refreshToken) {
    const refreshed = await callOk('POST /auth/refresh rotates the admin session', 'POST', '/auth/refresh', {
      body: { refresh_token: refreshToken },
    });
    const freshToken = refreshed.data?.session?.access_token;
    if (check('refresh returns a new access token', typeof freshToken === 'string' && freshToken.length > 20)) {
      adminToken = freshToken;
    }
  } else {
    check('login returns a refresh token', false, 'session.refresh_token missing');
  }

  // Public signup must not issue a session before the email is verified.
  const signup = await callOk(
    'POST /auth/register creates an unverified customer without a session',
    'POST',
    '/auth/register',
    { body: { email: signupEmail, password: signupPassword, full_name: 'Smoke Signup', phone: '9876543210' } },
    [201],
  );
  const signupId = ensure('register returns the signup id', signup.data?.user?.id);
  check('registered profile has the customer role', signup.data?.profile?.role === 'customer');
  check(
    'register requires email verification and withholds a session',
    signup.data?.session === null && signup.data?.verification_required === true,
    `session=${signup.data?.session === null ? 'null' : 'present'} verification_required=${signup.data?.verification_required}`,
  );
  addCleanup('delete unverified signup', 'DELETE', `/admin/users/${signupId}`, () => ({ token: adminToken }));
  const unverifiedLogin = await expectStatus(
    'unverified signup login is rejected with 403',
    'POST',
    '/auth/login',
    { body: { email: signupEmail, password: signupPassword } },
    403,
  );
  check(
    'unverified login error is email_not_verified',
    unverifiedLogin.data?.code === 'email_not_verified',
    short(unverifiedLogin.data),
  );
  await expectStatus(
    'POST /auth/verify-email rejects an unknown token (400)',
    'POST',
    '/auth/verify-email',
    { body: { token: '0'.repeat(48) } },
    400,
  );
  const resend = await callOk('POST /auth/resend-verification returns a generic response', 'POST', '/auth/resend-verification', {
    body: { email: signupEmail },
  });
  check('resend-verification does not reveal account state', resend.data?.ok === true && !resend.data?.user, short(resend.data));

  // Public signup cannot be signed into without an inbox, so the checkout flow
  // uses a pre-verified customer created through the superadmin endpoint.
  const createdCustomer = await callOk(
    'POST /admin/users creates a pre-verified customer for checkout flows',
    'POST',
    '/admin/users',
    {
      token: adminToken,
      body: {
        email: customerEmail,
        password: customerPassword,
        role: 'customer',
        full_name: 'Smoke Buyer',
        phone: '9876543210',
      },
    },
    [201],
  );
  const customerId = ensure('admin customer create returns the customer id', createdCustomer.data?.user?.id);
  check('created customer profile has the customer role', createdCustomer.data?.user?.role === 'customer');
  addCleanup('delete smoke customer', 'DELETE', `/admin/users/${customerId}`, () => ({ token: adminToken }));
  const customerLogin = await callOk('POST /auth/login signs in the pre-verified customer', 'POST', '/auth/login', {
    body: { email: customerEmail, password: customerPassword },
  });
  let customerToken = customerLogin.data?.session?.access_token;
  ensure('customer has an access token', customerToken);

  const customerMe = await callOk('GET /auth/me (customer)', 'GET', '/auth/me', { token: customerToken });
  check(
    'customer /auth/me reports a customer profile',
    customerMe.data?.profile?.role === 'customer' && customerMe.data?.is_admin === false,
  );
  await expectStatus(
    'customer cannot use admin routes (403)',
    'GET',
    '/admin/users',
    { token: customerToken },
    403,
  );
  await expectStatus('anonymous cannot use admin routes (401)', 'GET', '/admin/users', undefined, 401);

  const patchMe = await callOk('PATCH /auth/me updates the profile', 'PATCH', '/auth/me', {
    token: customerToken,
    body: { full_name: 'Smoke Buyer Updated', phone: '9876500000' },
  });
  check(
    'profile changes are persisted',
    patchMe.data?.profile?.full_name === 'Smoke Buyer Updated' && patchMe.data?.profile?.phone === '9876500000',
  );

  await callOk('POST /auth/change-password updates the password', 'POST', '/auth/change-password', {
    token: customerToken,
    body: { current_password: customerPassword, new_password: newCustomerPassword },
  });
  const reLogin = await callOk('POST /auth/login with the new password', 'POST', '/auth/login', {
    body: { email: customerEmail, password: newCustomerPassword },
  });
  if (reLogin.data?.session?.access_token) customerToken = reLogin.data.session.access_token;
  check('re-login returns a customer session', reLogin.data?.profile?.role === 'customer' && Boolean(customerToken));
  await expectStatus(
    'the old password no longer works (401)',
    'POST',
    '/auth/login',
    { body: { email: customerEmail, password: customerPassword } },
    401,
  );

  // -------------------------------------------------------------------------
  // 3. Admin settings: enable bank transfer for the test, confirm COD can be
  // enabled/configured
  // -------------------------------------------------------------------------
  const adminSettings = await callOk('GET /admin/settings', 'GET', '/admin/settings', { token: adminToken });
  const originalPaymentMethods = adminSettings.data?.payment_methods;
  ensure('admin settings include payment_methods', originalPaymentMethods && typeof originalPaymentMethods === 'object');
  addCleanup(
    'restore payment_methods',
    'PUT',
    '/settings/payment_methods',
    () => ({ token: adminToken, body: originalPaymentMethods }),
  );

  const enableCod = await callOk('PUT /settings/payment_methods enables COD', 'PUT', '/settings/payment_methods', {
    token: adminToken,
    body: { cod: { enabled: true, message: 'Smoke test COD' } },
  });
  check(
    'COD is enabled with its message',
    enableCod.data?.value?.cod?.enabled === true && enableCod.data?.value?.cod?.message === 'Smoke test COD',
    short(enableCod.data),
  );

  const enableBank = await callOk('PUT /settings/payment_methods enables bank transfer', 'PUT', '/settings/payment_methods', {
    token: adminToken,
    body: {
      bank_transfer: {
        enabled: true,
        account_name: 'Kashmir Emporium Smoke',
        account_number: '123456789012',
        ifsc: 'HDFC0001234',
        bank_name: 'HDFC Bank',
        branch: 'Chennai',
        message: 'Smoke test bank transfer',
      },
    },
  });
  check(
    'bank transfer is enabled with account details',
    enableBank.data?.value?.bank_transfer?.enabled === true &&
      enableBank.data?.value?.bank_transfer?.account_number === '123456789012' &&
      enableBank.data?.value?.bank_transfer?.ifsc === 'HDFC0001234',
    short(enableBank.data),
  );
  const pubAfterBank = await callOk('GET /settings shows bank transfer enabled', 'GET', '/settings');
  check(
    'public settings expose the bank account details',
    pubAfterBank.data?.payment_methods?.bank_transfer?.enabled === true &&
      pubAfterBank.data?.payment_methods?.bank_transfer?.account_number === '123456789012',
  );

  // -------------------------------------------------------------------------
  // 4. Temporary category, product, upload and coupon
  // -------------------------------------------------------------------------
  const categorySlug = `smoke-test-${tag}`;
  const categoryRes = await callOk(
    'POST /categories creates a test category',
    'POST',
    '/categories',
    {
      token: adminToken,
      body: {
        label: `Smoke Test ${tag}`,
        slug: categorySlug,
        title: 'Smoke test category',
        lede: 'Temporary category created by scripts/smoke-test.mjs.',
        filters: ['Smoke'],
      },
    },
    [201],
  );
  check('category created with the expected slug', categoryRes.data?.slug === categorySlug);
  addCleanup('delete test category', 'DELETE', `/categories/${categorySlug}`, () => ({ token: adminToken }));

  const productId = `smoke-${PRODUCT_TAG}`;
  const productRes = await callOk(
    'POST /products creates a test product',
    'POST',
    '/products',
    {
      token: adminToken,
      body: {
        id: productId,
        name: `Smoke Test Piece ${tag}`,
        shortName: 'Smoke Piece',
        category: categorySlug,
        craft: 'Smoke test',
        price: 1500,
        image: { src: 'https://example.com/smoke-test.jpg', alt: 'Smoke test piece' },
        description: 'Temporary product created by scripts/smoke-test.mjs.',
        variants: ['Default'],
        details: 'Material: Test\nOrigin: Smoke test',
        lead: '3–5 days',
        badge: '',
      },
    },
    [201],
  );
  check(
    'product compat shape round-trips',
    productRes.data?.id === productId &&
      productRes.data?.price === 1500 &&
      Array.isArray(productRes.data?.variants) &&
      productRes.data.variants[0] === 'Default' &&
      Array.isArray(productRes.data?.details) &&
      productRes.data.details.length === 2 &&
      productRes.data.details[0][0] === 'Material' &&
      productRes.data.details[0][1] === 'Test' &&
      productRes.data?.image?.src === 'https://example.com/smoke-test.jpg',
  );
  if (productRes.data?.id) {
    addCleanup('delete test product', 'DELETE', `/products/${productId}`, () => ({ token: adminToken }));
  } else {
    throw new StepFailure('product creation returned no id');
  }

  const byCategory = await callOk(
    'GET /products?category= filters by category',
    'GET',
    `/products?category=${encodeURIComponent(categorySlug)}`,
  );
  check(
    'category filter returns only the test product',
    Array.isArray(byCategory.data) && byCategory.data.length === 1 && byCategory.data[0].id === productId,
  );

  const patchedProduct = await callOk('PATCH /products/:id updates a product', 'PATCH', `/products/${productId}`, {
    token: adminToken,
    body: { badge: 'Smoke' },
  });
  check(
    'partial product update keeps other fields',
    patchedProduct.data?.badge === 'Smoke' && patchedProduct.data?.price === 1500 && patchedProduct.data?.id === productId,
  );

  const upload = await callOk('POST /upload stores a product image', 'POST', '/upload', {
    token: adminToken,
    body: { name: 'smoke-test.png', data: PNG_1X1 },
  });
  check(
    'upload returns a public storage URL',
    typeof upload.data?.src === 'string' && upload.data.src.includes('/storage/v1/object/public/products/'),
    short(upload.data),
  );
  results.uploadedFile = upload.data?.src ?? null;

  const couponCode = `SMOKE${tag.toUpperCase()}`;
  const couponRes = await callOk(
    'POST /coupons creates a coupon',
    'POST',
    '/coupons',
    {
      token: adminToken,
      body: {
        code: couponCode,
        description: 'Smoke test coupon',
        discount_type: 'percent',
        discount_value: 10,
        min_order: 0,
        max_discount: 500,
        per_user_limit: 1,
      },
    },
    [201],
  );
  const couponId = ensure('coupon created with an id', couponRes.data?.id);
  check('coupon code is upper-cased and saved', couponRes.data?.code === couponCode);
  addCleanup('delete test coupon', 'DELETE', `/coupons/${couponId}`, () => ({ token: adminToken }));

  const val1500 = await callOk('POST /coupons/validate previews the discount', 'POST', '/coupons/validate', {
    body: { code: couponCode, subtotal: 1500 },
  });
  check('10% coupon gives 150 off 1500', val1500.data?.valid === true && Number(val1500.data?.discount) === 150);
  const valCap = await callOk('POST /coupons/validate caps the discount', 'POST', '/coupons/validate', {
    body: { code: couponCode, subtotal: 100000 },
  });
  check('max_discount caps the discount at 500', valCap.data?.valid === true && Number(valCap.data?.discount) === 500);
  const valBad = await callOk('POST /coupons/validate rejects unknown codes', 'POST', '/coupons/validate', {
    body: { code: 'NOT-A-REAL-CODE', subtotal: 1500 },
  });
  check('unknown coupon is reported invalid', valBad.data?.valid === false && typeof valBad.data?.error === 'string');

  // -------------------------------------------------------------------------
  // 5. Checkout, lookup, order detail
  // -------------------------------------------------------------------------
  const address = {
    name: 'Smoke Buyer',
    email: customerEmail,
    phone: '9876500000',
    door: '1',
    address: '1 Test Street',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600002',
    notes: 'Smoke test order',
  };

  const orderRes = await callOk(
    'POST /orders places an order (bank transfer + coupon)',
    'POST',
    '/orders',
    {
      token: customerToken,
      body: {
        items: [{ product_id: productId, variant: 'Default', qty: 2 }],
        customer: address,
        payment_method: 'bank_transfer',
        coupon_code: couponCode,
      },
    },
    [201],
  );
  const order1 = orderRes.data?.order;
  const payment1 = orderRes.data?.payment;
  const order1Id = ensure('order id present', order1?.id);
  ensure('order number present', order1?.order_no);
  check('order number uses KE-YYMMDD-NNNN', /^KE-\d{6}-\d{4}$/.test(String(order1.order_no)), order1.order_no);
  check(
    'pricing: subtotal 3000, discount 300, total = subtotal - discount + shipping',
    Number(order1.subtotal) === 3000 &&
      Number(order1.discount) === 300 &&
      Number(order1.total) === 3000 - 300 + Number(order1.shipping ?? 0),
    `subtotal=${order1.subtotal} discount=${order1.discount} shipping=${order1.shipping} total=${order1.total}`,
  );
  check(
    'order is linked to the customer account',
    order1.user_id === customerId && order1.email === customerEmail,
  );
  check(
    'order starts placed with payment pending',
    order1.status === 'placed' &&
      order1.payment_status === 'pending' &&
      order1.payment_method === 'bank_transfer' &&
      payment1?.status === 'pending' &&
      payment1?.provider === 'bank_transfer',
    `status=${order1.status} payment_status=${order1.payment_status} payment=${payment1?.status} provider=${payment1?.provider}`,
  );
  check(
    'order items snapshot product data',
    Array.isArray(orderRes.data?.items) &&
      orderRes.data.items.length === 1 &&
      orderRes.data.items[0].product_id === productId &&
      Number(orderRes.data.items[0].qty) === 2 &&
      Number(orderRes.data.items[0].line_total) === 3000,
  );
  check(
    'bank transfer instructions are returned',
    orderRes.data?.instructions?.method === 'bank_transfer' &&
      Array.isArray(orderRes.data.instructions.lines) &&
      orderRes.data.instructions.lines.length >= 2 &&
      orderRes.data.instructions.lines.some((l) => String(l).includes('123456789012')),
    short(orderRes.data?.instructions),
  );
  check('no Razorpay checkout is created for bank transfer', orderRes.data?.razorpay === null);
  results.orderNo = order1.order_no;

  // -------------------------------------------------------------------------
  // 5b. Inventory tracking (admin)
  // -------------------------------------------------------------------------
  await expectStatus('inventory requires admin (401)', 'GET', '/admin/inventory', {}, 401);

  const invPut = await callOk('PUT /admin/inventory/:productId tracks stock', 'PUT', `/admin/inventory/${productId}`, {
    token: adminToken,
    body: { variant: 'Default', stock: 5, low_stock_threshold: 2 },
  });
  check(
    'tracked row is stored with computed flags',
    invPut.data?.inventory?.product_id === productId &&
      invPut.data?.inventory?.variant === 'Default' &&
      invPut.data?.inventory?.stock === 5 &&
      invPut.data?.inventory?.low_stock_threshold === 2 &&
      invPut.data?.inventory?.low_stock === false &&
      invPut.data?.inventory?.out_of_stock === false,
    short(invPut.data),
  );

  const invList = await callOk('GET /admin/inventory lists the tracked row', 'GET', `/admin/inventory?product_id=${productId}`, {
    token: adminToken,
  });
  check(
    'inventory list includes product info and stock',
    invList.data?.total === 1 &&
      invList.data?.inventory?.[0]?.stock === 5 &&
      invList.data?.inventory?.[0]?.product?.id === productId &&
      invList.data?.inventory?.[0]?.product?.name === `Smoke Test Piece ${tag}`,
    short(invList.data),
  );

  const invDetail = await callOk(
    'GET /admin/inventory/:productId shows one product',
    'GET',
    `/admin/inventory/${productId}`,
    { token: adminToken },
  );
  check(
    'inventory product detail reports tracking',
    invDetail.data?.tracked === true && Array.isArray(invDetail.data?.inventory) && invDetail.data.inventory.length === 1,
  );

  await expectStatus(
    'inventory rejects an unknown variant (400)',
    'PUT',
    `/admin/inventory/${productId}`,
    { token: adminToken, body: { variant: 'Nope', stock: 1 } },
    400,
  );
  await expectStatus(
    'inventory rejects a negative stock (400)',
    'PUT',
    `/admin/inventory/${productId}`,
    { token: adminToken, body: { variant: 'Default', stock: -1 } },
    400,
  );
  await expectStatus(
    'inventory adjust on an untracked variant is 404',
    'POST',
    '/admin/inventory/adjust',
    { token: adminToken, body: { product_id: productId, variant: 'Nope', delta: 1 } },
    404,
  );

  const oversell = await call('POST', '/orders', {
    token: customerToken,
    body: { items: [{ product_id: productId, variant: 'Default', qty: 6 }], customer: address, payment_method: 'cod' },
  });
  check(
    'checkout above tracked stock is rejected (409 insufficient_stock)',
    oversell.status === 409 &&
      oversell.data?.code === 'insufficient_stock' &&
      Number(oversell.data?.details?.available) === 5,
    `HTTP ${oversell.status} ${short(oversell.data)}`,
  );

  const invAfterOversell = await callOk(
    'GET /admin/inventory?product_id= (unchanged after oversell)',
    'GET',
    `/admin/inventory?product_id=${productId}`,
    { token: adminToken },
  );
  check('failed checkout leaves stock untouched', invAfterOversell.data?.inventory?.[0]?.stock === 5);

  const invZero = await callOk('POST /admin/inventory/adjust removes stock', 'POST', '/admin/inventory/adjust', {
    token: adminToken,
    body: { product_id: productId, variant: 'Default', delta: -5 },
  });
  check(
    'adjusting to zero sets out_of_stock',
    invZero.data?.inventory?.stock === 0 && invZero.data?.inventory?.out_of_stock === true && invZero.data?.stock === 0,
    short(invZero.data),
  );

  const belowZero = await call('POST', '/admin/inventory/adjust', {
    token: adminToken,
    body: { product_id: productId, variant: 'Default', delta: -1 },
  });
  check(
    'adjusting below zero is rejected (409 insufficient_stock)',
    belowZero.status === 409 && belowZero.data?.code === 'insufficient_stock',
    `HTTP ${belowZero.status} ${short(belowZero.data)}`,
  );

  const outList = await callOk(
    'GET /admin/inventory?out_of_stock=true',
    'GET',
    `/admin/inventory?out_of_stock=true&product_id=${productId}`,
    { token: adminToken },
  );
  check(
    'out_of_stock filter finds the row',
    Array.isArray(outList.data?.inventory) &&
      outList.data.inventory.some((r) => r.product_id === productId && r.stock === 0),
  );

  const invBack = await callOk('POST /admin/inventory/adjust adds stock', 'POST', '/admin/inventory/adjust', {
    token: adminToken,
    body: { product_id: productId, variant: 'Default', delta: 3 },
  });
  check('adding stock clears out_of_stock', invBack.data?.inventory?.stock === 3 && invBack.data?.inventory?.out_of_stock === false);

  const invLowPatch = await callOk(
    'PATCH /admin/inventory/:productId raises the threshold',
    'PATCH',
    `/admin/inventory/${productId}`,
    { token: adminToken, body: { variant: 'Default', low_stock_threshold: 3 } },
  );
  check('threshold change flags low stock', invLowPatch.data?.inventory?.low_stock === true && invLowPatch.data?.inventory?.stock === 3);

  const lowList = await callOk(
    'GET /admin/inventory?low_stock=true',
    'GET',
    `/admin/inventory?low_stock=true&product_id=${productId}`,
    { token: adminToken },
  );
  check(
    'low_stock filter finds the row',
    Array.isArray(lowList.data?.inventory) &&
      lowList.data.inventory.some((r) => r.product_id === productId && r.low_stock === true),
  );

  const invThresholdBack = await callOk(
    'PATCH /admin/inventory/:productId restores the threshold',
    'PATCH',
    `/admin/inventory/${productId}`,
    { token: adminToken, body: { variant: 'Default', low_stock_threshold: 2 } },
  );
  check(
    'lowering the threshold clears low_stock',
    invThresholdBack.data?.inventory?.low_stock === false && invThresholdBack.data?.inventory?.stock === 3,
  );

  cleanups.push({
    label: 'delete smoke order-1 notifications',
    run: async () => {
      const list = await call('GET', `/notifications?order_id=${order1Id}&limit=200`, { token: adminToken });
      if (list.status !== 200) {
        check('cleanup: list notifications for order 1', false, `HTTP ${list.status} — ${short(list.data)}`);
        return;
      }
      const rows = list.data?.notifications ?? [];
      for (const row of rows) {
        const del = await call('DELETE', `/notifications/${row.id}`, { token: adminToken });
        check('cleanup: delete order-1 notification', del.status === 200, `HTTP ${del.status}`);
      }
    },
  });

  const myOrders = await callOk('GET /orders (customer sees own orders)', 'GET', '/orders', {
    token: customerToken,
  });
  check(
    'customer order list includes the new order',
    Array.isArray(myOrders.data?.orders) && myOrders.data.orders.some((o) => o.id === order1Id),
  );

  const adminOrders = await callOk(
    'GET /orders?email= (admin filter)',
    'GET',
    `/orders?email=${encodeURIComponent(customerEmail)}`,
    { token: adminToken },
  );
  check(
    'admin order filter finds the order',
    Array.isArray(adminOrders.data?.orders) && adminOrders.data.orders.some((o) => o.id === order1Id),
  );

  const detail = await callOk('GET /orders/:id (customer)', 'GET', `/orders/${order1Id}`, { token: customerToken });
  check(
    'order detail bundles items, payment, instructions',
    detail.data?.order?.id === order1Id &&
      detail.data?.items?.length === 1 &&
      detail.data?.payment?.id === payment1?.id &&
      detail.data?.instructions?.method === 'bank_transfer' &&
      detail.data?.shipment === null &&
      Array.isArray(detail.data?.returns),
  );
  check(
    'public payment hides Razorpay internals and raw payloads',
    Boolean(detail.data?.payment) &&
      !('razorpay_signature' in detail.data.payment) &&
      !('razorpay_payment_id' in detail.data.payment) &&
      !('raw' in detail.data.payment),
  );
  await expectStatus(
    'anonymous order access is 404',
    'GET',
    `/orders/${order1Id}`,
    undefined,
    404,
  );

  const lookup = await callOk('POST /orders/lookup (order number + email)', 'POST', '/orders/lookup', {
    body: { order_no: order1.order_no, email: customerEmail },
  });
  check('lookup returns the matching order', lookup.data?.order?.id === order1Id);
  await expectStatus(
    'lookup with the wrong email is 404',
    'POST',
    '/orders/lookup',
    { body: { order_no: order1.order_no, email: 'nobody@example.com' } },
    404,
  );

  const lookupPhone = await callOk('POST /orders/lookup (order number + phone)', 'POST', '/orders/lookup', {
    body: { order_no: order1.order_no, phone: address.phone },
  });
  check('phone lookup returns the matching order', lookupPhone.data?.order?.id === order1Id);
  const lookupContact = await callOk(
    'POST /orders/lookup (lowercase number + email_or_phone with +91 formatting)',
    'POST',
    '/orders/lookup',
    { body: { order_no: order1.order_no.toLowerCase(), email_or_phone: '+91 98765 00000' } },
  );
  check('phone lookup compares the last 10 digits', lookupContact.data?.order?.id === order1Id);
  await expectStatus(
    'lookup with the wrong phone is 404',
    'POST',
    '/orders/lookup',
    { body: { order_no: order1.order_no, phone: '9000000000' } },
    404,
  );
  await expectStatus(
    'lookup without email or phone is 400',
    'POST',
    '/orders/lookup',
    { body: { order_no: order1.order_no } },
    400,
  );

  // -------------------------------------------------------------------------
  // 6. Bank transfer payment proof + admin verification
  // -------------------------------------------------------------------------
  const proof = await callOk('POST /orders/:id/payment-proof submits a bank reference', 'POST', `/orders/${order1Id}/payment-proof`, {
    token: customerToken,
    body: { bank_reference: 'SMKREF123456', notes: 'Paid via bank transfer (smoke test)' },
  });
  check(
    'payment moves to pending_verification',
    proof.data?.payment?.status === 'pending_verification' &&
      proof.data?.order?.payment_status === 'pending_verification',
    `payment=${proof.data?.payment?.status} order=${proof.data?.order?.payment_status}`,
  );

  const paymentsList = await callOk('GET /payments?order_id= (admin)', 'GET', `/payments?order_id=${order1Id}`, {
    token: adminToken,
  });
  const listedPayment = (paymentsList.data?.payments ?? []).find((p) => p.id === payment1?.id);
  const paymentId = ensure('payment listed for the order', listedPayment?.id);
  check('proof details are stored on the payment', listedPayment?.bank_reference === 'SMKREF123456');

  const verify = await callOk('POST /payments/:id/verify marks the payment paid', 'POST', `/payments/${paymentId}/verify`, {
    token: adminToken,
    body: { note: 'Verified by smoke test' },
  });
  check(
    'payment verified and order confirmed',
    verify.data?.payment?.status === 'verified' &&
      verify.data?.order?.payment_status === 'paid' &&
      verify.data?.order?.status === 'confirmed',
    `payment=${verify.data?.payment?.status} order=${verify.data?.order?.status}/${verify.data?.order?.payment_status}`,
  );
  const verifyAgain = await callOk('POST /payments/:id/verify is idempotent', 'POST', `/payments/${paymentId}/verify`, {
    token: adminToken,
    body: {},
  });
  check('second verify reports already', verifyAgain.data?.already === true);

  // -------------------------------------------------------------------------
  // 7. Shipment + delivery
  // -------------------------------------------------------------------------
  const shipmentRes = await callOk(
    'POST /orders/:id/shipment creates a shipment',
    'POST',
    `/orders/${order1Id}/shipment`,
    {
      token: adminToken,
      body: {
        carrier: 'Smoke Express',
        tracking_number: `SMK${tag.toUpperCase()}`,
        tracking_url: `https://example.com/track/${tag}`,
      },
    },
    [201],
  );
  const shipmentId = ensure('shipment id present', shipmentRes.data?.shipment?.id);
  check(
    'order moves to shipped with tracking',
    shipmentRes.data?.order?.status === 'shipped' &&
      shipmentRes.data?.shipment?.status === 'in_transit' &&
      shipmentRes.data?.shipment?.tracking_number === `SMK${tag.toUpperCase()}`,
    `order=${shipmentRes.data?.order?.status} shipment=${shipmentRes.data?.shipment?.status}`,
  );

  const custShipment = await callOk('GET /orders/:id/shipment (customer)', 'GET', `/orders/${order1Id}/shipment`, {
    token: customerToken,
  });
  check('customer can read the shipment', custShipment.data?.shipment?.id === shipmentId);
  const allShipments = await callOk('GET /shipments (admin list)', 'GET', `/shipments?order_id=${order1Id}`, {
    token: adminToken,
  });
  check(
    'admin shipment list includes it',
    Array.isArray(allShipments.data?.shipments) && allShipments.data.shipments.some((s) => s.id === shipmentId),
  );

  const delivered = await callOk('PATCH /shipments/:id marks delivered', 'PATCH', `/shipments/${shipmentId}`, {
    token: adminToken,
    body: { status: 'delivered' },
  });
  check(
    'delivery completes the order',
    delivered.data?.shipment?.status === 'delivered' &&
      Boolean(delivered.data?.shipment?.delivered_at) &&
      delivered.data?.order?.status === 'delivered',
    `shipment=${delivered.data?.shipment?.status} order=${delivered.data?.order?.status}`,
  );

  // -------------------------------------------------------------------------
  // 8. Return -> approve -> receive -> refund
  // -------------------------------------------------------------------------
  const returnRes = await callOk(
    'POST /returns opens a return request',
    'POST',
    '/returns',
    {
      token: customerToken,
      body: {
        order_no: order1.order_no,
        email: customerEmail,
        reason: 'Smoke test return',
        details: 'Testing the returns flow end to end.',
      },
    },
    [201],
  );
  const ret = returnRes.data?.return;
  const returnId = ensure('return id present', ret?.id);
  check(
    'return number uses RET-YYMMDD-NNNN',
    /^RET-\d{6}-\d{4}$/.test(String(ret?.return_no)) && ret?.status === 'requested',
    `return_no=${ret?.return_no} status=${ret?.status}`,
  );
  results.returnNo = ret.return_no ?? null;

  const approved = await callOk('PATCH /returns/:id approves', 'PATCH', `/returns/${returnId}`, {
    token: adminToken,
    body: { status: 'approved', admin_note: 'Approved (smoke test)' },
  });
  check('return approved', approved.data?.return?.status === 'approved');
  const received = await callOk('PATCH /returns/:id marks received', 'PATCH', `/returns/${returnId}`, {
    token: adminToken,
    body: { status: 'received' },
  });
  check('return received', received.data?.return?.status === 'received');
  const refunded = await callOk('PATCH /returns/:id refunds and closes', 'PATCH', `/returns/${returnId}`, {
    token: adminToken,
    body: {
      status: 'refunded',
      refund_reference: `SMOKE-REF-${tag.toUpperCase()}`,
      admin_note: 'Refunded (smoke test)',
    },
  });
  check(
    'refund closes the return and marks the order returned/refunded',
    refunded.data?.return?.status === 'refunded' &&
      Number(refunded.data?.return?.refund_amount) === Number(order1.total) &&
      refunded.data?.order?.status === 'returned' &&
      refunded.data?.order?.payment_status === 'refunded',
    `return=${refunded.data?.return?.status} amount=${refunded.data?.return?.refund_amount} order=${refunded.data?.order?.status}/${refunded.data?.order?.payment_status}`,
  );
  const paymentDetail = await callOk('GET /payments/:id (admin)', 'GET', `/payments/${paymentId}`, {
    token: adminToken,
  });
  check('payment row is marked refunded', paymentDetail.data?.payment?.status === 'refunded');
  await expectStatus(
    'invalid return transition is rejected (409)',
    'PATCH',
    `/returns/${returnId}`,
    { token: adminToken, body: { status: 'approved' } },
    409,
  );

  // -------------------------------------------------------------------------
  // 9. Reviews + moderation
  // -------------------------------------------------------------------------
  const reviewRes = await callOk(
    'POST /products/:id/reviews submits a review',
    'POST',
    `/products/${productId}/reviews`,
    {
      token: customerToken,
      body: { rating: 5, title: 'Smoke test review', body: 'Lovely piece — written by the smoke test.' },
    },
    [201],
  );
  const reviewId = ensure('review id present', reviewRes.data?.review?.id);
  check(
    'new review is pending or approved per REVIEWS_AUTO_APPROVE',
    ['pending', 'approved'].includes(reviewRes.data?.status),
    `status=${reviewRes.data?.status}`,
  );
  addCleanup('delete test review', 'DELETE', `/admin/reviews/${reviewId}`, () => ({ token: adminToken }));

  const approveReview = await callOk('PATCH /admin/reviews/:id approves the review', 'PATCH', `/admin/reviews/${reviewId}`, {
    token: adminToken,
    body: { status: 'approved', admin_note: 'Approved (smoke test)' },
  });
  check('review approved', approveReview.data?.review?.status === 'approved');

  const pubReview = await callOk(
    'GET /products/:id/reviews reflects the approved review',
    'GET',
    `/products/${productId}/reviews`,
  );
  check(
    'approved review appears with a 5-star average',
    pubReview.data?.count === 1 &&
      Number(pubReview.data?.average) === 5 &&
      Array.isArray(pubReview.data?.reviews) &&
      pubReview.data.reviews.some((r) => r.id === reviewId),
    `count=${pubReview.data?.count} average=${pubReview.data?.average}`,
  );
  const mine = await callOk('GET /reviews/mine lists the customer review', 'GET', '/reviews/mine', {
    token: customerToken,
  });
  check('customer sees their review', Array.isArray(mine.data?.reviews) && mine.data.reviews.some((r) => r.id === reviewId));
  const adminReviewList = await callOk(
    'GET /admin/reviews?product_id= (admin)',
    'GET',
    `/admin/reviews?product_id=${encodeURIComponent(productId)}`,
    { token: adminToken },
  );
  check(
    'admin review list includes it',
    Array.isArray(adminReviewList.data?.reviews) && adminReviewList.data.reviews.some((r) => r.id === reviewId),
  );
  await expectStatus(
    'second review by the same customer is 409',
    'POST',
    `/products/${productId}/reviews`,
    { token: customerToken, body: { rating: 4 } },
    409,
  );

  // -------------------------------------------------------------------------
  // 10. Contact messages
  // -------------------------------------------------------------------------
  const contactRes = await callOk(
    'POST /contact stores a message',
    'POST',
    '/contact',
    {
      body: {
        name: 'Smoke Tester',
        email: customerEmail,
        subject: 'Smoke test message',
        message: 'Hello from scripts/smoke-test.mjs.',
      },
    },
    [201],
  );
  const contactId = ensure('contact message id present', contactRes.data?.id);
  addCleanup('delete test contact message', 'DELETE', `/contact-messages/${contactId}`, () => ({ token: adminToken }));

  const contactList = await callOk('GET /contact-messages (admin inbox)', 'GET', '/contact-messages?limit=200', {
    token: adminToken,
  });
  check(
    'contact message appears in the admin inbox',
    Array.isArray(contactList.data?.messages) && contactList.data.messages.some((m) => m.id === contactId),
  );
  const contactPatch = await callOk('PATCH /contact-messages/:id updates status', 'PATCH', `/contact-messages/${contactId}`, {
    token: adminToken,
    body: { status: 'read', admin_note: 'Seen (smoke test)' },
  });
  check(
    'contact status and note updated',
    contactPatch.data?.message?.status === 'read' && contactPatch.data?.message?.admin_note === 'Seen (smoke test)',
  );

  // -------------------------------------------------------------------------
  // 10b. Help pages, image credits and repair requests
  // -------------------------------------------------------------------------
  const pagesList = await callOk('GET /pages lists published help pages', 'GET', '/pages');
  const pageSlugs = (pagesList.data ?? []).map((p) => p?.slug);
  check(
    'public page list includes the five seeded help pages without blocks',
    ['shipping', 'care', 'terms', 'privacy', 'credits'].every((slug) => pageSlugs.includes(slug)) &&
      (pagesList.data ?? []).every((p) => !('blocks' in p)),
    short(pageSlugs),
  );

  const shippingPage = await callOk('GET /pages/shipping returns the delivery page', 'GET', '/pages/shipping');
  const shippingBlocks = shippingPage.data?.blocks ?? [];
  check(
    'shipping page has four highlight cards, ten policy sections and the delivery table',
    shippingPage.data?.slug === 'shipping' &&
      shippingBlocks[0]?.type === 'cards' &&
      shippingBlocks[0]?.items?.length === 4 &&
      shippingBlocks.filter((b) => b.type === 'heading').length === 10 &&
      shippingBlocks.some((b) => b.type === 'table' && Array.isArray(b.rows) && b.rows.length === 4),
    short(shippingBlocks.map((b) => b.type)),
  );
  check(
    'shipping page has no old CTA buttons or copy left',
    shippingPage.data?.link_label === '' &&
      shippingPage.data?.link_href === '' &&
      !shippingBlocks.some((b) => b.type === 'cta') &&
      !/Packed in Chennai|At a glance|If a piece is not right|Contact the shop|Read the FAQ|about-cta/.test(JSON.stringify(shippingPage.data)),
  );

  const carePage = await callOk('GET /pages/care returns the care page', 'GET', '/pages/care');
  const careBlocks = carePage.data?.blocks ?? [];
  check(
    'care page has the new care, repair and promise sections',
    careBlocks.filter((b) => b.type === 'heading').map((b) => b.id).join(',') ===
      'shawl-care,embroidery-care,repair-services,request-repair,important-information,our-promise' &&
      !careBlocks.some((b) => ['cards', 'callout', 'cta'].includes(b.type)) &&
      /A Tradition Woven with Love/.test(JSON.stringify(carePage.data)),
    short(careBlocks.map((b) => b.type)),
  );

  const termsPage = await callOk('GET /pages/terms returns the terms page', 'GET', '/pages/terms');
  const termsHeadingIds = (termsPage.data?.blocks ?? [])
    .filter((b) => b.type === 'heading')
    .map((b) => b.id)
    .join(',');
  check(
    'terms page ships 31 blocks, fourteen heading ids and the new copy',
    Array.isArray(termsPage.data?.blocks) &&
      termsPage.data.blocks.length === 31 &&
      termsHeadingIds ===
        'website-usage,products-descriptions,pricing-payments,orders-confirmation,shipping-delivery,returns-exchanges-refunds,intellectual-property,user-accounts,privacy-security,product-authenticity,limitation-liability,changes-to-terms,governing-law,contact-information' &&
      /Welcome to Kashmir Emporium/.test(termsPage.data?.intro ?? '') &&
      /Last Updated: 24 December 2026/.test(termsPage.data?.note ?? '') &&
      /A Tradition Woven with Love/.test(JSON.stringify(termsPage.data)) &&
      !/cash on delivery/i.test(JSON.stringify(termsPage.data)),
    short(termsPage.data?.blocks?.length),
  );

  await expectStatus('unknown help page is 404', 'GET', '/pages/no-such-page', {}, 404);
  await expectStatus('admin page list requires admin (401)', 'GET', '/admin/pages', {}, 401);
  await expectStatus('creating a page requires admin (401)', 'POST', '/pages', { body: { slug: 'nope', title: 'Nope' } }, 401);

  const adminPages = await callOk('GET /admin/pages lists pages with blocks', 'GET', '/admin/pages', { token: adminToken });
  check(
    'admin page list includes blocks for seeded pages',
    Array.isArray(adminPages.data) &&
      adminPages.data.length >= 5 &&
      adminPages.data.some((p) => p.slug === 'terms' && Array.isArray(p.blocks) && p.blocks.length === 31),
  );

  const testPageSlug = `smoke-page-${tag}`;
  const pageCreate = await callOk(
    'POST /pages creates a help page (admin)',
    'POST',
    '/pages',
    {
      token: adminToken,
      body: {
        slug: testPageSlug,
        title: 'Smoke test page',
        heading: 'Smoke test page',
        intro: 'Temporary page from smoke-test.mjs.',
        link_label: 'Help',
        link_href: '/theexstudio001-yra.github.io/faq',
        blocks: [{ type: 'paragraph', html: 'Temporary content.' }],
      },
    },
    [201],
  );
  check(
    'created page has auto sort order and defaults',
    pageCreate.data?.slug === testPageSlug &&
      typeof pageCreate.data?.sort_order === 'number' &&
      pageCreate.data?.is_published === true &&
      pageCreate.data?.blocks?.length === 1,
    short(pageCreate.data),
  );
  addCleanup('delete test help page', 'DELETE', `/pages/${testPageSlug}`, () => ({ token: adminToken }));

  await expectStatus(
    'duplicate page slug is 409',
    'POST',
    '/pages',
    { token: adminToken, body: { slug: testPageSlug, title: 'Again', heading: 'Again' } },
    409,
  );
  await expectStatus(
    'invalid page slug is 400',
    'POST',
    '/pages',
    { token: adminToken, body: { slug: 'Bad Slug', title: 'Bad', heading: 'Bad' } },
    400,
  );
  await expectStatus(
    'page blocks must be an array (400)',
    'POST',
    '/pages',
    { token: adminToken, body: { slug: `bad-${tag}`, title: 'Bad', heading: 'Bad', blocks: 'nope' } },
    400,
  );

  const pagePublic = await callOk('GET /pages/:slug serves the new page publicly', 'GET', `/pages/${testPageSlug}`);
  check('public page carries its blocks', pagePublic.data?.blocks?.[0]?.type === 'paragraph');

  const pageHide = await callOk('PATCH /pages/:slug hides the page', 'PATCH', `/pages/${testPageSlug}`, {
    token: adminToken,
    body: { is_published: false, note: 'Hidden for the smoke test' },
  });
  check(
    'page update applied',
    pageHide.data?.is_published === false && pageHide.data?.note === 'Hidden for the smoke test',
    short(pageHide.data),
  );
  await expectStatus('hidden page is 404 publicly', 'GET', `/pages/${testPageSlug}`, {}, 404);
  const adminHidden = await callOk(
    'GET /admin/pages/:slug still shows a hidden page',
    'GET',
    `/admin/pages/${testPageSlug}`,
    { token: adminToken },
  );
  check('admin view includes the unpublished page', adminHidden.data?.is_published === false);
  await expectStatus(
    'page slug is immutable (400)',
    'PATCH',
    `/pages/${testPageSlug}`,
    { token: adminToken, body: { slug: 'renamed' } },
    400,
  );
  await expectStatus(
    'page link_href rejects javascript: URLs (400)',
    'PATCH',
    `/pages/${testPageSlug}`,
    { token: adminToken, body: { link_href: 'javascript:alert(1)' } },
    400,
  );

  const creditsPublic = await callOk('GET /credits returns the seeded credit register', 'GET', '/credits');
  const seededCredits = Array.isArray(creditsPublic.data) ? creditsPublic.data : [];
  check(
    '13 visible image credits with mapped thumbs',
    seededCredits.length >= 13 &&
      seededCredits.every((cr) => cr.is_visible === true && typeof cr.thumb_url === 'string') &&
      seededCredits.some((cr) => cr.license_code === 'by-sa' && cr.credit_required === true),
    short(seededCredits.length),
  );

  await expectStatus('admin credits require admin (401)', 'GET', '/admin/credits', {}, 401);
  await expectStatus('creating a credit requires admin (401)', 'POST', '/credits', { body: { title: 'Nope' } }, 401);

  const creditCreate = await callOk(
    'POST /credits adds an image credit (admin)',
    'POST',
    '/credits',
    {
      token: adminToken,
      body: {
        title: `Smoke test credit ${tag}`,
        creator: 'Smoke Tester',
        license: 'CC BY 4.0',
        license_code: 'by',
        license_url: 'https://creativecommons.org/licenses/by/4.0/',
        source_url: 'https://example.com/image',
        thumb_url: '/theexstudio001-yra.github.io/assets/opt/shawl.webp',
        credit: 'Smoke test credit',
        credit_required: true,
        notes: ['Smoke note one', 'Smoke note two'],
      },
    },
    [201],
  );
  const creditId = ensure('credit id present', creditCreate.data?.id);
  check(
    'created credit stores notes and position',
    typeof creditCreate.data?.sort_order === 'number' &&
      creditCreate.data?.credit_required === true &&
      Array.isArray(creditCreate.data?.notes) &&
      creditCreate.data.notes.length === 2,
    short(creditCreate.data),
  );
  addCleanup('delete test image credit', 'DELETE', `/credits/${creditId}`, () => ({ token: adminToken }));

  const creditsAfter = await callOk('GET /credits includes the new credit', 'GET', '/credits');
  check('new credit appears publicly', (creditsAfter.data ?? []).some((cr) => cr.id === creditId));

  const creditHide = await callOk('PATCH /credits/:id hides the credit', 'PATCH', `/credits/${creditId}`, {
    token: adminToken,
    body: { is_visible: false, notes: 'Single line note' },
  });
  check(
    'hidden credit keeps a parsed note array',
    creditHide.data?.is_visible === false &&
      Array.isArray(creditHide.data?.notes) &&
      creditHide.data.notes[0] === 'Single line note',
    short(creditHide.data),
  );
  const creditsHidden = await callOk('GET /credits respects is_visible', 'GET', '/credits');
  check('hidden credit is left out of the public list', !(creditsHidden.data ?? []).some((cr) => cr.id === creditId));
  const adminCredits = await callOk('GET /admin/credits shows hidden credits', 'GET', '/admin/credits', {
    token: adminToken,
  });
  check('admin list still includes the hidden credit', (adminCredits.data ?? []).some((cr) => cr.id === creditId));

  await expectStatus('credit title is required (400)', 'POST', '/credits', { token: adminToken, body: { title: '' } }, 400);
  await expectStatus(
    'credit thumb_url rejects javascript: URLs (400)',
    'POST',
    '/credits',
    { token: adminToken, body: { title: 'Bad URL', thumb_url: 'javascript:alert(1)' } },
    400,
  );
  await expectStatus(
    'credit notes must be text (400)',
    'PATCH',
    `/credits/${creditId}`,
    { token: adminToken, body: { notes: { nope: true } } },
    400,
  );

  const repairRes = await callOk(
    'POST /repair-requests submits a repair request (public)',
    'POST',
    '/repair-requests',
    {
      body: {
        name: 'Smoke Tester',
        email: customerEmail,
        phone: '+91 98401 68196',
        craft: 'Pashmina',
        item: 'Kani border shawl',
        issue: 'Loose fringe along the border',
        details: 'Smoke test repair request.',
        photo_urls: ['/theexstudio001-yra.github.io/assets/opt/shawl.webp'],
        order_no: 'KE-000000-0000',
      },
    },
    [201],
  );
  const repair = repairRes.data?.repair;
  const repairId = ensure('repair request id present', repair?.id);
  check(
    'repair reference uses REP-YYMMDD-NNNN and normalises the craft',
    /^REP-\d{6}-\d{4}$/.test(String(repair?.repair_no)) &&
      repair?.craft === 'pashmina' &&
      repair?.status === 'requested' &&
      Array.isArray(repair?.photo_urls) &&
      repair.photo_urls.length === 1 &&
      String(repairRes.data?.message || '').includes(String(repair.repair_no)),
    short(repair),
  );
  addCleanup('delete test repair request', 'DELETE', `/repair-requests/${repairId}`, () => ({ token: adminToken }));

  await expectStatus(
    'repair request needs an email or phone (400)',
    'POST',
    '/repair-requests',
    { body: { name: 'No Contact', craft: 'other', item: 'Shawl', issue: 'Frayed' } },
    400,
  );
  await expectStatus(
    'repair request rejects unknown crafts (400)',
    'POST',
    '/repair-requests',
    { body: { name: 'Bad Craft', email: customerEmail, craft: 'silk', item: 'Shawl', issue: 'Frayed' } },
    400,
  );
  await expectStatus(
    'repair request rejects bad photo URLs (400)',
    'POST',
    '/repair-requests',
    {
      body: {
        name: 'Bad Photo',
        email: customerEmail,
        craft: 'other',
        item: 'Shawl',
        issue: 'Frayed',
        photo_urls: ['javascript:alert(1)'],
      },
    },
    400,
  );
  await expectStatus(
    'repair request rejects unknown product ids (400)',
    'POST',
    '/repair-requests',
    {
      body: {
        name: 'Bad Product',
        email: customerEmail,
        craft: 'other',
        item: 'Shawl',
        issue: 'Frayed',
        product_id: 'not-a-real-product',
      },
    },
    400,
  );

  await expectStatus('repair request list requires sign-in (401)', 'GET', '/repair-requests', {}, 401);
  const customerRepairs = await callOk(
    'GET /repair-requests shows the customer their requests',
    'GET',
    '/repair-requests',
    { token: customerToken },
  );
  check(
    'customer sees the request raised with their email',
    (customerRepairs.data?.repair_requests ?? []).some((r) => r.id === repairId),
    short(customerRepairs.data),
  );

  const otherRepair = await callOk(
    'POST /repair-requests submits a request for another email',
    'POST',
    '/repair-requests',
    {
      body: {
        name: 'Someone Else',
        email: 'someone.else@example.com',
        craft: 'walnut',
        item: 'Walnut box',
        issue: 'Cracked lid',
      },
    },
    [201],
  );
  const otherRepairId = ensure('second repair request id present', otherRepair.data?.repair?.id);
  addCleanup('delete other repair request', 'DELETE', `/repair-requests/${otherRepairId}`, () => ({ token: adminToken }));
  await expectStatus(
    "customer cannot read another person's repair request (404)",
    'GET',
    `/repair-requests/${otherRepairId}`,
    { token: customerToken },
    404,
  );
  const ownRepairGet = await callOk(
    'GET /repair-requests/:id shows an own request',
    'GET',
    `/repair-requests/${repairId}`,
    { token: customerToken },
  );
  check('own repair request detail returned', ownRepairGet.data?.repair?.id === repairId);
  await expectStatus(
    'customer cannot change a repair request (403)',
    'PATCH',
    `/repair-requests/${repairId}`,
    { token: customerToken, body: { status: 'reviewing' } },
    403,
  );

  await expectStatus('admin repair list requires admin (401)', 'GET', '/repair-requests?status=requested', {}, 401);
  const adminRepairs = await callOk(
    'GET /repair-requests?status=requested (admin)',
    'GET',
    '/repair-requests?status=requested&limit=200',
    { token: adminToken },
  );
  check(
    'admin list filters by status and includes the new request',
    (adminRepairs.data?.repair_requests ?? []).some((r) => r.id === repairId && r.status === 'requested'),
  );
  const searchRepairs = await callOk(
    'GET /repair-requests?q= (admin search)',
    'GET',
    `/repair-requests?q=${encodeURIComponent(String(repair.repair_no))}`,
    { token: adminToken },
  );
  check(
    'admin search finds the request by reference',
    (searchRepairs.data?.repair_requests ?? []).some((r) => r.id === repairId),
  );

  await expectStatus(
    'repair cannot jump from requested to completed (409)',
    'PATCH',
    `/repair-requests/${repairId}`,
    { token: adminToken, body: { status: 'completed' } },
    409,
  );
  const repairReview = await callOk(
    'PATCH /repair-requests/:id moves requested -> reviewing',
    'PATCH',
    `/repair-requests/${repairId}`,
    { token: adminToken, body: { status: 'reviewing', admin_note: 'Seen at the counter' } },
  );
  check(
    'requested -> reviewing recorded',
    repairReview.data?.repair?.status === 'reviewing' &&
      repairReview.data?.changed === true &&
      repairReview.data?.repair?.resolved_at === null,
    short(repairReview.data),
  );
  const repairQuote = await callOk(
    'PATCH /repair-requests/:id quotes the repair',
    'PATCH',
    `/repair-requests/${repairId}`,
    { token: adminToken, body: { status: 'quoted', quote_amount: 850.5 } },
  );
  check(
    'quote amount stored as a number',
    Number(repairQuote.data?.repair?.quote_amount) === 850.5 && repairQuote.data?.repair?.status === 'quoted',
    short(repairQuote.data),
  );
  const repairNoop = await callOk(
    'PATCH /repair-requests/:id with no changes is a no-op',
    'PATCH',
    `/repair-requests/${repairId}`,
    { token: adminToken, body: {} },
  );
  check(
    'no-op reports changed false',
    repairNoop.data?.changed === false && repairNoop.data?.repair?.status === 'quoted',
    short(repairNoop.data),
  );
  const repairApprove = await callOk(
    'PATCH /repair-requests/:id approves the quote',
    'PATCH',
    `/repair-requests/${repairId}`,
    { token: adminToken, body: { status: 'approved' } },
  );
  check('quoted -> approved', repairApprove.data?.repair?.status === 'approved');
  const repairStart = await callOk(
    'PATCH /repair-requests/:id starts the work',
    'PATCH',
    `/repair-requests/${repairId}`,
    { token: adminToken, body: { status: 'in_progress' } },
  );
  check('approved -> in_progress', repairStart.data?.repair?.status === 'in_progress');
  const repairDone = await callOk(
    'PATCH /repair-requests/:id completes the repair',
    'PATCH',
    `/repair-requests/${repairId}`,
    { token: adminToken, body: { status: 'completed' } },
  );
  check(
    'in_progress -> completed sets resolved_at',
    repairDone.data?.repair?.status === 'completed' && !!repairDone.data?.repair?.resolved_at,
    short(repairDone.data),
  );
  await expectStatus(
    'completed repair is final (409)',
    'PATCH',
    `/repair-requests/${repairId}`,
    { token: adminToken, body: { status: 'reviewing' } },
    409,
  );

  const repairEmails = await callOk(
    'GET /notifications?template=repair_update (repair emails)',
    'GET',
    '/notifications?template=repair_update&limit=200',
    { token: adminToken },
  );
  const repairNotifs = (repairEmails.data?.notifications ?? []).filter((n) => n.to_email === customerEmail);
  check('repair status emails are recorded in the outbox', repairNotifs.length >= 5, short(repairNotifs.length));

  // -------------------------------------------------------------------------
  // 11. Notification outbox
  // -------------------------------------------------------------------------
  const notifList = await callOk(
    'GET /notifications?order_id= (admin outbox)',
    'GET',
    `/notifications?order_id=${order1Id}&limit=200`,
    { token: adminToken },
  );
  const notifs = Array.isArray(notifList.data?.notifications) ? notifList.data.notifications : [];
  check(
    'order emails are recorded in the outbox',
    notifs.length >= 1 && notifs.every((n) => typeof n.id === 'string' && typeof n.status === 'string'),
    `count=${notifs.length}`,
  );
  if (notifs.length > 0) {
    const target = notifs.find((n) => n.status === 'skipped') || notifs[0];
    const before = Number(target.attempts ?? 0);
    const resend = await callOk('POST /notifications/:id/resend retries delivery', 'POST', `/notifications/${target.id}/resend`, {
      token: adminToken,
      body: {},
    });
    check(
      'resend increments attempts and leaves the row in a final state',
      Number(resend.data?.notification?.attempts ?? -1) === before + 1 &&
        ['sent', 'skipped', 'failed'].includes(resend.data?.notification?.status),
      `before=${before} after=${resend.data?.notification?.attempts} status=${resend.data?.notification?.status}`,
    );
  }

  // -------------------------------------------------------------------------
  // 12. Reports
  // -------------------------------------------------------------------------
  const overview = await callOk('GET /reports/overview', 'GET', '/reports/overview', { token: adminToken });
  check(
    'overview includes orders, revenue, customers, moderation and inventory',
    Boolean(overview.data?.orders) &&
      typeof overview.data.orders.total === 'number' &&
      Boolean(overview.data?.revenue) &&
      Boolean(overview.data?.aov !== undefined) &&
      Boolean(overview.data?.customers) &&
      Boolean(overview.data?.moderation) &&
      Boolean(overview.data?.inventory),
  );
  const sales = await callOk('GET /reports/sales?group=day', 'GET', '/reports/sales?group=day', { token: adminToken });
  check('sales report returns a daily series', sales.data?.group === 'day' && Array.isArray(sales.data?.series));
  const top = await callOk('GET /reports/top-products?limit=5', 'GET', '/reports/top-products?limit=5', {
    token: adminToken,
  });
  check('top products report returns up to 5 rows', Array.isArray(top.data?.products) && top.data.products.length <= 5);
  const low = await callOk('GET /reports/low-stock', 'GET', '/reports/low-stock', { token: adminToken });
  check('low stock report returns an item list', Array.isArray(low.data?.items));
  await expectStatus(
    'reports require admin (401)',
    'GET',
    '/reports/overview',
    undefined,
    401,
  );

  // -------------------------------------------------------------------------
  // 13. Admin user management + order notes
  // -------------------------------------------------------------------------
  const adminUserList = await callOk('GET /admin/users?q=smoke', 'GET', '/admin/users?q=smoke&limit=200', {
    token: adminToken,
  });
  check(
    'admin user search finds the smoke customer',
    Array.isArray(adminUserList.data?.users) && adminUserList.data.users.some((u) => u.id === customerId),
  );
  const userDetail = await callOk('GET /admin/users/:id', 'GET', `/admin/users/${customerId}`, { token: adminToken });
  check(
    'admin user detail includes an order count',
    userDetail.data?.user?.id === customerId &&
      typeof userDetail.data?.user?.orders === 'number' &&
      userDetail.data.user.orders >= 1,
    `orders=${userDetail.data?.user?.orders}`,
  );
  const notePatch = await callOk('PATCH /orders/:id saves internal notes', 'PATCH', `/orders/${order1Id}`, {
    token: adminToken,
    body: { notes: 'Smoke test internal note' },
  });
  check('order notes updated', notePatch.data?.order?.notes === 'Smoke test internal note');

  // -------------------------------------------------------------------------
  // 14. Second order: cancel (customer) + delete (admin)
  // -------------------------------------------------------------------------
  const order2Res = await callOk(
    'POST /orders places a second order (no coupon)',
    'POST',
    '/orders',
    {
      token: customerToken,
      body: {
        items: [{ product_id: productId, variant: 'Default', qty: 1 }],
        customer: address,
        payment_method: 'cod',
      },
    },
    [201],
  );
  const order2 = order2Res.data?.order;
  const order2Id = ensure('second order id present', order2?.id);
  check(
    'second order total is 1500 + shipping with no discount',
    Number(order2.subtotal) === 1500 &&
      Number(order2.discount) === 0 &&
      Number(order2.total) === 1500 + Number(order2.shipping ?? 0),
    `subtotal=${order2.subtotal} discount=${order2.discount} total=${order2.total}`,
  );
  const cancel = await callOk('POST /orders/:id/cancel cancels the unpaid order', 'POST', `/orders/${order2Id}/cancel`, {
    token: customerToken,
    body: { reason: 'Changed my mind (smoke test)' },
  });
  check(
    'cancelled order status updated',
    cancel.data?.order?.status === 'cancelled' && cancel.data?.order?.id === order2Id,
    `status=${cancel.data?.order?.status}`,
  );

  const invAfterCancel = await callOk(
    'GET /admin/inventory?product_id= (restocked after cancel)',
    'GET',
    `/admin/inventory?product_id=${productId}`,
    { token: adminToken },
  );
  check(
    'cancelling the order restocks tracked inventory',
    invAfterCancel.data?.inventory?.[0]?.stock === 3,
    `stock=${invAfterCancel.data?.inventory?.[0]?.stock}`,
  );

  const untrack = await callOk(
    'DELETE /admin/inventory/:productId stops tracking',
    'DELETE',
    `/admin/inventory/${productId}?variant=Default`,
    { token: adminToken },
  );
  check(
    'untracked row is gone',
    untrack.data?.ok === true && untrack.data?.deleted === productId && untrack.data?.variant === 'Default',
    short(untrack.data),
  );
  const invEmpty = await callOk(
    'GET /admin/inventory?product_id= (empty after untrack)',
    'GET',
    `/admin/inventory?product_id=${productId}`,
    { token: adminToken },
  );
  check(
    'inventory list is empty after untracking',
    invEmpty.data?.total === 0 && Array.isArray(invEmpty.data?.inventory) && invEmpty.data.inventory.length === 0,
  );

  const notif2 = await call('GET', `/notifications?order_id=${order2Id}&limit=200`, { token: adminToken });
  for (const row of notif2.data?.notifications ?? []) {
    await call('DELETE', `/notifications/${row.id}`, { token: adminToken });
  }
  const del2 = await callOk('DELETE /orders/:id removes a cancelled order', 'DELETE', `/orders/${order2Id}`, {
    token: adminToken,
  });
  check('deleted order id is echoed', del2.data?.deleted === order2Id);
  await expectStatus(
    'deleted order can no longer be looked up (404)',
    'POST',
    '/orders/lookup',
    { body: { order_no: order2.order_no, email: customerEmail } },
    404,
  );

  // -------------------------------------------------------------------------
  // 15. Admin coverage 000009: content, customer data, carts, refunds, system
  // -------------------------------------------------------------------------
  const showrooms = await callOk('GET /showrooms lists active showrooms', 'GET', '/showrooms');
  check(
    'seeded spencer-plaza showroom is present',
    Array.isArray(showrooms.data?.showrooms) &&
      showrooms.data.showrooms.some((s) => s.slug === 'spencer-plaza' && s.pincode === '600002'),
    short(showrooms.data),
  );
  const showroomBySlug = await callOk('GET /showrooms/:id resolves a slug', 'GET', '/showrooms/spencer-plaza');
  check(
    'showroom detail carries the store contact',
    showroomBySlug.data?.showroom?.phone === '+91 98401 68196',
    short(showroomBySlug.data),
  );

  const showroomCreate = await callOk(
    'POST /showrooms creates a showroom',
    'POST',
    '/showrooms',
    {
      token: adminToken,
      body: {
        name: `Smoke Counter ${tag}`,
        address: '2 Test Street',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600002',
        phone: '+91 98400 00000',
      },
    },
    [201],
  );
  const smokeShowroomId = ensure('showroom id present', showroomCreate.data?.showroom?.id);
  check(
    'showroom slug auto-derived from the name',
    /^smoke-counter-/.test(String(showroomCreate.data?.showroom?.slug)),
    showroomCreate.data?.showroom?.slug,
  );
  addCleanup('delete test showroom', 'DELETE', `/showrooms/${smokeShowroomId}`, () => ({ token: adminToken }));
  const adminShowrooms = await callOk('GET /admin/showrooms includes every row', 'GET', '/admin/showrooms', {
    token: adminToken,
  });
  check(
    'admin showroom list contains the new row',
    (adminShowrooms.data?.showrooms ?? []).some((s) => s.id === smokeShowroomId),
    short(adminShowrooms.data),
  );
  await callOk('PATCH /showrooms/:id hides a showroom', 'PATCH', `/showrooms/${smokeShowroomId}`, {
    token: adminToken,
    body: { is_active: false },
  });
  const showroomsAfterHide = await call('GET', '/showrooms');
  check(
    'hidden showroom disappears from the public list',
    !(showroomsAfterHide.data?.showrooms ?? []).some((s) => s.id === smokeShowroomId),
    short(showroomsAfterHide.data),
  );

  const storyRes = await callOk(
    'POST /stories creates a published story',
    'POST',
    '/stories',
    {
      token: adminToken,
      body: {
        title: `Smoke Story ${tag}`,
        slug: `smoke-story-${tag}`,
        excerpt: 'Temporary story created by scripts/smoke-test.mjs.',
        body: 'Story body written by the smoke test.',
        author: 'Smoke Test',
        tags: ['smoke'],
        status: 'published',
      },
    },
    [201],
  );
  const storyId = ensure('story id present', storyRes.data?.story?.id);
  check(
    'published story gets a published_at stamp',
    Boolean(storyRes.data?.story?.published_at),
    short(storyRes.data),
  );
  addCleanup('delete test story', 'DELETE', `/stories/${storyId}`, () => ({ token: adminToken }));
  const storyPatch = await callOk('PATCH /stories/:id renames a story', 'PATCH', `/stories/${storyId}`, {
    token: adminToken,
    body: { title: `Smoke Story Renamed ${tag}` },
  });
  check(
    'story slug stays immutable after creation',
    storyPatch.data?.story?.slug === `smoke-story-${tag}`,
    short(storyPatch.data),
  );
  const publicStories = await callOk('GET /stories returns published posts', 'GET', '/stories');
  check(
    'published story is publicly visible',
    (publicStories.data?.stories ?? []).some((s) => s.id === storyId),
    short(publicStories.data),
  );
  const draftRes = await call('POST', '/stories', {
    token: adminToken,
    body: { title: 'Hidden Smoke Story', slug: `hidden-story-${tag}`, body: 'Draft body.', status: 'draft' },
  });
  check('draft story is created', draftRes.status === 201, `HTTP ${draftRes.status} — ${short(draftRes.data)}`);
  if (draftRes.data?.story?.id) {
    addCleanup('delete draft story', 'DELETE', `/stories/${draftRes.data.story.id}`, () => ({ token: adminToken }));
  }
  const storiesAfterDraft = await call('GET', '/stories');
  check(
    'draft story is hidden from the public list',
    !(storiesAfterDraft.data?.stories ?? []).some((s) => s.id === draftRes.data?.story?.id),
    short(storiesAfterDraft.data),
  );

  const addresses = await callOk('GET /addresses lists saved addresses', 'GET', '/addresses', {
    token: customerToken,
  });
  check(
    'checkout saved the delivery address',
    (addresses.data?.addresses ?? []).some((a) => a.address === '1 Test Street' && a.pincode === '600002'),
    short(addresses.data),
  );
  const addrRes = await call('POST', '/addresses', {
    token: customerToken,
    body: {
      label: 'Work',
      name: 'Smoke Buyer',
      phone: '9876500000',
      address: '2 Work Street',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600003',
    },
  });
  check('POST /addresses creates an address', addrRes.status === 201, `HTTP ${addrRes.status} — ${short(addrRes.data)}`);
  if (addrRes.data?.address?.id) {
    addCleanup('delete test address', 'DELETE', `/addresses/${addrRes.data.address.id}`, () => ({ token: customerToken }));
  }
  const badPin = await call('POST', '/addresses', {
    token: customerToken,
    body: { name: 'X', phone: '9876500000', address: 'Y', city: 'Chennai', state: 'TN', pincode: '12' },
  });
  check('short pincode is rejected (400)', badPin.status === 400, `HTTP ${badPin.status}`);

  const wishAdd = await call('POST', '/wishlist', { token: customerToken, body: { product_id: productId } });
  check(
    'POST /wishlist saves a piece',
    wishAdd.status === 201 || wishAdd.status === 200,
    `HTTP ${wishAdd.status} — ${short(wishAdd.data)}`,
  );
  const wishList = await callOk('GET /wishlist returns saved pieces', 'GET', '/wishlist', { token: customerToken });
  check(
    'saved product shows up in the wishlist',
    (wishList.data?.items ?? []).some((i) => i.product_id === productId),
    short(wishList.data),
  );
  const wishAgain = await call('POST', '/wishlist', { token: customerToken, body: { product_id: productId } });
  check(
    'saving twice is idempotent (200 already)',
    wishAgain.status === 200 && wishAgain.data?.already === true,
    `HTTP ${wishAgain.status} — ${short(wishAgain.data)}`,
  );
  const adminWish = await callOk('GET /admin/wishlists counts saves', 'GET', '/admin/wishlists', {
    token: adminToken,
  });
  check(
    'admin wishlist counts the product',
    (adminWish.data?.products ?? []).some((p) => p.product_id === productId && Number(p.count) >= 1),
    short(adminWish.data),
  );
  await callOk('DELETE /wishlist/:productId unsaves the piece', 'DELETE', `/wishlist/${productId}`, {
    token: customerToken,
  });

  const guestCartToken = `cart_smoke_${tag}`;
  const cartAdd = await call('POST', '/cart/items', {
    body: { token: guestCartToken, product_id: productId, variant: 'Default', qty: 1 },
  });
  check(
    'POST /cart/items creates a guest cart',
    cartAdd.status === 201,
    `HTTP ${cartAdd.status} — ${short(cartAdd.data)}`,
  );
  const smokeCartId = ensure('guest cart id present', cartAdd.data?.cart?.id);
  const smokeCartItemId = ensure('guest cart item id present', cartAdd.data?.item?.id);
  const cartGet = await callOk('GET /cart returns the guest cart', 'GET', `/cart?token=${guestCartToken}`);
  check(
    'cart totals cover the added line',
    cartGet.data?.cart?.item_count === 1 && cartGet.data?.cart?.subtotal === 1500,
    short(cartGet.data),
  );
  const cartPatch = await callOk('PATCH /cart/items/:id changes quantity', 'PATCH', `/cart/items/${smokeCartItemId}`, {
    body: { token: guestCartToken, qty: 2 },
  });
  check(
    'quantity update recalculates the cart',
    cartPatch.data?.cart?.item_count === 2 && cartPatch.data?.cart?.subtotal === 3000,
    short(cartPatch.data),
  );
  const adminCarts = await callOk('GET /admin/carts lists carts', 'GET', '/admin/carts?status=active', {
    token: adminToken,
  });
  check(
    'admin cart list contains the guest cart',
    (adminCarts.data?.carts ?? []).some((ct) => ct.id === smokeCartId),
    short(adminCarts.data),
  );
  const adminCartOne = await callOk('GET /admin/carts/:id returns the full cart', 'GET', `/admin/carts/${smokeCartId}`, {
    token: adminToken,
  });
  check(
    'admin cart detail enriches items with price and name',
    (adminCartOne.data?.cart?.items ?? []).some(
      (i) => i.product_id === productId && i.unit_price === 1500 && i.qty === 2,
    ),
    short(adminCartOne.data),
  );
  await callOk('PATCH /admin/carts/:id abandons the cart', 'PATCH', `/admin/carts/${smokeCartId}`, {
    token: adminToken,
    body: { status: 'abandoned', notes: 'smoke cleanup' },
  });
  await expectStatus('abandoned cart rejects item edits (409)', 'PATCH', `/cart/items/${smokeCartItemId}`, {
    body: { token: guestCartToken, qty: 3 },
  }, 409);
  await callOk('DELETE /admin/carts/:id removes the cart', 'DELETE', `/admin/carts/${smokeCartId}`, {
    token: adminToken,
  });

  const refundsRes = await callOk('GET /refunds lists the ledger', 'GET', '/refunds', { token: adminToken });
  const refundRows = Array.isArray(refundsRes.data?.refunds) ? refundsRes.data.refunds : [];
  check('return refund wrote a ledger row', refundRows.length >= 1, short(refundsRes.data));
  check(
    'refund numbers use RF-YYMMDD-NNNN',
    refundRows.every((r) => /^RF-\d{6}-\d{4}$/.test(String(r.refund_no))),
    refundRows.map((r) => r.refund_no).join(', '),
  );
  if (refundRows[0]) {
    const refundOne = await callOk('GET /refunds/:id returns one row', 'GET', `/refunds/${refundRows[0].id}`, {
      token: adminToken,
    });
    check('refund detail matches the list row', refundOne.data?.refund?.refund_no === refundRows[0].refund_no);
  }

  const system = await callOk('GET /admin/system reports integration status', 'GET', '/admin/system', {
    token: adminToken,
  });
  const sys = system.data ?? {};
  const sysText = JSON.stringify(sys);
  check('system snapshot reports Supabase', typeof sys.supabase === 'object' && sys.supabase !== null, sysText.slice(0, 300));
  check('system snapshot reports the Razorpay mode', typeof sys.razorpay?.mode === 'string', sysText.slice(0, 300));
  check(
    'system snapshot reports the webhook path',
    String(sys.webhooks?.razorpay ?? '').includes('/payments/webhook/razorpay'),
    sysText.slice(0, 300),
  );
  check(
    'system snapshot never leaks secrets',
    !/rzp_(test|live)_[A-Za-z0-9]+/.test(sysText) && !/"sk_[A-Za-z0-9]+"/.test(sysText),
    sysText.slice(0, 300),
  );

  // -------------------------------------------------------------------------
  // 16. Logout
  // -------------------------------------------------------------------------
  const logout = await callOk('POST /auth/logout signs the customer out', 'POST', '/auth/logout', {
    token: customerToken,
    body: {},
  });
  check('logout reports ok', logout.data?.ok === true);
}

let aborted = false;
try {
  await main();
} catch (err) {
  aborted = true;
  if (err instanceof StepFailure) {
    console.log(`\nAborted: required step failed (${err.message}).`);
  } else {
    console.log(`\nAborted: ${err?.message || err}`);
  }
} finally {
  await runCleanups();
}

console.log('\n--------------------------------------------------------------------------------');
if (state.failed > 0) {
  console.log(`${state.passed} passed, ${state.failed} failed${aborted ? ' (run aborted early)' : ''}.`);
  console.log('Failed checks:');
  for (const name of state.failures) console.log(`  - ${name}`);
} else {
  console.log(`All ${state.passed} checks passed.`);
}
console.log('\nNotes:');
if (results.orderNo) {
  console.log(`  - The returned smoke order ${results.orderNo} (${customerEmail}) stays in the database`);
  console.log('    (returned orders cannot be deleted through the API). Delete it from the Supabase dashboard if desired.');
}
if (results.returnNo) console.log(`  - Its return number is ${results.returnNo}.`);
if (results.uploadedFile) {
  console.log(`  - Uploaded test image left in storage: ${results.uploadedFile}`);
}
console.log('  - Outbox emails created without an order reference (contact/admin/test emails) are left as an audit trail.');

if (state.failed > 0) process.exitCode = 1;
