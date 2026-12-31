(function () {
  'use strict';

  var BASE = '/theexstudio001-yra.github.io';

  var ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/></svg>',
    wishlist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'
  };

  var ITEMS = [
    { key: 'home', label: 'Home', path: '/', icon: 'home' },
    { key: 'shop', label: 'Shop', path: '/collection', icon: 'shop' },
    { key: 'search', label: 'Search', path: '/collection', icon: 'search', action: 'search' },
    { key: 'wishlist', label: 'Wishlist', path: '/wishlist', icon: 'wishlist', badge: 'wishlist' },
    { key: 'bag', label: 'Bag', path: '/checkout', icon: 'bag', action: 'bag', badge: 'bag' }
  ];

  var root = null;
  var lamp = null;
  var lampAnimated = false;
  var focusedSearch = false;
  var badgeQueued = false;

  function relPath() {
    var p = location.pathname || '/';
    if (p === BASE) return '/';
    if (p.indexOf(BASE + '/') === 0) return p.slice(BASE.length);
    return p;
  }

  function routeKey() {
    var p = relPath();
    if (p === '/' || p === '') return 'home';
    if (p === '/collection') return /[?&]q=/.test(location.search) ? 'search' : 'shop';
    if (p === '/product') return 'shop';
    if (p === '/wishlist') return 'wishlist';
    if (p === '/checkout') return 'bag';
    return null;
  }

  function isAdmin() {
    var p = relPath();
    return p === '/admin' || p.indexOf('/admin/') === 0;
  }

  function placeLamp(el) {
    if (!lamp) return;
    if (!el || !el.offsetWidth || root.getAttribute('data-hidden') === 'true') {
      lamp.style.opacity = '0';
      return;
    }
    if (!lampAnimated) lamp.style.transition = 'none';
    lamp.style.width = el.offsetWidth + 'px';
    lamp.style.transform = 'translateX(' + el.offsetLeft + 'px)';
    lamp.style.opacity = '1';
    if (!lampAnimated) {
      lampAnimated = true;
      var restore = function () { lamp.style.transition = ''; };
      var raf = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };
      raf(function () { raf(restore); });
    }
  }

  function updateActive() {
    if (!root) return;
    var hidden = isAdmin();
    root.setAttribute('data-hidden', hidden ? 'true' : 'false');
    document.documentElement.classList.toggle('ke-tubelight-ready', !hidden);
    var key = focusedSearch ? 'search' : routeKey();
    var items = root.querySelectorAll('.ke-tubelight-item');
    var activeEl = null;
    for (var i = 0; i < items.length; i++) {
      var isActive = items[i].getAttribute('data-key') === key;
      items[i].classList.toggle('is-active', isActive);
      if (isActive) {
        items[i].setAttribute('aria-current', 'page');
        activeEl = items[i];
      } else {
        items[i].removeAttribute('aria-current');
      }
    }
    placeLamp(activeEl);
  }

  function parseCount(el) {
    if (!el) return 0;
    var n = parseInt(String(el.textContent || '').replace(/[^0-9]/g, ''), 10);
    return isFinite(n) && n > 0 ? n : 0;
  }

  function readCounts() {
    var wish = 0;
    var links = document.querySelectorAll('.header-actions .header-action');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href') || '';
      if (href.indexOf('/wishlist') !== -1) wish = parseCount(links[i].querySelector('.header-action-count'));
    }
    return { wishlist: wish, bag: parseCount(document.querySelector('.header-cart .header-action-count')) };
  }

  function updateBadges() {
    if (!root) return;
    var counts = readCounts();
    var badges = root.querySelectorAll('.ke-tubelight-badge');
    for (var i = 0; i < badges.length; i++) {
      var n = counts[badges[i].getAttribute('data-badge')] || 0;
      if (n > 0) {
        if (badges[i].textContent !== String(n)) badges[i].textContent = String(n);
        badges[i].classList.add('is-on');
      } else {
        badges[i].classList.remove('is-on');
      }
    }
  }

  function scheduleBadges() {
    if (badgeQueued) return;
    badgeQueued = true;
    var raf = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };
    raf(function () {
      badgeQueued = false;
      updateBadges();
    });
  }

  function navigate(url) {
    var prev = history.state;
    var idx = prev && typeof prev.idx === 'number' ? prev.idx : 0;
    var state = { usr: null, key: Math.random().toString(36).slice(2, 10), idx: idx + 1 };
    history.pushState(state, '', url);
    var ev;
    try {
      ev = new PopStateEvent('popstate', { state: state });
    } catch (e) {
      ev = document.createEvent('Event');
      ev.initEvent('popstate', true, true);
      ev.state = state;
    }
    window.dispatchEvent(ev);
  }

  function focusSearch() {
    var input = document.getElementById('site-search');
    if (!input) {
      navigate(BASE + '/collection');
      return;
    }
    try {
      input.focus({ preventScroll: true });
    } catch (e) {
      input.focus();
    }
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (y > 0) {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (e) {
        window.scrollTo(0, 0);
      }
    }
    focusedSearch = true;
    updateActive();
    if (!input.__keTubelightBlur) {
      input.__keTubelightBlur = true;
      input.addEventListener('blur', function () {
        focusedSearch = false;
        updateActive();
      });
    }
  }

  function closestItem(target) {
    while (target && target !== document) {
      if (target.classList && target.classList.contains('ke-tubelight-item')) return target;
      target = target.parentNode;
    }
    return null;
  }

  function onDocumentClick(e) {
    var item = closestItem(e.target);
    if (!item) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var action = item.getAttribute('data-action');
    if (action === 'search') {
      e.preventDefault();
      focusSearch();
      return;
    }
    if (action === 'bag') {
      e.preventDefault();
      focusedSearch = false;
      var cart = document.querySelector('.header-cart');
      if (cart) cart.click();
      else navigate(BASE + '/checkout');
      return;
    }
    var href = item.getAttribute('href');
    if (!href) return;
    e.preventDefault();
    var url = new URL(href, location.origin);
    if (url.origin !== location.origin) {
      location.href = href;
      return;
    }
    if (url.pathname === location.pathname && url.search === location.search && url.hash === location.hash) return;
    focusedSearch = false;
    navigate(url.pathname + url.search + url.hash);
  }

  function hookHistory() {
    if (!window.history || history.__keTubelight) return;
    var names = ['pushState', 'replaceState'];
    for (var i = 0; i < names.length; i++) {
      (function (name) {
        var orig = history[name];
        history[name] = function () {
          var r = orig.apply(this, arguments);
          try {
            updateActive();
          } catch (e) {}
          return r;
        };
      })(names[i]);
    }
    history.__keTubelight = true;
    window.addEventListener('popstate', updateActive);
    window.addEventListener('hashchange', updateActive);
  }

  function build() {
    if (root || !document.body) return;
    root = document.createElement('nav');
    root.className = 'ke-tubelight';
    root.setAttribute('aria-label', 'Quick navigation');
    root.setAttribute('data-ke-tubelight', '');
    var html = '<div class="ke-tubelight-pill"><span class="ke-tubelight-lamp" aria-hidden="true"></span>';
    for (var i = 0; i < ITEMS.length; i++) {
      var it = ITEMS[i];
      html += '<a class="ke-tubelight-item" data-key="' + it.key + '"' +
        (it.action ? ' data-action="' + it.action + '"' : '') +
        ' href="' + BASE + it.path + '" aria-label="' + it.label + '">' +
        '<span class="ke-tubelight-icon">' + ICONS[it.icon] + '</span>' +
        '<span class="ke-tubelight-label">' + it.label + '</span>' +
        (it.badge ? '<span class="ke-tubelight-badge" data-badge="' + it.badge + '" aria-hidden="true"></span>' : '') +
        '</a>';
    }
    html += '</div>';
    root.innerHTML = html;
    document.body.appendChild(root);
    lamp = root.querySelector('.ke-tubelight-lamp');
    document.addEventListener('click', onDocumentClick, false);
    document.addEventListener('pointerdown', function (e) {
      if (!focusedSearch) return;
      var input = document.getElementById('site-search');
      if (input && (e.target === input || input.contains(e.target))) return;
      focusedSearch = false;
      updateActive();
    }, true);
  }

  function init() {
    if (root) return;
    build();
    if (!root) return;
    hookHistory();
    updateActive();
    updateBadges();
    window.addEventListener('resize', updateActive);
    window.addEventListener('load', updateActive);
    if (window.MutationObserver) {
      new MutationObserver(function () {
        scheduleBadges();
      }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    }
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () {
        updateActive();
        updateBadges();
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
