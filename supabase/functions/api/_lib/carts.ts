// Server-side shopping carts: guests identify their cart with a token
// (?token=, x-cart-token header or body.token); signed-in customers get one
// active cart each. Admins can inspect and clean up carts.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { badRequest, conflict, json, notFound, translateDbError } from './http.ts';
import { requireAdmin } from './supabase.ts';
import { isUuid, optionalStr, pagination, parseInteger, sanitizeSearch, str } from './validation.ts';

export function registerCartRoutes(router: Router): void {
  router.get('/cart', getCart);
  router.post('/cart/items', addCartItem);
  router.patch('/cart/items/:id', updateCartItem);
  router.delete('/cart/items/:id', removeCartItem);
  router.delete('/cart', clearCart);

  router.get('/admin/carts', adminListCarts);
  router.get('/admin/carts/:id', adminGetCart);
  router.patch('/admin/carts/:id', adminPatchCart);
  router.delete('/admin/carts/:id', adminDeleteCart);
}

function newCartToken(): string {
  return 'cart_' + crypto.randomUUID().replace(/-/g, '');
}

async function optionalUserId(c: Ctx): Promise<string | null> {
  const auth = await c.auth();
  return auth.user?.id ?? null;
}

function cartTokenFrom(c: Ctx, body?: any): string {
  const token = str(
    body?.token ?? body?.cart_token ?? body?.cartToken ?? c.url.searchParams.get('token') ?? c.req.headers.get('x-cart-token'),
  );
  if (token && (token.length < 8 || token.length > 80)) {
    throw badRequest('Cart token must be 8–80 characters.', 'invalid_cart_token');
  }
  return token;
}

interface ResolvedCart {
  cart: any | null;
  created: boolean;
}

async function resolveCart(
  sb: SupabaseClient,
  opts: { userId: string | null; token?: string; create: boolean },
): Promise<ResolvedCart> {
  const { userId, create } = opts;
  const token = opts.token ?? '';

  if (userId) {
    const findActive = async (): Promise<any | null> => {
      const { data, error } = await sb
        .from('carts')
        .select('*')
        .eq('user_id', userId)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      if (error) throw translateDbError(error);
      return data ?? null;
    };
    const existing = await findActive();
    if (existing || !create) return { cart: existing, created: false };
    const { data, error } = await sb
      .from('carts')
      .insert({ user_id: userId, token: newCartToken(), status: 'active' })
      .select('*')
      .single();
    if (error) {
      if ((error as { code?: string }).code === '23505') {
        const raced = await findActive();
        if (raced) return { cart: raced, created: false };
      }
      throw translateDbError(error);
    }
    return { cart: data, created: true };
  }

  // Guest cart keyed by token.
  if (token) {
    const { data, error } = await sb.from('carts').select('*').eq('token', token).maybeSingle();
    if (error) throw translateDbError(error);
    if (data) {
      if (data.status === 'active') return { cart: data, created: false };
      if (!create) return { cart: null, created: false };
    }
  } else if (!create) {
    return { cart: null, created: false };
  }

  const freshToken = token && !(await cartExists(sb, token)) ? token : newCartToken();
  const { data, error } = await sb
    .from('carts')
    .insert({ token: freshToken, status: 'active' })
    .select('*')
    .single();
  if (error) throw translateDbError(error);
  return { cart: data, created: true };
}

async function cartExists(sb: SupabaseClient, token: string): Promise<boolean> {
  const { data, error } = await sb.from('carts').select('id').eq('token', token).maybeSingle();
  if (error) throw translateDbError(error);
  return Boolean(data);
}

function canEditCart(cart: any, userId: string | null, token: string): boolean {
  if (userId && cart.user_id === userId) return true;
  if (!cart.user_id && token && cart.token === token) return true;
  return false;
}

function imageOf(product: any): { src: string; alt: string } | null {
  if (!product || !product.image || typeof product.image !== 'object') return null;
  return { src: String(product.image.src ?? ''), alt: String(product.image.alt ?? '') };
}

async function itemOut(sb: SupabaseClient, item: any, product?: any): Promise<Record<string, unknown>> {
  let prod = product;
  if (!prod) {
    const { data, error } = await sb
      .from('products')
      .select('id, name, price, image, variants')
      .eq('id', item.product_id)
      .maybeSingle();
    if (error) throw translateDbError(error);
    prod = data ?? null;
  }
  const price = prod && prod.price !== null && prod.price !== undefined ? Number(prod.price) : null;
  const qty = Number(item.qty);
  return {
    id: item.id,
    product_id: item.product_id,
    name: prod?.name ?? '',
    variant: item.variant ?? '',
    qty,
    unit_price: price,
    line_total: price === null ? null : Math.round(price * qty * 100) / 100,
    image: imageOf(prod),
    available: Boolean(prod),
    created_at: item.created_at,
    updated_at: item.updated_at,
  };
}

/** Cart row + items enriched with product name/price/image and totals. */
export async function buildCart(sb: SupabaseClient, cart: any): Promise<Record<string, unknown>> {
  const { data: items, error } = await sb
    .from('cart_items')
    .select('*')
    .eq('cart_id', cart.id)
    .order('created_at', { ascending: true });
  if (error) throw translateDbError(error);
  const rows = items ?? [];
  const ids = [...new Set(rows.map((row: any) => String(row.product_id)))];
  let products: any[] = [];
  if (ids.length) {
    const res = await sb.from('products').select('id, name, price, image, variants').in('id', ids);
    if (res.error) throw translateDbError(res.error);
    products = res.data ?? [];
  }
  const byId = new Map(products.map((p: any) => [String(p.id), p]));

  let subtotal = 0;
  let itemCount = 0;
  let lineCount = 0;
  let onRequestCount = 0;
  const outItems = rows.map((row: any) => {
    const prod = byId.get(String(row.product_id)) ?? null;
    const price = prod && prod.price !== null && prod.price !== undefined ? Number(prod.price) : null;
    const qty = Number(row.qty);
    if (price === null) onRequestCount += 1;
    else subtotal = Math.round((subtotal + price * qty) * 100) / 100;
    itemCount += qty;
    lineCount += 1;
    return {
      id: row.id,
      product_id: row.product_id,
      name: prod?.name ?? '',
      variant: row.variant ?? '',
      qty,
      unit_price: price,
      line_total: price === null ? null : Math.round(price * qty * 100) / 100,
      image: imageOf(prod),
      available: Boolean(prod),
      created_at: row.created_at,
      updated_at: row.updated_at,
    };
  });

  return {
    id: cart.id,
    user_id: cart.user_id ?? null,
    token: cart.token,
    status: cart.status,
    notes: cart.notes ?? '',
    item_count: itemCount,
    line_count: lineCount,
    subtotal,
    on_request_count: onRequestCount,
    items: outItems,
    created_at: cart.created_at,
    updated_at: cart.updated_at,
  };
}

// GET /cart — current cart for the signed-in user or guest token
async function getCart(c: Ctx): Promise<Response> {
  const userId = await optionalUserId(c);
  const token = cartTokenFrom(c);
  const { cart } = await resolveCart(c.sb, { userId, token, create: false });
  if (!cart || cart.status !== 'active') {
    return json({ cart: null, token: userId ? null : token || null }, 200, c.req);
  }
  return json({ cart: await buildCart(c.sb, cart), token: cart.user_id ? null : cart.token }, 200, c.req);
}

// POST /cart/items — add a piece (quantity accumulates, capped at 99)
async function addCartItem(c: Ctx): Promise<Response> {
  const body = await c.body();
  const userId = await optionalUserId(c);
  const token = cartTokenFrom(c, body);
  const productId = str(body.product_id ?? body.productId ?? body.id);
  if (!productId) throw badRequest('product_id is required.', 'validation_error', { field: 'product_id' });

  const { data: product, error: prodError } = await c.sb
    .from('products')
    .select('id, name, price, image, variants')
    .eq('id', productId)
    .maybeSingle();
  if (prodError) throw translateDbError(prodError);
  if (!product) throw notFound('Product not found.');
  if (product.price === null || product.price === undefined) {
    throw badRequest(
      `"${product.name}" is available on request. Please contact the store to order it.`,
      'price_on_request',
    );
  }
  const variants: string[] = Array.isArray(product.variants) ? product.variants.map((v: unknown) => String(v)) : [];
  const variant = str(body.variant ?? body.option ?? '');
  if (variants.length > 0) {
    if (!variant) throw badRequest(`Please choose a variant for "${product.name}".`, 'variant_required');
    if (!variants.includes(variant)) {
      throw badRequest('The selected variant is not available for this piece.', 'invalid_variant');
    }
  } else if (variant) {
    throw badRequest('The selected variant is not available for this piece.', 'invalid_variant');
  }

  const qty = parseInteger(body.qty ?? body.quantity ?? 1, 'qty', { min: 1, max: 99 });
  const { cart } = await resolveCart(c.sb, { userId, token, create: true });
  if (!cart) throw notFound('Cart not found.');

  const { data: existing, error: exError } = await c.sb
    .from('cart_items')
    .select('*')
    .eq('cart_id', cart.id)
    .eq('product_id', productId)
    .eq('variant', variant)
    .maybeSingle();
  if (exError) throw translateDbError(exError);

  if (existing) {
    const nextQty = Math.min(99, Number(existing.qty) + qty);
    const { data: updated, error: updError } = await c.sb
      .from('cart_items')
      .update({ qty: nextQty })
      .eq('id', existing.id)
      .select('*')
      .single();
    if (updError) throw translateDbError(updError);
    return json(
      {
        cart: await buildCart(c.sb, cart),
        item: await itemOut(c.sb, updated, product),
        token: cart.user_id ? null : cart.token,
      },
      200,
      c.req,
    );
  }

  const { data: inserted, error: insError } = await c.sb
    .from('cart_items')
    .insert({ cart_id: cart.id, product_id: productId, variant, qty })
    .select('*')
    .single();
  if (insError) throw translateDbError(insError);
  return json(
    {
      cart: await buildCart(c.sb, cart),
      item: await itemOut(c.sb, inserted, product),
      token: cart.user_id ? null : cart.token,
    },
    201,
    c.req,
  );
}

async function loadItemWithCart(c: Ctx, body?: any): Promise<{ item: any; cart: any; userId: string | null; token: string }> {
  if (!isUuid(c.params.id)) throw notFound('Cart item not found.');
  const { data: item, error } = await c.sb.from('cart_items').select('*').eq('id', c.params.id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!item) throw notFound('Cart item not found.');
  const { data: cart, error: cartError } = await c.sb.from('carts').select('*').eq('id', item.cart_id).maybeSingle();
  if (cartError) throw translateDbError(cartError);
  if (!cart) throw notFound('Cart item not found.');
  const userId = await optionalUserId(c);
  const token = cartTokenFrom(c, body);
  if (!canEditCart(cart, userId, token)) throw notFound('Cart item not found.');
  if (cart.status !== 'active') throw conflict('This cart is no longer active.', 'cart_inactive');
  return { item, cart, userId, token };
}

// PATCH /cart/items/:id — change quantity
async function updateCartItem(c: Ctx): Promise<Response> {
  const body = await c.body();
  const { item, cart } = await loadItemWithCart(c, body);
  const qty = parseInteger(body.qty ?? body.quantity, 'qty', { min: 1, max: 99 });
  const { error } = await c.sb.from('cart_items').update({ qty }).eq('id', item.id);
  if (error) throw translateDbError(error);
  return json({ cart: await buildCart(c.sb, cart) }, 200, c.req);
}

// DELETE /cart/items/:id — remove a piece from the cart
async function removeCartItem(c: Ctx): Promise<Response> {
  const { item, cart } = await loadItemWithCart(c);
  const { error } = await c.sb.from('cart_items').delete().eq('id', item.id);
  if (error) throw translateDbError(error);
  return json({ cart: await buildCart(c.sb, cart) }, 200, c.req);
}

// DELETE /cart — empty the cart (the cart row and token survive)
async function clearCart(c: Ctx): Promise<Response> {
  const userId = await optionalUserId(c);
  const token = cartTokenFrom(c);
  const { cart } = await resolveCart(c.sb, { userId, token, create: false });
  if (!cart || cart.status !== 'active') return json({ ok: true, cart: null }, 200, c.req);
  const { error } = await c.sb.from('cart_items').delete().eq('cart_id', cart.id);
  if (error) throw translateDbError(error);
  return json({ ok: true, cart: await buildCart(c.sb, cart) }, 200, c.req);
}

// ---------------------------------------------------------------------------
// Admin
// ---------------------------------------------------------------------------
function cartSummary(cart: any, items: any[]): Record<string, unknown> {
  const mine = items.filter((item) => item.cart_id === cart.id);
  return {
    id: cart.id,
    user_id: cart.user_id ?? null,
    token: cart.token,
    status: cart.status,
    notes: cart.notes ?? '',
    line_count: mine.length,
    item_count: mine.reduce((sum, item) => sum + Number(item.qty), 0),
    created_at: cart.created_at,
    updated_at: cart.updated_at,
  };
}

// GET /admin/carts — filter by status / user_id / token / id search
async function adminListCarts(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { limit, offset } = pagination(c.url, 50, 200);
  let query = c.sb.from('carts').select('*', { count: 'exact' }).order('updated_at', { ascending: false });

  const status = str(c.url.searchParams.get('status')).toLowerCase();
  if (status) query = query.eq('status', status);
  const userId = str(c.url.searchParams.get('user_id'));
  if (userId) {
    if (!isUuid(userId)) throw badRequest('user_id must be a UUID.', 'validation_error', { field: 'user_id' });
    query = query.eq('user_id', userId);
  }
  const q = sanitizeSearch(c.url.searchParams.get('q'));
  if (q) {
    if (isUuid(q)) query = query.eq('id', q);
    else query = query.ilike('token', `%${q}%`);
  }

  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  const rows = data ?? [];
  let items: any[] = [];
  if (rows.length) {
    const res = await c.sb.from('cart_items').select('cart_id, qty').in('cart_id', rows.map((row: any) => row.id));
    if (res.error) throw translateDbError(res.error);
    items = res.data ?? [];
  }
  return json(
    {
      carts: rows.map((row: any) => cartSummary(row, items)),
      total: count ?? rows.length,
      limit,
      offset,
    },
    200,
    c.req,
  );
}

async function loadCartById(sb: SupabaseClient, id: string): Promise<any> {
  if (!isUuid(id)) throw notFound('Cart not found.');
  const { data, error } = await sb.from('carts').select('*').eq('id', id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Cart not found.');
  return data;
}

// GET /admin/carts/:id — full cart with product details and totals
async function adminGetCart(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const cart = await loadCartById(c.sb, c.params.id);
  return json({ cart: await buildCart(c.sb, cart) }, 200, c.req);
}

// PATCH /admin/carts/:id — move a cart between active/converted/abandoned
async function adminPatchCart(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const cart = await loadCartById(c.sb, c.params.id);
  const body = await c.body();
  const patch: Record<string, unknown> = {};
  if (body.status !== undefined) {
    const status = str(body.status).toLowerCase();
    if (!['active', 'converted', 'abandoned'].includes(status)) {
      throw badRequest('status must be active, converted or abandoned.', 'validation_error', { field: 'status' });
    }
    patch.status = status;
  }
  if (body.notes !== undefined) patch.notes = optionalStr(body.notes, 'notes', 500);
  if (Object.keys(patch).length === 0) return json({ cart: await buildCart(c.sb, cart) }, 200, c.req);
  const { data, error } = await c.sb
    .from('carts')
    .update(patch)
    .eq('id', cart.id)
    .select('*')
    .single();
  if (error) throw translateDbError(error);
  return json({ cart: await buildCart(c.sb, data) }, 200, c.req);
}

// DELETE /admin/carts/:id — delete a cart and its items
async function adminDeleteCart(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const cart = await loadCartById(c.sb, c.params.id);
  const { error } = await c.sb.from('carts').delete().eq('id', cart.id);
  if (error) throw translateDbError(error);
  return json({ ok: true, deleted: cart.id }, 200, c.req);
}
