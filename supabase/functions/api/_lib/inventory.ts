// Inventory (admin): stock tracking for specific product/variant combinations.
// Only rows present in public.inventory are tracked — checkout locks and
// decrements them; untracked combinations are treated as unlimited stock.
import type { Ctx, Router } from './router.ts';
import { badRequest, conflict, json, notFound, translateDbError } from './http.ts';
import { requireAdmin } from './supabase.ts';
import { pagination, parseInteger, sanitizeSearch, str } from './validation.ts';

const BASE_COLUMNS = 'product_id, variant, stock, low_stock_threshold, updated_at';
const LIST_COLUMNS = `${BASE_COLUMNS}, product:products(id, name, short_name, category, image, variants)`;
const MAX_STOCK = 1_000_000;

export function registerInventoryRoutes(router: Router): void {
  router.get('/admin/inventory', listInventory);
  router.post('/admin/inventory/adjust', adjustInventory);
  router.get('/admin/inventory/:productId', getInventory);
  router.put('/admin/inventory/:productId', setInventory);
  router.patch('/admin/inventory/:productId', patchInventory);
  router.delete('/admin/inventory/:productId', untrackInventory);
}

function flag(value: string | null): boolean {
  return ['true', '1', 'yes', 'on'].includes(str(value).toLowerCase());
}

function productOut(p: any): Record<string, unknown> {
  return {
    id: p.id,
    name: p.name,
    short_name: p.short_name ?? '',
    category: p.category ?? '',
    image: { src: String(p.image?.src ?? ''), alt: String(p.image?.alt ?? '') },
    variants: Array.isArray(p.variants) ? p.variants.map((v: unknown) => String(v)) : [],
  };
}

function inventoryOut(row: any, withProduct = false): Record<string, unknown> {
  const stock = Number(row.stock ?? 0);
  const threshold = Number(row.low_stock_threshold ?? 0);
  const out: Record<string, unknown> = {
    product_id: row.product_id,
    variant: row.variant ?? '',
    stock,
    low_stock_threshold: threshold,
    low_stock: stock > 0 && stock <= threshold,
    out_of_stock: stock === 0,
    updated_at: row.updated_at,
  };
  if (withProduct) out.product = row.product ? productOut(row.product) : null;
  return out;
}

async function loadProduct(c: Ctx, rawId?: string): Promise<any> {
  const id = str(rawId ?? c.params.productId);
  if (!id) throw badRequest('productId is required.', 'validation_error', { field: 'productId' });
  const { data, error } = await c.sb
    .from('products')
    .select('id, name, short_name, category, image, variants')
    .eq('id', id)
    .maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Product not found.');
  return data;
}

/** Mirrors checkout: products with variants require one of them; others use ''. */
function normalizeVariant(product: any, raw: unknown): string {
  const variant = str(raw);
  if (variant.length > 120) {
    throw badRequest('variant must be at most 120 characters.', 'validation_error', { field: 'variant' });
  }
  const variants = Array.isArray(product.variants) ? product.variants.map((v: unknown) => String(v)) : [];
  if (variants.length === 0) {
    if (variant) throw badRequest('This product has no variants; leave variant empty.', 'validation_error', { field: 'variant' });
    return '';
  }
  if (!variant) {
    throw badRequest(`variant is required for this product. Choose one of: ${variants.join(', ')}.`, 'validation_error', {
      field: 'variant',
    });
  }
  if (!variants.includes(variant)) {
    throw badRequest(`variant must be one of: ${variants.join(', ')}.`, 'validation_error', { field: 'variant' });
  }
  return variant;
}

async function loadRow(c: Ctx, productId: string, variant: string): Promise<any | null> {
  const { data, error } = await c.sb
    .from('inventory')
    .select(BASE_COLUMNS)
    .eq('product_id', productId)
    .eq('variant', variant)
    .maybeSingle();
  if (error) throw translateDbError(error);
  return data ?? null;
}

async function listInventory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { limit, offset } = pagination(c.url, 50, 200);
  const productId = str(c.url.searchParams.get('product_id'));
  const q = sanitizeSearch(c.url.searchParams.get('q')).toLowerCase();
  const wantLow = flag(c.url.searchParams.get('low_stock'));
  const wantOut = flag(c.url.searchParams.get('out_of_stock'));

  let query = c.sb
    .from('inventory')
    .select(LIST_COLUMNS)
    .order('product_id', { ascending: true })
    .order('variant', { ascending: true });
  if (productId) query = query.eq('product_id', productId);
  const { data, error } = await query;
  if (error) throw translateDbError(error);

  // Flags and free-text search compare computed/cross-table values, so they
  // are applied here over the tracked rows (PostgREST's row cap applies).
  let rows = ((data ?? []) as any[]).map((row) => inventoryOut(row, true));
  if (q) {
    rows = rows.filter((row) => {
      const product = row.product as any;
      return [row.product_id, row.variant, product?.name, product?.short_name].some((value) =>
        String(value ?? '').toLowerCase().includes(q),
      );
    });
  }
  if (wantLow) rows = rows.filter((row) => row.low_stock === true);
  if (wantOut) rows = rows.filter((row) => row.out_of_stock === true);

  const total = rows.length;
  const page = rows.slice(offset, offset + limit);
  return json({ inventory: page, total, limit, offset }, 200, c.req);
}

async function getInventory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const product = await loadProduct(c);
  const { data, error } = await c.sb
    .from('inventory')
    .select(BASE_COLUMNS)
    .eq('product_id', product.id)
    .order('variant', { ascending: true });
  if (error) throw translateDbError(error);
  const rows = ((data ?? []) as any[]).map((row) => inventoryOut(row));
  return json({ product: productOut(product), tracked: rows.length > 0, inventory: rows }, 200, c.req);
}

async function setInventory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const body = (await c.body()) ?? {};
  const product = await loadProduct(c);
  const variant = normalizeVariant(product, body.variant);
  if (body.stock === undefined || body.stock === null || body.stock === '') {
    throw badRequest('stock is required.', 'validation_error', { field: 'stock' });
  }
  const stock = parseInteger(body.stock, 'stock', { min: 0, max: MAX_STOCK });

  const payload: Record<string, unknown> = { product_id: product.id, variant, stock };
  if (body.low_stock_threshold !== undefined) {
    payload.low_stock_threshold = parseInteger(body.low_stock_threshold, 'low_stock_threshold', { min: 0, max: MAX_STOCK });
  } else {
    const existing = await loadRow(c, product.id, variant);
    payload.low_stock_threshold = existing ? Number(existing.low_stock_threshold) : 3;
  }

  const { data, error } = await c.sb
    .from('inventory')
    .upsert(payload, { onConflict: 'product_id,variant' })
    .select(BASE_COLUMNS)
    .single();
  if (error) throw translateDbError(error);
  return json({ ok: true, inventory: inventoryOut(data) }, 200, c.req);
}

async function patchInventory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const body = (await c.body()) ?? {};
  const product = await loadProduct(c);
  const variant = normalizeVariant(product, body.variant);

  const patch: Record<string, unknown> = {};
  if (body.stock !== undefined) patch.stock = parseInteger(body.stock, 'stock', { min: 0, max: MAX_STOCK });
  if (body.low_stock_threshold !== undefined) {
    patch.low_stock_threshold = parseInteger(body.low_stock_threshold, 'low_stock_threshold', { min: 0, max: MAX_STOCK });
  }
  if (Object.keys(patch).length === 0) {
    throw badRequest('Provide stock and/or low_stock_threshold.', 'validation_error');
  }

  const existing = await loadRow(c, product.id, variant);
  if (!existing) {
    throw notFound('This product/variant is not tracked yet. Use PUT /admin/inventory/:productId to start tracking it.');
  }
  const { data, error } = await c.sb
    .from('inventory')
    .update(patch)
    .eq('product_id', product.id)
    .eq('variant', variant)
    .select(BASE_COLUMNS)
    .single();
  if (error) throw translateDbError(error);
  return json({ ok: true, inventory: inventoryOut(data) }, 200, c.req);
}

async function adjustInventory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const body = (await c.body()) ?? {};
  const productId = str(body.product_id);
  if (!productId) throw badRequest('product_id is required.', 'validation_error', { field: 'product_id' });
  const product = await loadProduct(c, productId);
  const variant = normalizeVariant(product, body.variant);
  if (body.delta === undefined || body.delta === null || body.delta === '') {
    throw badRequest('delta is required.', 'validation_error', { field: 'delta' });
  }
  const delta = parseInteger(body.delta, 'delta', { min: -MAX_STOCK, max: MAX_STOCK });
  if (delta === 0) throw badRequest('delta must not be zero.', 'validation_error', { field: 'delta' });

  const existing = await loadRow(c, product.id, variant);
  if (!existing) {
    throw notFound('This product/variant is not tracked yet. Use PUT /admin/inventory/:productId to start tracking it.');
  }
  const available = Number(existing.stock ?? 0);
  if (available + delta < 0) {
    throw conflict(`Not enough stock for that adjustment; only ${available} on hand.`, 'insufficient_stock', {
      available,
      requested: delta,
    });
  }

  const { data: adjusted, error: adjustError } = await c.sb.rpc('inventory_adjust', {
    p_product_id: product.id,
    p_variant: variant,
    p_delta: delta,
  });
  if (adjustError) {
    if (adjustError.code === '23514') throw conflict('Not enough stock for that adjustment.', 'insufficient_stock');
    throw translateDbError(adjustError);
  }
  if (adjusted === null || adjusted === undefined) {
    throw notFound('This product/variant is no longer tracked.');
  }

  const fresh = await loadRow(c, product.id, variant);
  if (!fresh) throw notFound('This product/variant is no longer tracked.');
  return json({ ok: true, inventory: inventoryOut(fresh), stock: Number(fresh.stock) }, 200, c.req);
}

async function untrackInventory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const productId = str(c.params.productId);
  const variant = str(c.url.searchParams.get('variant'));
  if (variant.length > 120) {
    throw badRequest('variant must be at most 120 characters.', 'validation_error', { field: 'variant' });
  }
  const { data, error } = await c.sb
    .from('inventory')
    .delete()
    .eq('product_id', productId)
    .eq('variant', variant)
    .select('product_id, variant')
    .maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('No tracked inventory row for that product/variant.');
  return json({ ok: true, deleted: data.product_id, variant: data.variant }, 200, c.req);
}
