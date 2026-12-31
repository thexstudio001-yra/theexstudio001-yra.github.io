const fs = require("fs");
const path = require("path");

const SRC = "C:/Users/admin/kashmir-emporium-main";
const OUT = "C:/Users/admin/kashmir-emporium-react/src/pages/staticContent.js";

const pages = {
  about: "about.html",
  contact: "contact.html",
  journal: "journal.html",
  journalPashmina: "journal-pashmina.html",
  journalCarpets: "journal-carpets.html",
  faq: "faq.html",
  care: "care.html",
  shipping: "shipping-returns.html",
  terms: "terms.html",
  privacy: "privacy.html",
  order: "order.html",
  process: "process.html",
  credits: "credits.html"
};

const routes = {
  "index.html": "/",
  "collection.html": "/collection",
  "product.html": "/product",
  "wishlist.html": "/wishlist",
  "checkout.html": "/checkout",
  "about.html": "/about",
  "contact.html": "/contact",
  "faq.html": "/faq",
  "journal.html": "/journal",
  "journal-pashmina.html": "/journal/pashmina",
  "journal-carpets.html": "/journal/carpets",
  "care.html": "/care",
  "process.html": "/process",
  "shipping-returns.html": "/shipping",
  "terms.html": "/terms",
  "privacy.html": "/privacy",
  "order.html": "/order",
  "credits.html": "/credits"
};

function convert(html) {
  let out = html;
  out = out.replace(/<main[^>]*>([\s\S]*?)<\/main>/, "$1");
  out = out.replace(/<a\b[^>]*href="https?:\/\/www\.google\.com\/maps[^>]*>[\s\S]*?<\/a>/gi, "");
  out = out.replace(/<a\b([^>]*)>(\s*Get directions\s*|\s*Directions\s*)<\/a>/gi, "");
  out = out.replace(/href="index\.html#visit"/g, 'href="/#visit"');
  out = out.replace(/href="(index\.html|collection\.html|product\.html|wishlist\.html|checkout\.html|about\.html|contact\.html|faq\.html|journal\.html|journal-pashmina\.html|journal-carpets\.html|care\.html|process\.html|shipping-returns\.html|terms\.html|privacy\.html|order\.html|credits\.html)(\?[^"#]*)?(#[^"]*)?"/g,
    function (match, file, query, hash) {
      return 'href="' + routes[file] + (query || "") + (hash || "") + '"';
    });
  out = out.replace(/(src|href)="assets\//g, '$1="/assets/');
  out = out.replace(/\s+(data-menu-toggle|data-search-form|data-search-input|data-wishlist-count|data-cart-count|data-year)(="[^"]*")?/g, "");
  return out.trim();
}

const result = {};
Object.keys(pages).forEach(function (key) {
  const raw = fs.readFileSync(path.join(SRC, pages[key]), "utf8");
  result[key] = convert(raw);
});

let body = "export const staticContent = {\n";
Object.keys(result).forEach(function (key) {
  const value = result[key]
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${");
  body += "  " + key + ": `" + value + "`,\n";
});
body += "};\n";

fs.writeFileSync(OUT, body, "utf8");
console.log("wrote", OUT, Object.keys(result).length, "pages,", body.length, "bytes");
