import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, '..');
const BASE = '/theexstudio001-yra.github.io';
const SRC_DIR = path.join(ROOT, 'assets', 'opt');
const OUT_DIR = path.join(ROOT, 'assets', 'img');
const WIDTHS = [400, 800, 1200];
const HERO_SLUGS = new Set(['shawl-hero']);
const LOGO_SLUG = 'ke-logo-mark';
const CONCURRENCY = 4;
const IMAGE_RE = /\.(jpe?g|png|webp|avif)$/i;

function rel(p) {
  return path.relative(ROOT, p).split(path.sep).join('/');
}

function listImages(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isFile() && IMAGE_RE.test(d.name))
    .map((d) => d.name)
    .sort();
}

function pickWidths(width, slug) {
  if (slug === LOGO_SLUG) return [160, 320];
  const targets = (HERO_SLUGS.has(slug) ? [400, 800, 1200, 1600] : WIDTHS).filter((w) => w <= width);
  if (!targets.length) return [width];
  return targets;
}

function escapeAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function parseAttrs(tag) {
  const inner = tag.replace(/^<img\b/i, '').replace(/\/?>$/, '');
  const attrs = [];
  const re = /([A-Za-z_:][A-Za-z0-9_:.\-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let m;
  while ((m = re.exec(inner))) {
    if (!m[0].trim()) {
      re.lastIndex++;
      continue;
    }
    const val = m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : null;
    attrs.push([m[1], val]);
  }
  return attrs;
}

function attrMap(attrs) {
  const map = {};
  for (const [k, v] of attrs) map[k.toLowerCase()] = v;
  return map;
}

function normalizeAssetKey(src) {
  let key = String(src || '').trim().split(/[?#]/)[0];
  if (key.startsWith(BASE + '/')) key = key.slice(BASE.length + 1);
  key = key.replace(/^\/+/, '');
  return key;
}

function lookupSrc(src, manifest) {
  const key = normalizeAssetKey(src);
  if (!key) return null;
  let slug = manifest.aliases[key];
  if (!slug) {
    const m = key.match(/assets\/img\/(.+?)-\d+\.(?:avif|webp|jpe?g|png)$/i);
    if (m) slug = m[1];
  }
  if (!slug) {
    const base = (key.split('/').pop() || '').replace(/\.[a-z0-9]+$/i, '');
    if (manifest.images[base]) slug = base;
  }
  return slug && manifest.images[slug] ? manifest.images[slug] : null;
}

function staticSrcset(entry, format) {
  const map = entry[format] || {};
  return entry.widths
    .filter((w) => map[w])
    .map((w) => `${BASE}/${map[w]} ${w}w`)
    .join(', ');
}

function sizesForClass(cls) {
  if (/brand-logo/.test(cls)) return '120px';
  if (/credit-thumb/.test(cls)) return '(max-width: 640px) 72px, 120px';
  if (/\bthumb\b/.test(cls)) return '48px';
  return '(max-width: 720px) 100vw, 50vw';
}

function buildPicture(tag, attrs, entry) {
  const map = attrMap(attrs);
  const sizes = sizesForClass(String(map.class || ''));
  const avif = staticSrcset(entry, 'avif');
  const webp = staticSrcset(entry, 'webp');
  const imgAttrs = [];
  let hasWidth = false;
  let hasHeight = false;
  let hasDecoding = false;
  for (const [k, v] of attrs) {
    const lk = k.toLowerCase();
    if (lk === 'srcset' || lk === 'sizes') continue;
    if (lk === 'src') {
      imgAttrs.push([k, `${BASE}/${entry.fallback}`]);
    } else if (lk === 'width') {
      hasWidth = true;
      imgAttrs.push([k, String(entry.w)]);
    } else if (lk === 'height') {
      hasHeight = true;
      imgAttrs.push([k, String(entry.h)]);
    } else if (lk === 'decoding') {
      hasDecoding = true;
      imgAttrs.push([k, v]);
    } else {
      imgAttrs.push([k, v]);
    }
  }
  if (!hasWidth) imgAttrs.push(['width', String(entry.w)]);
  if (!hasHeight) imgAttrs.push(['height', String(entry.h)]);
  if (!hasDecoding) imgAttrs.push(['decoding', 'async']);
  imgAttrs.push(['data-ke-pic', '1']);
  const img = `<img ${imgAttrs.map(([k, v]) => (v === null ? k : `${k}="${escapeAttr(v)}"`)).join(' ')}>`;
  const sources = [];
  if (avif) sources.push(`<source type="image/avif" srcset="${avif}" sizes="${sizes}">`);
  if (webp) sources.push(`<source type="image/webp" srcset="${webp}" sizes="${sizes}">`);
  return `<picture class="ke-pic">${sources.join('')}${img}</picture>`;
}

function convertStaticImages(text, manifest) {
  let converted = 0;
  const out = text.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/data-ke-pic/i.test(tag) || /\bsrcset\s*=/i.test(tag)) return tag;
    const attrs = parseAttrs(tag);
    const map = attrMap(attrs);
    if (!map.src) return tag;
    const entry = lookupSrc(map.src, manifest);
    if (!entry) return tag;
    converted++;
    return buildPicture(tag, attrs, entry);
  });
  return { text: out, converted };
}

function rewriteAssetPaths(text, manifest) {
  const canonical = (file) => {
    const slug = manifest.aliases['assets/opt/' + file];
    const entry = slug && manifest.images[slug];
    return entry ? `${BASE}/${entry.fallback}` : null;
  };
  let count = 0;
  const out = text
    .replace(/(?:\/theexstudio001-yra\.github\.io)?\/assets\/opt\/([A-Za-z0-9._%+\-]+\.(?:jpe?g|png|webp|avif))/gi, (m, file) => {
      const next = canonical(file);
      if (!next) return m;
      count++;
      return next;
    })
    .replace(/(^|[^A-Za-z0-9_./-])assets\/opt\/([A-Za-z0-9._%+\-]+\.(?:jpe?g|png|webp|avif))/gi, (m, pre, file) => {
      const next = canonical(file);
      if (!next) return m;
      count++;
      return pre + next;
    })
    .replace(
      /(?:\/theexstudio001-yra\.github\.io)?\/?assets\/img\/([A-Za-z0-9._%+\-]+)-\d+\.(?:jpe?g|png)/gi,
      (m, slug) => {
        const entry = manifest.images[slug];
        if (!entry) return m;
        count++;
        return `${BASE}/${entry.fallback}`;
      }
    );
  return { text: out, count };
}

function replaceOnce(text, needle, replacement, label) {
  const first = text.indexOf(needle);
  if (first === -1) throw new Error(`Missing patch target: ${label}`);
  if (text.indexOf(needle, first + 1) !== -1) throw new Error(`Ambiguous patch target: ${label}`);
  return text.slice(0, first) + replacement + text.slice(first + needle.length);
}

function replaceAllCount(text, needle, replacement) {
  let count = 0;
  const out = text.split(needle).join(replacement);
  count = text.split(needle).length - 1;
  return { text: out, count };
}

function updateBundleFallback(js, seedProducts) {
  const marker = 'const Oy=JSON.parse(';
  const start = js.indexOf(marker);
  if (start === -1) return { js, replaced: false };
  const endMarker = ';window.KE_IMAGES';
  const end = js.indexOf(endMarker, start);
  if (end === -1) throw new Error('Could not find end of Oy fallback catalogue');
  const literal = JSON.stringify(JSON.stringify(seedProducts));
  const next = `const Oy=JSON.parse(${literal})`;
  return { js: js.slice(0, start) + next + js.slice(end), replaced: true };
}

async function produceOne(srcPath, slug, outDir) {
  const buffer = await fs.promises.readFile(srcPath);
  const meta = await sharp(buffer).metadata();
  const swapped = meta.orientation && meta.orientation >= 5;
  const width = swapped ? meta.height : meta.width;
  const height = swapped ? meta.width : meta.height;
  const isLogo = slug === LOGO_SLUG;
  const widths = pickWidths(width, slug);
  const fallbackWidth = isLogo ? 320 : widths.includes(800) ? 800 : widths[widths.length - 1];

  const entry = {
    w: width,
    h: height,
    widths,
    avif: {},
    webp: {},
    fallback: '',
    fallbackWidth,
    fallbackType: 'image/webp',
    original: `assets/opt/${path.basename(srcPath)}`,
  };

  for (const w of widths) {
    const avifName = `${slug}-${w}.avif`;
    const webpName = `${slug}-${w}.webp`;
    const makeWebp = w <= 800 || HERO_SLUGS.has(slug);
    const avifPipeline = sharp(buffer)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .avif({ quality: isLogo ? 60 : 36, effort: 4, chromaSubsampling: '4:2:0' });
    const jobs = [
      avifPipeline.toBuffer().then((buf) => fs.promises.writeFile(path.join(outDir, avifName), buf)),
    ];
    if (makeWebp) {
      const webpPipeline = sharp(buffer)
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: isLogo ? 80 : 50, effort: 4 });
      jobs.push(webpPipeline.toBuffer().then((buf) => fs.promises.writeFile(path.join(outDir, webpName), buf)));
    }
    await Promise.all(jobs);
    entry.avif[w] = `assets/img/${avifName}`;
    if (makeWebp) entry.webp[w] = `assets/img/${webpName}`;
  }

  entry.fallback = entry.webp[fallbackWidth];

  const origBytes = (await fs.promises.stat(srcPath)).size;
  return { entry, origBytes, width, height };
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const name of fs.readdirSync(OUT_DIR)) {
    if (/\.(avif|webp|jpe?g|png|js|json)$/i.test(name)) fs.rmSync(path.join(OUT_DIR, name), { force: true });
  }

  const files = listImages(SRC_DIR);
  const slugs = new Map();
  for (const file of files) {
    const slug = file.replace(IMAGE_RE, '');
    if (slugs.has(slug)) throw new Error(`Duplicate image slug ${slug}: ${slugs.get(slug)} and ${file}`);
    slugs.set(slug, file);
  }

  const manifest = { base: BASE, images: {}, aliases: {} };
  const results = new Array(files.length);
  let cursor = 0;
  async function worker() {
    while (cursor < files.length) {
      const i = cursor++;
      const file = files[i];
      const slug = file.replace(IMAGE_RE, '');
      const srcPath = path.join(SRC_DIR, file);
      const result = await produceOne(srcPath, slug, OUT_DIR);
      results[i] = { file, slug, ...result };
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  let origTotal = 0;
  let generatedTotal = 0;
  for (const r of results) {
    manifest.images[r.slug] = r.entry;
    manifest.aliases[`assets/opt/${r.file}`] = r.slug;
    manifest.aliases[r.entry.fallback] = r.slug;
    manifest.aliases[r.slug] = r.slug;
    origTotal += r.origBytes;
    generatedTotal += fs.statSync(path.join(ROOT, r.entry.fallback)).size;
    for (const w of r.entry.widths) {
      generatedTotal += fs.statSync(path.join(ROOT, r.entry.avif[w])).size;
      if (r.entry.webp[w]) generatedTotal += fs.statSync(path.join(ROOT, r.entry.webp[w])).size;
    }
  }

  const manifestPretty = JSON.stringify(manifest, null, 2);
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), manifestPretty + '\n');
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.js'), `window.KE_IMG=${JSON.stringify(manifest)};\n`);

  const seedPath = path.join(ROOT, 'supabase', 'seed', 'products.json');
  const seedProducts = JSON.parse(fs.readFileSync(seedPath, 'utf8'));

  const bundlePath = path.join(ROOT, 'assets', 'index-DBmb-sy4.js');
  let js = fs.readFileSync(bundlePath, 'utf8');

  const fallbackResult = updateBundleFallback(js, seedProducts);
  js = fallbackResult.js;

  if (js.indexOf('window.KE_jsx=') === -1) {
    js = replaceOnce(js, 'var l=Uw(),', 'var l=Uw();window.KE_jsx=l.jsx;var ', 'expose jsx runtime');
  }
  const jsxPic = replaceAllCount(js, 'l.jsx("img",{', 'l.jsx(window.KE_Pic,{');
  js = jsxPic.text;

  const jsxPatches = [
    [
      '{src:"/theexstudio001-yra.github.io/assets/opt/shawl-hero.webp",alt:"",width:"1800",height:"1723"}',
      '{priority:!0,sizes:"(max-width: 900px) 100vw, 55vw",src:"/theexstudio001-yra.github.io/assets/opt/shawl-hero.webp",alt:"",width:"1800",height:"1723"}',
      'hero image',
    ],
    ['{src:F.src,alt:F.alt}', '{priority:!0,sizes:"(max-width: 900px) 100vw, 50vw",src:F.src,alt:F.alt}', 'product main image'],
    [
      '{src:s.image.src,alt:s.image.alt,loading:"lazy"}',
      '{sizes:"(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",src:s.image.src,alt:s.image.alt,loading:"lazy"}',
      'product card image',
    ],
    ['{src:s.img,alt:s.alt,loading:"lazy"}', '{sizes:"(max-width: 720px) 100vw, 33vw",src:s.img,alt:s.alt,loading:"lazy"}', 'category image'],
    [
      '{src:y.piece.image.src,alt:y.piece.image.alt,loading:"lazy"}',
      '{sizes:"86px",src:y.piece.image.src,alt:y.piece.image.alt,loading:"lazy"}',
      'cart line image',
    ],
    ['{src:P.src,alt:"",loading:"lazy"}', '{sizes:"96px",src:P.src,alt:"",loading:"lazy"}', 'product thumb image'],
    [
      '{src:w.piece.image.src,alt:w.piece.image.alt,loading:"lazy"}',
      '{sizes:"62px",src:w.piece.image.src,alt:w.piece.image.alt,loading:"lazy"}',
      'mini cart image',
    ],
    [
      '{src:"/theexstudio001-yra.github.io/assets/opt/weaver-painting.webp",alt:"",loading:"lazy"}',
      '{sizes:"(max-width: 900px) 100vw, 50vw",src:"/theexstudio001-yra.github.io/assets/opt/weaver-painting.webp",alt:"",loading:"lazy"}',
      'passport image',
    ],
    [
      '{src:"/theexstudio001-yra.github.io/assets/opt/spencer-colonnade.webp",alt:"",loading:"lazy"}',
      '{sizes:"(max-width: 720px) 100vw, 33vw",src:"/theexstudio001-yra.github.io/assets/opt/spencer-colonnade.webp",alt:"",loading:"lazy"}',
      'journal image 1',
    ],
    [
      '{src:"/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp",alt:"",loading:"lazy"}',
      '{sizes:"(max-width: 720px) 100vw, 33vw",src:"/theexstudio001-yra.github.io/assets/opt/durbar-carpet.webp",alt:"",loading:"lazy"}',
      'journal image 2',
    ],
  ];
  for (const [oldStr, newStr] of jsxPatches) {
    if (js.indexOf(oldStr) === -1) continue;
    js = replaceOnce(js, oldStr, newStr, 'jsx image');
  }

  const bundleStatic = convertStaticImages(js, manifest);
  js = bundleStatic.text;
  const bundleRewrite = rewriteAssetPaths(js, manifest);
  js = bundleRewrite.text;
  fs.writeFileSync(bundlePath, js);

  const otherRewrites = [];
  const textTargets = [
    'assets/ke-api.js',
    'assets/care-widget.js',
    'assets/tubelight-nav.js',
    'supabase/seed/products.json',
    'supabase/seed/collections.json',
    'supabase/seed/pages.json',
    'supabase/seed/faqs.json',
  ];
  for (const target of textTargets) {
    const p = path.join(ROOT, target);
    if (!fs.existsSync(p)) continue;
    let text = fs.readFileSync(p, 'utf8');
    const staticResult = convertStaticImages(text, manifest);
    text = staticResult.text;
    const rewrite = rewriteAssetPaths(text, manifest);
    text = rewrite.text;
    fs.writeFileSync(p, text);
    otherRewrites.push({ target, static: staticResult.converted, paths: rewrite.count });
  }

  const htmlTargets = ['index.html', '404.html'];
  for (const target of htmlTargets) {
    const p = path.join(ROOT, target);
    if (!fs.existsSync(p)) continue;
    let text = fs.readFileSync(p, 'utf8');
    const staticResult = convertStaticImages(text, manifest);
    text = staticResult.text;
    const rewrite = rewriteAssetPaths(text, manifest);
    text = rewrite.text;
    fs.writeFileSync(p, text);
    otherRewrites.push({ target, static: staticResult.converted, paths: rewrite.count });
  }

  const largest = results
    .map((r) => ({ slug: r.slug, bytes: r.origBytes }))
    .sort((a, b) => b.bytes - a.bytes)
    .slice(0, 8);

  console.log(`Optimized ${results.length} source images -> ${fs.readdirSync(OUT_DIR).length} files in assets/img`);
  console.log(`Source size ${(origTotal / 1048576).toFixed(1)}MB; generated variants ${(generatedTotal / 1048576).toFixed(1)}MB`);
  console.log(`Bundle: fallback=${fallbackResult.replaced}, jsxImgs=${jsxPic.count}, staticPictures=${bundleStatic.converted}, pathRewrites=${bundleRewrite.count}`);
  for (const r of otherRewrites) console.log(`File ${r.target}: staticPictures=${r.static}, pathRewrites=${r.paths}`);
  console.log('Largest originals:', largest.map((x) => `${x.slug} ${(x.bytes / 1024).toFixed(0)}KB`).join(', '));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
