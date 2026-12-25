// Coupons: public validation (used by the bag/checkout) + admin CRUD.
// Coupon application happens atomically inside create_order; this module only
// previews validity and manages the coupon rows.
import type { Ctx, Router } from './router.ts';
import { badRequest, conflict, json, notFound, translateDbError } from './http.ts';
import { requireAdmin } from './supabase.ts';
import {
  optionalStr,
  pagination,
  parseBool,
  parseIsoDate,
  parseInteger,
  parseNumber,
  str,
} from './validation.ts';

export function registerCouponRoutes(router: Router): void {
  router.post('/coupons/validate', validateCouponRoute);
  router.get('/coupons', listCoupons);
  router.post('/coupons', createCoupon);
  router.get('/coupons/:id', getCoupon);
  router.put('/coupons/:id', updateCoupon);
  router.patch('/coupons/:id', updateCoupon);
  router.delete('/coupons/:id', deleteCoupon);
}

function couponOut(row: any): Record<string, unknown> {
  return {
    id: row.id,
    code: row.code,
    description: row.description ?? '',
    discount_type: row.discount_type,
    discount_value: row.discount_value,
    min_order: row.min_order ?? 0,
    max_discount: row.max_discount ?? null,
    starts_at: row.starts_at ?? null,
    expires_at: row.expires_at ?? null,
    usage_limit: row.usage_limit ?? null,
    per_user_limit: row.per_user_limit ?? null,
    used_count: row.used_count ?? 0,
    is_active: row.is_active !== false,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

// POST /coupons/validate — public preview for the cart.
async function validateCouponRoute(c: Ctx): Promise<Response> {
  const body = await c.body();
  const code = str(body.code ?? body.coupon_code).toUpperCase();
  const subtotal = parseNumber(body.subtotal ?? body.sub_total, 'subtotal', { min: 0 });
  if (!code) throw badRequest('Enter a coupon code.', 'validation_error', { field: 'code' });
  if (subtotal === null) throw badRequest('subtotal is required.', 'validation_error', { field: 'subtotal' });
  const { data, error } = await c.sb.rpc('validate_coupon', { p_code: code, p_subtotal: subtotal });
  if (error) throw translateDbError(error);
  return json(data ?? { valid: false, error: 'This coupon cannot be used.' }, 200, c.req);
}

function normalizeCode(value: unknown): string {
  const code = str(value).toUpperCase();
  if (!/^[A-Z0-9][A-Z0-9_-]{1,39}$/.test(code)) {
    throw badRequest('Coupon code must be 2–40 characters: letters, numbers, dashes or underscores.', 'validation_error', { field: 'code' });
  }
  return code;
}

function optionalDateTime(value: unknown, field: string, endOfDay = false): string | null {
  if (value === null || value === '' || value === undefined) return null;
  return parseIsoDate(String(value), field, endOfDay);
}

function parseCouponFields(body: any, existing?: any): Record<string, unknown> {
  const has = (key: string) => body && Object.prototype.hasOwnProperty.call(body, key) && body[key] !== undefined;
  const out: Record<string, unknown> = {};

  if (!existing || has('code')) out.code = normalizeCode(body.code);
  if (has('description')) out.description = optionalStr(body.description, 'Description', 300);
  else if (!existing) out.description = '';

  if (!existing || has('discount_type')) {
    const type = str(body.discount_type ?? body.discountType).toLowerCase();
    if (type !== 'percent' && type !== 'fixed') {
      throw badRequest('discount_type must be "percent" or "fixed".', 'validation_error', { field: 'discount_type' });
    }
    out.discount_type = type;
  }
  if (!existing || has('discount_value')) {
    const value = parseNumber(body.discount_value ?? body.discountValue, 'discount_value', { min: 0.01 });
    if (value === null) throw badRequest('discount_value is required.', 'validation_error', { field: 'discount_value' });
    const type = String(out.discount_type ?? existing?.discount_type ?? '');
    if (type === 'percent' && value > 100) {
      throw badRequest('A percentage discount cannot exceed 100.', 'validation_error', { field: 'discount_value' });
    }
    out.discount_value = value;
  }
  if (has('min_order')) out.min_order = parseNumber(body.min_order, 'min_order', { min: 0 }) ?? 0;
  else if (!existing) out.min_order = 0;

  if (has('max_discount')) {
    const max = parseNumber(body.max_discount, 'max_discount', { min: 0.01 });
    out.max_discount = max;
  } else if (!existing) out.max_discount = null;

  if (has('starts_at')) out.starts_at = optionalDateTime(body.starts_at, 'starts_at', false);
  else if (!existing) out.starts_at = null;
  if (has('expires_at')) out.expires_at = optionalDateTime(body.expires_at, 'expires_at', true);
  else if (!existing) out.expires_at = null;

  if (has('usage_limit')) out.usage_limit = body.usage_limit === null || body.usage_limit === '' ? null : parseInteger(body.usage_limit, 'usage_limit', { min: 1 });
  else if (!existing) out.usage_limit = null;
  if (has('per_user_limit')) out.per_user_limit = body.per_user_limit === null || body.per_user_limit === '' ? null : parseInteger(body.per_user_limit, 'per_user_limit', { min: 1 });
  else if (!existing) out.per_user_limit = null;

  if (has('is_active')) out.is_active = parseBool(body.is_active, true);
  else if (!existing) out.is_active = true;

  if (out.starts_at && out.expires_at && String(out.expires_at) <= String(out.starts_at)) {
    throw badRequest('expires_at must be after starts_at.', 'validation_error', { field: 'expires_at' });
  }
  return out;
}

async function listCoupons(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { limit, offset } = pagination(c.url, 100, 500);
  let query = c.sb.from('coupons').select('*', { count: 'exact' }).order('created_at', { ascending: false });
  const active = c.url.searchParams.get('is_active');
  if (active !== null && active !== '') query = query.eq('is_active', parseBool(active, true));
  const q = str(c.url.searchParams.get('q')).toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  if (q) query = query.ilike('code', `%${q}%`);
  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  return json(
    { coupons: (data ?? []).map(couponOut), total: count ?? (data ?? []).length, limit, offset },
    200,
    c.req,
  );
}

async function getCoupon(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { data, error } = await c.sb.from('coupons').select('*').eq('id', c.params.id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Coupon not found.');
  return json(couponOut(data), 200, c.req);
}

async function createCoupon(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const body = await c.body();
  const row = parseCouponFields(body);
  const { data, error } = await c.sb.from('coupons').insert(row).select('*').single();
  if (error) {
    if (error.code === '23505') throw conflict(`Coupon "${String(row.code)}" already exists.`, 'duplicate');
    if (error.code === '23514') throw badRequest('One of the coupon values is out of range.', 'validation_error');
    throw translateDbError(error);
  }
  return json(couponOut(data), 201, c.req);
}

async function updateCoupon(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const id = c.params.id;
  const { data: existing, error: findError } = await c.sb.from('coupons').select('*').eq('id', id).maybeSingle();
  if (findError) throw translateDbError(findError);
  if (!existing) throw notFound('Coupon not found.');
  const body = await c.body();
  if (body.code !== undefined && str(body.code).toUpperCase() !== existing.code) {
    throw badRequest('Coupon code cannot be changed. Create a new coupon instead.', 'code_immutable');
  }
  const patch = parseCouponFields(body, existing);
  if (Object.keys(patch).length === 0) return json(couponOut(existing), 200, c.req);
  if (patch.usage_limit !== null && patch.usage_limit !== undefined && Number(patch.usage_limit) < Number(existing.used_count ?? 0)) {
    throw badRequest(`usage_limit cannot be lower than the ${existing.used_count} times already used.`, 'validation_error', { field: 'usage_limit' });
  }
  const { data, error } = await c.sb.from('coupons').update(patch).eq('id', id).select('*').single();
  if (error) {
    if (error.code === '23514') throw badRequest('One of the coupon values is out of range.', 'validation_error');
    throw translateDbError(error);
  }
  return json(couponOut(data), 200, c.req);
}

async function deleteCoupon(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { data, error } = await c.sb.from('coupons').delete().eq('id', c.params.id).select('id').maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Coupon not found.');
  return json({ ok: true, deleted: data.id }, 200, c.req);
}
