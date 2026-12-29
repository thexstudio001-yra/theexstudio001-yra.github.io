#!/usr/bin/env node
// Local REST gateway for developing the storefront without a Supabase project.
//
// Serves the same JSON contract as the `api` Edge Function for everything the
// static site calls (catalogue hydration, settings, pages, contact, orders,
// order tracking, payment verify, admin login and the product editor), backed
// by supabase/seed/*.json with the same settings defaults the SQL migrations
// insert. Orders, contact messages and admin product edits live in memory and
// reset when the server restarts. Payments use Razorpay when
// RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET are set (test or live keys), otherwise
// the instant mock flow.
//
// Usage:
//   npm run dev:api                 (port 4174)
//   API_PORT=5000 npm run dev:api
//   npm run dev                     (site + API together)
//
// Demo admin login: admin@example.com / secret123
// Override with DEV_ADMIN_EMAIL / DEV_ADMIN_PASSWORD.
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createDevAdmin } from './dev-admin.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SEED_DIR = path.join(ROOT, 'supabase', 'seed');
const PORT = Number(process.env.API_PORT || process.env.PORT || 4174);
const SITE_BASE = '/theexstudio001-yra.github.io';

const ADMIN = {
  email: process.env.DEV_ADMIN_EMAIL || 'admin@example.com',
  password: process.env.DEV_ADMIN_PASSWORD || 'secret123',
  token: 'dev-admin-access-token',
  refresh: 'dev-admin-refresh-token',
  id: 'u-admin',
  name: 'Dev Admin'
};

const readJson = (file) => JSON.parse(fs.readFileSync(path.join(SEED_DIR, file), 'utf8'));

// ---------------------------------------------------------------------------
// Razorpay. With keys in the environment (.env is loaded by the npm scripts)
// "Pay online" creates a real Razorpay order and the site opens Razorpay's
// checkout window (cards / UPI / netbanking - use test cards with rzp_test_
// keys). Without keys the local mock flow marks the payment paid instantly.
// ---------------------------------------------------------------------------
function razorpayKeys() {
  return {
    keyId: String(process.env.RAZORPAY_KEY_ID || '').trim(),
    keySecret: String(process.env.RAZORPAY_KEY_SECRET || '').trim()
  };
}

function razorpayConfigured() {
  const { keyId, keySecret } = razorpayKeys();
  return Boolean(keyId) && Boolean(keySecret);
}

async function createRazorpayOrder({ amountPaise, receipt }) {
  const { keyId, keySecret } = razorpayKeys();
  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Basic ' + Buffer.from(`${keyId}:${keySecret}`).toString('base64')
    },
    body: JSON.stringify({ amount: amountPaise, currency: 'INR', receipt })
  });
  const payload = await res.json().catch(() => null);
  if (!res.ok || !payload || !payload.id) {
    console.error('Razorpay order creation failed:', res.status, JSON.stringify(payload || {}).slice(0, 300));
    throw new Error('Razorpay order creation failed');
  }
  return payload;
}

function verifyRazorpaySignature(orderId, paymentId, signature) {
  const { keySecret } = razorpayKeys();
  if (!keySecret || !signature) return false;
  const expected = crypto.createHmac('sha256', keySecret).update(`${orderId}|${paymentId}`).digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(String(signature).trim().toLowerCase());
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const products = readJson('products.json').map((p) => structuredClone(p));
const categories = readJson('categories.json').map((c) => ({ ...c, is_active: true }));
const pages = Object.fromEntries(readJson('pages.json').map((page) => [page.slug, structuredClone(page)]));
const faqs = readJson('faqs.json').map((f, i) => ({
  id: 'faq-' + i,
  category: f.category,
  question: f.question,
  answer: f.answer,
  sort_order: f.sort_order ?? i,
  is_active: f.is_active ?? true
}));
const credits = readJson('image-credits.json').map((c) => ({ ...c }));
const settings = {
  store: {
    name: 'Kashmir Emporium',
    phone: '+91 98401 68196',
    whatsapp: '+919840168196',
    email: 'shibiramarts@hotmail.com',
    address: 'F 110 & F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002',
    hours: 'Daily, 9:30am-9:00pm',
    instagram: 'https://www.instagram.com/kashmir_emporium_chennai/'
  },
  shipping: { flat: 0, free_from: 0, cod_reserve_hours: 24 },
  payment_methods: {
    cod: { enabled: true, message: 'Pay in cash when your order arrives.' },
    upi: { enabled: true, message: 'Pay instantly with Google Pay, PhonePe, Paytm or any UPI app.' },
    card: { enabled: true, message: 'Pay securely by credit or debit card (Visa, Mastercard, RuPay, Amex).' },
    bank_transfer: { enabled: false, account_name: 'Kashmir Emporium', account_number: '', ifsc: '', bank_name: '', branch: '', message: '' },
    razorpay: { enabled: true, message: 'Cards, UPI, netbanking, wallets and EMI via Razorpay.' }
  }
};

const orders = [];
let orderSeq = 0;
let paymentSeq = 0;
let contactSeq = 0;

function send(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'apikey, authorization, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
}

function fail(res, status, error, code) {
  send(res, status, { error, code });
}

function httpErr(status, message, code, extra) {
  const err = new Error(message);
  err.status = status;
  err.code = code || (status === 409 ? 'conflict' : status === 404 ? 'not_found' : status === 403 ? 'forbidden' : status === 401 ? 'unauthorized' : 'validation_error');
  err.extra = extra || null;
  return err;
}

function respond(res, status, data) {
  send(res, status, data);
  return status;
}

function fmtMoney(n) {
  return '\u20B9' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) return resolve({});
      try {
        const parsed = JSON.parse(raw);
        resolve(parsed && typeof parsed === 'object' ? parsed : {});
      } catch {
        reject(new Error('invalid_json'));
      }
    });
    req.on('error', reject);
  });
}

function requireAdmin(req) {
  return String(req.headers.authorization || '') === 'Bearer ' + ADMIN.token;
}
requireAdmin.isAuthenticated = (req) => Boolean(authInfo(req).user);

function adminPayload() {
  return {
    user: { id: ADMIN.id, email: ADMIN.email },
    profile: { id: ADMIN.id, email: ADMIN.email, full_name: ADMIN.name, phone: '', role: 'superadmin', is_active: true }
  };
}

function publicPayment(p) {
  if (!p) return null;
  return {
    id: p.id,
    order_id: p.order_id,
    provider: p.provider,
    amount: p.amount,
    status: p.status,
    upi_id: p.upi_id || null,
    utr: p.utr || null,
    bank_reference: p.bank_reference || null,
    proof_url: p.proof_url || null,
    notes: p.notes || '',
    verified_at: p.verified_at || null,
    created_at: p.created_at,
    updated_at: p.updated_at
  };
}

const ONLINE_METHODS = ['upi', 'card', 'razorpay'];

function pmEnabled(method) {
  const pm = settings.payment_methods[method];
  return Boolean(pm && pm.enabled);
}

function instructionsFor(order) {
  const total = Number(order.total);
  const amount = fmtMoney(total);
  const whatsapp = settings.store.whatsapp;
  let title = 'Payment';
  let lines = [];
  if (order.payment_method === 'cod') {
    title = 'Pay on delivery';
    lines = [
      `Pay ${amount} in cash when order ${order.order_no} is delivered.`,
      'Please keep the exact amount ready for the delivery partner.'
    ];
  } else if (order.payment_method === 'upi') {
    title = 'Pay by UPI';
    lines = [
      `Complete the UPI payment of ${amount} for order ${order.order_no} in the Razorpay checkout window.`,
      'Choose Google Pay, PhonePe, Paytm or any other UPI app.'
    ];
  } else if (order.payment_method === 'card') {
    title = 'Pay by card';
    lines = [
      `Complete the card payment of ${amount} for order ${order.order_no} in the Razorpay checkout window.`,
      'Credit, debit and ATM cards (Visa, Mastercard, RuPay, Amex) are accepted.'
    ];
  } else if (order.payment_method === 'bank_transfer') {
    const bank = settings.payment_methods.bank_transfer || {};
    title = 'Pay by bank transfer';
    lines = [
      `Transfer ${amount} to:`,
      `Account name: ${bank.account_name || settings.store.name}`,
      `Account number: ${bank.account_number || ''}`,
      `IFSC: ${bank.ifsc || ''}`,
      `${bank.bank_name || ''}${bank.branch ? ` — ${bank.branch}` : ''}`,
      `Reference: ${order.order_no}`,
      `After paying, share the payment reference or screenshot with the store on WhatsApp ${whatsapp}.`
    ];
  } else if (order.payment_method === 'razorpay') {
    title = 'Pay online';
    lines = [`Complete the Razorpay payment for ${amount} using the checkout window.`];
  } else {
    return null;
  }
  const html = [
    `<p style="margin:0 0 6px"><strong>${title}</strong></p>`,
    '<ul style="margin:0;padding-left:20px">',
    ...lines.map((line) => `<li>${line.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</li>`),
    '</ul>'
  ].join('');
  return { method: order.payment_method, title, lines, html };
}

function publicInstructions(instructions) {
  if (!instructions) return null;
  const out = { method: instructions.method, title: instructions.title, lines: instructions.lines };
  if (instructions.upi_link) out.upi_link = instructions.upi_link;
  return out;
}

function lookupDetail(entry) {
  return customerOrderDetail(entry, { admin: false, mask: true });
}

const handleAdmin = createDevAdmin({
  products, categories, settings, orders, admin: ADMIN, requireAdmin, send, readBody
});

// ---------------------------------------------------------------------------
// Customer accounts, server carts, wishlists, addresses, coupons, order
// history and returns. State is in-memory and resets with the dev server;
// returns, coupons and user profiles are shared with the admin mock.
// ---------------------------------------------------------------------------
const adminState = handleAdmin.state;
const sharedUsers = adminState.users;
const sharedCoupons = adminState.coupons;
const sharedReturns = adminState.returns;
const sharedInventory = adminState.inventory;

const DEMO_CUSTOMER_PASSWORD = process.env.DEV_CUSTOMER_PASSWORD || 'secret123';
const SESSION_TTL_SECONDS = 3600;
const RETURN_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

const authUsers = new Map();
const authUserByEmail = new Map();
const customerSessions = new Map();
const refreshIndex = new Map();
const verificationTokens = new Map();
const resetTokens = new Map();
const carts = [];
const cartItems = [];
const wishlists = [];
const addresses = [];

const trimStr = (value) => String(value ?? '').trim();
const normEmail = (value) => trimStr(value).toLowerCase();
const digitsOf = (value) => String(value ?? '').replace(/\D/g, '');
const isEmailLike = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ''));
const round2 = (n) => Math.round(Number(n) * 100) / 100;
const dec = (value) => {
  try { return decodeURIComponent(value); } catch { return value; }
};

function bearerOf(req) {
  const raw = String(req.headers.authorization || '').trim();
  const match = /^Bearer\s+(.+)$/i.exec(raw);
  return match ? match[1].trim() : '';
}

function profileOut(row) {
  return {
    id: row.id,
    email: row.email,
    full_name: row.full_name ?? '',
    phone: row.phone ?? null,
    role: row.role || 'customer',
    is_active: row.is_active !== false,
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

const adminNow = new Date().toISOString();
const adminRuntime = {
  id: ADMIN.id,
  email: ADMIN.email.toLowerCase(),
  full_name: ADMIN.name,
  phone: '',
  role: 'superadmin',
  is_active: true,
  created_at: adminNow,
  updated_at: adminNow
};

function seedAuthUser(profile, password, verified = true) {
  const email = normEmail(profile.email);
  const record = { id: profile.id, email, password, emailVerified: verified };
  authUsers.set(profile.id, record);
  authUserByEmail.set(email, record);
}
for (const id of ['u-1001', 'u-1002', 'u-1004']) {
  const profile = sharedUsers.find((u) => u.id === id);
  if (profile) seedAuthUser(profile, DEMO_CUSTOMER_PASSWORD, true);
}
let demoProfile = sharedUsers.find((u) => normEmail(u.email) === 'demo@example.com');
if (!demoProfile) {
  demoProfile = {
    id: 'u-demo',
    email: 'demo@example.com',
    full_name: 'Demo Customer',
    phone: '+91 98400 00000',
    role: 'customer',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  sharedUsers.push(demoProfile);
}
seedAuthUser(demoProfile, DEMO_CUSTOMER_PASSWORD, true);

function authInfo(req) {
  const token = bearerOf(req);
  if (token && token === ADMIN.token) {
    return {
      token,
      user: { id: ADMIN.id, email: ADMIN.email.toLowerCase() },
      profile: adminRuntime,
      isAdmin: true,
      isSuperadmin: true,
      isCustomer: false
    };
  }
  if (token) {
    const session = customerSessions.get(token);
    if (session && session.expiresAt * 1000 > Date.now()) {
      const record = authUsers.get(session.userId);
      const profile = record ? sharedUsers.find((u) => u.id === record.id) : null;
      if (record && profile) {
        return {
          token,
          user: { id: profile.id, email: profile.email },
          profile,
          isAdmin: false,
          isSuperadmin: false,
          isCustomer: true
        };
      }
    }
  }
  return { token: token || null, user: null, profile: null, isAdmin: false, isSuperadmin: false, isCustomer: false };
}

function requireAuthUser(req) {
  const auth = authInfo(req);
  if (!auth.user) throw httpErr(401, 'Sign in to continue.', 'unauthorized');
  if (!auth.profile) throw httpErr(500, 'Your account profile could not be loaded. Please try again.', 'profile_unavailable');
  if (auth.profile.is_active === false) throw httpErr(403, 'Your account has been disabled. Please contact the store.', 'account_disabled');
  return auth;
}

function issueCustomerSession(userId) {
  const access = 'dev_at_' + crypto.randomBytes(24).toString('hex');
  const refresh = 'dev_rt_' + crypto.randomBytes(24).toString('hex');
  const expiresIn = SESSION_TTL_SECONDS;
  const expiresAt = Math.floor(Date.now() / 1000) + expiresIn;
  customerSessions.set(access, { userId, refresh, expiresAt });
  refreshIndex.set(refresh, access);
  return { access_token: access, refresh_token: refresh, token_type: 'bearer', expires_in: expiresIn, expires_at: expiresAt };
}

function revokeSessionByAccess(access) {
  const session = customerSessions.get(access);
  if (!session) return;
  if (session.refresh) refreshIndex.delete(session.refresh);
  customerSessions.delete(access);
}

function adminSessionOut() {
  return {
    access_token: ADMIN.token,
    refresh_token: ADMIN.refresh,
    token_type: 'bearer',
    expires_in: SESSION_TTL_SECONDS,
    expires_at: null
  };
}

function requireEmailVal(value, field = 'Email') {
  const email = normEmail(value);
  if (!isEmailLike(email)) throw httpErr(400, `${field} must be a valid email address.`, 'validation_error', { field });
  return email;
}

function requirePasswordVal(value, field = 'Password') {
  const password = typeof value === 'string' ? value : '';
  if (password.length < 8) throw httpErr(400, `${field} must be at least 8 characters.`, 'validation_error', { field });
  if (password.length > 72) throw httpErr(400, `${field} must be at most 72 characters.`, 'validation_error', { field });
  return password;
}

function optionalPhoneVal(value, field = 'Phone') {
  const raw = trimStr(value);
  if (!raw) return null;
  const d = digitsOf(raw);
  if (d.length < 10 || d.length > 15) throw httpErr(400, `${field} must be a valid phone number.`, 'validation_error', { field });
  return raw;
}

function requirePhoneVal(value, field = 'Phone') {
  const raw = trimStr(value);
  const d = digitsOf(raw);
  if (d.length < 10 || d.length > 15) throw httpErr(400, `${field} must be a valid phone number.`, 'validation_error', { field });
  return raw;
}

function reqStrVal(value, field, opts = {}) {
  const s = trimStr(value);
  if (opts.min !== undefined && s.length < opts.min) {
    throw httpErr(400, `${field} is required.`, 'validation_error', { field: field.toLowerCase() });
  }
  if (opts.min === undefined && s.length === 0) {
    throw httpErr(400, `${field} is required.`, 'validation_error', { field: field.toLowerCase() });
  }
  if (opts.max !== undefined && s.length > opts.max) {
    throw httpErr(400, `${field} must be at most ${opts.max} characters.`, 'validation_error', { field: field.toLowerCase() });
  }
  return s;
}

function optStrVal(value, field, max = 2000) {
  const s = trimStr(value);
  if (s.length > max) throw httpErr(400, `${field} must be at most ${max} characters.`, 'validation_error', { field: field.toLowerCase() });
  return s;
}

function issueVerificationToken(profile) {
  for (const [token, row] of verificationTokens) {
    if (row.userId === profile.id) verificationTokens.delete(token);
  }
  const raw = 'devv_' + crypto.randomBytes(24).toString('hex');
  verificationTokens.set(raw, {
    userId: profile.id,
    email: normEmail(profile.email),
    expiresAt: Date.now() + 24 * 60 * 60 * 1000
  });
  return raw;
}

function issueResetToken(userId, isAdmin = false) {
  for (const [token, row] of resetTokens) {
    if (row.userId === userId && !!row.admin === isAdmin) resetTokens.delete(token);
  }
  const raw = 'devr_' + crypto.randomBytes(24).toString('hex');
  resetTokens.set(raw, { userId, admin: isAdmin, expiresAt: Date.now() + 60 * 60 * 1000 });
  return raw;
}

function devVerificationUrl(token) {
  return `${SITE_BASE}/verify-email/?token=${encodeURIComponent(token)}`;
}

function devResetUrl(token) {
  return `${SITE_BASE}/reset-password/#access_token=${encodeURIComponent(token)}&type=recovery`;
}

// ---------------------------------------------------------------------------
// Server cart helpers
// ---------------------------------------------------------------------------
function newCartToken() {
  return 'cart_' + crypto.randomUUID().replace(/-/g, '');
}

function cartTokenFrom(req, url, body) {
  const token = trimStr(
    body?.token ?? body?.cart_token ?? body?.cartToken ??
    url.searchParams.get('token') ?? req.headers['x-cart-token']
  );
  if (token && (token.length < 8 || token.length > 80)) {
    throw httpErr(400, 'Cart token must be 8\u201380 characters.', 'invalid_cart_token');
  }
  return token;
}

function imageOf(product) {
  if (!product || !product.image || typeof product.image !== 'object') return null;
  return { src: String(product.image.src ?? ''), alt: String(product.image.alt ?? '') };
}

function resolveCart({ userId, token = '', create = false }) {
  if (userId) {
    const existing = carts
      .filter((c) => c.user_id === userId && c.status === 'active')
      .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))[0] || null;
    if (existing || !create) return { cart: existing, created: false };
    const now = new Date().toISOString();
    const cart = { id: 'cart-' + crypto.randomUUID(), user_id: userId, token: newCartToken(), status: 'active', notes: '', created_at: now, updated_at: now };
    carts.push(cart);
    return { cart, created: true };
  }

  if (token) {
    const existing = carts.find((c) => c.token === token) || null;
    if (existing) {
      if (existing.status === 'active') return { cart: existing, created: false };
      if (!create) return { cart: null, created: false };
    }
  } else if (!create) {
    return { cart: null, created: false };
  }

  const now = new Date().toISOString();
  const freshToken = token && !carts.some((c) => c.token === token) ? token : newCartToken();
  const cart = { id: 'cart-' + crypto.randomUUID(), user_id: null, token: freshToken, status: 'active', notes: '', created_at: now, updated_at: now };
  carts.push(cart);
  return { cart, created: true };
}

function canEditCart(cart, userId, token) {
  if (userId && cart.user_id === userId) return true;
  if (!cart.user_id && token && cart.token === token) return true;
  return false;
}

function buildCart(cart) {
  const rows = cartItems
    .filter((item) => item.cart_id === cart.id)
    .sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)));
  let subtotal = 0;
  let itemCount = 0;
  let lineCount = 0;
  let onRequestCount = 0;
  const items = rows.map((row) => {
    const product = products.find((p) => p.id === row.product_id) || null;
    const price = product && product.price !== null && product.price !== undefined ? Number(product.price) : null;
    const qty = Number(row.qty);
    if (price === null) onRequestCount += 1;
    else subtotal = round2(subtotal + price * qty);
    itemCount += qty;
    lineCount += 1;
    return {
      id: row.id,
      product_id: row.product_id,
      name: product?.name ?? '',
      variant: row.variant ?? '',
      qty,
      unit_price: price,
      line_total: price === null ? null : round2(price * qty),
      image: imageOf(product),
      available: Boolean(product),
      created_at: row.created_at,
      updated_at: row.updated_at
    };
  });
  return {
    id: cart.id,
    user_id: cart.user_id ?? null,
    token: cart.token,
    status: cart.status,
    notes: cart.notes ?? '',
    item_count: itemCount,
    line_count: lineCount,
    subtotal,
    on_request_count: onRequestCount,
    items,
    created_at: cart.created_at,
    updated_at: cart.updated_at
  };
}

function parseQtyVal(value) {
  const raw = value === undefined || value === null ? 1 : value;
  const n = Number(raw);
  if (!Number.isFinite(n) || !Number.isInteger(n)) throw httpErr(400, 'qty must be a whole number.', 'validation_error', { field: 'qty' });
  if (n < 1) throw httpErr(400, 'qty must be at least 1.', 'validation_error', { field: 'qty' });
  if (n > 99) throw httpErr(400, 'qty cannot exceed 99.', 'validation_error', { field: 'qty' });
  return n;
}

function cartItemOut(item, product) {
  const price = product && product.price !== null && product.price !== undefined ? Number(product.price) : null;
  const qty = Number(item.qty);
  return {
    id: item.id,
    product_id: item.product_id,
    name: product?.name ?? '',
    variant: item.variant ?? '',
    qty,
    unit_price: price,
    line_total: price === null ? null : round2(price * qty),
    image: imageOf(product),
    available: Boolean(product),
    created_at: item.created_at,
    updated_at: item.updated_at
  };
}

function loadItemWithCart(req, url, body, itemId) {
  const item = cartItems.find((row) => row.id === itemId);
  if (!item) throw httpErr(404, 'Cart item not found.', 'not_found');
  const cart = carts.find((row) => row.id === item.cart_id);
  if (!cart) throw httpErr(404, 'Cart item not found.', 'not_found');
  const auth = authInfo(req);
  const userId = auth.user?.id ?? null;
  const token = cartTokenFrom(req, url, body);
  if (!canEditCart(cart, userId, token)) throw httpErr(404, 'Cart item not found.', 'not_found');
  if (cart.status !== 'active') throw httpErr(409, 'This cart is no longer active.', 'cart_inactive');
  return { item, cart };
}

// ---------------------------------------------------------------------------
// Wishlist + address helpers
// ---------------------------------------------------------------------------
function wishlistOut(row, product) {
  return { id: row.id, product_id: row.product_id, created_at: row.created_at, product: product || null };
}

function addressOut(row) {
  return {
    id: row.id,
    label: row.label ?? 'Home',
    name: row.name,
    phone: row.phone,
    door: row.door ?? '',
    address: row.address,
    city: row.city,
    state: row.state,
    pincode: row.pincode,
    is_default: row.is_default === true,
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

function parseAddressFields(body, existing) {
  const patch = {};
  const has = (key) => body && Object.prototype.hasOwnProperty.call(body, key);

  if (has('label')) patch.label = optStrVal(body.label, 'label', 40) || 'Home';
  else if (!existing) patch.label = 'Home';
  if (!existing || has('name')) patch.name = reqStrVal(body.name, 'name', { max: 120 });
  if (!existing || has('phone')) {
    const phone = requirePhoneVal(body.phone, 'phone');
    if (phone.length > 30) throw httpErr(400, 'phone must be at most 30 characters.', 'validation_error', { field: 'phone' });
    patch.phone = phone;
  }
  if (has('door')) patch.door = optStrVal(body.door ?? body.door_no ?? body.doorNo, 'door', 120);
  if (!existing || has('address')) patch.address = reqStrVal(body.address, 'address', { min: 3, max: 300 });
  if (!existing || has('city')) patch.city = reqStrVal(body.city, 'city', { max: 100 });
  if (!existing || has('state')) patch.state = reqStrVal(body.state, 'state', { max: 100 });
  if (!existing || has('pincode')) {
    const pincode = trimStr(body.pincode);
    if (!/^[0-9]{6}$/.test(pincode)) throw httpErr(400, 'pincode must be 6 digits.', 'validation_error', { field: 'pincode' });
    patch.pincode = pincode;
  }
  if (has('is_default')) {
    const raw = body.is_default;
    patch.is_default = typeof raw === 'boolean' ? raw : ['true', '1', 'yes', 'on'].includes(String(raw).toLowerCase());
  }
  return patch;
}

function loadOwnAddress(userId, id) {
  const row = addresses.find((a) => a.id === id && a.user_id === userId);
  if (!row) throw httpErr(404, 'Address not found.', 'not_found');
  return row;
}

function clearOtherDefaultAddresses(userId, exceptId) {
  for (const row of addresses) {
    if (row.user_id === userId && row.is_default === true && row.id !== exceptId) row.is_default = false;
  }
}

function rememberCustomerAddress(userId, customer) {
  if (!userId) return;
  try {
    const name = trimStr(customer.name);
    const phone = trimStr(customer.phone);
    const door = trimStr(customer.door).slice(0, 120);
    const addressLine = trimStr(customer.address);
    const city = trimStr(customer.city);
    const state = trimStr(customer.state);
    const pincode = digitsOf(customer.pincode);
    if (
      !name || name.length > 120 || !phone || phone.length > 30 ||
      addressLine.length < 3 || addressLine.length > 300 ||
      !city || city.length > 100 || !state || state.length > 100 ||
      !/^[0-9]{6}$/.test(pincode)
    ) return;
    const duplicate = addresses.some((a) =>
      a.user_id === userId && a.address === addressLine && a.door === door && a.pincode === pincode
    );
    if (duplicate) return;
    const count = addresses.filter((a) => a.user_id === userId).length;
    const now = new Date().toISOString();
    addresses.push({
      id: 'addr-' + crypto.randomUUID(),
      user_id: userId,
      label: 'Shipping',
      name,
      phone,
      door,
      address: addressLine,
      city,
      state,
      pincode,
      is_default: count === 0,
      created_at: now,
      updated_at: now
    });
  } catch (err) {
    console.error('rememberCustomerAddress failed:', err instanceof Error ? err.message : err);
  }
}

// ---------------------------------------------------------------------------
// Coupon helpers
// ---------------------------------------------------------------------------
function calcCouponDiscount(type, value, subtotal, maxDiscount) {
  if (type === 'percent') {
    const cap = maxDiscount !== null && maxDiscount !== undefined ? Number(maxDiscount) : subtotal;
    return round2(Math.min((subtotal * Number(value)) / 100, cap));
  }
  return round2(Math.min(Number(value), subtotal));
}

function formatCouponMinimum(value) {
  const n = Number(value || 0);
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
}

function couponResult(codeRaw, subtotal) {
  const code = trimStr(codeRaw).toUpperCase();
  if (!code) return { valid: false, error: 'Enter a coupon code.' };
  if (!Number.isFinite(subtotal) || subtotal < 0) return { valid: false, error: 'Invalid order subtotal.' };
  const coupon = sharedCoupons.find((c) => String(c.code).toUpperCase() === code);
  if (!coupon) return { valid: false, code, error: 'Coupon code not found.' };
  if (coupon.is_active === false) return { valid: false, code, error: 'This coupon is no longer active.' };
  if (coupon.starts_at && Date.now() < new Date(coupon.starts_at).getTime()) {
    return { valid: false, code, error: 'This coupon is not active yet.' };
  }
  if (coupon.expires_at && Date.now() > new Date(coupon.expires_at).getTime()) {
    return { valid: false, code, error: 'This coupon has expired.' };
  }
  if (coupon.usage_limit !== null && coupon.usage_limit !== undefined && Number(coupon.used_count || 0) >= Number(coupon.usage_limit)) {
    return { valid: false, code, error: 'This coupon has reached its usage limit.' };
  }
  const minOrder = Number(coupon.min_order || 0);
  if (subtotal < minOrder) {
    return { valid: false, code, error: `This coupon needs a minimum order of Rs.${formatCouponMinimum(minOrder)}.` };
  }
  return {
    valid: true,
    code: coupon.code,
    discount_type: coupon.discount_type,
    discount: calcCouponDiscount(coupon.discount_type, coupon.discount_value, subtotal, coupon.max_discount),
    description: coupon.description ?? '',
    coupon
  };
}

function couponPreview(result) {
  if (!result.valid) {
    const out = { valid: false, error: result.error };
    if (result.code) out.code = result.code;
    return out;
  }
  return {
    valid: true,
    code: result.code,
    discount_type: result.discount_type,
    discount: result.discount,
    description: result.description
  };
}

// ---------------------------------------------------------------------------
// Order + return view helpers
// ---------------------------------------------------------------------------
function findOrderEntry(ref) {
  const raw = trimStr(ref);
  if (!raw) return null;
  return orders.find((entry) => entry.id === raw) ||
    orders.find((entry) => String(entry.order.order_no).toUpperCase() === raw.toUpperCase()) ||
    null;
}

function publicOrderOf(order) {
  if (!order || typeof order !== 'object') return order;
  const { admin_notes: _adminNotes, ...rest } = order;
  return rest;
}

function maskEmail(value) {
  const email = trimStr(value);
  const at = email.indexOf('@');
  if (at <= 0 || at === email.length - 1) return '***';
  return `${email[0]}***@${email.slice(at + 1)}`;
}

function maskPhone(value) {
  const d = digitsOf(value);
  if (d.length < 4) return '******';
  return `******${d.slice(-4)}`;
}

function maskedAddress(address) {
  const addr = address && typeof address === 'object' ? address : {};
  return {
    city: String(addr.city ?? ''),
    state: String(addr.state ?? ''),
    pincode: String(addr.pincode ?? '')
  };
}

function maskedOrderOf(order) {
  const base = publicOrderOf(order);
  return {
    ...base,
    email: maskEmail(order.email),
    phone: maskPhone(order.phone),
    address: maskedAddress(order.address),
    notes: ''
  };
}

function maskedShipmentOf(shipment) {
  if (!shipment) return null;
  return {
    id: shipment.id,
    order_id: shipment.order_id,
    carrier: shipment.carrier,
    tracking_number: shipment.tracking_number,
    tracking_url: shipment.tracking_url,
    status: shipment.status,
    shipped_at: shipment.shipped_at,
    delivered_at: shipment.delivered_at,
    created_at: shipment.created_at ?? null,
    updated_at: shipment.updated_at ?? null
  };
}

function canViewOrderAs(order, auth, emailQuery) {
  if (auth.isAdmin) return true;
  if (auth.user) {
    const userEmail = String(auth.user.email || '').toLowerCase();
    if (order.user_id === auth.user.id) return true;
    if (userEmail && String(order.email || '').toLowerCase() === userEmail) return true;
  }
  const supplied = trimStr(emailQuery).toLowerCase();
  if (supplied && String(order.email || '').toLowerCase() === supplied) return true;
  return false;
}

function isOrderOwnedBy(order, auth) {
  return Boolean(auth.user) && order.user_id === auth.user.id;
}

function customerOrderDetail(entry, opts = {}) {
  const { order, items, payment } = entry;
  const admin = opts.admin === true;
  const mask = opts.mask === true && !admin;
  const owned = opts.owned === true;
  const shipment = entry.shipment || order.shipment || null;
  const orderReturns = sharedReturns
    .filter((ret) => ret.order_id === order.id)
    .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
    .map((ret) => {
      if (admin) return { ...ret };
      if (mask) return { ...ret, email: maskEmail(ret.email), admin_note: '' };
      return { ...ret, admin_note: '' };
    });

  let instructions = null;
  if (
    ['pending', 'pending_verification', 'failed'].includes(order.payment_status) &&
    ['cod', 'upi', 'card', 'bank_transfer', 'razorpay'].includes(order.payment_method) &&
    pmEnabled(order.payment_method)
  ) {
    instructions = publicInstructions(instructionsFor(order));
  }

  let outOrder;
  if (admin) outOrder = order;
  else if (mask) outOrder = maskedOrderOf(order);
  else outOrder = publicOrderOf(order);

  let outShipment;
  if (admin) outShipment = shipment;
  else if (mask) outShipment = maskedShipmentOf(shipment);
  else outShipment = shipment ? { ...shipment, notes: '' } : null;

  const payload = {
    order: outOrder,
    items,
    payment: publicPayment(payment),
    shipment: outShipment,
    returns: orderReturns,
    instructions
  };
  if (mask) payload.privacy = 'masked';
  return payload;
}

function returnOut(row) {
  return {
    id: row.id,
    return_no: row.return_no,
    order_id: row.order_id,
    order_item_id: row.order_item_id ?? null,
    user_id: row.user_id ?? null,
    email: row.email,
    reason: row.reason,
    details: row.details ?? '',
    status: row.status,
    admin_note: row.admin_note ?? '',
    refund_amount: row.refund_amount ?? null,
    refund_reference: row.refund_reference ?? null,
    created_at: row.created_at,
    resolved_at: row.resolved_at ?? null,
    updated_at: row.updated_at
  };
}

function pageOf(url, defLimit = 50, maxLimit = 200) {
  const rawLimit = Number(url.searchParams.get('limit') ?? defLimit);
  const rawOffset = Number(url.searchParams.get('offset') ?? 0);
  const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(Math.trunc(rawLimit), 1), maxLimit) : defLimit;
  const offset = Number.isFinite(rawOffset) ? Math.max(Math.trunc(rawOffset), 0) : 0;
  return { limit, offset };
}

async function handleAuthRequest(req, res, method, pathname, url) {
  const p = pathname;
  const body = (method === 'POST' || method === 'PATCH' || method === 'PUT') ? await readBody(req) : {};

  if (method === 'POST' && p === '/auth/register') {
    const email = requireEmailVal(body.email);
    const password = requirePasswordVal(body.password);
    const fullName = optStrVal(body.full_name ?? body.fullName ?? body.name, 'Full name', 120);
    const phone = optionalPhoneVal(body.phone, 'Phone');
    if (email === normEmail(ADMIN.email) || sharedUsers.some((u) => normEmail(u.email) === email)) {
      throw httpErr(
        409,
        'That registration could not be completed. If you already have an account, please sign in instead.',
        'register_failed'
      );
    }
    const now = new Date().toISOString();
    const id = 'u-' + crypto.randomUUID();
    const profile = {
      id,
      email,
      full_name: fullName,
      phone,
      role: 'customer',
      is_active: true,
      created_at: now,
      updated_at: now
    };
    sharedUsers.push(profile);
    seedAuthUser(profile, password, false);
    const verificationToken = issueVerificationToken(profile);
    console.log(`[dev-api] verification link for ${email}: ${devVerificationUrl(verificationToken)}`);
    return respond(res, 201, {
      user: { id, email },
      profile: profileOut(profile),
      session: null,
      verification_required: true,
      message: 'Almost there \u2014 we have emailed you a verification link. Please verify your email before signing in.',
      dev_verification_token: verificationToken,
      dev_verification_url: devVerificationUrl(verificationToken)
    });
  }

  if (method === 'POST' && p === '/auth/login') {
    const email = requireEmailVal(body.email);
    const password = typeof body.password === 'string' ? body.password : '';
    if (!password) throw httpErr(400, 'Password is required.', 'validation_error', { field: 'password' });
    if (email === normEmail(ADMIN.email) && password === ADMIN.password) {
      return respond(res, 200, {
        ...adminPayload(),
        profile: profileOut(adminRuntime),
        session: adminSessionOut()
      });
    }
    const record = authUserByEmail.get(email);
    if (!record || record.password !== password) throw httpErr(401, 'Invalid email or password.', 'invalid_credentials');
    const profile = sharedUsers.find((u) => u.id === record.id);
    if (!profile) throw httpErr(401, 'Invalid email or password.', 'invalid_credentials');
    if (!record.emailVerified) {
      throw httpErr(
        403,
        'Please verify your email address before signing in. Check your inbox for the verification link.',
        'email_not_verified'
      );
    }
    if (profile.is_active === false) {
      throw httpErr(403, 'Your account has been disabled. Please contact the store.', 'account_disabled');
    }
    const session = issueCustomerSession(profile.id);
    return respond(res, 200, {
      user: { id: profile.id, email: profile.email },
      profile: profileOut(profile),
      session
    });
  }

  if (method === 'POST' && p === '/auth/logout') {
    const token = bearerOf(req);
    if (token && token !== ADMIN.token) revokeSessionByAccess(token);
    return respond(res, 200, { ok: true });
  }

  if (method === 'POST' && p === '/auth/refresh') {
    const refreshToken = trimStr(body.refresh_token ?? body.refreshToken);
    if (!refreshToken) throw httpErr(400, 'refresh_token is required.', 'validation_error', { field: 'refresh_token' });
    if (refreshToken === ADMIN.refresh) {
      return respond(res, 200, {
        ...adminPayload(),
        profile: profileOut(adminRuntime),
        session: adminSessionOut()
      });
    }
    const access = refreshIndex.get(refreshToken);
    const session = access ? customerSessions.get(access) : null;
    const profile = session ? sharedUsers.find((u) => u.id === session.userId) : null;
    if (!session || !profile) throw httpErr(401, 'Your session has expired. Please sign in again.', 'unauthorized');
    if (profile.is_active === false) throw httpErr(403, 'Your account has been disabled. Please contact the store.', 'forbidden');
    revokeSessionByAccess(access);
    const next = issueCustomerSession(profile.id);
    return respond(res, 200, {
      user: { id: profile.id, email: profile.email },
      profile: profileOut(profile),
      session: next
    });
  }

  if (method === 'GET' && p === '/auth/me') {
    const auth = requireAuthUser(req);
    return respond(res, 200, {
      user: { id: auth.user.id, email: auth.user.email },
      profile: profileOut(auth.profile),
      is_admin: auth.isAdmin,
      is_superadmin: auth.isSuperadmin
    });
  }

  if (method === 'PATCH' && p === '/auth/me') {
    const auth = requireAuthUser(req);
    const patch = {};
    if (body.full_name !== undefined || body.fullName !== undefined) {
      patch.full_name = optStrVal(body.full_name ?? body.fullName, 'Full name', 120);
    }
    if (body.phone !== undefined) patch.phone = optionalPhoneVal(body.phone, 'Phone');
    if (Object.keys(patch).length === 0) throw httpErr(400, 'Nothing to update.', 'validation_error');
    if (Object.prototype.hasOwnProperty.call(patch, 'full_name')) auth.profile.full_name = patch.full_name;
    if (Object.prototype.hasOwnProperty.call(patch, 'phone')) auth.profile.phone = patch.phone;
    auth.profile.updated_at = new Date().toISOString();
    return respond(res, 200, { profile: profileOut(auth.profile) });
  }

  if (method === 'POST' && p === '/auth/change-password') {
    const auth = requireAuthUser(req);
    const current = typeof body.current_password === 'string' ? body.current_password : '';
    const next = requirePasswordVal(body.new_password ?? body.newPassword, 'New password');
    if (!current) throw httpErr(400, 'Current password is required.', 'validation_error', { field: 'current_password' });
    if (current === next) {
      throw httpErr(400, 'The new password must be different from the current one.', 'validation_error');
    }
    if (auth.isAdmin) {
      if (current !== ADMIN.password) throw httpErr(400, 'Your current password is incorrect.', 'invalid_password');
      ADMIN.password = next;
      return respond(res, 200, { ok: true, message: 'Your password has been updated.' });
    }
    const record = authUsers.get(auth.user.id);
    if (!record || record.password !== current) throw httpErr(400, 'Your current password is incorrect.', 'invalid_password');
    record.password = next;
    return respond(res, 200, { ok: true, message: 'Your password has been updated.' });
  }

  if (method === 'POST' && p === '/auth/forgot-password') {
    const email = requireEmailVal(body.email);
    const message = 'If an account exists for that email, a password reset link is on its way.';
    let dev = null;
    if (email === normEmail(ADMIN.email)) {
      const token = issueResetToken(ADMIN.id, true);
      dev = { token, url: devResetUrl(token) };
    } else {
      const record = authUserByEmail.get(email);
      if (record) {
        const token = issueResetToken(record.id, false);
        dev = { token, url: devResetUrl(token) };
      }
    }
    const payload = { ok: true, message };
    if (dev) {
      console.log(`[dev-api] password reset link for ${email}: ${dev.url}`);
      payload.dev_reset_token = dev.token;
      payload.dev_reset_url = dev.url;
    }
    return respond(res, 200, payload);
  }

  if (method === 'POST' && p === '/auth/reset-password') {
    const token = bearerOf(req);
    let principal = null;
    let viaReset = false;
    if (token) {
      const resetRow = resetTokens.get(token);
      if (resetRow) {
        if (resetRow.expiresAt <= Date.now()) {
          resetTokens.delete(token);
          throw httpErr(401, 'This password reset link is invalid or has expired. Please request a new one.', 'unauthorized');
        }
        principal = { userId: resetRow.userId, admin: Boolean(resetRow.admin) };
        viaReset = true;
      } else if (token === ADMIN.token) {
        principal = { userId: ADMIN.id, admin: true };
      } else {
        const session = customerSessions.get(token);
        if (session && session.expiresAt * 1000 > Date.now()) principal = { userId: session.userId, admin: false };
      }
    }
    if (!principal) {
      throw httpErr(401, 'This password reset link is invalid or has expired. Please request a new one.', 'unauthorized');
    }
    const password = requirePasswordVal(body.password ?? body.new_password, 'Password');
    if (principal.admin) {
      if (principal.userId !== ADMIN.id) throw httpErr(401, 'This password reset link is invalid or has expired. Please request a new one.', 'unauthorized');
      ADMIN.password = password;
    } else {
      const record = authUsers.get(principal.userId);
      if (!record) throw httpErr(401, 'This password reset link is invalid or has expired. Please request a new one.', 'unauthorized');
      record.password = password;
    }
    if (viaReset) {
      for (const [key, row] of resetTokens) {
        if (row.userId === principal.userId && Boolean(row.admin) === principal.admin) resetTokens.delete(key);
      }
    }
    return respond(res, 200, { ok: true, message: 'Your password has been updated. You can sign in with it now.' });
  }

  if (method === 'POST' && p === '/auth/verify-email') {
    const token = trimStr(body.token ?? url.searchParams.get('token'));
    if (token.length < 32 || token.length > 200) {
      throw httpErr(400, 'This verification link is invalid or has expired. Please request a new one.', 'verification_invalid');
    }
    const row = verificationTokens.get(token);
    if (!row || row.expiresAt <= Date.now()) {
      verificationTokens.delete(token);
      throw httpErr(400, 'This verification link is invalid or has expired. Please request a new one.', 'verification_invalid');
    }
    const record = authUsers.get(row.userId);
    if (record) record.emailVerified = true;
    for (const [key, item] of verificationTokens) {
      if (item.userId === row.userId) verificationTokens.delete(key);
    }
    return respond(res, 200, { ok: true, message: 'Your email address is verified. You can sign in now.' });
  }

  if (method === 'POST' && p === '/auth/resend-verification') {
    const email = requireEmailVal(body.email);
    const message = 'If that account still needs verification, a new link is on its way.';
    const payload = { ok: true, message };
    const record = authUserByEmail.get(email);
    if (record && !record.emailVerified) {
      const profile = sharedUsers.find((u) => u.id === record.id);
      if (profile) {
        const token = issueVerificationToken(profile);
        console.log(`[dev-api] verification link for ${email}: ${devVerificationUrl(token)}`);
        payload.dev_verification_token = token;
        payload.dev_verification_url = devVerificationUrl(token);
      }
    }
    return respond(res, 200, payload);
  }

  return null;
}

async function handleCustomerRoutes(req, res, method, pathname, url) {
  let m;

  if (pathname.startsWith('/auth/')) return handleAuthRequest(req, res, method, pathname, url);

  if (method === 'POST' && pathname === '/coupons/validate') {
    const body = await readBody(req);
    const code = trimStr(body.code ?? body.coupon_code).toUpperCase();
    if (!code) throw httpErr(400, 'Enter a coupon code.', 'validation_error', { field: 'code' });
    const rawSubtotal = body.subtotal ?? body.sub_total;
    if (rawSubtotal === undefined || rawSubtotal === null || rawSubtotal === '') {
      throw httpErr(400, 'subtotal is required.', 'validation_error', { field: 'subtotal' });
    }
    const subtotal = Number(rawSubtotal);
    if (!Number.isFinite(subtotal)) throw httpErr(400, 'subtotal must be a number.', 'validation_error', { field: 'subtotal' });
    if (subtotal < 0) throw httpErr(400, 'subtotal must be at least 0.', 'validation_error', { field: 'subtotal' });
    return respond(res, 200, couponPreview(couponResult(code, subtotal)));
  }

  // Carts
  if (method === 'GET' && pathname === '/cart') {
    const auth = authInfo(req);
    const userId = auth.user?.id ?? null;
    const token = cartTokenFrom(req, url);
    const { cart } = resolveCart({ userId, token, create: false });
    if (!cart || cart.status !== 'active') {
      return respond(res, 200, { cart: null, token: userId ? null : (token || null) });
    }
    return respond(res, 200, { cart: buildCart(cart), token: cart.user_id ? null : cart.token });
  }

  if (method === 'POST' && pathname === '/cart/items') {
    const body = await readBody(req);
    const auth = authInfo(req);
    const userId = auth.user?.id ?? null;
    const token = cartTokenFrom(req, url, body);
    const productId = trimStr(body.product_id ?? body.productId ?? body.id);
    if (!productId) throw httpErr(400, 'product_id is required.', 'validation_error', { field: 'product_id' });
    const product = products.find((p) => p.id === productId);
    if (!product) throw httpErr(404, 'Product not found.', 'not_found');
    if (product.price === null || product.price === undefined) {
      throw httpErr(400, `"${product.name}" is available on request. Please contact the store to order it.`, 'price_on_request');
    }
    const variants = Array.isArray(product.variants) ? product.variants.map((v) => String(v)) : [];
    const variant = trimStr(body.variant ?? body.option);
    if (variants.length > 0) {
      if (!variant) throw httpErr(400, `Please choose a variant for "${product.name}".`, 'variant_required');
      if (!variants.includes(variant)) throw httpErr(400, 'The selected variant is not available for this piece.', 'invalid_variant');
    } else if (variant) {
      throw httpErr(400, 'The selected variant is not available for this piece.', 'invalid_variant');
    }
    const qty = parseQtyVal(body.qty ?? body.quantity ?? 1);
    const { cart } = resolveCart({ userId, token, create: true });
    if (!cart) throw httpErr(404, 'Cart not found.', 'not_found');
    const now = new Date().toISOString();
    const existing = cartItems.find((item) => item.cart_id === cart.id && item.product_id === productId && (item.variant || '') === variant);
    if (existing) {
      existing.qty = Math.min(99, Number(existing.qty) + qty);
      existing.updated_at = now;
      cart.updated_at = now;
      return respond(res, 200, {
        cart: buildCart(cart),
        item: cartItemOut(existing, product),
        token: cart.user_id ? null : cart.token
      });
    }
    const item = {
      id: 'ci-' + crypto.randomUUID(),
      cart_id: cart.id,
      product_id: productId,
      variant,
      qty,
      created_at: now,
      updated_at: now
    };
    cartItems.push(item);
    cart.updated_at = now;
    return respond(res, 201, {
      cart: buildCart(cart),
      item: cartItemOut(item, product),
      token: cart.user_id ? null : cart.token
    });
  }

  if ((m = pathname.match(/^\/cart\/items\/([^/]+)$/))) {
    if (method === 'PATCH' || method === 'PUT') {
      const body = await readBody(req);
      const { item, cart } = loadItemWithCart(req, url, body, dec(m[1]));
      const qty = parseQtyVal(body.qty ?? body.quantity);
      const now = new Date().toISOString();
      item.qty = qty;
      item.updated_at = now;
      cart.updated_at = now;
      return respond(res, 200, { cart: buildCart(cart) });
    }
    if (method === 'DELETE') {
      const { item, cart } = loadItemWithCart(req, url, null, dec(m[1]));
      const idx = cartItems.indexOf(item);
      if (idx !== -1) cartItems.splice(idx, 1);
      cart.updated_at = new Date().toISOString();
      return respond(res, 200, { cart: buildCart(cart) });
    }
  }

  if (method === 'DELETE' && pathname === '/cart') {
    const auth = authInfo(req);
    const userId = auth.user?.id ?? null;
    const token = cartTokenFrom(req, url);
    const { cart } = resolveCart({ userId, token, create: false });
    if (!cart || cart.status !== 'active') return respond(res, 200, { ok: true, cart: null });
    for (let i = cartItems.length - 1; i >= 0; i -= 1) {
      if (cartItems[i].cart_id === cart.id) cartItems.splice(i, 1);
    }
    cart.updated_at = new Date().toISOString();
    return respond(res, 200, { ok: true, cart: buildCart(cart) });
  }

  // Wishlist
  if (pathname === '/wishlist') {
    if (method === 'GET') {
      const auth = requireAuthUser(req);
      const rows = wishlists
        .filter((row) => row.user_id === auth.user.id)
        .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      const items = rows
        .map((row) => {
          const product = products.find((p) => p.id === row.product_id);
          return product ? wishlistOut(row, product) : null;
        })
        .filter(Boolean);
      return respond(res, 200, { items, total: items.length });
    }
    if (method === 'POST') {
      const auth = requireAuthUser(req);
      const body = await readBody(req);
      const productId = trimStr(body.product_id ?? body.productId ?? body.id);
      if (!productId) throw httpErr(400, 'product_id is required.', 'validation_error', { field: 'product_id' });
      const product = products.find((p) => p.id === productId);
      if (!product) throw httpErr(404, 'Product not found.', 'not_found');
      const existing = wishlists.find((row) => row.user_id === auth.user.id && row.product_id === productId);
      if (existing) return respond(res, 200, { item: wishlistOut(existing, product), already: true });
      const row = {
        id: 'wl-' + crypto.randomUUID(),
        user_id: auth.user.id,
        product_id: productId,
        created_at: new Date().toISOString()
      };
      wishlists.push(row);
      return respond(res, 201, { item: wishlistOut(row, product) });
    }
  }
  if (method === 'DELETE' && (m = pathname.match(/^\/wishlist\/([^/]+)$/))) {
    const auth = requireAuthUser(req);
    const productId = dec(m[1]);
    const idx = wishlists.findIndex((row) => row.user_id === auth.user.id && row.product_id === productId);
    if (idx === -1) throw httpErr(404, 'Not in your wishlist.', 'not_found');
    wishlists.splice(idx, 1);
    return respond(res, 200, { ok: true, deleted: productId });
  }

  // Addresses
  if (pathname === '/addresses') {
    if (method === 'GET') {
      const auth = requireAuthUser(req);
      const rows = addresses
        .filter((row) => row.user_id === auth.user.id)
        .sort((a, b) =>
          Number(b.is_default === true) - Number(a.is_default === true) ||
          String(b.created_at).localeCompare(String(a.created_at))
        );
      return respond(res, 200, { addresses: rows.map(addressOut), total: rows.length });
    }
    if (method === 'POST') {
      const auth = requireAuthUser(req);
      const body = await readBody(req);
      const patch = parseAddressFields(body, null);
      const count = addresses.filter((row) => row.user_id === auth.user.id).length;
      const makeDefault = patch.is_default === true || count === 0;
      if (makeDefault) clearOtherDefaultAddresses(auth.user.id, null);
      patch.is_default = makeDefault;
      const now = new Date().toISOString();
      const row = {
        id: 'addr-' + crypto.randomUUID(),
        user_id: auth.user.id,
        label: patch.label ?? 'Home',
        name: patch.name,
        phone: patch.phone,
        door: patch.door ?? '',
        address: patch.address,
        city: patch.city,
        state: patch.state,
        pincode: patch.pincode,
        is_default: makeDefault,
        created_at: now,
        updated_at: now
      };
      addresses.push(row);
      return respond(res, 201, { address: addressOut(row) });
    }
  }
  if ((m = pathname.match(/^\/addresses\/([^/]+)$/))) {
    if (method === 'PATCH' || method === 'PUT') {
      const auth = requireAuthUser(req);
      const existing = loadOwnAddress(auth.user.id, dec(m[1]));
      const body = await readBody(req);
      const patch = parseAddressFields(body, existing);
      if (Object.keys(patch).length === 0) return respond(res, 200, { address: addressOut(existing) });
      let promoteId = null;
      if (patch.is_default === true) {
        if (existing.is_default !== true) clearOtherDefaultAddresses(auth.user.id, existing.id);
      } else if (patch.is_default === false && existing.is_default === true) {
        const other = addresses
          .filter((row) => row.user_id === auth.user.id && row.id !== existing.id)
          .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))[0] || null;
        if (other) promoteId = other.id;
        else patch.is_default = true;
      }
      Object.assign(existing, patch, { updated_at: new Date().toISOString() });
      if (promoteId) {
        const promoted = addresses.find((row) => row.id === promoteId && row.user_id === auth.user.id);
        if (promoted) {
          promoted.is_default = true;
          promoted.updated_at = new Date().toISOString();
        }
      }
      return respond(res, 200, { address: addressOut(existing), promoted: promoteId });
    }
    if (method === 'DELETE') {
      const auth = requireAuthUser(req);
      const existing = loadOwnAddress(auth.user.id, dec(m[1]));
      const idx = addresses.indexOf(existing);
      if (idx !== -1) addresses.splice(idx, 1);
      let promoted = null;
      if (existing.is_default === true) {
        const next = addresses
          .filter((row) => row.user_id === auth.user.id)
          .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))[0] || null;
        if (next) {
          next.is_default = true;
          next.updated_at = new Date().toISOString();
          promoted = next.id;
        }
      }
      return respond(res, 200, { ok: true, deleted: existing.id, promoted });
    }
  }

  // Customer order history
  if (method === 'GET' && pathname === '/orders') {
    const probe = authInfo(req);
    if (probe.isAdmin) return null;
    const auth = requireAuthUser(req);
    const { limit, offset } = pageOf(url, 50, 200);
    const rows = orders
      .filter((entry) => entry.order.user_id === auth.user.id)
      .sort((a, b) => String(b.order.placed_at).localeCompare(String(a.order.placed_at)));
    return respond(res, 200, {
      orders: rows.slice(offset, offset + limit).map((entry) => publicOrderOf(entry.order)),
      total: rows.length,
      limit,
      offset
    });
  }

  if (method === 'POST' && (m = pathname.match(/^\/orders\/([^/]+)\/cancel$/))) {
    const probe = authInfo(req);
    if (probe.isAdmin) return null;
    const body = await readBody(req);
    const auth = authInfo(req);
    const entry = findOrderEntry(dec(m[1]));
    const order = entry ? entry.order : null;
    if (!entry || !order || !canViewOrderAs(order, auth, body.email ?? url.searchParams.get('email'))) {
      throw httpErr(404, 'Order not found.', 'not_found');
    }
    const owned = isOrderOwnedBy(order, auth);
    const view = (row) => (auth.isAdmin ? row : owned ? publicOrderOf(row) : maskedOrderOf(row));
    if (order.status === 'cancelled') return respond(res, 200, { ok: true, changed: false, order: view(order) });
    if (['shipped', 'delivered', 'returned'].includes(order.status)) {
      throw httpErr(409, 'This order has already shipped. Please request a return instead.', 'invalid_transition');
    }
    if (!auth.isAdmin && order.payment_status === 'paid') {
      throw httpErr(409, 'This order is already paid. Please contact the store to cancel it.', 'contact_store');
    }
    const reason = optStrVal(body.reason ?? body.note, 'Reason', 400);
    const now = new Date().toISOString();
    order.status = 'cancelled';
    order.cancelled_at = now;
    order.updated_at = now;
    if (['pending', 'pending_verification', 'failed'].includes(order.payment_status)) order.payment_status = 'cancelled';
    order.notes = reason ? `Cancelled by customer: ${reason}` : 'Cancelled by customer';
    if (entry.payment && ['pending', 'created', 'authorized', 'pending_verification'].includes(entry.payment.status)) {
      entry.payment.status = 'cancelled';
      entry.payment.updated_at = now;
    }
    if (order.coupon_code) {
      const coupon = sharedCoupons.find((c) => String(c.code).toUpperCase() === String(order.coupon_code).toUpperCase());
      if (coupon) coupon.used_count = Math.max(0, Number(coupon.used_count || 0) - 1);
    }
    for (const item of entry.items) {
      const row = sharedInventory.find((r) => r.product_id === item.product_id && String(r.variant || '') === String(item.variant || ''));
      if (row) {
        row.stock = Number(row.stock) + Number(item.qty || 0);
        row.updated_at = now;
      }
    }
    if (order.stock_reserved_until) order.stock_reserved_until = null;
    return respond(res, 200, { ok: true, changed: true, order: view(order) });
  }

  if (method === 'GET' && (m = pathname.match(/^\/orders\/([^/]+)$/))) {
    const auth = authInfo(req);
    if (auth.isAdmin) return null;
    const entry = findOrderEntry(dec(m[1]));
    if (!entry) throw httpErr(404, 'Order not found.', 'not_found');
    if (!canViewOrderAs(entry.order, auth, url.searchParams.get('email'))) {
      throw httpErr(404, 'Order not found.', 'not_found');
    }
    const owned = isOrderOwnedBy(entry.order, auth);
    return respond(res, 200, customerOrderDetail(entry, { admin: false, mask: !owned, owned }));
  }

  // Customer returns
  if (method === 'GET' && pathname === '/returns') {
    const probe = authInfo(req);
    if (probe.isAdmin) return null;
    const auth = requireAuthUser(req);
    const { limit, offset } = pageOf(url, 50, 200);
    const rows = sharedReturns
      .filter((row) => row.user_id === auth.user.id)
      .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
    const out = rows.slice(offset, offset + limit).map((row) => {
      const entry = orders.find((o) => o.id === row.order_id);
      const order = entry ? entry.order : null;
      return {
        ...returnOut({ ...row, admin_note: '' }),
        order_info: order
          ? {
              order_no: order.order_no,
              customer_name: order.customer_name,
              email: order.email,
              status: order.status,
              payment_status: order.payment_status,
              total: order.total
            }
          : null
      };
    });
    return respond(res, 200, { returns: out, total: rows.length, limit, offset });
  }

  if (method === 'POST' && pathname === '/returns') {
    const auth = authInfo(req);
    const body = await readBody(req);
    const orderNo = trimStr(body.order_no ?? body.orderNo ?? body.order).toUpperCase();
    const email = normEmail(body.email);
    if (!orderNo || !email) throw httpErr(400, 'Order number and email are required.', 'validation_error');
    const entry = orders.find((o) => String(o.order.order_no).toUpperCase() === orderNo) || null;
    const order = entry ? entry.order : null;
    if (!order || normEmail(order.email) !== email) throw httpErr(404, 'No order found with that number and email.', 'not_found');
    if (order.status === 'returned') {
      throw httpErr(400, 'A return has already been completed for this order.', 'return_not_allowed');
    }
    if (!['shipped', 'delivered'].includes(order.status)) {
      throw httpErr(400, 'Only shipped or delivered orders can be returned.', 'return_not_allowed');
    }
    if (order.delivered_at) {
      const age = Date.now() - new Date(order.delivered_at).getTime();
      if (age > RETURN_WINDOW_MS) {
        throw httpErr(400, 'The 7-day return window for this order has passed.', 'return_window_closed');
      }
    }
    let orderItemId = null;
    const rawItemId = body.order_item_id ?? body.orderItemId;
    if (rawItemId !== undefined && rawItemId !== null && trimStr(rawItemId) !== '') {
      orderItemId = trimStr(rawItemId);
      if (!entry.items.some((item) => item.id === orderItemId)) {
        throw httpErr(400, 'That item is not part of this order.', 'validation_error', { field: 'order_item_id' });
      }
    }
    const reason = reqStrVal(body.reason, 'Reason', { max: 200 });
    const details = optStrVal(body.details ?? body.message ?? body.note, 'Details', 2000);
    const openStatuses = ['requested', 'approved', 'received'];
    const duplicate = sharedReturns.some((row) =>
      row.order_id === order.id &&
      openStatuses.includes(row.status) &&
      (orderItemId ? row.order_item_id === orderItemId : !row.order_item_id)
    );
    if (duplicate) throw httpErr(409, 'A return request is already open for this item.', 'return_exists');
    const seq = adminState.nextReturnSeq();
    const now = new Date().toISOString();
    const ret = {
      id: 'ret-' + String(seq).padStart(4, '0'),
      return_no: 'RET-' + adminState.shortDate(now) + '-' + String(seq).padStart(4, '0'),
      order_id: order.id,
      order_item_id: orderItemId,
      user_id: auth.user?.id ?? null,
      email: order.email,
      reason,
      details,
      status: 'requested',
      admin_note: '',
      refund_amount: null,
      refund_reference: null,
      created_at: now,
      resolved_at: null,
      updated_at: now
    };
    sharedReturns.push(ret);
    return respond(res, 201, { ok: true, return: returnOut(ret), order_no: order.order_no });
  }

  if (method === 'GET' && (m = pathname.match(/^\/returns\/([^/]+)$/))) {
    const probe = authInfo(req);
    if (probe.isAdmin) return null;
    const auth = requireAuthUser(req);
    const ret = sharedReturns.find((row) => row.id === dec(m[1]));
    if (!ret || ret.user_id !== auth.user.id) throw httpErr(404, 'Return not found.', 'not_found');
    const entry = orders.find((o) => o.id === ret.order_id);
    if (!entry) throw httpErr(404, 'Order not found.', 'not_found');
    return respond(res, 200, {
      return: returnOut({ ...ret, admin_note: '' }),
      order: publicOrderOf(entry.order)
    });
  }

  return null;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1:' + PORT);
  let pathname = url.pathname;
  if (pathname.startsWith('/api')) pathname = pathname.slice(4);
  if (!pathname.startsWith('/')) pathname = '/' + pathname;
  const method = req.method || 'GET';
  let status = 500;

  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'apikey, authorization, content-type, x-client-info',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Max-Age': '600'
    });
    res.end();
    return;
  }

  try {
    if (method === 'GET' && pathname === '/health') {
      status = 200;
      const now = new Date();
      return send(res, 200, {
        ok: true,
        service: 'kashmir-emporium-api',
        time: now.toISOString(),
        timestamp: now.getTime(),
        mode: 'dev',
        products: products.length,
        pages: Object.keys(pages).length,
        faqs: faqs.length,
        credits: credits.length
      });
    }
    if (method === 'GET' && pathname === '/') {
      status = 200;
      return send(res, 200, {
        name: 'Kashmir Emporium API',
        ok: true,
        health: '/health',
        docs: 'See README.md in the repository for the endpoint reference.'
      });
    }
    if (method === 'GET' && pathname === '/products') {
      const category = url.searchParams.get('category');
      status = 200;
      return send(res, 200, category ? products.filter((p) => p.category === category) : products);
    }
    {
      const reviewMatch = pathname.match(/^\/products\/([^/]+)\/reviews$/);
      if (method === 'GET' && reviewMatch) {
        const productId = decodeURIComponent(reviewMatch[1]);
        if (!products.some((p) => p.id === productId)) {
          status = 404;
          return fail(res, 404, 'Product not found.', 'not_found');
        }
        const limit = Math.max(1, Math.min(200, Number(url.searchParams.get('limit')) || 50));
        const offset = Math.max(0, Number(url.searchParams.get('offset')) || 0);
        status = 200;
        return send(res, 200, {
          product_id: productId,
          average: 0,
          count: 0,
          distribution: { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 },
          reviews: [],
          total: 0,
          limit,
          offset
        });
      }
    }
    if (method === 'GET' && pathname === '/categories') {
      status = 200;
      return send(res, 200, categories);
    }
    if (method === 'GET' && pathname === '/faqs') {
      status = 200;
      return send(res, 200, faqs);
    }
    if (method === 'GET' && pathname === '/credits') {
      status = 200;
      return send(res, 200, credits);
    }
    if (method === 'GET' && pathname === '/settings') {
      status = 200;
      return send(res, 200, settings);
    }
    if (method === 'GET' && pathname.startsWith('/pages/')) {
      const slug = decodeURIComponent(pathname.slice(7));
      const page = pages[slug];
      if (!page) { status = 404; return fail(res, 404, 'Page not found.', 'not_found'); }
      status = 200;
      return send(res, 200, page);
    }
    if (method === 'POST' && pathname === '/contact') {
      const body = await readBody(req);
      if (!String(body.name || '').trim()) { status = 400; return fail(res, 400, 'Name is required.', 'validation_error'); }
      if (!body.email && !body.phone) { status = 400; return fail(res, 400, 'Add an email address or phone number so we can reply.', 'validation_error'); }
      if (!String(body.message || '').trim()) { status = 400; return fail(res, 400, 'Message is required.', 'validation_error'); }
      contactSeq += 1;
      status = 201;
      return send(res, 201, { ok: true, id: 'msg-' + contactSeq, message: 'Thank you \u2014 we will get back to you shortly.' });
    }
    const customerStatus = await handleCustomerRoutes(req, res, method, pathname, url);
    if (customerStatus) { status = customerStatus; return; }
    if (method === 'POST' && pathname === '/orders') {
      const body = await readBody(req);
      const auth = authInfo(req);
      const userId = auth.user?.id ?? null;
      const rawItems = Array.isArray(body.items) ? body.items : (Array.isArray(body.cart) ? body.cart : null);
      if (!rawItems || !rawItems.length) throw httpErr(400, 'Your bag is empty.', 'empty_order');
      if (rawItems.length > 50) throw httpErr(400, 'Too many items in one order (max 50).', 'too_many_items');
      const rawPm = String(body.payment_method ?? body.paymentMethod ?? '').trim().toLowerCase();
      const PM_ALIASES = {
        cod: 'cod', cash: 'cod', cash_on_delivery: 'cod',
        upi: 'upi',
        card: 'card', credit_card: 'card', debit_card: 'card', atm_card: 'card', card_payment: 'card',
        razorpay: 'razorpay', online: 'razorpay', online_payment: 'razorpay',
        bank_transfer: 'bank_transfer'
      };
      const methodPm = PM_ALIASES[rawPm] || rawPm;
      if (!['cod', 'upi', 'card', 'bank_transfer', 'razorpay'].includes(methodPm)) {
        throw httpErr(400, 'Please choose a valid payment method: cash on delivery, UPI, card, online payment or bank transfer.', 'invalid_payment_method');
      }
      const pm = settings.payment_methods[methodPm];
      if (!pm || !pm.enabled) {
        throw httpErr(400, (pm && pm.message) || 'That payment method is not available right now.', 'payment_method_unavailable');
      }

      const normalizedItems = [];
      rawItems.forEach((raw, index) => {
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
          throw httpErr(400, `Item ${index + 1} must be an object.`, 'validation_error', { field: 'items' });
        }
        const productId = trimStr(raw.product_id ?? raw.productId ?? raw.id ?? raw.product);
        const variant = trimStr(raw.variant ?? raw.option);
        const qty = Number(raw.qty ?? raw.quantity ?? 1);
        if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
          throw httpErr(400, `Item ${index + 1} has an invalid quantity (1-99).`, 'invalid_qty');
        }
        normalizedItems.push({ product_id: productId, variant, qty });
      });
      const groupedItems = new Map();
      for (const item of normalizedItems) {
        const key = item.product_id + '\u0000' + item.variant;
        const existing = groupedItems.get(key);
        if (existing) existing.qty += item.qty;
        else groupedItems.set(key, { ...item });
      }

      const customerSources = [
        body.customer,
        body.shipping,
        body.shipping_address,
        body.shippingAddress,
        body.billing,
        body.billing_address,
        body
      ].filter((v) => v && typeof v === 'object' && !Array.isArray(v));
      const pickCustomer = (...keys) => {
        for (const source of customerSources) {
          for (const key of keys) {
            const value = source[key];
            if (value !== undefined && value !== null && String(value).trim() !== '') return String(value).trim();
          }
        }
        return '';
      };
      const customer = {
        name: pickCustomer('name', 'full_name', 'fullName', 'customer_name', 'customerName'),
        email: pickCustomer('email', 'email_address').toLowerCase(),
        phone: pickCustomer('phone', 'mobile', 'phone_number', 'phoneNumber'),
        door: pickCustomer('door', 'house', 'door_no', 'doorNo', 'flat', 'building'),
        address: pickCustomer('address', 'street', 'line1', 'address_line', 'addressLine'),
        city: pickCustomer('city', 'town'),
        state: pickCustomer('state', 'province'),
        pincode: pickCustomer('pincode', 'pin', 'pin_code', 'pinCode', 'zip', 'postal_code', 'postalCode'),
        notes: pickCustomer('notes', 'note', 'order_notes', 'instructions')
      };
      if (!customer.name) throw httpErr(400, 'Full name is required.', 'invalid_customer');
      if (!isEmailLike(customer.email)) throw httpErr(400, 'A valid email address is required.', 'invalid_customer');
      if (digitsOf(customer.phone).length < 10) throw httpErr(400, 'A valid phone number is required.', 'invalid_customer');
      if (!/^[0-9]{6}$/.test(customer.pincode)) throw httpErr(400, 'A 6-digit pincode is required.', 'invalid_customer');
      if (!customer.door || !customer.address || !customer.city || !customer.state) {
        throw httpErr(400, 'Address, city and state are required.', 'invalid_customer');
      }

      const lineItems = [];
      let subtotal = 0;
      for (const line of groupedItems.values()) {
        if (line.qty > 99) throw httpErr(400, 'Item has an invalid quantity (1-99).', 'invalid_qty');
        const product = products.find((p) => p.id === line.product_id);
        if (!product) throw httpErr(400, 'One of the pieces in your bag is no longer available.', 'product_not_found');
        if (product.price === null || product.price === undefined) {
          throw httpErr(400, 'This piece is priced on request. Contact the store to order it.', 'price_on_request');
        }
        const variants = Array.isArray(product.variants) ? product.variants.map((v) => String(v)) : [];
        if (variants.length > 0) {
          if (!line.variant) throw httpErr(400, `Please choose a variant for "${product.name}".`, 'variant_required');
          if (!variants.includes(line.variant)) {
            throw httpErr(400, `The selected variant "${line.variant}" is not available for "${product.name}".`, 'invalid_variant');
          }
        } else {
          line.variant = '';
        }
        const stockRow = sharedInventory.find((row) => row.product_id === product.id && String(row.variant || '') === line.variant);
        if (stockRow && Number(stockRow.stock) < line.qty) {
          const available = Number(stockRow.stock);
          throw httpErr(
            409,
            `Only ${available} left in stock for "${product.name}"${line.variant ? ` (${line.variant})` : ''}.`,
            'insufficient_stock',
            { details: { available, product_id: product.id, variant: line.variant } }
          );
        }
        const unit = Number(product.price);
        const lineTotal = round2(unit * line.qty);
        subtotal = round2(subtotal + lineTotal);
        lineItems.push({
          product_id: product.id,
          name: product.name,
          variant: line.variant,
          qty: line.qty,
          unit_price: unit,
          line_total: lineTotal,
          image: product.image || null
        });
      }

      let coupon = null;
      let discount = 0;
      let couponCode = null;
      const rawCoupon = trimStr(body.coupon_code ?? body.couponCode ?? body.coupon).toUpperCase();
      if (rawCoupon) {
        const result = couponResult(rawCoupon, subtotal);
        if (!result.valid) throw httpErr(400, result.error, 'coupon_invalid');
        coupon = result.coupon;
        const perUserLimit = coupon.per_user_limit;
        if (perUserLimit !== null && perUserLimit !== undefined) {
          const previousUses = orders.filter((entry) => {
            const row = entry.order;
            if (String(row.coupon_code || '').toUpperCase() !== String(coupon.code).toUpperCase()) return false;
            if (row.status === 'cancelled') return false;
            if (userId && row.user_id === userId) return true;
            return String(row.email || '').toLowerCase() === customer.email;
          }).length;
          if (previousUses >= Number(perUserLimit)) throw httpErr(400, 'This coupon has already been used.', 'coupon_invalid');
        }
        couponCode = coupon.code;
        discount = round2(Math.min(Number(result.discount), subtotal));
      }

      const flat = Number(settings.shipping.flat || 0);
      const freeFrom = Number(settings.shipping.free_from || 0);
      const shipping = flat > 0 && (freeFrom <= 0 || subtotal < freeFrom) ? round2(flat) : 0;
      const total = round2(Math.max(round2(subtotal - discount), 0) + shipping);
      orderSeq += 1;
      paymentSeq += 1;
      const now = new Date().toISOString();
      const id = 'ord-' + orderSeq;
      let reservedHours = 24;
      const rawReserved = Number(settings.shipping.cod_reserve_hours ?? 24);
      if (Number.isFinite(rawReserved)) reservedHours = Math.min(168, Math.max(1, Math.trunc(rawReserved)));
      const order = {
        id,
        order_no: 'KE-' + adminState.shortDate(now) + '-' + String(orderSeq).padStart(4, '0'),
        user_id: userId,
        customer_name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: {
          door: customer.door,
          address: customer.address,
          city: customer.city,
          state: customer.state,
          pincode: customer.pincode,
          notes: customer.notes
        },
        subtotal,
        discount,
        shipping,
        total,
        currency: 'INR',
        coupon_code: couponCode,
        payment_method: methodPm,
        payment_status: 'pending',
        status: 'placed',
        notes: customer.notes,
        placed_at: now,
        delivered_at: null,
        cancelled_at: null,
        updated_at: now,
        stock_reserved_until: methodPm === 'cod' ? new Date(Date.now() + reservedHours * 60 * 60 * 1000).toISOString() : null,
        shipment: null
      };
      const items = lineItems.map((li, i) => ({ id: 'oi-' + orderSeq + '-' + i, order_id: id, ...li, created_at: now }));
      const provider = ONLINE_METHODS.includes(methodPm) ? 'razorpay' : methodPm;
      const payment = { id: 'pay-' + paymentSeq, order_id: id, provider, amount: total, status: 'pending', created_at: now, updated_at: now };
      let instructions = null;
      let razorpay = null;
      if (total <= 0) {
        payment.status = 'captured';
        payment.verified_at = now;
        payment.notes = 'No payment due (zero total).';
        payment.updated_at = now;
        order.payment_status = 'paid';
        order.status = order.status === 'placed' ? 'confirmed' : order.status;
        order.updated_at = now;
        instructions = {
          method: methodPm,
          title: 'No payment due',
          lines: ['Your order total is zero, so there is nothing to pay.']
        };
      } else if (ONLINE_METHODS.includes(methodPm)) {
        payment.status = 'created';
        if (razorpayConfigured()) {
          let rzp;
          try {
            rzp = await createRazorpayOrder({ amountPaise: Math.round(total * 100), receipt: order.order_no });
          } catch (err) {
            console.error('Razorpay start failed:', err.message);
            throw httpErr(502, 'Could not start the online payment with Razorpay. Please try again.', 'razorpay_error');
          }
          payment.razorpay_order_id = rzp.id;
          payment.mock = false;
          razorpay = {
            key_id: razorpayKeys().keyId,
            order_id: rzp.id,
            amount: Number(rzp.amount) || Math.round(total * 100),
            currency: rzp.currency || 'INR',
            name: settings.store.name,
            description: 'Order ' + order.order_no,
            method: methodPm,
            mock: false
          };
        } else {
          payment.razorpay_order_id = 'dev_order_' + id.replace(/-/g, '');
          payment.mock = true;
          razorpay = {
            key_id: 'rzp_test_dev',
            order_id: payment.razorpay_order_id,
            amount: Math.round(total * 100),
            currency: 'INR',
            name: settings.store.name,
            description: 'Order ' + order.order_no,
            method: methodPm,
            mock: true
          };
        }
        instructions = instructionsFor(order);
      } else {
        instructions = instructionsFor(order);
      }

      if (coupon) coupon.used_count = Number(coupon.used_count || 0) + 1;
      for (const line of lineItems) {
        const row = sharedInventory.find((item) => item.product_id === line.product_id && String(item.variant || '') === line.variant);
        if (row) {
          row.stock = Number(row.stock) - line.qty;
          row.updated_at = now;
        }
      }
      if (userId) {
        for (const cart of carts) {
          if (cart.user_id === userId && cart.status === 'active') {
            cart.status = 'converted';
            cart.updated_at = now;
          }
        }
      }
      const cartToken = trimStr(body.cart_token ?? body.cartToken);
      if (cartToken) {
        for (const cart of carts) {
          if (cart.token === cartToken && cart.status === 'active') {
            cart.status = 'converted';
            cart.updated_at = now;
          }
        }
      }
      if (userId) rememberCustomerAddress(userId, customer);
      orders.push({ id, order, items, payment });
      status = 201;
      return send(res, 201, { order, items, payment: publicPayment(payment), instructions: publicInstructions(instructions), razorpay });
    }
    if (method === 'POST' && pathname === '/orders/lookup') {
      const body = await readBody(req);
      const orderNo = String(body.order_no || '').trim().toUpperCase();
      const email = String(body.email || '').trim().toLowerCase();
      const phone = String(body.phone || '').trim();
      const entry = orders.find((o) => o.order.order_no === orderNo);
      if (!entry) { status = 404; return fail(res, 404, 'No order found with that number and contact details.', 'not_found'); }
      const emailOk = email && entry.order.email === email;
      const phoneOk = phone && entry.order.phone.replace(/\D/g, '').slice(-10) === phone.replace(/\D/g, '').slice(-10);
      if (!emailOk && !phoneOk) { status = 404; return fail(res, 404, 'No order found with that number and contact details.', 'not_found'); }
      status = 200;
      return send(res, 200, lookupDetail(entry));
    }
    const verifyMatch = pathname.match(/^\/orders\/([^/]+)\/payment\/verify$/);
    if (method === 'POST' && verifyMatch) {
      const body = await readBody(req);
      const rzpOrderId = String(body.razorpay_order_id || '');
      const rzpPaymentId = String(body.razorpay_payment_id || '');
      const rzpSignature = String(body.razorpay_signature || '');
      if (!rzpOrderId || !rzpPaymentId) { status = 400; return fail(res, 400, 'razorpay_order_id and razorpay_payment_id are required.', 'validation_error'); }
      const entry = orders.find((o) => o.payment.razorpay_order_id && o.payment.razorpay_order_id === rzpOrderId);
      if (!entry || entry.id !== decodeURIComponent(verifyMatch[1])) { status = 404; return fail(res, 404, 'Payment not found for that Razorpay order.', 'not_found'); }
      if (['captured', 'verified'].includes(entry.payment.status) || entry.order.payment_status === 'paid') {
        status = 200;
        return send(res, 200, { ok: true, already: true, order: entry.order, payment: publicPayment(entry.payment) });
      }
      const ok = entry.payment.mock
        ? settings.payment_methods.razorpay.enabled && rzpOrderId.startsWith('dev_order_') && rzpPaymentId.startsWith('mock_')
        : verifyRazorpaySignature(rzpOrderId, rzpPaymentId, rzpSignature);
      if (!ok) { status = 400; return fail(res, 400, 'Payment signature verification failed.', 'invalid_signature'); }
      entry.payment.status = 'captured';
      entry.payment.verified_at = new Date().toISOString();
      entry.payment.updated_at = entry.payment.verified_at;
      entry.order.payment_status = 'paid';
      entry.order.status = entry.order.status === 'placed' ? 'confirmed' : entry.order.status;
      entry.order.updated_at = entry.payment.verified_at;
      status = 200;
      return send(res, 200, { ok: true, order: entry.order, payment: publicPayment(entry.payment) });
    }
    if (method === 'PUT' && pathname === '/products') {
      if (!requireAdmin(req)) { status = 401; return fail(res, 401, 'Sign in to continue.', 'unauthorized'); }
      const next = await readBody(req);
      if (!Array.isArray(next)) { status = 400; return fail(res, 400, 'Request body must be a JSON array of products.', 'validation_error'); }
      if (!next.length) { status = 400; return fail(res, 400, 'Products list cannot be empty. Use DELETE /products/:id to remove one product.', 'validation_error'); }
      if (next.length > 1000) { status = 400; return fail(res, 400, 'Too many products in a single save (max 1000).', 'validation_error'); }
      const before = products.length;
      products.splice(0, products.length, ...next.map((p) => structuredClone(p)));
      status = 200;
      return send(res, 200, { ok: true, count: products.length, deleted: Math.max(0, before - products.length) });
    }
    if (method === 'POST' && pathname === '/upload') {
      if (!requireAdmin(req)) { status = 401; return fail(res, 401, 'Sign in to continue.', 'unauthorized'); }
      const body = await readBody(req).catch(() => ({}));
      const name = String(body.name || 'upload.webp').replace(/[^a-z0-9._-]+/gi, '-').toLowerCase();
      status = 200;
      return send(res, 200, { src: SITE_BASE + '/assets/opt/shawl.webp', path: 'dev/' + name, bytes: String(body.data || '').length });
    }
    const adminStatus = await handleAdmin(req, res, method, pathname, url);
    if (adminStatus) { status = adminStatus; return; }
    status = 404;
    return fail(res, 404, 'Not found: ' + method + ' ' + pathname, 'not_found');
  } catch (err) {
    if (err && err.message === 'invalid_json') { status = 400; return fail(res, 400, 'Request body must be valid JSON.', 'invalid_json'); }
    if (err && typeof err.status === 'number' && err.code) {
      status = err.status;
      const payload = { error: err.message, code: err.code };
      if (err.extra && typeof err.extra === 'object') Object.assign(payload, err.extra);
      return send(res, err.status, payload);
    }
    console.error('[dev-api] error', err);
    status = 500;
    return fail(res, 500, 'Something went wrong on our side. Please try again.', 'internal_error');
  } finally {
    console.log(`[dev-api] ${method} ${url.pathname}${url.search} -> ${status}`);
  }
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.error(`[dev-api] port ${PORT} is already in use. Stop the other process or run with API_PORT=<port>.`);
    process.exit(1);
  }
  throw err;
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[dev-api] listening on http://127.0.0.1:${PORT}/api (products=${products.length} categories=${categories.length} faqs=${faqs.length} credits=${credits.length} pages=${Object.keys(pages).length})`);
  console.log(`[dev-api] admin login: ${ADMIN.email} / ${ADMIN.password}`);
});
