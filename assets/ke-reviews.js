(function () {
  'use strict';
  if (window.__KE_PRERENDER__) return;

  var BASE = '/theexstudio001-yra.github.io';
  var section = null;
  var currentId = '';
  var requestSeq = 0;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function stars(value) {
    var rounded = Math.max(0, Math.min(5, Math.round(Number(value) || 0)));
    var out = '';
    for (var i = 0; i < 5; i += 1) out += i < rounded ? '\u2605' : '\u2606';
    return out;
  }

  function formatDate(value) {
    var date = new Date(value);
    if (isNaN(date.getTime())) return '';
    try {
      return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
      return '';
    }
  }

  function productId() {
    var pathname = window.location.pathname;
    if (pathname.indexOf(BASE) === 0) pathname = pathname.slice(BASE.length) || '/';
    var match = pathname.match(/^\/product\/([^/]+)\/?$/);
    if (!match) return '';
    try {
      return decodeURIComponent(match[1]);
    } catch (e) {
      return match[1];
    }
  }

  function summaryHtml(data) {
    var count = Number(data && data.count) || 0;
    var average = Number(data && data.average) || 0;
    var distribution = (data && data.distribution) || {};
    if (!count) {
      return '<p class="ke-pdp-reviews-empty">No customer reviews yet for this piece.</p>';
    }
    var bars = '';
    for (var rating = 5; rating >= 1; rating -= 1) {
      var n = Number(distribution[String(rating)]) || 0;
      var width = Math.round((n / count) * 100);
      bars +=
        '<div class="ke-pdp-bar-row">' +
        '<span class="ke-pdp-bar-label">' + rating + ' star</span>' +
        '<span class="ke-pdp-bar" aria-hidden="true"><span style="width:' + width + '%"></span></span>' +
        '<span class="ke-pdp-bar-count">' + n + '</span>' +
        '</div>';
    }
    return (
      '<div class="ke-pdp-reviews-summary">' +
      '<div class="ke-pdp-reviews-score" aria-label="Rated ' + average.toFixed(1) + ' out of 5 from ' + count + ' reviews">' +
      '<strong class="ke-pdp-reviews-average">' + average.toFixed(1) + '</strong>' +
      '<span class="ke-pdp-stars" aria-hidden="true">' + stars(average) + '</span>' +
      '<span class="ke-pdp-reviews-count">Based on ' + count + (count === 1 ? ' approved review' : ' approved reviews') + '</span>' +
      '</div>' +
      '<div class="ke-pdp-reviews-bars" aria-label="Rating distribution">' + bars + '</div>' +
      '</div>'
    );
  }

  function reviewsHtml(rows) {
    if (!Array.isArray(rows) || !rows.length) return '';
    var html = '<ol class="ke-pdp-review-list">';
    rows.forEach(function (review) {
      if (!review) return;
      var rating = Number(review.rating) || 0;
      var date = formatDate(review.created_at);
      html +=
        '<li class="ke-pdp-review">' +
        '<div class="ke-pdp-review-head">' +
        '<strong class="ke-pdp-review-author">' + esc(review.author_name || 'Customer') + '</strong>' +
        '<span class="ke-pdp-review-stars" role="img" aria-label="' + rating + ' out of 5 stars">' + stars(rating) + '</span>' +
        '</div>' +
        (date ? '<p class="ke-pdp-review-date">' + esc(date) + '</p>' : '') +
        (review.title ? '<h3 class="ke-pdp-review-title">' + esc(review.title) + '</h3>' : '') +
        (review.body ? '<p class="ke-pdp-review-body">' + esc(review.body) + '</p>' : '') +
        '</li>';
    });
    html += '</ol>';
    return html;
  }

  function render(data) {
    if (!section) return;
    var count = Number(data && data.count) || 0;
    section.innerHTML =
      '<div class="ke-pdp-reviews-head">' +
      '<p class="kicker">Customer reviews</p>' +
      '<h2>What buyers say</h2>' +
      '</div>' +
      summaryHtml(data) +
      reviewsHtml(data && data.reviews);
    section.setAttribute('data-ke-reviews-loaded', String(count));
    section.hidden = false;
  }

  function load(id) {
    var api = window.KEAPI && window.KEAPI.api;
    if (typeof api !== 'function') {
      if (section) section.hidden = true;
      return;
    }
    var seq = ++requestSeq;
    api('/products/' + encodeURIComponent(id) + '/reviews')
      .then(function (data) {
        if (seq !== requestSeq || id !== currentId) return;
        render(data);
      })
      .catch(function () {
        if (seq !== requestSeq || id !== currentId || !section) return;
        section.hidden = true;
        section.innerHTML = '';
      });
  }

  function ensure() {
    var main = document.querySelector('[data-product-page]');
    if (!main) {
      if (section && section.parentNode) section.parentNode.removeChild(section);
      section = null;
      currentId = '';
      requestSeq += 1;
      return;
    }
    var id = productId();
    if (!id) return;
    if (!section || !section.parentNode || section.parentNode !== main) {
      section = document.createElement('section');
      section.className = 'product-reviews wrap';
      section.setAttribute('data-ke-reviews', '');
      section.setAttribute('aria-label', 'Customer reviews');
      section.innerHTML = '<p class="ke-pdp-reviews-status">Loading customer reviews\u2026</p>';
      main.appendChild(section);
      currentId = '';
    }
    if (id === currentId) return;
    currentId = id;
    section.hidden = false;
    section.innerHTML = '<p class="ke-pdp-reviews-status">Loading customer reviews\u2026</p>';
    load(id);
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    var raf = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };
    raf(function () {
      queued = false;
      ensure();
    });
  }

  if (window.MutationObserver && document.documentElement) {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  }
  window.addEventListener('popstate', schedule);
  window.addEventListener('ke:catalog', schedule);
  window.addEventListener('DOMContentLoaded', schedule);
  schedule();
})();
