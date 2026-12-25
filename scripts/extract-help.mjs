#!/usr/bin/env node
// Extracts the help / policy page copy (shipping, care & repair, terms,
// privacy, image credits) from the prebuilt frontend bundle, plus the image
// credit register from assets/credits.json, into supabase/seed/*.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUNDLE = path.join(ROOT, 'assets', 'index-DBmb-sy4.js');
const CREDITS_FILE = path.join(ROOT, 'assets', 'credits.json');
const OPT_DIR = path.join(ROOT, 'assets', 'opt');
const SEED_DIR = path.join(ROOT, 'supabase', 'seed');
const SITE_BASE = '/theexstudio001-yra.github.io/';
const BT = String.fromCharCode(96);

function fail(msg) {
  console.error('extract-help: ' + msg);
  process.exit(1);
}

const src = fs.readFileSync(BUNDLE, 'utf8');

// ---------------------------------------------------------------------------
// Bundle template extraction
// ---------------------------------------------------------------------------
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

function extractPageTemplates(text) {
  const marker = 'Da={';
  const start = text.indexOf(marker);
  if (start === -1) fail('Da pages object not found in bundle');
  const pages = {};
  let i = start + marker.length;
  while (i < text.length) {
    const m = /^([a-zA-Z][a-zA-Z0-9]*):/.exec(text.slice(i, i + 60));
    if (!m) break;
    const key = m[1];
    const open = i + m[0].length;
    if (text[open] !== BT) break;
    const close = scanTemplateEnd(text, open);
    pages[key] = text.slice(open + 1, close);
    i = close + 1;
    if (text[i] === ',') i += 1;
    else if (text[i] === '}') break;
  }
  return pages;
}

// ---------------------------------------------------------------------------
// HTML helpers
// ---------------------------------------------------------------------------
function decodeEntities(str) {
  const named = {
    amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', pound: '£', times: '×',
    ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', hellip: '…',
    copy: '©', reg: '®', trade: '™', rarr: '→', larr: '←', middot: '·', bull: '•', deg: '°',
    eacute: 'é', egrave: 'è', agrave: 'à', ccedil: 'ç', uuml: 'ü', ouml: 'ö', auml: 'ä',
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
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function cleanInline(html) {
  return html.replace(/\s+/g, ' ').trim();
}

function one(re, text, label) {
  const m = re.exec(text);
  if (!m) throw new Error(label + ' not found');
  return m;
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

// ---------------------------------------------------------------------------
// Shared page pieces
// ---------------------------------------------------------------------------
function pageRegion(html) {
  const a = html.indexOf('</header>');
  const b = html.indexOf('<footer class="site-footer">');
  if (a === -1 || b === -1 || b <= a) throw new Error('page region not found');
  return html.slice(a + '</header>'.length, b);
}

function parseHero(region) {
  const section = one(
    /<section class="page-hero wrap">\s*<div class="page-hero-grid">\s*<div>([\s\S]*?)<\/div>\s*(?:(<a class="text-link"[^>]*>[\s\S]*?<\/a>)\s*)?<\/div>\s*<\/section>/,
    region,
    'page hero',
  );
  const body = section[1];
  const eyebrow = /<p class="eyebrow">([\s\S]*?)<\/p>/.exec(body)?.[1] ?? '';
  const h1 = one(/<h1[^>]*>([\s\S]*?)<\/h1>/, body, 'hero h1');
  const after = body.slice(h1.index + h1[0].length);
  const intro = /<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/.exec(after)?.[1] ?? '';
  let linkLabel = '';
  let linkHref = '';
  if (section[2]) {
    const link = /<a class="text-link" href="([^"]+)">([\s\S]*?)<\/a>/.exec(section[2]);
    if (!link) throw new Error('hero link not found');
    linkLabel = htmlToText(link[2]);
    linkHref = link[1];
  }
  return {
    eyebrow: htmlToText(eyebrow),
    heading: htmlToText(h1[1]),
    intro: htmlToText(intro),
    link_label: linkLabel,
    link_href: linkHref,
  };
}

function parseActions(html) {
  const actions = [];
  for (const m of html.matchAll(/<a class="([^"]+)" href="([^"]+)">([\s\S]*?)<\/a>/g)) {
    actions.push({
      label: htmlToText(m[3]),
      href: m[2],
      variant: m[1].split(/\s+/).includes('btn') ? 'primary' : 'link',
    });
  }
  if (actions.length === 0) throw new Error('no actions found');
  return actions;
}

function findCta(region) {
  const m = /<section class="about-cta wrap">[\s\S]*?<div class="about-cta-inner">\s*<div>\s*<p class="eyebrow">([\s\S]*?)<\/p>\s*<h2>([\s\S]*?)<\/h2>\s*<p>([\s\S]*?)<\/p>\s*<\/div>\s*<div class="cta-actions">([\s\S]*?)<\/div>/.exec(region);
  if (!m) return null;
  return {
    type: 'cta',
    eyebrow: htmlToText(m[1]),
    heading: htmlToText(m[2]),
    body: htmlToText(m[3]),
    actions: parseActions(m[4]),
  };
}

function afterHero(region) {
  const end = region.indexOf('</section>');
  if (end === -1) throw new Error('hero section end not found');
  return region.slice(end + '</section>'.length);
}

// ---------------------------------------------------------------------------
// Individual pages
// ---------------------------------------------------------------------------
function buildShipping(html) {
  const region = pageRegion(html);
  const hero = parseHero(region);
  const rest = afterHero(region);
  const blocks = [];

  const values = one(
    /<div class="about-values about-values--four">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>/,
    rest,
    'shipping highlight cards',
  )[1];
  const cards = [];
  for (const m of values.matchAll(/<div class="about-value"><span class="about-value-label">([\s\S]*?)<\/span><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div>/g)) {
    cards.push({ label: htmlToText(m[1]), title: htmlToText(m[2]), body: htmlToText(m[3]) });
  }
  if (cards.length !== 4) throw new Error('expected 4 shipping highlight cards, got ' + cards.length);
  blocks.push({ type: 'cards', items: cards });

  const legal = parseLegal(region);
  blocks.push(...legal.blocks);

  return {
    slug: 'shipping',
    ...hero,
    note: legal.note,
    blocks,
  };
}

const CARE_CRAFTS = {
  Pashmina: 'pashmina',
  Carpets: 'carpet',
  'Papier-mâché': 'papier-mache',
  Walnut: 'walnut',
};

function buildCare(html) {
  const region = pageRegion(html);
  const hero = parseHero(region);
  const legal = parseLegal(region);
  return {
    slug: 'care',
    ...hero,
    note: legal.note,
    blocks: legal.blocks,
  };
}

function parseLegal(html) {
  const article = between(html, '<article class="legal-body">', '</article>');
  const noteMatch = /<p class="legal-note">([\s\S]*?)<\/p>/.exec(article);
  const note = noteMatch ? htmlToText(noteMatch[1]) : '';
  const body = article
    .replace(/<p class="legal-note">[\s\S]*?<\/p>/, '')
    .replace(/<div class="rate-table-wrap">\s*([\s\S]*?)\s*<\/div>/g, '$1');
  const blocks = [];
  const blockRe = /<(h2|h3|p|ul|ol|table)\b([^>]*)>([\s\S]*?)<\/\1>/g;
  for (const m of body.matchAll(blockRe)) {
    const tag = m[1];
    const attrs = m[2];
    const inner = m[3];
    if (tag === 'h2') {
      const id = /id="([^"]+)"/.exec(attrs)?.[1] ?? '';
      const text = htmlToText(inner);
      if (!id || !text) throw new Error('legal heading missing id/text: ' + inner.slice(0, 60));
      blocks.push({ type: 'heading', id, text });
    } else if (tag === 'h3') {
      const text = htmlToText(inner);
      if (!text) throw new Error('empty legal subheading');
      blocks.push({ type: 'subheading', text });
    } else if (tag === 'p') {
      const content = cleanInline(inner);
      if (!content) throw new Error('empty legal paragraph');
      blocks.push({ type: 'paragraph', html: content });
    } else if (tag === 'table') {
      const thead = /<thead>([\s\S]*?)<\/thead>/.exec(inner);
      const head = thead ? [...thead[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((th) => htmlToText(th[1])) : [];
      const tbody = /<tbody>([\s\S]*?)<\/tbody>/.exec(inner);
      const rows = [...(tbody ? tbody[1] : inner).matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)]
        .map((tr) => [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((td) => htmlToText(td[1])))
        .filter((row) => row.length > 0);
      if (head.length === 0 || rows.length === 0) throw new Error('legal table missing head/rows');
      blocks.push({ type: 'table', head, rows });
    } else {
      const items = [...inner.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((li) => cleanInline(li[1]));
      if (items.length === 0) throw new Error('empty legal list');
      blocks.push({ type: 'list', ordered: tag === 'ol', items });
    }
  }
  const leftover = body.replace(blockRe, '').replace(/\s+/g, ' ').trim();
  if (leftover) throw new Error('unparsed legal HTML: ' + leftover.slice(0, 120));
  if (blocks.length === 0) throw new Error('no legal blocks parsed');
  return { note, blocks };
}

function between(text, startMarker, endMarker) {
  const a = text.indexOf(startMarker);
  if (a === -1) throw new Error('start marker not found: ' + startMarker);
  const b = text.indexOf(endMarker, a + startMarker.length);
  if (b === -1) throw new Error('end marker not found: ' + endMarker);
  return text.slice(a + startMarker.length, b);
}

function buildTerms(html) {
  const region = pageRegion(html);
  const hero = parseHero(region);
  const legal = parseLegal(region);
  return {
    slug: 'terms',
    ...hero,
    note: legal.note,
    blocks: legal.blocks,
  };
}

function buildPrivacy(html) {
  const region = pageRegion(html);
  const hero = parseHero(region);
  const legal = parseLegal(region);
  return {
    slug: 'privacy',
    ...hero,
    note: legal.note,
    blocks: legal.blocks,
  };
}

function buildCreditsPage(html) {
  const region = pageRegion(html);
  const hero = parseHero(region);
  const intro = one(/<p class="credits-intro">([\s\S]*?)<\/p>/, region, 'credits intro')[1];
  return {
    slug: 'credits',
    ...hero,
    blocks: [{ type: 'paragraph', html: cleanInline(intro) }],
  };
}

// ---------------------------------------------------------------------------
// Image credits
// ---------------------------------------------------------------------------
const THUMB_BY_FILE = {
  'assets/shawl.jpg': 'shawl.webp',
  'assets/motif-from-kashmir-shawl-pheerozee-turquoise-color.jpg': 'motif.webp',
  'assets/millefleur-carpet-with-a-flower-and-trellis.jpg': 'millefleur-carpet.webp',
  'assets/handwoven-kashmir-pashmina.jpg': 'handwoven-pashmina.webp',
  'assets/embroidered-pashmina-shawl.jpg': 'embroidered-pashmina.webp',
  'assets/pashmina-boteh.jpg': 'pashmina-boteh.webp',
  'assets/kashmir-papier-mache-trinket-boxes.jpg': 'papier-mache-boxes.webp',
  'assets/kashmiri-woodcarving-and-paper-mache.jpg': 'woodcarving.webp',
  'assets/a-shawl-weaver-s-shop-by-bishan.jpg': 'weaver-painting.webp',
  'assets/spencer-plaza-colonnade.jpg': 'spencer-colonnade.webp',
  'assets/kashmir-durbar-carpet-north-india-late-19th.jpg': 'durbar-carpet.webp',
  'assets/woolen-carpet-with-millefleurs-decoration.jpg': 'woolen-carpet.webp',
};

function buildImageCredits(creditsHtml) {
  const raw = JSON.parse(fs.readFileSync(CREDITS_FILE, 'utf8'));
  if (!Array.isArray(raw) || raw.length === 0) throw new Error('assets/credits.json is empty');
  const optFiles = new Set(fs.readdirSync(OPT_DIR));

  // Order the register the way the credits page lists the images, then extras.
  const pageThumbs = [...pageRegion(creditsHtml).matchAll(/<img class="credit-thumb" src="[^"]*\/assets\/opt\/([^"]+)"[^>]*>/g)].map(
    (m) => m[1],
  );
  const thumbToFile = new Map(Object.entries(THUMB_BY_FILE).map(([file, thumb]) => [thumb, file]));
  const ordered = [];
  for (const thumb of pageThumbs) {
    const file = thumbToFile.get(thumb);
    if (!file) throw new Error('no credits.json record for credits-page thumbnail ' + thumb);
    const record = raw.find((r) => r.file === file);
    if (!record) throw new Error('credits.json has no entry for ' + file);
    if (!ordered.includes(record)) ordered.push(record);
  }
  for (const record of raw) {
    if (!ordered.includes(record)) ordered.push(record);
  }

  const out = ordered.map((r, index) => {
    const file = String(r.file ?? '').trim();
    const thumb = THUMB_BY_FILE[file];
    if (!thumb) throw new Error('no thumbnail mapping for ' + file);
    if (!optFiles.has(thumb)) throw new Error('missing optimized image assets/opt/' + thumb);
    const title = String(r.title ?? '').trim();
    const credit = String(r.credit ?? '').trim();
    if (!title || !credit) throw new Error('credit record without title/credit: ' + file);
    for (const key of ['page', 'licenseUrl', 'image']) {
      const value = String(r[key] ?? '');
      if (value && !/^https?:\/\//.test(value)) throw new Error('unexpected URL in ' + key + ' for ' + file);
    }
    return {
      title,
      creator: String(r.creator ?? '').trim(),
      date: String(r.date ?? '').trim(),
      license: String(r.license ?? '').trim(),
      license_code: String(r.licenseCode ?? '').trim(),
      license_url: String(r.licenseUrl ?? '').trim(),
      source_url: String(r.page ?? '').trim(),
      via: String(r.via ?? '').trim(),
      original_file: file,
      original_url: String(r.image ?? '').trim(),
      thumb_url: SITE_BASE + 'assets/opt/' + thumb,
      credit,
      credit_required: r.creditRequired === true,
      notes: Array.isArray(r.notes) ? r.notes.map((n) => String(n)) : [],
      sort_order: index,
      is_visible: true,
    };
  });
  return out;
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------
let templates;
try {
  templates = extractPageTemplates(src);
} catch (err) {
  fail('could not read page templates: ' + err.message);
}

const requiredKeys = ['shipping', 'care', 'terms', 'privacy', 'credits'];
for (const key of requiredKeys) {
  if (typeof templates[key] !== 'string') fail('page template missing from bundle: ' + key);
}

const builders = [
  ['shipping', buildShipping],
  ['care', buildCare],
  ['terms', buildTerms],
  ['privacy', buildPrivacy],
  ['credits', buildCreditsPage],
];

const pages = [];
for (const [key, build] of builders) {
  const html = templates[key];
  const title = decodeEntities(/<title>([\s\S]*?)<\/title>/.exec(html)?.[1] ?? '').trim();
  const description = decodeEntities(/<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '').trim();
  if (!title || !description) fail('missing title or meta description on page ' + key);
  let built;
  try {
    built = build(html);
  } catch (err) {
    fail('could not parse ' + key + ': ' + err.message);
  }
  if (!built.heading) fail('empty heading on page ' + key);
  if (!built.slug || !/^[a-z0-9-]+$/.test(built.slug)) fail('bad slug for ' + key);
  let pageDescription = description;
  if (key === 'shipping') {
    // Cash on delivery is unavailable; adjust the meta description too.
    pageDescription = description.replace(', cash on delivery and the return process', ' and the return process');
    if (/cash on delivery/i.test(pageDescription)) fail('shipping meta description still promises COD');
  }
  if (key === 'credits' && !built.link_label) fail('credits hero link missing');
  pages.push({
    slug: built.slug,
    title,
    description: pageDescription,
    eyebrow: built.eyebrow ?? '',
    heading: built.heading,
    intro: built.intro ?? '',
    note: built.note ?? '',
    link_label: built.link_label ?? '',
    link_href: built.link_href ?? '',
    blocks: built.blocks,
    is_published: true,
    sort_order: pages.length,
  });
}

let imageCredits;
try {
  imageCredits = buildImageCredits(templates.credits);
} catch (err) {
  fail('could not build image credits: ' + err.message);
}

// Final guards.
// The shipping refund policy may mention refunds for Cash on Delivery orders;
// that clause is policy wording, not an offer of COD, so strip it before checking.
const COD_REFUND_CLAUSE =
  'For Cash on Delivery orders, refund arrangements will be communicated by our support team.';
for (const page of pages) {
  const text = JSON.stringify(page).replaceAll(COD_REFUND_CLAUSE, '');
  if (/cash[ -]on[ -]delivery|\(COD\)/i.test(text)) fail('COD promise survived normalisation in page ' + page.slug);
  if (/cash on delivery/i.test(text)) fail('cash on delivery text survived in page ' + page.slug);
  if (/Available on eligible pincodes/i.test(text)) {
    const at = text.search(/Available on eligible pincodes/i);
    fail('COD availability survived in page ' + page.slug + ': ' + text.slice(Math.max(0, at - 160), at + 80));
  }
}
const suspicious = findSuspicious(pages).concat(findSuspicious(imageCredits, 'credits'));
if (suspicious.length) fail('mojibake survived extraction:\n  - ' + suspicious.slice(0, 10).join('\n  - '));

fs.mkdirSync(SEED_DIR, { recursive: true });
fs.writeFileSync(path.join(SEED_DIR, 'pages.json'), JSON.stringify(pages, null, 2) + '\n', 'utf8');
fs.writeFileSync(
  path.join(SEED_DIR, 'image-credits.json'),
  JSON.stringify(imageCredits, null, 2) + '\n',
  'utf8',
);

console.log('extract-help: OK');
console.log('  pages:', pages.map((p) => p.slug + ' (' + p.blocks.length + ' blocks)').join(', '));
console.log('  image credits:', imageCredits.length, '| thumbnails mapped:', imageCredits.filter((c) => c.thumb_url).length);
