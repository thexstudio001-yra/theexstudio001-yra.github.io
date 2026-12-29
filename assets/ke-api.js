(function () {
  'use strict';

  var BASE = '/theexstudio001-yra.github.io';
  var cfg = window.KE_CONFIG || {};
  var API_URL = String(cfg.apiUrl || '').trim().replace(/\/+$/, '');
  var ANON_KEY = String(cfg.anonKey || '').trim();
  var CONFIGURED = /^https?:\/\//i.test(API_URL) && !!ANON_KEY && !/YOUR-/i.test(API_URL) && !/YOUR-/i.test(ANON_KEY);

  var CONTACT = {
    phone: '+91 98401 68196',
    tel: '+919840168196',
    email: 'shibiramarts@hotmail.com',
    whatsapp: 'https://wa.me/919840168196'
  };

  var ADMIN_SESSION_KEY = 'ke_admin_session';
  var CUSTOMER_SESSION_KEY = 'ke_customer_session';
  var CART_TOKEN_KEY = 'ke_cart_token';

  var PAYMENT_LABELS = {
    cod: 'Cash on delivery',
    upi: 'UPI',
    card: 'Credit / debit / ATM card',
    bank_transfer: 'Bank transfer',
    razorpay: 'Online payment (Razorpay)'
  };
  var ONLINE_PAYMENT_METHODS = ['upi', 'card', 'razorpay'];
  var PAY_STATUS_LABELS = {
    pending: 'Payment pending',
    pending_verification: 'Payment under verification',
    created: 'Payment started',
    authorized: 'Payment authorized',
    captured: 'Paid',
    verified: 'Verified',
    paid: 'Paid',
    failed: 'Payment failed',
    refunded: 'Refunded',
    partially_refunded: 'Partially refunded',
    cancelled: 'Payment cancelled'
  };
  var SHIP_STATUS_LABELS = {
    pending: 'Not dispatched yet',
    ready: 'Ready to dispatch',
    picked_up: 'Picked up',
    in_transit: 'In transit',
    out_for_delivery: 'Out for delivery',
    delivered: 'Delivered',
    rto: 'Returned to origin',
    lost: 'Lost in transit'
  };
  var FAQ_ANCHOR_BY_CATEGORY = {
    'Products & Authenticity': 'products-authenticity',
    'Orders & Payments': 'orders-payments',
    'Shipping & Delivery': 'shipping-delivery',
    'Returns & Refunds': 'returns-refunds',
    'Care & Maintenance': 'care-maintenance',
    'Account & Customer Support': 'account-support'
  };
  var CREDITS_INTRO_FALLBACK =
    "These images are used to show the kind of object the shop carries, not to represent specific stock. Files have been cropped and resized for the web. Where an image is licensed CC BY-SA, the cropped and resized version on this site is shared under the same licence.";
  var DEMO_SETTINGS = {
    payment_methods: {
      cod: { enabled: true, message: 'Pay in cash when your order arrives.' },
      upi: { enabled: true, message: 'Pay instantly with Google Pay, PhonePe, Paytm or any UPI app.' },
      card: { enabled: true, message: 'Pay securely by credit or debit card (Visa, Mastercard, RuPay, Amex).' },
      bank_transfer: { enabled: false, account_name: 'Kashmir Emporium', account_number: '', ifsc: '', bank_name: '', branch: '', message: '' },
      razorpay: { enabled: true, message: 'Cards, UPI, netbanking, wallets and EMI via Razorpay.' }
    },
    shipping: { flat: 0, free_from: 0 }
  };
  var FAQ_HERO = {
    eyebrow: 'Kashmir Emporium',
    heading: 'Frequently Asked Questions',
    intro: 'Find answers to common questions about our Kashmiri shawls, orders and services.'
  };
  var HOME_LINK = '<a href="' + BASE + '/">Home</a>';

  var state = {
    products: null,
    categories: null,
    pages: {},
    faqs: null,
    credits: null,
    settings: null,
    loaded: false,
    version: 0
  };

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function money(value) {
    var n = Number(value);
    if (!isFinite(n)) return '';
    if (typeof window.KE_formatPrice === 'function') {
      try { return window.KE_formatPrice(n); } catch (e) {}
    }
    try {
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
    } catch (e) {
      return '\u20B9' + Math.round(n);
    }
  }

  function formatDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    try {
      return d.toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
    } catch (e) {
      return d.toLocaleString();
    }
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function apiError(message, code, status) {
    var err = new Error(message);
    err.code = code || 'error';
    err.status = status || 0;
    return err;
  }

  function buildHeaders(extra, token) {
    var headers = {
      apikey: ANON_KEY,
      Authorization: 'Bearer ' + (token || ANON_KEY)
    };
    if (extra) {
      Object.keys(extra).forEach(function (key) { headers[key] = extra[key]; });
    }
    return headers;
  }

  async function request(path, opts) {
    opts = opts || {};
    var headers = buildHeaders(opts.headers, opts.token);
    var init = { method: opts.method || 'GET', headers: headers };
    if (opts.body !== undefined) {
      headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(opts.body);
    }
    var res;
    try {
      res = await fetch(API_URL + path, init);
    } catch (e) {
      throw apiError('We could not reach the store. Check your connection and try again.', 'network_error', 0);
    }
    var text = '';
    try { text = await res.text(); } catch (e) {}
    var data = null;
    if (text) {
      try { data = JSON.parse(text); } catch (e) { data = null; }
    }
    if (!res.ok) {
      var message = (data && (data.error || data.message)) || ('Request failed (HTTP ' + res.status + ').');
      throw apiError(String(message), (data && data.code) || ('http_' + res.status), res.status);
    }
    return data;
  }

  var TURNSTILE_SITE_KEY = String(cfg.turnstileSiteKey || cfg.turnstileKey || '').trim();
  var TURNSTILE_FORMS = [
    { selector: 'form[data-contact-form]', action: 'contact' },
    { selector: 'form[data-order-form]', action: 'order_lookup' },
    { selector: 'form.ke-co-form', action: 'checkout' },
    { selector: 'form[data-ke-turnstile-form="login"]', action: 'login' },
    { selector: 'form[data-ke-turnstile-form="register"]', action: 'register' },
    { selector: 'form[data-ke-turnstile-form="forgot_password"]', action: 'forgot_password' },
    { selector: 'form[data-ke-turnstile-form="resend_verification"]', action: 'resend_verification' }
  ];
  var turnstileWidgets = {};
  var turnstileLoader = null;
  var turnstileLoading = false;
  var turnstileFailed = false;

  function loadTurnstile() {
    if (!TURNSTILE_SITE_KEY || turnstileFailed) return Promise.resolve(false);
    if (window.turnstile && typeof window.turnstile.render === 'function') return Promise.resolve(true);
    if (turnstileLoader) return turnstileLoader;
    turnstileLoader = new Promise(function (resolve) {
      var script = document.querySelector('script[data-ke-turnstile-script]');
      function loaded() {
        var ok = !!(window.turnstile && typeof window.turnstile.render === 'function');
        if (!ok) turnstileFailed = true;
        resolve(ok);
      }
      function failed() {
        turnstileFailed = true;
        resolve(false);
      }
      if (!script) {
        script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.setAttribute('data-ke-turnstile-script', '');
        script.addEventListener('load', loaded);
        script.addEventListener('error', failed);
        (document.head || document.documentElement).appendChild(script);
      } else {
        script.addEventListener('load', loaded);
        script.addEventListener('error', failed);
      }
    });
    return turnstileLoader;
  }

  function setTurnstileToken(action, token) {
    if (!turnstileWidgets[action]) turnstileWidgets[action] = { id: null, token: '' };
    turnstileWidgets[action].token = token || '';
  }

  function ensureTurnstileWidgets() {
    if (window.__KE_PRERENDER__) return;
    if (!TURNSTILE_SITE_KEY || turnstileFailed) return;
    if (!(window.turnstile && typeof window.turnstile.render === 'function')) {
      if (turnstileLoading) return;
      turnstileLoading = true;
      loadTurnstile().then(function (ok) {
        turnstileLoading = false;
        if (ok) ensureTurnstileWidgets();
      });
      return;
    }
    TURNSTILE_FORMS.forEach(function (spec) {
      var forms = document.querySelectorAll(spec.selector);
      for (var i = 0; i < forms.length; i += 1) {
        var form = forms[i];
        var holder = form.querySelector('[data-ke-turnstile="' + spec.action + '"]');
        if (holder && holder.getAttribute('data-ke-turnstile-ready') === '1') continue;
        if (!holder) {
          holder = document.createElement('div');
          holder.className = 'ke-turnstile';
          holder.setAttribute('data-ke-turnstile', spec.action);
          var submit = form.querySelector('button[type="submit"], button.ke-co-submit');
          if (submit && submit.parentNode) submit.parentNode.insertBefore(holder, submit);
          else form.appendChild(holder);
        }
        holder.setAttribute('data-ke-turnstile-ready', '1');
        turnstileWidgets[spec.action] = { id: null, token: '' };
        try {
          var widgetId = window.turnstile.render(holder, {
            sitekey: TURNSTILE_SITE_KEY,
            action: spec.action,
            size: 'flexible',
            callback: function (token) { setTurnstileToken(spec.action, token || ''); },
            'expired-callback': function () { setTurnstileToken(spec.action, ''); },
            'error-callback': function () { setTurnstileToken(spec.action, ''); }
          });
          if (turnstileWidgets[spec.action]) turnstileWidgets[spec.action].id = widgetId;
        } catch (e) {
          holder.setAttribute('data-ke-turnstile-ready', '0');
          turnstileWidgets[spec.action] = null;
        }
      }
    });
  }

  function takeTurnstileToken(action) {
    if (!TURNSTILE_SITE_KEY) return { ok: true, token: '' };
    var widget = turnstileWidgets[action];
    var token = widget && widget.token ? String(widget.token) : '';
    if (!token) return { ok: false, token: '' };
    widget.token = '';
    return { ok: true, token: token };
  }

  function resetTurnstile(action) {
    var widget = turnstileWidgets[action];
    if (!widget) return;
    widget.token = '';
    if (widget.id !== null && widget.id !== undefined && window.turnstile && typeof window.turnstile.reset === 'function') {
      try { window.turnstile.reset(widget.id); } catch (e) {}
    }
  }

  var TURNSTILE_REQUIRED_MESSAGE = 'Please complete the human verification check and try again.';

  var adminListeners = [];

  function readSession() {
    try {
      var raw = sessionStorage.getItem(ADMIN_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeSession(session) {
    try {
      if (session) sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
      else sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch (e) {}
    adminListeners.slice().forEach(function (fn) {
      try { fn(session); } catch (e) {}
    });
  }

  function onAdminSession(fn) {
    adminListeners.push(fn);
    return function () {
      var i = adminListeners.indexOf(fn);
      if (i !== -1) adminListeners.splice(i, 1);
    };
  }

  async function adminLogin(emailValue, password) {
    var email = String(emailValue || '').trim();
    if (!email || !password) throw apiError('Enter your email and password.', 'validation_error', 0);
    var data = await request('/auth/login', { method: 'POST', body: { email: email, password: password } });
    var sess = data && data.session;
    if (!sess || !sess.access_token) throw apiError('Sign in failed. Please try again.', 'login_failed', 0);
    var meData = await request('/auth/me', { token: sess.access_token });
    if (!meData || !meData.is_admin) throw apiError('That account does not have admin access.', 'not_admin', 403);
    var next = {
      access_token: sess.access_token,
      refresh_token: sess.refresh_token || '',
      expires_at: sess.expires_at || 0,
      email: (meData.user && meData.user.email) || email
    };
    writeSession(next);
    return next;
  }

  function adminLogout() {
    writeSession(null);
  }

  async function refreshSession() {
    var current = readSession();
    if (!current || !current.refresh_token) return null;
    try {
      var data = await request('/auth/refresh', { method: 'POST', body: { refresh_token: current.refresh_token } });
      var sess = data && data.session;
      if (!sess || !sess.access_token) return null;
      var next = {
        access_token: sess.access_token,
        refresh_token: sess.refresh_token || current.refresh_token,
        expires_at: sess.expires_at || 0,
        email: (data.user && data.user.email) || current.email
      };
      writeSession(next);
      return next;
    } catch (e) {
      return null;
    }
  }

  function rawAdminFetch(path, opts, token) {
    var o = opts || {};
    var headers = buildHeaders(o.headers, token || undefined);
    var init = { method: o.method || 'GET', headers: headers };
    if (o.body !== undefined) init.body = o.body;
    return fetch(API_URL + path, init).catch(function () {
      throw apiError('We could not reach the store. Check your connection and try again.', 'network_error', 0);
    });
  }

  async function fetchAdmin(url, opts) {
    if (!CONFIGURED) return fetch(url, opts);
    var path = String(url || '');
    if (/^https?:\/\//i.test(path)) {
      var m = path.match(/^https?:\/\/[^/]+(\/.*)?$/i);
      path = m && m[1] ? m[1] : '/';
    }
    if (path.indexOf('/api/') === 0) path = path.slice(4);
    var session = readSession();
    var res = await rawAdminFetch(path, opts, session && session.access_token);
    if (res.status === 401) {
      var next = await refreshSession();
      if (next && next.access_token) res = await rawAdminFetch(path, opts, next.access_token);
    }
    return res;
  }

  // ---------------------------------------------------------------------------
  // Customer accounts, server cart, wishlist and order helpers
  // ---------------------------------------------------------------------------
  var customerListeners = [];
  var customerRefreshPromise = null;

  function readCustomerSession() {
    try {
      var raw = localStorage.getItem(CUSTOMER_SESSION_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      return parsed && parsed.access_token ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function writeCustomerSession(session) {
    try {
      if (session && session.access_token) localStorage.setItem(CUSTOMER_SESSION_KEY, JSON.stringify(session));
      else localStorage.removeItem(CUSTOMER_SESSION_KEY);
    } catch (e) {}
    customerListeners.slice().forEach(function (fn) {
      try { fn(session || null); } catch (e) {}
    });
    try { dispatch('ke:auth'); } catch (e) {}
  }

  function onCustomerSession(fn) {
    customerListeners.push(fn);
    return function () {
      var i = customerListeners.indexOf(fn);
      if (i !== -1) customerListeners.splice(i, 1);
    };
  }

  function sessionFromAuth(data, previous) {
    var s = data && data.session;
    if (!s || !s.access_token) return null;
    var prev = previous || {};
    var expires = Number(s.expires_at || 0);
    if (!expires && s.expires_in) expires = Math.floor(Date.now() / 1000) + Number(s.expires_in);
    return {
      access_token: s.access_token,
      refresh_token: s.refresh_token || prev.refresh_token || '',
      expires_at: expires,
      user: data.user || prev.user || {},
      profile: data.profile || prev.profile || null
    };
  }

  function saveCustomerAuth(data, previous) {
    var next = sessionFromAuth(data, previous);
    if (next) writeCustomerSession(next);
    return next;
  }

  async function refreshCustomerSession() {
    if (customerRefreshPromise) return customerRefreshPromise;
    var current = readCustomerSession();
    if (!current || !current.refresh_token) return null;
    customerRefreshPromise = request('/auth/refresh', { method: 'POST', body: { refresh_token: current.refresh_token } }).then(
      function (data) {
        var next = sessionFromAuth(data, current);
        if (!next) throw apiError('Your session has expired. Please sign in again.', 'unauthorized', 401);
        writeCustomerSession(next);
        return next;
      }
    ).catch(function () {
      writeCustomerSession(null);
      return null;
    }).then(function (result) {
      customerRefreshPromise = null;
      return result;
    });
    return customerRefreshPromise;
  }

  async function customerRequest(path, opts) {
    opts = opts || {};
    var session = readCustomerSession();
    var expires = session ? Number(session.expires_at || 0) : 0;
    if (session && session.refresh_token && expires && expires * 1000 < Date.now() + 20000) {
      session = await refreshCustomerSession();
    }
    var token = session && session.access_token;
    var callOpts = Object.assign({}, opts);
    delete callOpts._keRetried;
    if (token) callOpts.token = token;
    else delete callOpts.token;
    try {
      return await request(path, callOpts);
    } catch (err) {
      if (err && err.status === 401 && session && session.refresh_token && !opts._keRetried) {
        var next = await refreshCustomerSession();
        if (next && next.access_token) {
          var retry = Object.assign({}, opts, { token: next.access_token, _keRetried: true });
          return request(path, retry);
        }
      }
      throw err;
    }
  }

  async function customerLogin(emailValue, password, turnstileToken) {
    var email = String(emailValue || '').trim();
    if (!email || !password) throw apiError('Enter your email and password.', 'validation_error', 0);
    var body = { email: email, password: password };
    if (turnstileToken) body.turnstile_token = turnstileToken;
    var data = await request('/auth/login', { method: 'POST', body: body });
    var next = saveCustomerAuth(data, readCustomerSession());
    if (!next) throw apiError('Sign in failed. Please try again.', 'login_failed', 0);
    return next;
  }

  async function customerRegister(payload, turnstileToken) {
    var body = Object.assign({}, payload || {});
    if (turnstileToken) body.turnstile_token = turnstileToken;
    return request('/auth/register', { method: 'POST', body: body });
  }

  async function customerForgotPassword(emailValue, turnstileToken) {
    var body = { email: String(emailValue || '').trim() };
    if (turnstileToken) body.turnstile_token = turnstileToken;
    return request('/auth/forgot-password', { method: 'POST', body: body });
  }

  async function customerResendVerification(emailValue, turnstileToken) {
    var body = { email: String(emailValue || '').trim() };
    if (turnstileToken) body.turnstile_token = turnstileToken;
    return request('/auth/resend-verification', { method: 'POST', body: body });
  }

  async function customerResetPassword(accessToken, password) {
    if (!accessToken) throw apiError('This password reset link is incomplete. Please request a new one.', 'reset_token_missing', 0);
    return request('/auth/reset-password', { method: 'POST', token: accessToken, body: { password: password } });
  }

  async function customerLogout() {
    var current = readCustomerSession();
    writeCustomerSession(null);
    if (current && current.access_token && CONFIGURED) {
      try { await request('/auth/logout', { method: 'POST', token: current.access_token }); } catch (e) {}
    }
    return true;
  }

  async function hydrateCustomerSession() {
    if (!CONFIGURED) return readCustomerSession();
    var current = readCustomerSession();
    if (!current) return null;
    try {
      var data = await customerRequest('/auth/me');
      var latest = readCustomerSession() || current;
      var next = Object.assign({}, latest, {
        user: data.user || latest.user || {},
        profile: data.profile || latest.profile || null
      });
      writeCustomerSession(next);
      return next;
    } catch (err) {
      if (err && (err.status === 401 || err.status === 403)) {
        writeCustomerSession(null);
        return null;
      }
      return current;
    }
  }

  async function customerUpdateMe(payload) {
    var data = await customerRequest('/auth/me', { method: 'PATCH', body: payload || {} });
    var latest = readCustomerSession();
    if (latest && data && data.profile) {
      writeCustomerSession(Object.assign({}, latest, { profile: data.profile }));
    }
    return data;
  }

  async function customerChangePassword(currentPassword, newPassword) {
    return customerRequest('/auth/change-password', {
      method: 'POST',
      body: { current_password: currentPassword, new_password: newPassword }
    });
  }

  async function wishlistLoad() {
    var data = await customerRequest('/wishlist');
    return Array.isArray(data && data.items) ? data.items : [];
  }

  async function wishlistAdd(productId) {
    return customerRequest('/wishlist', { method: 'POST', body: { product_id: productId } });
  }

  async function wishlistRemove(productId) {
    return customerRequest('/wishlist/' + encodeURIComponent(productId), { method: 'DELETE' });
  }

  async function addressesLoad() {
    var data = await customerRequest('/addresses');
    return Array.isArray(data && data.addresses) ? data.addresses : [];
  }

  async function addressCreate(payload) {
    return customerRequest('/addresses', { method: 'POST', body: payload || {} });
  }

  async function addressUpdate(id, payload) {
    return customerRequest('/addresses/' + encodeURIComponent(id), { method: 'PATCH', body: payload || {} });
  }

  async function addressRemove(id) {
    return customerRequest('/addresses/' + encodeURIComponent(id), { method: 'DELETE' });
  }

  async function validateCoupon(codeValue, subtotalValue) {
    return customerRequest('/coupons/validate', {
      method: 'POST',
      body: { code: String(codeValue || '').trim().toUpperCase(), subtotal: Number(subtotalValue) || 0 }
    });
  }

  async function ordersLoad() {
    var data = await customerRequest('/orders');
    return Array.isArray(data && data.orders) ? data.orders : [];
  }

  async function orderGet(id) {
    return customerRequest('/orders/' + encodeURIComponent(id));
  }

  async function orderCancel(id, reason) {
    return customerRequest('/orders/' + encodeURIComponent(id) + '/cancel', {
      method: 'POST',
      body: { reason: reason || '' }
    });
  }

  async function returnsLoad() {
    var data = await customerRequest('/returns');
    return Array.isArray(data && data.returns) ? data.returns : [];
  }

  async function returnCreate(payload) {
    return customerRequest('/returns', { method: 'POST', body: payload || {} });
  }

  async function returnGet(id) {
    return customerRequest('/returns/' + encodeURIComponent(id));
  }

  function readCartToken() {
    try { return String(localStorage.getItem(CART_TOKEN_KEY) || ''); } catch (e) { return ''; }
  }

  function writeCartToken(token) {
    try {
      if (token) localStorage.setItem(CART_TOKEN_KEY, token);
      else localStorage.removeItem(CART_TOKEN_KEY);
    } catch (e) {}
  }

  function newCartToken() {
    var random = '';
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        random = window.crypto.randomUUID().replace(/-/g, '');
      } else if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
        var bytes = new Uint8Array(16);
        window.crypto.getRandomValues(bytes);
        random = Array.prototype.map.call(bytes, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      }
    } catch (e) {}
    if (!random) random = String(Date.now()) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    return 'cart_' + random.slice(0, 48);
  }

  function ensureCartToken() {
    var token = readCartToken();
    if (!token) {
      token = newCartToken();
      writeCartToken(token);
    }
    return token;
  }

  function rotateCartToken() {
    var token = newCartToken();
    writeCartToken(token);
    return token;
  }

  function rememberCartToken(data) {
    if (!data) return;
    var token = data.token || (data.cart && data.cart.token) || '';
    if (token) writeCartToken(token);
  }

  async function cartLoad() {
    var token = readCartToken();
    var data = await customerRequest('/cart' + (token ? '?token=' + encodeURIComponent(token) : ''));
    rememberCartToken(data);
    return (data && data.cart) || null;
  }

  async function cartAdd(productId, variant, qty) {
    var token = ensureCartToken();
    var data = await customerRequest('/cart/items', {
      method: 'POST',
      body: { product_id: productId, variant: variant || '', qty: Number(qty) || 1, token: token }
    });
    rememberCartToken(data);
    return data;
  }

  async function cartUpdate(itemId, qty) {
    var token = ensureCartToken();
    var data = await customerRequest('/cart/items/' + encodeURIComponent(itemId), {
      method: 'PATCH',
      body: { qty: Number(qty) || 1, token: token }
    });
    rememberCartToken(data);
    return data;
  }

  async function cartRemove(itemId) {
    var token = readCartToken();
    var data = await customerRequest(
      '/cart/items/' + encodeURIComponent(itemId) + (token ? '?token=' + encodeURIComponent(token) : ''),
      { method: 'DELETE' }
    );
    rememberCartToken(data);
    return data;
  }

  async function cartClear() {
    var token = readCartToken();
    var data = await customerRequest('/cart' + (token ? '?token=' + encodeURIComponent(token) : ''), { method: 'DELETE' });
    rememberCartToken(data);
    return data;
  }

  async function cartClearGuest(token) {
    if (!token) return null;
    try {
      return await request('/cart?token=' + encodeURIComponent(token), { method: 'DELETE' });
    } catch (e) {
      return null;
    }
  }

  var gateCache = null;

  function gateAdmin(Comp, l, C) {
    if (!CONFIGURED || !l || !C) return Comp;
    if (gateCache && gateCache.Comp === Comp && gateCache.l === l && gateCache.C === C) return gateCache.Gate;

    function AdminGate(props) {
      var sessionState = C.useState(readSession());
      var session = sessionState[0];
      var setSession = sessionState[1];
      var errorState = C.useState('');
      var error = errorState[0];
      var setError = errorState[1];
      var busyState = C.useState(false);
      var busy = busyState[0];
      var setBusy = busyState[1];
      var formState = C.useState({ email: '', password: '' });
      var form = formState[0];
      var setForm = formState[1];

      C.useEffect(function () {
        return onAdminSession(function (next) { setSession(next); });
      }, []);

      if (session && session.access_token) {
        return l.jsxs(l.Fragment, { children: [
          l.jsx('div', { className: 'adm', style: { paddingBottom: '0' }, children: l.jsx('div', { className: 'bar', style: { justifyContent: 'space-between' }, children: [
            l.jsx('span', { className: 'sub', style: { marginBottom: '0' }, children: 'Signed in as ' + (session.email || 'admin') }),
            l.jsx('button', { type: 'button', className: 'ghost', onClick: function () { adminLogout(); }, children: 'Sign out' })
          ] }) }),
          l.jsx(Comp, props)
        ] });
      }

      function submit(e) {
        e.preventDefault();
        if (busy) return;
        setError('');
        setBusy(true);
        adminLogin(form.email, form.password).then(
          function () { setBusy(false); },
          function (err) {
            setBusy(false);
            setError(err && err.message ? err.message : 'Sign in failed. Please try again.');
          }
        );
      }

      return l.jsx('main', { id: 'main', className: 'adm admin-gate', children: l.jsxs('form', { className: 'card admin-gate-card', onSubmit: submit, style: { maxWidth: '420px', margin: '40px auto' }, children: [
        l.jsx('h1', { children: 'Admin sign in' }),
        l.jsx('p', { className: 'sub', children: 'Sign in with the admin account to manage the catalogue.' }),
        error ? l.jsx('div', { className: 'err', role: 'alert', children: error }) : null,
        l.jsx('label', { htmlFor: 'ke-admin-email', children: 'Email' }),
        l.jsx('input', { id: 'ke-admin-email', type: 'email', autoComplete: 'username', required: true, value: form.email, onChange: function (e) { setForm(Object.assign({}, form, { email: e.target.value })); } }),
        l.jsx('div', { style: { height: '10px' } }),
        l.jsx('label', { htmlFor: 'ke-admin-password', children: 'Password' }),
        l.jsx('input', { id: 'ke-admin-password', type: 'password', autoComplete: 'current-password', required: true, value: form.password, onChange: function (e) { setForm(Object.assign({}, form, { password: e.target.value })); } }),
        l.jsx('div', { className: 'bar', style: { marginTop: '16px', marginBottom: '0' }, children: l.jsx('button', { type: 'submit', disabled: busy, children: busy ? 'Signing in\u2026' : 'Sign in' }) })
      ] }) });
    }

    gateCache = { Comp: Comp, l: l, C: C, Gate: AdminGate };
    return AdminGate;
  }

  async function hydrate() {
    if (!CONFIGURED) {
      state.settings = DEMO_SETTINGS;
      state.loaded = true;
      dispatch('ke:data');
      finishHydrate();
      return;
    }
    function fixProductImages(row) {
      if (!row || row.id !== 'pash-semi-ivory-paisley') return;
      var neck =
        '/theexstudio001-yra.github.io/assets/img/semi-pashmina-ivory-1-800.webp';
      var neckAlt =
        'Ivory paisley shawl full view on mannequin, neck and shoulders visible.';
      row.image = { src: neck, alt: neckAlt };
      if (!Array.isArray(row.gallery)) row.gallery = [];
      row.gallery = [{ src: neck, alt: neckAlt }].concat(
        row.gallery.filter(function (g) {
          return g && g.src && g.src !== neck;
        })
      );
    }
    var jobs = {
      products: request('/products'),
      categories: request('/categories'),
      settings: request('/settings'),
      faqs: request('/faqs'),
      credits: request('/credits'),
      shipping: request('/pages/shipping'),
      care: request('/pages/care'),
      terms: request('/pages/terms'),
      privacy: request('/pages/privacy'),
      creditsPage: request('/pages/credits')
    };
    var keys = Object.keys(jobs);
    var results = await Promise.all(keys.map(function (key) {
      return jobs[key].then(
        function (value) { return { ok: true, value: value }; },
        function (error) { return { ok: false, error: error }; }
      );
    }));
    var byKey = {};
    keys.forEach(function (key, index) { byKey[key] = results[index]; });

    var catalogChanged = false;
    if (byKey.products.ok && Array.isArray(byKey.products.value) && byKey.products.value.length) {
      var list = byKey.products.value;
      for (var pi = 0; pi < list.length; pi++) {
        fixProductImages(list[pi]);
      }
      window.KE_PIECES = list;
      state.products = list;
      catalogChanged = true;
    }
    if (byKey.categories.ok && Array.isArray(byKey.categories.value) && byKey.categories.value.length) {
      var map = {};
      byKey.categories.value.forEach(function (row) {
        if (!row || !row.slug) return;
        map[row.slug] = {
          label: row.label || row.slug,
          title: row.title || '',
          lede: row.lede || '',
          filters: Array.isArray(row.filters) ? row.filters : []
        };
      });
      if (!map.all && window.KE_CATEGORIES && window.KE_CATEGORIES.all) map.all = window.KE_CATEGORIES.all;
      window.KE_CATEGORIES = map;
      state.categories = byKey.categories.value;
      catalogChanged = true;
    }
    if (byKey.settings.ok && byKey.settings.value && typeof byKey.settings.value === 'object') {
      state.settings = byKey.settings.value;
    }
    if (byKey.faqs.ok && Array.isArray(byKey.faqs.value)) state.faqs = byKey.faqs.value;
    if (byKey.credits.ok && Array.isArray(byKey.credits.value)) state.credits = byKey.credits.value;
    ['shipping', 'care', 'terms', 'privacy'].forEach(function (slug) {
      var res = byKey[slug];
      if (res && res.ok && res.value && res.value.slug) state.pages[slug] = res.value;
    });
    if (byKey.creditsPage.ok && byKey.creditsPage.value && byKey.creditsPage.value.slug) {
      state.pages.credits = byKey.creditsPage.value;
    }

    state.loaded = true;
    state.version += 1;

    if (catalogChanged) dispatch('ke:catalog');
    dispatch('ke:data');
    finishHydrate();
  }

  function finishHydrate() {
    if (state.ready) return;
    state.ready = true;
    dispatch('ke:ready');
  }

  function dispatch(name) {
    try {
      window.dispatchEvent(new CustomEvent(name));
    } catch (e) {
      try { window.dispatchEvent(new Event(name)); } catch (e2) {}
    }
  }

  function renderLegalPage(page, slug) {
    var blocks = Array.isArray(page.blocks) ? page.blocks : [];
    var heading = page.heading || '';
    var html = '';
    html += '<div class="wrap breadcrumb">' + HOME_LINK + '<span>/</span><span>' + esc(heading) + '</span></div>';
    html += '<section class="page-hero wrap"><div class="page-hero-grid"><div>';
    if (page.eyebrow) html += '<p class="eyebrow">' + esc(page.eyebrow) + '</p>';
    html += '<h1>' + esc(heading) + '</h1>';
    if (page.intro) html += '<p>' + esc(page.intro) + '</p>';
    html += '</div></div></section>';

    blocks.forEach(function (block) {
      if (!block || block.type !== 'cards' || !Array.isArray(block.items)) return;
      html += '<section class="section section--white shipping-highlights"><div class="wrap"><div class="about-values about-values--four">';
      block.items.forEach(function (item, index) {
        html += '<div class="about-value"><span class="about-value-label">' + esc(item.label || pad2(index + 1)) + '</span><h3>' + esc(item.title || '') + '</h3><p>' + esc(item.body || '') + '</p></div>';
      });
      html += '</div></div></section>';
    });

    var headings = blocks.filter(function (b) { return b && b.type === 'heading' && b.id; });
    var note = String(page.note || '');
    var body = '';
    if (note && /^last updated/i.test(note)) body += '<p class="legal-note">' + esc(note) + '</p>';
    blocks.forEach(function (block) {
      if (!block || !block.type || block.type === 'cards') return;
      if (block.type === 'heading') {
        body += '<h2' + (block.id ? ' id="' + esc(block.id) + '"' : '') + '>' + esc(block.text || '') + '</h2>';
      } else if (block.type === 'subheading') {
        body += '<h3>' + esc(block.text || '') + '</h3>';
      } else if (block.type === 'paragraph') {
        body += '<p>' + String(block.html || '') + '</p>';
      } else if (block.type === 'list') {
        var tag = block.ordered ? 'ol' : 'ul';
        var items = Array.isArray(block.items) ? block.items : [];
        body += '<' + tag + '>' + items.map(function (item) { return '<li>' + String(item == null ? '' : item) + '</li>'; }).join('') + '</' + tag + '>';
      } else if (block.type === 'table') {
        var head = Array.isArray(block.head) ? block.head : [];
        var rows = Array.isArray(block.rows) ? block.rows : [];
        body += '<div class="rate-table-wrap"><table class="rate-table">';
        if (head.length) body += '<thead><tr>' + head.map(function (cell) { return '<th>' + esc(cell) + '</th>'; }).join('') + '</tr></thead>';
        body += '<tbody>' + rows.map(function (row) {
          return '<tr>' + (Array.isArray(row) ? row : []).map(function (cell) { return '<td>' + esc(cell) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
      }
    });
    if (note && !/^last updated/i.test(note)) body += '<p class="legal-note">' + esc(note) + '</p>';

    var stageClass = 'legal-stage wrap' + (slug === 'shipping' ? ' shipping-policy-stage' : '');
    html += '<section class="' + stageClass + '"><div class="legal-layout"><aside class="legal-toc"><h2>Contents</h2>';
    headings.forEach(function (h) {
      html += '<a href="#' + esc(h.id) + '">' + esc(h.text || '') + '</a>';
    });
    html += '</aside><article class="legal-body">' + body + '</article></div></section>';
    return html;
  }

  function faqAnchor(category) {
    var stripped = String(category || '').replace(/^\s*\d+\s*[.)]\s*/, '').trim();
    if (FAQ_ANCHOR_BY_CATEGORY[stripped]) return FAQ_ANCHOR_BY_CATEGORY[stripped];
    return stripped.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'questions';
  }

  function renderFaqPage(rows) {
    var active = rows.filter(function (row) { return row && row.question && row.is_active !== false; });
    if (!active.length) return '';
    var groups = [];
    var byKey = {};
    active.forEach(function (row) {
      var category = String(row.category || 'Questions');
      var key = category;
      if (!byKey[key]) {
        byKey[key] = { anchor: faqAnchor(category), title: category, items: [] };
        groups.push(byKey[key]);
      }
      byKey[key].items.push(row);
    });

    var html = '';
    html += '<div class="wrap breadcrumb">' + HOME_LINK + '<span>/</span><span>FAQ</span></div>';
    html += '<section class="page-hero wrap"><div class="page-hero-grid"><div><p class="eyebrow">' + esc(FAQ_HERO.eyebrow) + '</p><h1>' + esc(FAQ_HERO.heading) + '</h1><p>' + esc(FAQ_HERO.intro) + '</p></div></div></section>';
    html += '<section class="section"><div class="wrap legal-layout"><aside class="legal-toc"><h2>On this page</h2>';
    groups.forEach(function (group) {
      html += '<a href="#' + esc(group.anchor) + '">' + esc(group.title) + '</a>';
    });
    html += '</aside><div class="panel-card faq-panel">';
    var first = true;
    groups.forEach(function (group) {
      html += '<section class="faq-group" id="' + esc(group.anchor) + '"><h2>' + esc(group.title) + '</h2>';
      group.items.forEach(function (row) {
        html += '<details class="faq-item"' + (first ? ' open' : '') + '><summary>' + esc(row.question) + '</summary><div class="faq-answer"><div class="faq-answer-inner"><p>' + esc(row.answer || '') + '</p></div></div></details>';
        first = false;
      });
      html += '</section>';
    });
    html += '</div></div></section>';
    html += '<section class="about-cta wrap"><div class="about-cta-inner"><div><p class="eyebrow">Still have questions?</p><h2>We\'re happy to help you.</h2><p>Contact Kashmir Emporium through our Contact Us page.</p></div><div class="cta-actions"><a class="btn" href="' + BASE + '/contact">Contact Us</a></div></div></section>';
    return html;
  }

  function creditSentence(row) {
    function cap(value) {
      var s = String(value || '').trim();
      return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
    }
    var creator = String(row.creator || '').trim();
    var date = String(row.date || '').trim();
    var lead = [creator, creator ? date : cap(date)].filter(Boolean).join(', ');
    var license = String(row.license || '').trim();
    var via = String(row.via || '').trim();
    var tail = license ? license + (via ? ', via ' + via : '') : (via ? 'via ' + via : '');
    var text = lead && tail ? lead + '. ' + tail : (lead || tail);
    if (text && !/[.!?]$/.test(text)) text += '.';
    return text;
  }

  function renderCreditsPage(rows, page) {
    var visible = rows.filter(function (row) { return row && row.title && row.is_visible !== false; });
    if (!visible.length) return '';
    page = page || {};
    var heading = page.heading || 'Image credits';
    var intro = page.intro || CREDITS_INTRO_FALLBACK;
    var introHtml = CREDITS_INTRO_FALLBACK;
    if (page.blocks && page.blocks[0] && page.blocks[0].type === 'paragraph' && page.blocks[0].html) {
      introHtml = String(page.blocks[0].html);
    }
    var linkHref = page.link_href || (BASE + '/collection');
    var linkLabel = page.link_label || 'Shop the collection';

    var html = '';
    html += '<div class="wrap breadcrumb">' + HOME_LINK + '<span>/</span><span>' + esc(heading) + '</span></div>';
    html += '<section class="page-hero wrap"><div class="page-hero-grid"><div>';
    if (page.eyebrow) html += '<p class="eyebrow">' + esc(page.eyebrow) + '</p>';
    html += '<h1>' + esc(heading) + '</h1><p>' + esc(intro) + '</p></div>';
    if (linkLabel) html += '<a class="text-link" href="' + esc(linkHref) + '">' + esc(linkLabel) + '</a>';
    html += '</div></section>';
    html += '<section class="credits-page wrap"><p class="credits-intro">' + introHtml + '</p><ul class="credits-list">';
    visible.forEach(function (row) {
      var sentence = creditSentence(row);
      var links = [];
      if (row.source_url) links.push('<a href="' + esc(row.source_url) + '" target="_blank" rel="noopener">Source</a>');
      if (row.license_url) links.push('<a href="' + esc(row.license_url) + '" target="_blank" rel="noopener">Licence</a>');
      html += '<li class="credit reveal">';
      if (row.thumb_url) html += '<img class="credit-thumb" src="' + esc(row.thumb_url) + '" alt="" loading="lazy">';
      html += '<div><h2>' + esc(row.title) + '</h2>';
      if (sentence) html += '<p>' + esc(sentence) + '</p>';
      if (links.length) html += '<p>' + links.join(' \u00B7 ') + '</p>';
      html += '</div></li>';
    });
    html += '</ul></section>';
    return html;
  }

  function pageHtml(slug) {
    if (!CONFIGURED || !slug) return '';
    try {
      if (slug === 'faq') {
        return state.faqs && state.faqs.length ? renderFaqPage(state.faqs) : '';
      }
      if (slug === 'credits') {
        return state.credits && state.credits.length ? renderCreditsPage(state.credits, state.pages.credits) : '';
      }
      var page = state.pages[slug];
      if (page && Array.isArray(page.blocks) && page.blocks.length) return renderLegalPage(page, slug);
    } catch (e) {
      if (window.console && console.warn) console.warn('KE page render failed:', e);
    }
    return '';
  }

  function summaryCard(label, valueHtml) {
    return '<div class="order-summary-card"><span>' + esc(label) + '</span><strong>' + valueHtml + '</strong></div>';
  }

  function totalRow(label, value, strong) {
    return '<div class="order-total-row' + (strong ? ' is-total' : '') + '"><span>' + esc(label) + '</span><span>' + esc(value) + '</span></div>';
  }

  function instructionsHtml(instructions) {
    if (!instructions) return '';
    var title = instructions.title || 'Payment';
    var html = '<div class="order-instructions"><h4>' + esc(title) + '</h4>';
    if (instructions.html && /<(p|ul|ol|div)\b/i.test(String(instructions.html))) {
      html += String(instructions.html);
    } else {
      var lines = Array.isArray(instructions.lines) ? instructions.lines : [];
      if (lines.length) html += '<ul>' + lines.map(function (line) { return '<li>' + esc(line) + '</li>'; }).join('') + '</ul>';
      if (instructions.upi_link) html += '<p><a class="btn btn--outline" href="' + esc(instructions.upi_link) + '">Open your UPI app to pay</a></p>';
    }
    html += '</div>';
    return html;
  }

  function orderStepsHtml(order) {
    var steps = [
      ['placed', 'Order Placed'],
      ['confirmed', 'Order Confirmed'],
      ['packed', 'Packed'],
      ['shipped', 'Shipped'],
      ['delivered', 'Delivered']
    ];
    var ranks = { placed: 0, confirmed: 1, packed: 2, shipped: 3, delivered: 4 };
    var status = String(order.status || 'placed');
    var rank = ranks[status];
    if (rank === undefined) rank = 0;
    var html = '<ol class="order-timeline">';
    steps.forEach(function (step, index) {
      var cls = 'order-step';
      if (index <= rank) cls += ' is-done';
      if (index === rank && status !== 'cancelled' && status !== 'returned') cls += ' is-current';
      html += '<li class="' + cls + '"><span class="order-dot"></span><div><strong>' + esc(step[1]) + '</strong></div></li>';
    });
    html += '</ol>';
    return html;
  }

  function orderResultHtml(detail) {
    var order = detail.order || {};
    var items = Array.isArray(detail.items) ? detail.items : [];
    var shipment = detail.shipment || null;
    var instructions = detail.instructions || null;
    var status = String(order.status || '');
    var html = '';
    if (status === 'cancelled' || status === 'returned') {
      html += '<p class="order-status-banner" role="status">' + esc(status === 'cancelled' ? 'This order was cancelled.' : 'This order was returned.') + '</p>';
    }
    html += '<div class="order-summary">';
    html += summaryCard('Order number', esc(order.order_no || ''));
    html += summaryCard('Placed', esc(formatDate(order.placed_at)));
    html += summaryCard('Total', esc(money(order.total)));
    html += summaryCard('Payment', esc((PAYMENT_LABELS[order.payment_method] || order.payment_method || '') + ' \u00B7 ' + (PAY_STATUS_LABELS[order.payment_status] || order.payment_status || '')));
    html += '</div>';
    html += orderStepsHtml(order);
    if (shipment) {
      var bits = [];
      if (shipment.carrier) bits.push(esc(shipment.carrier));
      if (shipment.status) bits.push(esc(SHIP_STATUS_LABELS[shipment.status] || shipment.status));
      if (shipment.tracking_number) {
        var number = esc(shipment.tracking_number);
        bits.push(shipment.tracking_url ? '<a href="' + esc(shipment.tracking_url) + '" target="_blank" rel="noopener">' + number + '</a>' : number);
      }
      if (bits.length) html += '<p class="order-shipment"><strong>Shipment:</strong> ' + bits.join(' \u00B7 ') + '</p>';
    }
    if (instructions) html += instructionsHtml(instructions);
    if (order.notes) html += '<p class="order-shipment"><strong>Notes:</strong> ' + esc(order.notes) + '</p>';
    if (items.length) {
      html += '<ul class="order-items">';
      items.forEach(function (item) {
        html += '<li class="order-item"><span>' + esc(item.name || item.product_id || '') + (item.variant ? ' <em>(' + esc(item.variant) + ')</em>' : '') + ' \u00D7 ' + esc(item.qty) + '</span><span>' + esc(money(item.line_total)) + '</span></li>';
      });
      html += '</ul>';
    }
    html += '<div class="order-totals">';
    html += totalRow('Subtotal', money(order.subtotal));
    if (Number(order.discount) > 0) html += totalRow('Discount' + (order.coupon_code ? ' (' + order.coupon_code + ')' : ''), '\u2212 ' + money(order.discount));
    html += totalRow('Shipping', Number(order.shipping) > 0 ? money(order.shipping) : 'Free');
    html += totalRow('Total', money(order.total), true);
    html += '</div>';
    html += '<p class="order-hint">Need help with this order? Call or WhatsApp <a href="tel:' + CONTACT.tel + '">' + esc(CONTACT.phone) + '</a> or email <a href="mailto:' + esc(CONTACT.email) + '">' + esc(CONTACT.email) + '</a>.</p>';
    return html;
  }

  function renderOrderResult(card, detail) {
    if (!card || !detail || !detail.order) return;
    var sample = card.querySelector('ol.order-timeline');
    if (sample) sample.style.display = 'none';
    var box = card.querySelector('[data-order-result]');
    if (!box) {
      box = document.createElement('div');
      box.className = 'order-result';
      box.setAttribute('data-order-result', '');
      card.appendChild(box);
    }
    box.innerHTML = orderResultHtml(detail);
    box.hidden = false;
    box.classList.add('is-visible');
  }

  async function handleLookup(form) {
    var fd = new FormData(form);
    var orderNo = String(fd.get('order_id') || '').trim().toUpperCase();
    var email = String(fd.get('email') || '').trim();
    var btn = form.querySelector('button[type="submit"]');
    var card = document.querySelector('.order-status-card');

    function errorSlot() {
      var slot = form.querySelector('[data-order-error]');
      if (!slot) {
        slot = document.createElement('p');
        slot.className = 'order-error';
        slot.setAttribute('data-order-error', '');
        slot.setAttribute('role', 'alert');
        slot.hidden = true;
        var help = form.querySelector('.order-track-help');
        if (help && help.parentNode) help.parentNode.insertBefore(slot, help);
        else form.appendChild(slot);
      }
      return slot;
    }
    var errorEl = errorSlot();
    errorEl.hidden = true;
    errorEl.textContent = '';

    function fail(message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    }

    if (!orderNo || !email) {
      fail('Enter your order number and email address.');
      return;
    }
    if (!CONFIGURED) {
      fail('Online order tracking is not connected yet. Call or WhatsApp ' + CONTACT.phone + ' with your order number and we will check it for you.');
      return;
    }
    var human = takeTurnstileToken('order_lookup');
    if (!human.ok) {
      fail(TURNSTILE_REQUIRED_MESSAGE);
      return;
    }
    var lookupBody = { order_no: orderNo, email: email };
    if (human.token) lookupBody.turnstile_token = human.token;

    var label = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = 'CHECKING\u2026'; }
    try {
      var detail = await request('/orders/lookup', { method: 'POST', body: lookupBody });
      renderOrderResult(card, detail);
    } catch (err) {
      fail(err && err.message ? err.message : 'We could not find that order. Please check the details and try again.');
    } finally {
      resetTurnstile('order_lookup');
      if (btn) { btn.disabled = false; btn.textContent = label || 'TRACK ORDER'; }
    }
  }

  function renderPaymentBox(box) {
    if (!state.settings || !state.settings.payment_methods) {
      box.innerHTML = state.loaded
        ? '<p class="checkout-status is-error" role="status">Payment options could not be loaded right now. Call or WhatsApp ' + esc(CONTACT.phone) + ' to place your order.</p>'
        : '<p class="checkout-note">Loading payment options\u2026</p>';
      return;
    }
    var pm = state.settings.payment_methods;
    var methods = [];
    if (pm.upi && pm.upi.enabled) {
      methods.push({ key: 'upi', title: 'UPI', desc: pm.upi.message || 'Pay instantly with Google Pay, PhonePe, Paytm or any UPI app.' });
    }
    if (pm.card && pm.card.enabled) {
      methods.push({ key: 'card', title: 'Credit / Debit / ATM card', desc: pm.card.message || 'Pay securely by credit or debit card (Visa, Mastercard, RuPay, Amex).' });
    }
    if (pm.razorpay && pm.razorpay.enabled) {
      methods.push({ key: 'razorpay', title: 'Online payment', desc: pm.razorpay.message || 'Razorpay secure checkout. Cards, UPI, netbanking and wallets.' });
    }
    if (pm.cod) {
      methods.push({
        key: 'cod',
        title: 'Cash on delivery',
        desc: pm.cod.enabled
          ? (pm.cod.message || 'Pay in cash when your order arrives.')
          : (pm.cod.message || 'Cash on delivery is currently unavailable.'),
        disabled: !pm.cod.enabled
      });
    }
    if (pm.bank_transfer && pm.bank_transfer.enabled) {
      methods.push({ key: 'bank_transfer', title: 'Bank transfer', desc: pm.bank_transfer.message || 'Transfer to the store bank account and share the reference on WhatsApp.' });
    }
    var firstEnabled = '';
    methods.forEach(function (method) { if (!method.disabled && !firstEnabled) firstEnabled = method.key; });
    var html = '';
    if (methods.length) {
      html += '<div class="radio-group" role="radiogroup" aria-label="Payment method">';
      methods.forEach(function (method) {
        html += '<label class="radio-card' + (method.disabled ? ' is-disabled' : '') + '">' +
          '<input type="radio" name="payment_method" value="' + method.key + '"' + (method.key === firstEnabled ? ' checked' : '') + (method.disabled ? ' disabled' : '') + '>' +
          '<span class="radio-card-body"><strong>' + esc(method.title) + '</strong><span>' + esc(method.desc) + '</span></span></label>';
      });
      html += '</div>';
    } else {
      html += '<p class="checkout-status is-error" role="status">Online ordering is not available right now. Call or WhatsApp ' + esc(CONTACT.phone) + ' and we will take your order at the counter.</p>';
    }
    var hasOnline = methods.some(function (method) { return !method.disabled && ONLINE_PAYMENT_METHODS.indexOf(method.key) !== -1; });
    if (hasOnline) html += '<p class="checkout-note ke-co-pay-note">Online payments are processed securely by Razorpay. Card, UPI and netbanking details are entered in Razorpay\u2019s secure checkout, never on this site.</p>';
    var shipping = state.settings.shipping;
    if (shipping && Number(shipping.flat) > 0) {
      var note = 'Shipping: ' + money(Number(shipping.flat));
      if (Number(shipping.free_from) > 0) note += ' (free on orders of ' + money(Number(shipping.free_from)) + ' or more)';
      html += '<p class="checkout-note">' + esc(note + '.') + '</p>';
    }
    box.innerHTML = html;
  }

  var razorpayPromise = null;
  function loadRazorpay() {
    if (window.Razorpay) return Promise.resolve();
    if (razorpayPromise) return razorpayPromise;
    razorpayPromise = new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = function () {
        if (window.Razorpay) resolve();
        else { razorpayPromise = null; reject(new Error('Razorpay unavailable')); }
      };
      script.onerror = function () { razorpayPromise = null; reject(new Error('Razorpay failed to load')); };
      document.head.appendChild(script);
    });
    return razorpayPromise;
  }

  function verifyPayment(orderId, body) {
    return request('/orders/' + encodeURIComponent(orderId) + '/payment/verify', { method: 'POST', body: body });
  }

  var MOCK_UPI_APPS = [
    { id: 'gpay', label: 'Google Pay', badge: 'G', cls: 'is-gpay', kind: 'number' },
    { id: 'phonepe', label: 'PhonePe', badge: 'Pe', cls: 'is-phonepe', kind: 'number' },
    { id: 'paytm', label: 'Paytm', badge: 'P', cls: 'is-paytm', kind: 'upi' },
    { id: 'bhim', label: 'BHIM UPI', badge: 'B', cls: 'is-bhim', kind: 'upi' },
    { id: 'other', label: 'Other UPI apps', badge: 'UPI', cls: 'is-other', kind: 'upi' }
  ];
  var MOCK_BANKS = [
    'State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank',
    'Punjab National Bank', 'Bank of Baroda', 'Canara Bank', 'Union Bank of India',
    'Indian Bank', 'IDBI Bank', 'Yes Bank', 'IndusInd Bank', 'Federal Bank', 'Other bank'
  ];
  var MOCK_WALLETS = ['Paytm Wallet', 'PhonePe Wallet', 'Amazon Pay', 'Mobikwik', 'Freecharge', 'Airtel Money'];
  var MOCK_PAYLATER = ['Simpl', 'LazyPay', 'HDFC FlexiPay', 'ICICI PayLater', 'Aditya Birla PayLater'];
  var MOCK_EMI = [
    { id: '3', label: '3 months', months: 3, rate: 13 },
    { id: '6', label: '6 months', months: 6, rate: 14 },
    { id: '9', label: '9 months', months: 9, rate: 14 },
    { id: '12', label: '12 months', months: 12, rate: 15 }
  ];

  // Local demo checkout shown when the API answers with a mock Razorpay order
  // (no RAZORPAY keys configured). Mirrors the real checkout flow: Cards / UPI
  // (Google Pay & PhonePe ask for the linked mobile number, other apps ask for
  // the UPI ID) / Netbanking (pick bank, then account details are entered on
  // the bank's secure page). Card numbers, CVV and bank credentials are never
  // collected here - the live Razorpay window handles those fields itself.
  function openMockRazorpay(rzp, order, contact, done) {
    var amountPaise = Number(rzp.amount) || Math.round(Number(order.total || 0) * 100);
    var amountText = money(amountPaise / 100);
    var startView = rzp.method === 'upi' ? 'upi' : rzp.method === 'card' ? 'card' : 'methods';
    var state = { view: startView, app: '', bank: '', upiValue: '', bankSel: '', cardNo: '', cardExp: '', cardCvv: '', cardName: '', custId: '', custPass: '', wallet: '', paylater: '', emi: '', phoneValue: '', error: '', busy: false };
    var closed = false;
    var overlay = document.createElement('div');
    overlay.className = 'mock-rzp-overlay';
    overlay.setAttribute('data-mock-rzp', '');

    function close(paid) {
      if (closed) return;
      closed = true;
      state.cardCvv = '';
      state.custPass = '';
      document.removeEventListener('keydown', onKey, true);
      document.documentElement.classList.remove('mock-rzp-open');
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      if (!paid) done(false, 'Payment was not completed. You can retry from checkout or contact us with your order number and email.');
    }

    function onKey(e) {
      if (e.key === 'Escape' && !state.busy) {
        e.preventDefault();
        close(false);
      }
    }

    function appById(id) {
      for (var i = 0; i < MOCK_UPI_APPS.length; i++) {
        if (MOCK_UPI_APPS[i].id === id) return MOCK_UPI_APPS[i];
      }
      return null;
    }

    function headerHtml() {
      return '<div class="mock-rzp-head">' +
        '<div class="mock-rzp-brand">' +
        '<span class="mock-rzp-logo">Kashmir Emporium</span>' +
        '<span class="mock-rzp-order">Order ' + esc(order.order_no || '') + ' \u00B7 Razorpay checkout (demo)</span>' +
        '</div>' +
        '<div class="mock-rzp-amount">' + esc(amountText) + '</div>' +
        '<button type="button" class="mock-rzp-close" data-act="close" aria-label="Close payment window">\u00D7</button>' +
        '</div>' +
        '<div class="mock-rzp-demo">Demo mode \u2014 no real money will be charged. Add RAZORPAY_KEY_ID + RAZORPAY_KEY_SECRET in .env to open Razorpay\u2019s real checkout.</div>';
    }

    function methodsHtml() {
      function tile(method, title, sub, icon) {
        return '<button type="button" class="mock-rzp-method" data-act="pick" data-method="' + method + '">' +
          '<span class="mock-rzp-method-ic">' + icon + '</span>' +
          '<span class="mock-rzp-method-tx"><strong>' + esc(title) + '</strong><small>' + esc(sub) + '</small></span>' +
          '<span class="mock-rzp-chev" aria-hidden="true">\u203A</span></button>';
      }
      var cardIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>';
      var upiIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M9 18h6"/><path d="m12 8 2 2-2 2"/></svg>';
      var bankIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V10M19 21V10M9 21V10M15 21V10"/><path d="M21 10H3l9-7 9 7Z"/></svg>';
      var walletIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 13h3"/></svg>';
      var paylaterIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
      var emiIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M7 14h4M7 17h7"/></svg>';
      return '<h3 class="mock-rzp-title" id="mock-rzp-title">Choose a payment method</h3>' +
        '<p class="mock-rzp-sub">Pay ' + esc(amountText) + ' for order ' + esc(order.order_no || '') + '.</p>' +
        '<div class="mock-rzp-methods">' +
        tile('card', 'Cards', 'Visa, Mastercard, RuPay & Amex', cardIcon) +
        tile('upi', 'UPI', 'Google Pay, PhonePe, Paytm & more', upiIcon) +
        tile('netbanking', 'Netbanking', 'All major Indian banks', bankIcon) +
        tile('wallet', 'Wallet', 'Paytm, PhonePe, Amazon Pay & more', walletIcon) +
        tile('emi', 'EMI', 'Pay in easy monthly instalments', emiIcon) +
        tile('paylater', 'Pay Later', 'Simpl, LazyPay, HDFC FlexiPay', paylaterIcon) +
        '</div>';
    }

    function optionsHtml(title, sub, items, kind, selected) {
      var list = '';
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        var id = typeof it === 'string' ? it : it.id;
        var label = typeof it === 'string' ? it : it.label;
        var badge = typeof it === 'string' ? it.charAt(0) : it.months + 'm';
        var extra = typeof it === 'string' ? '' : ' \u00B7 ' + money(Math.round((amountPaise / 100) * (1 + it.rate / 100) / it.months)) + '/mo';
        var active = selected === id;
        list += '<button type="button" class="mock-rzp-app' + (active ? ' is-active' : '') + '" data-act="opt" data-opt-kind="' + kind + '" data-opt="' + esc(id) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
          '<span class="mock-rzp-app-ic is-other">' + esc(badge) + '</span><span>' + esc(label + extra) + '</span></button>';
      }
      var form = kind === 'emi'
        ? '<form data-mock-rzp-form="emi" novalidate>' + (state.error ? '<p class="mock-rzp-err" role="alert">' + esc(state.error) + '</p>' : '') +
          '<div class="mock-rzp-actions">' +
          '<button type="submit" class="btn mock-rzp-pay">Pay ' + esc(amountText) + ' via EMI</button>' +
          '<button type="button" class="mock-rzp-link" data-act="back">Back to payment methods</button>' +
          '</div></form>'
        : '<form data-mock-rzp-form="' + kind + '" novalidate>' +
          '<label class="mock-rzp-field">Mobile number' +
          '<input type="tel" inputmode="numeric" autocomplete="tel" data-field="phone" placeholder="10-digit mobile number" value="' + esc(state.phoneValue) + '"></label>' +
          (state.error ? '<p class="mock-rzp-err" role="alert">' + esc(state.error) + '</p>' : '') +
          '<div class="mock-rzp-actions">' +
          '<button type="submit" class="btn mock-rzp-pay">Pay ' + esc(amountText) + '</button>' +
          '<button type="button" class="mock-rzp-link" data-act="back">Back to payment methods</button>' +
          '</div></form>';
      return '<h3 class="mock-rzp-title" id="mock-rzp-title">' + esc(title) + '</h3>' +
        '<p class="mock-rzp-sub">' + esc(sub) + '</p>' +
        '<div class="mock-rzp-apps mock-rzp-apps--wide">' + list + '</div>' +
        form;
    }

    function cardHtml() {
      return '<h3 class="mock-rzp-title" id="mock-rzp-title">Card payment</h3>' +
        '<p class="mock-rzp-sub">Enter your card details. Demo mode only \u2014 card values stay in this browser and are never sent or stored.</p>' +
        '<form data-mock-rzp-form="card" novalidate>' +
        '<div class="mock-rzp-fields">' +
        '<label class="mock-rzp-field">Card number' +
        '<input type="text" inputmode="numeric" autocomplete="off" data-field="cardNo" data-autofocus placeholder="1234 5678 9012 3456" maxlength="23" value="' + esc(state.cardNo) + '"></label>' +
        '<div class="mock-rzp-row">' +
        '<label class="mock-rzp-field">Expiry (MM/YY)' +
        '<input type="text" inputmode="numeric" autocomplete="off" data-field="cardExp" placeholder="MM/YY" maxlength="5" value="' + esc(state.cardExp) + '"></label>' +
        '<label class="mock-rzp-field">CVV' +
        '<input type="password" inputmode="numeric" autocomplete="off" data-field="cardCvv" placeholder="123" maxlength="4" value="' + esc(state.cardCvv) + '"></label>' +
        '</div>' +
        '<label class="mock-rzp-field">Name on card' +
        '<input type="text" autocomplete="off" data-field="cardName" placeholder="As printed on the card" value="' + esc(state.cardName) + '"></label>' +
        '</div>' +
        (state.error ? '<p class="mock-rzp-err" role="alert">' + esc(state.error) + '</p>' : '') +
        '<div class="mock-rzp-actions">' +
        '<button type="submit" class="btn mock-rzp-pay">Pay ' + esc(amountText) + '</button>' +
        '<button type="button" class="mock-rzp-link" data-act="back">Back to payment methods</button>' +
        '</div></form>';
    }

    function upiHtml() {
      var app = appById(state.app);
      var apps = '';
      for (var i = 0; i < MOCK_UPI_APPS.length; i++) {
        var a = MOCK_UPI_APPS[i];
        var active = state.app === a.id;
        apps += '<button type="button" class="mock-rzp-app' + (active ? ' is-active' : '') + '" data-act="app" data-app="' + a.id + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
          '<span class="mock-rzp-app-ic ' + a.cls + '">' + esc(a.badge) + '</span><span>' + esc(a.label) + '</span></button>';
      }
      var field = '<p class="mock-rzp-hint">Choose a UPI app to continue.</p>';
      if (app && app.kind === 'number') {
        field = '<label class="mock-rzp-field">Mobile number linked to ' + esc(app.label) +
          '<input type="tel" inputmode="numeric" autocomplete="tel" data-field="upi" data-autofocus placeholder="10-digit mobile number" value="' + esc(state.upiValue) + '"></label>';
      } else if (app) {
        field = '<label class="mock-rzp-field">UPI ID' +
          '<input type="text" inputmode="email" autocomplete="off" data-field="upi" data-autofocus placeholder="yourname@okhdfcbank" value="' + esc(state.upiValue) + '"></label>';
      }
      return '<h3 class="mock-rzp-title" id="mock-rzp-title">Pay by UPI</h3>' +
        '<p class="mock-rzp-sub">Choose your UPI app. Google Pay and PhonePe ask for the mobile number linked to the app; other apps ask for your UPI ID.</p>' +
        '<div class="mock-rzp-apps">' + apps + '</div>' +
        '<form data-mock-rzp-form="upi" novalidate>' + field +
        (state.error ? '<p class="mock-rzp-err" role="alert">' + esc(state.error) + '</p>' : '') +
        '<div class="mock-rzp-actions">' +
        '<button type="submit" class="btn mock-rzp-pay">Pay ' + esc(amountText) + '</button>' +
        '<button type="button" class="mock-rzp-link" data-act="back">Back to payment methods</button>' +
        '</div></form>';
    }

    function netbankingHtml() {
      var opts = '<option value="">Select your bank</option>';
      for (var i = 0; i < MOCK_BANKS.length; i++) {
        opts += '<option value="' + esc(MOCK_BANKS[i]) + '"' + (state.bankSel === MOCK_BANKS[i] ? ' selected' : '') + '>' + esc(MOCK_BANKS[i]) + '</option>';
      }
      return '<h3 class="mock-rzp-title" id="mock-rzp-title">Netbanking</h3>' +
        '<p class="mock-rzp-sub">Choose your bank. You will then enter your netbanking account details on the bank&#39;s secure page.</p>' +
        '<form data-mock-rzp-form="netbanking" novalidate>' +
        '<label class="mock-rzp-field">Select bank<select data-field="bank" data-autofocus>' + opts + '</select></label>' +
        (state.error ? '<p class="mock-rzp-err" role="alert">' + esc(state.error) + '</p>' : '') +
        '<div class="mock-rzp-actions">' +
        '<button type="submit" class="btn mock-rzp-pay">Continue</button>' +
        '<button type="button" class="mock-rzp-link" data-act="back">Back to payment methods</button>' +
        '</div></form>';
    }

    function bankHtml() {
      return '<h3 class="mock-rzp-title" id="mock-rzp-title">' + esc(state.bank) + ' netbanking</h3>' +
        '<p class="mock-rzp-sub">Enter your <strong>' + esc(state.bank) + '</strong> account details to continue. Demo mode only \u2014 nothing is sent or stored.</p>' +
        '<form data-mock-rzp-form="account" novalidate>' +
        '<div class="mock-rzp-fields">' +
        '<label class="mock-rzp-field">Customer ID / Username' +
        '<input type="text" autocomplete="off" data-field="custId" data-autofocus placeholder="Netbanking customer ID" value="' + esc(state.custId) + '"></label>' +
        '<label class="mock-rzp-field">Password' +
        '<input type="password" autocomplete="off" data-field="custPass" placeholder="Netbanking password" value="' + esc(state.custPass) + '"></label>' +
        '</div>' +
        (state.error ? '<p class="mock-rzp-err" role="alert">' + esc(state.error) + '</p>' : '') +
        '<div class="mock-rzp-actions">' +
        '<button type="submit" class="btn mock-rzp-pay">Complete demo payment of ' + esc(amountText) + '</button>' +
        '<button type="button" class="mock-rzp-link" data-act="back-bank">Choose another bank</button>' +
        '<button type="button" class="mock-rzp-link" data-act="back">Back to payment methods</button>' +
        '</div></form>';
    }

    function processingHtml() {
      return '<h3 class="mock-rzp-title" id="mock-rzp-title">Processing payment\u2026</h3>' +
        '<p class="mock-rzp-sub">Confirming the demo payment of ' + esc(amountText) + '. Please keep this window open.</p>' +
        '<div class="mock-rzp-spinner" aria-hidden="true"></div>';
    }

    function failedHtml() {
      return '<h3 class="mock-rzp-title" id="mock-rzp-title">Payment not completed</h3>' +
        '<p class="mock-rzp-err" role="alert">' + esc(state.error || 'The demo payment could not be confirmed.') + '</p>' +
        '<div class="mock-rzp-actions">' +
        '<button type="button" class="btn mock-rzp-pay" data-act="retry">Try again</button>' +
        '<button type="button" class="mock-rzp-link" data-act="close">Cancel payment</button>' +
        '</div>';
    }

    function bodyHtml() {
      if (state.view === 'methods') return methodsHtml();
      if (state.view === 'card') return cardHtml();
      if (state.view === 'upi') return upiHtml();
      if (state.view === 'netbanking') return netbankingHtml();
      if (state.view === 'bank') return bankHtml();
      if (state.view === 'wallet') return optionsHtml('Wallets', 'Choose your wallet and enter the mobile number linked to it.', MOCK_WALLETS, 'wallet', state.wallet);
      if (state.view === 'paylater') return optionsHtml('Pay Later', 'Choose a Pay Later provider and enter your registered mobile number.', MOCK_PAYLATER, 'paylater', state.paylater);
      if (state.view === 'emi') return optionsHtml('EMI', 'Choose an EMI tenure for ' + amountText + '. Interest rates shown are indicative for the demo.', MOCK_EMI, 'emi', state.emi);
      if (state.view === 'processing') return processingHtml();
      return failedHtml();
    }

    function render() {
      overlay.innerHTML = '<div class="mock-rzp" role="dialog" aria-modal="true" aria-labelledby="mock-rzp-title">' +
        headerHtml() +
        '<div class="mock-rzp-body">' + bodyHtml() + '</div>' +
        '<div class="mock-rzp-foot"><span>Secured by <strong>Razorpay</strong> \u00B7 Demo</span><span>' + esc(amountText) + '</span></div>' +
        '</div>';
      var focusEl = overlay.querySelector('[data-autofocus]');
      if (focusEl) {
        try { focusEl.focus({ preventScroll: true }); } catch (e) { try { focusEl.focus(); } catch (e2) {} }
      }
    }

    function startPay() {
      if (state.busy) return;
      state.busy = true;
      state.error = '';
      state.view = 'processing';
      render();
      var verified = (CONFIGURED && !rzp.demo)
        ? verifyPayment(order.id, {
            razorpay_order_id: rzp.order_id,
            razorpay_payment_id: 'mock_' + Date.now(),
            razorpay_signature: 'mock_signature'
          })
        : Promise.resolve({ demo: true });
      verified.then(function () {
        state.busy = false;
        close(true);
        done(true);
      }, function (err) {
        state.busy = false;
        state.view = 'failed';
        state.error = (err && err.message) || 'The test payment could not be confirmed. Please retry from checkout or contact us.';
        render();
      });
    }

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        if (!state.busy) close(false);
        return;
      }
      var t = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
      if (!t || !overlay.contains(t)) return;
      var act = t.getAttribute('data-act');
      if (act === 'close') {
        if (!state.busy) close(false);
        return;
      }
      if (state.busy) return;
      if (act === 'back') { state.view = 'methods'; state.error = ''; render(); return; }
      if (act === 'pick') { state.view = t.getAttribute('data-method') || 'methods'; state.error = ''; render(); return; }
      if (act === 'app') { state.app = t.getAttribute('data-app') || ''; state.upiValue = ''; state.error = ''; render(); return; }
      if (act === 'opt') {
        var kind = t.getAttribute('data-opt-kind') || '';
        var opt = t.getAttribute('data-opt') || '';
        if (kind === 'wallet') state.wallet = opt;
        else if (kind === 'paylater') state.paylater = opt;
        else if (kind === 'emi') state.emi = opt;
        state.error = '';
        render();
        return;
      }
      if (act === 'back-bank') { state.view = 'netbanking'; state.error = ''; render(); return; }
      if (act === 'pay' || act === 'retry') { startPay(); return; }
    });

    overlay.addEventListener('input', function (e) {
      if (e.target && e.target.getAttribute && e.target.getAttribute('data-field') === 'phone') {
        state.phoneValue = String(e.target.value || '');
      }
      if (!state.error) return;
      state.error = '';
      var box = e.target && e.target.closest ? e.target.closest('.mock-rzp-body') : null;
      var err = box ? box.querySelector('.mock-rzp-err') : null;
      if (err && err.parentNode) err.parentNode.removeChild(err);
    });

    overlay.addEventListener('submit', function (e) {
      var form = e.target;
      if (!form || !form.getAttribute) return;
      var mode = form.getAttribute('data-mock-rzp-form');
      if (!mode) return;
      e.preventDefault();
      if (state.busy) return;
      if (mode === 'upi') {
        var app = appById(state.app);
        if (!app) { state.error = 'Choose a UPI app first.'; render(); return; }
        var input = overlay.querySelector('[data-field="upi"]');
        var raw = input ? String(input.value || '').trim() : '';
        state.upiValue = raw;
        if (app.kind === 'number') {
          var digits = raw.replace(/[\s-]/g, '').replace(/^(\+?91|0)/, '');
          if (!/^[6-9]\d{9}$/.test(digits)) {
            state.upiValue = digits;
            state.error = 'Enter a valid 10-digit mobile number linked to ' + app.label + '.';
            render();
            return;
          }
          state.upiValue = digits;
        } else if (!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(raw)) {
          state.error = 'Enter a valid UPI ID, like yourname@okhdfcbank.';
          render();
          return;
        }
        startPay();
        return;
      }
      if (mode === 'netbanking') {
        var sel = form.querySelector('[data-field="bank"]');
        var bank = sel ? String(sel.value || '') : '';
        if (!bank) {
          state.error = 'Select your bank to continue.';
          render();
          return;
        }
        state.bankSel = bank;
        state.bank = bank;
        state.view = 'bank';
        state.error = '';
        render();
        return;
      }
      if (mode === 'card') {
        var fCardNo = form.querySelector('[data-field="cardNo"]');
        var fCardExp = form.querySelector('[data-field="cardExp"]');
        var fCardCvv = form.querySelector('[data-field="cardCvv"]');
        var fCardName = form.querySelector('[data-field="cardName"]');
        var cardNoRaw = fCardNo ? String(fCardNo.value || '').trim() : '';
        var cardNoDigits = cardNoRaw.replace(/[\s-]/g, '');
        var cardExp = fCardExp ? String(fCardExp.value || '').trim() : '';
        var cardCvv = fCardCvv ? String(fCardCvv.value || '').trim() : '';
        var cardName = fCardName ? String(fCardName.value || '').trim() : '';
        state.cardNo = cardNoRaw;
        state.cardExp = cardExp;
        state.cardCvv = cardCvv;
        state.cardName = cardName;
        if (!/^\d{16}$/.test(cardNoDigits)) {
          state.error = 'Enter a valid 16-digit card number.';
          render();
          return;
        }
        var expMatch = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(cardExp);
        if (!expMatch) {
          state.error = 'Enter the expiry date as MM/YY.';
          render();
          return;
        }
        var expYear = 2000 + Number(expMatch[2]);
        var expMonth = Number(expMatch[1]);
        var nowDate = new Date();
        if (expYear < nowDate.getFullYear() || (expYear === nowDate.getFullYear() && expMonth < nowDate.getMonth() + 1)) {
          state.error = 'This card has expired. Check the expiry date.';
          render();
          return;
        }
        if (!/^\d{3,4}$/.test(cardCvv)) {
          state.error = 'Enter the 3 or 4 digit CVV.';
          render();
          return;
        }
        if (cardName.length < 2) {
          state.error = 'Enter the name printed on the card.';
          render();
          return;
        }
        state.error = '';
        startPay();
        return;
      }
      if (mode === 'account') {
        var fCustId = form.querySelector('[data-field="custId"]');
        var fCustPass = form.querySelector('[data-field="custPass"]');
        var custId = fCustId ? String(fCustId.value || '').trim() : '';
        var custPass = fCustPass ? String(fCustPass.value || '') : '';
        state.custId = custId;
        state.custPass = custPass;
        if (custId.length < 3) {
          state.error = 'Enter your ' + (state.bank || 'bank') + ' Customer ID / username.';
          render();
          return;
        }
        if (custPass.length < 4) {
          state.error = 'Enter your netbanking password.';
          render();
          return;
        }
        state.error = '';
        startPay();
        return;
      }
      if (mode === 'wallet' || mode === 'paylater' || mode === 'emi') {
        var phoneInput = form.querySelector('[data-field="phone"]');
        var phoneRaw = phoneInput ? String(phoneInput.value || '').trim() : '';
        state.phoneValue = phoneRaw;
        if (mode === 'emi') {
          if (!state.emi) {
            state.error = 'Choose an EMI tenure to continue.';
            render();
            return;
          }
          state.error = '';
          startPay();
          return;
        }
        if (mode === 'wallet' && !state.wallet) {
          state.error = 'Choose a wallet to continue.';
          render();
          return;
        }
        if (mode === 'paylater' && !state.paylater) {
          state.error = 'Choose a Pay Later provider to continue.';
          render();
          return;
        }
        var phoneDigits = phoneRaw.replace(/[\s-]/g, '').replace(/^(\+?91|0)/, '');
        if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
          state.error = 'Enter a valid 10-digit mobile number linked to ' + (mode === 'wallet' ? state.wallet : state.paylater) + '.';
          render();
          return;
        }
        state.phoneValue = phoneDigits;
        state.error = '';
        startPay();
      }
    });

    render();
    document.body.appendChild(overlay);
    document.documentElement.classList.add('mock-rzp-open');
    document.addEventListener('keydown', onKey, true);
    var first = overlay.querySelector('.mock-rzp-method') || overlay.querySelector('.mock-rzp-close');
    if (first) { try { first.focus({ preventScroll: true }); } catch (e) { try { first.focus(); } catch (e2) {} } }
  }

  function openRazorpay(rzp, order, contact, done) {
    if (rzp.mock) {
      openMockRazorpay(rzp, order, contact, done);
      return;
    }
    loadRazorpay().then(function () {
      var options = {
        key: rzp.key_id,
        amount: rzp.amount,
        currency: rzp.currency || 'INR',
        name: rzp.name || 'Kashmir Emporium',
        description: rzp.description || ('Order ' + (order.order_no || '')),
        order_id: rzp.order_id,
        prefill: { name: contact.name || '', email: contact.email || '', contact: contact.phone || '' },
        notes: { order_no: order.order_no || '' },
        theme: { color: '#4A3428' },
        handler: function (resp) {
          verifyPayment(order.id, {
            razorpay_order_id: (resp && resp.razorpay_order_id) || rzp.order_id,
            razorpay_payment_id: (resp && resp.razorpay_payment_id) || '',
            razorpay_signature: (resp && resp.razorpay_signature) || ''
          }).then(
            function () { done(true); },
            function (err) { done(false, (err && err.message) || 'We could not confirm your payment. Please contact the store with your order number.'); }
          );
        },
        modal: {
          ondismiss: function () {
            done(false, 'Payment was not completed. You can retry from checkout or contact us with your order number and email.');
          }
        }
      };
      if (rzp.method === 'upi') {
        options.display = {
          blocks: {
            upi: {
              name: 'Pay via UPI',
              instruments: [{ method: 'upi' }]
            }
          },
          sequence: ['block.upi'],
          preferences: { show_default_blocks: false }
        };
      } else if (rzp.method === 'card') {
        options.display = {
          blocks: {
            card: {
              name: 'Pay by card',
              instruments: [{ method: 'card' }]
            }
          },
          sequence: ['block.card'],
          preferences: { show_default_blocks: false }
        };
      }
      try {
        var rz = new window.Razorpay(options);
        if (rz && typeof rz.on === 'function') {
          rz.on('payment.failed', function (resp) {
            done(false, (resp && resp.error && resp.error.description) || 'The payment failed. Please retry from checkout or contact us.');
          });
        }
        rz.open();
      } catch (e) {
        done(false, 'The Razorpay window could not open. Please retry from checkout or contact us.');
      }
    }, function () {
      done(false, 'The Razorpay checkout could not load. Please retry from checkout or contact us.');
    });
  }

  function checkoutSuccessHtml(payload) {
    var order = payload.order || {};
    var instructions = payload.instructions || null;
    var warning = payload.warning || '';
    var paid = order.payment_status === 'paid';
    var html = '';
    html += '<div class="order-result-banner' + (paid ? ' is-paid' : '') + '"><h3>Order ' + esc(order.order_no || '') + ' placed</h3><p>' +
      (paid ? 'Payment received. Your order is confirmed.' : 'We have received your order.') + '</p></div>';
    html += '<div class="order-summary">';
    html += summaryCard('Order number', esc(order.order_no || ''));
    html += summaryCard('Total', esc(money(order.total)));
    html += summaryCard('Payment', esc((PAYMENT_LABELS[order.payment_method] || order.payment_method || '') + ' \u00B7 ' + (PAY_STATUS_LABELS[order.payment_status] || order.payment_status || '')));
    html += '</div>';
    if (!paid && instructions) html += instructionsHtml(instructions);
    if (warning && !instructions) html += '<p class="order-warning" role="alert">' + esc(warning) + '</p>';
    if (payload.razorpay && !paid) html += '<p class="order-hint">Complete your payment in the secure Razorpay window. If the window did not open, you can retry from checkout or contact us.</p>';
    html += '<p class="order-hint">Need help with this order? <a href="' + BASE + '/contact">Contact us</a> with order number <strong>' + esc(order.order_no || '') + '</strong> and your email address.</p>';
    html += '<div class="order-result-actions"><a class="btn btn--outline" href="' + BASE + '/orders">View your orders</a><a class="text-link" href="' + BASE + '/order">Track this order</a></div>';
    return html;
  }

  function persistLastOrder(payload) {
    try {
      if (!payload || !payload.order) return;
      var saved = {
        order: payload.order,
        items: payload.items || [],
        payment: payload.payment || null,
        instructions: payload.instructions || null,
        warning: payload.warning || '',
        saved_at: Date.now()
      };
      localStorage.setItem('ke_last_order', JSON.stringify(saved));
    } catch (e) {}
  }

  function readLastOrder() {
    try {
      var raw = localStorage.getItem('ke_last_order');
      if (!raw) return null;
      var saved = JSON.parse(raw);
      return saved && saved.order ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function demoOrderTotal(items, cart) {
    var lookup = {};
    ((cart && cart.items) || []).forEach(function (it) {
      if (it && it.piece) lookup[it.piece.id] = it.piece;
    });
    var total = 0;
    items.forEach(function (it) {
      var piece = lookup[it.product_id] || null;
      total += (piece ? Number(piece.price) || 0 : 0) * (Number(it.qty) || 1);
    });
    return total;
  }

  function nextDemoOrderNo() {
    var n = 0;
    try { n = Number(localStorage.getItem('ke_demo_order_seq') || '0') || 0; } catch (e) {}
    n = n >= 9999 ? 1 : n + 1;
    try { localStorage.setItem('ke_demo_order_seq', String(n)); } catch (e) {}
    return 'KE-D-' + ('000' + n).slice(-4);
  }

  function demoOrderPayload(method, items, cart, contact) {
    var total = demoOrderTotal(items, cart);
    var orderNo = nextDemoOrderNo();
    var order = {
      id: 'demo-' + Date.now(),
      order_no: orderNo,
      total: total,
      status: 'placed',
      payment_method: method,
      payment_status: 'pending',
      created_at: new Date().toISOString(),
      customer: { name: contact.name || '', email: contact.email || '', phone: contact.phone || '' }
    };
    var payload = { order: order, instructions: null, warning: '' };
    if (ONLINE_PAYMENT_METHODS.indexOf(method) >= 0) {
      payload.razorpay = {
        mock: true,
        demo: true,
        order_id: 'demo_order_' + Date.now(),
        amount: Math.round(total * 100),
        currency: 'INR',
        name: 'Kashmir Emporium',
        description: 'Order ' + orderNo,
        method: method
      };
    }
    return payload;
  }

  async function checkoutSubmit(form, cart, setStatus, setPlaced) {
    if (setStatus) setStatus('');
    var resultEl = form.querySelector('[data-ke-checkout-result]');
    if (resultEl) {
      resultEl.className = 'order-result-slot';
      resultEl.innerHTML = '';
    }
    var fd = new FormData(form);
    var first = String(fd.get('first_name') || '').trim();
    var last = String(fd.get('last_name') || '').trim();
    var fullName = (first + ' ' + last).trim() || String(fd.get('name') || '').trim();
    var contact = {
      name: fullName,
      email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      door: String(fd.get('door') || '').trim(),
      address: String(fd.get('address') || '').trim(),
      city: String(fd.get('city') || '').trim(),
      state: String(fd.get('state') || '').trim(),
      pincode: String(fd.get('pincode') || '').trim(),
      notes: String(fd.get('notes') || '').trim()
    };
    var checked = form.querySelector('input[name="payment_method"]:checked');
    var method = checked ? checked.value : '';
    var couponCode = String(fd.get('coupon_code') || '').trim().toUpperCase();
    if (!method) {
      if (state.settings && state.settings.payment_methods) {
        if (setStatus) setStatus('Online ordering is not available right now. Call or WhatsApp ' + CONTACT.phone + ' to place your order.');
      } else {
        if (setStatus) setStatus('Payment options are still loading. Please try again in a moment.');
      }
      return;
    }
    var items = (cart.items || []).map(function (item) {
      return { product_id: item.piece.id, variant: item.variant || '', qty: item.qty };
    });
    if (!items.length) {
      if (setStatus) setStatus('Your bag is empty. Add a piece before placing an order.');
      return;
    }
    var human = CONFIGURED ? takeTurnstileToken('checkout') : { ok: true, token: '' };
    if (!human.ok) {
      if (setStatus) setStatus(TURNSTILE_REQUIRED_MESSAGE);
      return;
    }
    var btn = form.querySelector('button[type="submit"]');
    var label = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Placing order\u2026'; }
    try {
      var payload;
      if (CONFIGURED) {
        var orderBody = Object.assign({ items: items, payment_method: method }, contact);
        if (couponCode) orderBody.coupon_code = couponCode;
        if (human.token) orderBody.turnstile_token = human.token;
        var activeCartToken = readCartToken();
        if (activeCartToken) orderBody.cart_token = activeCartToken;
        payload = await customerRequest('/orders', { method: 'POST', body: orderBody });
      } else {
        payload = demoOrderPayload(method, items, cart, contact);
        if (couponCode && payload.order) {
          payload.order.coupon_code = couponCode;
        }
      }
      persistLastOrder(payload);
      if (cart.clear) cart.clear();
      if (setPlaced) setPlaced(true);
      if (resultEl) {
        resultEl.className = 'order-result is-visible';
        var render = function (p) {
          persistLastOrder(p);
          resultEl.innerHTML = checkoutSuccessHtml(p);
        };
        render(payload);
        if (payload.razorpay) {
          openRazorpay(payload.razorpay, payload.order, contact, function (ok, warnMessage) {
            if (ok) {
              payload.order = Object.assign({}, payload.order, { payment_status: 'paid', status: payload.order.status === 'placed' ? 'confirmed' : payload.order.status });
              payload.instructions = null;
              payload.razorpay = null;
              delete payload.warning;
              render(payload);
            } else if (warnMessage) {
              payload.warning = warnMessage;
              render(payload);
            }
          });
        }
        try { resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
      }
      if (btn) { btn.disabled = true; btn.textContent = 'Order placed'; }
    } catch (err) {
      if (btn) { btn.disabled = false; btn.textContent = label || 'Place order'; }
      if (setStatus) setStatus(err && err.message ? err.message : 'We could not place your order. Please try again or call the counter.');
    } finally {
      resetTurnstile('checkout');
    }
  }

  async function handleContact(form) {
    var statusEl = form.querySelector('[data-contact-status]') || document.querySelector('[data-contact-status]');
    var fd = new FormData(form);
    var name = String(fd.get('name') || '').trim();
    var reach = String(fd.get('reach') || '').trim();
    var message = String(fd.get('message') || '').trim();

    function show(text, ok) {
      if (!statusEl) return;
      statusEl.hidden = false;
      statusEl.textContent = text;
      statusEl.classList.toggle('is-error', !ok);
      statusEl.classList.toggle('is-ok', !!ok);
    }

    if (!name || !reach || !message) {
      show('Please fill in your name, contact and message.', false);
      return;
    }
    if (!CONFIGURED) {
      show('Online messages are not connected yet. Please call or WhatsApp ' + CONTACT.phone + ' or email ' + CONTACT.email + '.', false);
      return;
    }
    var human = takeTurnstileToken('contact');
    if (!human.ok) {
      show(TURNSTILE_REQUIRED_MESSAGE, false);
      return;
    }
    var body = { name: name, message: message };
    if (reach.indexOf('@') !== -1) body.email = reach;
    else body.phone = reach;
    if (human.token) body.turnstile_token = human.token;
    var btn = form.querySelector('button[type="submit"]');
    var label = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Sending\u2026'; }
    try {
      var data = await request('/contact', { method: 'POST', body: body });
      show((data && data.message) || 'Thank you \u2014 we will get back to you shortly.', true);
      try { form.reset(); } catch (e) {}
    } catch (err) {
      show(err && err.message ? err.message : 'Your message could not be sent. Please call or WhatsApp ' + CONTACT.phone + '.', false);
    } finally {
      resetTurnstile('contact');
      if (btn) { btn.disabled = false; btn.textContent = label || 'Send message'; }
    }
  }

  function handleLetter(form) {
    var input = form.querySelector('input[type="email"]');
    var note = form.parentNode ? form.parentNode.querySelector('[data-letter-note]') : null;
    if (!note) note = document.querySelector('[data-letter-note]');
    if (input && !input.checkValidity()) {
      input.reportValidity();
      return;
    }
    if (!input || !input.value.trim()) return;
    if (note) {
      note.textContent = 'Thank you. The monthly letter is not automated yet \u2014 follow @kashmir_emporium_chennai on Instagram or WhatsApp ' + CONTACT.phone + ' for new arrivals.';
      note.classList.add('is-done');
    }
    try { form.reset(); } catch (e) {}
  }

  var enhanceQueued = false;

  function enhance() {
    ensureTurnstileWidgets();
    var boxes = document.querySelectorAll('[data-ke-payment]');
    if (!boxes.length) return;
    var version = CONFIGURED ? (state.version + ':' + (state.settings ? 's' : '-')) : 'off';
    for (var i = 0; i < boxes.length; i += 1) {
      var box = boxes[i];
      if (box.getAttribute('data-ke-rendered') === version) continue;
      renderPaymentBox(box);
      box.setAttribute('data-ke-rendered', version);
    }
  }

  function scheduleEnhance() {
    if (enhanceQueued) return;
    enhanceQueued = true;
    var raf = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };
    raf(function () {
      enhanceQueued = false;
      enhance();
    });
  }

  function boot() {
    document.addEventListener('submit', function (e) {
      var form = e.target;
      if (!form || !form.matches) return;
      if (form.matches('[data-order-form]')) {
        e.preventDefault();
        handleLookup(form);
      } else if (form.matches('[data-contact-form]')) {
        e.preventDefault();
        handleContact(form);
      } else if (form.matches('[data-letter-form]')) {
        e.preventDefault();
        handleLetter(form);
      }
    });
    document.addEventListener('click', function (e) {
      var menu = document.querySelector('details.category-menu[open]');
      if (!menu) return;
      var link = e.target && e.target.closest ? e.target.closest('a') : null;
      if (menu.contains(e.target) && !link) return;
      menu.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var menu = document.querySelector('details.category-menu[open]');
      if (menu) menu.open = false;
    });
    if (window.MutationObserver && document.body) {
      new MutationObserver(scheduleEnhance).observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener('ke:data', scheduleEnhance);
    window.addEventListener('ke:catalog', scheduleEnhance);
    enhance();
  }

  window.KEAPI = {
    configured: CONFIGURED,
    api: request,
    customerApi: customerRequest,
    hydrate: hydrate,
    state: state,
    pageHtml: pageHtml,
    checkoutSubmit: checkoutSubmit,
    checkoutSuccessHtml: checkoutSuccessHtml,
    readLastOrder: readLastOrder,
    takeTurnstileToken: takeTurnstileToken,
    resetTurnstile: resetTurnstile,
    fetchAdmin: fetchAdmin,
    gateAdmin: gateAdmin,
    adminLogin: adminLogin,
    adminLogout: adminLogout,
    getAdminSession: readSession,
    onAdminSession: onAdminSession,
    getCustomerSession: readCustomerSession,
    onCustomerSession: onCustomerSession,
    hydrateCustomerSession: hydrateCustomerSession,
    customerLogin: customerLogin,
    customerRegister: customerRegister,
    customerLogout: customerLogout,
    customerForgotPassword: customerForgotPassword,
    customerResendVerification: customerResendVerification,
    customerResetPassword: customerResetPassword,
    customerUpdateMe: customerUpdateMe,
    customerChangePassword: customerChangePassword,
    wishlistLoad: wishlistLoad,
    wishlistAdd: wishlistAdd,
    wishlistRemove: wishlistRemove,
    addressesLoad: addressesLoad,
    addressCreate: addressCreate,
    addressUpdate: addressUpdate,
    addressRemove: addressRemove,
    validateCoupon: validateCoupon,
    ordersLoad: ordersLoad,
    orderGet: orderGet,
    orderCancel: orderCancel,
    returnsLoad: returnsLoad,
    returnCreate: returnCreate,
    returnGet: returnGet,
    getCartToken: readCartToken,
    ensureCartToken: ensureCartToken,
    rotateCartToken: rotateCartToken,
    cartLoad: cartLoad,
    cartAdd: cartAdd,
    cartUpdate: cartUpdate,
    cartRemove: cartRemove,
    cartClear: cartClear,
    cartClearGuest: cartClearGuest
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrate);
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    hydrate();
    boot();
  }
})();
