// Customer account data: saved delivery addresses and wishlist for the
// signed-in user (plus address remembering at checkout and an admin wishlist
// popularity summary).
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { badRequest, json, notFound, translateDbError } from './http.ts';
import { requireAdmin, requireUser } from './supabase.ts';
import {
  digits,
  isUuid,
  optionalStr,
  productRowToCompat,
  requirePhone,
  requireStr,
  str,
  type ProductRow,
} from './validation.ts';

export function registerAccountRoutes(router: Router): void {
  router.get('/addresses', listAddresses);
  router.post('/addresses', createAddress);
  router.put('/addresses/:id', updateAddress);
  router.patch('/addresses/:id', updateAddress);
  router.delete('/addresses/:id', deleteAddress);

  router.get('/wishlist', listWishlist);
  router.post('/wishlist', addWishlist);
  router.delete('/wishlist/:productId', removeWishlist);
  router.get('/admin/wishlists', adminListWishlists);
}

// ---------------------------------------------------------------------------
// Addresses
// ---------------------------------------------------------------------------
function addressOut(row: any): Record<string, unknown> {
  return {
    id: row.id,
    label: row.label ?? 'Home',
    name: row.name,
    phone: row.phone,
    door: row.door ?? '',
    address: row.address,
    city: row.city,
    state: row.state,
    pincode: row.pincode,
    is_default: row.is_default === true,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function parseAddressFields(body: any, existing?: any): Record<string, unknown> {
  const patch: Record<string, unknown> = {};
  const has = (key: string) => body && Object.prototype.hasOwnProperty.call(body, key);

  if (has('label')) patch.label = optionalStr(body.label, 'label', 40) || 'Home';
  else if (!existing) patch.label = 'Home';
  if (!existing || has('name')) patch.name = requireStr(body.name, 'name', { max: 120 });
  if (!existing || has('phone')) {
    const phone = requirePhone(body.phone, 'phone');
    if (phone.length > 30) throw badRequest('phone must be at most 30 characters.', 'validation_error', { field: 'phone' });
    patch.phone = phone;
  }
  if (has('door')) patch.door = optionalStr(body.door ?? body.door_no ?? body.doorNo, 'door', 120);
  if (!existing || has('address')) patch.address = requireStr(body.address, 'address', { min: 3, max: 300 });
  if (!existing || has('city')) patch.city = requireStr(body.city, 'city', { max: 100 });
  if (!existing || has('state')) patch.state = requireStr(body.state, 'state', { max: 100 });
  if (!existing || has('pincode')) {
    const pincode = str(body.pincode);
    if (!/^[0-9]{6}$/.test(pincode)) {
      throw badRequest('pincode must be 6 digits.', 'validation_error', { field: 'pincode' });
    }
    patch.pincode = pincode;
  }
  if (has('is_default')) {
    // parseBool semantics inline so non-boolean junk falls back instead of failing
    const raw = body.is_default;
    patch.is_default = typeof raw === 'boolean' ? raw : ['true', '1', 'yes', 'on'].includes(String(raw).toLowerCase());
  }
  return patch;
}

async function loadOwnAddress(sb: SupabaseClient, userId: string, id: string): Promise<any> {
  if (!isUuid(id)) throw notFound('Address not found.');
  const { data, error } = await sb.from('addresses').select('*').eq('id', id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data || data.user_id !== userId) throw notFound('Address not found.');
  return data;
}

async function clearOtherDefaults(sb: SupabaseClient, userId: string, exceptId?: string): Promise<void> {
  let query = sb.from('addresses').update({ is_default: false }).eq('user_id', userId).eq('is_default', true);
  if (exceptId) query = query.neq('id', exceptId);
  const { error } = await query;
  if (error) throw translateDbError(error);
}

// GET /addresses — the signed-in customer's saved addresses, default first
async function listAddresses(c: Ctx): Promise<Response> {
  const user = requireUser(await c.auth());
  const { data, error } = await c.sb
    .from('addresses')
    .select('*')
    .eq('user_id', user.id)
    .order('is_default', { ascending: false })
    .order('created_at', { ascending: false });
  if (error) throw translateDbError(error);
  const rows = data ?? [];
  return json({ addresses: rows.map(addressOut), total: rows.length }, 200, c.req);
}

// POST /addresses — the first saved address becomes the default automatically
async function createAddress(c: Ctx): Promise<Response> {
  const user = requireUser(await c.auth());
  const body = await c.body();
  const patch = parseAddressFields(body);
  const { count, error: countError } = await c.sb
    .from('addresses')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', user.id);
  if (countError) throw translateDbError(countError);
  const makeDefault = patch.is_default === true || (count ?? 0) === 0;
  if (makeDefault) await clearOtherDefaults(c.sb, user.id);
  patch.is_default = makeDefault;
  patch.user_id = user.id;
  const { data, error } = await c.sb.from('addresses').insert(patch).select('*').single();
  if (error) throw translateDbError(error);
  return json({ address: addressOut(data) }, 201, c.req);
}

// PATCH /addresses/:id — switching the default keeps exactly one default
async function updateAddress(c: Ctx): Promise<Response> {
  const user = requireUser(await c.auth());
  const existing = await loadOwnAddress(c.sb, user.id, c.params.id);
  const body = await c.body();
  const patch = parseAddressFields(body, existing);
  if (Object.keys(patch).length === 0) return json({ address: addressOut(existing) }, 200, c.req);

  let promoteId: string | null = null;
  if (patch.is_default === true) {
    if (existing.is_default !== true) await clearOtherDefaults(c.sb, user.id, existing.id);
  } else if (patch.is_default === false && existing.is_default === true) {
    const { data: other, error: otherError } = await c.sb
      .from('addresses')
      .select('id')
      .eq('user_id', user.id)
      .neq('id', existing.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (otherError) throw translateDbError(otherError);
    if (other) promoteId = other.id;
    else patch.is_default = true; // the only address always stays default
  }

  const { data, error } = await c.sb
    .from('addresses')
    .update(patch)
    .eq('id', existing.id)
    .select('*')
    .single();
  if (error) throw translateDbError(error);
  if (promoteId) {
    const { error: promoError } = await c.sb
      .from('addresses')
      .update({ is_default: true })
      .eq('id', promoteId)
      .eq('user_id', user.id);
    if (promoError) throw translateDbError(promoError);
  }
  return json({ address: addressOut(data), promoted: promoteId }, 200, c.req);
}

// DELETE /addresses/:id — deleting the default promotes the newest remaining
async function deleteAddress(c: Ctx): Promise<Response> {
  const user = requireUser(await c.auth());
  const existing = await loadOwnAddress(c.sb, user.id, c.params.id);
  const { error } = await c.sb.from('addresses').delete().eq('id', existing.id);
  if (error) throw translateDbError(error);
  let promoted: string | null = null;
  if (existing.is_default) {
    const { data: next, error: nextError } = await c.sb
      .from('addresses')
      .select('id')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (nextError) throw translateDbError(nextError);
    if (next) {
      const { error: promoError } = await c.sb.from('addresses').update({ is_default: true }).eq('id', next.id);
      if (promoError) throw translateDbError(promoError);
      promoted = next.id;
    }
  }
  return json({ ok: true, deleted: existing.id, promoted }, 200, c.req);
}

/**
 * Best-effort: after a signed-in customer checks out, keep their delivery
 * address so it shows up in /addresses next time. Never throws.
 */
export async function rememberAddress(
  sb: SupabaseClient,
  userId: string,
  customer: Record<string, string>,
): Promise<void> {
  try {
    const name = str(customer.name);
    const phone = str(customer.phone);
    const door = str(customer.door).slice(0, 120);
    const address = str(customer.address);
    const city = str(customer.city);
    const state = str(customer.state);
    const pincode = digits(customer.pincode);
    if (
      !name || name.length > 120 ||
      !phone || phone.length > 30 ||
      address.length < 3 || address.length > 300 ||
      !city || city.length > 100 ||
      !state || state.length > 100 ||
      !/^[0-9]{6}$/.test(pincode)
    ) {
      return;
    }

    const { data: existing, error: lookupError } = await sb
      .from('addresses')
      .select('id')
      .eq('user_id', userId)
      .eq('address', address)
      .eq('door', door)
      .eq('pincode', pincode)
      .maybeSingle();
    if (lookupError) {
      console.error('rememberAddress lookup failed:', lookupError.message);
      return;
    }
    if (existing) return;

    const { count, error: countError } = await sb
      .from('addresses')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId);
    if (countError) {
      console.error('rememberAddress count failed:', countError.message);
      return;
    }
    const { error } = await sb.from('addresses').insert({
      user_id: userId,
      label: 'Shipping',
      name,
      phone,
      door,
      address,
      city,
      state,
      pincode,
      is_default: (count ?? 0) === 0,
    });
    if (error) console.error('rememberAddress insert failed:', error.message);
  } catch (err) {
    console.error('rememberAddress failed:', err instanceof Error ? err.message : err);
  }
}

// ---------------------------------------------------------------------------
// Wishlist
// ---------------------------------------------------------------------------
function wishlistOut(row: any, product: any): Record<string, unknown> {
  return {
    id: row.id,
    product_id: row.product_id,
    created_at: row.created_at,
    product: product ? productRowToCompat(product as ProductRow) : null,
  };
}

async function findProduct(sb: SupabaseClient, productId: string): Promise<any | null> {
  const { data, error } = await sb.from('products').select('*').eq('id', productId).maybeSingle();
  if (error) throw translateDbError(error);
  return data ?? null;
}

// GET /wishlist — saved pieces with their storefront product shape
async function listWishlist(c: Ctx): Promise<Response> {
  const user = requireUser(await c.auth());
  const { data, error } = await c.sb
    .from('wishlists')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });
  if (error) throw translateDbError(error);
  const rows = data ?? [];
  const ids = [...new Set(rows.map((row: any) => String(row.product_id)))];
  let products: any[] = [];
  if (ids.length) {
    const res = await c.sb.from('products').select('*').in('id', ids);
    if (res.error) throw translateDbError(res.error);
    products = res.data ?? [];
  }
  const byId = new Map(products.map((p: any) => [String(p.id), p]));
  const items = rows
    .filter((row: any) => byId.has(String(row.product_id)))
    .map((row: any) => wishlistOut(row, byId.get(String(row.product_id))));
  return json({ items, total: items.length }, 200, c.req);
}

// POST /wishlist — idempotent save; repeats return the existing row with 200
async function addWishlist(c: Ctx): Promise<Response> {
  const user = requireUser(await c.auth());
  const body = await c.body();
  const productId = str(body.product_id ?? body.productId ?? body.id);
  if (!productId) throw badRequest('product_id is required.', 'validation_error', { field: 'product_id' });
  const product = await findProduct(c.sb, productId);
  if (!product) throw notFound('Product not found.');

  const { data: existing, error: existingError } = await c.sb
    .from('wishlists')
    .select('*')
    .eq('user_id', user.id)
    .eq('product_id', productId)
    .maybeSingle();
  if (existingError) throw translateDbError(existingError);
  if (existing) return json({ item: wishlistOut(existing, product), already: true }, 200, c.req);

  const { data, error } = await c.sb
    .from('wishlists')
    .insert({ user_id: user.id, product_id: productId })
    .select('*')
    .single();
  if (error) {
    if ((error as { code?: string }).code === '23505') {
      const { data: again } = await c.sb
        .from('wishlists')
        .select('*')
        .eq('user_id', user.id)
        .eq('product_id', productId)
        .maybeSingle();
      if (again) return json({ item: wishlistOut(again, product), already: true }, 200, c.req);
    }
    throw translateDbError(error);
  }
  return json({ item: wishlistOut(data, product) }, 201, c.req);
}

// DELETE /wishlist/:productId
async function removeWishlist(c: Ctx): Promise<Response> {
  const user = requireUser(await c.auth());
  const productId = c.params.productId;
  const { data, error } = await c.sb
    .from('wishlists')
    .delete()
    .eq('user_id', user.id)
    .eq('product_id', productId)
    .select('id');
  if (error) throw translateDbError(error);
  if (!data || data.length === 0) throw notFound('Not in your wishlist.');
  return json({ ok: true, deleted: productId }, 200, c.req);
}

// GET /admin/wishlists — how many customers saved each piece
async function adminListWishlists(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { data, error } = await c.sb.from('wishlists').select('product_id');
  if (error) throw translateDbError(error);
  const rows = data ?? [];
  const counts = new Map<string, number>();
  for (const row of rows) {
    const id = String((row as { product_id: string }).product_id);
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const productIds = [...counts.keys()];
  let names = new Map<string, string>();
  if (productIds.length) {
    const res = await c.sb.from('products').select('id, name').in('id', productIds);
    if (res.error) throw translateDbError(res.error);
    names = new Map((res.data ?? []).map((p: any) => [String(p.id), String(p.name)]));
  }
  const products = [...counts.entries()]
    .map(([product_id, count]) => ({ product_id, name: names.get(product_id) ?? '', count }))
    .sort((a, b) => b.count - a.count || a.product_id.localeCompare(b.product_id));
  return json({ products, total: rows.length }, 200, c.req);
}
