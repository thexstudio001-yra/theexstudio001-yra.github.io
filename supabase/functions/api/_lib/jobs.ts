// Scheduled maintenance endpoint. pg_cron calls expire_stale_cod_reservations
// directly when available; this route is the fallback for external cron
// (GitHub Actions, cron-job.org, etc.) and for one-off manual runs.
import type { Ctx, Router } from './router.ts';
import { env } from './env.ts';
import { sendOrderStatusEmail } from './email.ts';
import { json, translateDbError, unauthorized } from './http.ts';
import type { OrderRow } from './types.ts';

export function registerJobRoutes(router: Router): void {
  router.post('/jobs/expire-reservations', expireReservations);
}

function timingSafeEqual(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

function authorized(c: Ctx): boolean {
  const header = c.req.headers.get('authorization') || '';
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  const bearer = match?.[1]?.trim() ?? '';
  const cronSecret = env('CRON_SECRET');
  const headerSecret = (c.req.headers.get('x-cron-secret') || '').trim();
  if (cronSecret && ((bearer && timingSafeEqual(bearer, cronSecret)) || (headerSecret && timingSafeEqual(headerSecret, cronSecret)))) {
    return true;
  }
  const serviceKey = env('SUPABASE_SERVICE_ROLE_KEY') || env('SUPABASE_SECRET_KEY');
  return !!(serviceKey && bearer && timingSafeEqual(bearer, serviceKey));
}

async function expireReservations(c: Ctx): Promise<Response> {
  if (!authorized(c)) throw unauthorized('A valid cron or service credential is required.');

  let body: Record<string, unknown> = {};
  try {
    const raw = await c.body();
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) body = raw as Record<string, unknown>;
  } catch {
    body = {};
  }
  const requested = Number(body.limit ?? body.batch ?? 200);
  const limit = Number.isFinite(requested) ? Math.min(Math.max(Math.trunc(requested), 1), 1000) : 200;

  const { data, error } = await c.sb.rpc('expire_stale_cod_reservations', { p_limit: limit });
  if (error) throw translateDbError(error);
  const result = (data ?? {}) as {
    expired?: number;
    order_ids?: string[];
    order_nos?: string[];
    ran_at?: string;
  };
  const ids = Array.isArray(result.order_ids) ? result.order_ids : [];

  if (ids.length > 0) {
    try {
      const { data: orders, error: ordersError } = await c.sb.from('orders').select('*').in('id', ids);
      if (ordersError) {
        console.error('expireReservations order load failed:', ordersError.message);
      } else {
        for (const order of (orders ?? []) as OrderRow[]) {
          try {
            await sendOrderStatusEmail(c.sb, order, null);
          } catch (err) {
            console.error('expireReservations email failed:', err instanceof Error ? err.message : err);
          }
        }
      }
    } catch (err) {
      console.error('expireReservations notifications failed:', err instanceof Error ? err.message : err);
    }
  }

  return json(
    {
      ok: true,
      expired: Number(result.expired ?? 0),
      order_ids: ids,
      order_nos: Array.isArray(result.order_nos) ? result.order_nos : [],
      ran_at: result.ran_at ?? new Date().toISOString(),
      limit,
    },
    200,
    c.req,
  );
}
