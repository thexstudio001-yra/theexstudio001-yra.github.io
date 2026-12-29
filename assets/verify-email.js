(function () {
  'use strict';

  var BASE = '/theexstudio001-yra.github.io';
  var card = document.querySelector('[data-verify-card]');
  var titleEl = document.querySelector('[data-verify-title]');
  var messageEl = document.querySelector('[data-verify-message]');
  var actionsEl = document.querySelector('[data-verify-actions]');
  if (!card || !titleEl || !messageEl || !actionsEl) return;

  function setState(state, title, message) {
    card.setAttribute('data-state', state);
    titleEl.textContent = title;
    messageEl.textContent = message;
    actionsEl.hidden = state === 'loading';
  }

  function readToken() {
    try {
      return String(new URLSearchParams(window.location.search).get('token') || '').trim();
    } catch (e) {
      return '';
    }
  }

  function readConfig() {
    var cfg = window.KE_CONFIG || {};
    return {
      apiUrl: String(cfg.apiUrl || '').trim().replace(/\/+$/, ''),
      anonKey: String(cfg.anonKey || '').trim()
    };
  }

  function failureMessage(data) {
    if (data && typeof data.error === 'string' && data.error.trim()) return data.error.trim();
    if (data && typeof data.message === 'string' && data.message.trim()) return data.message.trim();
    return 'This verification link is invalid or has expired. Please request a new one.';
  }

  var token = readToken();
  if (!token) {
    setState(
      'error',
      'Verification link incomplete',
      'This link is missing its verification token. Open the link from your verification email, or ask us to send a new one.'
    );
    return;
  }

  var config = readConfig();
  if (!/^https?:\/\//i.test(config.apiUrl) || !config.anonKey) {
    setState(
      'error',
      'Verification is unavailable',
      'Online account verification is not connected right now. Contact the shop and we can verify your email for you.'
    );
    return;
  }

  setState('loading', 'Verifying your email\u2026', 'Please wait while we confirm your email address.');

  fetch(config.apiUrl + '/auth/verify-email', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: config.anonKey,
      Authorization: 'Bearer ' + config.anonKey
    },
    body: JSON.stringify({ token: token })
  })
    .then(function (res) {
      return res.text().then(function (text) {
        var data = null;
        if (text) {
          try { data = JSON.parse(text); } catch (e) { data = null; }
        }
        return { ok: res.ok, data: data };
      });
    })
    .then(function (result) {
      if (result.ok) {
        setState(
          'success',
          'Email verified',
          (result.data && result.data.message) || 'Your email address is verified. You can sign in now.'
        );
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.hash);
        } catch (e) {}
        return;
      }
      setState('error', 'We could not verify this link', failureMessage(result.data));
    })
    .catch(function () {
      setState(
        'error',
        'We could not reach the store',
        'Check your internet connection and try again, or contact us if the problem continues.'
      );
    });
})();
