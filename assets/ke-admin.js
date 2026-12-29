(function () {
  'use strict';

  const SESSION_KEY = 'ke_admin_session';
  const root = document.getElementById('admin-root');
  const modalRoot = document.getElementById('modal-root');
  const toastRoot = document.getElementById('toast-root');

  const ICONS = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    orders: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    products: '<path d="M20 7l-8-4-8 4v10l8 4 8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
    inventory: '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
    coupons: '<path d="M3 9a2 2 0 0 0 0 6v3a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a2 2 0 0 1 0-6V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v3z"/><path d="M13 6v2M13 11v2M13 16v2"/>',
    reviews: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    returns: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    repairs: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.8 2.8-2.9-2.9 2.7-2.9z"/>',
    contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    payments: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    settings: '<path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h7M15 18h5"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="13" cy="18" r="2"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/>',
    external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    trash: '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    truck: '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    arrowLeft: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
  };

  const PAYMENT_LABELS = {
    cod: 'Cash on delivery',
    upi: 'UPI',
    card: 'Card',
    razorpay: 'Razorpay',
    bank_transfer: 'Bank transfer',
    manual: 'Manual'
  };
  const STATUS_LABELS = {
    placed: 'Placed',
    confirmed: 'Confirmed',
    packed: 'Packed',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    returned: 'Returned',
    pending: 'Pending',
    pending_verification: 'Pending verification',
    created: 'Created',
    authorized: 'Authorised',
    captured: 'Captured',
    verified: 'Verified',
    paid: 'Paid',
    failed: 'Failed',
    refunded: 'Refunded',
    partially_refunded: 'Partially refunded',
    requested: 'Requested',
    approved: 'Approved',
    rejected: 'Rejected',
    received: 'Received',
    reviewing: 'Reviewing',
    quoted: 'Quoted',
    in_progress: 'In progress',
    completed: 'Completed',
    declined: 'Declined',
    new: 'New',
    read: 'Read',
    replied: 'Replied',
    spam: 'Spam',
    closed: 'Closed',
    ready: 'Ready',
    picked_up: 'Picked up',
    in_transit: 'In transit',
    out_for_delivery: 'Out for delivery',
    rto: 'RTO',
    lost: 'Lost',
    processed: 'Processed',
    draft: 'Draft',
    published: 'Published',
    archived: 'Archived',
    active: 'Active',
    converted: 'Converted',
    abandoned: 'Abandoned'
  };
  const TONES = {
    success: ['paid', 'verified', 'captured', 'approved', 'delivered', 'completed', 'processed', 'active', 'published', 'confirmed', 'replied', 'ready'],
    warn: ['pending', 'pending_verification', 'placed', 'requested', 'reviewing', 'quoted', 'new', 'read', 'packed', 'created', 'authorized', 'in_progress', 'picked_up', 'out_for_delivery', 'partially_refunded', 'rto', 'draft'],
    danger: ['failed', 'rejected', 'cancelled', 'declined', 'lost', 'spam', 'closed', 'abandoned'],
    info: ['shipped', 'in_transit', 'returned', 'refunded', 'received']
  };
  const ORDER_STATUSES = ['placed', 'confirmed', 'packed', 'shipped', 'delivered', 'returned', 'cancelled'];
  const SHIPMENT_STATUSES = ['pending', 'ready', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'rto', 'lost'];
  const RETURN_TRANSITIONS = {
    requested: ['approved', 'rejected', 'cancelled'],
    approved: ['received', 'rejected', 'cancelled'],
    received: ['refunded'],
    rejected: [],
    refunded: [],
    cancelled: []
  };
  const REPAIR_TRANSITIONS = {
    requested: ['reviewing', 'declined', 'cancelled'],
    reviewing: ['quoted', 'declined', 'cancelled'],
    quoted: ['approved', 'declined', 'cancelled'],
    approved: ['in_progress', 'cancelled'],
    in_progress: ['completed', 'cancelled'],
    completed: [],
    declined: [],
    cancelled: []
  };
  const NAV = [
    { label: 'Overview', items: [{ key: 'dashboard', label: 'Dashboard' }] },
    { label: 'Sell', items: [
      { key: 'orders', label: 'Orders' },
      { key: 'products', label: 'Products' },
      { key: 'inventory', label: 'Inventory' },
      { key: 'coupons', label: 'Coupons' }
    ] },
    { label: 'Customers', items: [
      { key: 'reviews', label: 'Reviews' },
      { key: 'returns', label: 'Returns' },
      { key: 'repairs', label: 'Repair requests' },
      { key: 'contact', label: 'Contact inbox' }
    ] },
    { label: 'Finance', items: [{ key: 'payments', label: 'Payments' }] },
    { label: 'Admin', items: [
      { key: 'users', label: 'Users' },
      { key: 'settings', label: 'Settings' }
    ] }
  ];
  const PAGE_META = {
    dashboard: ['Store overview', 'Revenue, orders and what needs your attention today.'],
    orders: ['Orders', 'Track every order from placement to delivery.'],
    products: ['Products', 'Edit the catalogue, prices, photos and variants.'],
    product: ['Product editor', 'Set the story, images and pricing for this piece.'],
    inventory: ['Inventory', 'Stock tracked per piece and variant.'],
    coupons: ['Coupons', 'Discount codes, limits and expiry windows.'],
    reviews: ['Reviews', 'Moderate customer reviews before they go live.'],
    returns: ['Returns', 'Review return requests and record refunds.'],
    repairs: ['Repair requests', 'Follow care and repair requests through the workshop.'],
    contact: ['Contact inbox', 'Messages sent from the storefront contact form.'],
    payments: ['Payments', 'Verify bank transfers, fail payments and issue refunds.'],
    users: ['Users', 'Customer and admin accounts.'],
    settings: ['Settings', 'Store profile, shipping and payment methods.']
  };

  const state = {
    booting: true,
    me: null,
    session: null,
    route: { name: 'dashboard', id: null, query: new URLSearchParams() },
    loading: {},
    errors: {},
    data: {},
    productForm: null,
    modal: null,
    navOpen: false,
    authError: '',
    turnstileToken: '',
    turnstileWidget: null,
    filters: {
      dashboard: { from: '', to: '' },
      orders: { q: '', status: '', payment_status: '', payment_method: '', from: '', to: '', offset: 0 },
      products: { q: '', category: '' },
      inventory: { q: '', low_stock: '', out_of_stock: '' },
      coupons: { q: '' },
      reviews: { q: '', status: '' },
      returns: { q: '', status: '' },
      repairs: { q: '', status: '', craft: '' },
      contact: { status: '' },
      payments: { status: '', provider: '' },
      users: { q: '', role: '', is_active: '' }
    }
  };

  function icon(name, size) {
    const s = size || 18;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function escAttr(value) { return esc(value); }
  function safeImage(src) {
    const s = String(src == null ? '' : src).trim();
    if (!s) return '';
    if (/^https?:\/\//i.test(s) || s.indexOf('/') === 0 || /^data:image\//i.test(s)) return s;
    if (/^[a-z0-9._-]+(\/[a-z0-9._-]+)+$/i.test(s)) return '/theexstudio001-yra.github.io/' + s.replace(/^\/+/, '');
    return '';
  }
  function safeHref(url) {
    const s = String(url == null ? '' : url).trim();
    if (/^https?:\/\//i.test(s) || /^mailto:/i.test(s) || /^tel:/i.test(s) || s.indexOf('/') === 0) return s;
    return '';
  }
  function money(value) {
    const n = Number(value);
    if (value === null || value === undefined || value === '' || !Number.isFinite(n)) return '—';
    return '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  }
  function fmtDate(value) {
    if (!value) return '—';
    const d = new Date(value);
    if (isNaN(d.getTime())) return String(value);
    return d.toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
  function fmtDay(value) {
    if (!value) return '—';
    const d = new Date(value);
    if (isNaN(d.getTime())) return String(value);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  function fmtShort(value) {
    if (!value) return '—';
    const d = new Date(value);
    if (isNaN(d.getTime())) return String(value);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  }
  function humanize(value) {
    const s = String(value == null ? '' : value).replace(/_/g, ' ').trim();
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : '—';
  }
  function labelFor(value) {
    const key = String(value == null ? '' : value).toLowerCase();
    return STATUS_LABELS[key] || humanize(value);
  }
  function statusTone(status) {
    const key = String(status == null ? '' : status).toLowerCase();
    if (TONES.success.indexOf(key) !== -1) return 'success';
    if (TONES.danger.indexOf(key) !== -1) return 'danger';
    if (TONES.info.indexOf(key) !== -1) return 'info';
    if (TONES.warn.indexOf(key) !== -1) return 'warn';
    return 'muted';
  }
  function pill(status, customLabel) {
    if (!status) return '<span class="pill muted">—</span>';
    return '<span class="pill ' + statusTone(status) + '">' + esc(customLabel || labelFor(status)) + '</span>';
  }
  function paymentLabel(method) {
    const key = String(method == null ? '' : method).toLowerCase();
    return PAYMENT_LABELS[key] || humanize(method);
  }
  function toLocalInput(value) {
    if (!value) return '';
    const d = new Date(value);
    if (isNaN(d.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function isoDate(d) {
    const pad = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function todayInput() { return isoDate(new Date()); }
  function numOrDash(value) {
    const n = Number(value);
    return Number.isFinite(n) ? n.toLocaleString('en-IN') : '0';
  }
  function errMessage(err) {
    if (!err) return 'Something went wrong.';
    return err.message || 'Something went wrong. Please try again.';
  }

  function loadingBlock(text) {
    return '<div class="loading-block"><span class="spinner"></span><span>' + esc(text || 'Loading…') + '</span></div>';
  }
  function emptyBlock(title, text, action) {
    return '<div class="empty"><div class="icon-ring">' + icon('info', 20) + '</div><h3>' + esc(title) + '</h3><p>' + esc(text || '') + '</p>' + (action || '') + '</div>';
  }
  function errorBanner(text) {
    return '<div class="banner error">' + icon('alert', 17) + '<div class="grow">' + esc(text) + '</div></div>';
  }
  function options(list, selected) {
    return list.map(function (o) {
      const value = Array.isArray(o) ? o[0] : o;
      const label = Array.isArray(o) ? o[1] : labelFor(o);
      return '<option value="' + escAttr(value) + '"' + (String(value) === String(selected == null ? '' : selected) ? ' selected' : '') + '>' + esc(label) + '</option>';
    }).join('');
  }
  function field(label, control, hint, cls) {
    return '<div class="field' + (cls ? ' ' + cls : '') + '"><label>' + esc(label) + '</label>' + control + (hint ? '<span class="hint">' + esc(hint) + '</span>' : '') + '</div>';
  }
  function thumb(src, alt, cls) {
    const s = safeImage(src);
    return '<div class="thumb' + (cls ? ' ' + cls : '') + '">' + (s ? '<img src="' + escAttr(s) + '" alt="' + escAttr(alt || '') + '" loading="lazy">' : icon('image', 18)) + '</div>';
  }
  function kv(label, value, cls) {
    return '<div class="kv' + (cls ? ' ' + cls : '') + '"><div class="k">' + esc(label) + '</div><div class="v">' + (value == null || value === '' ? '—' : value) + '</div></div>';
  }
  function bannerBox(kind, text, action) {
    return '<div class="banner ' + kind + '">' + icon(kind === 'error' || kind === 'warn' ? 'alert' : 'info', 17) + '<div class="grow">' + text + '</div>' + (action || '') + '</div>';
  }

  function readSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      return s && s.access_token ? s : null;
    } catch (e) { return null; }
  }
  function writeSession(session) {
    try {
      if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
    state.session = session;
  }
  function clearSession() {
    writeSession(null);
    state.me = null;
  }

  function apiBase() {
    const cfg = window.KE_CONFIG || {};
    return String(cfg.apiUrl || '').replace(/\/+$/, '');
  }
  function makeError(message, status, code, details) {
    const e = new Error(message);
    e.status = status || 0;
    e.code = code || 'error';
    e.details = details;
    return e;
  }
  async function rawFetch(path, opts) {
    const o = opts || {};
    const cfg = window.KE_CONFIG || {};
    const base = apiBase();
    if (!base) throw makeError('API is not configured.', 0, 'not_configured');
    const url = new URL(base + (String(path).charAt(0) === '/' ? path : '/' + path));
    if (o.query) Object.keys(o.query).forEach(function (k) {
      const v = o.query[k];
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
    });
    const headers = { Accept: 'application/json' };
    if (cfg.anonKey) headers.apikey = cfg.anonKey;
    if (o.body !== undefined) headers['Content-Type'] = 'application/json';
    if (o.auth !== false && state.session && state.session.access_token) headers.Authorization = 'Bearer ' + state.session.access_token;
    let res;
    try {
      res = await fetch(url.toString(), {
        method: o.method || 'GET',
        headers: headers,
        body: o.body === undefined ? undefined : JSON.stringify(o.body)
      });
    } catch (e) {
      throw makeError('Could not reach the API. Check your connection and try again.', 0, 'network_error');
    }
    const text = await res.text();
    let data = null;
    if (text) { try { data = JSON.parse(text); } catch (e) { data = { error: text.slice(0, 300) }; } }
    if (!res.ok) {
      const msg = data && (typeof data.error === 'string' ? data.error : data.message) ? (data.error || data.message) : 'Request failed (' + res.status + ').';
      throw makeError(msg, res.status, (data && data.code) || 'error', data && data.details);
    }
    return data;
  }
  async function refreshSession() {
    const current = state.session;
    if (!current || !current.refresh_token) return null;
    try {
      const data = await rawFetch('/auth/refresh', { method: 'POST', body: { refresh_token: current.refresh_token }, auth: false });
      const sess = data && data.session;
      if (!sess || !sess.access_token) return null;
      const next = {
        access_token: sess.access_token,
        refresh_token: sess.refresh_token || current.refresh_token,
        expires_at: sess.expires_at || 0,
        email: (data.user && data.user.email) || current.email || ''
      };
      writeSession(next);
      return next;
    } catch (e) { return null; }
  }
  function expireSession(message) {
    clearSession();
    state.authError = message || '';
    state.modal = null;
    render();
  }
  async function api(path, opts) {
    const o = opts || {};
    try {
      return await rawFetch(path, o);
    } catch (err) {
      if (err.status === 401 && o.auth !== false && !o.noRetry) {
        const next = await refreshSession();
        if (next) {
          try {
            return await rawFetch(path, Object.assign({}, o, { noRetry: true }));
          } catch (err2) {
            if (err2.status === 401) expireSession('Your session has expired. Please sign in again.');
            throw err2;
          }
        }
        expireSession('Your session has expired. Please sign in again.');
        throw err;
      }
      throw err;
    }
  }
  function toast(message, kind) {
    if (!toastRoot) return;
    const el = document.createElement('div');
    el.className = 'toast' + (kind ? ' ' + kind : '');
    el.textContent = message;
    toastRoot.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 4200);
  }

  function parseRoute() {
    let raw = (location.hash || '').replace(/^#\/?/, '');
    if (!raw) raw = 'dashboard';
    const qIndex = raw.indexOf('?');
    const pathPart = qIndex === -1 ? raw : raw.slice(0, qIndex);
    const query = new URLSearchParams(qIndex === -1 ? '' : raw.slice(qIndex + 1));
    const parts = pathPart.split('/').filter(Boolean);
    let name = parts[0] || 'dashboard';
    let id = parts[1] ? decodeURIComponent(parts[1]) : null;
    if (name === 'product') { name = 'product'; id = id || 'new'; }
    return { name: name, id: id, query: query };
  }
  function navKey() {
    return state.route.name === 'product' ? 'products' : state.route.name;
  }

  function renderLogin() {
    if (modalRoot) modalRoot.innerHTML = '';
    document.body.classList.remove('modal-open');
    state.turnstileToken = '';
    state.turnstileWidget = null;
    const turnstileKey = (window.KE_CONFIG && (window.KE_CONFIG.turnstileSiteKey || window.KE_CONFIG.turnstileKey)) || '';
    root.innerHTML =
      '<div class="login-page">' +
        '<section class="login-art">' +
          '<div class="login-brand"><span class="mark">KE</span><span>Kashmir Emporium</span></div>' +
          '<div class="login-copy">' +
            '<div class="login-kicker">Store administration</div>' +
            '<h1>The counter, behind the scenes.</h1>' +
            '<p>Orders, products, inventory and customer care for the Chennai store — all in one quiet place.</p>' +
          '</div>' +
          '<ul class="login-points"><li>Orders &amp; shipments</li><li>Products &amp; stock</li><li>Payments &amp; refunds</li><li>Repairs &amp; returns</li></ul>' +
        '</section>' +
        '<section class="login-panel">' +
          '<form class="login-card" data-form="login" novalidate>' +
            '<h2>Welcome back</h2>' +
            '<p class="sub">Sign in with your store admin account.</p>' +
            (state.authError ? '<div class="banner error login-error">' + icon('alert', 16) + '<div class="grow">' + esc(state.authError) + '</div></div>' : '') +
            '<div class="field"><label for="login-email">Email address</label><input class="input" id="login-email" name="email" type="email" autocomplete="username" placeholder="you@kashmiremporium.in" required></div>' +
            '<div class="field" style="margin-top:14px"><label for="login-password">Password</label><input class="input" id="login-password" name="password" type="password" autocomplete="current-password" placeholder="Your password" required></div>' +
            (turnstileKey ? '<div id="admin-turnstile" style="margin-top:14px"></div>' : '') +
            '<button class="btn primary" type="submit" style="margin-top:20px">Sign in ' + icon('arrowLeft', 15) + '</button>' +
            '<div class="login-foot"><a class="text-link" href="/theexstudio001-yra.github.io/" target="_blank" rel="noopener">Open storefront</a><span>Admin area · noindex</span></div>' +
          '</form>' +
        '</section>' +
      '</div>';
    if (turnstileKey) initTurnstile(turnstileKey);
  }
  function initTurnstile(siteKey) {
    const el = document.getElementById('admin-turnstile');
    if (!el) return;
    const renderWidget = function () {
      if (!window.turnstile || state.turnstileWidget) return;
      const target = document.getElementById('admin-turnstile');
      if (!target) return;
      try {
        state.turnstileWidget = window.turnstile.render(target, {
          sitekey: siteKey,
          action: 'login',
          callback: function (token) { state.turnstileToken = token || ''; },
          'expired-callback': function () { state.turnstileToken = ''; },
          'error-callback': function () { state.turnstileToken = ''; }
        });
      } catch (e) {}
    };
    if (window.turnstile) { renderWidget(); return; }
    let s = document.querySelector('script[data-ke-turnstile]');
    if (!s) {
      s = document.createElement('script');
      s.dataset.keTurnstile = '1';
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.onload = renderWidget;
      document.head.appendChild(s);
    } else {
      s.addEventListener('load', renderWidget);
    }
  }

  function pageTitle() {
    if (state.route.name === 'product') {
      return state.route.id === 'new' ? ['Add a new piece', 'Create a product in the live catalogue.'] : ['Edit piece', 'Update this product in the live catalogue.'];
    }
    return PAGE_META[state.route.name] || ['Admin', 'Kashmir Emporium'];
  }
  function renderShell(content) {
    const active = navKey();
    const meta = state.route.name === 'product' ? (state.route.id === 'new' ? PAGE_META.product : PAGE_META.product) : (PAGE_META[state.route.name] || PAGE_META.dashboard);
    const title = state.route.name === 'product' ? (state.route.id === 'new' ? 'Add a new piece' : 'Edit piece') : meta[0];
    const sub = state.route.name === 'product' ? 'Catalogue editor' : meta[1];
    const email = (state.me && state.me.user && state.me.user.email) || (state.session && state.session.email) || 'Admin';
    const name = (state.me && state.me.profile && state.me.profile.full_name) || email.split('@')[0];
    const role = state.me && state.me.is_superadmin ? 'Superadmin' : ((state.me && state.me.profile && state.me.profile.role) || 'Admin');
    const initials = String(name || 'A').trim().split(/\s+/).slice(0, 2).map(function (p) { return p.charAt(0).toUpperCase(); }).join('') || 'A';
    let navHtml = '';
    NAV.forEach(function (group) {
      navHtml += '<div class="nav-label">' + esc(group.label) + '</div>';
      group.items.forEach(function (item) {
        navHtml += '<a class="nav-link' + (active === item.key ? ' active' : '') + '" href="#/' + item.key + '">' + icon(item.key, 17) + '<span>' + esc(item.label) + '</span></a>';
      });
    });
    return '<div class="app">' +
      '<aside class="sidebar' + (state.navOpen ? ' open' : '') + '">' +
        '<a class="brand" href="#/dashboard"><span class="mark">KE</span><span><strong>Kashmir Emporium</strong><span>Store admin</span></span></a>' +
        '<nav>' + navHtml + '</nav>' +
        '<div class="sidebar-foot"><span>Signed in as ' + esc(email) + '</span><br><a href="/theexstudio001-yra.github.io/" target="_blank" rel="noopener">' + icon('external', 13) + ' View storefront</a></div>' +
      '</aside>' +
      '<div class="nav-scrim' + (state.navOpen ? ' open' : '') + '" data-act="close-nav"></div>' +
      '<div class="main">' +
        '<header class="topbar">' +
          '<button class="icon-btn menu-btn" type="button" data-act="toggle-nav" aria-label="Open navigation">' + icon('menu', 20) + '</button>' +
          '<div class="page-head"><h1>' + esc(title) + '</h1><p>' + esc(sub) + '</p></div>' +
          '<div class="top-actions">' +
            '<a class="btn ghost store-link" href="/theexstudio001-yra.github.io/" target="_blank" rel="noopener">' + icon('external', 15) + '<span>Storefront</span></a>' +
            '<button class="icon-btn" type="button" data-act="refresh" title="Refresh data" aria-label="Refresh data">' + icon('refresh', 17) + '</button>' +
            '<div class="user-chip"><span class="avatar">' + esc(initials) + '</span><span class="who"><strong>' + esc(name) + '</strong><span>' + esc(role) + '</span></span></div>' +
            '<button class="icon-btn" type="button" data-act="logout" title="Sign out" aria-label="Sign out">' + icon('logout', 18) + '</button>' +
          '</div>' +
        '</header>' +
        '<main class="content">' +
          (state.errors[state.route.name] ? errorBanner(state.errors[state.route.name]) : '') +
          '<div class="page">' + content + '</div>' +
        '</main>' +
      '</div>' +
    '</div>';
  }
  function render() {
    if (!root) return;
    if (state.booting) {
      root.innerHTML = '<div class="boot-screen"><div class="boot-mark">KE</div><p>Opening the admin counter…</p></div>';
      return;
    }
    if (!state.me) { renderLogin(); return; }
    root.innerHTML = renderShell(renderView());
    renderModal();
  }
  function renderView() {
    const n = state.route.name;
    if (n === 'dashboard') return renderDashboard();
    if (n === 'orders') return renderOrders();
    if (n === 'products') return renderProducts();
    if (n === 'product') return renderProductEditor();
    if (n === 'inventory') return renderInventory();
    if (n === 'coupons') return renderCoupons();
    if (n === 'reviews') return renderReviews();
    if (n === 'returns') return renderReturns();
    if (n === 'repairs') return renderRepairs();
    if (n === 'contact') return renderContact();
    if (n === 'payments') return renderPayments();
    if (n === 'users') return renderUsers();
    if (n === 'settings') return renderSettings();
    return '<div class="card">' + emptyBlock('Page not found', 'That admin screen does not exist.', '<a class="btn secondary" href="#/dashboard">Go to dashboard</a>') + '</div>';
  }

  function closeModal() {
    state.modal = null;
    renderModal();
  }
  function renderModal() {
    if (!modalRoot) return;
    const m = state.modal;
    if (!m) {
      modalRoot.innerHTML = '';
      document.body.classList.remove('modal-open');
      return;
    }
    document.body.classList.add('modal-open');
    let html = '';
    if (m.type === 'order') html = renderOrderModal(m);
    else if (m.type === 'inventory-edit') html = renderInventoryEditModal(m);
    else if (m.type === 'inventory-track') html = renderInventoryTrackModal(m);
    else if (m.type === 'coupon') html = renderCouponModal(m);
    else if (m.type === 'review') html = renderReviewModal(m);
    else if (m.type === 'return') html = renderReturnModal(m);
    else if (m.type === 'repair') html = renderRepairModal(m);
    else if (m.type === 'contact') html = renderContactModal(m);
    else if (m.type === 'payment') html = renderPaymentModal(m);
    else if (m.type === 'user') html = renderUserModal(m);
    modalRoot.innerHTML = html || modalShell('Details', '', '<div class="modal-body">' + emptyBlock('Nothing to show', 'This record is unavailable.') + '</div>', '', true);
  }
  function modalShell(title, subtitle, body, cls, plain) {
    return '<div class="modal-overlay" data-act="modal-overlay"><div class="modal ' + (cls || '') + '" role="dialog" aria-modal="true" aria-label="' + escAttr(title) + '">' +
      '<div class="modal-head"><div class="grow"><h2>' + esc(title) + '</h2>' + (subtitle ? '<p>' + esc(subtitle) + '</p>' : '') + '</div><button class="icon-btn" type="button" data-act="close-modal" aria-label="Close">' + icon('close', 19) + '</button></div>' +
      (plain ? body : '<div class="modal-body">' + body + '</div>') +
      '</div></div>';
  }
  function modalLoading(type, title, text) {
    state.modal = { type: type, loading: true, title: title };
    renderModal();
  }
  function modalError(type, title, message) {
    state.modal = { type: type, error: message, title: title };
    renderModal();
  }

  function selectControl(name, value, list, attrs) {
    return '<select class="select" name="' + escAttr(name) + '"' + (attrs ? ' ' + attrs : '') + '>' + options(list, value) + '</select>';
  }
  function filterForm(view, inner) {
    return '<form class="card filter-card" data-form="filters" data-view="' + escAttr(view) + '">' + inner + '</form>';
  }
  function pager(view, total, limit, offset, count) {
    const from = total ? offset + 1 : 0;
    const to = Math.min(offset + limit, total);
    return '<div class="pager"><span>Showing ' + from + '–' + to + ' of ' + numOrDash(total) + (count ? ' ' + esc(count) : '') + '</span><div class="pager-btns">' +
      '<button type="button" class="btn small secondary" data-act="page" data-view="' + escAttr(view) + '" data-offset="' + Math.max(0, offset - limit) + '"' + (offset <= 0 ? ' disabled' : '') + '>' + icon('chevronLeft', 14) + ' Previous</button>' +
      '<button type="button" class="btn small secondary" data-act="page" data-view="' + escAttr(view) + '" data-offset="' + (offset + limit) + '"' + (offset + limit >= total ? ' disabled' : '') + '>Next ' + icon('chevronRight', 14) + '</button>' +
      '</div></div>';
  }

  const LOADERS = {
    dashboard: loadDashboard,
    orders: loadOrders,
    products: loadProducts,
    inventory: loadInventory,
    coupons: loadCoupons,
    reviews: loadReviews,
    returns: loadReturns,
    repairs: loadRepairs,
    contact: loadContact,
    payments: loadPayments,
    users: loadUsers,
    settings: loadSettings
  };

  async function loadRoute(silent) {
    if (!state.me) return;
    const r = { name: state.route.name, id: state.route.id, query: state.route.query };
    const key = r.name;
    state.errors[key] = '';
    if (!silent) { state.loading[key] = true; render(); }
    try {
      if (r.name === 'product') await loadProductEditor(r);
      else if (LOADERS[r.name]) await LOADERS[r.name](r);
    } catch (err) {
      if (err && err.status === 401) return;
      if (state.route.name === r.name) state.errors[key] = errMessage(err);
    } finally {
      if (state.route.name === r.name) {
        state.loading[key] = false;
        render();
      }
    }
  }
  function onRoute() {
    state.route = parseRoute();
    state.navOpen = false;
    if (state.route.name === 'product') state.productForm = null;
    loadRoute();
  }

  /* Dashboard */
  async function loadDashboard() {
    const f = state.filters.dashboard;
    const query = { from: f.from || undefined, to: f.to || undefined };
    const results = await Promise.allSettled([
      api('/reports/overview', { query: query }),
      api('/reports/sales', { query: { from: query.from, to: query.to, group: 'day' } }),
      api('/reports/top-products', { query: { from: query.from, to: query.to, limit: 8 } }),
      api('/reports/low-stock', { query: {} }),
      api('/admin/system')
    ]);
    const pick = function (r) { return r.status === 'fulfilled' ? r.value : null; };
    if (results[0].status === 'rejected') throw results[0].reason;
    const top = pick(results[2]);
    const low = pick(results[3]);
    state.data.dashboard = {
      overview: pick(results[0]),
      sales: pick(results[1]),
      top: (top && top.products) || [],
      lowStock: (low && low.items) || [],
      system: pick(results[4])
    };
  }
  function renderDashboard() {
    const d = state.data.dashboard;
    if (!d) return state.loading.dashboard ? loadingBlock('Reading the store pulse…') : emptyBlock('No overview yet', 'Pull the latest numbers to get started.');
    const o = d.overview || {};
    const orders = o.orders || {};
    const revenue = o.revenue || {};
    const customers = o.customers || {};
    const moderation = o.moderation || {};
    const inventory = o.inventory || {};
    const byStatus = orders.by_status || {};
    const f = state.filters.dashboard;
    return '' +
      '<form class="card filter-card" data-form="filters" data-view="dashboard">' +
        field('From', '<input class="input" type="date" name="from" value="' + escAttr(f.from) + '">') +
        field('To', '<input class="input" type="date" name="to" value="' + escAttr(f.to) + '">') +
        '<button class="btn secondary" type="submit">' + icon('search', 15) + ' Apply</button>' +
        '<div class="range-btns">' +
          '<button class="btn small secondary" type="button" data-act="range" data-range="7">7 days</button>' +
          '<button class="btn small secondary" type="button" data-act="range" data-range="30">30 days</button>' +
          '<button class="btn small secondary" type="button" data-act="range" data-month="1">This month</button>' +
        '</div>' +
      '</form>' +
      '<div class="stats-grid">' +
        statCard('Gross revenue', money(revenue.gross), 'Excludes cancelled orders', 'payments') +
        statCard('Collected', money(revenue.collected), 'Paid orders in range', 'check') +
        statCard('Pending payments', money(revenue.pending), 'Awaiting payment or verification', 'info') +
        statCard('Orders', numOrDash(orders.total), numOrDash(orders.paid) + ' paid · ' + numOrDash(orders.cancelled) + ' cancelled', 'orders') +
      '</div>' +
      '<div class="dashboard-grid">' +
        '<div class="card">' +
          '<div class="card-head"><div><h3>Daily sales</h3><p>Gross vs collected, last plotted days of the selected range</p></div></div>' +
          '<div class="chart-wrap">' + renderSalesChart(d.sales) + '</div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><div><h3>Needs attention</h3><p>Moderation and stock counters</p></div></div>' +
          '<div class="card-body">' +
            '<div class="moderation-list">' +
              '<a class="moderation-tile" href="#/reviews"><span>Pending reviews</span><strong>' + numOrDash(moderation.pending_reviews) + '</strong></a>' +
              '<a class="moderation-tile" href="#/returns"><span>Open returns</span><strong>' + numOrDash(moderation.open_returns) + '</strong></a>' +
              '<a class="moderation-tile" href="#/contact"><span>New messages</span><strong>' + numOrDash(moderation.new_messages) + '</strong></a>' +
              '<a class="moderation-tile" href="#/inventory"><span>Out of stock</span><strong>' + numOrDash(inventory.out_of_stock) + '</strong></a>' +
            '</div>' +
            '<hr class="divider" style="margin:16px 0">' +
            '<div class="kv-grid">' +
              kv('Average order value', money(o.aov)) +
              kv('Tracked SKUs', numOrDash(inventory.tracked_skus)) +
              kv('Low stock', numOrDash(inventory.low_stock)) +
              kv('New customers', numOrDash(customers.new) + ' <span class="cell-sub">of ' + numOrDash(customers.total) + '</span>') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="dashboard-grid lower">' +
        '<div class="card">' +
          '<div class="card-head"><div><h3>Top pieces</h3><p>By revenue in the selected range</p></div></div>' +
          '<div class="card-body">' + renderTopProducts(d.top) + '</div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-head"><div><h3>Order pipeline</h3><p>Orders grouped by current status</p></div></div>' +
          '<div class="card-body">' +
            (Object.keys(byStatus).length ? '<div class="chips">' + ORDER_STATUSES.map(function (s) { return byStatus[s] ? '<span class="pill ' + statusTone(s) + '">' + esc(labelFor(s)) + ' · ' + esc(byStatus[s]) + '</span>' : ''; }).join('') + '</div>' : '<p class="cell-sub">No orders in this range.</p>') +
            '<hr class="divider" style="margin:16px 0">' +
            '<h3 class="section-title" style="font-size:16px;margin-bottom:10px">Low stock</h3>' +
            (d.lowStock.length ? renderLowStock(d.lowStock) : '<p class="cell-sub">No low-stock items right now.</p>') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<div class="card-head"><div><h3>System status</h3><p>Integrations reported by the API (secret values are never shown)</p></div></div>' +
        '<div class="card-body">' + renderSystemStatus(d.system) + '</div>' +
      '</div>';
  }
  function statCard(label, value, sub, iconName) {
    return '<div class="card stat-card"><div class="stat-top"><span class="stat-label">' + esc(label) + '</span><span class="stat-icon">' + icon(iconName, 16) + '</span></div><div class="stat-value">' + esc(value) + '</div><div class="stat-sub">' + esc(sub) + '</div></div>';
  }
  function renderSalesChart(sales) {
    const series = (sales && Array.isArray(sales.series) ? sales.series : []).slice(-16);
    if (!series.length) return '<div class="empty" style="padding:30px 10px"><p>No sales recorded in this range yet.</p></div>';
    const max = Math.max.apply(null, series.map(function (s) { return Number(s.gross) || 0; }).concat([1]));
    const bars = series.map(function (s) {
      const gross = Number(s.gross) || 0;
      const collected = Number(s.collected) || 0;
      const h = Math.max(gross > 0 ? 3 : 0, Math.round((gross / max) * 100));
      const c = Math.max(collected > 0 ? 3 : 0, Math.round((collected / max) * 100));
      return '<div class="bar-col" title="' + escAttr(fmtDay(s.bucket) + ' · gross ' + money(gross) + ' · collected ' + money(collected) + ' · ' + numOrDash(s.orders) + ' orders') + '">' +
        '<div class="bar-pair"><div class="bar" style="height:' + h + '%"></div><div class="bar collected" style="height:' + c + '%"></div></div>' +
        '<span>' + esc(fmtShort(s.bucket)) + '</span></div>';
    }).join('');
    return '<div class="chart">' + bars + '</div><div class="chart-legend"><span><i style="background:var(--maroon)"></i>Gross</span><span><i style="background:#d9a05b"></i>Collected</span></div>';
  }
  function renderTopProducts(list) {
    if (!list || !list.length) return '<p class="cell-sub">No product sales in this range.</p>';
    return '<div class="mini-list">' + list.map(function (p, i) {
      return '<div class="mini-row"><span class="cell-sub" style="width:18px">' + (i + 1) + '</span><div class="grow"><div class="title">' + esc(p.name || p.product_id) + '</div><div class="meta">' + numOrDash(p.qty) + ' sold</div></div><div class="num">' + money(p.revenue) + '</div></div>';
    }).join('') + '</div>';
  }
  function renderLowStock(list) {
    return '<div class="mini-list">' + list.slice(0, 6).map(function (i) {
      return '<div class="mini-row"><div class="grow"><div class="title">' + esc(i.product_name || i.product_id) + (i.variant ? ' <span class="cell-sub">· ' + esc(i.variant) + '</span>' : '') + '</div><div class="meta">Threshold ' + numOrDash(i.low_stock_threshold) + '</div></div><span class="pill ' + (Number(i.stock) === 0 ? 'danger' : 'warn') + '">' + numOrDash(i.stock) + ' left</span></div>';
    }).join('') + '</div>';
  }
  function renderSystemStatus(sys) {
    if (!sys || !sys.integrations) return '<p class="cell-sub">System snapshot unavailable.</p>';
    const i = sys.integrations;
    const rows = [
      ['Supabase database', i.supabase && i.supabase.configured, i.supabase && i.supabase.configured ? 'Connected' : 'Not configured'],
      ['Razorpay', i.razorpay && i.razorpay.configured, i.razorpay ? 'Mode: ' + (i.razorpay.mode || 'disabled') + ' · webhook secret ' + (i.razorpay.webhook_secret_configured ? 'set' : 'missing') : 'Unavailable'],
      ['Email (Resend)', i.email && i.email.configured, i.email && i.email.configured ? 'Sending configured' : 'Not configured — customer emails are queued/skipped'],
      ['Reviews auto-approve', Boolean(i.reviews_auto_approve), i.reviews_auto_approve ? 'On' : 'Off — approval required'],
      ['Webhook path', true, (sys.webhooks && sys.webhooks.razorpay) || '/payments/webhook/razorpay'],
      ['Site URL', true, (sys.http && sys.http.site_url) || 'Not set']
    ];
    return '<div class="system-list">' + rows.map(function (r) {
      return '<div class="system-row"><div class="grow"><strong>' + esc(r[0]) + '</strong><span>' + esc(r[2]) + '</span></div><span class="pill ' + (r[1] ? 'success' : 'danger') + '"><span class="dot"></span>' + (r[1] ? 'Ready' : 'Attention') + '</span></div>';
    }).join('') + '</div>';
  }

  /* Orders */
  async function loadOrders() {
    const f = state.filters.orders;
    const data = await api('/orders', { query: { q: f.q, status: f.status, payment_status: f.payment_status, payment_method: f.payment_method, from: f.from, to: f.to, limit: 50, offset: Number(f.offset) || 0 } });
    state.data.orders = data;
  }
  function renderOrders() {
    const f = state.filters.orders;
    const d = state.data.orders;
    const form = filterForm('orders',
      field('Search', '<input class="input" type="search" name="q" value="' + escAttr(f.q) + '" placeholder="Order no., name, email, phone">') +
      field('Order status', '<select class="select" name="status" data-auto>' + options([['', 'All statuses']].concat(ORDER_STATUSES.map(function (s) { return [s, labelFor(s)]; })), f.status) + '</select>') +
      field('Payment', '<select class="select" name="payment_status" data-auto>' + options([['', 'All payment states'], ['pending', 'Pending'], ['pending_verification', 'Pending verification'], ['paid', 'Paid'], ['failed', 'Failed'], ['refunded', 'Refunded'], ['partially_refunded', 'Partially refunded'], ['cancelled', 'Cancelled']], f.payment_status) + '</select>') +
      field('Method', '<select class="select" name="payment_method" data-auto>' + options([['', 'All methods'], ['cod', 'Cash on delivery'], ['upi', 'UPI'], ['card', 'Card'], ['razorpay', 'Razorpay'], ['bank_transfer', 'Bank transfer']], f.payment_method) + '</select>') +
      field('From', '<input class="input" type="date" name="from" value="' + escAttr(f.from) + '">', '', 'narrow') +
      field('To', '<input class="input" type="date" name="to" value="' + escAttr(f.to) + '">', '', 'narrow') +
      '<button class="btn secondary" type="submit">' + icon('search', 15) + ' Filter</button>'
    );
    if (!d) return form + (state.loading.orders ? loadingBlock('Loading orders…') : emptyBlock('No orders loaded', 'Try refreshing this page.'));
    const rows = d.orders || [];
    const body = rows.length ? '<div class="table-wrap"><table class="table"><thead><tr><th>Order</th><th>Customer</th><th>Placed</th><th>Total</th><th>Payment</th><th>Status</th><th class="actions">View</th></tr></thead><tbody>' +
      rows.map(function (o) {
        return '<tr>' +
          '<td><div class="cell-main">' + esc(o.order_no) + '</div>' + (o.item_count ? '<div class="cell-sub">' + numOrDash(o.item_count) + ' items</div>' : '') + '</td>' +
          '<td><div class="cell-main">' + esc(o.customer_name || 'Guest') + '</div><div class="cell-sub">' + esc(o.email || '') + (o.phone ? ' · ' + esc(o.phone) : '') + '</div></td>' +
          '<td class="nowrap">' + esc(fmtDate(o.placed_at)) + '</td>' +
          '<td class="num nowrap"><strong>' + money(o.total) + '</strong></td>' +
          '<td><div>' + esc(paymentLabel(o.payment_method)) + '</div><div style="margin-top:4px">' + pill(o.payment_status) + '</div></td>' +
          '<td>' + pill(o.status) + '</td>' +
          '<td class="actions"><button type="button" class="btn small secondary" data-act="open-order" data-id="' + escAttr(o.id) + '">' + icon('eye', 14) + ' Open</button></td>' +
        '</tr>';
      }).join('') + '</tbody></table></div>' + pager('orders', d.total || 0, d.limit || 50, d.offset || 0, 'orders') : emptyBlock('No orders match', 'Adjust the filters or wait for the first order to arrive.');
    return form + '<div class="card">' + body + '</div>';
  }
  function addressValue(address) {
    if (!address) return '—';
    if (typeof address === 'string') return esc(address);
    if (typeof address === 'object') {
      const parts = [address.door, address.address, address.line1, address.line2, address.landmark, address.city, address.state, address.pincode, address.country].filter(Boolean);
      if (parts.length) return esc(parts.join(', '));
      return esc(JSON.stringify(address));
    }
    return esc(String(address));
  }
  async function openOrder(id) {
    modalLoading('order', 'Order');
    state.modal.id = id;
    try {
      const data = await api('/orders/' + encodeURIComponent(id));
      if (!state.modal || state.modal.type !== 'order') return;
      state.modal = { type: 'order', id: id, data: data };
      renderModal();
    } catch (err) {
      if (state.modal && state.modal.type === 'order') modalError('order', 'Order', errMessage(err));
    }
  }
  async function refreshOrderModal(id) {
    try { const data = await api('/orders/' + encodeURIComponent(id)); if (state.modal && state.modal.type === 'order' && state.modal.id === id) { state.modal = { type: 'order', id: id, data: data }; renderModal(); } } catch (e) {}
    loadRoute(true);
  }
  function renderOrderModal(m) {
    if (m.loading) return modalShell('Order', 'Loading order details…', loadingBlock('Fetching order…'), 'wide');
    if (m.error) return modalShell('Order', '', errorBanner(m.error) + '<div class="form-actions"><button class="btn secondary" data-act="close-modal" type="button">Close</button></div>', 'wide');
    const d = m.data || {};
    const o = d.order || {};
    const items = d.items || [];
    const payment = d.payment || null;
    const shipment = d.shipment || null;
    const returns = d.returns || [];
    const canCancel = ['placed', 'confirmed', 'packed'].indexOf(o.status) !== -1;
    const isPaid = o.payment_status === 'paid';
    const codDue = o.payment_method === 'cod' && o.payment_status === 'pending';
    const shipAllowed = !shipment && (isPaid || codDue);
    let itemHtml = items.length ? '<div class="item-lines">' + items.map(function (it) {
      return '<div class="item-line">' + thumb(it.image, it.name, 'sm') + '<div class="grow"><div class="title">' + esc(it.name || it.product_id) + '</div><div class="meta">' + (it.variant ? esc(it.variant) + ' · ' : '') + numOrDash(it.qty) + ' × ' + money(it.unit_price) + '</div></div><div class="amt">' + money(it.line_total) + '</div></div>';
    }).join('') + '</div>' : '<p class="cell-sub">No line items stored on this order.</p>';
    const statusForm = '<form class="panel-sub" data-form="order-status" data-id="' + escAttr(o.id) + '"><h4>Move order</h4><div class="form-grid">' +
      field('New status', '<select class="select" name="status">' + options(ORDER_STATUSES, o.status) + '</select>') +
      field('Note (optional)', '<input class="input" name="note" placeholder="Visible in the order timeline">') +
      '</div><div class="form-actions"><button class="btn primary small" type="submit">Update status</button>' + (canCancel ? '<button class="btn danger-outline small" type="button" data-act="cancel-order" data-id="' + escAttr(o.id) + '">Cancel order</button>' : '') + '</div></form>';
    const notesForm = '<form class="panel-sub" data-form="order-notes" data-id="' + escAttr(o.id) + '"><h4>Internal note</h4><textarea class="textarea" name="notes" rows="3" placeholder="Only staff can see this (max 1000 characters)">' + esc(o.admin_notes || '') + '</textarea><div class="form-actions"><button class="btn secondary small" type="submit">Save note</button></div></form>';
    const shipmentFields = '<div class="form-grid">' +
      field('Carrier', '<input class="input" name="carrier" value="' + escAttr(shipment ? shipment.carrier || '' : '') + '" placeholder="Delhivery, India Post, courier…">') +
      field('Tracking number', '<input class="input" name="tracking_number" value="' + escAttr(shipment ? shipment.tracking_number || '' : '') + '" placeholder="AWB / consignment no.">') +
      field('Tracking URL', '<input class="input" type="url" name="tracking_url" value="' + escAttr(shipment ? shipment.tracking_url || '' : '') + '" placeholder="https://…">', '', 'span-2') +
      field('Shipment status', '<select class="select" name="status">' + options(shipment ? SHIPMENT_STATUSES : ['pending', 'ready', 'picked_up', 'in_transit', 'out_for_delivery'], shipment ? shipment.status : 'pending') + '</select>') +
      field('Shipment note', '<input class="input" name="notes" value="' + escAttr(shipment ? shipment.notes || '' : '') + '" placeholder="Optional">') +
      '</div>';
    const shipmentForm = '<form class="panel-sub" data-form="shipment" data-id="' + escAttr(o.id) + '" data-shipment-id="' + escAttr(shipment ? shipment.id : '') + '"><h4>' + icon('truck', 14) + ' ' + (shipment ? 'Shipment · ' + labelFor(shipment.status) : 'Create shipment') + '</h4>' +
      (!shipment && !shipAllowed ? '<div class="cell-sub">Verify payment first (or a COD order with cash due) before creating a shipment.</div>' : '<div class="cell-sub">' + (shipment ? 'Update tracking details or move the shipment along.' : 'Creating a shipment moves the order to shipped.') + '</div>') +
      shipmentFields + '<div class="form-actions"><button class="btn primary small" type="submit"' + (!shipment && !shipAllowed ? ' disabled' : '') + '>' + (shipment ? 'Save shipment' : 'Create shipment') + '</button></div></form>';
    const totals = '<div class="totals">' +
      '<div class="row"><span>Subtotal</span><span>' + money(o.subtotal) + '</span></div>' +
      (Number(o.discount) ? '<div class="row"><span>Discount' + (o.coupon_code ? ' (' + esc(o.coupon_code) + ')' : '') + '</span><span>− ' + money(o.discount) + '</span></div>' : '') +
      '<div class="row"><span>Shipping</span><span>' + money(o.shipping) + '</span></div>' +
      '<div class="row total"><span>Total</span><span>' + money(o.total) + '</span></div></div>';
    const timeline = '<div class="timeline">' +
      '<div class="timeline-item"><div class="when">' + esc(fmtDate(o.placed_at)) + '</div><div class="what">Order placed · ' + esc(paymentLabel(o.payment_method)) + '</div></div>' +
      (o.delivered_at ? '<div class="timeline-item"><div class="when">' + esc(fmtDate(o.delivered_at)) + '</div><div class="what">Delivered</div></div>' : '') +
      (o.cancelled_at ? '<div class="timeline-item"><div class="when">' + esc(fmtDate(o.cancelled_at)) + '</div><div class="what">Cancelled</div></div>' : '') +
      '<div class="timeline-item"><div class="when">' + esc(fmtDate(o.updated_at)) + '</div><div class="what">Last updated</div></div></div>';
    const returnsHtml = returns.length ? '<div class="item-lines">' + returns.map(function (r) {
      return '<div class="item-line"><div class="grow"><div class="title">' + esc(r.return_no || 'Return') + ' · ' + esc(r.reason || '') + '</div><div class="meta">' + esc(fmtDate(r.created_at)) + '</div></div>' + pill(r.status) + ' <button type="button" class="btn small ghost" data-act="open-return" data-id="' + escAttr(r.id) + '">Open</button></div>';
    }).join('') + '</div>' : '';
    const body = '' +
      '<div class="page-toolbar"><div class="chips">' + pill(o.status) + pill(o.payment_status) + (o.stock_reserved_until && ['placed', 'confirmed', 'packed'].indexOf(o.status) !== -1 ? '<span class="pill warn">COD stock held until ' + esc(fmtDate(o.stock_reserved_until)) + '</span>' : '') + '</div>' +
        '<div class="toolbar-actions">' + (payment && payment.id ? '<button type="button" class="btn small secondary" data-act="open-payment" data-id="' + escAttr(payment.id) + '">' + icon('payments', 14) + ' Payment details</button>' : '') + '</div></div>' +
      (o.notes ? bannerBox('warn', '<strong>Customer note:</strong> ' + esc(o.notes)) : '') +
      '<div class="kv-grid">' +
        kv('Customer', esc(o.customer_name || 'Guest')) +
        kv('Contact', (o.email ? '<a class="text-link" href="mailto:' + escAttr(o.email) + '">' + esc(o.email) + '</a>' : '') + (o.phone ? '<br><a class="text-link" href="tel:' + escAttr(o.phone) + '">' + esc(o.phone) + '</a>' : '')) +
        kv('Shipping address', addressValue(o.address), 'span-2') +
      '</div>' +
      '<div class="modal-section"><h3>Items</h3>' + itemHtml + totals + '</div>' +
      (returns.length ? '<div class="modal-section"><h3>Returns on this order</h3>' + returnsHtml + '</div>' : '') +
      '<div class="modal-cols">' + statusForm + notesForm + '</div>' +
      shipmentForm +
      '<div class="modal-cols"><div class="panel-sub"><h4>Timeline</h4>' + timeline + '</div><div class="panel-sub"><h4>Payment snapshot</h4><div class="kv-grid">' +
        kv('Method', esc(paymentLabel(o.payment_method))) +
        kv('Payment status', pill(o.payment_status)) +
        kv('Amount', payment && payment.amount != null ? money(payment.amount) : money(o.total)) +
        kv('Reference', esc((payment && (payment.reference || payment.razorpay_payment_id || payment.razorpay_order_id)) || '—')) +
      '</div></div></div>' +
      '<div class="modal-foot" style="margin:4px -22px -22px;background:transparent">' +
        (o.status === 'cancelled' ? '<button type="button" class="btn danger-outline small" data-act="delete-order" data-id="' + escAttr(o.id) + '">' + icon('trash', 14) + ' Delete cancelled order</button>' : '') +
        '<button type="button" class="btn secondary" data-act="close-modal">Close</button>' +
      '</div>';
    return modalShell('Order ' + (o.order_no || ''), fmtDate(o.placed_at) + ' · ' + (o.id || ''), body, 'wide');
  }

  /* Products */
  async function loadProducts() {
    const res = await Promise.all([api('/products'), api('/admin/categories')]);
    state.data.products = { products: res[0] || [], categories: res[1] || [] };
  }
  function renderProducts() {
    const d = state.data.products;
    const f = state.filters.products;
    const filter = filterForm('products',
      field('Search pieces', '<input class="input" type="search" name="q" value="' + escAttr(f.q) + '" placeholder="Name, ID, craft or category">') +
      field('Category', '<select class="select" name="category" data-auto>' + options([['', 'All categories']].concat((d ? d.categories || [] : []).map(function (c) { return [c.slug, c.label || c.slug]; })), f.category) + '</select>') +
      '<button class="btn secondary" type="submit">' + icon('search', 15) + ' Filter</button>'
    );
    if (!d) return '<div class="page-toolbar"><div></div><a class="btn primary" href="#/product/new">' + icon('plus', 15) + ' Add piece</a></div>' + filter + (state.loading.products ? loadingBlock('Loading catalogue…') : emptyBlock('Catalogue unavailable', 'Refresh to load the products.'));
    const q = String(f.q || '').trim().toLowerCase();
    const list = (d.products || []).filter(function (p) {
      if (f.category && p.category !== f.category) return false;
      if (!q) return true;
      return [p.name, p.shortName, p.id, p.craft, p.category, p.badge].some(function (v) { return String(v || '').toLowerCase().indexOf(q) !== -1; });
    });
    const rows = list.map(function (p) {
      return '<tr>' +
        '<td><div class="item-cell">' + thumb(p.image && p.image.src, p.image && p.image.alt) + '<div><div class="cell-main">' + esc(p.name) + '</div><div class="cell-sub">' + esc(p.id) + (p.craft ? ' · ' + esc(p.craft) : '') + '</div></div></div></td>' +
        '<td>' + esc((d.categories.find(function (c) { return c.slug === p.category; }) || {}).label || p.category) + '</td>' +
        '<td class="num nowrap">' + (p.price == null ? '<span class="pill muted">On request</span>' : '<strong>' + money(p.price) + '</strong>') + '</td>' +
        '<td class="column-hide">' + ((p.variants && p.variants.length) ? '<span class="pill info">' + esc(String(p.variants.length)) + (p.variants.length === 1 ? ' variant' : ' variants') + '</span>' : '<span class="cell-sub">—</span>') + '</td>' +
        '<td>' + (p.featured ? '<span class="pill brand">Featured</span>' : '<span class="cell-sub">No</span>') + '</td>' +
        '<td class="actions"><a class="btn small secondary" href="#/product/' + encodeURIComponent(p.id) + '">' + icon('edit', 14) + ' Edit</a><button type="button" class="btn small ghost danger-text" data-act="delete-product" data-id="' + escAttr(p.id) + '" data-name="' + escAttr(p.name) + '">' + icon('trash', 14) + '</button></td>' +
      '</tr>';
    }).join('');
    return '<div class="page-toolbar"><div class="grow"></div><a class="btn primary" href="#/product/new">' + icon('plus', 15) + ' Add piece</a></div>' + filter +
      '<div class="card">' + (list.length ? '<div class="table-wrap"><table class="table"><thead><tr><th>Piece</th><th>Category</th><th class="num">Price</th><th class="column-hide">Variants</th><th>Homepage</th><th class="actions">Actions</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : emptyBlock('No pieces match', 'Clear the search or add a new piece to the catalogue.')) + '</div>';
  }
  function blankProduct(category) {
    return { id: '', name: '', shortName: '', category: category || '', craft: '', price: null, image: { src: '', alt: '' }, gallery: [], details: [], variants: [], meta: '', badge: '', description: '', lead: '', featured: false };
  }
  async function loadProductEditor(route) {
    const cats = await api('/admin/categories');
    let product;
    if (!route.id || route.id === 'new') {
      product = blankProduct((cats[0] && cats[0].slug) || '');
      state.productForm = { mode: 'new', id: null, product: product, categories: cats || [] };
    } else {
      product = await api('/products/' + encodeURIComponent(route.id));
      state.productForm = { mode: 'edit', id: route.id, product: product, categories: cats || [] };
    }
  }
  function galleryRowHtml(g) {
    const src = safeImage(g && g.src ? g.src : '');
    return '<div class="gallery-row"><div class="thumb"><img class="gallery-preview" src="' + escAttr(src) + '" alt=""' + (src ? '' : ' hidden') + '></div>' +
      '<div class="grow"><input class="input gallery-src" data-preview="gallery" value="' + escAttr(src) + '" placeholder="Image URL (or upload)"><input class="input gallery-alt" value="' + escAttr(g && g.alt ? g.alt : '') + '" placeholder="Alt text describing the photo"></div>' +
      '<div class="gallery-tools"><label class="btn small secondary file-btn">' + icon('upload', 13) + ' Upload<input type="file" accept="image/*" data-upload-target=".gallery-src" hidden></label><button type="button" class="btn small ghost danger-text" data-act="remove-gallery-row">Remove</button></div></div>';
  }
  function renderProductEditor() {
    const pf = state.productForm;
    if (!pf) return state.loading.product ? loadingBlock('Opening the product editor…') : emptyBlock('Product unavailable', 'Go back to the catalogue and try again.', '<a class="btn secondary" href="#/products">Back to products</a>');
    const p = pf.product;
    const cats = pf.categories || [];
    const catOptions = cats.map(function (c) { return [c.slug, c.label || c.slug]; });
    if (p.category && !catOptions.some(function (c) { return c[0] === p.category; })) catOptions.push([p.category, p.category]);
    const imageSrc = safeImage(p.image && p.image.src);
    const gallery = (p.gallery || []).filter(function (g) { return g && g.src && (!p.image || g.src !== p.image.src); });
    const detailsText = (p.details || []).map(function (pair) { return (Array.isArray(pair) ? pair[0] + ': ' + pair[1] : ''); }).join('\n');
    const variantsText = (p.variants || []).join(', ');
    return '<div class="page-toolbar">' +
        '<a class="btn ghost" href="#/products">' + icon('arrowLeft', 15) + ' Back to products</a>' +
        '<div class="toolbar-actions"><a class="btn secondary" href="#/products">Cancel</a><button class="btn primary" type="submit" form="product-form">' + icon('check', 15) + (pf.mode === 'new' ? ' Create piece' : ' Save changes') + '</button></div>' +
      '</div>' +
      '<form id="product-form" data-form="product" data-mode="' + escAttr(pf.mode) + '" data-id="' + escAttr(pf.id || '') + '">' +
        '<div class="editor-layout">' +
          '<div class="editor-main">' +
            '<div class="card card-pad">' +
              '<h3 class="section-title">The piece</h3><p class="section-sub" style="margin-bottom:16px">Name it the way it should read on the storefront.</p>' +
              '<div class="form-grid">' +
                field('Name', '<input class="input" name="name" value="' + escAttr(p.name || '') + '" placeholder="e.g. Pure Pashmina Embroidered Shawl, Black &amp; Gold" required>', '', 'span-2') +
                field('Short name', '<input class="input" name="shortName" value="' + escAttr(p.shortName || '') + '" placeholder="Used in cards and lists">') +
                field('URL ID' + (pf.mode === 'edit' ? ' (locked)' : ''), '<input class="input" name="id" value="' + escAttr(p.id || '') + '" placeholder="Auto from name if blank" ' + (pf.mode === 'edit' ? 'readonly' : '') + '>') +
                field('Category', '<select class="select" name="category" required>' + options(catOptions, p.category) + '</select>') +
                field('Craft', '<input class="input" name="craft" value="' + escAttr(p.craft || '') + '" placeholder="Kani, Sozni, Handloom, Silk…">') +
                field('Price (₹)', '<input class="input" name="price" type="number" min="0" step="0.01" value="' + escAttr(p.price == null ? '' : p.price) + '" placeholder="Leave blank for price on request">') +
                field('Lead time', '<input class="input" name="lead" value="' + escAttr(p.lead || '') + '" placeholder="e.g. Ships in 3–5 days">') +
              '</div>' +
            '</div>' +
            '<div class="card card-pad">' +
              '<h3 class="section-title">Story &amp; details</h3><p class="section-sub" style="margin-bottom:16px">A clear description and honest, specific details.</p>' +
              '<div class="form-grid">' +
                field('Description', '<textarea class="textarea" name="description" rows="5" placeholder="What is this piece, how was it made, how does it feel?">' + esc(p.description || '') + '</textarea>', 'New lines are kept as paragraphs.', 'span-2') +
                field('Details (one per line, "Label: value")', '<textarea class="textarea" name="details" rows="6" placeholder="Material: 100% pure pashmina\nSize: 100 × 200 cm\nCare: Dry clean only">' + esc(detailsText) + '</textarea>', 'Each line becomes a detail row.', 'span-2') +
                field('Variants (comma separated)', '<input class="input" name="variants" value="' + escAttr(variantsText) + '" placeholder="Natural, Black, Ivory">', 'Leave empty if there are no variants.', 'span-2') +
              '</div>' +
            '</div>' +
            '<div class="card card-pad">' +
              '<h3 class="section-title">Gallery</h3><p class="section-sub" style="margin-bottom:16px">Extra photos beyond the main image. Upload a file or paste a URL.</p>' +
              '<div class="gallery-list" id="gallery-rows">' + gallery.map(galleryRowHtml).join('') + '</div>' +
              '<div class="form-actions" style="margin-top:12px"><button type="button" class="btn secondary small" data-act="add-gallery-row">' + icon('plus', 14) + ' Add gallery image</button></div>' +
            '</div>' +
          '</div>' +
          '<div class="editor-side">' +
            '<div class="card card-pad">' +
              '<h3 class="section-title">Main image</h3><p class="section-sub" style="margin-bottom:14px">Required. First photo shown on the storefront.</p>' +
              '<div class="image-uploader">' +
                '<div class="preview-box"><img id="pf-image-preview" src="' + escAttr(imageSrc) + '" alt=""' + (imageSrc ? '' : ' hidden') + '></div>' +
                '<div class="grow">' +
                  '<label class="btn secondary small file-btn" style="width:max-content">' + icon('upload', 14) + ' Upload image<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" data-upload-target="#pf-image-src" hidden></label>' +
                  '<span class="upload-status" id="pf-image-status">JPEG, PNG, WebP, GIF or AVIF · max 6 MB</span>' +
                  '<input class="input" id="pf-image-src" name="imageSrc" data-preview="main" value="' + escAttr(p.image && p.image.src || '') + '" placeholder="Image URL" required>' +
                  '<input class="input" name="imageAlt" value="' + escAttr(p.image && p.image.alt || '') + '" placeholder="Alt text describing the image">' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="card card-pad">' +
              '<h3 class="section-title">Merchandising</h3><p class="section-sub" style="margin-bottom:14px">How the piece appears across the store.</p>' +
              '<div class="field"><label class="checkbox"><input type="checkbox" name="featured"' + (p.featured ? ' checked' : '') + '><span>Feature on the homepage</span></label></div>' +
              '<div class="field" style="margin-top:12px"><label>Badge</label><input class="input" name="badge" value="' + escAttr(p.badge || '') + '" placeholder="e.g. New arrival, Limited"></div>' +
              '<div class="field" style="margin-top:12px"><label>Meta note</label><input class="input" name="meta" value="' + escAttr(p.meta || '') + '" placeholder="Short note shown with the price"></div>' +
            '</div>' +
            (pf.mode === 'edit' ? '<div class="card card-pad"><h3 class="section-title">Danger zone</h3><p class="section-sub" style="margin:6px 0 12px">Deleting removes the piece from the live catalogue. Orders keep their own item snapshots.</p><button type="button" class="btn danger-outline small" data-act="delete-product" data-id="' + escAttr(p.id) + '" data-name="' + escAttr(p.name) + '" data-from-editor="1">' + icon('trash', 14) + ' Delete this piece</button></div>' : '') +
          '</div>' +
        '</div>' +
      '</form>';
  }

  /* Inventory */
  async function loadInventory() {
    const f = state.filters.inventory;
    const res = await Promise.all([
      api('/admin/inventory', { query: { limit: 200, q: f.q, low_stock: f.low_stock === '1' ? 'true' : '', out_of_stock: f.out_of_stock === '1' ? 'true' : '' } }),
      api('/products')
    ]);
    state.data.inventory = { inventory: res[0].inventory || [], total: res[0].total || 0, products: res[1] || [] };
  }
  function renderInventory() {
    const f = state.filters.inventory;
    const d = state.data.inventory;
    const filter = filterForm('inventory',
      field('Search', '<input class="input" type="search" name="q" value="' + escAttr(f.q) + '" placeholder="Piece, ID or variant">') +
      field('Stock state', '<select class="select" name="stock_state" data-auto>' + options([['', 'All tracked rows'], ['low', 'Low stock'], ['out', 'Out of stock']], (f.low_stock === '1' ? 'low' : f.out_of_stock === '1' ? 'out' : '')) + '</select>') +
      '<button class="btn secondary" type="submit">' + icon('search', 15) + ' Filter</button>'
    );
    const toolbar = '<div class="page-toolbar"><div class="cell-sub">Tracked rows enforce stock at checkout. Untracked pieces are treated as unlimited stock.</div><button type="button" class="btn primary" data-act="inventory-track">' + icon('plus', 15) + ' Track stock</button></div>';
    if (!d) return toolbar + filter + (state.loading.inventory ? loadingBlock('Loading inventory…') : emptyBlock('Inventory unavailable', 'Refresh to try again.'));
    const rows = d.inventory.map(function (row) {
      const p = row.product || {};
      const status = row.out_of_stock ? '<span class="pill danger">Out of stock</span>' : row.low_stock ? '<span class="pill warn">Low stock</span>' : '<span class="pill success">In stock</span>';
      return '<tr>' +
        '<td><div class="item-cell">' + thumb(p.image && p.image.src, p.image && p.image.alt) + '<div><div class="cell-main">' + esc(p.name || row.product_id) + '</div><div class="cell-sub">' + esc(row.product_id) + '</div></div></div></td>' +
        '<td>' + (row.variant ? '<span class="pill info">' + esc(row.variant) + '</span>' : '<span class="cell-sub">No variant</span>') + '</td>' +
        '<td class="num"><strong>' + numOrDash(row.stock) + '</strong></td>' +
        '<td class="num">' + numOrDash(row.low_stock_threshold) + '</td>' +
        '<td>' + status + '</td>' +
        '<td class="nowrap column-hide">' + esc(fmtDate(row.updated_at)) + '</td>' +
        '<td class="actions">' +
          '<button type="button" class="btn small secondary" data-act="inventory-adjust" data-id="' + escAttr(row.product_id) + '" data-variant="' + escAttr(row.variant || '') + '" data-delta="-1" title="Remove one" aria-label="Decrease stock by one"' + (Number(row.stock) <= 0 ? ' disabled' : '') + '>−1</button>' +
          '<button type="button" class="btn small secondary" data-act="inventory-adjust" data-id="' + escAttr(row.product_id) + '" data-variant="' + escAttr(row.variant || '') + '" data-delta="1" title="Add one" aria-label="Increase stock by one">+1</button>' +
          '<button type="button" class="btn small ghost" data-act="inventory-edit" data-id="' + escAttr(row.product_id) + '" data-variant="' + escAttr(row.variant || '') + '">' + icon('edit', 14) + '</button>' +
        '</td>' +
      '</tr>';
    }).join('');
    return toolbar + filter + '<div class="card">' + (rows ? '<div class="table-wrap"><table class="table"><thead><tr><th>Piece</th><th>Variant</th><th class="num">Stock</th><th class="num">Low at</th><th>State</th><th class="column-hide">Updated</th><th class="actions">Adjust</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : emptyBlock('No tracked stock', 'Use “Track stock” to start counting a piece or a specific variant.')) + '</div>';
  }
  function openInventoryEdit(productId, variant) {
    const d = state.data.inventory || {};
    const item = (d.inventory || []).find(function (r) { return r.product_id === productId && String(r.variant || '') === String(variant || ''); });
    if (!item) { toast('That stock row is no longer loaded.', 'error'); return; }
    state.modal = { type: 'inventory-edit', data: item };
    renderModal();
  }
  function renderInventoryEditModal(m) {
    const row = m.data || {};
    const p = row.product || {};
    const body = '<div class="item-cell">' + thumb(p.image && p.image.src, p.image && p.image.alt) + '<div><div class="cell-main">' + esc(p.name || row.product_id) + '</div><div class="cell-sub">' + esc(row.product_id) + (row.variant ? ' · ' + esc(row.variant) : '') + '</div></div></div>' +
      '<form class="panel-sub" data-form="inventory-edit" data-id="' + escAttr(row.product_id) + '" data-variant="' + escAttr(row.variant || '') + '"><h4>Stock settings</h4><div class="form-grid">' +
        field('Stock on hand', '<input class="input" type="number" name="stock" min="0" step="1" value="' + escAttr(row.stock) + '" required>') +
        field('Low stock threshold', '<input class="input" type="number" name="low_stock_threshold" min="0" step="1" value="' + escAttr(row.low_stock_threshold) + '" required>') +
      '</div><div class="form-actions"><button class="btn primary small" type="submit">Save stock</button><button type="button" class="btn danger-outline small" data-act="inventory-remove" data-id="' + escAttr(row.product_id) + '" data-variant="' + escAttr(row.variant || '') + '">Stop tracking</button></div></form>';
    return modalShell('Edit stock', (row.variant ? 'Variant: ' + row.variant : 'No variant'), body, 'narrow');
  }
  function openInventoryTrack() {
    const d = state.data.inventory;
    if (!d) { toast('Inventory is still loading.', 'error'); return; }
    state.modal = { type: 'inventory-track', data: { products: d.products || [] } };
    renderModal();
  }
  function trackVariantHint(form) {
    const select = form.querySelector('[name="product_id"]');
    const datalist = form.querySelector('#track-variants');
    const hint = form.querySelector('#track-variant-hint');
    const products = (state.modal && state.modal.data && state.modal.data.products) || [];
    const product = products.find(function (p) { return p.id === (select && select.value); });
    const variants = product && Array.isArray(product.variants) ? product.variants : [];
    if (datalist) datalist.innerHTML = variants.map(function (v) { return '<option value="' + escAttr(v) + '"></option>'; }).join('');
    if (hint) hint.textContent = !product ? 'Pick a piece first.' : variants.length ? 'This piece has variants — enter one exact variant value.' : 'No variants on this piece — leave blank.';
  }
  function renderInventoryTrackModal(m) {
    const products = (m.data && m.data.products) || [];
    const body = '<form class="panel-sub" data-form="inventory-track"><h4>Start tracking stock</h4>' +
      field('Piece', '<select class="select" name="product_id" required>' + options([['', 'Choose a piece…']].concat(products.map(function (p) { return [p.id, p.name + ' (' + p.id + ')']; })), '') + '</select>') +
      '<div class="form-grid">' +
        field('Variant (if any)', '<input class="input" name="variant" list="track-variants" placeholder="Exact variant name"><datalist id="track-variants"></datalist>', '', 'span-2') +
        field('Opening stock', '<input class="input" type="number" name="stock" min="0" step="1" value="0" required>') +
        field('Low stock threshold', '<input class="input" type="number" name="low_stock_threshold" min="0" step="1" value="3" required>') +
      '</div>' +
      '<span class="cell-sub" id="track-variant-hint">Pick a piece first.</span>' +
      '<div class="form-actions"><button class="btn primary small" type="submit">Start tracking</button></div></form>';
    return modalShell('Track stock', 'Add a piece or variant to the stock ledger.', body, 'narrow');
  }

  /* Coupons */
  async function loadCoupons() {
    const f = state.filters.coupons;
    state.data.coupons = await api('/coupons', { query: { limit: 100, q: f.q } });
  }
  function renderCoupons() {
    const f = state.filters.coupons;
    const d = state.data.coupons;
    const filter = filterForm('coupons',
      field('Search codes', '<input class="input" type="search" name="q" value="' + escAttr(f.q) + '" placeholder="Search coupon code">') +
      '<button class="btn secondary" type="submit">' + icon('search', 15) + ' Filter</button>'
    );
    const toolbar = '<div class="page-toolbar"><div class="cell-sub">Coupons apply automatically at checkout once valid and active.</div><button type="button" class="btn primary" data-act="coupon-new">' + icon('plus', 15) + ' New coupon</button></div>';
    if (!d) return toolbar + filter + (state.loading.coupons ? loadingBlock('Loading coupons…') : emptyBlock('Coupons unavailable', 'Refresh to try again.'));
    const rows = (d.coupons || []).map(function (c) {
      const expires = c.expires_at ? fmtDate(c.expires_at) : 'No expiry';
      const discount = c.discount_type === 'percent' ? c.discount_value + '% off' : money(c.discount_value) + ' off';
      return '<tr>' +
        '<td><div class="cell-main" style="font-family:var(--body);letter-spacing:.04em">' + esc(c.code) + '</div><div class="cell-sub">' + esc(c.description || '') + '</div></td>' +
        '<td><strong>' + esc(discount) + '</strong><div class="cell-sub">Min order ' + money(c.min_order) + (c.max_discount != null ? ' · cap ' + money(c.max_discount) : '') + '</div></td>' +
        '<td class="column-hide">' + esc(expires) + '<div class="cell-sub">' + esc(c.starts_at ? 'Starts ' + fmtDate(c.starts_at) : 'No start date') + '</div></td>' +
        '<td class="nowrap">' + numOrDash(c.used_count) + ' / ' + (c.usage_limit == null ? '∞' : numOrDash(c.usage_limit)) + '</td>' +
        '<td>' + (c.is_active ? '<span class="pill success">Active</span>' : '<span class="pill muted">Paused</span>') + '</td>' +
        '<td class="actions"><button type="button" class="btn small secondary" data-act="coupon-edit" data-id="' + escAttr(c.id) + '">' + icon('edit', 14) + ' Edit</button><button type="button" class="btn small ghost danger-text" data-act="coupon-delete" data-id="' + escAttr(c.id) + '" data-code="' + escAttr(c.code) + '">' + icon('trash', 14) + '</button></td>' +
      '</tr>';
    }).join('');
    return toolbar + filter + '<div class="card">' + (rows ? '<div class="table-wrap"><table class="table"><thead><tr><th>Code</th><th>Discount</th><th class="column-hide">Window</th><th>Used</th><th>State</th><th class="actions">Actions</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : emptyBlock('No coupons yet', 'Create a code to run a promotion at checkout.')) + '</div>';
  }
  function openCouponNew() {
    state.modal = { type: 'coupon', mode: 'new', data: { discount_type: 'percent', discount_value: '', min_order: 0, is_active: true } };
    renderModal();
  }
  async function openCouponEdit(id) {
    try {
      const list = (state.data.coupons && state.data.coupons.coupons) || [];
      let c = list.find(function (x) { return x.id === id; });
      if (!c) c = await api('/coupons/' + encodeURIComponent(id));
      state.modal = { type: 'coupon', mode: 'edit', id: id, data: c };
      renderModal();
    } catch (err) { toast(errMessage(err), 'error'); }
  }
  function renderCouponModal(m) {
    const c = m.data || {};
    const isEdit = m.mode === 'edit';
    const d = new Date();
    const body = '<form class="panel-sub" data-form="coupon-save" data-mode="' + escAttr(m.mode) + '" data-id="' + escAttr(m.id || '') + '"><h4>' + (isEdit ? 'Edit coupon' : 'New coupon') + '</h4><div class="form-grid">' +
      field('Code', '<input class="input" name="code" value="' + escAttr(c.code || '') + '" placeholder="WELCOME10" required' + (isEdit ? ' readonly' : '') + '>', isEdit ? 'Coupon codes cannot be changed.' : 'Letters, numbers, dashes, underscores.') +
      field('Status', '<label class="checkbox" style="min-height:39px;align-items:center"><input type="checkbox" name="is_active"' + (c.is_active !== false ? ' checked' : '') + '><span>Active — customers can apply it</span></label>') +
      field('Description', '<input class="input" name="description" value="' + escAttr(c.description || '') + '" placeholder="Shown in the admin list" maxlength="300">', '', 'span-2') +
      field('Discount type', '<select class="select" name="discount_type">' + options([['percent', 'Percentage off'], ['fixed', 'Fixed amount off']], c.discount_type || 'percent') + '</select>') +
      field('Discount value', '<input class="input" name="discount_value" type="number" min="0.01" step="0.01" value="' + escAttr(c.discount_value == null ? '' : c.discount_value) + '" placeholder="' + (c.discount_type === 'fixed' ? 'Amount in ₹' : 'Percent (1–100)') + '" required>') +
      field('Minimum order (₹)', '<input class="input" name="min_order" type="number" min="0" step="0.01" value="' + escAttr(c.min_order == null ? '0' : c.min_order) + '">', 'Set 0 for no minimum.') +
      field('Maximum discount (₹)', '<input class="input" name="max_discount" type="number" min="0.01" step="0.01" value="' + escAttr(c.max_discount == null ? '' : c.max_discount) + '" placeholder="No cap if blank">', 'Useful for percentage coupons.') +
      field('Starts at', '<input class="input" type="datetime-local" name="starts_at" value="' + escAttr(toLocalInput(c.starts_at)) + '">', 'Leave blank to start immediately.') +
      field('Expires at', '<input class="input" type="datetime-local" name="expires_at" value="' + escAttr(toLocalInput(c.expires_at)) + '">', 'Leave blank for no expiry.') +
      field('Total usage limit', '<input class="input" name="usage_limit" type="number" min="1" step="1" value="' + escAttr(c.usage_limit == null ? '' : c.usage_limit) + '" placeholder="Unlimited if blank">') +
      field('Per-customer limit', '<input class="input" name="per_user_limit" type="number" min="1" step="1" value="' + escAttr(c.per_user_limit == null ? '' : c.per_user_limit) + '" placeholder="Unlimited if blank">') +
      '</div><div class="form-actions"><button class="btn primary small" type="submit">' + (isEdit ? 'Save coupon' : 'Create coupon') + '</button>' + (isEdit ? '<button type="button" class="btn danger-outline small" data-act="coupon-delete" data-id="' + escAttr(m.id) + '" data-code="' + escAttr(c.code || '') + '">Delete coupon</button>' : '') + '</div></form>';
    return modalShell(isEdit ? 'Coupon ' + (c.code || '') : 'New coupon', isEdit ? 'Used ' + numOrDash(c.used_count) + ' times' : 'Set the discount and limits.', body, '');
  }

  /* Reviews */
  async function loadReviews() {
    const f = state.filters.reviews;
    state.data.reviews = await api('/admin/reviews', { query: { limit: 100, q: f.q, status: f.status } });
  }
  function stars(rating) {
    const r = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
    return '<span style="color:var(--gold);letter-spacing:1px" aria-label="' + r + ' out of 5 stars">' + '★'.repeat(r) + '<span style="color:var(--line-strong)">' + '★'.repeat(5 - r) + '</span></span>';
  }
  function renderReviews() {
    const f = state.filters.reviews;
    const d = state.data.reviews;
    const filter = filterForm('reviews',
      field('Search', '<input class="input" type="search" name="q" value="' + escAttr(f.q) + '" placeholder="Author, title or review text">') +
      field('Status', '<select class="select" name="status" data-auto>' + options([['', 'All reviews'], ['pending', 'Pending'], ['approved', 'Approved'], ['rejected', 'Rejected']], f.status) + '</select>') +
      '<button class="btn secondary" type="submit">' + icon('search', 15) + ' Filter</button>'
    );
    if (!d) return filter + (state.loading.reviews ? loadingBlock('Loading reviews…') : emptyBlock('Reviews unavailable', 'Refresh to try again.'));
    const rows = (d.reviews || []).map(function (r) {
      const actions = [];
      if (r.status !== 'approved') actions.push('<button type="button" class="btn small secondary" data-act="review-status" data-id="' + escAttr(r.id) + '" data-status="approved">Approve</button>');
      if (r.status !== 'rejected') actions.push('<button type="button" class="btn small ghost danger-text" data-act="review-status" data-id="' + escAttr(r.id) + '" data-status="rejected">Reject</button>');
      if (r.status !== 'pending') actions.push('<button type="button" class="btn small ghost" data-act="review-status" data-id="' + escAttr(r.id) + '" data-status="pending">Pending</button>');
      actions.push('<button type="button" class="btn small ghost" data-act="review-open" data-id="' + escAttr(r.id) + '">' + icon('edit', 14) + '</button>');
      return '<tr>' +
        '<td><div class="cell-main">' + esc((r.product_info && r.product_info.name) || r.product_id || '—') + '</div><div class="cell-sub">' + esc(fmtDate(r.created_at)) + '</div></td>' +
        '<td><div class="cell-main">' + esc(r.author_name || 'Anonymous') + '</div><div style="margin-top:2px">' + stars(r.rating) + '</div></td>' +
        '<td style="max-width:340px"><div class="cell-main">' + esc(r.title || 'Untitled') + '</div><div class="cell-sub" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">' + esc(r.body || '') + '</div></td>' +
        '<td>' + pill(r.status) + '</td>' +
        '<td class="actions">' + actions.join('') + '</td>' +
      '</tr>';
    }).join('');
    return filter + '<div class="card">' + (rows ? '<div class="table-wrap"><table class="table"><thead><tr><th>Piece</th><th>Reviewer</th><th>Review</th><th>Status</th><th class="actions">Moderate</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : emptyBlock('No reviews here', 'No customer reviews match the current filter.')) + '</div>';
  }
  async function openReview(id) {
    try {
      const res = await api('/admin/reviews/' + encodeURIComponent(id));
      state.modal = { type: 'review', id: id, data: res.review || {} };
      renderModal();
    } catch (err) { toast(errMessage(err), 'error'); }
  }
  function renderReviewModal(m) {
    const r = m.data || {};
    const body = '<form class="panel-sub" data-form="review-save" data-id="' + escAttr(m.id) + '"><h4>Review details</h4><div class="form-grid">' +
      field('Status', '<select class="select" name="status">' + options([['pending', 'Pending'], ['approved', 'Approved'], ['rejected', 'Rejected']], r.status) + '</select>') +
      field('Rating', '<select class="select" name="rating">' + options([['5', '5 stars'], ['4', '4 stars'], ['3', '3 stars'], ['2', '2 stars'], ['1', '1 star']], String(r.rating || 5)) + '</select>') +
      field('Author name', '<input class="input" name="author_name" value="' + escAttr(r.author_name || '') + '" required>') +
      field('Title', '<input class="input" name="title" value="' + escAttr(r.title || '') + '">') +
      field('Review text', '<textarea class="textarea" name="body" rows="5">' + esc(r.body || '') + '</textarea>', '', 'span-2') +
      field('Admin note', '<textarea class="textarea" name="admin_note" rows="2" placeholder="Internal only">' + esc(r.admin_note || '') + '</textarea>', '', 'span-2') +
      '</div><div class="form-actions"><button class="btn primary small" type="submit">Save review</button><button class="btn danger-outline small" type="button" data-act="review-delete" data-id="' + escAttr(m.id) + '">Delete review</button></div></form>';
    return modalShell('Moderate review', (r.product_info && r.product_info.name) || r.product_id || '', body, '');
  }

  /* Returns */
  async function loadReturns() {
    const f = state.filters.returns;
    state.data.returns = await api('/returns', { query: { limit: 50, q: f.q, status: f.status } });
  }
  function renderReturns() {
    const f = state.filters.returns;
    const d = state.data.returns;
    const filter = filterForm('returns',
      field('Search', '<input class="input" type="search" name="q" value="' + escAttr(f.q) + '" placeholder="Return no., email or reason">') +
      field('Status', '<select class="select" name="status" data-auto>' + options([['', 'All statuses'], ['requested', 'Requested'], ['approved', 'Approved'], ['received', 'Received'], ['refunded', 'Refunded'], ['rejected', 'Rejected'], ['cancelled', 'Cancelled']], f.status) + '</select>') +
      '<button class="btn secondary" type="submit">' + icon('search', 15) + ' Filter</button>'
    );
    if (!d) return filter + (state.loading.returns ? loadingBlock('Loading returns…') : emptyBlock('Returns unavailable', 'Refresh to try again.'));
    const rows = (d.returns || []).map(function (r) {
      const oi = r.order_info || {};
      return '<tr>' +
        '<td><div class="cell-main">' + esc(r.return_no || '—') + '</div><div class="cell-sub">' + esc(fmtDate(r.created_at)) + '</div></td>' +
        '<td><div class="cell-main">' + esc(oi.order_no || '—') + '</div><div class="cell-sub">' + esc(oi.customer_name || '') + '</div></td>' +
        '<td>' + esc(r.email || oi.email || '—') + '</td>' +
        '<td style="max-width:280px"><div class="cell-main">' + esc(r.reason || '') + '</div><div class="cell-sub">' + esc(r.details || '') + '</div></td>' +
        '<td>' + pill(r.status) + '</td>' +
        '<td class="actions"><button type="button" class="btn small secondary" data-act="return-open" data-id="' + escAttr(r.id) + '">' + icon('eye', 14) + ' Open</button></td>' +
      '</tr>';
    }).join('');
    return filter + '<div class="card">' + (rows ? '<div class="table-wrap"><table class="table"><thead><tr><th>Return</th><th>Order</th><th>Email</th><th>Reason</th><th>Status</th><th class="actions">View</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : emptyBlock('No return requests', 'Nothing matches this filter.')) + '</div>';
  }
  async function openReturn(id) {
    modalLoading('return', 'Return request');
    state.modal.id = id;
    try {
      const res = await api('/returns/' + encodeURIComponent(id));
      if (!state.modal || state.modal.type !== 'return') return;
      state.modal = { type: 'return', id: id, data: res };
      renderModal();
    } catch (err) { if (state.modal && state.modal.type === 'return') modalError('return', 'Return request', errMessage(err)); }
  }
  function renderReturnModal(m) {
    if (m.loading) return modalShell(m.title || 'Return request', 'Loading…', loadingBlock('Fetching return details…'), '');
    if (m.error) return modalShell(m.title || 'Return request', '', errorBanner(m.error) + '<button type="button" class="btn secondary" data-act="close-modal">Close</button>', '');
    const d = m.data || {};
    const r = d.return || {};
    const o = d.order || {};
    const allowed = RETURN_TRANSITIONS[r.status] || [];
    const statusOptions = [['', 'Keep ' + labelFor(r.status)]].concat(allowed.map(function (s) { return [s, labelFor(s)]; }));
    const body =
      '<div class="page-toolbar"><div class="chips">' + pill(r.status) + '<span class="pill muted">' + esc(r.return_no || '') + '</span></div></div>' +
      '<div class="kv-grid">' +
        kv('Order', esc(o.order_no || r.order_id || '—') + (o.status ? ' · ' + pill(o.status) : '')) +
        kv('Customer', esc(o.customer_name || '') + (r.email ? '<br><a class="text-link" href="mailto:' + escAttr(r.email) + '">' + esc(r.email) + '</a>' : '')) +
        kv('Reason', esc(r.reason || '—')) +
        kv('Opened', esc(fmtDate(r.created_at))) +
        kv('Customer details', esc(r.details || '—'), 'span-2') +
        (o.total != null ? kv('Order total', money(o.total) + ' · ' + esc(paymentLabel(o.payment_method)) + ' · ' + pill(o.payment_status)) : '') +
        (r.refund_amount != null ? kv('Refund amount', money(r.refund_amount)) : '') +
        (r.resolved_at ? kv('Resolved', esc(fmtDate(r.resolved_at))) : '') +
      '</div>' +
      (r.admin_note ? bannerBox('warn', '<strong>Admin note:</strong> ' + esc(r.admin_note)) : '') +
      '<form class="panel-sub" data-form="return-save" data-id="' + escAttr(r.id) + '"><h4>Update return</h4><div class="form-grid">' +
        field('Next status', '<select class="select" name="status"' + (allowed.length ? '' : ' disabled') + '>' + options(statusOptions, '') + '</select>', allowed.length ? 'Move through approved → received → refunded.' : 'No further status changes.') +
        field('Refund reference', '<input class="input" name="refund_reference" value="' + escAttr(r.refund_reference || '') + '" placeholder="UPI / bank / Razorpay reference">') +
        field('Refund amount (₹)', '<input class="input" name="refund_amount" type="number" min="0.01" step="0.01" value="' + escAttr(r.refund_amount == null ? '' : r.refund_amount) + '" placeholder="Defaults to item line total">', 'Only applied when moving to refunded.', 'span-2') +
        field('Admin note', '<textarea class="textarea" name="admin_note" rows="3" placeholder="Internal note (max 1000 chars)">' + esc(r.admin_note || '') + '</textarea>', '', 'span-2') +
      '</div><div class="form-actions"><button class="btn primary small" type="submit">Save return</button></div></form>';
    return modalShell('Return ' + (r.return_no || ''), 'Opened ' + fmtDate(r.created_at), body, '');
  }

  /* Repair requests */
  async function loadRepairs() {
    const f = state.filters.repairs;
    state.data.repairs = await api('/repair-requests', { query: { limit: 50, q: f.q, status: f.status, craft: f.craft } });
  }
  function renderRepairs() {
    const f = state.filters.repairs;
    const d = state.data.repairs;
    const filter = filterForm('repairs',
      field('Search', '<input class="input" type="search" name="q" value="' + escAttr(f.q) + '" placeholder="Repair no., name, item, issue, order">') +
      field('Status', '<select class="select" name="status" data-auto>' + options([['', 'All statuses'], ['requested', 'Requested'], ['reviewing', 'Reviewing'], ['quoted', 'Quoted'], ['approved', 'Approved'], ['in_progress', 'In progress'], ['completed', 'Completed'], ['declined', 'Declined'], ['cancelled', 'Cancelled']], f.status) + '</select>') +
      field('Craft', '<select class="select" name="craft" data-auto>' + options([['', 'All crafts'], ['pashmina', 'Pashmina'], ['carpet', 'Carpet'], ['papier-mache', 'Papier-mâché'], ['walnut', 'Walnut wood'], ['other', 'Other']], f.craft) + '</select>') +
      '<button class="btn secondary" type="submit">' + icon('search', 15) + ' Filter</button>'
    );
    if (!d) return filter + (state.loading.repairs ? loadingBlock('Loading repair requests…') : emptyBlock('Repair requests unavailable', 'Refresh to try again.'));
    const rows = (d.repair_requests || []).map(function (r) {
      return '<tr>' +
        '<td><div class="cell-main">' + esc(r.repair_no || '—') + '</div><div class="cell-sub">' + esc(fmtDate(r.created_at)) + '</div></td>' +
        '<td><div class="cell-main">' + esc(r.name || '—') + '</div><div class="cell-sub">' + esc([r.email, r.phone].filter(Boolean).join(' · ')) + '</div></td>' +
        '<td><div class="cell-main">' + esc(r.item || '—') + '</div><div class="cell-sub">' + esc(labelFor(r.craft)) + '</div></td>' +
        '<td style="max-width:260px"><div class="cell-main">' + esc(r.issue || '') + '</div><div class="cell-sub">' + esc(r.details || '') + '</div></td>' +
        '<td>' + pill(r.status) + '</td>' +
        '<td class="actions"><button type="button" class="btn small secondary" data-act="repair-open" data-id="' + escAttr(r.id) + '">' + icon('eye', 14) + ' Open</button></td>' +
      '</tr>';
    }).join('');
    return filter + '<div class="card">' + (rows ? '<div class="table-wrap"><table class="table"><thead><tr><th>Repair</th><th>Customer</th><th>Piece</th><th>Issue</th><th>Status</th><th class="actions">View</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : emptyBlock('No repair requests', 'Nothing matches this filter.')) + '</div>';
  }
  async function openRepair(id) {
    modalLoading('repair', 'Repair request');
    state.modal.id = id;
    try {
      const res = await api('/repair-requests/' + encodeURIComponent(id));
      if (!state.modal || state.modal.type !== 'repair') return;
      state.modal = { type: 'repair', id: id, data: res.repair || {} };
      renderModal();
    } catch (err) { if (state.modal && state.modal.type === 'repair') modalError('repair', 'Repair request', errMessage(err)); }
  }
  function renderRepairModal(m) {
    if (m.loading) return modalShell(m.title || 'Repair request', 'Loading…', loadingBlock('Fetching repair details…'), '');
    if (m.error) return modalShell(m.title || 'Repair request', '', errorBanner(m.error) + '<button type="button" class="btn secondary" data-act="close-modal">Close</button>', '');
    const r = m.data || {};
    const allowed = REPAIR_TRANSITIONS[r.status] || [];
    const statusOptions = [['', 'Keep ' + labelFor(r.status)]].concat(allowed.map(function (s) { return [s, labelFor(s)]; }));
    const photos = Array.isArray(r.photo_urls) ? r.photo_urls.filter(function (u) { return safeImage(u); }) : [];
    const body =
      '<div class="page-toolbar"><div class="chips">' + pill(r.status) + '<span class="pill muted">' + esc(r.repair_no || '') + '</span><span class="pill info">' + esc(labelFor(r.craft)) + '</span></div></div>' +
      '<div class="kv-grid">' +
        kv('Customer', esc(r.name || '—')) +
        kv('Contact', (r.email ? '<a class="text-link" href="mailto:' + escAttr(r.email) + '">' + esc(r.email) + '</a>' : '') + (r.phone ? '<br><a class="text-link" href="tel:' + escAttr(r.phone) + '">' + esc(r.phone) + '</a>' : '')) +
        kv('Piece', esc(r.item || '—')) +
        kv('Order / product', esc([r.order_no, r.product_id].filter(Boolean).join(' · ') || '—')) +
        kv('Issue', esc(r.issue || '—'), 'span-2') +
        kv('Details', esc(r.details || '—'), 'span-2') +
        kv('Opened', esc(fmtDate(r.created_at))) +
        (r.resolved_at ? kv('Resolved', esc(fmtDate(r.resolved_at))) : '') +
      '</div>' +
      (photos.length ? '<div class="modal-section"><h3>Photos</h3><div class="photo-row">' + photos.map(function (u) { return '<a href="' + escAttr(safeImage(u)) + '" target="_blank" rel="noopener"><img src="' + escAttr(safeImage(u)) + '" alt="Repair photo"></a>'; }).join('') + '</div></div>' : '') +
      (r.admin_note ? bannerBox('warn', '<strong>Admin note:</strong> ' + esc(r.admin_note)) : '') +
      '<form class="panel-sub" data-form="repair-save" data-id="' + escAttr(r.id) + '"><h4>Workshop update</h4><div class="form-grid">' +
        field('Next status', '<select class="select" name="status"' + (allowed.length ? '' : ' disabled') + '>' + options(statusOptions, '') + '</select>', allowed.length ? 'Customer is emailed when the status changes.' : 'No further status changes.') +
        field('Quote amount (₹)', '<input class="input" type="number" name="quote_amount" min="0" step="0.01" value="' + escAttr(r.quote_amount == null ? '' : r.quote_amount) + '" placeholder="Optional">', 'Share an estimate before asking for approval.') +
        field('Admin note', '<textarea class="textarea" name="admin_note" rows="3" placeholder="Internal note (max 1000 chars)">' + esc(r.admin_note || '') + '</textarea>', '', 'span-2') +
      '</div><div class="form-actions"><button class="btn primary small" type="submit">Save repair request</button><button class="btn danger-outline small" type="button" data-act="repair-delete" data-id="' + escAttr(r.id) + '">Delete request</button></div></form>';
    return modalShell('Repair ' + (r.repair_no || ''), 'Opened ' + fmtDate(r.created_at), body, '');
  }

  /* Contact inbox */
  async function loadContact() {
    const f = state.filters.contact;
    state.data.contact = await api('/contact-messages', { query: { limit: 100, status: f.status } });
  }
  function renderContact() {
    const f = state.filters.contact;
    const d = state.data.contact;
    const filter = filterForm('contact',
      field('Status', '<select class="select" name="status" data-auto>' + options([['', 'All messages'], ['new', 'New'], ['read', 'Read'], ['replied', 'Replied'], ['spam', 'Spam'], ['closed', 'Closed']], f.status) + '</select>') +
      '<button class="btn secondary" type="submit">' + icon('search', 15) + ' Filter</button>'
    );
    if (!d) return filter + (state.loading.contact ? loadingBlock('Loading contact messages…') : emptyBlock('Contact inbox unavailable', 'Refresh to try again.'));
    const rows = (d.messages || []).map(function (msg) {
      return '<tr>' +
        '<td><div class="cell-main">' + esc(msg.name || '—') + '</div><div class="cell-sub">' + esc([msg.email, msg.phone].filter(Boolean).join(' · ')) + '</div></td>' +
        '<td><div class="cell-main">' + esc(msg.subject || '(No subject)') + '</div><div class="cell-sub" style="max-width:320px">' + esc(msg.message || '') + '</div></td>' +
        '<td class="nowrap">' + esc(fmtDate(msg.created_at)) + '</td>' +
        '<td>' + pill(msg.status) + '</td>' +
        '<td class="actions"><button type="button" class="btn small secondary" data-act="contact-open" data-id="' + escAttr(msg.id) + '">' + icon('eye', 14) + ' Open</button></td>' +
      '</tr>';
    }).join('');
    return filter + '<div class="card">' + (rows ? '<div class="table-wrap"><table class="table"><thead><tr><th>From</th><th>Message</th><th>Received</th><th>Status</th><th class="actions">View</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : emptyBlock('Inbox empty', 'No contact messages match this filter.')) + '</div>';
  }
  async function openContact(id) {
    modalLoading('contact', 'Message');
    state.modal.id = id;
    try {
      const res = await api('/contact-messages/' + encodeURIComponent(id));
      if (!state.modal || state.modal.type !== 'contact') return;
      state.modal = { type: 'contact', id: id, data: res.message || {} };
      renderModal();
    } catch (err) { if (state.modal && state.modal.type === 'contact') modalError('contact', 'Message', errMessage(err)); }
  }
  function renderContactModal(m) {
    if (m.loading) return modalShell(m.title || 'Message', 'Loading…', loadingBlock('Fetching message…'), '');
    if (m.error) return modalShell(m.title || 'Message', '', errorBanner(m.error) + '<button type="button" class="btn secondary" data-act="close-modal">Close</button>', '');
    const c = m.data || {};
    const body =
      '<div class="page-toolbar"><div class="chips">' + pill(c.status) + '<span class="pill muted">' + esc(fmtDate(c.created_at)) + '</span></div><div class="toolbar-actions">' +
        (c.email ? '<a class="btn small secondary" href="mailto:' + escAttr(c.email) + '?subject=' + escAttr('Re: ' + (c.subject || 'Your message to Kashmir Emporium')) + '">' + icon('contact', 14) + ' Reply by email</a>' : '') +
      '</div></div>' +
      '<div class="kv-grid">' +
        kv('From', esc(c.name || '—')) +
        kv('Contact', (c.email ? '<a class="text-link" href="mailto:' + escAttr(c.email) + '">' + esc(c.email) + '</a>' : '') + (c.phone ? '<br><a class="text-link" href="tel:' + escAttr(c.phone) + '">' + esc(c.phone) + '</a>' : '')) +
        kv('Subject', esc(c.subject || '—'), 'span-2') +
      '</div>' +
      '<div class="modal-section"><h3>Message</h3><div class="note-box plain">' + esc(c.message || '') + '</div></div>' +
      '<form class="panel-sub" data-form="contact-save" data-id="' + escAttr(c.id) + '"><h4>Triage</h4><div class="form-grid">' +
        field('Status', '<select class="select" name="status">' + options([['new', 'New'], ['read', 'Read'], ['replied', 'Replied'], ['spam', 'Spam'], ['closed', 'Closed']], c.status) + '</select>') +
        field('Admin note', '<input class="input" name="admin_note" value="' + escAttr(c.admin_note || '') + '" placeholder="Internal note (max 1000 chars)">', '', 'span-2') +
      '</div><div class="form-actions"><button class="btn primary small" type="submit">Save message</button><button class="btn danger-outline small" type="button" data-act="contact-delete" data-id="' + escAttr(c.id) + '">Delete message</button></div></form>';
    return modalShell(c.subject || 'Message from ' + (c.name || 'customer'), c.email || c.phone || '', body, '');
  }

  /* Payments */
  async function loadPayments() {
    const f = state.filters.payments;
    state.data.payments = await api('/payments', { query: { limit: 50, status: f.status, provider: f.provider } });
  }
  function renderPayments() {
    const f = state.filters.payments;
    const d = state.data.payments;
    const filter = filterForm('payments',
      field('Status', '<select class="select" name="status" data-auto>' + options([['', 'All statuses'], ['pending', 'Pending'], ['created', 'Created'], ['pending_verification', 'Pending verification'], ['authorized', 'Authorised'], ['captured', 'Captured'], ['verified', 'Verified'], ['failed', 'Failed'], ['refunded', 'Refunded'], ['partially_refunded', 'Partially refunded'], ['cancelled', 'Cancelled']], f.status) + '</select>') +
      field('Provider', '<select class="select" name="provider" data-auto>' + options([['', 'All providers'], ['razorpay', 'Razorpay'], ['upi', 'UPI'], ['bank_transfer', 'Bank transfer'], ['manual', 'Manual']], f.provider) + '</select>') +
      '<button class="btn secondary" type="submit">' + icon('search', 15) + ' Filter</button>'
    );
    if (!d) return filter + (state.loading.payments ? loadingBlock('Loading payments…') : emptyBlock('Payments unavailable', 'Refresh to try again.'));
    const rows = (d.payments || []).map(function (p) {
      const oi = p.order_info || {};
      const ref = p.razorpay_payment_id || p.utr || p.bank_reference || p.razorpay_order_id || '—';
      return '<tr>' +
        '<td><div class="cell-main">' + esc(oi.order_no || '—') + '</div><div class="cell-sub">' + esc(ref) + '</div></td>' +
        '<td><div class="cell-main">' + esc(oi.customer_name || '—') + '</div><div class="cell-sub">' + esc(oi.email || '') + '</div></td>' +
        '<td class="num nowrap"><strong>' + money(p.amount) + '</strong></td>' +
        '<td>' + esc(paymentLabel(p.provider)) + '</td>' +
        '<td>' + pill(p.status) + '</td>' +
        '<td class="nowrap column-hide">' + esc(fmtDate(p.created_at)) + '</td>' +
        '<td class="actions"><button type="button" class="btn small secondary" data-act="payment-open" data-id="' + escAttr(p.id) + '">' + icon('eye', 14) + ' Open</button></td>' +
      '</tr>';
    }).join('');
    return filter + '<div class="card">' + (rows ? '<div class="table-wrap"><table class="table"><thead><tr><th>Order / Reference</th><th>Customer</th><th class="num">Amount</th><th>Provider</th><th>Status</th><th class="column-hide">Created</th><th class="actions">View</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : emptyBlock('No payments found', 'Nothing matches this filter.')) + '</div>';
  }
  async function openPayment(id) {
    modalLoading('payment', 'Payment');
    state.modal.id = id;
    try {
      const res = await api('/payments/' + encodeURIComponent(id));
      if (!state.modal || state.modal.type !== 'payment') return;
      state.modal = { type: 'payment', id: id, data: res };
      renderModal();
    } catch (err) { if (state.modal && state.modal.type === 'payment') modalError('payment', 'Payment', errMessage(err)); }
  }
  async function refreshPaymentModal(id) {
    try { const res = await api('/payments/' + encodeURIComponent(id)); if (state.modal && state.modal.type === 'payment' && state.modal.id === id) { state.modal = { type: 'payment', id: id, data: res }; renderModal(); } } catch (e) {}
    loadRoute(true);
  }
  function paymentRefs(p) {
    return [
      ['Provider reference', p.razorpay_payment_id],
      ['Order reference', p.razorpay_order_id],
      ['UPI ID', p.upi_id],
      ['UTR', p.utr],
      ['Bank reference', p.bank_reference],
      ['Verified at', p.verified_at ? fmtDate(p.verified_at) : null]
    ].filter(function (r) { return r[1]; });
  }
  function renderPaymentModal(m) {
    if (m.loading) return modalShell(m.title || 'Payment', 'Loading…', loadingBlock('Fetching payment…'), '');
    if (m.error) return modalShell(m.title || 'Payment', '', errorBanner(m.error) + '<button type="button" class="btn secondary" data-act="close-modal">Close</button>', '');
    const d = m.data || {};
    const p = d.payment || {};
    const o = d.order || {};
    const isPaid = o.payment_status === 'paid' || ['verified', 'captured', 'refunded', 'partially_refunded'].indexOf(p.status) !== -1;
    const canVerify = !isPaid && o.status !== 'cancelled';
    const canRefund = ['verified', 'captured'].indexOf(p.status) !== -1;
    const canFail = !isPaid && o.status !== 'cancelled' && ['failed', 'cancelled', 'refunded', 'partially_refunded'].indexOf(p.status) === -1;
    const proof = safeHref(p.proof_url) ? '<a class="text-link" href="' + escAttr(safeHref(p.proof_url)) + '" target="_blank" rel="noopener">View uploaded proof</a>' : '';
    const refs = paymentRefs(p);
    const body =
      '<div class="page-toolbar"><div class="chips">' + pill(p.status) + '<span class="pill muted">' + esc(paymentLabel(p.provider)) + '</span></div>' +
        (o.id ? '<div class="toolbar-actions"><button type="button" class="btn small secondary" data-act="open-order" data-id="' + escAttr(o.id) + '">' + icon('orders', 14) + ' Open order ' + esc(o.order_no || '') + '</button></div>' : '') +
      '</div>' +
      '<div class="kv-grid">' +
        kv('Amount', '<strong>' + money(p.amount) + '</strong>') +
        kv('Payment status', pill(p.status)) +
        kv('Order status', o.status ? pill(o.status) : '—') +
        kv('Order payment status', o.payment_status ? pill(o.payment_status) : '—') +
        kv('Customer', esc(o.customer_name || '—') + (o.email ? ' · ' + esc(o.email) : '')) +
        kv('Recorded', esc(fmtDate(p.created_at))) +
        (refs.length ? refs.map(function (r) { return kv(r[0], esc(r[1])); }).join('') : '') +
        (proof ? kv('Proof', proof, 'span-2') : '') +
      '</div>' +
      (p.notes ? bannerBox('warn', '<strong>Payment notes:</strong> ' + esc(p.notes)) : '') +
      (canVerify ? '<form class="panel-sub" data-form="payment-verify" data-id="' + escAttr(p.id) + '"><h4>Verify payment</h4><div class="field"><label>Note (optional)</label><input class="input" name="note" placeholder="e.g. Bank transfer matched in statement"></div><div class="form-actions"><button class="btn primary small" type="submit">' + icon('check', 14) + ' Mark verified & paid</button>' + (canFail ? '<button class="btn danger-outline small" type="button" data-act="payment-fail-prompt" data-id="' + escAttr(p.id) + '">Mark failed…</button>' : '') + '</div></form>' : '') +
      (!canVerify && canFail ? '<form class="panel-sub" data-form="payment-fail" data-id="' + escAttr(p.id) + '"><h4>Mark payment failed</h4><div class="field"><label>Note (optional)</label><input class="input" name="note" placeholder="Reason for failing this payment"></div><div class="form-actions"><button class="btn danger small" type="submit">Mark failed</button></div></form>' : '') +
      (canRefund ? '<form class="panel-sub" data-form="payment-refund" data-id="' + escAttr(p.id) + '"><h4>Record a refund</h4><p class="cell-sub">Refunds are written to the refund ledger. For Razorpay payments the refund is sent through Razorpay.</p><div class="form-grid">' +
        field('Amount (₹)', '<input class="input" type="number" name="amount" min="0.01" max="' + escAttr(p.amount) + '" step="0.01" value="' + escAttr(p.amount) + '" required>') +
        field('Reference (optional)', '<input class="input" name="reference" placeholder="Bank / Razorpay refund reference">') +
        field('Note (optional)', '<input class="input" name="note" placeholder="Reason or internal note">', '', 'span-2') +
      '</div><div class="form-actions"><button class="btn danger small" type="submit">' + icon('returns', 14) + ' Refund payment</button></div></form>' : '');
    return modalShell('Payment ' + (o.order_no ? '· ' + o.order_no : ''), (p.id || '') + ' · ' + money(p.amount), body, '');
  }
  function promptPaymentFail(id) {
    const note = window.prompt('Why is this payment being marked failed? (optional)');
    if (note === null) return;
    runAction(null, async function () {
      await api('/payments/' + encodeURIComponent(id) + '/fail', { method: 'POST', body: { note: note || undefined } });
      toast('Payment marked failed.', 'success');
      if (state.modal && state.modal.type === 'payment' && state.modal.id === id) await refreshPaymentModal(id);
      else loadRoute(true);
    });
  }

  /* Users */
  async function loadUsers() {
    const f = state.filters.users;
    state.data.users = await api('/admin/users', { query: { limit: 100, q: f.q, role: f.role, is_active: f.is_active } });
  }
  function rolePill(role) {
    const r = String(role || 'customer');
    return '<span class="pill ' + (r === 'superadmin' ? 'brand' : r === 'admin' ? 'info' : 'muted') + '">' + esc(humanize(r)) + '</span>';
  }
  function renderUsers() {
    const f = state.filters.users;
    const d = state.data.users;
    const isSuper = Boolean(state.me && state.me.is_superadmin);
    const filter = filterForm('users',
      field('Search', '<input class="input" type="search" name="q" value="' + escAttr(f.q) + '" placeholder="Name, email or phone">') +
      field('Role', '<select class="select" name="role" data-auto>' + options([['', 'All roles'], ['customer', 'Customer'], ['admin', 'Admin'], ['superadmin', 'Superadmin']], f.role) + '</select>') +
      field('Account', '<select class="select" name="is_active" data-auto>' + options([['', 'Any state'], ['true', 'Active'], ['false', 'Deactivated']], f.is_active) + '</select>') +
      '<button class="btn secondary" type="submit">' + icon('search', 15) + ' Filter</button>'
    );
    const toolbar = '<div class="page-toolbar"><div class="cell-sub">' + (isSuper ? 'Superadmins can create admin accounts, change roles and deactivate accounts.' : 'Only superadmins can create or change admin accounts.') + '</div>' + (isSuper ? '<button type="button" class="btn primary" data-act="user-new">' + icon('plus', 15) + ' New account</button>' : '') + '</div>';
    if (!d) return toolbar + filter + (state.loading.users ? loadingBlock('Loading accounts…') : emptyBlock('Users unavailable', 'Refresh to try again.'));
    const rows = (d.users || []).map(function (u) {
      return '<tr>' +
        '<td><div class="cell-main">' + esc(u.full_name || '—') + '</div><div class="cell-sub">' + esc(u.email || '') + (u.phone ? ' · ' + esc(u.phone) : '') + '</div></td>' +
        '<td>' + rolePill(u.role) + '</td>' +
        '<td>' + (u.is_active !== false ? '<span class="pill success">Active</span>' : '<span class="pill danger">Deactivated</span>') + '</td>' +
        '<td class="nowrap column-hide">' + esc(fmtDate(u.created_at)) + '</td>' +
        '<td class="actions"><button type="button" class="btn small secondary" data-act="user-open" data-id="' + escAttr(u.id) + '">' + icon('eye', 14) + ' Open</button></td>' +
      '</tr>';
    }).join('');
    return toolbar + filter + '<div class="card">' + (rows ? '<div class="table-wrap"><table class="table"><thead><tr><th>Account</th><th>Role</th><th>State</th><th class="column-hide">Joined</th><th class="actions">View</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : emptyBlock('No accounts found', 'Nothing matches this filter.')) + '</div>';
  }
  function openUserNew() {
    state.modal = { type: 'user', mode: 'new' };
    renderModal();
  }
  async function openUser(id) {
    modalLoading('user', 'Account');
    state.modal.id = id;
    try {
      const res = await api('/admin/users/' + encodeURIComponent(id));
      if (!state.modal || state.modal.type !== 'user') return;
      state.modal = { type: 'user', mode: 'edit', id: id, data: res.user || {} };
      renderModal();
    } catch (err) { if (state.modal && state.modal.type === 'user') modalError('user', 'Account', errMessage(err)); }
  }
  function renderUserModal(m) {
    if (m.loading) return modalShell(m.title || 'Account', 'Loading…', loadingBlock('Fetching account…'), '');
    if (m.error) return modalShell(m.title || 'Account', '', errorBanner(m.error) + '<button type="button" class="btn secondary" data-act="close-modal">Close</button>', '');
    if (m.mode === 'new') {
      const body = '<form class="panel-sub" data-form="user-create"><h4>New account</h4><div class="form-grid">' +
        field('Email', '<input class="input" type="email" name="email" required autocomplete="off" placeholder="name@example.com">') +
        field('Password', '<input class="input" type="password" name="password" required minlength="8" maxlength="72" autocomplete="new-password" placeholder="8–72 characters">') +
        field('Full name', '<input class="input" name="full_name" maxlength="120">') +
        field('Phone', '<input class="input" name="phone" maxlength="20" placeholder="+91…">') +
        field('Role', '<select class="select" name="role">' + options([['admin', 'Admin'], ['customer', 'Customer']], 'admin') + '</select>', 'Admin accounts can open this panel.', 'span-2') +
      '</div><div class="form-actions"><button class="btn primary small" type="submit">Create account</button></div></form>';
      return modalShell('New account', 'Accounts created here are pre-confirmed and can sign in immediately.', body, 'narrow');
    }
    const u = m.data || {};
    const me = state.me || {};
    const isSelf = u.id === (me.user && me.user.id);
    const targetSuper = u.role === 'superadmin';
    const canEdit = Boolean(me.is_superadmin) && !isSelf && !targetSuper;
    let manage;
    if (canEdit) {
      manage = '<form class="panel-sub" data-form="user-save" data-id="' + escAttr(u.id) + '"><h4>Manage account</h4><div class="form-grid">' +
        field('Full name', '<input class="input" name="full_name" value="' + escAttr(u.full_name || '') + '" maxlength="120">') +
        field('Phone', '<input class="input" name="phone" value="' + escAttr(u.phone || '') + '" maxlength="20">') +
        field('Role', '<select class="select" name="role">' + options([['customer', 'Customer'], ['admin', 'Admin']], u.role) + '</select>') +
        field('Account state', '<label class="checkbox" style="min-height:39px;align-items:center"><input type="checkbox" name="is_active"' + (u.is_active !== false ? ' checked' : '') + '><span>Active — can sign in</span></label>') +
      '</div><div class="form-actions"><button class="btn primary small" type="submit">Save account</button><button class="btn danger-outline small" type="button" data-act="user-delete" data-id="' + escAttr(u.id) + '" data-email="' + escAttr(u.email || '') + '">Delete account</button></div></form>';
    } else {
      manage = bannerBox('info', isSelf ? 'This is your own account. Profile and password changes are handled from account settings.' : targetSuper ? 'Superadmin accounts are managed through ADMIN_EMAILS and the database.' : 'Only superadmins can edit this account.');
    }
    const body = '<div class="kv-grid">' +
        kv('Account', esc(u.full_name || '—') + '<br><a class="text-link" href="mailto:' + escAttr(u.email || '') + '">' + esc(u.email || '') + '</a>') +
        kv('Role', rolePill(u.role)) +
        kv('Phone', esc(u.phone || '—')) +
        kv('State', u.is_active !== false ? '<span class="pill success">Active</span>' : '<span class="pill danger">Deactivated</span>') +
        kv('Joined', esc(fmtDate(u.created_at))) +
        kv('Orders', numOrDash(u.orders || 0)) +
      '</div>' + manage;
    return modalShell(u.full_name || u.email || 'Account', esc(u.email || ''), body, 'narrow');
  }

  /* Settings */
  async function loadSettings() {
    state.data.settings = await api('/admin/settings');
  }
  function renderSettings() {
    const d = state.data.settings;
    if (!d) return state.loading.settings ? loadingBlock('Loading settings…') : emptyBlock('Settings unavailable', 'Refresh to try again.');
    const store = d.store || {};
    const ship = d.shipping || {};
    const pm = d.payment_methods || {};
    const methodCard = function (key, label, note, helper) {
      const m = pm[key] || {};
      return '<div class="method-card' + (helper ? '' : '') + '">' +
        '<div class="method-head"><div><strong>' + esc(label) + '</strong><small>' + esc(note) + '</small></div>' +
          '<label class="switch"><input type="checkbox" name="' + escAttr(key) + '_enabled"' + (m.enabled ? ' checked' : '') + '><span class="track"></span><span>' + (m.enabled ? 'On' : 'Off') + '</span></label>' +
        '</div>' +
        '<div class="field"><label>Checkout message</label><input class="input" name="' + escAttr(key) + '_message" value="' + escAttr(m.message || '') + '" maxlength="300" placeholder="' + escAttr(helper || 'Shown beside this payment option') + '"></div>' +
      '</div>';
    };
    const bank = pm.bank_transfer || {};
    const bankCard = '<div class="method-card wide">' +
      '<div class="method-head"><div><strong>Bank transfer</strong><small>Manual verification with account details shown at checkout</small></div>' +
        '<label class="switch"><input type="checkbox" name="bank_transfer_enabled"' + (bank.enabled ? ' checked' : '') + '><span class="track"></span><span>' + (bank.enabled ? 'On' : 'Off') + '</span></label>' +
      '</div>' +
      '<div class="form-grid">' +
        field('Account name', '<input class="input" name="bank_account_name" value="' + escAttr(bank.account_name || '') + '" maxlength="120">') +
        field('Account number', '<input class="input" name="bank_account_number" value="' + escAttr(bank.account_number || '') + '" maxlength="40" inputmode="numeric">') +
        field('IFSC', '<input class="input" name="bank_ifsc" value="' + escAttr(bank.ifsc || '') + '" maxlength="20" placeholder="SBIN0001234">') +
        field('Bank name', '<input class="input" name="bank_bank_name" value="' + escAttr(bank.bank_name || '') + '" maxlength="120">') +
        field('Branch', '<input class="input" name="bank_branch" value="' + escAttr(bank.branch || '') + '" maxlength="120">') +
        field('Checkout message', '<input class="input" name="bank_message" value="' + escAttr(bank.message || '') + '" maxlength="300">') +
      '</div>' +
    '</div>';
    return '<div class="card card-pad">' +
        '<h3 class="section-title">Store profile</h3><p class="section-sub" style="margin-bottom:16px">Contact details shown in the footer, invoices and help pages.</p>' +
        '<form data-form="settings-store"><div class="form-grid">' +
          field('Store name', '<input class="input" name="name" value="' + escAttr(store.name || '') + '" required maxlength="300">') +
          field('Phone', '<input class="input" name="phone" value="' + escAttr(store.phone || '') + '" maxlength="300">') +
          field('WhatsApp', '<input class="input" name="whatsapp" value="' + escAttr(store.whatsapp || '') + '" maxlength="300" placeholder="+91…">') +
          field('Email', '<input class="input" type="email" name="email" value="' + escAttr(store.email || '') + '" maxlength="300">') +
          field('Address', '<textarea class="textarea" name="address" rows="2" maxlength="500">' + esc(store.address || '') + '</textarea>', '', 'span-2') +
          field('Opening hours', '<input class="input" name="hours" value="' + escAttr(store.hours || '') + '" maxlength="300">') +
          field('Instagram URL', '<input class="input" type="url" name="instagram" value="' + escAttr(store.instagram || '') + '" maxlength="300">') +
        '</div><div class="form-actions" style="margin-top:14px"><button class="btn primary small" type="submit">Save store profile</button></div></form>' +
      '</div>' +
      '<div class="card card-pad">' +
        '<h3 class="section-title">Shipping &amp; COD stock hold</h3><p class="section-sub" style="margin-bottom:16px">Flat shipping and free-shipping threshold apply at checkout. COD stock holds expire after the set hours.</p>' +
        '<form data-form="settings-shipping"><div class="form-grid">' +
          field('Flat shipping (₹)', '<input class="input" type="number" name="flat" min="0" step="0.01" value="' + escAttr(ship.flat == null ? 0 : ship.flat) + '" required>') +
          field('Free shipping from (₹)', '<input class="input" type="number" name="free_from" min="0" step="0.01" value="' + escAttr(ship.free_from == null ? 0 : ship.free_from) + '" required>', 'Set 0 for free shipping on every order.') +
          field('COD stock hold (hours)', '<input class="input" type="number" name="cod_reserve_hours" min="1" max="168" step="1" value="' + escAttr(ship.cod_reserve_hours == null ? 24 : ship.cod_reserve_hours) + '" required>', 'Whole hours from 1 to 168. Unshipped COD orders release held stock when this lapses.') +
        '</div><div class="form-actions" style="margin-top:14px"><button class="btn primary small" type="submit">Save shipping</button></div></form>' +
      '</div>' +
      '<div class="card card-pad">' +
        '<h3 class="section-title">Payment methods</h3><p class="section-sub" style="margin-bottom:16px">Turn methods on or off and edit the note customers see at checkout. UPI, card and Razorpay need Razorpay keys configured; bank transfer needs account details.</p>' +
        '<form data-form="settings-payment"><div class="method-grid">' +
          methodCard('cod', 'Cash on delivery', 'Pay in cash when the order arrives.') +
          methodCard('razorpay', 'Razorpay checkout', 'Full Razorpay checkout: cards, UPI, netbanking, wallets and EMI.') +
          methodCard('upi', 'UPI via Razorpay', 'UPI intent / QR through Razorpay.') +
          methodCard('card', 'Card via Razorpay', 'Credit, debit and ATM cards through Razorpay.') +
          bankCard +
        '</div><div class="form-actions" style="margin-top:16px"><button class="btn primary small" type="submit">Save payment methods</button></div></form>' +
      '</div>';
  }

  /* Handlers */
  function formValues(form) {
    const out = {};
    const fd = new FormData(form);
    fd.forEach(function (v, k) { out[k] = typeof v === 'string' ? v.trim() : v; });
    return out;
  }
  function readFileAsDataUrl(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || '')); };
      reader.onerror = function () { reject(new Error('Could not read that file.')); };
      reader.readAsDataURL(file);
    });
  }
  async function runAction(btn, fn) {
    if (btn) btn.disabled = true;
    try { await fn(); }
    catch (err) { if (!err || err.status !== 401) toast(errMessage(err), 'error'); }
    finally { if (btn && btn.isConnected) btn.disabled = false; }
  }
  function updatePreview(input) {
    const src = safeImage(input.value);
    if (input.dataset.preview === 'main') {
      const img = document.getElementById('pf-image-preview');
      if (img) { img.src = src; img.hidden = !src; }
    } else if (input.dataset.preview === 'gallery') {
      const row = input.closest('.gallery-row');
      const img = row && row.querySelector('.gallery-preview');
      if (img) { img.src = src; img.hidden = !src; }
    }
  }
  async function handleFileUpload(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    if (file.size > 6 * 1024 * 1024) {
      toast('Image must be 6 MB or smaller.', 'error');
      input.value = '';
      return;
    }
    const scope = input.closest('.gallery-row') || input.closest('form') || document;
    const selector = input.dataset.uploadTarget || '';
    const target = scope.querySelector(selector) || document.querySelector(selector);
    const status = document.getElementById('pf-image-status');
    try {
      if (status && target && target.id === 'pf-image-src') status.textContent = 'Uploading…';
      const dataUrl = await readFileAsDataUrl(file);
      const res = await api('/upload', { method: 'POST', body: { name: file.name, data: dataUrl } });
      if (!res || !res.src || !target) throw new Error('Upload did not return an image URL.');
      target.value = res.src;
      updatePreview(target);
      toast('Image uploaded.', 'success');
    } catch (err) {
      if (!err || err.status !== 401) toast(errMessage(err), 'error');
    } finally {
      if (status) status.textContent = 'JPEG, PNG, WebP, GIF or AVIF · max 6 MB';
      input.value = '';
    }
  }
  async function refreshReturnModal(id) {
    try {
      const res = await api('/returns/' + encodeURIComponent(id));
      if (state.modal && state.modal.type === 'return' && state.modal.id === id) { state.modal = { type: 'return', id: id, data: res }; renderModal(); }
    } catch (e) {}
    loadRoute(true);
  }
  async function refreshRepairModal(id) {
    try {
      const res = await api('/repair-requests/' + encodeURIComponent(id));
      if (state.modal && state.modal.type === 'repair' && state.modal.id === id) { state.modal = { type: 'repair', id: id, data: res.repair || {} }; renderModal(); }
    } catch (e) {}
    loadRoute(true);
  }
  async function refreshContactModal(id) {
    try {
      const res = await api('/contact-messages/' + encodeURIComponent(id));
      if (state.modal && state.modal.type === 'contact' && state.modal.id === id) { state.modal = { type: 'contact', id: id, data: res.message || {} }; renderModal(); }
    } catch (e) {}
    loadRoute(true);
  }

  async function handleClick(act, el) {
    const id = el.dataset.id || '';
    switch (act) {
      case 'toggle-nav': state.navOpen = !state.navOpen; render(); break;
      case 'close-nav': state.navOpen = false; render(); break;
      case 'refresh': await loadRoute(false); break;
      case 'logout':
        try { await api('/auth/logout', { method: 'POST', body: {}, noRetry: true }); } catch (e) {}
        clearSession(); state.authError = ''; state.modal = null; state.data = {}; state.productForm = null; render();
        break;
      case 'range': {
        const today = new Date();
        let from;
        if (el.dataset.month) from = new Date(today.getFullYear(), today.getMonth(), 1);
        else { from = new Date(today); from.setDate(today.getDate() - (Math.max(1, Number(el.dataset.range) || 30) - 1)); }
        state.filters.dashboard = { from: isoDate(from), to: isoDate(today) };
        await loadRoute(false);
        break;
      }
      case 'page': {
        const view = el.dataset.view;
        if (state.filters[view]) state.filters[view].offset = Number(el.dataset.offset) || 0;
        await loadRoute(false);
        break;
      }
      case 'open-order': await openOrder(id); break;
      case 'open-payment': await openPayment(id); break;
      case 'open-return': await openReturn(id); break;
      case 'open-repair': await openRepair(id); break;
      case 'open-contact': await openContact(id); break;
      case 'cancel-order': {
        if (!window.confirm('Cancel this order? Held stock will be released and pending payments cancelled.')) break;
        await api('/orders/' + encodeURIComponent(id) + '/cancel', { method: 'POST', body: { reason: 'Cancelled by store admin' } });
        toast('Order cancelled.', 'success');
        await refreshOrderModal(id);
        break;
      }
      case 'delete-order': {
        if (!window.confirm('Permanently delete this cancelled order? This cannot be undone.')) break;
        await api('/orders/' + encodeURIComponent(id), { method: 'DELETE' });
        toast('Order deleted.', 'success');
        state.modal = null; await loadRoute(true);
        break;
      }
      case 'delete-product': {
        const name = el.dataset.name || id;
        if (!window.confirm('Delete "' + name + '" from the live catalogue? This cannot be undone.')) break;
        await api('/products/' + encodeURIComponent(id), { method: 'DELETE' });
        toast('Piece deleted.', 'success');
        if (el.dataset.fromEditor) {
          state.productForm = null;
          if (location.hash === '#/products') onRoute(); else location.hash = '#/products';
        } else {
          await loadRoute(true);
        }
        break;
      }
      case 'add-gallery-row': {
        const box = document.getElementById('gallery-rows');
        if (box) box.insertAdjacentHTML('beforeend', galleryRowHtml({}));
        break;
      }
      case 'remove-gallery-row': {
        const row = el.closest('.gallery-row');
        if (row) row.remove();
        break;
      }
      case 'inventory-track': openInventoryTrack(); break;
      case 'inventory-edit': openInventoryEdit(id, el.dataset.variant || ''); break;
      case 'inventory-adjust': {
        const delta = Number(el.dataset.delta) || 0;
        await api('/admin/inventory/adjust', { method: 'POST', body: { product_id: id, variant: el.dataset.variant || '', delta: delta } });
        toast(delta > 0 ? 'Stock increased by 1.' : 'Stock reduced by 1.', 'success');
        await loadRoute(true);
        break;
      }
      case 'inventory-remove': {
        if (!window.confirm('Stop tracking stock for this piece/variant? It will be treated as unlimited.')) break;
        const variant = el.dataset.variant || '';
        await api('/admin/inventory/' + encodeURIComponent(id) + '?variant=' + encodeURIComponent(variant), { method: 'DELETE' });
        toast('Stock tracking removed.', 'success');
        state.modal = null; await loadRoute(true);
        break;
      }
      case 'coupon-new': openCouponNew(); break;
      case 'coupon-edit': await openCouponEdit(id); break;
      case 'coupon-delete': {
        const code = el.dataset.code || 'this coupon';
        if (!window.confirm('Delete coupon ' + code + '? This cannot be undone.')) break;
        await api('/coupons/' + encodeURIComponent(id), { method: 'DELETE' });
        toast('Coupon deleted.', 'success');
        if (state.modal && state.modal.type === 'coupon') state.modal = null;
        await loadRoute(true);
        break;
      }
      case 'review-open': await openReview(id); break;
      case 'review-status': {
        const status = el.dataset.status;
        await api('/admin/reviews/' + encodeURIComponent(id), { method: 'PATCH', body: { status: status } });
        toast('Review marked ' + labelFor(status).toLowerCase() + '.', 'success');
        await loadRoute(true);
        break;
      }
      case 'review-delete': {
        if (!window.confirm('Delete this review permanently?')) break;
        await api('/admin/reviews/' + encodeURIComponent(id), { method: 'DELETE' });
        toast('Review deleted.', 'success');
        state.modal = null; await loadRoute(true);
        break;
      }
      case 'return-open': await openReturn(id); break;
      case 'repair-open': await openRepair(id); break;
      case 'repair-delete': {
        if (!window.confirm('Delete this repair request permanently?')) break;
        await api('/repair-requests/' + encodeURIComponent(id), { method: 'DELETE' });
        toast('Repair request deleted.', 'success');
        state.modal = null; await loadRoute(true);
        break;
      }
      case 'contact-open': await openContact(id); break;
      case 'contact-delete': {
        if (!window.confirm('Delete this contact message permanently?')) break;
        await api('/contact-messages/' + encodeURIComponent(id), { method: 'DELETE' });
        toast('Message deleted.', 'success');
        state.modal = null; await loadRoute(true);
        break;
      }
      case 'payment-open': await openPayment(id); break;
      case 'payment-fail-prompt': promptPaymentFail(id); break;
      case 'user-new': openUserNew(); break;
      case 'user-open': await openUser(id); break;
      case 'user-delete': {
        const email = el.dataset.email || 'this account';
        if (!window.confirm('Delete ' + email + '? The auth account and profile are removed permanently.')) break;
        await api('/admin/users/' + encodeURIComponent(id), { method: 'DELETE' });
        toast('Account deleted.', 'success');
        state.modal = null; await loadRoute(true);
        break;
      }
      default: break;
    }
  }

  async function handleFilters(form) {
    const view = form.dataset.view;
    if (!view || !state.filters[view]) return;
    const vals = formValues(form);
    if (view === 'inventory') {
      state.filters.inventory = { q: vals.q || '', low_stock: vals.stock_state === 'low' ? '1' : '', out_of_stock: vals.stock_state === 'out' ? '1' : '' };
    } else {
      state.filters[view] = Object.assign({}, state.filters[view], vals, { offset: 0 });
    }
    await loadRoute(false);
  }
  async function handleLogin(form) {
    const vals = formValues(form);
    state.authError = '';
    try {
      if (!vals.email || !vals.password) throw makeError('Enter your email and password.', 400, 'validation_error');
      const body = { email: vals.email.toLowerCase(), password: vals.password };
      if (state.turnstileToken) body.turnstile_token = state.turnstileToken;
      const data = await rawFetch('/auth/login', { method: 'POST', body: body, auth: false });
      const sess = data && data.session;
      if (!sess || !sess.access_token) throw makeError('Sign in failed. Please try again.', 500, 'login_failed');
      writeSession({
        access_token: sess.access_token,
        refresh_token: sess.refresh_token || '',
        expires_at: sess.expires_at || 0,
        email: (data.user && data.user.email) || body.email
      });
      const me = await api('/auth/me', { noRetry: true });
      if (!me || !me.is_admin) throw makeError('That account does not have admin access.', 403, 'not_admin');
      state.me = me;
      state.authError = '';
      state.modal = null;
      if (!location.hash || location.hash === '#/' || location.hash === '#') history.replaceState(null, '', '#/dashboard');
      onRoute();
    } catch (err) {
      clearSession();
      state.me = null;
      state.authError = err && err.code === 'email_not_verified'
        ? 'Please verify your email address before signing in. Use the verification link sent to your inbox, then try again.'
        : errMessage(err);
      render();
    }
  }
  async function handleSubmit(form) {
    const kind = form.dataset.form;
    const id = form.dataset.id || '';
    if (kind === 'login') { await handleLogin(form); return; }
    if (kind === 'filters') { await handleFilters(form); return; }
    const vals = formValues(form);
    switch (kind) {
      case 'order-status': {
        const res = await api('/orders/' + encodeURIComponent(id) + '/status', { method: 'PATCH', body: { status: vals.status, note: vals.note || undefined } });
        toast(res && res.changed === false ? 'Order status unchanged.' : 'Order status updated.', 'success');
        await refreshOrderModal(id);
        break;
      }
      case 'order-notes':
        await api('/orders/' + encodeURIComponent(id), { method: 'PATCH', body: { admin_notes: vals.notes || '' } });
        toast('Internal note saved.', 'success');
        await refreshOrderModal(id);
        break;
      case 'shipment': {
        const shipmentId = form.dataset.shipmentId || '';
        const body = { carrier: vals.carrier || '', tracking_number: vals.tracking_number || '', tracking_url: vals.tracking_url || '', status: vals.status || 'pending', notes: vals.notes || '' };
        if (shipmentId) await api('/shipments/' + encodeURIComponent(shipmentId), { method: 'PATCH', body: body });
        else await api('/orders/' + encodeURIComponent(id) + '/shipment', { method: 'POST', body: body });
        toast(shipmentId ? 'Shipment updated.' : 'Shipment created — order marked shipped.', 'success');
        await refreshOrderModal(id);
        break;
      }
      case 'product': {
        const mode = form.dataset.mode;
        const gallery = Array.prototype.slice.call(form.querySelectorAll('.gallery-row')).map(function (row) {
          return { src: (row.querySelector('.gallery-src').value || '').trim(), alt: (row.querySelector('.gallery-alt').value || '').trim() };
        }).filter(function (g) { return g.src; });
        const payload = {
          name: vals.name,
          shortName: vals.shortName || vals.name,
          category: vals.category,
          craft: vals.craft || '',
          price: vals.price === '' || vals.price === undefined ? null : Number(vals.price),
          image: { src: vals.imageSrc, alt: vals.imageAlt || vals.name },
          gallery: gallery,
          meta: vals.meta || '',
          badge: vals.badge || '',
          description: vals.description || '',
          details: vals.details || '',
          variants: vals.variants || '',
          lead: vals.lead || '',
          featured: Boolean(form.querySelector('[name="featured"]') && form.querySelector('[name="featured"]').checked)
        };
        if (mode === 'new') {
          if (vals.id) payload.id = vals.id;
          const created = await api('/products', { method: 'POST', body: payload });
          toast('Piece created.', 'success');
          state.productForm = null;
          if (created && created.id) {
            if (location.hash === '#/product/' + encodeURIComponent(created.id)) onRoute();
            else location.hash = '#/product/' + encodeURIComponent(created.id);
          } else location.hash = '#/products';
        } else {
          await api('/products/' + encodeURIComponent(form.dataset.id), { method: 'PATCH', body: payload });
          toast('Product saved.', 'success');
          state.productForm = null;
          location.hash = '#/products';
        }
        break;
      }
      case 'inventory-edit': {
        const variant = form.dataset.variant || '';
        await api('/admin/inventory/' + encodeURIComponent(id), { method: 'PATCH', body: { variant: variant, stock: Number(vals.stock), low_stock_threshold: Number(vals.low_stock_threshold) } });
        toast('Stock updated.', 'success');
        state.modal = null; await loadRoute(true);
        break;
      }
      case 'inventory-track': {
        if (!vals.product_id) throw makeError('Choose a piece to track.', 400, 'validation_error');
        await api('/admin/inventory/' + encodeURIComponent(vals.product_id), { method: 'PUT', body: { variant: vals.variant || '', stock: Number(vals.stock), low_stock_threshold: Number(vals.low_stock_threshold) } });
        toast('Stock tracking started.', 'success');
        state.modal = null; await loadRoute(true);
        break;
      }
      case 'coupon-save': {
        const body = {
          description: vals.description || '',
          discount_type: vals.discount_type,
          discount_value: Number(vals.discount_value),
          min_order: vals.min_order === '' ? 0 : Number(vals.min_order),
          max_discount: vals.max_discount === '' ? null : Number(vals.max_discount),
          starts_at: vals.starts_at ? new Date(vals.starts_at).toISOString() : null,
          expires_at: vals.expires_at ? new Date(vals.expires_at).toISOString() : null,
          usage_limit: vals.usage_limit === '' ? null : Number(vals.usage_limit),
          per_user_limit: vals.per_user_limit === '' ? null : Number(vals.per_user_limit),
          is_active: Boolean(form.querySelector('[name="is_active"]') && form.querySelector('[name="is_active"]').checked)
        };
        if (form.dataset.mode === 'new') {
          body.code = (vals.code || '').toUpperCase();
          await api('/coupons', { method: 'POST', body: body });
          toast('Coupon created.', 'success');
        } else {
          await api('/coupons/' + encodeURIComponent(form.dataset.id), { method: 'PATCH', body: body });
          toast('Coupon saved.', 'success');
        }
        state.modal = null; await loadRoute(true);
        break;
      }
      case 'review-save':
        await api('/admin/reviews/' + encodeURIComponent(id), { method: 'PATCH', body: { status: vals.status, rating: Number(vals.rating), title: vals.title || '', body: vals.body || '', author_name: vals.author_name, admin_note: vals.admin_note || '' } });
        toast('Review saved.', 'success');
        state.modal = null; await loadRoute(true);
        break;
      case 'return-save': {
        const body = { admin_note: vals.admin_note || '', refund_reference: vals.refund_reference || '' };
        if (vals.status) body.status = vals.status;
        if (vals.status === 'refunded' && vals.refund_amount !== '') body.refund_amount = Number(vals.refund_amount);
        await api('/returns/' + encodeURIComponent(id), { method: 'PATCH', body: body });
        toast('Return updated.', 'success');
        await refreshReturnModal(id);
        break;
      }
      case 'repair-save': {
        const body = { admin_note: vals.admin_note || '' };
        if (vals.status) body.status = vals.status;
        if (vals.quote_amount !== '') body.quote_amount = Number(vals.quote_amount);
        await api('/repair-requests/' + encodeURIComponent(id), { method: 'PATCH', body: body });
        toast('Repair request updated.', 'success');
        await refreshRepairModal(id);
        break;
      }
      case 'contact-save':
        await api('/contact-messages/' + encodeURIComponent(id), { method: 'PATCH', body: { status: vals.status, admin_note: vals.admin_note || '' } });
        toast('Message updated.', 'success');
        await refreshContactModal(id);
        break;
      case 'payment-verify':
        await api('/payments/' + encodeURIComponent(id) + '/verify', { method: 'POST', body: { note: vals.note || undefined } });
        toast('Payment verified and order marked paid.', 'success');
        await refreshPaymentModal(id);
        break;
      case 'payment-fail':
        await api('/payments/' + encodeURIComponent(id) + '/fail', { method: 'POST', body: { note: vals.note || undefined } });
        toast('Payment marked failed.', 'success');
        await refreshPaymentModal(id);
        break;
      case 'payment-refund': {
        if (!window.confirm('Refund ' + money(Number(vals.amount)) + ' for this payment? This cannot be undone from the admin panel.')) break;
        await api('/payments/' + encodeURIComponent(id) + '/refund', { method: 'POST', body: { amount: Number(vals.amount), reference: vals.reference || undefined, note: vals.note || undefined } });
        toast('Refund recorded.', 'success');
        await refreshPaymentModal(id);
        break;
      }
      case 'user-create':
        await api('/admin/users', { method: 'POST', body: { email: vals.email, password: vals.password, role: vals.role, full_name: vals.full_name || undefined, phone: vals.phone || undefined } });
        toast('Account created.', 'success');
        state.modal = null; await loadRoute(true);
        break;
      case 'user-save':
        await api('/admin/users/' + encodeURIComponent(id), { method: 'PATCH', body: { full_name: vals.full_name || '', phone: vals.phone || '', role: vals.role, is_active: Boolean(form.querySelector('[name="is_active"]') && form.querySelector('[name="is_active"]').checked) } });
        toast('Account saved.', 'success');
        state.modal = null; await loadRoute(true);
        break;
      case 'settings-store':
        await api('/settings/store', { method: 'PUT', body: { name: vals.name, phone: vals.phone || '', whatsapp: vals.whatsapp || '', email: vals.email || '', address: vals.address || '', hours: vals.hours || '', instagram: vals.instagram || '' } });
        toast('Store profile saved.', 'success');
        await loadRoute(true);
        break;
      case 'settings-shipping':
        await api('/settings/shipping', { method: 'PUT', body: { flat: Number(vals.flat), free_from: Number(vals.free_from), cod_reserve_hours: Number(vals.cod_reserve_hours) } });
        toast('Shipping settings saved.', 'success');
        await loadRoute(true);
        break;
      case 'settings-payment': {
        const checked = function (key) { const el = form.querySelector('[name="' + key + '_enabled"]'); return Boolean(el && el.checked); };
        const body = {
          cod: { enabled: checked('cod'), message: vals.cod_message || '' },
          upi: { enabled: checked('upi'), message: vals.upi_message || '' },
          card: { enabled: checked('card'), message: vals.card_message || '' },
          razorpay: { enabled: checked('razorpay'), message: vals.razorpay_message || '' },
          bank_transfer: {
            enabled: checked('bank_transfer'),
            account_name: vals.bank_account_name || '',
            account_number: vals.bank_account_number || '',
            ifsc: vals.bank_ifsc || '',
            bank_name: vals.bank_bank_name || '',
            branch: vals.bank_branch || '',
            message: vals.bank_message || ''
          }
        };
        await api('/settings/payment_methods', { method: 'PUT', body: body });
        toast('Payment methods saved.', 'success');
        await loadRoute(true);
        break;
      }
      default: break;
    }
  }

  document.addEventListener('click', function (e) {
    const closest = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!closest) return;
    const act = closest.dataset.act;
    if (act === 'modal-overlay') {
      if (e.target === closest) closeModal();
      return;
    }
    if (act === 'close-modal') { e.preventDefault(); closeModal(); return; }
    e.preventDefault();
    runAction(closest, function () { return handleClick(act, closest); });
  });
  document.addEventListener('submit', async function (e) {
    const form = e.target.closest ? e.target.closest('form[data-form]') : null;
    if (!form) return;
    e.preventDefault();
    if (form.dataset.busy === '1') return;
    form.dataset.busy = '1';
    const buttons = Array.prototype.slice.call(form.querySelectorAll('button[type="submit"], button:not([type])'));
    buttons.forEach(function (b) { b.disabled = true; });
    try { await handleSubmit(form); }
    catch (err) { if (!err || err.status !== 401) toast(errMessage(err), 'error'); }
    finally {
      form.dataset.busy = '';
      buttons.forEach(function (b) { if (b.isConnected) b.disabled = false; });
    }
  });
  document.addEventListener('input', function (e) {
    const t = e.target;
    if (t && t.matches && t.matches('[data-preview]')) updatePreview(t);
  });
  document.addEventListener('change', function (e) {
    const t = e.target;
    if (!t || !t.matches) return;
    if (t.matches('input[type="file"][data-upload-target]')) {
      handleFileUpload(t);
      return;
    }
    if (t.matches('form[data-form="inventory-track"] select[name="product_id"]')) {
      const form = t.closest('form');
      if (form) trackVariantHint(form);
      return;
    }
    if (t.matches('[data-auto]')) {
      const form = t.closest('form');
      if (form) form.requestSubmit();
    }
  });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.modal) closeModal();
  });
  window.addEventListener('hashchange', function () {
    if (!state.me) return;
    onRoute();
  });

  async function boot() {
    state.booting = true;
    render();
    state.session = readSession();
    if (state.session && state.session.access_token) {
      try {
        const me = await api('/auth/me');
        if (me && me.is_admin) state.me = me;
        else { clearSession(); state.authError = 'That account does not have admin access.'; }
      } catch (err) {
        const message = errMessage(err);
        clearSession();
        if (err && err.status === 403) state.authError = message;
        else if (err && err.status === 401) state.authError = '';
        else state.authError = message;
      }
    }
    state.booting = false;
    if (state.me) {
      if (!location.hash || location.hash === '#/' || location.hash === '#') history.replaceState(null, '', '#/dashboard');
      onRoute();
    } else {
      render();
    }
  }
  boot();
})();
