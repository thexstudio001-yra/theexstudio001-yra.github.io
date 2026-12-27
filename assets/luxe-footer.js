/* Footer extras: newsletter + follow-us block (layout only — no data leaves the page). */
(function () {
  "use strict";

  function inject() {
    var top = document.querySelector(".footer-top");
    if (!top || document.querySelector(".footer-newsletter")) return;

    var ig = top.querySelector('a[href*="instagram.com"]');
    var igHref = ig ? ig.getAttribute("href") : "https://www.instagram.com/kashmir_emporium_chennai/";

    var n = document.createElement("div");
    n.className = "footer-newsletter";
    n.innerHTML =
      '<h3>Newsletter</h3>' +
      "<p>Stay in the loop — new arrivals, counter notes and seasonal pieces.</p>" +
      '<form class="footer-newsletter-form" novalidate>' +
      '<input type="email" placeholder="Enter your email" aria-label="Email address" required>' +
      "<button type=\"submit\">Subscribe</button>" +
      "</form>" +
      '<div class="footer-follow"><span>Follow us on</span>' +
      '<a href="' + igHref + '" target="_blank" rel="noopener noreferrer" aria-label="Instagram">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>' +
      "</svg></a></div>";
    top.appendChild(n);

    var form = n.querySelector("form");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input");
      var btn = form.querySelector("button");
      if (!input.value || input.value.indexOf("@") < 0) {
        input.focus();
        return;
      }
      btn.textContent = "Thank you";
      btn.disabled = true;
      input.disabled = true;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inject);
  } else {
    inject();
  }
  window.addEventListener("load", inject);
  if (window.MutationObserver) {
    new MutationObserver(inject).observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }

  /* luxury sticky header: shadow + gold hairline on scroll */
  var header = document.querySelector(".site-header");
  if (header) {
    var tick = false;
    var onScroll = function () {
      if (tick) return;
      tick = true;
      window.requestAnimationFrame(function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
        tick = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* category-nav: staggered entrance per link */
  function staggerNav() {
    var links = document.querySelectorAll(".category-nav-inner a:not(.luxe-nav-item)");
    for (var i = 0; i < links.length; i++) {
      links[i].classList.add("luxe-nav-item");
      links[i].style.animationDelay = 0.45 + i * 0.05 + "s";
    }
  }
  staggerNav();
  window.addEventListener("load", staggerNav);
  if (window.MutationObserver) {
    new MutationObserver(staggerNav).observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }
})();
