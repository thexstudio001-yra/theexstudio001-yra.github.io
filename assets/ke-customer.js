(function () {
  'use strict';

  var BASE = '/theexstudio001-yra.github.io';
  var rootEl = null;
  var rootGen = 0;
  var bound = null;

  var ORDER_STATUS = {
    placed: 'Order placed',
    confirmed: 'Confirmed',
    packed: 'Packed',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    returned: 'Returned'
  };
  var PAYMENT_LABELS = {
    cod: 'Cash on delivery',
    upi: 'UPI',
    card: 'Card',
    bank_transfer: 'Bank transfer',
    razorpay: 'Online payment'
  };
  var PAY_STATUS = {
    pending: 'Payment pending',
    pending_verification: 'Payment under verification',
    created: 'Payment started',
    authorized: 'Payment authorized',
    captured: 'Paid',
    verified: 'Paid',
    paid: 'Paid',
    failed: 'Payment failed',
    refunded: 'Refunded',
    partially_refunded: 'Partially refunded',
    cancelled: 'Payment cancelled'
  };
  var RETURN_STATUS = {
    requested: 'Requested',
    approved: 'Approved',
    rejected: 'Rejected',
    received: 'Received',
    refunded: 'Refunded',
    cancelled: 'Cancelled'
  };

  var state = emptyState();

  function emptyState() {
    return {
      view: '',
      session: null,
      profile: null,
      addresses: [],
      orders: [],
      returns: [],
      loading: true,
      error: '',
      notice: '',
      authSuccess: null,
      authMessage: '',
      addressing: false,
      editingAddress: null,
      showAddressForm: false,
      showCancel: false,
      showReturn: false,
      orderDetail: null,
      detailLoading: false,
      detailError: ''
    };
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function money(value) {
    if (typeof window.KE_formatPrice === 'function') {
      try { return window.KE_formatPrice(value); } catch (e) {}
    }
    var n = Number(value);
    if (!isFinite(n)) return '';
    try {
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
    } catch (e) {
      return '\u20B9' + Math.round(n);
    }
  }

  function formatDate(value, withTime) {
    if (!value) return '';
    var d = new Date(value);
    if (isNaN(d.getTime())) return String(value);
    try {
      return d.toLocaleString('en-IN', withTime
        ? { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }
        : { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
      return d.toLocaleString();
    }
  }

  function query(name) {
    try { return String(new URLSearchParams(window.location.search).get(name) || ''); } catch (e) { return ''; }
  }

  function nextPath() {
    var raw = query('next');
    if (!raw || raw.charAt(0) !== '/' || raw.charAt(1) === '/') return '';
    return raw;
  }

  function currentRelative() {
    var path = window.location.pathname || '';
    if (path.indexOf(BASE) === 0) path = path.slice(BASE.length) || '/';
    return path + (window.location.search || '');
  }

  function go(path) {
    window.location.assign(BASE + path);
  }

  function loginHref(next) {
    return BASE + '/login' + (next ? '?next=' + encodeURIComponent(next) : '');
  }

  function registerHref(next) {
    return BASE + '/register' + (next ? '?next=' + encodeURIComponent(next) : '');
  }

  function forgotHref(next) {
    return BASE + '/forgot-password' + (next ? '?next=' + encodeURIComponent(next) : '');
  }

  function setStatus(form, message, kind) {
    var el = form.querySelector('[data-form-status]');
    if (!el) return;
    el.hidden = !message;
    el.textContent = message || '';
    el.className = 'ke-form-status' + (kind ? ' is-' + kind : '');
  }

  function setBusy(form, busy, label) {
    var btn = form.querySelector('button[type="submit"]');
    if (!btn) return;
    if (busy) {
      if (!btn.getAttribute('data-label')) btn.setAttribute('data-label', btn.textContent);
      btn.disabled = true;
      btn.textContent = label || 'Please wait\u2026';
    } else {
      btn.disabled = false;
      btn.textContent = btn.getAttribute('data-label') || 'Submit';
    }
  }

  function takeHuman(action, form) {
    var API = window.KEAPI;
    if (!API || !API.takeTurnstileToken) return '';
    var res = API.takeTurnstileToken(action);
    if (!res.ok) {
      setStatus(form, 'Please complete the human verification check and try again.', 'error');
      return null;
    }
    return res.token || '';
  }

  function resetHuman(action) {
    var API = window.KEAPI;
    if (API && API.resetTurnstile) {
      try { API.resetTurnstile(action); } catch (e) {}
    }
  }

  function accountHref(path) {
    return BASE + path;
  }

  function breadcrumb(label) {
    return '<div class="wrap breadcrumb ke-account-crumb"><a href="' + BASE + '/">Home</a><span>/</span><span>' + esc(label) + '</span></div>';
  }

  function pageHead(eyebrow, title, lede) {
    return '<div class="ke-account-head"><p class="eyebrow">' + esc(eyebrow) + '</p><h1>' + esc(title) + '</h1>' +
      (lede ? '<p class="ke-account-lede">' + lede + '</p>' : '') + '</div>';
  }

  function noticeHtml() {
    var html = '';
    if (state.notice) html += '<div class="ke-account-banner is-ok" role="status">' + esc(state.notice) + '</div>';
    if (state.error) html += '<div class="ke-account-banner is-error" role="alert">' + esc(state.error) + '</div>';
    return html;
  }

  function authAside() {
    return '<aside class="ke-account-card ke-auth-aside">' +
      '<p class="eyebrow">Why create an account</p>' +
      '<h2>Keep your pieces and orders in one place.</h2>' +
      '<ul class="ke-auth-points">' +
      '<li>Save your bag and wishlist across visits.</li>' +
      '<li>Check out faster with saved delivery addresses.</li>' +
      '<li>Track every order, cancel unpaid orders and request returns.</li>' +
      '</ul>' +
      '<p class="ke-account-muted">Need help signing in? Call <a href="tel:+919840168196">+91 98401 68196</a>.</p>' +
      '</aside>';
  }

  function authPage(title, lede, cardHtml) {
    return '<main id="main" class="ke-account-page">' +
      breadcrumb('Account') +
      '<section class="wrap ke-account-shell">' +
      '<div class="ke-account-title">' + pageHead('Kashmir Emporium account', title, lede) + '</div>' +
      '<div class="ke-auth-grid">' + cardHtml + authAside() + '</div>' +
      '</section>' +
      '</main>';
  }

  function turnstileHolder(action) {
    return '<div class="ke-turnstile" data-ke-turnstile="' + action + '"></div>';
  }

  function loginHtml() {
    var next = nextPath();
    var email = query('email');
    return authPage('Sign in', 'Sign in to see your orders, saved addresses and wishlist.', '<section class="ke-account-card ke-auth-card">' +
      '<h2>Welcome back</h2>' +
      '<form class="ke-account-form" data-customer-form="login" data-ke-turnstile-form="login" novalidate>' +
      '<div class="ke-account-field"><label for="ke-login-email">Email</label><input id="ke-login-email" class="ke-co-input" type="email" name="email" required autocomplete="email" value="' + esc(email) + '" placeholder="you@example.com"></div>' +
      '<div class="ke-account-field"><label for="ke-login-password">Password</label><input id="ke-login-password" class="ke-co-input" type="password" name="password" required autocomplete="current-password" minlength="8" placeholder="Your password"></div>' +
      turnstileHolder('login') +
      '<p class="ke-form-status" data-form-status role="status" hidden></p>' +
      '<button class="btn ke-account-submit" type="submit">Sign in</button>' +
      '</form>' +
      '<p class="ke-auth-links"><a href="' + forgotHref(next) + '">Forgot your password?</a></p>' +
      '<p class="ke-auth-links">New to Kashmir Emporium? <a href="' + registerHref(next) + '">Create an account</a></p>' +
      '</section>');
  }

  function registerHtml() {
    var next = nextPath();
    var email = query('email');
    if (state.authSuccess) {
      return authPage('Check your inbox', 'One more step before you can sign in.', '<section class="ke-account-card ke-auth-card">' +
        '<div class="ke-auth-success" role="status"><h2>Check your inbox</h2><p>' + esc(state.authSuccess) + '</p>' +
        '<p class="ke-account-muted">The verification link is valid for a limited time. If it does not arrive, check your spam folder or request a new one below.</p></div>' +
        resendBlock(email) +
        '<div class="ke-account-actions"><a class="btn" href="' + loginHref(next) + (next ? '&' : '?') + 'email=' + encodeURIComponent(email) + '">Go to sign in</a><a class="text-link" href="' + BASE + '/">Continue shopping</a></div>' +
        '</section>');
    }
    return authPage('Create an account', 'Save your bag, wishlist and order history with Kashmir Emporium.', '<section class="ke-account-card ke-auth-card">' +
      '<h2>Your details</h2>' +
      '<form class="ke-account-form" data-customer-form="register" data-ke-turnstile-form="register" novalidate>' +
      '<div class="ke-account-field"><label for="ke-reg-name">Full name</label><input id="ke-reg-name" class="ke-co-input" type="text" name="full_name" required minlength="2" maxlength="120" autocomplete="name" placeholder="Your full name"></div>' +
      '<div class="ke-account-row"><div class="ke-account-field"><label for="ke-reg-email">Email</label><input id="ke-reg-email" class="ke-co-input" type="email" name="email" required autocomplete="email" value="' + esc(email) + '" placeholder="you@example.com"></div>' +
      '<div class="ke-account-field"><label for="ke-reg-phone">Phone <span class="ke-optional">(optional)</span></label><input id="ke-reg-phone" class="ke-co-input" type="tel" name="phone" autocomplete="tel" placeholder="+91 98401 68196"></div></div>' +
      '<div class="ke-account-row"><div class="ke-account-field"><label for="ke-reg-password">Password</label><input id="ke-reg-password" class="ke-co-input" type="password" name="password" required minlength="8" maxlength="72" autocomplete="new-password" placeholder="At least 8 characters"></div>' +
      '<div class="ke-account-field"><label for="ke-reg-confirm">Confirm password</label><input id="ke-reg-confirm" class="ke-co-input" type="password" name="confirm" required minlength="8" maxlength="72" autocomplete="new-password" placeholder="Repeat your password"></div></div>' +
      '<p class="ke-account-muted ke-small">By creating an account you agree to our <a href="' + BASE + '/terms/">Terms</a> and <a href="' + BASE + '/privacy/">Privacy Policy</a>.</p>' +
      turnstileHolder('register') +
      '<p class="ke-form-status" data-form-status role="status" hidden></p>' +
      '<button class="btn ke-account-submit" type="submit">Create account</button>' +
      '</form>' +
      '<p class="ke-auth-links">Already have an account? <a href="' + loginHref(next) + '">Sign in</a></p>' +
      '</section>');
  }

  function forgotHtml() {
    var next = nextPath();
    if (state.authSuccess) {
      return authPage('Check your inbox', 'Password reset requested.', '<section class="ke-account-card ke-auth-card">' +
        '<div class="ke-auth-success" role="status"><h2>Check your inbox</h2><p>' + esc(state.authSuccess) + '</p>' +
        '<p class="ke-account-muted">Open the link in the email to choose a new password. If you do not see it, check your spam folder.</p></div>' +
        '<div class="ke-account-actions"><a class="btn" href="' + loginHref(next) + '">Back to sign in</a><a class="text-link" href="' + BASE + '/contact/">Contact us</a></div>' +
        '</section>');
    }
    return authPage('Forgot your password?', 'Enter your email and we will send you a secure reset link.', '<section class="ke-account-card ke-auth-card">' +
      '<h2>Reset your password</h2>' +
      '<form class="ke-account-form" data-customer-form="forgot" data-ke-turnstile-form="forgot_password" novalidate>' +
      '<div class="ke-account-field"><label for="ke-forgot-email">Email</label><input id="ke-forgot-email" class="ke-co-input" type="email" name="email" required autocomplete="email" placeholder="you@example.com"></div>' +
      turnstileHolder('forgot_password') +
      '<p class="ke-form-status" data-form-status role="status" hidden></p>' +
      '<button class="btn ke-account-submit" type="submit">Send reset link</button>' +
      '</form>' +
      '<p class="ke-auth-links"><a href="' + loginHref(next) + '">Back to sign in</a></p>' +
      '</section>');
  }

  function resendBlock(email) {
    return '<form class="ke-account-form ke-resend-form" data-customer-form="resend" data-ke-turnstile-form="resend_verification" novalidate data-resend-wrap="1">' +
      '<input type="hidden" name="email" value="' + esc(email || '') + '">' +
      turnstileHolder('resend_verification') +
      '<p class="ke-form-status" data-form-status role="status" hidden></p>' +
      '<button class="btn btn--outline" type="submit">Resend verification email</button>' +
      '</form>';
  }

  function signedOutPanel(next, title) {
    return '<main id="main" class="ke-account-page">' + breadcrumb('Account') +
      '<section class="wrap ke-account-shell">' +
      '<div class="ke-account-title">' + pageHead('Kashmir Emporium account', title || 'Sign in to continue', 'Your orders and account details are protected. Sign in to view them.') + '</div>' +
      '<div class="ke-account-card ke-auth-card ke-signedout"><h2>Sign in to your account</h2>' +
      '<p class="ke-account-muted">Sign in with your email and password, or create an account in a few moments.</p>' +
      '<div class="ke-account-actions"><a class="btn" href="' + loginHref(next) + '">Sign in</a><a class="btn btn--outline" href="' + registerHref(next) + '">Create an account</a><a class="text-link" href="' + BASE + '/order/">Track a guest order</a></div>' +
      '</div></section></main>';
  }

  function loadingPanel(label) {
    return '<main id="main" class="ke-account-page">' + breadcrumb('Account') +
      '<section class="wrap ke-account-shell"><div class="ke-account-card"><p class="ke-account-loading" role="status">' + esc(label || 'Loading\u2026') + '</p></div></section></main>';
  }

  function accountTop(session) {
    return '<main id="main" class="ke-account-page">' +
      breadcrumb('Account') +
      '<section class="wrap ke-account-shell">' +
      '<div class="ke-account-heading"><div class="ke-account-title">' +
      pageHead('Kashmir Emporium account', 'Your account', 'Signed in as <strong>' + esc(session && session.user ? session.user.email : '') + '</strong>') +
      '</div><div class="ke-account-head-actions"><a class="btn btn--outline" href="' + BASE + '/orders/">Your orders</a><button class="btn btn--outline" type="button" data-customer-action="logout">Sign out</button></div></div>' +
      noticeHtml();
  }

  function profileCard() {
    var profile = state.profile || {};
    return '<section class="ke-account-card">' +
      '<h2>Profile</h2>' +
      '<form class="ke-account-form" data-customer-form="profile" novalidate>' +
      '<div class="ke-account-field"><label for="ke-acc-name">Full name</label><input id="ke-acc-name" class="ke-co-input" type="text" name="full_name" maxlength="120" autocomplete="name" value="' + esc(profile.full_name || '') + '"></div>' +
      '<div class="ke-account-field"><label for="ke-acc-phone">Phone</label><input id="ke-acc-phone" class="ke-co-input" type="tel" name="phone" maxlength="30" autocomplete="tel" value="' + esc(profile.phone || '') + '" placeholder="+91 98401 68196"></div>' +
      '<div class="ke-account-field"><label for="ke-acc-email">Email</label><input id="ke-acc-email" class="ke-co-input" type="email" value="' + esc(profile.email || (state.session && state.session.user ? state.session.user.email : '')) + '" readonly></div>' +
      '<p class="ke-form-status" data-form-status role="status" hidden></p>' +
      '<button class="btn ke-account-submit" type="submit">Save profile</button>' +
      '</form>' +
      '</section>';
  }

  function passwordCard() {
    return '<section class="ke-account-card">' +
      '<h2>Password</h2>' +
      '<form class="ke-account-form" data-customer-form="password" novalidate>' +
      '<div class="ke-account-field"><label for="ke-cur-pass">Current password</label><input id="ke-cur-pass" class="ke-co-input" type="password" name="current_password" required autocomplete="current-password" minlength="8"></div>' +
      '<div class="ke-account-field"><label for="ke-new-pass">New password</label><input id="ke-new-pass" class="ke-co-input" type="password" name="new_password" required autocomplete="new-password" minlength="8" maxlength="72"></div>' +
      '<div class="ke-account-field"><label for="ke-new-pass2">Confirm new password</label><input id="ke-new-pass2" class="ke-co-input" type="password" name="confirm" required autocomplete="new-password" minlength="8" maxlength="72"></div>' +
      '<p class="ke-form-status" data-form-status role="status" hidden></p>' +
      '<button class="btn ke-account-submit" type="submit">Update password</button>' +
      '</form>' +
      '</section>';
  }

  function addressFormHtml() {
    var a = state.editingAddress || {};
    var editing = !!state.editingAddress;
    return '<form class="ke-account-form ke-address-form" data-customer-form="address" novalidate>' +
      '<input type="hidden" name="id" value="' + esc(a.id || '') + '">' +
      '<div class="ke-account-row"><div class="ke-account-field"><label for="ke-addr-label">Label</label><input id="ke-addr-label" class="ke-co-input" type="text" name="label" maxlength="40" value="' + esc(a.label || 'Home') + '" placeholder="Home / Work"></div>' +
      '<div class="ke-account-field"><label for="ke-addr-name">Full name</label><input id="ke-addr-name" class="ke-co-input" type="text" name="name" required maxlength="120" autocomplete="name" value="' + esc(a.name || (state.profile && state.profile.full_name) || '') + '"></div></div>' +
      '<div class="ke-account-row"><div class="ke-account-field"><label for="ke-addr-phone">Phone</label><input id="ke-addr-phone" class="ke-co-input" type="tel" name="phone" required maxlength="30" autocomplete="tel" value="' + esc(a.phone || (state.profile && state.profile.phone) || '') + '"></div>' +
      '<div class="ke-account-field"><label for="ke-addr-pin">Pincode</label><input id="ke-addr-pin" class="ke-co-input" type="text" name="pincode" required pattern="[0-9]{6}" inputmode="numeric" maxlength="6" autocomplete="postal-code" value="' + esc(a.pincode || '') + '" placeholder="600002"></div></div>' +
      '<div class="ke-account-field"><label for="ke-addr-address">Address</label><input id="ke-addr-address" class="ke-co-input" type="text" name="address" required minlength="3" maxlength="300" autocomplete="address-line1" value="' + esc(a.address || '') + '" placeholder="House / street, area"></div>' +
      '<div class="ke-account-field"><label for="ke-addr-door">Apartment, floor, landmark <span class="ke-optional">(optional)</span></label><input id="ke-addr-door" class="ke-co-input" type="text" name="door" maxlength="120" autocomplete="address-line2" value="' + esc(a.door || '') + '"></div>' +
      '<div class="ke-account-row"><div class="ke-account-field"><label for="ke-addr-city">City</label><input id="ke-addr-city" class="ke-co-input" type="text" name="city" required maxlength="100" autocomplete="address-level2" value="' + esc(a.city || '') + '"></div>' +
      '<div class="ke-account-field"><label for="ke-addr-state">State</label><input id="ke-addr-state" class="ke-co-input" type="text" name="state" required maxlength="100" autocomplete="address-level1" value="' + esc(a.state || '') + '"></div></div>' +
      '<label class="ke-check"><input type="checkbox" name="is_default"' + (a.is_default ? ' checked' : '') + '> Make this my default delivery address</label>' +
      '<p class="ke-form-status" data-form-status role="status" hidden></p>' +
      '<div class="ke-account-actions"><button class="btn" type="submit">' + (editing ? 'Save address' : 'Add address') + '</button>' +
      '<button class="btn btn--outline" type="button" data-customer-action="cancel-address">Cancel</button></div>' +
      '</form>';
  }

  function addressesCard() {
    var list = state.addresses || [];
    var html = '<section class="ke-account-card ke-account-wide"><div class="ke-account-card-head"><div><h2>Saved addresses</h2><p class="ke-account-muted">Use a saved address at checkout or manage them here.</p></div>' +
      '<button class="btn btn--outline" type="button" data-customer-action="new-address">Add address</button></div>';
    if (state.showAddressForm) html += '<div class="ke-address-editor">' + addressFormHtml() + '</div>';
    if (!list.length) {
      html += '<p class="ke-account-empty">No saved addresses yet. Add one now or save one during checkout.</p>';
    } else {
      html += '<div class="ke-address-grid">' + list.map(function (a) {
        return '<article class="ke-address-card">' +
          '<div class="ke-address-card-head"><strong>' + esc(a.label || 'Home') + '</strong>' + (a.is_default ? '<span class="ke-status-pill is-ok">Default</span>' : '') + '</div>' +
          '<p>' + esc(a.name || '') + '</p>' +
          '<p class="ke-account-muted">' + esc([a.door, a.address, a.city, a.state, a.pincode].filter(Boolean).join(', ')) + '</p>' +
          '<p class="ke-account-muted">' + esc(a.phone || '') + '</p>' +
          '<div class="ke-account-inline-actions">' +
          '<button class="btn btn--outline btn--small" type="button" data-customer-action="edit-address" data-id="' + esc(a.id) + '">Edit</button>' +
          (!a.is_default ? '<button class="btn btn--outline btn--small" type="button" data-customer-action="default-address" data-id="' + esc(a.id) + '">Make default</button>' : '') +
          '<button class="btn btn--outline btn--small is-danger" type="button" data-customer-action="delete-address" data-id="' + esc(a.id) + '">Delete</button>' +
          '</div></article>';
      }).join('') + '</div>';
    }
    html += '</section>';
    return html;
  }

  function recentOrdersCard() {
    var list = (state.orders || []).slice(0, 3);
    var html = '<section class="ke-account-card"><div class="ke-account-card-head"><h2>Recent orders</h2><a class="text-link" href="' + BASE + '/orders/">View all</a></div>';
    if (!list.length) {
      html += '<p class="ke-account-empty">You have not placed an order yet. <a href="' + BASE + '/collection/">Browse the collection</a>.</p>';
    } else {
      html += '<ul class="ke-simple-list">' + list.map(function (o) {
        return '<li><div><a href="' + BASE + '/orders/?order=' + encodeURIComponent(o.id) + '">' + esc(o.order_no || 'Order') + '</a>' +
          '<span class="ke-account-muted">' + esc(formatDate(o.placed_at || o.created_at)) + '</span></div>' +
          '<div class="ke-simple-list-right"><strong>' + esc(money(o.total)) + '</strong><span class="ke-status-pill">' + esc(ORDER_STATUS[o.status] || o.status || '') + '</span></div></li>';
      }).join('') + '</ul>';
    }
    html += '</section>';
    return html;
  }

  function returnsCard() {
    var list = state.returns || [];
    return '<section class="ke-account-card"><div class="ke-account-card-head"><h2>Returns</h2></div>' +
      (list.length
        ? '<ul class="ke-simple-list">' + list.map(function (r) {
            return '<li><div><strong>' + esc(r.return_no || 'Return') + '</strong><span class="ke-account-muted">' + esc((r.order_info && r.order_info.order_no) || r.order_no || '') + ' \u00B7 ' + esc(r.reason || '') + '</span></div>' +
              '<span class="ke-status-pill">' + esc(RETURN_STATUS[r.status] || r.status || '') + '</span></li>';
          }).join('') + '</ul>'
        : '<p class="ke-account-empty">No return requests. Delivered or shipped orders can be returned within 7 days from the order page.</p>') +
      '</section>';
  }

  function wishlistCard() {
    return '<section class="ke-account-card ke-account-wide ke-account-cta">' +
      '<div><h2>Saved pieces</h2><p class="ke-account-muted">Your wishlist is saved to your account and stays here when you come back.</p></div>' +
      '<a class="btn btn--outline" href="' + BASE + '/wishlist/">Open wishlist</a>' +
      '</section>';
  }

  function renderAccount() {
    if (!state.session) {
      rootEl.innerHTML = signedOutPanel(currentRelative(), 'Sign in to view your account');
      return;
    }
    if (state.loading) {
      rootEl.innerHTML = loadingPanel('Loading your account\u2026');
      return;
    }
    rootEl.innerHTML = accountTop(state.session) +
      '<div class="ke-account-dashboard">' +
      profileCard() + passwordCard() + addressesCard() + recentOrdersCard() + returnsCard() + wishlistCard() +
      '</div></section></main>';
  }

  function orderCard(o) {
    return '<article class="ke-order-card">' +
      '<div class="ke-order-card-head"><div><p class="ke-order-kicker">Order</p><h2>' + esc(o.order_no || '') + '</h2><p class="ke-account-muted">Placed ' + esc(formatDate(o.placed_at || o.created_at, true)) + '</p></div>' +
      '<span class="ke-status-pill">' + esc(ORDER_STATUS[o.status] || o.status || '') + '</span></div>' +
      '<div class="ke-order-card-meta"><span><strong>' + esc(money(o.total)) + '</strong> total</span><span>' + esc(PAYMENT_LABELS[o.payment_method] || o.payment_method || '') + ' \u00B7 ' + esc(PAY_STATUS[o.payment_status] || o.payment_status || '') + '</span></div>' +
      '<div class="ke-account-inline-actions"><a class="btn btn--outline" href="' + BASE + '/orders/?order=' + encodeURIComponent(o.id) + '">View order &amp; items</a></div>' +
      '</article>';
  }

  function statusPill(status) {
    return '<span class="ke-status-pill">' + esc(ORDER_STATUS[status] || status || '') + '</span>';
  }

  function canCancelOrder(order) {
    if (!order) return false;
    if (['shipped', 'delivered', 'returned', 'cancelled'].indexOf(order.status) !== -1) return false;
    if (order.payment_status === 'paid' || order.payment_status === 'captured' || order.payment_status === 'verified' || order.payment_status === 'refunded' || order.payment_status === 'partially_refunded') return false;
    return true;
  }

  function hasOpenReturn(detail) {
    return ((detail && detail.returns) || []).some(function (r) {
      return ['requested', 'approved', 'received'].indexOf(String(r.status || '').toLowerCase()) !== -1;
    });
  }

  function canReturnOrder(detail) {
    if (!detail || !detail.order || hasOpenReturn(detail)) return false;
    var order = detail.order;
    if (['shipped', 'delivered'].indexOf(order.status) === -1) return false;
    if (order.delivered_at) {
      var age = Date.now() - new Date(order.delivered_at).getTime();
      if (isFinite(age) && age > 7 * 24 * 60 * 60 * 1000) return false;
    }
    return true;
  }

  function orderDetailHtml(detail) {
    var o = detail.order || {};
    var items = detail.items || [];
    var address = o.address || {};
    var shipment = detail.shipment || null;
    var returns = detail.returns || [];
    var html = '<div class="ke-order-detail-head">' +
      '<div><p class="ke-order-kicker">Order ' + esc(o.order_no || '') + '</p><h2>' + esc(money(o.total)) + '</h2><p class="ke-account-muted">Placed ' + esc(formatDate(o.placed_at || o.created_at, true)) + '</p></div>' +
      '<div class="ke-order-detail-status">' + statusPill(o.status) + '<span class="ke-status-pill is-plain">' + esc(PAY_STATUS[o.payment_status] || o.payment_status || '') + '</span></div>' +
      '</div>';
    html += '<div class="ke-order-detail-grid">';
    html += '<section class="ke-order-panel"><h3>Items</h3><ul class="ke-order-items">' + items.map(function (it) {
      return '<li><div><strong>' + esc(it.name || it.product_id || 'Piece') + '</strong>' +
        (it.variant ? '<span class="ke-account-muted">' + esc(it.variant) + '</span>' : '') +
        '<span class="ke-account-muted">Qty ' + esc(it.qty) + ' \u00D7 ' + esc(money(it.unit_price)) + '</span></div>' +
        '<span>' + esc(money(it.line_total)) + '</span></li>';
    }).join('') + '</ul>' +
      '<dl class="ke-order-totals">' +
      '<div><dt>Subtotal</dt><dd>' + esc(money(o.subtotal)) + '</dd></div>' +
      (Number(o.discount) > 0 ? '<div><dt>Discount' + (o.coupon_code ? ' (' + esc(o.coupon_code) + ')' : '') + '</dt><dd>\u2212' + esc(money(o.discount)) + '</dd></div>' : '') +
      '<div><dt>Shipping</dt><dd>' + (Number(o.shipping) > 0 ? esc(money(o.shipping)) : 'Free') + '</dd></div>' +
      '<div class="is-total"><dt>Total</dt><dd>' + esc(money(o.total)) + '</dd></div>' +
      '</dl></section>';
    html += '<section class="ke-order-panel"><h3>Delivery &amp; payment</h3>' +
      '<p><strong>' + esc(o.customer_name || address.name || '') + '</strong><br>' + esc([address.door, address.address, address.city, address.state, address.pincode].filter(Boolean).join(', ')) + '</p>' +
      '<p class="ke-account-muted">' + esc(o.phone || '') + (o.email ? ' \u00B7 ' + esc(o.email) : '') + '</p>' +
      '<p class="ke-account-muted">' + esc(PAYMENT_LABELS[o.payment_method] || o.payment_method || '') + ' \u00B7 ' + esc(PAY_STATUS[o.payment_status] || o.payment_status || '') + '</p>' +
      (shipment ? '<p class="ke-account-muted">Shipment: ' + esc(shipment.carrier || '') + (shipment.tracking_number ? ' \u00B7 ' + esc(shipment.tracking_number) : '') + '</p>' : '') +
      '</section>';
    html += '</div>';
    if (returns.length) {
      html += '<section class="ke-order-panel"><h3>Return requests</h3><ul class="ke-simple-list">' + returns.map(function (r) {
        return '<li><div><strong>' + esc(r.return_no || 'Return') + '</strong><span class="ke-account-muted">' + esc(r.reason || '') + '</span></div><span class="ke-status-pill">' + esc(RETURN_STATUS[r.status] || r.status || '') + '</span></li>';
      }).join('') + '</ul></section>';
    }
    var cancellable = canCancelOrder(o);
    var returnable = canReturnOrder(detail);
    var paid = ['paid', 'captured', 'verified'].indexOf(o.payment_status) !== -1;
    if (o.status === 'shipped' || o.status === 'delivered') {
      html += '<p class="ke-account-muted ke-order-action-note">This order has shipped. ' + (returnable ? 'You can request a return within 7 days of delivery.' : (hasOpenReturn(detail) ? 'A return request is already open for this order.' : 'The online return window has closed. Contact the store for help.')) + '</p>';
    } else if (paid && cancellable) {
      html += '<p class="ke-account-muted ke-order-action-note">This order is already paid. Please <a href="' + BASE + '/contact/">contact the store</a> if you need to cancel it.</p>';
    }
    html += '<div class="ke-order-actions">' +
      (cancellable && !state.showCancel ? '<button class="btn btn--outline is-danger" type="button" data-customer-action="show-cancel">Cancel this order</button>' : '') +
      (returnable && !state.showReturn ? '<button class="btn btn--outline" type="button" data-customer-action="show-return">Request a return</button>' : '') +
      '<a class="btn btn--outline" href="' + BASE + '/orders/">Back to all orders</a>' +
      '<a class="text-link" href="' + BASE + '/contact/">Need help with this order?</a>' +
      '</div>';
    if (state.showCancel && cancellable) {
      html += '<form class="ke-account-form ke-action-form" data-customer-form="cancel-order" novalidate>' +
        '<input type="hidden" name="order_id" value="' + esc(o.id) + '">' +
        '<h3>Cancel order ' + esc(o.order_no || '') + '</h3>' +
        '<div class="ke-account-field"><label for="ke-cancel-reason">Reason <span class="ke-optional">(optional)</span></label><textarea id="ke-cancel-reason" class="ke-co-input" name="reason" rows="2" maxlength="400" placeholder="Tell us why you are cancelling"></textarea></div>' +
        '<p class="ke-form-status" data-form-status role="status" hidden></p>' +
        '<div class="ke-account-actions"><button class="btn is-danger" type="submit">Confirm cancellation</button><button class="btn btn--outline" type="button" data-customer-action="hide-cancel">Keep order</button></div>' +
        '</form>';
    }
    if (state.showReturn && returnable) {
      html += '<form class="ke-account-form ke-action-form" data-customer-form="return" novalidate>' +
        '<input type="hidden" name="order_id" value="' + esc(o.id) + '">' +
        '<h3>Request a return for ' + esc(o.order_no || '') + '</h3>' +
        '<div class="ke-account-field"><label for="ke-return-item">Item <span class="ke-optional">(optional \u2014 leave blank to return the whole order)</span></label><select id="ke-return-item" class="ke-co-input" name="order_item_id"><option value="">Whole order</option>' +
        items.map(function (it) {
          return '<option value="' + esc(it.id) + '">' + esc((it.name || 'Piece') + (it.variant ? ' \u2014 ' + it.variant : '') + ' (qty ' + it.qty + ')') + '</option>';
        }).join('') + '</select></div>' +
        '<div class="ke-account-field"><label for="ke-return-reason">Reason</label><input id="ke-return-reason" class="ke-co-input" type="text" name="reason" required maxlength="200" placeholder="e.g. Damaged on arrival, not as described"></div>' +
        '<div class="ke-account-field"><label for="ke-return-details">Details <span class="ke-optional">(optional)</span></label><textarea id="ke-return-details" class="ke-co-input" name="details" rows="3" maxlength="2000" placeholder="Share anything that helps us process the return"></textarea></div>' +
        '<p class="ke-form-status" data-form-status role="status" hidden></p>' +
        '<div class="ke-account-actions"><button class="btn" type="submit">Submit return request</button><button class="btn btn--outline" type="button" data-customer-action="hide-return">Cancel</button></div>' +
        '</form>';
    }
    return html;
  }

  function renderOrders() {
    if (!state.session) {
      rootEl.innerHTML = signedOutPanel(currentRelative(), 'Sign in to view your orders');
      return;
    }
    var orderId = query('order');
    if (orderId) {
      if (state.detailLoading) {
        rootEl.innerHTML = loadingPanel('Loading order details\u2026');
        return;
      }
      if (state.detailError || !state.orderDetail) {
        rootEl.innerHTML = '<main id="main" class="ke-account-page">' + breadcrumb('Your orders') +
          '<section class="wrap ke-account-shell"><div class="ke-account-title">' + pageHead('Kashmir Emporium account', 'Order details', 'Order <strong>' + esc(orderId) + '</strong>') + '</div>' +
          noticeHtml() +
          '<div class="ke-account-card"><p class="ke-account-empty">' + esc(state.detailError || 'Order not found.') + '</p>' +
          '<div class="ke-account-actions"><a class="btn btn--outline" href="' + BASE + '/orders/">Back to your orders</a><a class="text-link" href="' + BASE + '/contact/">Contact us</a></div></div></section></main>';
        return;
      }
      rootEl.innerHTML = '<main id="main" class="ke-account-page">' +
        breadcrumb('Your orders') +
        '<section class="wrap ke-account-shell">' +
        '<div class="ke-account-heading"><div class="ke-account-title">' +
        pageHead('Kashmir Emporium account', 'Order details', 'Everything about this order in one place.') +
        '</div><div class="ke-account-head-actions"><a class="btn btn--outline" href="' + BASE + '/account/">Your account</a></div></div>' +
        noticeHtml() +
        '<div class="ke-account-card ke-order-detail">' + orderDetailHtml(state.orderDetail) + '</div>' +
        '</section></main>';
      return;
    }
    if (state.loading) {
      rootEl.innerHTML = loadingPanel('Loading your orders\u2026');
      return;
    }
    rootEl.innerHTML = '<main id="main" class="ke-account-page">' +
      breadcrumb('Your orders') +
      '<section class="wrap ke-account-shell">' +
      '<div class="ke-account-heading"><div class="ke-account-title">' +
      pageHead('Kashmir Emporium account', 'Your orders', 'Track deliveries, cancel unpaid orders and start a return.') +
      '</div><div class="ke-account-head-actions"><a class="btn btn--outline" href="' + BASE + '/account/">Your account</a></div></div>' +
      noticeHtml() +
      (state.orders.length
        ? '<div class="ke-order-list">' + state.orders.map(orderCard).join('') + '</div>'
        : '<div class="ke-account-card ke-empty-orders"><h2>No orders yet</h2><p class="ke-account-muted">When you place an order while signed in, it will appear here.</p><div class="ke-account-actions"><a class="btn" href="' + BASE + '/collection/">Browse the collection</a><a class="text-link" href="' + BASE + '/order/">Track a guest order</a></div></div>') +
      '</section></main>';
  }

  function render() {
    if (!rootEl) return;
    if (state.view === 'login') rootEl.innerHTML = loginHtml();
    else if (state.view === 'register') rootEl.innerHTML = registerHtml();
    else if (state.view === 'forgot') rootEl.innerHTML = forgotHtml();
    else if (state.view === 'account') renderAccount();
    else if (state.view === 'orders') renderOrders();
  }

  async function loadAccount(gen) {
    var API = window.KEAPI;
    try {
      var session = await API.hydrateCustomerSession();
      if (gen !== rootGen) return;
      if (!session) {
        state.session = null;
        state.loading = false;
        render();
        return;
      }
      state.session = session;
      state.profile = session.profile || {};
      var results = await Promise.all([API.addressesLoad(), API.ordersLoad(), API.returnsLoad()]);
      if (gen !== rootGen) return;
      state.addresses = results[0] || [];
      state.orders = results[1] || [];
      state.returns = results[2] || [];
      state.loading = false;
    } catch (err) {
      if (gen !== rootGen) return;
      state.loading = false;
      if (err && (err.status === 401 || err.status === 403)) {
        state.session = null;
      } else {
        state.error = (err && err.message) || 'We could not load your account right now. Please try again.';
      }
    }
    render();
  }

  async function refreshAccountData() {
    var API = window.KEAPI;
    try {
      var results = await Promise.all([API.addressesLoad(), API.ordersLoad(), API.returnsLoad()]);
      state.addresses = results[0] || [];
      state.orders = results[1] || [];
      state.returns = results[2] || [];
      state.error = '';
    } catch (err) {
      state.error = (err && err.message) || 'We could not refresh your account.';
    }
  }

  async function loadOrderDetail(id, gen) {
    state.detailLoading = true;
    state.detailError = '';
    render();
    try {
      var detail = await window.KEAPI.orderGet(id);
      if (gen !== rootGen) return;
      state.orderDetail = detail;
    } catch (err) {
      if (gen !== rootGen) return;
      state.orderDetail = null;
      state.showCancel = false;
      state.showReturn = false;
      state.detailError = (err && err.message) || 'We could not load this order.';
    }
    state.detailLoading = false;
    render();
  }

  async function initOrders(gen) {
    var API = window.KEAPI;
    try {
      var session = await API.hydrateCustomerSession();
      if (gen !== rootGen) return;
      if (!session) {
        state.session = null;
        state.loading = false;
        state.detailLoading = false;
        render();
        return;
      }
      state.session = session;
      var orderId = query('order');
      if (orderId) {
        await loadOrderDetail(orderId, gen);
        return;
      }
      var list = await API.ordersLoad();
      if (gen !== rootGen) return;
      state.orders = list || [];
      state.loading = false;
    } catch (err) {
      if (gen !== rootGen) return;
      state.loading = false;
      if (err && (err.status === 401 || err.status === 403)) {
        state.session = null;
      } else {
        state.detailLoading = false;
        state.error = (err && err.message) || 'We could not load your orders right now.';
      }
    }
    render();
  }

  function showResendForLogin(form, email) {
    if (form.parentNode.querySelector('[data-resend-wrap]')) return;
    var holder = document.createElement('div');
    holder.innerHTML = resendBlock(email);
    var wrap = holder.firstElementChild;
    form.parentNode.insertBefore(wrap, form.nextSibling);
  }

  async function onSubmit(e) {
    var form = e.target;
    if (!form || !form.getAttribute || !rootEl || !rootEl.contains(form)) return;
    var kind = form.getAttribute('data-customer-form');
    if (!kind) return;
    e.preventDefault();
    var API = window.KEAPI;
    var fd = new FormData(form);
    var email = String(fd.get('email') || '').trim();

    if (kind === 'login') {
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (!API || !API.configured) { setStatus(form, 'Online accounts are not connected right now. Please call the store for help.', 'error'); return; }
      var pass = String(fd.get('password') || '');
      var token = takeHuman('login', form);
      if (token === null) return;
      setStatus(form, '', '');
      setBusy(form, true, 'Signing in\u2026');
      try {
        await API.customerLogin(email, pass, token);
        resetHuman('login');
        var next = nextPath();
        go(next || '/account/');
      } catch (err) {
        setBusy(form, false);
        resetHuman('login');
        setStatus(form, (err && err.message) || 'Sign in failed. Please try again.', 'error');
        if (err && err.code === 'email_not_verified') showResendForLogin(form, email);
      }
      return;
    }

    if (kind === 'register') {
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var password = String(fd.get('password') || '');
      var confirm = String(fd.get('confirm') || '');
      if (password !== confirm) { setStatus(form, 'The two passwords do not match.', 'error'); return; }
      if (!API || !API.configured) { setStatus(form, 'Online registration is not connected right now. Please call the store for help.', 'error'); return; }
      var regToken = takeHuman('register', form);
      if (regToken === null) return;
      setStatus(form, '', '');
      setBusy(form, true, 'Creating account\u2026');
      try {
        var data = await API.customerRegister({
          full_name: String(fd.get('full_name') || '').trim(),
          email: email,
          phone: String(fd.get('phone') || '').trim(),
          password: password
        }, regToken);
        resetHuman('register');
        state.authSuccess = (data && data.message) || 'We have emailed you a verification link. Please verify your email before signing in.';
        state.authMessage = email;
        render();
      } catch (err) {
        setBusy(form, false);
        resetHuman('register');
        setStatus(form, (err && err.message) || 'We could not create your account. Please try again.', 'error');
      }
      return;
    }

    if (kind === 'forgot') {
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (!API || !API.configured) { setStatus(form, 'Online password reset is not connected right now. Please call the store for help.', 'error'); return; }
      var forgotToken = takeHuman('forgot_password', form);
      if (forgotToken === null) return;
      setStatus(form, '', '');
      setBusy(form, true, 'Sending\u2026');
      try {
        var forgotData = await API.customerForgotPassword(email, forgotToken);
        resetHuman('forgot_password');
        state.authSuccess = (forgotData && forgotData.message) || 'If an account exists for that email, a password reset link is on its way.';
        render();
      } catch (err) {
        setBusy(form, false);
        resetHuman('forgot_password');
        setStatus(form, (err && err.message) || 'We could not send the reset link right now. Please try again.', 'error');
      }
      return;
    }

    if (kind === 'resend') {
      if (!email) { setStatus(form, 'Enter the email address you registered with.', 'error'); return; }
      if (!API || !API.configured) { setStatus(form, 'Online accounts are not connected right now. Please call the store for help.', 'error'); return; }
      var resendToken = takeHuman('resend_verification', form);
      if (resendToken === null) return;
      setStatus(form, '', '');
      setBusy(form, true, 'Sending\u2026');
      try {
        var resendData = await API.customerResendVerification(email, resendToken);
        setBusy(form, false);
        resetHuman('resend_verification');
        setStatus(form, (resendData && resendData.message) || 'If that account still needs verification, a new link is on its way.', 'ok');
      } catch (err) {
        setBusy(form, false);
        resetHuman('resend_verification');
        setStatus(form, (err && err.message) || 'We could not resend the verification email right now.', 'error');
      }
      return;
    }

    if (kind === 'profile') {
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (!API || !API.configured) { setStatus(form, 'Online accounts are not connected right now.', 'error'); return; }
      setBusy(form, true, 'Saving\u2026');
      try {
        var updated = await API.customerUpdateMe({
          full_name: String(fd.get('full_name') || '').trim(),
          phone: String(fd.get('phone') || '').trim()
        });
        state.profile = (updated && updated.profile) || state.profile;
        state.notice = 'Your profile has been updated.';
        state.error = '';
        render();
      } catch (err) {
        setBusy(form, false);
        setStatus(form, (err && err.message) || 'We could not save your profile.', 'error');
      }
      return;
    }

    if (kind === 'password') {
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var current = String(fd.get('current_password') || '');
      var nextPass = String(fd.get('new_password') || '');
      var confirmPass = String(fd.get('confirm') || '');
      if (nextPass !== confirmPass) { setStatus(form, 'The two new passwords do not match.', 'error'); return; }
      setBusy(form, true, 'Updating\u2026');
      try {
        var passData = await API.customerChangePassword(current, nextPass);
        state.notice = (passData && passData.message) || 'Your password has been updated.';
        state.error = '';
        render();
      } catch (err) {
        setBusy(form, false);
        setStatus(form, (err && err.message) || 'We could not update your password.', 'error');
      }
      return;
    }

    if (kind === 'address') {
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var id = String(fd.get('id') || '');
      var payload = {
        label: String(fd.get('label') || '').trim() || 'Home',
        name: String(fd.get('name') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        door: String(fd.get('door') || '').trim(),
        address: String(fd.get('address') || '').trim(),
        city: String(fd.get('city') || '').trim(),
        state: String(fd.get('state') || '').trim(),
        pincode: String(fd.get('pincode') || '').trim(),
        is_default: !!fd.get('is_default')
      };
      setBusy(form, true, 'Saving\u2026');
      try {
        if (id) await API.addressUpdate(id, payload);
        else await API.addressCreate(payload);
        state.editingAddress = null;
        state.showAddressForm = false;
        state.notice = id ? 'Address updated.' : 'Address added.';
        state.error = '';
        await refreshAccountData();
        render();
      } catch (err) {
        setBusy(form, false);
        setStatus(form, (err && err.message) || 'We could not save this address.', 'error');
      }
      return;
    }

    if (kind === 'cancel-order') {
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var cancelId = String(fd.get('order_id') || '');
      var reason = String(fd.get('reason') || '').trim();
      setBusy(form, true, 'Cancelling\u2026');
      try {
        await API.orderCancel(cancelId, reason);
        state.showCancel = false;
        state.showReturn = false;
        state.notice = 'Your order has been cancelled.';
        state.error = '';
        await loadOrderDetail(cancelId, rootGen);
      } catch (err) {
        setBusy(form, false);
        setStatus(form, (err && err.message) || 'We could not cancel this order. Please try again.', 'error');
      }
      return;
    }

    if (kind === 'return') {
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var returnId = String(fd.get('order_id') || '');
      var detail = state.orderDetail;
      var order = detail && detail.order ? detail.order : {};
      var itemId = String(fd.get('order_item_id') || '').trim();
      var returnPayload = {
        order_no: order.order_no || '',
        email: order.email || (state.session && state.session.user ? state.session.user.email : ''),
        reason: String(fd.get('reason') || '').trim(),
        details: String(fd.get('details') || '').trim()
      };
      if (itemId) returnPayload.order_item_id = itemId;
      setBusy(form, true, 'Submitting\u2026');
      try {
        var result = await API.returnCreate(returnPayload);
        state.showCancel = false;
        state.showReturn = false;
        state.notice = 'Return request ' + ((result && result.return && result.return.return_no) || '') + ' submitted. We will email you with updates.';
        state.error = '';
        await loadOrderDetail(returnId, rootGen);
      } catch (err) {
        setBusy(form, false);
        setStatus(form, (err && err.message) || 'We could not submit the return request. Please try again.', 'error');
      }
    }
  }

  async function refreshAccountAndRender(message) {
    state.notice = message || '';
    state.error = '';
    await refreshAccountData();
    render();
  }

  async function onClick(e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-customer-action]') : null;
    if (!btn || !rootEl || !rootEl.contains(btn)) return;
    var action = btn.getAttribute('data-customer-action');
    var API = window.KEAPI;
    if (action === 'logout') {
      btn.disabled = true;
      try { await API.customerLogout(); } catch (err) {}
      go('/');
      return;
    }
    if (action === 'new-address') {
      state.editingAddress = null;
      state.showAddressForm = true;
      state.notice = '';
      state.error = '';
      renderAccount();
      return;
    }
    if (action === 'cancel-address') {
      state.editingAddress = null;
      state.showAddressForm = false;
      renderAccount();
      return;
    }
    if (action === 'edit-address') {
      var editId = btn.getAttribute('data-id');
      var found = (state.addresses || []).find(function (a) { return String(a.id) === String(editId); });
      if (!found) return;
      state.editingAddress = found;
      state.showAddressForm = true;
      state.notice = '';
      state.error = '';
      renderAccount();
      return;
    }
    if (action === 'default-address') {
      var defaultId = btn.getAttribute('data-id');
      btn.disabled = true;
      try {
        await API.addressUpdate(defaultId, { is_default: true });
        await refreshAccountAndRender('Default address updated.');
      } catch (err) {
        state.error = (err && err.message) || 'We could not update the default address.';
        renderAccount();
      }
      return;
    }
    if (action === 'delete-address') {
      var deleteId = btn.getAttribute('data-id');
      if (!window.confirm('Delete this saved address?')) return;
      btn.disabled = true;
      try {
        await API.addressRemove(deleteId);
        await refreshAccountAndRender('Address deleted.');
      } catch (err) {
        state.error = (err && err.message) || 'We could not delete that address.';
        renderAccount();
      }
      return;
    }
    if (action === 'show-cancel') {
      state.showCancel = true;
      state.showReturn = false;
      renderOrders();
      return;
    }
    if (action === 'hide-cancel') {
      state.showCancel = false;
      renderOrders();
      return;
    }
    if (action === 'show-return') {
      state.showReturn = true;
      state.showCancel = false;
      renderOrders();
      return;
    }
    if (action === 'hide-return') {
      state.showReturn = false;
      renderOrders();
    }
  }

  function cleanup() {
    if (rootEl && bound) {
      rootEl.removeEventListener('submit', bound.submit);
      rootEl.removeEventListener('click', bound.click);
    }
    rootEl = null;
    bound = null;
  }

  function mount(node, view) {
    if (!node) return;
    cleanup();
    rootEl = node;
    rootGen += 1;
    var gen = rootGen;
    var keepSession = window.KEAPI && window.KEAPI.getCustomerSession ? window.KEAPI.getCustomerSession() : null;
    state = emptyState();
    state.view = view || 'account';
    state.session = keepSession;
    state.profile = keepSession ? keepSession.profile : null;
    bound = {
      submit: function (e) { onSubmit(e); },
      click: function (e) { onClick(e); }
    };
    rootEl.addEventListener('submit', bound.submit);
    rootEl.addEventListener('click', bound.click);
    if (state.view === 'account') {
      render();
      if (keepSession) loadAccount(gen);
      else { state.loading = false; render(); }
    } else if (state.view === 'orders') {
      render();
      initOrders(gen);
    } else {
      state.loading = false;
      render();
    }
  }

  function unmount(node) {
    if (node && node === rootEl) {
      rootGen += 1;
      cleanup();
    }
  }

  window.KE_CUSTOMER = { mount: mount, unmount: unmount };
})();
