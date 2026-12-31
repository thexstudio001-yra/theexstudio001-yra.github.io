#!/usr/bin/env node
// Generates static per-route HTML with route-specific metadata, structured data,
// prerendered markup, sitemap.xml, robots.txt and 404.html.
//
// Usage:
//   npm run build:seo              (metadata + prerender via dev-site + CDP)
//   npm run build:seo -- --no-prerender
//
// Prerender requirements: dev-site on SITE_PORT (default 4173), dev-api on 4174
// and headless Chrome with CDP on CDP_PORT (default 9333).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE_ORIGIN = 'https://thexstudio001-yra.github.io';
const BASE = '/theexstudio001-yra.github.io';
const SITE = SITE_ORIGIN + BASE;
const SITE_PORT = Number(process.env.SITE_PORT || 4173);
const CDP_PORT = Number(process.env.CDP_PORT || 9333);
const NO_PRERENDER = process.argv.includes('--no-prerender');
const TODAY = new Date().toISOString().slice(0, 10);

const SEED_DIR = path.join(ROOT, 'supabase', 'seed');
const readJson = (name) => JSON.parse(fs.readFileSync(path.join(SEED_DIR, name), 'utf8'));
const products = readJson('products.json');
const faqs = readJson('faqs.json');
const pages = readJson('pages.json');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'img', 'manifest.json'), 'utf8')).images;
const pageBySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));

const INDEX_ROBOTS = 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
const NOINDEX_ROBOTS = 'noindex,follow';
const HOME_TITLE = 'Kashmir Emporium | Pashmina & wool neck scarves, Chennai';
const HOME_DESC = 'Pure pashmina shawls and soft wool neck scarves, chosen at the Kashmir Emporium counter in Spencer Plaza, Chennai.';
const FAQ_TITLE = 'Frequently Asked Questions | Kashmir Emporium';
const FAQ_DESC = 'Answers about pashmina authenticity, ordering, payments, shipping, returns, care and repairs at Kashmir Emporium, Chennai.';
const STORE = {
  name: 'Kashmir Emporium',
  phone: '+91 98401 68196',
  email: 'shibiramarts@hotmail.com',
  street: 'F 110 & F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai',
  locality: 'Chennai',
  region: 'Tamil Nadu',
  postal: '600002',
  country: 'IN',
  instagram: 'https://www.instagram.com/kashmir_emporium_chennai/'
};

function escHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escAttr(value) {
  return escHtml(value).replace(/"/g, '&quot;');
}
function clip(text, max) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  return s.slice(0, max - 1).replace(/[\s,.;:-]+\S*$/, '') + '…';
}
function assetUrl(src) {
  const s = String(src || '');
  if (/^https?:\/\//i.test(s)) return s;
  if (s.startsWith(BASE + '/')) return SITE_ORIGIN + s;
  if (s.startsWith('/')) return SITE + s;
  return SITE + '/' + s.replace(/^\/+/, '');
}
function rawAsset(rel) {
  return SITE + '/' + String(rel).replace(/^\/+/, '');
}
function img(slug, width) {
  const entry = manifest[slug];
  if (!entry) throw new Error('Unknown image slug: ' + slug);
  const rel = (entry.webp && entry.webp[width]) || entry.fallback;
  return rawAsset(rel);
}
function canonicalFor(routePath) {
  return routePath === '/' ? SITE + '/' : SITE + routePath + '/';
}
function safeJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
function breadcrumb(canonical, routePath, extra) {
  const items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }];
  const parent = extra && extra.parent;
  if (parent) items.push({ '@type': 'ListItem', position: items.length + 1, name: parent.name, item: SITE + parent.path + '/' });
  if (routePath !== '/') items.push({ '@type': 'ListItem', position: items.length + 1, name: extra && extra.name ? extra.name : 'Page' });
  return {
    '@type': 'BreadcrumbList',
    '@id': canonical + '#breadcrumb',
    itemListElement: items.map((it) => (it.item ? it : { '@type': 'ListItem', position: it.position, name: it.name }))
  };
}

const HOME_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': SITE + '/#store',
      name: STORE.name,
      url: SITE + '/',
      image: img('shawl-hero', 1200),
      logo: img('ke-logo-mark', 320),
      telephone: STORE.phone,
      email: STORE.email,
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        streetAddress: STORE.street,
        addressLocality: STORE.locality,
        addressRegion: STORE.region,
        postalCode: STORE.postal,
        addressCountry: STORE.country
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '09:30',
          closes: '21:00'
        }
      ],
      sameAs: [STORE.instagram]
    },
    {
      '@type': 'WebSite',
      '@id': SITE + '/#website',
      name: STORE.name,
      url: SITE + '/',
      inLanguage: 'en-IN',
      publisher: { '@id': SITE + '/#store' }
    }
  ]
};

function webPageLd(seo, routePath, options = {}) {
  const graph = [
    {
      '@type': options.schemaType || 'WebPage',
      '@id': seo.canonical + '#webpage',
      url: seo.canonical,
      name: seo.title,
      description: seo.description,
      isPartOf: { '@id': SITE + '/#website' },
      about: { '@id': SITE + '/#store' },
      inLanguage: 'en-IN'
    },
    breadcrumb(seo.canonical, routePath, { name: options.crumb || seo.title.split(' | ')[0], parent: options.parent })
  ];
  if (options.extraGraph) graph.push(...options.extraGraph);
  return { '@context': 'https://schema.org', '@graph': graph };
}

function productLd(product, canonical) {
  const images = [];
  for (const candidate of [product.image, ...(product.gallery || [])]) {
    if (!candidate || !candidate.src) continue;
    const url = assetUrl(candidate.src);
    if (!images.includes(url)) images.push(url);
  }
  const productNode = {
    '@type': 'Product',
    '@id': canonical + '#product',
    name: product.name,
    sku: product.id,
    description: product.description || product.shortName || product.name,
    image: images,
    category: product.category || 'Pashmina',
    brand: { '@type': 'Brand', name: 'Kashmir Emporium' }
  };
  if (product.price !== null && product.price !== undefined) {
    productNode.offers = {
      '@type': 'Offer',
      url: canonical,
      priceCurrency: 'INR',
      price: Number(product.price),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: 'Kashmir Emporium' }
    };
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      productNode,
      {
        '@type': 'BreadcrumbList',
        '@id': canonical + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: 'The collection', item: SITE + '/collection/' },
          { '@type': 'ListItem', position: 3, name: product.name }
        ]
      }
    ]
  };
}

function faqLd() {
  const entries = faqs.filter((f) => f.is_active !== false);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': canonicalFor('/faq') + '#faq',
        url: canonicalFor('/faq'),
        name: FAQ_TITLE,
        description: FAQ_DESC,
        mainEntity: entries.map((f) => ({
          '@type': 'Question',
          name: String(f.question || '').replace(/^Q\d+\.\s*/, ''),
          acceptedAnswer: { '@type': 'Answer', text: f.answer || '' }
        }))
      },
      breadcrumb(canonicalFor('/faq'), '/faq', { name: 'Frequently Asked Questions' })
    ]
  };
}

function collectionLd(seo) {
  const items = products.map((p, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    url: canonicalFor('/product/' + p.id),
    name: p.name
  }));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': seo.canonical + '#webpage',
        url: seo.canonical,
        name: seo.title,
        description: seo.description,
        isPartOf: { '@id': SITE + '/#website' },
        mainEntity: { '@id': seo.canonical + '#items' },
        inLanguage: 'en-IN'
      },
      { '@type': 'ItemList', '@id': seo.canonical + '#items', numberOfItems: items.length, itemListElement: items },
      breadcrumb(seo.canonical, '/collection', { name: 'The collection' })
    ]
  };
}

function pageDef(slug) {
  return pageBySlug[slug] || {};
}

// Page definitions (metadata source of truth for static routes).
const routeDefs = [
  {
    path: '/',
    outDir: '',
    category: 'home',
    title: HOME_TITLE,
    description: HOME_DESC,
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'A hand-embroidered Kashmir pashmina shawl at Kashmir Emporium, Chennai',
    jsonLd: HOME_LD,
    sitemap: { changefreq: 'weekly', priority: '1.0' }
  },
  {
    path: '/collection',
    outDir: 'collection',
    category: 'collection',
    title: 'The collection | Kashmir Emporium',
    description: 'Browse the Kashmir Emporium collection: handwoven pashmina shawls, jamawar and Kani pieces, sozni embroidery and wool neck scarves.',
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'The Kashmir Emporium pashmina collection',
    jsonLd: collectionLd,
    sitemap: { changefreq: 'daily', priority: '0.9' }
  },
  {
    path: '/about',
    outDir: 'about',
    title: 'About | Kashmir Emporium, Chennai',
    description: 'Meet Kashmir Emporium, a family counter at Spencer Plaza, Chennai, bringing pashmina, carpets and Kashmir crafts from the Valley to the city.',
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('weaver-painting', 800),
    ogImageAlt: 'A historical painting of Kashmiri shawl weavers at work',
    crumb: 'About',
    schemaType: 'AboutPage',
    sitemap: { changefreq: 'monthly', priority: '0.6' }
  },
  {
    path: '/contact',
    outDir: 'contact',
    title: 'Contact | Kashmir Emporium',
    description: 'Visit Kashmir Emporium at Spencer Plaza, Chennai, call +91 98401 68196, or send a message about a piece, an order or a repair.',
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('spencer-exterior', 800),
    ogImageAlt: 'Spencer Plaza, Chennai, home of the Kashmir Emporium counter',
    crumb: 'Contact',
    schemaType: 'ContactPage',
    sitemap: { changefreq: 'monthly', priority: '0.6' }
  },
  {
    path: '/journal',
    outDir: 'journal',
    title: 'Stories from the counter | Kashmir Emporium',
    description: 'Notes from the Kashmir Emporium counter in Chennai: the people, places and craft behind every pashmina shawl and hand-knotted carpet.',
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('spencer-colonnade', 800),
    ogImageAlt: 'The colonnade at Spencer Plaza, Chennai',
    crumb: 'Journal',
    schemaType: 'CollectionPage',
    sitemap: { changefreq: 'monthly', priority: '0.6' }
  },
  {
    path: '/journal/pashmina',
    outDir: 'journal/pashmina',
    title: 'From Srinagar to Spencer Plaza | Kashmir Emporium',
    description: 'Follow a pashmina shawl from the looms of Srinagar to the Kashmir Emporium counter at Spencer Plaza, Chennai.',
    robots: INDEX_ROBOTS,
    type: 'article',
    ogImage: img('weaver-painting', 800),
    ogImageAlt: 'A historical painting of Kashmiri shawl weavers at work',
    crumb: 'From Srinagar to Spencer Plaza',
    parent: { name: 'Journal', path: '/journal' },
    sitemap: { changefreq: 'monthly', priority: '0.6' }
  },
  {
    path: '/journal/carpets',
    outDir: 'journal/carpets',
    title: 'What we keep from Kashmir | Kashmir Emporium',
    description: 'A closer look at the hand-knotted carpets, walnut wood and papier-mache objects kept at the Kashmir Emporium counter in Chennai.',
    robots: INDEX_ROBOTS,
    type: 'article',
    ogImage: img('durbar-carpet', 800),
    ogImageAlt: 'A hand-knotted Kashmir Durbar carpet',
    crumb: 'What we keep from Kashmir',
    parent: { name: 'Journal', path: '/journal' },
    sitemap: { changefreq: 'monthly', priority: '0.6' }
  },
  {
    path: '/faq',
    outDir: 'faq',
    title: FAQ_TITLE,
    description: FAQ_DESC,
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'A hand-embroidered Kashmir pashmina shawl',
    jsonLdBuilder: 'faq',
    sitemap: { changefreq: 'monthly', priority: '0.7' }
  },
  {
    path: '/care',
    outDir: 'care',
    title: pageDef('care').title || 'Care & Repair | Kashmir Emporium',
    description: pageDef('care').description || 'Care and repair guide for Kashmir Emporium shawls: cleaning, drying, storage, embroidery care, repair services and how to request a repair.',
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Care guide for Kashmir Emporium pashmina shawls',
    crumb: 'Care & Repair',
    sitemap: { changefreq: 'monthly', priority: '0.6' }
  },
  {
    path: '/shipping',
    outDir: 'shipping',
    title: pageDef('shipping').title || 'Shipping & Returns | Kashmir Emporium',
    description: pageDef('shipping').description || 'Shipping and returns policy for Kashmir Emporium: dispatch times, delivery windows, packaging, returns, exchanges, refunds and customer support.',
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Kashmir Emporium shipping and returns',
    crumb: 'Shipping & Returns',
    sitemap: { changefreq: 'monthly', priority: '0.6' }
  },
  {
    path: '/terms',
    outDir: 'terms',
    title: pageDef('terms').title || 'Terms & Conditions | Kashmir Emporium',
    description: pageDef('terms').description || 'Terms and conditions for Kashmir Emporium: website usage, products, pricing, payments, orders, shipping, returns, intellectual property, privacy and contact information.',
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Kashmir Emporium terms and conditions',
    crumb: 'Terms & Conditions',
    sitemap: { changefreq: 'yearly', priority: '0.4' }
  },
  {
    path: '/privacy',
    outDir: 'privacy',
    title: pageDef('privacy').title || 'Privacy Policy | Kashmir Emporium',
    description: pageDef('privacy').description || 'Kashmir Emporium Privacy Policy: information we collect, how we use it, payment security, cookies, sharing, data protection, your privacy rights and contact details.',
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Kashmir Emporium privacy policy',
    crumb: 'Privacy Policy',
    sitemap: { changefreq: 'yearly', priority: '0.4' }
  },
  {
    path: '/order',
    outDir: 'order',
    title: 'Track Your Order | Kashmir Emporium',
    description: 'Track a Kashmir Emporium order with your order number and email, and check delivery or cash-on-delivery status.',
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Track your Kashmir Emporium order',
    crumb: 'Track Your Order',
    sitemap: { changefreq: 'monthly', priority: '0.5' }
  },
  {
    path: '/process',
    outDir: 'process',
    title: 'How We Work | Kashmir Emporium',
    description: 'How pieces are chosen, checked and packed at Kashmir Emporium, from the counter in Spencer Plaza to your door.',
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('weaver-painting', 800),
    ogImageAlt: 'Kashmiri shawl weavers at work',
    crumb: 'How We Work',
    sitemap: { changefreq: 'monthly', priority: '0.6' }
  },
  {
    path: '/credits',
    outDir: 'credits',
    title: 'Image credits | Kashmir Emporium',
    description: 'Image credits, licences and sources for photographs used on the Kashmir Emporium website.',
    robots: INDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Kashmir Emporium image credits',
    crumb: 'Image credits',
    sitemap: { changefreq: 'yearly', priority: '0.3' }
  },
  {
    path: '/wishlist',
    outDir: 'wishlist',
    title: 'Your wishlist | Kashmir Emporium',
    description: 'Pieces you have saved from the Kashmir Emporium collection.',
    robots: NOINDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Your Kashmir Emporium wishlist',
    crumb: 'Your wishlist',
    inSitemap: false
  },
  {
    path: '/checkout',
    outDir: 'checkout',
    title: 'Checkout | Kashmir Emporium',
    description: 'Review your bag and place your Kashmir Emporium order with cash on delivery.',
    robots: NOINDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Kashmir Emporium checkout',
    crumb: 'Checkout',
    inSitemap: false
  },
  {
    path: '/login',
    outDir: 'login',
    title: 'Sign in | Kashmir Emporium',
    description: 'Sign in to your Kashmir Emporium account to see your orders, saved addresses and wishlist.',
    robots: NOINDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Kashmir Emporium sign in',
    crumb: 'Sign in',
    inSitemap: false
  },
  {
    path: '/register',
    outDir: 'register',
    title: 'Create an account | Kashmir Emporium',
    description: 'Create a Kashmir Emporium account to save your bag, wishlist, addresses and order history.',
    robots: NOINDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Create a Kashmir Emporium account',
    crumb: 'Create an account',
    inSitemap: false
  },
  {
    path: '/forgot-password',
    outDir: 'forgot-password',
    title: 'Forgot your password | Kashmir Emporium',
    description: 'Request a secure password reset link for your Kashmir Emporium account.',
    robots: NOINDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Reset your Kashmir Emporium password',
    crumb: 'Forgot password',
    inSitemap: false
  },
  {
    path: '/account',
    outDir: 'account',
    title: 'Your account | Kashmir Emporium',
    description: 'Manage your Kashmir Emporium profile, saved addresses, password and recent orders.',
    robots: NOINDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Your Kashmir Emporium account',
    crumb: 'Your account',
    inSitemap: false
  },
  {
    path: '/orders',
    outDir: 'orders',
    title: 'Your orders | Kashmir Emporium',
    description: 'View your Kashmir Emporium orders, track deliveries, cancel unpaid orders and request returns.',
    robots: NOINDEX_ROBOTS,
    type: 'website',
    ogImage: img('shawl-hero', 1200),
    ogImageAlt: 'Your Kashmir Emporium orders',
    crumb: 'Your orders',
    inSitemap: false
  }
];

const productRoutes = products.map((p) => ({
  path: '/product/' + p.id,
  outDir: 'product/' + p.id,
  category: 'product',
  product: p
}));

const genericProductRoute = {
  path: '/product',
  outDir: 'product',
  category: 'product',
  product: products[0],
  canonicalPath: '/product/' + products[0].id
};

function resolveSeo(route) {
  if (route.category === 'product') {
    const p = route.product;
    const seo = {
      title: p.name + ' | Kashmir Emporium',
      description: clip(p.description || p.shortName || p.name, 160),
      robots: INDEX_ROBOTS,
      type: 'product',
      ogImage: assetUrl(p.image && p.image.src),
      ogImageAlt: (p.image && p.image.alt) || p.name,
      canonical: canonicalFor(route.canonicalPath || route.path)
    };
    seo.jsonLd = productLd(p, seo.canonical);
    return seo;
  }
  const seo = {
    title: route.title,
    description: route.description,
    robots: route.robots,
    type: route.type,
    ogImage: route.ogImage,
    ogImageAlt: route.ogImageAlt,
    canonical: canonicalFor(route.path)
  };
  if (typeof route.jsonLd === 'function') seo.jsonLd = route.jsonLd(seo);
  else if (route.jsonLdBuilder === 'faq') seo.jsonLd = faqLd();
  else if (route.jsonLd) seo.jsonLd = route.jsonLd;
  else {
    seo.jsonLd = webPageLd(seo, route.path, {
      schemaType: route.schemaType,
      crumb: route.crumb,
      parent: route.parent
    });
  }
  return seo;
}

function renderSeoBlock(seo) {
  const titleAttr = escAttr(seo.title);
  const descAttr = escAttr(seo.description);
  const lines = [
    '<!-- ke-seo:start -->',
    `  <link rel="canonical" href="${escAttr(seo.canonical)}">`,
    `  <meta name="robots" content="${escAttr(seo.robots)}">`,
    `  <meta property="og:type" content="${escAttr(seo.type || 'website')}">`,
    '  <meta property="og:site_name" content="Kashmir Emporium">',
    '  <meta property="og:locale" content="en_IN">',
    `  <meta property="og:title" content="${titleAttr}">`,
    `  <meta property="og:description" content="${descAttr}">`,
    `  <meta property="og:url" content="${escAttr(seo.canonical)}">`,
    `  <meta property="og:image" content="${escAttr(seo.ogImage)}">`,
    seo.ogImageAlt ? `  <meta property="og:image:alt" content="${escAttr(seo.ogImageAlt)}">` : '',
    '  <meta name="twitter:card" content="summary_large_image">',
    `  <meta name="twitter:title" content="${titleAttr}">`,
    `  <meta name="twitter:description" content="${descAttr}">`,
    `  <meta name="twitter:image" content="${escAttr(seo.ogImage)}">`,
    `  <script type="application/ld+json" id="ke-structured-data">${safeJson(seo.jsonLd)}</script>`,
    '  <!-- ke-seo:end -->'
  ].filter(Boolean);
  return lines.join('\n');
}

function renderPage(shell, route, seo, prerender) {
  let html = shell;
  if (route.path !== '/') {
    html = html.replace(/[ \t]*<!-- ke-intro:start -->[\s\S]*?<!-- ke-intro:end -->\r?\n?/, '');
  }
  html = html.replace(/<title>[\s\S]*?<\/title>/, '<title>' + escHtml(seo.title) + '</title>');
  html = html.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + escAttr(seo.description) + '">');
  html = html.replace(/<!-- ke-seo:start -->[\s\S]*?<!-- ke-seo:end -->/, renderSeoBlock(seo));
  html = html.replace(
    /<!-- ke-prerender:start -->[\s\S]*?<!-- ke-prerender:end -->/,
    '<!-- ke-prerender:start -->' + (prerender || '') + '<!-- ke-prerender:end -->'
  );
  return html;
}

function buildRouteMetaMap() {
  const map = {};
  for (const route of routeDefs) {
    if (route.path === '/' || route.category === 'product') continue;
    const seo = resolveSeo(route);
    map[route.path] = {
      title: seo.title,
      description: seo.description,
      robots: seo.robots,
      type: seo.type,
      ogImage: seo.ogImage,
      ogImageAlt: seo.ogImageAlt
    };
  }
  return map;
}

function injectRouteMeta(shell) {
  const map = buildRouteMetaMap();
  const block = '/* ke-route-meta:start */\n      var ROUTE_META = ' + JSON.stringify(map) + ';\n      /* ke-route-meta:end */';
  const markerRe = /\/\* ke-route-meta:start \*\/[\s\S]*?\/\* ke-route-meta:end \*\//;
  if (!markerRe.test(shell)) throw new Error('Could not find ke-route-meta markers in index.html');
  return shell.replace(markerRe, () => block);
}

function buildSitemap() {
  const urls = [];
  for (const route of routeDefs) {
    if (route.inSitemap === false) continue;
    const seo = resolveSeo(route);
    urls.push({ loc: seo.canonical, changefreq: route.sitemap?.changefreq || 'monthly', priority: route.sitemap?.priority || '0.5' });
  }
  for (const p of products) {
    urls.push({ loc: canonicalFor('/product/' + p.id), changefreq: 'weekly', priority: '0.8' });
  }
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  ];
  for (const u of urls) {
    lines.push('  <url>');
    lines.push('    <loc>' + escHtml(u.loc) + '</loc>');
    lines.push('    <lastmod>' + TODAY + '</lastmod>');
    lines.push('    <changefreq>' + u.changefreq + '</changefreq>');
    lines.push('    <priority>' + u.priority + '</priority>');
    lines.push('  </url>');
  }
  lines.push('</urlset>');
  return lines.join('\n') + '\n';
}

const ROBOTS_TXT = [
  'User-agent: *',
  'Allow: /',
  `Disallow: ${BASE}/admin/`,
  `Disallow: ${BASE}/wishlist/`,
  `Disallow: ${BASE}/checkout/`,
  `Disallow: ${BASE}/verify-email/`,
  `Disallow: ${BASE}/reset-password/`,
  `Disallow: ${BASE}/login/`,
  `Disallow: ${BASE}/register/`,
  `Disallow: ${BASE}/forgot-password/`,
  `Disallow: ${BASE}/account/`,
  `Disallow: ${BASE}/orders/`,
  '',
  `Sitemap: ${SITE}/sitemap.xml`,
  ''
].join('\n');

function build404() {
  const redirectScript = `    (function () {
      var BASE = '${BASE}';
      var p = location.pathname;
      if (p.indexOf(BASE) === 0) p = p.slice(BASE.length) || '/';
      if (p.length > 1) p = p.replace(/\\/+$/, '') || '/';
      var orderMatch = p.match(/^\\/orders\\/([^/]+)$/);
      if (orderMatch) {
        var orderId = orderMatch[1];
        var orderQuery = 'order=' + orderId;
        if (location.search && location.search.length > 1) orderQuery += '&' + location.search.slice(1);
        location.replace(BASE + '/orders/?' + orderQuery + location.hash);
        return;
      }
      var map = {
        '/shop': '/collection/',
        '/cart': '/checkout/',
        '/bag': '/checkout/',
        '/search': '/collection/',
        '/track-order': '/order/',
        '/shipping-policy': '/shipping/',
        '/refund-policy': '/shipping/',
        '/return-policy': '/shipping/',
        '/returns': '/shipping/',
        '/privacy-policy': '/privacy/'
      };
      var to = map[p];
      if (!to) {
        var routes = ['/about', '/contact', '/journal', '/journal/pashmina', '/journal/carpets', '/faq', '/care', '/shipping', '/terms', '/privacy', '/order', '/process', '/credits', '/collection', '/product', '/wishlist', '/checkout', '/verify-email', '/reset-password', '/login', '/register', '/forgot-password', '/account', '/orders'];
        if (routes.indexOf(p) >= 0) to = p + '/';
      }
      if (to) location.replace(BASE + to + location.search + location.hash);
    })();`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page not found | Kashmir Emporium</title>
  <meta name="description" content="The page you were looking for could not be found. Explore the Kashmir Emporium collection of pashmina shawls and neck scarves, or contact our Chennai counter.">
  <meta name="robots" content="noindex,follow">
  <meta name="theme-color" content="#FBF8F5">
  <link rel="icon" href="${BASE}/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${BASE}/css/style.css">
  <link rel="stylesheet" href="${BASE}/css/market.css">
  <link rel="stylesheet" href="${BASE}/css/editorial.css">
  <link rel="stylesheet" href="${BASE}/css/map-box.css">
  <link rel="stylesheet" href="${BASE}/css/care-widget.css">
  <link rel="stylesheet" href="${BASE}/css/palette.css?v=2">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${BASE}/css/finish.css?v=81">
  <style>
    body { margin: 0; background: #f6f1e8; color: #2b1d18; }
    .ke-404 { min-height: 78vh; display: grid; place-items: center; padding: 64px 20px; box-sizing: border-box; }
    .ke-404__inner { max-width: 620px; text-align: center; }
    .ke-404__logo { display: inline-block; margin-bottom: 30px; }
    .ke-404__logo img { display: block; width: 170px; height: auto; }
    .ke-404__eyebrow { margin: 0 0 12px; font: 600 12px/1.4 "Manrope", system-ui, sans-serif; letter-spacing: .18em; text-transform: uppercase; color: #8a5a2b; }
    .ke-404 h1 { margin: 0 0 14px; font-family: "Fraunces", Georgia, serif; font-size: clamp(34px, 6vw, 52px); font-weight: 500; line-height: 1.05; }
    .ke-404 p { margin: 0 auto 22px; max-width: 48ch; font: 400 16px/1.65 "Manrope", system-ui, sans-serif; color: #55453d; }
    .ke-404__actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin: 26px 0 20px; }
    .ke-404__btn { display: inline-block; padding: 13px 22px; border: 1px solid #6e2b26; border-radius: 999px; font: 600 13px/1 "Manrope", system-ui, sans-serif; letter-spacing: .04em; text-decoration: none; color: #6e2b26; }
    .ke-404__btn--dark { background: #6e2b26; color: #fff8ee; }
    .ke-404__links { font: 500 14px/1.6 "Manrope", system-ui, sans-serif; }
    .ke-404__links a { color: #6e2b26; }
  </style>
  <script>
${redirectScript}
  </script>
</head>
<body>
  <main class="ke-404" id="main">
    <div class="ke-404__inner">
      <a class="ke-404__logo" href="${BASE}/" aria-label="Kashmir Emporium home">
        <img src="${BASE}/assets/img/ke-logo-mark-320.webp" width="320" height="148" alt="Kashmir Emporium">
      </a>
      <p class="ke-404__eyebrow">404 — Page not found</p>
      <h1>This thread ends here.</h1>
      <p>The page may have moved, or the link may be incomplete. Explore the collection of pashmina shawls and neck scarves, or ask the counter for help.</p>
      <div class="ke-404__actions">
        <a class="ke-404__btn ke-404__btn--dark" href="${BASE}/collection/">Browse the collection</a>
        <a class="ke-404__btn" href="${BASE}/">Return home</a>
      </div>
      <p class="ke-404__links"><a href="${BASE}/contact/">Contact Kashmir Emporium</a> · <a href="${BASE}/faq/">Read the FAQ</a> · <a href="${BASE}/order/">Track an order</a></p>
    </div>
  </main>
</body>
</html>
`;
}

function buildVerifyEmailPage() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Verify your email | Kashmir Emporium</title>
  <meta name="description" content="Confirm the email address on your Kashmir Emporium account.">
  <meta name="robots" content="noindex,follow">
  <meta name="theme-color" content="#6e2b26">
  <link rel="icon" href="${BASE}/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${BASE}/css/style.css">
  <style>
    .ke-verify-page { margin: 0; background: #f6f1e8; color: #2b1d18; }
    .ke-verify { min-height: 82vh; display: grid; place-items: center; padding: 56px 20px; box-sizing: border-box; }
    .ke-verify__inner { width: 100%; max-width: 620px; text-align: center; }
    .ke-verify__logo { display: inline-block; margin-bottom: 30px; }
    .ke-verify__logo img { display: block; width: 170px; height: auto; }
    .ke-verify__eyebrow { margin: 0 0 12px; font: 600 12px/1.4 "Manrope", system-ui, sans-serif; letter-spacing: .18em; text-transform: uppercase; color: #8a5a2b; }
    .ke-verify__card { padding: 34px 28px 30px; border: 1px solid #d9c9b6; border-top: 3px solid #8a5a2b; border-radius: 6px; background: #fffaf2; box-shadow: 0 18px 44px rgba(43, 29, 24, 0.08); }
    .ke-verify__card[data-state="success"] { border-top-color: #3e6a4b; }
    .ke-verify__card[data-state="error"] { border-top-color: #9a3328; }
    .ke-verify h1 { margin: 0 0 14px; font-family: "Fraunces", Georgia, serif; font-size: clamp(30px, 5vw, 42px); font-weight: 500; line-height: 1.1; }
    .ke-verify__message { margin: 0 auto; max-width: 46ch; font: 400 16px/1.65 "Manrope", system-ui, sans-serif; color: #55453d; }
    .ke-verify__actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-top: 26px; }
    .ke-verify__actions[hidden] { display: none; }
    .ke-verify__btn { display: inline-block; padding: 12px 20px; border: 1px solid #6e2b26; border-radius: 999px; font: 600 13px/1 "Manrope", system-ui, sans-serif; letter-spacing: .04em; text-decoration: none; color: #6e2b26; }
    .ke-verify__btn--dark { background: #6e2b26; color: #fff8ee; }
  </style>
  <script src="${BASE}/assets/ke-config.js"></script>
  <script src="${BASE}/assets/verify-email.js" defer></script>
</head>
<body class="ke-verify-page">
  <main class="ke-verify" id="main">
    <div class="ke-verify__inner">
      <a class="ke-verify__logo" href="${BASE}/" aria-label="Kashmir Emporium home">
        <img src="${BASE}/assets/img/ke-logo-mark-320.webp" width="320" height="148" alt="Kashmir Emporium">
      </a>
      <p class="ke-verify__eyebrow">Kashmir Emporium account</p>
      <section class="ke-verify__card" data-verify-card data-state="loading" aria-labelledby="ke-verify-title">
        <h1 id="ke-verify-title" data-verify-title>Verifying your email&hellip;</h1>
        <p class="ke-verify__message" data-verify-message role="status" aria-live="polite">Please wait while we confirm your email address.</p>
        <div class="ke-verify__actions" data-verify-actions hidden>
          <a class="ke-verify__btn ke-verify__btn--dark" href="${BASE}/">Return to the shop</a>
          <a class="ke-verify__btn" href="${BASE}/contact/">Contact us</a>
        </div>
      </section>
    </div>
  </main>
</body>
</html>
`;
}

function buildResetPasswordPage() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Reset your password | Kashmir Emporium</title>
  <meta name="description" content="Choose a new password for your Kashmir Emporium account.">
  <meta name="robots" content="noindex,follow">
  <meta name="theme-color" content="#6e2b26">
  <link rel="icon" href="${BASE}/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${BASE}/css/style.css">
  <style>
    .ke-reset-page { margin: 0; background: #f6f1e8; color: #2b1d18; }
    .ke-reset { min-height: 82vh; display: grid; place-items: center; padding: 56px 20px; box-sizing: border-box; }
    .ke-reset__inner { width: 100%; max-width: 560px; text-align: center; }
    .ke-reset__logo { display: inline-block; margin-bottom: 30px; }
    .ke-reset__logo img { display: block; width: 170px; height: auto; }
    .ke-reset__eyebrow { margin: 0 0 12px; font: 800 11px/1.4 "Manrope", system-ui, sans-serif; letter-spacing: .16em; text-transform: uppercase; color: #8a5a2b; }
    .ke-reset__card { padding: clamp(26px, 5vw, 38px) clamp(20px, 4vw, 34px); border: 1px solid #d9c9b6; border-top: 3px solid #8a5a2b; border-radius: 8px; background: #fffaf2; box-shadow: 0 18px 44px rgba(43, 29, 24, 0.08); text-align: left; }
    .ke-reset__card[data-state="success"] { border-top-color: #3e6a4b; }
    .ke-reset__card[data-state="error"] { border-top-color: #9a3328; }
    .ke-reset__card h1 { margin: 0 0 12px; font-family: "Fraunces", Georgia, serif; font-size: clamp(30px, 5vw, 40px); font-weight: 500; line-height: 1.1; letter-spacing: -0.02em; }
    .ke-reset__message { margin: 0; font: 400 15px/1.65 "Manrope", system-ui, sans-serif; color: #55453d; }
    .ke-reset__form { display: grid; gap: 14px; margin-top: 22px; }
    .ke-reset__field { display: flex; flex-direction: column; gap: 7px; }
    .ke-reset__field label { font: 800 11px/1.35 "Manrope", system-ui, sans-serif; letter-spacing: .08em; text-transform: uppercase; color: #6e6256; }
    .ke-reset__input { display: block; width: 100%; box-sizing: border-box; height: 48px; padding: 0 14px; border: 1px solid #cfc7b9; border-radius: 8px; background: #fff; font: 500 16px/1.3 "Manrope", system-ui, sans-serif; color: #221a15; -webkit-appearance: none; appearance: none; }
    .ke-reset__input:focus { border-color: #6e2b26; outline: 0; box-shadow: 0 0 0 3px rgba(110, 43, 38, 0.12); }
    .ke-reset__input:disabled { background: #f4f0e8; opacity: .75; }
    .ke-reset__hint { margin: -4px 0 0; font: 500 12px/1.5 "Manrope", system-ui, sans-serif; color: #6e6256; }
    .ke-reset__status { margin: 0; padding: 10px 12px; border-left: 3px solid #9a3328; border-radius: 0 6px 6px 0; background: #fbeeec; font: 500 13px/1.55 "Manrope", system-ui, sans-serif; color: #7a2018; }
    .ke-reset__status.is-error { border-left-color: #9a3328; background: #fbeeec; color: #7a2018; }
    .ke-reset__btn { display: inline-flex; align-items: center; justify-content: center; min-height: 46px; padding: 0 20px; border: 1px solid #6e2b26; border-radius: 999px; background: transparent; font: 800 12.5px/1 "Manrope", system-ui, sans-serif; letter-spacing: .01em; text-decoration: none; color: #6e2b26; cursor: pointer; transition: background .2s ease, color .2s ease; }
    .ke-reset__btn:hover { background: #f4e9e5; }
    .ke-reset__btn--dark { background: #6e2b26; color: #fff8ee; }
    .ke-reset__btn--dark:hover { background: #4f1d1a; color: #fff8ee; }
    .ke-reset__btn[disabled] { cursor: not-allowed; opacity: .55; }
    .ke-reset__btn[hidden] { display: none; }
    .ke-reset__form .ke-reset__btn { width: 100%; margin-top: 2px; border-radius: 8px; }
    .ke-reset__actions { display: flex; flex-wrap: wrap; gap: 10px 12px; align-items: center; margin-top: 22px; }
    .ke-reset__link { font: 800 12.5px/1.5 "Manrope", system-ui, sans-serif; color: #6e2b26; text-decoration: underline; text-underline-offset: 3px; }
    .ke-reset__help { margin: 20px 0 0; font: 500 12.5px/1.6 "Manrope", system-ui, sans-serif; color: #6e6256; }
    .ke-reset__help a { color: #6e2b26; font-weight: 700; }
    [hidden] { display: none !important; }
  </style>
  <script src="${BASE}/assets/ke-config.js"></script>
  <script src="${BASE}/assets/reset-password.js" defer></script>
</head>
<body class="ke-reset-page">
  <main class="ke-reset" id="main">
    <div class="ke-reset__inner">
      <a class="ke-reset__logo" href="${BASE}/" aria-label="Kashmir Emporium home">
        <img src="${BASE}/assets/img/ke-logo-mark-320.webp" width="320" height="148" alt="Kashmir Emporium">
      </a>
      <p class="ke-reset__eyebrow">Kashmir Emporium account</p>
      <section class="ke-reset__card" data-reset-card data-state="loading" aria-labelledby="ke-reset-title">
        <h1 id="ke-reset-title" data-reset-title>Choose a new password</h1>
        <p class="ke-reset__message" data-reset-message role="status" aria-live="polite">Checking your password reset link&hellip;</p>
        <form class="ke-reset__form" data-reset-form novalidate hidden>
          <div class="ke-reset__field">
            <label for="ke-reset-password">New password</label>
            <input class="ke-reset__input" id="ke-reset-password" name="password" type="password" required minlength="8" maxlength="72" autocomplete="new-password" placeholder="At least 8 characters">
          </div>
          <div class="ke-reset__field">
            <label for="ke-reset-confirm">Confirm new password</label>
            <input class="ke-reset__input" id="ke-reset-confirm" name="confirm" type="password" required minlength="8" maxlength="72" autocomplete="new-password" placeholder="Repeat your new password">
          </div>
          <p class="ke-reset__hint">Use 8 to 72 characters. Your new password must be different from your current one.</p>
          <p class="ke-reset__status" data-reset-status role="alert" hidden></p>
          <button class="ke-reset__btn ke-reset__btn--dark" type="submit">Update password</button>
        </form>
        <div class="ke-reset__actions" data-reset-actions hidden>
          <a class="ke-reset__btn ke-reset__btn--dark" href="${BASE}/login/">Sign in</a>
          <a class="ke-reset__btn" href="${BASE}/">Return to the shop</a>
          <a class="ke-reset__link" data-reset-request href="${BASE}/forgot-password/">Request a new reset link</a>
        </div>
      </section>
      <p class="ke-reset__help">Need help? Call <a href="tel:+919840168196">+91 98401 68196</a>.</p>
    </div>
  </main>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// Prerender capture over CDP

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function openCdp() {
  const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json();
  const target = targets.find((t) => t.type === 'page');
  if (!target) throw new Error('No CDP page target');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });
  let seq = 0;
  const pending = new Map();
  ws.addEventListener('message', (ev) => {
    let msg;
    try {
      msg = JSON.parse(typeof ev.data === 'string' ? ev.data : Buffer.from(ev.data).toString('utf8'));
    } catch {
      return;
    }
    if (!msg.id) return;
    const p = pending.get(msg.id);
    if (!p) return;
    pending.delete(msg.id);
    if (msg.error) p.reject(new Error(p.method + ': ' + msg.error.message));
    else p.resolve(msg.result);
  });
  function send(method, params = {}) {
    const id = ++seq;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject, method });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async function evaluate(expression) {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) {
      const ex = r.exceptionDetails.exception;
      throw new Error('evaluate failed: ' + ((ex && (ex.description || ex.value)) || r.exceptionDetails.text));
    }
    return r.result ? r.result.value : undefined;
  }
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__KE_PRERENDER__ = true;' });
  return { send, evaluate, close: () => { try { ws.close(); } catch {} } };
}

const WAIT_EXPR = {
  home: "!!document.querySelector('#root h1') && !!document.querySelector('.hero-plate img')",
  collection: "!!(window.KE_PIECES && window.KE_PIECES.length) && document.querySelectorAll('.product-card').length > 0",
  product: "!!(window.KE_PIECES && window.KE_PIECES.length) && !!document.querySelector('.product-main img') && !!document.querySelector('#root h1')",
  page: "!!document.querySelector('#root main, #root h1, #root .empty-state')"
};

async function captureRoute(cdp, route) {
  const expectPath = BASE + (route.path === '/' ? '/' : route.path + '/');
  const url = `http://127.0.0.1:${SITE_PORT}${expectPath}`;
  await cdp.send('Page.navigate', { url });
  const deadline = Date.now() + 12000;
  let lastErr = null;
  let ready = false;
  // wait for the new document to commit, load, then show the route-specific marker
  while (Date.now() < deadline) {
    try {
      const state = JSON.parse(await cdp.evaluate('JSON.stringify({ r: document.readyState, p: location.pathname })'));
      if (state.r === 'complete' && state.p === expectPath) {
        const ok = await cdp.evaluate(
          route.category === 'product' || route.category === 'collection' || route.category === 'home'
            ? WAIT_EXPR[route.category]
            : WAIT_EXPR.page
        );
        if (ok) {
          ready = true;
          break;
        }
      }
    } catch (e) {
      lastErr = e;
    }
    await sleep(150);
  }
  if (!ready) {
    console.warn(`  prerender wait timed out for ${route.path}${lastErr ? ' (' + lastErr.message + ')' : ''}`);
  }
  await sleep(route.category === 'collection' ? 900 : 600);
  const html = await cdp.evaluate("(document.getElementById('root') || {}).innerHTML || ''");
  if (!html || html.length < 200) {
    console.warn(`  prerender snapshot looks empty for ${route.path} (${html ? html.length : 0} chars)`);
  }
  return html;
}

async function main() {
  const indexPath = path.join(ROOT, 'index.html');
  let shell = fs.readFileSync(indexPath, 'utf8');
  shell = injectRouteMeta(shell);

  const allRoutes = [...routeDefs, genericProductRoute, ...productRoutes];
  for (const route of allRoutes) {
    if (!route.outDir) continue;
    const dir = path.join(ROOT, route.outDir);
    if (fs.existsSync(dir)) {
      const st = fs.statSync(dir);
      if (!st.isDirectory()) throw new Error('Route output conflicts with an existing file: ' + route.outDir);
    }
  }

  let cdp = null;
  if (!NO_PRERENDER) {
    try {
      const health = await fetch(`http://127.0.0.1:${SITE_PORT}${BASE}/`);
      if (!health.ok) throw new Error('HTTP ' + health.status);
      cdp = await openCdp();
      console.log('Prerender: connected to CDP on port ' + CDP_PORT + ', site on port ' + SITE_PORT);
    } catch (e) {
      throw new Error('Prerender requires dev-api/dev-site/headless Chrome: ' + e.message + ' (start them, or pass --no-prerender intentionally)');
    }
  }

  const prerendered = new Map();
  if (cdp) {
    for (const route of allRoutes) {
      prerendered.set(route.path, await captureRoute(cdp, route));
      console.log(`  prerendered ${route.path} (${prerendered.get(route.path).length} chars)`);
    }
    cdp.close();
  }

  let written = 0;
  for (const route of allRoutes) {
    const seo = resolveSeo(route);
    const html = renderPage(shell, route, seo, prerendered.get(route.path) || '');
    const dest = route.outDir ? path.join(ROOT, route.outDir, 'index.html') : indexPath;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, html);
    written++;
  }

  // Remove stale generated product directories that are no longer in the seed.
  const productDir = path.join(ROOT, 'product');
  const keep = new Set(products.map((p) => p.id));
  if (fs.existsSync(productDir)) {
    for (const entry of fs.readdirSync(productDir, { withFileTypes: true })) {
      if (!entry.isDirectory() || keep.has(entry.name)) continue;
      const stale = path.join(productDir, entry.name, 'index.html');
      if (fs.existsSync(stale) && fs.readFileSync(stale, 'utf8').includes('ke-prerender:start')) {
        fs.rmSync(path.join(productDir, entry.name), { recursive: true, force: true });
      }
    }
  }

  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), buildSitemap());
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), ROBOTS_TXT);
  fs.writeFileSync(path.join(ROOT, '404.html'), build404());
  fs.mkdirSync(path.join(ROOT, 'verify-email'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'verify-email', 'index.html'), buildVerifyEmailPage());
  fs.mkdirSync(path.join(ROOT, 'reset-password'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'reset-password', 'index.html'), buildResetPasswordPage());

  console.log(`Wrote ${written + 2} HTML pages, sitemap.xml (${routeDefs.filter((r) => r.inSitemap !== false).length + products.length} URLs), robots.txt, 404.html, verify-email/index.html and reset-password/index.html`);
  if (!cdp) console.log('Prerendered markup was skipped (--no-prerender or CDP/dev-site unavailable).');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
