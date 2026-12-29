(function () {
  'use strict';

  var BASE = '/theexstudio001-yra.github.io';
  var MANIFEST = window.KE_IMG || {};
  var IMAGES = MANIFEST.images || {};
  var ALIASES = MANIFEST.aliases || {};

  function normalize(src) {
    if (!src || typeof src !== 'string') return '';
    var s = src.trim().split(/[?#]/)[0];
    if (s.indexOf(BASE + '/') === 0) s = s.slice(BASE.length + 1);
    else if (s.charAt(0) === '/') s = s.slice(1);
    return s;
  }

  function lookup(src) {
    var key = normalize(src);
    if (!key) return null;
    var slug = ALIASES[key];
    if (!slug) {
      var m = key.match(/assets\/img\/(.+?)-\d+\.(?:avif|webp|jpe?g|png)$/i);
      if (m) slug = m[1];
    }
    if (!slug) {
      var base = key.split('/').pop() || '';
      slug = base.replace(/\.[a-z0-9]+$/i, '');
    }
    return slug && IMAGES[slug] ? { slug: slug, entry: IMAGES[slug] } : null;
  }

  function absolute(rel) {
    if (!rel) return '';
    if (/^https?:\/\//i.test(rel)) return rel;
    return BASE + '/' + String(rel).replace(/^\/+/, '');
  }

  function widths(entry) {
    if (Array.isArray(entry.widths) && entry.widths.length) return entry.widths;
    return Object.keys(entry.webp || entry.avif || {}).map(Number).sort(function (a, b) { return a - b; });
  }

  function srcsetFor(entry, format) {
    var map = entry[format] || {};
    return widths(entry)
      .filter(function (w) { return map[w]; })
      .map(function (w) { return absolute(map[w]) + ' ' + w + 'w'; })
      .join(', ');
  }

  function sizesFor(props) {
    if (props.sizes) return props.sizes;
    var cls = String(props.className || '');
    if (/brand-logo/.test(cls)) return '120px';
    if (/credit-thumb/.test(cls)) return '(max-width: 640px) 72px, 120px';
    if (/\bthumb\b/.test(cls)) return '48px';
    return '(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw';
  }

  window.KE_picture = function (src, opts) {
    var found = lookup(src);
    if (!found) return null;
    var entry = found.entry;
    opts = opts || {};
    return {
      entry: entry,
      fallback: absolute(entry.fallback),
      avif: srcsetFor(entry, 'avif'),
      webp: srcsetFor(entry, 'webp'),
      sizes: opts.sizes || '(max-width: 720px) 100vw, 50vw'
    };
  };

  window.KE_Pic = function (props) {
    var jsx = window.KE_jsx;
    if (typeof jsx !== 'function') return null;
    props = props || {};
    var found = lookup(props.src);
    var rest = {};
    Object.keys(props).forEach(function (k) {
      if (k === 'priority' || k === 'pictureClass') return;
      rest[k] = props[k];
    });
    if (!found) {
      delete rest.pictureAlt;
      return jsx('img', rest);
    }
    var entry = found.entry;
    rest.src = absolute(entry.fallback);
    rest.width = props.width || entry.w;
    rest.height = props.height || entry.h;
    rest.decoding = props.decoding || 'async';
    rest.sizes = sizesFor(props);
    delete rest.srcSet;
    if (props.priority) {
      rest.fetchPriority = 'high';
      rest.loading = 'eager';
    }
    var avif = srcsetFor(entry, 'avif');
    var webp = srcsetFor(entry, 'webp');
    var children = [];
    if (avif) children.push(jsx('source', { key: 'avif', type: 'image/avif', srcSet: avif, sizes: rest.sizes }));
    if (webp) children.push(jsx('source', { key: 'webp', type: 'image/webp', srcSet: webp, sizes: rest.sizes }));
    children.push(jsx('img', rest));
    return jsx('picture', { key: props.key, className: props.pictureClass || 'ke-pic', children: children });
  };

  function enhanceImage(img) {
    if (!img || img.getAttribute('data-ke-pic')) return;
    if (img.closest && img.closest('picture')) return;
    if (img.getAttribute('srcset')) return;
    var found = lookup(img.getAttribute('src'));
    if (!found || !img.parentNode) return;
    var entry = found.entry;
    var avif = srcsetFor(entry, 'avif');
    var webp = srcsetFor(entry, 'webp');
    if (!avif && !webp) return;
    var sizes = sizesFor({ className: img.className });
    var picture = document.createElement('picture');
    picture.className = 'ke-pic';
    if (avif) {
      var s1 = document.createElement('source');
      s1.type = 'image/avif';
      s1.srcset = avif;
      s1.sizes = sizes;
      picture.appendChild(s1);
    }
    if (webp) {
      var s2 = document.createElement('source');
      s2.type = 'image/webp';
      s2.srcset = webp;
      s2.sizes = sizes;
      picture.appendChild(s2);
    }
    img.setAttribute('src', absolute(entry.fallback));
    if (!img.getAttribute('width')) img.setAttribute('width', entry.w);
    if (!img.getAttribute('height')) img.setAttribute('height', entry.h);
    if (!img.getAttribute('decoding')) img.setAttribute('decoding', 'async');
    img.setAttribute('data-ke-pic', '1');
    img.parentNode.insertBefore(picture, img);
    picture.appendChild(img);
  }

  window.KE_enhanceImages = function (root) {
    var scope = root && root.querySelectorAll ? root : document;
    if (!scope || !scope.querySelectorAll) return;
    if (scope.tagName === 'IMG') enhanceImage(scope);
    var imgs = scope.querySelectorAll('img:not([data-ke-pic])');
    for (var i = 0; i < imgs.length; i++) enhanceImage(imgs[i]);
  };

  function start() {
    window.KE_enhanceImages(document);
    if (typeof MutationObserver !== 'function') return;
    var observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var added = mutations[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var node = added[j];
          if (node.nodeType !== 1) continue;
          if (node.tagName === 'IMG') enhanceImage(node);
          else window.KE_enhanceImages(node);
        }
      }
    });
    observer.observe(document.documentElement || document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
