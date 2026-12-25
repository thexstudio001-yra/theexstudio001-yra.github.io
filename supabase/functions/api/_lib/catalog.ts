// Categories, collections and FAQs: public read routes + admin management.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { badRequest, conflict, json, notFound, translateDbError } from './http.ts';
import { requireAdmin } from './supabase.ts';
import {
  optionalStr,
  parseBool,
  parseInteger,
  productRowToCompat,
  requireStr,
  slugify,
  str,
  type ProductRow,
} from './validation.ts';

export function registerCatalogRoutes(router: Router): void {
  // Categories
  router.get('/categories', listCategories);
  router.get('/admin/categories', adminListCategories);
  router.post('/categories', createCategory);
  router.put('/categories/:slug', updateCategory);
  router.patch('/categories/:slug', updateCategory);
  router.delete('/categories/:slug', deleteCategory);

  // Collections
  router.get('/collections', listCollections);
  router.get('/collections/:slug', getCollection);
  router.get('/admin/collections', adminListCollections);
  router.post('/collections', createCollection);
  router.put('/collections/:slug', updateCollection);
  router.patch('/collections/:slug', updateCollection);
  router.delete('/collections/:slug', deleteCollection);
  router.put('/collections/:slug/products', setCollectionProductsRoute);

  // FAQs
  router.get('/faqs', listFaqs);
  router.get('/admin/faqs', adminListFaqs);
  router.post('/faqs', createFaq);
  router.put('/faqs/:id', updateFaq);
  router.patch('/faqs/:id', updateFaq);
  router.delete('/faqs/:id', deleteFaq);
}

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------
function categoryOut(row: any): Record<string, unknown> {
  return {
    slug: row.slug,
    label: row.label,
    title: row.title ?? '',
    lede: row.lede ?? '',
    filters: Array.isArray(row.filters) ? row.filters : [],
    sort_order: row.sort_order ?? 0,
    is_active: row.is_active !== false,
  };
}

function parseFilters(value: unknown): string[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) throw badRequest('filters must be an array of strings.', 'validation_error');
  return [...new Set(value.map((v) => String(v ?? '').trim()).filter(Boolean))];
}

async function listCategories(c: Ctx): Promise<Response> {
  const { data, error } = await c.sb
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('slug', { ascending: true });
  if (error) throw translateDbError(error);
  return json((data ?? []).map(categoryOut), 200, c.req);
}

async function adminListCategories(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { data, error } = await c.sb
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('slug', { ascending: true });
  if (error) throw translateDbError(error);
  return json((data ?? []).map(categoryOut), 200, c.req);
}

async function createCategory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const body = await c.body();
  const label = requireStr(body.label, 'label', { max: 100 });
  const slug = str(body.slug) || slugify(label);
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    throw badRequest('slug must contain lowercase letters, numbers and dashes.', 'validation_error');
  }
  const { data: last } = await c.sb
    .from('categories')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle();
  const sortOrder = body.sort_order === undefined ? Number(last?.sort_order ?? -1) + 1 : parseInteger(body.sort_order, 'sort_order', { min: 0 });
  const row = {
    slug,
    label,
    title: optionalStr(body.title, 'title', 200),
    lede: optionalStr(body.lede, 'lede', 1000),
    filters: parseFilters(body.filters),
    sort_order: sortOrder,
    is_active: parseBool(body.is_active, true),
  };
  const { data, error } = await c.sb.from('categories').insert(row).select('*').single();
  if (error) {
    if (error.code === '23505') throw conflict(`Category "${slug}" already exists.`, 'duplicate');
    throw translateDbError(error);
  }
  return json(categoryOut(data), 201, c.req);
}

async function updateCategory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const slug = c.params.slug;
  const { data: existing, error: findError } = await c.sb.from('categories').select('*').eq('slug', slug).maybeSingle();
  if (findError) throw translateDbError(findError);
  if (!existing) throw notFound('Category not found.');
  const body = await c.body();
  if (body.slug !== undefined && body.slug !== slug) {
    throw badRequest('Category slug cannot be changed.', 'slug_immutable');
  }
  const patch: Record<string, unknown> = {};
  if (body.label !== undefined) patch.label = requireStr(body.label, 'label', { max: 100 });
  if (body.title !== undefined) patch.title = optionalStr(body.title, 'title', 200);
  if (body.lede !== undefined) patch.lede = optionalStr(body.lede, 'lede', 1000);
  if (body.filters !== undefined) patch.filters = parseFilters(body.filters);
  if (body.sort_order !== undefined) patch.sort_order = parseInteger(body.sort_order, 'sort_order', { min: 0 });
  if (body.is_active !== undefined) patch.is_active = parseBool(body.is_active, existing.is_active);
  if (Object.keys(patch).length === 0) return json(categoryOut(existing), 200, c.req);
  const { data, error } = await c.sb.from('categories').update(patch).eq('slug', slug).select('*').single();
  if (error) throw translateDbError(error);
  return json(categoryOut(data), 200, c.req);
}

async function deleteCategory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const slug = c.params.slug;
  const { count, error: countError } = await c.sb
    .from('products')
    .select('id', { count: 'exact', head: true })
    .eq('category', slug);
  if (countError) throw translateDbError(countError);
  if ((count ?? 0) > 0) {
    throw conflict(`Category "${slug}" still has ${count} product(s). Move or delete them first.`, 'category_in_use');
  }
  const { data, error } = await c.sb.from('categories').delete().eq('slug', slug).select('slug').maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Category not found.');
  return json({ ok: true, deleted: slug }, 200, c.req);
}

// ---------------------------------------------------------------------------
// Collections
// ---------------------------------------------------------------------------
function collectionOut(row: any, productIds?: string[]): Record<string, unknown> {
  const out: Record<string, unknown> = {
    slug: row.slug,
    name: row.name,
    description: row.description ?? '',
    badge: row.badge ?? '',
    hero_image: row.hero_image ?? null,
    starts_at: row.starts_at ?? null,
    ends_at: row.ends_at ?? null,
    is_active: row.is_active !== false,
    sort_order: row.sort_order ?? 0,
  };
  if (productIds) out.product_ids = productIds;
  return out;
}

async function membershipMap(sb: SupabaseClient, slugs: string[]): Promise<Map<string, string[]>> {
  const map = new Map<string, string[]>();
  if (slugs.length === 0) return map;
  const { data, error } = await sb
    .from('collection_products')
    .select('collection_slug, product_id, sort_order')
    .in('collection_slug', slugs)
    .order('sort_order', { ascending: true });
  if (error) throw translateDbError(error);
  for (const row of data ?? []) {
    const list = map.get(row.collection_slug) ?? [];
    list.push(row.product_id);
    map.set(row.collection_slug, list);
  }
  return map;
}

async function listCollections(c: Ctx): Promise<Response> {
  const now = new Date().toISOString();
  const { data, error } = await c.sb
    .from('collections')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('name', { ascending: true });
  if (error) throw translateDbError(error);
  const rows = (data ?? []).filter(
    (row: any) => (!row.starts_at || row.starts_at <= now) && (!row.ends_at || row.ends_at >= now),
  );
  const map = await membershipMap(c.sb, rows.map((r: any) => r.slug));
  return json(rows.map((row: any) => collectionOut(row, map.get(row.slug) ?? [])), 200, c.req);
}

async function adminListCollections(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { data, error } = await c.sb
    .from('collections')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('name', { ascending: true });
  if (error) throw translateDbError(error);
  const rows = data ?? [];
  const map = await membershipMap(c.sb, rows.map((r: any) => r.slug));
  return json(rows.map((row: any) => collectionOut(row, map.get(row.slug) ?? [])), 200, c.req);
}

async function getCollection(c: Ctx): Promise<Response> {
  const slug = c.params.slug;
  const { data: collection, error } = await c.sb.from('collections').select('*').eq('slug', slug).maybeSingle();
  if (error) throw translateDbError(error);
  if (!collection || collection.is_active === false) throw notFound('Collection not found.');
  const map = await membershipMap(c.sb, [slug]);
  const ids = map.get(slug) ?? [];
  let products: any[] = [];
  if (ids.length > 0) {
    const { data: rows, error: prodError } = await c.sb.from('products').select('*').in('id', ids);
    if (prodError) throw translateDbError(prodError);
    const byId = new Map((rows ?? []).map((r: any) => [r.id, r]));
    products = ids
      .map((id) => byId.get(id))
      .filter(Boolean)
      .map((row: any) => productRowToCompat(row as ProductRow));
  }
  return json({ ...collectionOut(collection, ids), products }, 200, c.req);
}

function parseCollectionPatch(body: any, existing?: any): Record<string, unknown> {
  const patch: Record<string, unknown> = {};
  const has = (key: string) => body && Object.prototype.hasOwnProperty.call(body, key);

  if (!existing || has('name')) patch.name = requireStr(body?.name, 'name', { max: 120 });
  if (has('description')) patch.description = optionalStr(body.description, 'description', 2000);
  if (has('badge')) patch.badge = optionalStr(body.badge, 'badge', 60);
  if (has('hero_image')) {
    if (body.hero_image === null) patch.hero_image = null;
    else if (body.hero_image && typeof body.hero_image === 'object') {
      const src = optionalStr((body.hero_image as any).src, 'hero_image.src', 1000);
      patch.hero_image = { src, alt: optionalStr((body.hero_image as any).alt, 'hero_image.alt', 300) };
    } else throw badRequest('hero_image must be null or { src, alt }.', 'validation_error');
  }
  for (const key of ['starts_at', 'ends_at']) {
    if (has(key)) {
      if (body[key] === null || body[key] === '') patch[key] = null;
      else {
        const d = new Date(String(body[key]));
        if (Number.isNaN(d.getTime())) throw badRequest(`${key} must be a valid date or null.`, 'validation_error');
        patch[key] = d.toISOString();
      }
    }
  }
  if (patch.starts_at && patch.ends_at && String(patch.ends_at) <= String(patch.starts_at)) {
    throw badRequest('ends_at must be after starts_at.', 'validation_error');
  }
  if (has('is_active')) patch.is_active = parseBool(body.is_active, true);
  if (has('sort_order')) patch.sort_order = parseInteger(body.sort_order, 'sort_order', { min: 0 });
  return patch;
}

async function setCollectionProducts(sb: SupabaseClient, slug: string, productIdsInput: unknown): Promise<string[]> {
  if (!Array.isArray(productIdsInput)) {
    throw badRequest('product_ids must be an array of product IDs.', 'validation_error');
  }
  const ids = [...new Set(productIdsInput.map((v) => String(v ?? '').trim()).filter(Boolean))];
  if (ids.length > 500) throw badRequest('A collection can hold at most 500 products.', 'validation_error');
  if (ids.length > 0) {
    const { data: found, error } = await sb.from('products').select('id').in('id', ids);
    if (error) throw translateDbError(error);
    const foundSet = new Set((found ?? []).map((r: any) => r.id));
    const missing = ids.filter((id) => !foundSet.has(id));
    if (missing.length > 0) {
      throw badRequest('Unknown product id(s): ' + missing.slice(0, 5).join(', '), 'unknown_product');
    }
  }
  const { error: delError } = await sb.from('collection_products').delete().eq('collection_slug', slug);
  if (delError) throw translateDbError(delError);
  if (ids.length > 0) {
    const rows = ids.map((id, index) => ({ collection_slug: slug, product_id: id, sort_order: index }));
    const { error: insError } = await sb.from('collection_products').insert(rows);
    if (insError) throw translateDbError(insError);
  }
  return ids;
}

async function createCollection(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const body = await c.body();
  const patch = parseCollectionPatch(body);
  const slug = str(body.slug) || slugify(String(patch.name ?? ''));
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    throw badRequest('slug must contain lowercase letters, numbers and dashes.', 'validation_error');
  }
  const { data: last } = await c.sb
    .from('collections')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (body.sort_order === undefined) patch.sort_order = Number(last?.sort_order ?? -1) + 1;
  const { data, error } = await c.sb.from('collections').insert({ ...patch, slug }).select('*').single();
  if (error) {
    if (error.code === '23505') throw conflict(`Collection "${slug}" already exists.`, 'duplicate');
    throw translateDbError(error);
  }
  let ids: string[] = [];
  if (body.product_ids !== undefined) ids = await setCollectionProducts(c.sb, slug, body.product_ids);
  return json(collectionOut(data, ids), 201, c.req);
}

async function updateCollection(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const slug = c.params.slug;
  const { data: existing, error: findError } = await c.sb.from('collections').select('*').eq('slug', slug).maybeSingle();
  if (findError) throw translateDbError(findError);
  if (!existing) throw notFound('Collection not found.');
  const body = await c.body();
  if (body.slug !== undefined && body.slug !== slug) {
    throw badRequest('Collection slug cannot be changed.', 'slug_immutable');
  }
  const patch = parseCollectionPatch(body, existing);
  if (Object.keys(patch).length > 0) {
    const { error } = await c.sb.from('collections').update(patch).eq('slug', slug);
    if (error) throw translateDbError(error);
  }
  if (body.product_ids !== undefined) await setCollectionProducts(c.sb, slug, body.product_ids);
  const { data: fresh } = await c.sb.from('collections').select('*').eq('slug', slug).single();
  const map = await membershipMap(c.sb, [slug]);
  return json(collectionOut(fresh, map.get(slug) ?? []), 200, c.req);
}

async function deleteCollection(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const slug = c.params.slug;
  const { data, error } = await c.sb.from('collections').delete().eq('slug', slug).select('slug').maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Collection not found.');
  return json({ ok: true, deleted: slug }, 200, c.req);
}

async function setCollectionProductsRoute(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const slug = c.params.slug;
  const { data: existing, error } = await c.sb.from('collections').select('slug').eq('slug', slug).maybeSingle();
  if (error) throw translateDbError(error);
  if (!existing) throw notFound('Collection not found.');
  const body = await c.body();
  const ids = await setCollectionProducts(c.sb, slug, body.product_ids);
  return json({ ok: true, slug, product_ids: ids }, 200, c.req);
}

// ---------------------------------------------------------------------------
// FAQs
// ---------------------------------------------------------------------------
function faqOut(row: any): Record<string, unknown> {
  return {
    id: row.id,
    category: row.category,
    question: row.question,
    answer: row.answer,
    sort_order: row.sort_order ?? 0,
    is_active: row.is_active !== false,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

async function listFaqs(c: Ctx): Promise<Response> {
  const { data, error } = await c.sb
    .from('faqs')
    .select('id, category, question, answer, sort_order')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw translateDbError(error);
  return json((data ?? []).map(faqOut), 200, c.req);
}

async function adminListFaqs(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { data, error } = await c.sb
    .from('faqs')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw translateDbError(error);
  return json((data ?? []).map(faqOut), 200, c.req);
}

async function createFaq(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const body = await c.body();
  const row = {
    category: optionalStr(body.category, 'category', 80) || 'General',
    question: requireStr(body.question, 'question', { max: 500 }),
    answer: requireStr(body.answer, 'answer', { max: 8000 }),
    sort_order: body.sort_order === undefined ? 0 : parseInteger(body.sort_order, 'sort_order', { min: 0 }),
    is_active: parseBool(body.is_active, true),
  };
  const { data, error } = await c.sb.from('faqs').insert(row).select('*').single();
  if (error) throw translateDbError(error);
  return json(faqOut(data), 201, c.req);
}

async function updateFaq(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const id = c.params.id;
  const { data: existing, error: findError } = await c.sb.from('faqs').select('*').eq('id', id).maybeSingle();
  if (findError) throw translateDbError(findError);
  if (!existing) throw notFound('FAQ not found.');
  const body = await c.body();
  const patch: Record<string, unknown> = {};
  if (body.category !== undefined) patch.category = optionalStr(body.category, 'category', 80) || 'General';
  if (body.question !== undefined) patch.question = requireStr(body.question, 'question', { max: 500 });
  if (body.answer !== undefined) patch.answer = requireStr(body.answer, 'answer', { max: 8000 });
  if (body.sort_order !== undefined) patch.sort_order = parseInteger(body.sort_order, 'sort_order', { min: 0 });
  if (body.is_active !== undefined) patch.is_active = parseBool(body.is_active, existing.is_active);
  if (Object.keys(patch).length === 0) return json(faqOut(existing), 200, c.req);
  const { data, error } = await c.sb.from('faqs').update(patch).eq('id', id).select('*').single();
  if (error) throw translateDbError(error);
  return json(faqOut(data), 200, c.req);
}

async function deleteFaq(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { data, error } = await c.sb.from('faqs').delete().eq('id', c.params.id).select('id').maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('FAQ not found.');
  return json({ ok: true, deleted: data.id }, 200, c.req);
}
