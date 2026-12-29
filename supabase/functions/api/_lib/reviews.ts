// Product reviews & ratings: public listing of approved reviews with a
// summary (average, count, star distribution), customer submission (held for
// moderation unless REVIEWS_AUTO_APPROVE=true) and admin moderation.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { envFlag } from './env.ts';
import { badRequest, conflict, json, notFound, translateDbError } from './http.ts';
import { requireAdmin, requireUser } from './supabase.ts';
import { clientIp, enforceRateLimits, verifyHuman } from './abuse.ts';
import { isUuid, optionalStr, pagination, parseInteger, sanitizeSearch, str } from './validation.ts';

export function registerReviewRoutes(router: Router): void {
  router.get('/products/:id/reviews', listProductReviews);
  router.post('/products/:id/reviews', createReview);
  router.get('/reviews/mine', myReviews);

  router.get('/admin/reviews', adminListReviews);
  router.get('/admin/reviews/:id', adminGetReview);
  router.patch('/admin/reviews/:id', adminUpdateReview);
  router.delete('/admin/reviews/:id', adminDeleteReview);
}

function publicReview(row: any): Record<string, unknown> {
  return {
    id: row.id,
    product_id: row.product_id,
    author_name: row.author_name,
    rating: Number(row.rating),
    title: row.title ?? '',
    body: row.body ?? '',
    created_at: row.created_at,
  };
}

function adminReview(row: any): Record<string, unknown> {
  return {
    ...publicReview(row),
    user_id: row.user_id ?? null,
    status: row.status,
    admin_note: row.admin_note ?? '',
    updated_at: row.updated_at,
  };
}

async function ensureProduct(sb: SupabaseClient, id: string): Promise<void> {
  const { data, error } = await sb.from('products').select('id').eq('id', id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Product not found.');
}

// GET /products/:id/reviews — approved reviews + rating summary
async function listProductReviews(c: Ctx): Promise<Response> {
  const productId = c.params.id;
  await ensureProduct(c.sb, productId);
  const { limit, offset } = pagination(c.url, 50, 200);
  const { data, error, count } = await c.sb
    .from('reviews')
    .select('id, product_id, author_name, rating, title, body, created_at', { count: 'exact' })
    .eq('product_id', productId)
    .eq('status', 'approved')
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  const rows = data ?? [];

  // Aggregate over all approved reviews (not just this page).
  const { data: all, error: allError } = await c.sb
    .from('reviews')
    .select('rating')
    .eq('product_id', productId)
    .eq('status', 'approved');
  if (allError) throw translateDbError(allError);
  const distribution: Record<string, number> = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 };
  let sum = 0;
  for (const r of all ?? []) {
    const rating = Number((r as { rating: number }).rating);
    sum += rating;
    distribution[String(rating)] = (distribution[String(rating)] ?? 0) + 1;
  }
  const totalCount = (all ?? []).length;
  const average = totalCount > 0 ? Math.round((sum / totalCount) * 100) / 100 : 0;

  return json(
    {
      product_id: productId,
      average,
      count: totalCount,
      distribution,
      reviews: rows.map(publicReview),
      total: count ?? rows.length,
      limit,
      offset,
    },
    200,
    c.req,
  );
}

// POST /products/:id/reviews — customer review submission (optional sign-in)
async function createReview(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const productId = c.params.id;
  const body = await c.body();
  const rating = parseInteger(body.rating, 'rating', { min: 1, max: 5 });

  const ip = clientIp(c.req);
  await enforceRateLimits(c, [
    { bucket: 'review_ip', key: ip, limit: 5, windowSeconds: 3600 },
    { bucket: 'review_ip_day', key: ip, limit: 20, windowSeconds: 86400 },
  ]);
  await verifyHuman(c, body, 'review');
  await ensureProduct(c.sb, productId);

  let userId: string | null = null;
  if (auth.user) {
    const user = requireUser(auth);
    userId = user.id;
    const { data: dup, error: dupError } = await c.sb
      .from('reviews')
      .select('id')
      .eq('product_id', productId)
      .eq('user_id', user.id)
      .maybeSingle();
    if (dupError) throw translateDbError(dupError);
    if (dup) throw conflict('You have already submitted a review for this piece.', 'review_exists');
  }

  let authorName = str(body.author_name ?? body.authorName ?? body.name);
  if (!authorName && auth.profile) authorName = str(auth.profile.full_name);
  if (!authorName) throw badRequest('Your name is required.', 'validation_error', { field: 'author_name' });
  if (authorName.length > 80) authorName = authorName.slice(0, 80);

  const title = optionalStr(body.title, 'Title', 120);
  const text = optionalStr(body.body ?? body.review ?? body.text, 'Review', 2000);
  const autoApprove = envFlag('REVIEWS_AUTO_APPROVE');

  const { data, error } = await c.sb
    .from('reviews')
    .insert({
      product_id: productId,
      user_id: userId,
      author_name: authorName,
      rating,
      title,
      body: text,
      status: autoApprove ? 'approved' : 'pending',
    })
    .select('*')
    .single();
  if (error) {
    // Unique index on (product_id, user_id) closes the double-submit race.
    if (error.code === '23505') {
      throw conflict('You have already submitted a review for this piece.', 'review_exists');
    }
    throw translateDbError(error);
  }

  return json(
    {
      review: publicReview(data),
      status: (data as { status: string }).status,
      message: autoApprove
        ? 'Thank you! Your review is now live.'
        : 'Thank you! Your review will appear once it has been approved.',
    },
    201,
    c.req,
  );
}

// GET /reviews/mine — signed-in customer's own reviews (any status, no admin notes)
async function myReviews(c: Ctx): Promise<Response> {
  const user = requireUser(await c.auth());
  const { data, error } = await c.sb
    .from('reviews')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });
  if (error) throw translateDbError(error);
  const rows = (data ?? []).map((row) => {
    const { admin_note: _adminNote, ...rest } = row as Record<string, unknown>;
    return { ...publicReview(row), status: rest.status, updated_at: rest.updated_at };
  });
  return json({ reviews: rows }, 200, c.req);
}

// ---------------------------------------------------------------------------
// Admin moderation
// ---------------------------------------------------------------------------
async function loadReview(sb: SupabaseClient, id: string): Promise<any> {
  if (!isUuid(id)) throw notFound('Review not found.');
  const { data, error } = await sb.from('reviews').select('*').eq('id', id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Review not found.');
  return data;
}

async function adminListReviews(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { limit, offset } = pagination(c.url, 50, 200);
  let query = c.sb
    .from('reviews')
    .select('*, product_info:products(name, image)', { count: 'exact' })
    .order('created_at', { ascending: false });
  const status = str(c.url.searchParams.get('status'));
  if (status) query = query.eq('status', status);
  const productId = str(c.url.searchParams.get('product_id'));
  if (productId) query = query.eq('product_id', productId);
  const q = sanitizeSearch(c.url.searchParams.get('q'));
  if (q) query = query.or(`author_name.ilike.%${q}%,title.ilike.%${q}%,body.ilike.%${q}%`);
  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  return json({ reviews: data ?? [], total: count ?? (data ?? []).length, limit, offset }, 200, c.req);
}

async function adminGetReview(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const review = await loadReview(c.sb, c.params.id);
  return json({ review: adminReview(review) }, 200, c.req);
}

async function adminUpdateReview(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const review = await loadReview(c.sb, c.params.id);
  const body = await c.body();
  const patch: Record<string, unknown> = {};
  if (body.status !== undefined) {
    const status = str(body.status).toLowerCase();
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      throw badRequest('status must be pending, approved or rejected.', 'validation_error', { field: 'status' });
    }
    patch.status = status;
  }
  if (body.admin_note !== undefined) patch.admin_note = optionalStr(body.admin_note, 'Admin note', 500);
  if (body.rating !== undefined) patch.rating = parseInteger(body.rating, 'rating', { min: 1, max: 5 });
  if (body.title !== undefined) patch.title = optionalStr(body.title, 'Title', 120);
  if (body.body !== undefined) patch.body = optionalStr(body.body, 'Review', 2000);
  if (body.author_name !== undefined) {
    const name = optionalStr(body.author_name, 'Author name', 80);
    if (!name) throw badRequest('author_name cannot be empty.', 'validation_error', { field: 'author_name' });
    patch.author_name = name;
  }
  if (Object.keys(patch).length === 0) return json({ review: adminReview(review) }, 200, c.req);
  const { data, error } = await c.sb.from('reviews').update(patch).eq('id', review.id).select('*').single();
  if (error) throw translateDbError(error);
  return json({ review: adminReview(data) }, 200, c.req);
}

async function adminDeleteReview(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const review = await loadReview(c.sb, c.params.id);
  const { error } = await c.sb.from('reviews').delete().eq('id', review.id);
  if (error) throw translateDbError(error);
  return json({ ok: true, deleted: review.id }, 200, c.req);
}
