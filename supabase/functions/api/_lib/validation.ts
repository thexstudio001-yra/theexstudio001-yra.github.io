// Input validation and normalisation helpers shared by the route modules.
import { badRequest } from './http.ts';

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function normEmail(value: unknown): string {
  return String(value ?? '').trim().toLowerCase();
}

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function str(value: unknown): string {
  return value === null || value === undefined ? '' : String(value).trim();
}

export function requireStr(value: unknown, field: string, opts: { min?: number; max?: number } = {}): string {
  const s = str(value);
  if (opts.min !== undefined && s.length < opts.min) {
    throw badRequest(`${field} is required.`, 'validation_error', { field });
  }
  if (s.length === 0 && opts.min === undefined) {
    throw badRequest(`${field} is required.`, 'validation_error', { field });
  }
  if (opts.max !== undefined && s.length > opts.max) {
    throw badRequest(`${field} must be at most ${opts.max} characters.`, 'validation_error', { field });
  }
  return s;
}

export function optionalStr(value: unknown, field: string, max = 2000): string {
  const s = str(value);
  if (s.length > max) {
    throw badRequest(`${field} must be at most ${max} characters.`, 'validation_error', { field });
  }
  return s;
}

export function digits(value: unknown): string {
  return String(value ?? '').replace(/\D/g, '');
}

export function requireEmail(value: unknown, field = 'Email'): string {
  const email = normEmail(value);
  if (!isEmail(email)) throw badRequest(`${field} must be a valid email address.`, 'validation_error', { field });
  return email;
}

export function optionalEmail(value: unknown, field = 'Email'): string | null {
  const email = normEmail(value);
  if (!email) return null;
  if (!isEmail(email)) throw badRequest(`${field} must be a valid email address.`, 'validation_error', { field });
  return email;
}

export function requirePhone(value: unknown, field = 'Phone'): string {
  const raw = str(value);
  const d = digits(raw);
  if (d.length < 10 || d.length > 15) throw badRequest(`${field} must be a valid phone number.`, 'validation_error', { field });
  return raw;
}

export function optionalPhone(value: unknown, field = 'Phone'): string | null {
  const raw = str(value);
  if (!raw) return null;
  const d = digits(raw);
  if (d.length < 10 || d.length > 15) throw badRequest(`${field} must be a valid phone number.`, 'validation_error', { field });
  return raw;
}

/** Empty string stays empty; otherwise an http(s)/tel/mailto URL or a site-relative path. */
export function optionalUrl(value: unknown, field = 'URL', max = 1000): string {
  const raw = str(value);
  if (!raw) return '';
  if (raw.length > max) {
    throw badRequest(`${field} must be at most ${max} characters.`, 'validation_error', { field });
  }
  if (/[\s<>"']/.test(raw)) throw badRequest(`${field} must be a valid URL.`, 'validation_error', { field });
  if (raw.startsWith('//')) throw badRequest(`${field} must be an http(s) URL or a site-relative path.`, 'validation_error', { field });
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(raw);
  if (!scheme) return raw;
  if (!['http', 'https', 'tel', 'mailto'].includes(scheme[1].toLowerCase())) {
    throw badRequest(`${field} must be an http(s) URL or a site-relative path.`, 'validation_error', { field });
  }
  return raw;
}

export function parseBool(value: unknown, fallback: boolean): boolean {
  if (value === undefined || value === null || value === '') return fallback;
  if (typeof value === 'boolean') return value;
  const s = String(value).toLowerCase();
  if (['true', '1', 'yes', 'on'].includes(s)) return true;
  if (['false', '0', 'no', 'off'].includes(s)) return false;
  return fallback;
}

export function parseNumber(value: unknown, field: string, opts: { min?: number; max?: number } = {}): number | null {
  if (value === undefined || value === null || value === '') return null;
  const n = Number(value);
  if (!Number.isFinite(n)) throw badRequest(`${field} must be a number.`, 'validation_error', { field });
  if (opts.min !== undefined && n < opts.min) throw badRequest(`${field} must be at least ${opts.min}.`, 'validation_error', { field });
  if (opts.max !== undefined && n > opts.max) throw badRequest(`${field} must be at most ${opts.max}.`, 'validation_error', { field });
  return n;
}

export function parseInteger(value: unknown, field: string, opts: { min?: number; max?: number } = {}): number {
  const n = parseNumber(value, field, opts);
  if (n === null || !Number.isInteger(n)) throw badRequest(`${field} must be a whole number.`, 'validation_error', { field });
  return n;
}

/** Clean a free-text search term for use inside a PostgREST `or`/`ilike` filter. */
export function sanitizeSearch(value: unknown): string {
  return str(value)
    .replace(/[,()*%\\"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}

export function pagination(url: URL, defaultLimit = 50, maxLimit = 200): { limit: number; offset: number } {
  const rawLimit = Number(url.searchParams.get('limit') ?? defaultLimit);
  const rawOffset = Number(url.searchParams.get('offset') ?? 0);
  const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(Math.trunc(rawLimit), 1), maxLimit) : defaultLimit;
  const offset = Number.isFinite(rawOffset) ? Math.max(Math.trunc(rawOffset), 0) : 0;
  return { limit, offset };
}

export function parseIsoDate(value: string | null, field: string, endOfDay = false): string | null {
  if (!value) return null;
  const raw = value.trim();
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(raw);
  const d = new Date(dateOnly ? raw + (endOfDay ? 'T23:59:59.999' : 'T00:00:00.000') : raw);
  if (Number.isNaN(d.getTime())) throw badRequest(`${field} must be a valid date (YYYY-MM-DD or ISO 8601).`, 'validation_error', { field });
  return d.toISOString();
}

// ---------------------------------------------------------------------------
// Products — the compatibility shape used by the static site's /admin page:
// { id, name, shortName, category, craft, price, image, gallery, meta, badge,
//   description, details, variants, lead, featured? }
// ---------------------------------------------------------------------------
export interface CompatProduct {
  id: string;
  name: string;
  shortName: string;
  category: string;
  craft: string;
  price: number | null;
  image: { src: string; alt: string };
  gallery: { src: string; alt: string }[];
  meta: string;
  badge: string;
  description: string;
  details: [string, string][];
  variants: string[];
  lead: string;
  featured?: boolean;
}

export interface ProductRow {
  id: string;
  name: string;
  short_name: string;
  category: string;
  craft: string;
  price: number | string | null;
  image: { src?: string; alt?: string } | null;
  gallery: { src?: string; alt?: string }[] | null;
  meta: string;
  badge: string;
  featured: boolean;
  description: string;
  details: [string, string][] | null;
  variants: string[] | null;
  lead: string;
  position: number;
  created_at?: string;
  updated_at?: string;
}

export function productRowToCompat(row: ProductRow): CompatProduct {
  const image = { src: String(row.image?.src ?? ''), alt: String(row.image?.alt ?? '') };
  const gallery = Array.isArray(row.gallery)
    ? row.gallery.map((g) => ({ src: String(g?.src ?? ''), alt: String(g?.alt ?? '') }))
    : [];
  const details: [string, string][] = Array.isArray(row.details)
    ? row.details
        .filter((d) => Array.isArray(d) && d.length >= 2)
        .map((d) => [String(d[0]), String(d[1])] as [string, string])
    : [];
  const out: CompatProduct = {
    id: row.id,
    name: row.name,
    shortName: row.short_name ?? '',
    category: row.category,
    craft: row.craft ?? '',
    price: row.price === null || row.price === undefined ? null : Number(row.price),
    image,
    gallery,
    meta: row.meta ?? '',
    badge: row.badge ?? '',
    description: row.description ?? '',
    details,
    variants: Array.isArray(row.variants) ? row.variants.map((v) => String(v)) : [],
    lead: row.lead ?? '',
  };
  if (row.featured === true) out.featured = true;
  return out;
}

function parseDetails(value: unknown): [string, string][] {
  const pairs: [string, string][] = [];
  if (typeof value === 'string') {
    for (const line of value.split(/\r?\n/)) {
      const idx = line.indexOf(':');
      if (idx === -1) continue;
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim();
      if (key && val) pairs.push([key, val]);
    }
    return pairs;
  }
  if (Array.isArray(value)) {
    for (const entry of value) {
      if (Array.isArray(entry) && entry.length >= 2) {
        const key = String(entry[0] ?? '').trim();
        const val = String(entry[1] ?? '').trim();
        if (key && val) pairs.push([key, val]);
      } else if (entry && typeof entry === 'object') {
        const obj = entry as Record<string, unknown>;
        const key = String(obj.label ?? obj.key ?? obj.name ?? '').trim();
        const val = String(obj.value ?? obj.text ?? '').trim();
        if (key && val) pairs.push([key, val]);
      }
    }
  }
  return pairs;
}

function parseVariants(value: unknown): string[] {
  const items = typeof value === 'string'
    ? value.split(',')
    : Array.isArray(value)
    ? value
    : [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of items) {
    const v = String(raw ?? '').trim();
    if (!v || seen.has(v)) continue;
    seen.add(v);
    out.push(v);
  }
  return out;
}

export function normalizeProductInput(input: unknown): CompatProduct {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw badRequest('Product must be a JSON object.', 'validation_error');
  }
  const p = input as Record<string, unknown>;
  const name = str(p.name);
  if (!name) throw badRequest('Name is required.', 'validation_error', { field: 'name' });

  const rawId = str(p.id) || slugify(name);
  if (!rawId) throw badRequest('ID is required (or use a name that produces one).', 'validation_error', { field: 'id' });
  if (!/^[a-z0-9-]+$/.test(rawId) || rawId.length > 80) {
    throw badRequest('ID: only lowercase letters, numbers and dashes (max 80).', 'validation_error', { field: 'id' });
  }

  const category = str(p.category);
  if (!category || !/^[a-z0-9-]+$/.test(category)) {
    throw badRequest('Category is required (lowercase letters, numbers, dashes).', 'validation_error', { field: 'category' });
  }

  let price: number | null = null;
  if (p.price !== undefined && p.price !== null && p.price !== '') {
    price = Number(p.price);
    if (!Number.isFinite(price) || price < 0) throw badRequest('Price must be a number (0 or more), or blank for on request.', 'validation_error', { field: 'price' });
    price = Math.round(price * 100) / 100;
  }

  const rawImage = (p.image && typeof p.image === 'object' ? p.image : {}) as Record<string, unknown>;
  const imageSrc = str(rawImage.src);
  if (!imageSrc) throw badRequest('Main image is required — upload one first.', 'validation_error', { field: 'image' });
  if (imageSrc.length > 1000) throw badRequest('Image URL is too long.', 'validation_error', { field: 'image' });
  const image = { src: imageSrc, alt: str(rawImage.alt) || name };

  const rawGallery = Array.isArray(p.gallery) ? p.gallery : [];
  const gallery: { src: string; alt: string }[] = [];
  const seenGallery = new Set<string>([image.src]);
  for (const entry of rawGallery) {
    if (!entry || typeof entry !== 'object') continue;
    const g = entry as Record<string, unknown>;
    const src = str(g.src);
    if (!src || seenGallery.has(src)) continue;
    seenGallery.add(src);
    gallery.push({ src, alt: str(g.alt) || name });
  }

  const out: CompatProduct = {
    id: rawId,
    name,
    shortName: str(p.shortName) || name,
    category,
    craft: optionalStr(p.craft, 'Craft', 120),
    price,
    image,
    gallery: [image, ...gallery],
    meta: optionalStr(p.meta, 'Meta', 300),
    badge: optionalStr(p.badge, 'Badge', 120),
    description: optionalStr(p.description, 'Description', 5000),
    details: parseDetails(p.details),
    variants: parseVariants(p.variants),
    lead: optionalStr(p.lead, 'Lead time', 300),
  };
  if (p.featured === true || p.featured === 'true' || p.featured === 1 || p.featured === '1') out.featured = true;
  return out;
}

export function productToRow(p: CompatProduct): Record<string, unknown> {
  return {
    id: p.id,
    name: p.name,
    short_name: p.shortName,
    category: p.category,
    craft: p.craft,
    price: p.price,
    image: p.image,
    gallery: p.gallery,
    meta: p.meta,
    badge: p.badge,
    featured: p.featured === true,
    description: p.description,
    details: p.details,
    variants: p.variants,
    lead: p.lead,
  };
}
