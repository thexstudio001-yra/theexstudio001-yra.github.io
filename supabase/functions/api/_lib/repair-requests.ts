// Repair requests opened from the Care & repair page. Public submission
// (stored + admin email); admins move each request through review, quote,
// approval, work and completion; signed-in customers see their own requests.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { sendRepairRequestedAdminEmail, sendRepairUpdateEmail } from './email.ts';
import { badRequest, conflict, json, notFound, translateDbError } from './http.ts';
import { requireAdmin, requireUser } from './supabase.ts';
import { clientIp, enforceRateLimits, verifyHuman } from './abuse.ts';
import type { RepairRequestRow } from './types.ts';
import {
  digits,
  isUuid,
  normEmail,
  optionalEmail,
  optionalPhone,
  optionalStr,
  optionalUrl,
  pagination,
  parseNumber,
  requireStr,
  sanitizeSearch,
  str,
} from './validation.ts';

const CRAFTS = ['pashmina', 'carpet', 'papier-mache', 'walnut', 'other'];
const MAX_PHOTOS = 5;
const MAX_PHOTO_BYTES = 1000;

const TRANSITIONS: Record<string, string[]> = {
  requested: ['reviewing', 'declined', 'cancelled'],
  reviewing: ['quoted', 'declined', 'cancelled'],
  quoted: ['approved', 'declined', 'cancelled'],
  approved: ['in_progress', 'cancelled'],
  in_progress: ['completed', 'cancelled'],
  completed: [],
  declined: [],
  cancelled: [],
};

const RESOLVED = new Set(['completed', 'declined', 'cancelled']);

export function registerRepairRequestRoutes(router: Router): void {
  router.post('/repair-requests', createRepairRequest);
  router.get('/repair-requests', listRepairRequests);
  router.get('/repair-requests/:id', getRepairRequest);
  router.patch('/repair-requests/:id', updateRepairRequest);
  router.delete('/repair-requests/:id', deleteRepairRequest);
}

function repairOut(row: RepairRequestRow): Record<string, unknown> {
  return {
    id: row.id,
    repair_no: row.repair_no,
    user_id: row.user_id ?? null,
    name: row.name,
    email: row.email ?? null,
    phone: row.phone ?? null,
    order_no: row.order_no ?? null,
    product_id: row.product_id ?? null,
    craft: row.craft,
    item: row.item,
    issue: row.issue,
    details: row.details ?? '',
    photo_urls: Array.isArray(row.photo_urls) ? row.photo_urls : [],
    status: row.status,
    admin_note: row.admin_note ?? '',
    quote_amount: row.quote_amount === null || row.quote_amount === undefined ? null : Number(row.quote_amount),
    created_at: row.created_at,
    updated_at: row.updated_at,
    resolved_at: row.resolved_at ?? null,
  };
}

async function loadRepair(sb: SupabaseClient, id: string): Promise<RepairRequestRow> {
  if (!isUuid(id)) throw notFound('Repair request not found.');
  const { data, error } = await sb.from('repair_requests').select('*').eq('id', id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Repair request not found.');
  return data as RepairRequestRow;
}

function normalizeCraft(value: unknown): string {
  const raw = str(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!raw) return 'other';
  const aliases: Record<string, string> = {
    pashmina: 'pashmina',
    pashminas: 'pashmina',
    shawl: 'pashmina',
    shawls: 'pashmina',
    carpet: 'carpet',
    carpets: 'carpet',
    rug: 'carpet',
    rugs: 'carpet',
    'papier-mache': 'papier-mache',
    'paper-mache': 'papier-mache',
    papiermache: 'papier-mache',
    papier: 'papier-mache',
    walnut: 'walnut',
    walnuts: 'walnut',
    wood: 'walnut',
    woodcarving: 'walnut',
    other: 'other',
  };
  const mapped = aliases[raw];
  if (!mapped) {
    throw badRequest(`craft must be one of: ${CRAFTS.join(', ')}.`, 'validation_error', { field: 'craft' });
  }
  return mapped;
}

function parsePhotoUrls(value: unknown): string[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) {
    throw badRequest('photo_urls must be an array of image URLs.', 'validation_error', { field: 'photo_urls' });
  }
  if (value.length > MAX_PHOTOS) {
    throw badRequest(`photo_urls can hold at most ${MAX_PHOTOS} images.`, 'validation_error', { field: 'photo_urls' });
  }
  return value.map((entry, index) => {
    const url = optionalUrl(entry, `photo_urls[${index}]`, MAX_PHOTO_BYTES);
    if (!url) throw badRequest(`photo_urls[${index}] is empty.`, 'validation_error', { field: 'photo_urls' });
    return url;
  });
}

async function createRepairRequest(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const body = await c.body();
  const name = requireStr(body.name ?? body.customer_name, 'Name', { max: 120 });
  const email = optionalEmail(body.email, 'Email');
  const phone = optionalPhone(body.phone, 'Phone');
  if (!email && !phone) {
    throw badRequest('Add an email address or phone number so we can reply.', 'validation_error', { field: 'email' });
  }
  const craft = normalizeCraft(body.craft);
  const item = requireStr(body.item ?? body.piece, 'Item', { max: 200 });
  const issue = requireStr(body.issue ?? body.problem ?? body.reason, 'Issue', { max: 300 });
  const details = optionalStr(body.details ?? body.message ?? body.note, 'Details', 3000);
  const orderNo = str(body.order_no ?? body.orderNo ?? body.order).toUpperCase();
  if (orderNo.length > 40) throw badRequest('order_no must be at most 40 characters.', 'validation_error', { field: 'order_no' });

  const ip = clientIp(c.req);
  const contactKey = email || digits(phone ?? '');
  const rules = [
    { bucket: 'repair_ip', key: ip, limit: 5, windowSeconds: 1800 },
    { bucket: 'repair_ip_day', key: ip, limit: 15, windowSeconds: 86400 },
  ];
  if (contactKey) rules.push({ bucket: 'repair_contact_day', key: contactKey, limit: 8, windowSeconds: 86400 });
  await enforceRateLimits(c, rules);
  await verifyHuman(c, body, 'repair_request');

  let productId: string | null = null;
  const rawProductId = str(body.product_id ?? body.productId);
  if (rawProductId) {
    if (rawProductId.length > 80) throw badRequest('product_id is not valid.', 'validation_error', { field: 'product_id' });
    const { data: product, error: productError } = await c.sb
      .from('products')
      .select('id')
      .eq('id', rawProductId)
      .maybeSingle();
    if (productError) throw translateDbError(productError);
    if (!product) throw badRequest('Unknown product_id.', 'validation_error', { field: 'product_id' });
    productId = rawProductId;
  }

  const photoUrls = parsePhotoUrls(body.photo_urls ?? body.photos);

  const { data: repairNo, error: noError } = await c.sb.rpc('next_repair_no');
  if (noError || !repairNo) {
    if (noError) throw translateDbError(noError);
    throw new Error('next_repair_no returned no value');
  }

  const { data: inserted, error: insertError } = await c.sb
    .from('repair_requests')
    .insert({
      repair_no: String(repairNo),
      user_id: auth.user?.id ?? null,
      name,
      email,
      phone,
      order_no: orderNo || null,
      product_id: productId,
      craft,
      item,
      issue,
      details,
      photo_urls: photoUrls,
      status: 'requested',
    })
    .select('*')
    .single();
  if (insertError) throw translateDbError(insertError);
  const repair = inserted as RepairRequestRow;

  await sendRepairUpdateEmail(c.sb, repair);
  await sendRepairRequestedAdminEmail(c.sb, repair);
  return json(
    {
      ok: true,
      repair: repairOut(repair),
      message: `Thank you — your repair request is in. Your reference is ${repair.repair_no}.`,
    },
    201,
    c.req,
  );
}

// ---------------------------------------------------------------------------
// GET /repair-requests — admin sees all (filters); signed-in customers see theirs
// ---------------------------------------------------------------------------
async function listRepairRequests(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const { limit, offset } = pagination(c.url, 50, 200);
  let query = c.sb.from('repair_requests').select('*', { count: 'exact' }).order('created_at', { ascending: false });

  if (!auth.isAdmin) {
    const user = requireUser(auth);
    // Ownership is strictly by user_id (email matching would be spoofable by
    // registering the victim's address).
    query = query.eq('user_id', user.id);
  } else {
    const status = str(c.url.searchParams.get('status'));
    if (status) query = query.eq('status', status);
    const craft = str(c.url.searchParams.get('craft'));
    if (craft) query = query.eq('craft', craft);
    const email = normEmail(c.url.searchParams.get('email'));
    if (email) query = query.eq('email', email);
    const q = sanitizeSearch(c.url.searchParams.get('q'));
    if (q) {
      query = query.or(
        `repair_no.ilike.%${q}%,name.ilike.%${q}%,item.ilike.%${q}%,issue.ilike.%${q}%,email.ilike.%${q}%,phone.ilike.%${q}%,order_no.ilike.%${q}%`,
      );
    }
  }
  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  const rows = (data ?? []) as RepairRequestRow[];
  return json(
    {
      repair_requests: auth.isAdmin ? rows.map(repairOut) : rows.map((row) => ({ ...repairOut(row), admin_note: '' })),
      total: count ?? rows.length,
      limit,
      offset,
    },
    200,
    c.req,
  );
}

// GET /repair-requests/:id — admin or owner
async function getRepairRequest(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const repair = await loadRepair(c.sb, c.params.id);
  if (!auth.isAdmin) {
    const user = requireUser(auth);
    if (repair.user_id !== user.id) throw notFound('Repair request not found.');
  }
  return json(
    { repair: auth.isAdmin ? repairOut(repair) : { ...repairOut(repair), admin_note: '' } },
    200,
    c.req,
  );
}

// ---------------------------------------------------------------------------
// PATCH /repair-requests/:id — admin moves the request through its lifecycle
// ---------------------------------------------------------------------------
async function updateRepairRequest(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const repair = await loadRepair(c.sb, c.params.id);
  const body = await c.body();

  let newStatus: string | null = null;
  if (body.status !== undefined) {
    const status = str(body.status).toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(TRANSITIONS, status)) {
      throw badRequest(
        `Unknown repair status. Use one of: ${Object.keys(TRANSITIONS).join(', ')}.`,
        'validation_error',
        { field: 'status' },
      );
    }
    if (status !== repair.status) {
      const allowed = TRANSITIONS[repair.status] ?? [];
      if (!allowed.includes(status)) {
        throw conflict(`Cannot change a repair request from "${repair.status}" to "${status}".`, 'invalid_transition');
      }
      newStatus = status;
    }
  }

  const patch: Record<string, unknown> = {};
  if (newStatus) {
    patch.status = newStatus;
    if (RESOLVED.has(newStatus)) patch.resolved_at = new Date().toISOString();
  }
  if (body.admin_note !== undefined) patch.admin_note = optionalStr(body.admin_note, 'Admin note', 1000);
  if (body.quote_amount !== undefined) {
    const amount = parseNumber(body.quote_amount, 'quote_amount', { min: 0, max: 10000000 });
    patch.quote_amount = amount === null ? null : Math.round(amount * 100) / 100;
  }

  if (Object.keys(patch).length === 0) {
    return json({ ok: true, changed: false, repair: repairOut(repair) }, 200, c.req);
  }

  const { data, error } = await c.sb
    .from('repair_requests')
    .update(patch)
    .eq('id', repair.id)
    .select('*')
    .single();
  if (error) throw translateDbError(error);
  const fresh = data as RepairRequestRow;
  if (newStatus) await sendRepairUpdateEmail(c.sb, fresh);
  return json({ ok: true, changed: newStatus !== null, repair: repairOut(fresh) }, 200, c.req);
}

async function deleteRepairRequest(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const repair = await loadRepair(c.sb, c.params.id);
  const { error } = await c.sb.from('repair_requests').delete().eq('id', repair.id);
  if (error) throw translateDbError(error);
  return json({ ok: true, deleted: repair.id }, 200, c.req);
}
