// Notification outbox (transactional emails). Every email the API sends is
// stored in public.notifications; admins can inspect, retry and delete rows.
import type { Ctx, Router } from './router.ts';
import { deliverNotification } from './email.ts';
import { json, notFound, translateDbError } from './http.ts';
import { requireAdmin } from './supabase.ts';
import { isUuid, pagination, str } from './validation.ts';

const LIST_COLUMNS =
  'id, channel, to_email, subject, template, status, provider, provider_id, error, attempts, order_id, created_at, sent_at';

export function registerNotificationRoutes(router: Router): void {
  router.get('/notifications', listNotifications);
  router.get('/notifications/:id', getNotification);
  router.post('/notifications/:id/resend', resendNotification);
  router.delete('/notifications/:id', deleteNotification);
}

async function loadNotification(c: Ctx): Promise<any> {
  if (!isUuid(c.params.id)) throw notFound('Notification not found.');
  const { data, error } = await c.sb.from('notifications').select('*').eq('id', c.params.id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Notification not found.');
  return data;
}

/**
 * Response view for admins: everything except `body`. The body of a
 * password-reset (or any other) email must never leave the server, or anyone
 * with admin API access could take over accounts from the outbox.
 */
function notificationOut(row: any): Record<string, unknown> {
  const { body: _body, ...rest } = row;
  return rest;
}

async function listNotifications(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { limit, offset } = pagination(c.url, 50, 200);
  let query = c.sb.from('notifications').select(LIST_COLUMNS, { count: 'exact' }).order('created_at', { ascending: false });
  const status = str(c.url.searchParams.get('status'));
  if (status) query = query.eq('status', status);
  const template = str(c.url.searchParams.get('template'));
  if (template) query = query.eq('template', template);
  const orderId = str(c.url.searchParams.get('order_id'));
  if (orderId) query = query.eq('order_id', orderId);
  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  return json({ notifications: data ?? [], total: count ?? (data ?? []).length, limit, offset }, 200, c.req);
}

async function getNotification(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const row = await loadNotification(c);
  return json({ notification: notificationOut(row) }, 200, c.req);
}

async function resendNotification(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const row = await loadNotification(c);
  await deliverNotification(c.sb, {
    id: row.id,
    to_email: row.to_email,
    subject: row.subject,
    body: row.body,
    attempts: row.attempts,
  });
  const { data: fresh } = await c.sb.from('notifications').select('*').eq('id', row.id).maybeSingle();
  return json({ ok: true, notification: notificationOut(fresh ?? row) }, 200, c.req);
}

async function deleteNotification(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const row = await loadNotification(c);
  const { error } = await c.sb.from('notifications').delete().eq('id', row.id);
  if (error) throw translateDbError(error);
  return json({ ok: true, deleted: row.id }, 200, c.req);
}
