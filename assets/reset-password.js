(function () {
  'use strict';

  var card = document.querySelector('[data-reset-card]');
  var titleEl = document.querySelector('[data-reset-title]');
  var messageEl = document.querySelector('[data-reset-message]');
  var form = document.querySelector('[data-reset-form]');
  var statusEl = document.querySelector('[data-reset-status]');
  var actionsEl = document.querySelector('[data-reset-actions]');
  var requestLink = document.querySelector('[data-reset-request]');
  if (!card || !titleEl || !messageEl || !form || !statusEl || !actionsEl) return;

  var passwordEl = form.querySelector('input[name="password"]');
  var confirmEl = form.querySelector('input[name="confirm"]');
  var submitEl = form.querySelector('button[type="submit"]');
  var token = '';
  var busy = false;

  function setState(state, title, message) {
    card.setAttribute('data-state', state);
    titleEl.textContent = title;
    messageEl.textContent = message;
  }

  function setStatus(message, kind) {
    statusEl.hidden = !message;
    statusEl.textContent = message || '';
    statusEl.className = 'ke-reset__status' + (kind ? ' is-' + kind : '');
  }

  function setBusy(next) {
    busy = next;
    submitEl.disabled = next;
    passwordEl.disabled = next;
    confirmEl.disabled = next;
    submitEl.textContent = next ? 'Updating password\u2026' : 'Update password';
  }

  function showActions(canRequestNew) {
    actionsEl.hidden = false;
    if (requestLink) requestLink.hidden = !canRequestNew;
  }

  function showForm(readyMessage) {
    setState('ready', 'Choose a new password', readyMessage || 'Enter a new password for your Kashmir Emporium account.');
    setStatus('', '');
    form.hidden = false;
    actionsEl.hidden = true;
  }

  function showFailure(title, message, canRequestNew) {
    form.hidden = true;
    setState('error', title, message);
    showActions(canRequestNew !== false);
  }

  function readConfig() {
    var cfg = window.KE_CONFIG || {};
    return {
      apiUrl: String(cfg.apiUrl || '').trim().replace(/\/+$/, ''),
      anonKey: String(cfg.anonKey || '').trim()
    };
  }

  function parseRecovery() {
    var query = new URLSearchParams(window.location.search || '');
    var hash = new URLSearchParams(String(window.location.hash || '').replace(/^#/, ''));
    var get = function (name) {
      return hash.get(name) || query.get(name) || '';
    };
    return {
      token: String(get('access_token') || '').trim(),
      type: String(get('type') || '').trim(),
      expiresAt: Number(get('expires_at') || 0),
      error: String(query.get('error') || hash.get('error') || get('error_code') || '').trim(),
      errorCode: String(query.get('error_code') || hash.get('error_code') || '').trim()
    };
  }

  function cleanUrl() {
    try {
      var kept = new URLSearchParams(window.location.search || '');
      [
        'access_token', 'refresh_token', 'token', 'code', 'type',
        'expires_in', 'expires_at', 'token_type', 'provider_token',
        'error', 'error_code', 'error_description'
      ].forEach(function (key) { kept.delete(key); });
      var query = kept.toString();
      window.history.replaceState(null, '', window.location.pathname + (query ? '?' + query : ''));
    } catch (e) {}
  }

  function failureMessage(data, status) {
    if (data && typeof data.error === 'string' && data.error.trim()) return data.error.trim();
    if (data && typeof data.message === 'string' && data.message.trim()) return data.message.trim();
    if (status === 401 || status === 403) {
      return 'This password reset link is invalid, has expired or has already been used. Please request a new one.';
    }
    return 'We could not update your password right now. Please try again.';
  }

  var recovery = parseRecovery();
  var config = readConfig();
  token = recovery.token;
  cleanUrl();

  if (recovery.error || recovery.errorCode) {
    showFailure(
      'This reset link has expired',
      'This password reset link is invalid or has expired. Request a new one and open the latest email from us.',
      true
    );
    return;
  }

  if (!token) {
    showFailure(
      'Reset link incomplete',
      'This link is missing its secure reset token. Open the button in your password reset email, or request a new link.',
      true
    );
    return;
  }

  if (recovery.type && recovery.type !== 'recovery') {
    showFailure('This link cannot be used here', 'Open the password reset link from your most recent Kashmir Emporium email.', true);
    return;
  }

  if (recovery.expiresAt && recovery.expiresAt * 1000 <= Date.now()) {
    showFailure(
      'This reset link has expired',
      'This password reset link has expired. Request a new one to choose a new password.',
      true
    );
    return;
  }

  if (!/^https?:\/\//i.test(config.apiUrl) || !config.anonKey) {
    showFailure(
      'Password reset is unavailable',
      'Online password reset is not connected right now. Please call the store on +91 98401 68196 and we will help you.',
      true
    );
    return;
  }

  showForm();

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (busy) return;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var password = String(passwordEl.value || '');
    var confirm = String(confirmEl.value || '');
    if (password.length < 8) {
      setStatus('Password must be at least 8 characters.', 'error');
      passwordEl.focus();
      return;
    }
    if (password.length > 72) {
      setStatus('Password must be at most 72 characters.', 'error');
      passwordEl.focus();
      return;
    }
    if (password !== confirm) {
      setStatus('The two passwords do not match.', 'error');
      confirmEl.focus();
      return;
    }

    setStatus('', '');
    setBusy(true);

    fetch(config.apiUrl + '/auth/reset-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: config.anonKey,
        Authorization: 'Bearer ' + token
      },
      body: JSON.stringify({ password: password })
    })
      .then(function (res) {
        return res.text().then(function (text) {
          var data = null;
          if (text) {
            try { data = JSON.parse(text); } catch (e) { data = null; }
          }
          return { ok: res.ok, status: res.status, data: data };
        });
      })
      .then(function (result) {
        if (result.ok) {
          token = '';
          passwordEl.value = '';
          confirmEl.value = '';
          setBusy(false);
          form.hidden = true;
          setStatus('', '');
          setState(
            'success',
            'Password updated',
            (result.data && result.data.message) || 'Your password has been updated. You can sign in with it now.'
          );
          showActions(false);
          setBusy(false);
          submitEl.disabled = true;
          return;
        }
        var message = failureMessage(result.data, result.status);
        if (result.status === 401 || result.status === 403) {
          token = '';
          showFailure('This reset link can no longer be used', message, true);
          return;
        }
        setBusy(false);
        setStatus(message, 'error');
      })
      .catch(function () {
        setBusy(false);
        setStatus('We could not reach the store. Check your connection and try again.', 'error');
      });
  });
})();
