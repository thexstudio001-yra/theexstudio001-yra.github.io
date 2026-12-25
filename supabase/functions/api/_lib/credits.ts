// Image credits register for the /credits page: public read of visible rows
// plus admin management of each credit record.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { badRequest, json, notFound, translateDbError } from './http.ts';
import { requireAdmin } from './supabase.ts';
import {
  isUuid,
  optionalStr,
  optionalUrl,
  parseBool,
  parseInteger,
  requireStr,
} from './validation.ts';

const MAX_NOTES = 20;

export function registerCreditRoutes(router: Router): void {
  router.get('/credits', listCredits);
  router.get('/admin/credits', adminListCredits);
  router.post('/credits', createCredit);
  router.put('/credits/:id', updateCredit);
  router.patch('/credits/:id', updateCredit);
  router.delete('/credits/:id', deleteCredit);
}

function creditOut(row: any): Record<string, unknown> {
  return {
    id: row.id,
    title: row.title,
    creator: row.creator ?? '',
    date: row.date ?? '',
    license: row.license ?? '',
    license_code: row.license_code ?? '',
    license_url: row.license_url ?? '',
    source_url: row.source_url ?? '',
    via: row.via ?? '',
    original_file: row.original_file ?? '',
    original_url: row.original_url ?? '',
    thumb_url: row.thumb_url ?? '',
    credit: row.credit ?? '',
    credit_required: row.credit_required === true,
    notes: Array.isArray(row.notes) ? row.notes : [],
    is_visible: row.is_visible !== false,
    sort_order: row.sort_order ?? 0,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function parseNotes(value: unknown): string[] {
  if (value === undefined || value === null) return [];
  if (typeof value === 'string') {
    return value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }
  if (!Array.isArray(value)) {
    throw badRequest('notes must be an array of strings.', 'validation_error', { field: 'notes' });
  }
  if (value.length > MAX_NOTES) {
    throw badRequest(`notes can hold at most ${MAX_NOTES} entries.`, 'validation_error', { field: 'notes' });
  }
  return value
    .map((entry, index) => optionalStr(entry, `notes[${index}]`, 500))
    .filter(Boolean);
}

function parseCreditFields(body: any, existing?: any): Record<string, unknown> {
  const patch: Record<string, unknown> = {};
  const has = (key: string) => body && Object.prototype.hasOwnProperty.call(body, key);

  if (!existing || has('title')) patch.title = requireStr(body.title, 'title', { max: 300 });
  if (has('creator')) patch.creator = optionalStr(body.creator, 'creator', 200);
  if (has('date')) patch.date = optionalStr(body.date, 'date', 100);
  if (has('license')) patch.license = optionalStr(body.license, 'license', 120);
  if (has('license_code')) patch.license_code = optionalStr(body.license_code, 'license_code', 40);
  if (has('license_url')) patch.license_url = optionalUrl(body.license_url, 'license_url', 1000);
  if (has('source_url')) patch.source_url = optionalUrl(body.source_url, 'source_url', 1000);
  if (has('via')) patch.via = optionalStr(body.via, 'via', 200);
  if (has('original_file')) patch.original_file = optionalStr(body.original_file, 'original_file', 300);
  if (has('original_url')) patch.original_url = optionalUrl(body.original_url, 'original_url', 1000);
  if (has('thumb_url')) patch.thumb_url = optionalUrl(body.thumb_url, 'thumb_url', 1000);
  if (has('credit')) patch.credit = optionalStr(body.credit, 'credit', 600);
  if (has('credit_required')) patch.credit_required = parseBool(body.credit_required, false);
  if (has('notes')) patch.notes = parseNotes(body.notes);
  if (has('is_visible')) patch.is_visible = parseBool(body.is_visible, true);
  if (has('sort_order')) patch.sort_order = parseInteger(body.sort_order, 'sort_order', { min: 0 });
  return patch;
}

async function nextSortOrder(sb: SupabaseClient): Promise<number> {
  const { data: last } = await sb
    .from('image_credits')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle();
  return Number(last?.sort_order ?? -1) + 1;
}

async function loadCredit(sb: SupabaseClient, id: string): Promise<any> {
  if (!isUuid(id)) throw notFound('Credit not found.');
  const { data, error } = await sb.from('image_credits').select('*').eq('id', id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Credit not found.');
  return data;
}

async function listCredits(c: Ctx): Promise<Response> {
  const { data, error } = await c.sb
    .from('image_credits')
    .select('*')
    .eq('is_visible', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw translateDbError(error);
  return json((data ?? []).map(creditOut), 200, c.req);
}

async function adminListCredits(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { data, error } = await c.sb
    .from('image_credits')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw translateDbError(error);
  return json((data ?? []).map(creditOut), 200, c.req);
}

async function createCredit(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const body = await c.body();
  const patch = parseCreditFields(body);
  if (body.sort_order === undefined) patch.sort_order = await nextSortOrder(c.sb);
  const { data, error } = await c.sb.from('image_credits').insert(patch).select('*').single();
  if (error) throw translateDbError(error);
  return json(creditOut(data), 201, c.req);
}

async function updateCredit(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const existing = await loadCredit(c.sb, c.params.id);
  const body = await c.body();
  if (body.id !== undefined && body.id !== existing.id) {
    throw badRequest('Credit id cannot be changed.', 'id_immutable');
  }
  const patch = parseCreditFields(body, existing);
  if (Object.keys(patch).length === 0) return json(creditOut(existing), 200, c.req);
  const { data, error } = await c.sb
    .from('image_credits')
    .update(patch)
    .eq('id', existing.id)
    .select('*')
    .single();
  if (error) throw translateDbError(error);
  return json(creditOut(data), 200, c.req);
}

async function deleteCredit(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const existing = await loadCredit(c.sb, c.params.id);
  const { error } = await c.sb.from('image_credits').delete().eq('id', existing.id);
  if (error) throw translateDbError(error);
  return json({ ok: true, deleted: existing.id }, 200, c.req);
}
