#!/usr/bin/env node
// Extracts the catalogue, categories, FAQ and starter collections from the
// prebuilt frontend bundle (assets/index-*.js) into supabase/seed/*.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUNDLE = path.join(ROOT, 'assets', 'index-DBmb-sy4.js');
const SEED_DIR = path.join(ROOT, 'supabase', 'seed');
const BT = String.fromCharCode(96);

const src = fs.readFileSync(BUNDLE, 'utf8');

function fail(msg) {
  console.error('extract-catalog: ' + msg);
  process.exit(1);
}

// Find the closing backtick of a template literal, honouring backslash escapes.
function scanTemplateEnd(text, openIdx) {
  for (let i = openIdx + 1; i < text.length; i++) {
    const ch = text[i];
    if (ch === '\\') {
      i += 1;
      continue;
    }
    if (ch === BT) return i;
  }
  throw new Error('unterminated template literal');
}

// Find the closing quote of a single- or double-quoted string literal.
function scanStringEnd(text, openIdx) {
  const quote = text[openIdx];
  for (let i = openIdx + 1; i < text.length; i++) {
    const ch = text[i];
    if (ch === '\\') {
      i += 1;
      continue;
    }
    if (ch === quote) return i;
  }
  throw new Error('unterminated string literal');
}

// Evaluate a raw JS template literal body the same way the browser would.
function evalTemplateBody(raw) {
  if (raw.includes('${')) throw new Error('template literal contains interpolation');
  return new Function('"use strict"; return ' + BT + raw + BT + ';')();
}

// Find a balanced { ... } object literal starting at openIdx, honouring strings.
function scanBalanced(text, openIdx) {
  let depth = 0;
  let quote = null;
  for (let i = openIdx; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (ch === '\\') {
        i += 1;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === BT) {
      quote = ch;
      continue;
    }
    if (ch === '{') depth += 1;
    else if (ch === '}') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  throw new Error('unbalanced braces');
}

// The bundle holds strings that were UTF-8 encoded twice (or more) before being
// embedded; undo the damage by re-decoding valid UTF-8 byte sequences.
function fixString(str) {
  let cur = str;
  for (let round = 0; round < 5; round += 1) {
    if (!/[\u0080-\u00ff]/.test(cur)) return cur;
    const bytes = new Uint8Array(cur.length);
    for (let i = 0; i < cur.length; i += 1) {
      const code = cur.charCodeAt(i);
      if (code > 0xff) return cur;
      bytes[i] = code;
    }
    let decoded;
    try {
      decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch {
      return cur;
    }
    if (decoded === cur) return cur;
    cur = decoded;
  }
  return cur;
}

function deepFix(value) {
  if (typeof value === 'string') return fixString(value);
  if (Array.isArray(value)) return value.map(deepFix);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [key, val] of Object.entries(value)) out[key] = deepFix(val);
    return out;
  }
  return value;
}

function findSuspicious(value, where = '') {
  const hits = [];
  if (typeof value === 'string') {
    if (/Ã|Â|â€/.test(value)) hits.push(where + ': ' + value.slice(0, 90));
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => hits.push(...findSuspicious(v, where + '[' + i + ']')));
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) hits.push(...findSuspicious(v, where + '.' + k));
  }
  return hits;
}

function decodeEntities(str) {
  const named = {
    amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', pound: '£', times: '×',
    ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', hellip: '…',
    copy: '©', reg: '®', trade: '™', rarr: '→', larr: '←', middot: '·', bull: '•',
  };
  return str.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, ent) => {
    if (ent[0] === '#') {
      const code = ent[1].toLowerCase() === 'x' ? parseInt(ent.slice(2), 16) : parseInt(ent.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return named[ent.toLowerCase()] ?? match;
  });
}

function htmlToText(html) {
  const text = html
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\s*\/\s*p\s*>/gi, '\n\n')
    .replace(/<\s*li[^>]*>/gi, '• ')
    .replace(/<[^>]+>/g, '');
  return decodeEntities(text)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function writeJson(name, data) {
  const file = path.join(SEED_DIR, name);
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
  console.log('  wrote', path.relative(ROOT, file), '(' + (Array.isArray(data) ? data.length + ' items' : typeof data) + ')');
}

// ---------------------------------------------------------------------------
// 1. Products
// ---------------------------------------------------------------------------
const catMarker = 'const Oy=JSON.parse(';
const catMarkerIdx = src.indexOf(catMarker);
if (catMarkerIdx === -1) fail('catalog marker not found in bundle');
const catLiteralStart = catMarkerIdx + catMarker.length;
const catQuote = src[catLiteralStart];
let catLiteralEnd;
if (catQuote === BT) catLiteralEnd = scanTemplateEnd(src, catLiteralStart);
else if (catQuote === '"' || catQuote === "'") catLiteralEnd = scanStringEnd(src, catLiteralStart);
else fail('unexpected catalog literal delimiter: ' + JSON.stringify(catQuote));
const catExpr = 'JSON.parse(' + src.slice(catLiteralStart, catLiteralEnd + 1) + ')';
let rawProducts;
try {
  rawProducts = new Function('"use strict"; return (' + catExpr + ');')();
} catch (err) {
  fail('could not evaluate catalog expression: ' + err.message);
}
if (!Array.isArray(rawProducts) || rawProducts.length === 0) fail('catalog is empty or not an array');
const products = deepFix(rawProducts);

// ---------------------------------------------------------------------------
// 2. Categories
// ---------------------------------------------------------------------------
const categories = (() => {
  const marker = 'window.KE_CATEGORIES=';
  const idx = src.indexOf(marker);
  if (idx === -1) fail('KE_CATEGORIES marker not found');
  const open = src.indexOf('{', idx + marker.length);
  const close = scanBalanced(src, open);
  let raw;
  try {
    raw = new Function('"use strict"; return (' + src.slice(open, close + 1) + ');')();
  } catch (err) {
    fail('could not evaluate KE_CATEGORIES: ' + err.message);
  }
  const fixed = deepFix(raw);
  const list = [];
  let order = 0;
  for (const [slug, value] of Object.entries(fixed)) {
    if (slug === 'all') continue; // synthetic "everything" view, not a real category
    if (!/^[a-z0-9-]+$/.test(slug)) fail('bad category slug: ' + slug);
    if (!value || typeof value.label !== 'string' || !Array.isArray(value.filters)) {
      fail('bad category shape for ' + slug);
    }
    list.push({
      slug,
      label: value.label.trim(),
      title: String(value.title || '').trim(),
      lede: String(value.lede || '').trim(),
      filters: value.filters.map((f) => String(f)),
      sort_order: order++,
      is_active: true,
    });
  }
  if (list.length === 0) fail('no categories extracted');
  return list;
})();
const categorySlugs = new Set(categories.map((c) => c.slug));

// ---------------------------------------------------------------------------
// Validate products
// ---------------------------------------------------------------------------
const problems = [];
const seenIds = new Set();
const ALLOWED_KEYS = new Set([
  'id', 'name', 'shortName', 'category', 'craft', 'price', 'image', 'gallery', 'meta',
  'badge', 'featured', 'description', 'details', 'variants', 'lead',
]);
const normalizedProducts = products.map((p, index) => {
  const where = 'product[' + index + ']' + (p && p.id ? ' (' + p.id + ')' : '');
  if (!p || typeof p !== 'object') {
    problems.push(where + ': not an object');
    return null;
  }
  for (const key of Object.keys(p)) {
    if (!ALLOWED_KEYS.has(key)) problems.push(where + ': unexpected key "' + key + '"');
  }
  const id = String(p.id ?? '').trim();
  if (!/^[a-z0-9-]+$/.test(id)) problems.push(where + ': invalid id "' + id + '"');
  if (seenIds.has(id)) problems.push(where + ': duplicate id');
  seenIds.add(id);
  const name = String(p.name ?? '').trim();
  if (!name) problems.push(where + ': empty name');
  const category = String(p.category ?? '').trim();
  if (!categorySlugs.has(category)) problems.push(where + ': unknown category "' + category + '"');
  const price = p.price === null || p.price === undefined || p.price === '' ? null : Number(p.price);
  if (price !== null && (!Number.isFinite(price) || price < 0)) problems.push(where + ': invalid price ' + p.price);
  const image = p.image && typeof p.image === 'object' ? { src: String(p.image.src ?? ''), alt: String(p.image.alt ?? '') } : null;
  if (!image || !image.src) problems.push(where + ': missing image');
  const gallery = Array.isArray(p.gallery)
    ? p.gallery.map((g) => ({ src: String(g?.src ?? ''), alt: String(g?.alt ?? '') })).filter((g) => g.src)
    : [];
  const details = Array.isArray(p.details)
    ? p.details.map((d) => [String(d?.[0] ?? ''), String(d?.[1] ?? '')]).filter((d) => d[0] && d[1])
    : [];
  if (!Array.isArray(p.details) || details.length !== p.details.length) {
    problems.push(where + ': malformed details');
  }
  const variants = Array.isArray(p.variants)
    ? [...new Set(p.variants.map((v) => String(v).trim()).filter(Boolean))]
    : [];
  for (const strKey of ['shortName', 'craft', 'meta', 'badge', 'description', 'lead']) {
    if (p[strKey] !== undefined && typeof p[strKey] !== 'string') problems.push(where + ': ' + strKey + ' is not a string');
  }
  const out = {
    id,
    name,
    shortName: String(p.shortName ?? '').trim(),
    category,
    craft: String(p.craft ?? '').trim(),
    price,
    image: image ?? { src: '', alt: '' },
    gallery,
    meta: String(p.meta ?? '').trim(),
    badge: String(p.badge ?? '').trim(),
    description: String(p.description ?? '').trim(),
    details,
    variants,
    lead: String(p.lead ?? '').trim(),
  };
  if (p.featured === true) out.featured = true;
  return out;
});
if (problems.length) fail('product validation failed:\n  - ' + problems.join('\n  - '));
const suspicious = findSuspicious(normalizedProducts);
if (suspicious.length) fail('mojibake survived decoding:\n  - ' + suspicious.slice(0, 10).join('\n  - '));

// ---------------------------------------------------------------------------
// 3. FAQ
// ---------------------------------------------------------------------------
const daStart = src.indexOf('Da={');
if (daStart === -1) fail('Da pages marker not found');
const faqMarker = src.indexOf('faq:' + BT, daStart);
if (faqMarker === -1) fail('faq template not found');
const faqOpen = src.indexOf(BT, faqMarker);
const faqClose = scanTemplateEnd(src, faqOpen);
let faqHtml;
try {
  faqHtml = evalTemplateBody(src.slice(faqOpen + 1, faqClose));
} catch (err) {
  fail('could not evaluate FAQ template: ' + err.message);
}
const faqs = [];
let faqOrder = 0;
for (const section of faqHtml.matchAll(/<section class="faq-group" id="([^"]+)">([\s\S]*?)<\/section>/g)) {
  const sectionId = section[1];
  const categoryName = htmlToText(/<h2>([\s\S]*?)<\/h2>/.exec(section[2])?.[1] ?? sectionId) || sectionId;
  const detailsRe = /<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g;
  for (const item of section[2].matchAll(detailsRe)) {
    const question = htmlToText(item[1]);
    const inner = /<div class="faq-answer-inner">([\s\S]*?)<\/div>\s*<\/div>/.exec(item[2])?.[1] ?? item[2];
    let answer = htmlToText(inner);
    if (!question || !answer) fail('empty FAQ entry in section ' + sectionId);
    // The user asked for cash on delivery to be marked unavailable, so the
    // seeded FAQ must not promise it.
    if (/cash on delivery/i.test(question)) {
      answer = 'Cash on delivery is currently unavailable. Pay by UPI or bank transfer.';
    }
    faqs.push({
      category: categoryName,
      question,
      answer,
      sort_order: faqOrder++,
      is_active: true,
      source_section: sectionId,
    });
  }
}
if (faqs.length === 0) fail('no FAQ entries extracted');
const suspiciousFaq = findSuspicious(faqs);
if (suspiciousFaq.length) fail('mojibake survived in FAQ:\n  - ' + suspiciousFaq.join('\n  - '));

// ---------------------------------------------------------------------------
// 4. Starter collections
// ---------------------------------------------------------------------------
const featuredIds = normalizedProducts.filter((p) => p.featured).map((p) => p.id);
const lastIds = normalizedProducts.slice(-8).map((p) => p.id).reverse();
const collections = [
  {
    slug: 'new-arrivals',
    name: 'New Arrivals',
    description: 'The latest pieces to reach the counter at Spencer Plaza.',
    badge: 'New',
    is_active: true,
    sort_order: 0,
    product_ids: lastIds,
  },
  {
    slug: 'best-collection',
    name: 'Best Collection',
    description: 'Signature pieces from the counter, chosen for the craft and the story.',
    badge: 'Best',
    is_active: true,
    sort_order: 1,
    product_ids: featuredIds,
  },
];

// ---------------------------------------------------------------------------
// Write
// ---------------------------------------------------------------------------
fs.mkdirSync(SEED_DIR, { recursive: true });
writeJson('products.json', normalizedProducts);
writeJson('categories.json', categories);
writeJson('faqs.json', faqs);
writeJson('collections.json', collections);

const byCategory = {};
const byCraft = {};
for (const p of normalizedProducts) {
  byCategory[p.category] = (byCategory[p.category] || 0) + 1;
  byCraft[p.craft] = (byCraft[p.craft] || 0) + 1;
}
const prices = normalizedProducts.map((p) => p.price).filter((v) => v !== null);
console.log('extract-catalog: OK');
console.log('  products:', normalizedProducts.length, '| by category:', JSON.stringify(byCategory));
console.log('  by craft:', JSON.stringify(byCraft));
console.log('  price range:', Math.min(...prices), '-', Math.max(...prices), '| on request:', normalizedProducts.filter((p) => p.price === null).length);
console.log('  featured:', featuredIds.join(', '));
console.log('  categories:', categories.map((c) => c.slug).join(', '));
console.log('  faqs:', faqs.length, '| collections:', collections.length);
