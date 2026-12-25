// Showrooms: public read of active store locations plus admin management of
// each showroom (address, hours, map link, contact details and display order).
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { badRequest, json, notFound, translateDbError } from './http.ts';
import { requireAdmin } from './supabase.ts';
import {
  isEmail,
  isUuid,
  optionalStr,
  optionalUrl,
  parseBool,
  parseInteger,
  requireStr,
  slugify,
  str,
} from './validation.ts';

export function registerShowroomRoutes(router: Router): void {
  router.get('/showrooms', listShowrooms);
  router.get('/showrooms/:id', getShowroom);
  router.get('/admin/showrooms', adminListShowrooms);
  router.post('/showrooms', createShowroom);
  router.put('/showrooms/:id', updateShowroom);
  router.patch('/showrooms/:id', updateShowroom);
  router.delete('/showrooms/:id', deleteShowroom);
}

function showroomOut(row: any): Record<string, unknown> {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    tagline: row.tagline ?? '',
    address: row.address,
    city: row.city ?? '',
    state: row.state ?? '',
    pincode: row.pincode ?? '',
    phone: row.phone ?? '',
    whatsapp: row.whatsapp ?? '',
    email: row.email ?? '',
    hours: row.hours ?? '',
    map_url: row.map_url ?? '',
    image: row.image && typeof row.image === 'object' ? row.image : null,
    is_active: row.is_active !== false,
    sort_order: row.sort_order ?? 0,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function parseImage(value: unknown, field = 'image'): { src: string; alt: string } | null {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value !== 'object' || Array.isArray(value)) {
    throw badRequest(`${field} must be an object with src and alt, or null.`, 'validation_error', { field });
  }
  const obj = value as Record<string, unknown>;
  const src = optionalUrl(obj.src, `${field}.src`, 1000);
  if (!src) return null;
  return { src, alt: optionalStr(obj.alt, `${field}.alt`, 300) };
}

function parseSlug(value: unknown, fallback: string): string {
  const raw = str(value).toLowerCase() || slugify(fallback);
  if (!/^[a-z0-9-]+$/.test(raw) || raw.length < 2 || raw.length > 80) {
    throw badRequest('slug must be lowercase letters, numbers and dashes (2–80 chars).', 'validation_error', { field: 'slug' });
  }
  return raw;
}

function parseShowroomFields(body: any, existing?: any): Record<string, unknown> {
  const patch: Record<string, unknown> = {};
  const has = (key: string) => body && Object.prototype.hasOwnProperty.call(body, key);

  if (!existing || has('name')) patch.name = requireStr(body.name, 'name', { max: 160 });
  if (has('slug')) patch.slug = parseSlug(body.slug, (patch.name as string) || existing?.name || 'showroom');
  else if (!existing) patch.slug = parseSlug('', patch.name as string);
  if (!existing || has('tagline')) patch.tagline = optionalStr(body.tagline, 'tagline', 300);
  if (!existing || has('address')) patch.address = requireStr(body.address, 'address', { max: 500 });
  if (has('city')) patch.city = optionalStr(body.city, 'city', 100);
  if (has('state')) patch.state = optionalStr(body.state, 'state', 100);
  if (has('pincode')) {
    const pincode = str(body.pincode);
    if (pincode && !/^[0-9]{6}$/.test(pincode)) {
      throw badRequest('pincode must be 6 digits.', 'validation_error', { field: 'pincode' });
    }
    patch.pincode = pincode;
  }
  if (has('phone')) patch.phone = optionalStr(body.phone, 'phone', 30);
  if (has('whatsapp')) patch.whatsapp = optionalStr(body.whatsapp, 'whatsapp', 30);
  if (has('email')) {
    const email = str(body.email).toLowerCase();
    if (email && !isEmail(email)) throw badRequest('email must be a valid email address.', 'validation_error', { field: 'email' });
    patch.email = email;
  }
  if (has('hours')) patch.hours = optionalStr(body.hours, 'hours', 200);
  if (has('map_url')) patch.map_url = optionalUrl(body.map_url, 'map_url', 1000);
  if (has('image')) patch.image = parseImage(body.image);
  if (has('is_active')) patch.is_active = parseBool(body.is_active, true);
  if (has('sort_order')) patch.sort_order = parseInteger(body.sort_order, 'sort_order', { min: 0 });
  return patch;
}

async function nextSortOrder(sb: SupabaseClient): Promise<number> {
  const { data: last } = await sb
    .from('showrooms')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle();
  return Number(last?.sort_order ?? -1) + 1;
}

async function loadShowroom(sb: SupabaseClient, idOrSlug: string): Promise<any> {
  const column = isUuid(idOrSlug) ? 'id' : 'slug';
  const { data, error } = await sb.from('showrooms').select('*').eq(column, idOrSlug).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Showroom not found.');
  return data;
}

// GET /showrooms — active showrooms for the site
async function listShowrooms(c: Ctx): Promise<Response> {
  const { data, error } = await c.sb
    .from('showrooms')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw translateDbError(error);
  const rows = data ?? [];
  return json({ showrooms: rows.map(showroomOut), total: rows.length }, 200, c.req);
}

// GET /showrooms/:id — by uuid or slug (active only)
async function getShowroom(c: Ctx): Promise<Response> {
  const row = await loadShowroom(c.sb, c.params.id);
  if (row.is_active === false) throw notFound('Showroom not found.');
  return json({ showroom: showroomOut(row) }, 200, c.req);
}

// GET /admin/showrooms — includes hidden showrooms
async function adminListShowrooms(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { data, error } = await c.sb
    .from('showrooms')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw translateDbError(error);
  const rows = data ?? [];
  return json({ showrooms: rows.map(showroomOut), total: rows.length }, 200, c.req);
}

async function createShowroom(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const body = await c.body();
  const patch = parseShowroomFields(body);
  if (body.sort_order === undefined) patch.sort_order = await nextSortOrder(c.sb);
  const { data, error } = await c.sb.from('showrooms').insert(patch).select('*').single();
  if (error) throw translateDbError(error);
  return json({ showroom: showroomOut(data) }, 201, c.req);
}

async function updateShowroom(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const existing = await loadShowroom(c.sb, c.params.id);
  const body = await c.body();
  if (body.id !== undefined && body.id !== existing.id) {
    throw badRequest('Showroom id cannot be changed.', 'id_immutable');
  }
  const patch = parseShowroomFields(body, existing);
  if (Object.keys(patch).length === 0) return json({ showroom: showroomOut(existing) }, 200, c.req);
  const { data, error } = await c.sb
    .from('showrooms')
    .update(patch)
    .eq('id', existing.id)
    .select('*')
    .single();
  if (error) throw translateDbError(error);
  return json({ showroom: showroomOut(data) }, 200, c.req);
}

async function deleteShowroom(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const existing = await loadShowroom(c.sb, c.params.id);
  const { error } = await c.sb.from('showrooms').delete().eq('id', existing.id);
  if (error) throw translateDbError(error);
  return json({ ok: true, deleted: existing.id }, 200, c.req);
}
