// Product management + image upload + the compatibility routes used by the
// static site's /admin page (GET/PUT /api/products, POST /api/upload).
import type { Ctx, Router } from './router.ts';
import { requireAdmin } from './supabase.ts';
import { ApiError, badRequest, conflict, json, notFound, translateDbError } from './http.ts';
import { normalizeProductInput, productRowToCompat, productToRow, str, type ProductRow } from './validation.ts';

export function registerProductRoutes(router: Router): void {
  router.get('/products', listProducts);
  router.put('/products', replaceProducts);
  router.post('/products', createProduct);
  router.get('/products/:id', getProduct);
  router.put('/products/:id', updateProduct);
  router.patch('/products/:id', updateProduct);
  router.delete('/products/:id', deleteProduct);
  router.post('/upload', uploadImage);
}

async function listProducts(c: Ctx): Promise<Response> {
  const category = c.url.searchParams.get('category');
  let query = c.sb.from('products').select('*').order('position', { ascending: true }).order('name', { ascending: true });
  if (category) query = query.eq('category', category);
  const { data, error } = await query;
  if (error) throw translateDbError(error);
  return json((data ?? []).map((row) => productRowToCompat(row as ProductRow)), 200, c.req);
}

async function getProduct(c: Ctx): Promise<Response> {
  const { data, error } = await c.sb.from('products').select('*').eq('id', c.params.id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Product not found.');
  return json(productRowToCompat(data as ProductRow), 200, c.req);
}

async function createProduct(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const product = normalizeProductInput(await c.body());
  const { data: last } = await c.sb
    .from('products')
    .select('position')
    .order('position', { ascending: false })
    .limit(1)
    .maybeSingle();
  const position = Number(last?.position ?? -1) + 1;
  const { data, error } = await c.sb
    .from('products')
    .insert({ ...productToRow(product), position })
    .select('*')
    .single();
  if (error) {
    if (error.code === '23505') throw conflict(`A product with ID "${product.id}" already exists.`, 'duplicate_id');
    if (error.code === '23503') throw badRequest(`Unknown category "${product.category}". Create the category first.`, 'unknown_category');
    throw translateDbError(error);
  }
  return json(productRowToCompat(data as ProductRow), 201, c.req);
}

async function updateProduct(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const id = c.params.id;
  const { data: existing, error: findError } = await c.sb.from('products').select('*').eq('id', id).maybeSingle();
  if (findError) throw translateDbError(findError);
  if (!existing) throw notFound('Product not found.');

  const body = await c.body();
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw badRequest('Product must be a JSON object.', 'validation_error');
  }
  if (body.id !== undefined && String(body.id) !== id) {
    throw badRequest('Product ID cannot be changed. Create a new product instead.', 'id_immutable');
  }
  const current = productRowToCompat(existing as ProductRow);
  const merged = {
    ...current,
    ...body,
    id,
    image:
      body.image && typeof body.image === 'object' && !Array.isArray(body.image)
        ? { ...current.image, ...body.image }
        : current.image,
  };
  const product = normalizeProductInput(merged);
  const { data, error } = await c.sb.from('products').update(productToRow(product)).eq('id', id).select('*').single();
  if (error) {
    if (error.code === '23503') throw badRequest(`Unknown category "${product.category}". Create the category first.`, 'unknown_category');
    throw translateDbError(error);
  }
  return json(productRowToCompat(data as ProductRow), 200, c.req);
}

async function deleteProduct(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const id = c.params.id;
  const { data, error } = await c.sb.from('products').delete().eq('id', id).select('id').maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Product not found.');
  return json({ ok: true, deleted: id }, 200, c.req);
}

// PUT /products (compat: full catalogue array, admin saves everything at once)
async function replaceProducts(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const body = await c.body();
  if (!Array.isArray(body)) {
    throw badRequest('Request body must be a JSON array of products.', 'validation_error');
  }
  if (body.length === 0) {
    throw badRequest('Products list cannot be empty. Use DELETE /products/:id to remove one product.', 'validation_error');
  }
  if (body.length > 1000) throw badRequest('Too many products in a single save (max 1000).', 'validation_error');

  const normalized = body.map((item) => normalizeProductInput(item));
  const ids = new Set<string>();
  for (const p of normalized) {
    if (ids.has(p.id)) throw conflict(`Duplicate product ID "${p.id}" in the list.`, 'duplicate_id');
    ids.add(p.id);
  }

  const { data, error } = await c.sb.rpc('replace_products', { p_payload: normalized });
  if (error) {
    if (error.code === '23503') throw badRequest('One of the products references an unknown category.', 'unknown_category');
    throw translateDbError(error);
  }
  const result = (data ?? {}) as { count?: number; deleted?: number };
  return json({ ok: true, count: result.count ?? normalized.length, deleted: result.deleted ?? 0 }, 200, c.req);
}

const MIME_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
};

function ascii(bytes: Uint8Array, start: number, length: number): string {
  return String.fromCharCode(...bytes.slice(start, start + length));
}

function magicMatches(mime: string, bytes: Uint8Array): boolean {
  if (mime === 'image/jpeg' || mime === 'image/jpg') {
    return bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (mime === 'image/png') {
    return bytes.length > 8 && ascii(bytes, 0, 8) === '\x89PNG\r\n\x1a\n';
  }
  if (mime === 'image/gif') {
    return bytes.length > 6 && (ascii(bytes, 0, 6) === 'GIF87a' || ascii(bytes, 0, 6) === 'GIF89a');
  }
  if (mime === 'image/webp') {
    return bytes.length > 12 && ascii(bytes, 0, 4) === 'RIFF' && ascii(bytes, 8, 4) === 'WEBP';
  }
  if (mime === 'image/avif') {
    return bytes.length > 12 && ascii(bytes, 4, 4) === 'ftyp';
  }
  return false;
}

// POST /upload — compat with the static admin: { name, data: "data:image/...;base64,..." }
async function uploadImage(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const raw = await c.rawBody(9_000_000);
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    throw badRequest('Request body must be valid JSON.', 'invalid_json');
  }
  const name = str(body.name) || 'image';
  const dataUrl = String(body.data ?? '');
  const match = /^data:([a-z0-9.+\/-]+);base64,([A-Za-z0-9+/=\s]+)$/i.exec(dataUrl);
  if (!match) {
    throw badRequest('Image must be a base64 data URL (data:image/webp;base64,...).', 'invalid_image');
  }
  const mime = match[1].toLowerCase();
  const ext = MIME_EXT[mime];
  if (!ext) {
    throw badRequest('Unsupported image type. Use JPEG, PNG, WebP, GIF or AVIF.', 'invalid_image');
  }
  let bytes: Uint8Array;
  try {
    const binary = atob(match[2].replace(/\s+/g, ''));
    bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  } catch {
    throw badRequest('Image data is not valid base64.', 'invalid_image');
  }
  if (bytes.length === 0) throw badRequest('Image is empty.', 'invalid_image');
  if (bytes.length > 6 * 1024 * 1024) throw new ApiError(413, 'Image is larger than 6 MB.', 'payload_too_large');
  if (!magicMatches(mime, bytes)) {
    throw badRequest('Image content does not match its declared type.', 'invalid_image');
  }

  const base =
    name
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'image';
  const objectPath = `${base}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const { error: uploadError } = await c.sb.storage.from('products').upload(objectPath, bytes, {
    contentType: mime,
    upsert: false,
    cacheControl: '31536000',
  });
  if (uploadError) {
    throw new ApiError(502, 'Image upload failed: ' + uploadError.message, 'upload_failed');
  }
  const { data: pub } = c.sb.storage.from('products').getPublicUrl(objectPath);
  return json({ src: pub.publicUrl, path: objectPath, bytes: bytes.length }, 200, c.req);
}
