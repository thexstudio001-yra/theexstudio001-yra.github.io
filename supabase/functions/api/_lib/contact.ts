// Contact form: public submission (stored + admin email) and admin inbox.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { sendContactAdminEmail } from './email.ts';
import { badRequest, json, notFound, translateDbError } from './http.ts';
import { requireAdmin } from './supabase.ts';
import { clientIp, enforceRateLimits, verifyHuman } from './abuse.ts';
import type { ContactMessageRow } from './types.ts';
import { isUuid, optionalEmail, optionalPhone, optionalStr, pagination, requireStr, str } from './validation.ts';

const STATUSES = ['new', 'read', 'replied', 'spam', 'closed'];

export function registerContactRoutes(router: Router): void {
  router.post('/contact', submitContact);
  router.get('/contact-messages', listMessages);
  router.get('/contact-messages/:id', getMessage);
  router.patch('/contact-messages/:id', updateMessage);
  router.delete('/contact-messages/:id', deleteMessage);
}

function messageOut(row: ContactMessageRow): Record<string, unknown> {
  return {
    id: row.id,
    name: row.name,
    email: row.email ?? null,
    phone: row.phone ?? null,
    subject: row.subject ?? '',
    message: row.message,
    status: row.status,
    admin_note: row.admin_note ?? '',
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

// POST /contact
async function submitContact(c: Ctx): Promise<Response> {
  const body = await c.body();
  const name = requireStr(body.name, 'Name', { max: 120 });
  const email = optionalEmail(body.email, 'Email');
  const phone = optionalPhone(body.phone, 'Phone');
  if (!email && !phone) {
    throw badRequest('Add an email address or phone number so we can reply.', 'validation_error', { field: 'email' });
  }
  const subject = optionalStr(body.subject, 'Subject', 200);
  const message = requireStr(body.message, 'Message', { min: 2, max: 4000 });

  const ip = clientIp(c.req);
  await enforceRateLimits(c, [
    { bucket: 'contact_ip', key: ip, limit: 5, windowSeconds: 600 },
    { bucket: 'contact_ip_day', key: ip, limit: 20, windowSeconds: 86400 },
  ]);
  await verifyHuman(c, body, 'contact');

  const { data, error } = await c.sb
    .from('contact_messages')
    .insert({ name, email, phone, subject, message, status: 'new' })
    .select('*')
    .single();
  if (error) throw translateDbError(error);

  await sendContactAdminEmail(c.sb, data as ContactMessageRow);
  return json({ ok: true, id: (data as ContactMessageRow).id, message: 'Thank you — we will get back to you shortly.' }, 201, c.req);
}

async function loadMessage(sb: SupabaseClient, id: string): Promise<ContactMessageRow> {
  if (!isUuid(id)) throw notFound('Message not found.');
  const { data, error } = await sb.from('contact_messages').select('*').eq('id', id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Message not found.');
  return data as ContactMessageRow;
}

async function listMessages(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { limit, offset } = pagination(c.url, 50, 200);
  let query = c.sb.from('contact_messages').select('*', { count: 'exact' }).order('created_at', { ascending: false });
  const status = str(c.url.searchParams.get('status'));
  if (status) query = query.eq('status', status);
  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  return json(
    { messages: (data ?? []).map((row) => messageOut(row as ContactMessageRow)), total: count ?? (data ?? []).length, limit, offset },
    200,
    c.req,
  );
}

async function getMessage(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const row = await loadMessage(c.sb, c.params.id);
  return json({ message: messageOut(row) }, 200, c.req);
}

async function updateMessage(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const row = await loadMessage(c.sb, c.params.id);
  const body = await c.body();
  const patch: Record<string, unknown> = {};
  if (body.status !== undefined) {
    const status = str(body.status).toLowerCase();
    if (!STATUSES.includes(status)) {
      throw badRequest(`status must be one of: ${STATUSES.join(', ')}.`, 'validation_error', { field: 'status' });
    }
    patch.status = status;
  }
  if (body.admin_note !== undefined) patch.admin_note = optionalStr(body.admin_note, 'Admin note', 1000);
  if (Object.keys(patch).length === 0) return json({ message: messageOut(row) }, 200, c.req);
  const { data, error } = await c.sb.from('contact_messages').update(patch).eq('id', row.id).select('*').single();
  if (error) throw translateDbError(error);
  return json({ message: messageOut(data as ContactMessageRow) }, 200, c.req);
}

async function deleteMessage(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const row = await loadMessage(c.sb, c.params.id);
  const { error } = await c.sb.from('contact_messages').delete().eq('id', row.id);
  if (error) throw translateDbError(error);
  return json({ ok: true, deleted: row.id }, 200, c.req);
}
