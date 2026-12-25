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
  shipping: { flat: 0, free_from: 0 },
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

function adminPayload() {
  return {
    user: { id: ADMIN.id, email: ADMIN.email },
    profile: { id: ADMIN.id, email: ADMIN.email, full_name: ADMIN.name, phone: '', role: 'admin', is_active: true }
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
  const { order, items, payment } = entry;
  let instructions = null;
  if (['cod', 'upi', 'card', 'bank_transfer', 'razorpay'].includes(order.payment_method) &&
      pmEnabled(order.payment_method) &&
      ['pending', 'pending_verification', 'failed'].includes(order.payment_status)) {
    instructions = instructionsFor(order);
  }
  return {
    order,
    items,
    payment: publicPayment(payment),
    shipment: order.shipment || null,
    returns: [],
    instructions: publicInstructions(instructions)
  };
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
      return send(res, 200, { ok: true, mode: 'dev', products: products.length, pages: Object.keys(pages).length, faqs: faqs.length, credits: credits.length });
    }
    if (method === 'GET' && pathname === '/products') {
      const category = url.searchParams.get('category');
      status = 200;
      return send(res, 200, category ? products.filter((p) => p.category === category) : products);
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
    if (method === 'POST' && pathname === '/orders') {
      const body = await readBody(req);
      const rawItems = Array.isArray(body.items) ? body.items : [];
      if (!rawItems.length) { status = 400; return fail(res, 400, 'Your bag is empty.', 'empty_order'); }
      const rawPm = String(body.payment_method || '').trim().toLowerCase();
      const PM_ALIASES = {
        cod: 'cod', cash: 'cod', cash_on_delivery: 'cod',
        upi: 'upi',
        card: 'card', credit_card: 'card', debit_card: 'card', atm_card: 'card', card_payment: 'card',
        razorpay: 'razorpay', online: 'razorpay', online_payment: 'razorpay',
        bank_transfer: 'bank_transfer'
      };
      const methodPm = PM_ALIASES[rawPm] || rawPm;
      if (!['cod', 'upi', 'card', 'bank_transfer', 'razorpay'].includes(methodPm)) {
        status = 400;
        return fail(res, 400, 'Please choose a valid payment method: cash on delivery, UPI, card, online payment or bank transfer.', 'invalid_payment_method');
      }
      const pm = settings.payment_methods[methodPm];
      if (!pm || !pm.enabled) {
        status = 400;
        return fail(res, 400, (pm && pm.message) || 'That payment method is not available right now.', 'payment_method_unavailable');
      }

      const lineItems = [];
      let subtotal = 0;
      for (const raw of rawItems) {
        const product = products.find((p) => p.id === raw.product_id);
        if (!product) { status = 400; return fail(res, 400, 'One of the pieces in your bag is no longer available.', 'product_not_found'); }
        if (product.price === null || product.price === undefined) { status = 400; return fail(res, 400, 'This piece is priced on request. Contact the store to order it.', 'price_on_request'); }
        const qty = Number(raw.qty || 0);
        if (!Number.isInteger(qty) || qty < 1 || qty > 99) { status = 400; return fail(res, 400, 'Invalid quantity.', 'invalid_qty'); }
        const unit = Number(product.price);
        const lineTotal = unit * qty;
        subtotal += lineTotal;
        lineItems.push({ product_id: product.id, name: product.name, variant: String(raw.variant || ''), qty, unit_price: unit, line_total: lineTotal, image: product.image || null });
      }
      if (!String(body.name || '').trim()) { status = 400; return fail(res, 400, 'Name is required.', 'validation_error'); }
      if (!String(body.email || '').trim()) { status = 400; return fail(res, 400, 'A valid email address is required.', 'validation_error'); }
      if (!String(body.phone || '').trim()) { status = 400; return fail(res, 400, 'A valid phone number is required.', 'invalid_customer'); }
      if (!/^[0-9]{6}$/.test(String(body.pincode || ''))) { status = 400; return fail(res, 400, 'A 6-digit pincode is required.', 'invalid_customer'); }

      const flat = Number(settings.shipping.flat || 0);
      const freeFrom = Number(settings.shipping.free_from || 0);
      const shipping = flat > 0 && (freeFrom <= 0 || subtotal < freeFrom) ? flat : 0;
      const total = subtotal + shipping;
      orderSeq += 1;
      paymentSeq += 1;
      const now = new Date().toISOString();
      const id = 'ord-' + orderSeq;
      const order = {
        id,
        order_no: 'KE-D-' + String(orderSeq).padStart(4, '0'),
        user_id: null,
        customer_name: String(body.name).trim(),
        email: String(body.email).trim().toLowerCase(),
        phone: String(body.phone).trim(),
        address: {
          door: String(body.door || ''),
          address: String(body.address || ''),
          city: String(body.city || ''),
          state: String(body.state || ''),
          pincode: String(body.pincode || ''),
          notes: String(body.notes || '')
        },
        subtotal,
        discount: 0,
        shipping,
        total,
        currency: 'INR',
        coupon_code: null,
        payment_method: methodPm,
        payment_status: 'pending',
        status: 'placed',
        notes: String(body.notes || ''),
        placed_at: now,
        delivered_at: null,
        cancelled_at: null,
        updated_at: now,
        shipment: null
      };
      const items = lineItems.map((li, i) => ({ id: 'oi-' + orderSeq + '-' + i, order_id: id, ...li, created_at: now }));
      const provider = ONLINE_METHODS.includes(methodPm) ? 'razorpay' : methodPm;
      const payment = { id: 'pay-' + paymentSeq, order_id: id, provider, amount: total, status: 'pending', created_at: now, updated_at: now };
      let razorpay = null;
      if (ONLINE_METHODS.includes(methodPm)) {
        payment.status = 'created';
        if (razorpayConfigured()) {
          let rzp;
          try {
            rzp = await createRazorpayOrder({ amountPaise: Math.round(total * 100), receipt: order.order_no });
          } catch (err) {
            console.error('Razorpay start failed:', err.message);
            status = 502;
            return fail(res, 502, 'Could not start the online payment with Razorpay. Please try again.', 'razorpay_error');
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
      }
      orders.push({ id, order, items, payment });
      status = 201;
      return send(res, 201, { order, items, payment: publicPayment(payment), instructions: publicInstructions(instructionsFor(order)), razorpay });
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
    if (method === 'POST' && pathname === '/auth/login') {
      const body = await readBody(req);
      if (String(body.email || '').trim().toLowerCase() !== ADMIN.email || String(body.password || '') !== ADMIN.password) {
        status = 401;
        return fail(res, 401, 'Invalid email or password.', 'invalid_credentials');
      }
      status = 200;
      return send(res, 200, {
        ...adminPayload(),
        session: { access_token: ADMIN.token, refresh_token: ADMIN.refresh, token_type: 'bearer', expires_in: 3600, expires_at: null }
      });
    }
    if (method === 'POST' && pathname === '/auth/refresh') {
      const body = await readBody(req);
      if (body.refresh_token !== ADMIN.refresh) { status = 401; return fail(res, 401, 'Your session has expired. Please sign in again.', 'unauthorized'); }
      status = 200;
      return send(res, 200, {
        ...adminPayload(),
        session: { access_token: ADMIN.token, refresh_token: ADMIN.refresh, token_type: 'bearer', expires_in: 3600, expires_at: null }
      });
    }
    if (method === 'GET' && pathname === '/auth/me') {
      if (!requireAdmin(req)) { status = 401; return fail(res, 401, 'Sign in to continue.', 'unauthorized'); }
      status = 200;
      return send(res, 200, { ...adminPayload(), is_admin: true, is_superadmin: false });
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
    status = 404;
    return fail(res, 404, 'Not found: ' + method + ' ' + pathname, 'not_found');
  } catch (err) {
    if (err && err.message === 'invalid_json') { status = 400; return fail(res, 400, 'Request body must be valid JSON.', 'invalid_json'); }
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
