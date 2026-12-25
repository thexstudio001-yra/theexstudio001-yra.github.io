// Help / policy page content (shipping & returns, care & repair, terms,
// privacy, credits): public read routes + admin management.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { badRequest, conflict, json, notFound, translateDbError } from './http.ts';
import { requireAdmin } from './supabase.ts';
import {
  optionalStr,
  optionalUrl,
  parseBool,
  parseInteger,
  requireStr,
  str,
} from './validation.ts';

const SLUG_RE = /^[a-z0-9-]+$/;
const MAX_BLOCKS = 100;
const MAX_BLOCKS_BYTES = 200_000;

export function registerPageRoutes(router: Router): void {
  router.get('/pages', listPages);
  router.get('/pages/:slug', getPage);
  router.get('/admin/pages', adminListPages);
  router.get('/admin/pages/:slug', adminGetPage);
  router.post('/pages', createPage);
  router.put('/pages/:slug', updatePage);
  router.patch('/pages/:slug', updatePage);
  router.delete('/pages/:slug', deletePage);
}

function pageOut(row: any, includeBlocks = true): Record<string, unknown> {
  const out: Record<string, unknown> = {
    slug: row.slug,
    title: row.title,
    description: row.description ?? '',
    eyebrow: row.eyebrow ?? '',
    heading: row.heading,
    intro: row.intro ?? '',
    note: row.note ?? '',
    link_label: row.link_label ?? '',
    link_href: row.link_href ?? '',
    sort_order: row.sort_order ?? 0,
    updated_at: row.updated_at,
  };
  if (includeBlocks) {
    out.blocks = Array.isArray(row.blocks) ? row.blocks : [];
    out.is_published = row.is_published !== false;
    out.created_at = row.created_at;
  }
  return out;
}

function parseBlocks(value: unknown): Record<string, unknown>[] {
  if (!Array.isArray(value)) {
    throw badRequest('blocks must be an array of content blocks.', 'validation_error', { field: 'blocks' });
  }
  if (value.length > MAX_BLOCKS) {
    throw badRequest(`blocks can hold at most ${MAX_BLOCKS} entries.`, 'validation_error', { field: 'blocks' });
  }
  const out = value.map((entry, index) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      throw badRequest(`blocks[${index}] must be an object with a type.`, 'validation_error', { field: 'blocks' });
    }
    const type = str((entry as Record<string, unknown>).type);
    if (!type) {
      throw badRequest(`blocks[${index}].type is required.`, 'validation_error', { field: 'blocks' });
    }
    return entry as Record<string, unknown>;
  });
  if (JSON.stringify(out).length > MAX_BLOCKS_BYTES) {
    throw badRequest('blocks is too large.', 'validation_error', { field: 'blocks' });
  }
  return out;
}

function parseLinkHref(value: unknown): string {
  const raw = optionalUrl(value, 'link_href', 500);
  return raw;
}

function parsePageFields(body: any, existing?: any): Record<string, unknown> {
  const patch: Record<string, unknown> = {};
  const has = (key: string) => body && Object.prototype.hasOwnProperty.call(body, key);

  if (!existing || has('title')) patch.title = requireStr(body.title, 'title', { max: 200 });
  if (has('heading')) patch.heading = requireStr(body.heading, 'heading', { max: 200 });
  else if (!existing) patch.heading = str(patch.title);
  if (has('description')) patch.description = optionalStr(body.description, 'description', 500);
  if (has('eyebrow')) patch.eyebrow = optionalStr(body.eyebrow, 'eyebrow', 80);
  if (has('intro')) patch.intro = optionalStr(body.intro, 'intro', 1000);
  if (has('note')) patch.note = optionalStr(body.note, 'note', 300);
  if (has('link_label')) patch.link_label = optionalStr(body.link_label, 'link_label', 80);
  if (has('link_href')) patch.link_href = parseLinkHref(body.link_href);
  if (has('blocks')) patch.blocks = parseBlocks(body.blocks);
  if (has('is_published')) patch.is_published = parseBool(body.is_published, true);
  if (has('sort_order')) patch.sort_order = parseInteger(body.sort_order, 'sort_order', { min: 0 });
  return patch;
}

async function nextSortOrder(sb: SupabaseClient): Promise<number> {
  const { data: last } = await sb
    .from('site_pages')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle();
  return Number(last?.sort_order ?? -1) + 1;
}

async function listPages(c: Ctx): Promise<Response> {
  const { data, error } = await c.sb
    .from('site_pages')
    .select('slug, title, description, eyebrow, heading, intro, note, link_label, link_href, sort_order, updated_at')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('slug', { ascending: true });
  if (error) throw translateDbError(error);
  return json((data ?? []).map((row: any) => pageOut(row, false)), 200, c.req);
}

async function getPage(c: Ctx): Promise<Response> {
  const slug = c.params.slug;
  const { data, error } = await c.sb.from('site_pages').select('*').eq('slug', slug).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data || data.is_published === false) throw notFound('Page not found.');
  return json(pageOut(data), 200, c.req);
}

async function adminListPages(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { data, error } = await c.sb
    .from('site_pages')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('slug', { ascending: true });
  if (error) throw translateDbError(error);
  return json((data ?? []).map((row: any) => pageOut(row, true)), 200, c.req);
}

async function adminGetPage(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { data, error } = await c.sb.from('site_pages').select('*').eq('slug', c.params.slug).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Page not found.');
  return json(pageOut(data), 200, c.req);
}

async function createPage(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const body = await c.body();
  const slug = str(body.slug);
  if (!slug || slug.length > 80 || !SLUG_RE.test(slug)) {
    throw badRequest('slug is required: lowercase letters, numbers and dashes (max 80).', 'validation_error', { field: 'slug' });
  }
  const patch = parsePageFields(body);
  if (body.sort_order === undefined) patch.sort_order = await nextSortOrder(c.sb);
  const { data, error } = await c.sb.from('site_pages').insert({ ...patch, slug }).select('*').single();
  if (error) {
    if (error.code === '23505') throw conflict(`Page "${slug}" already exists.`, 'duplicate');
    throw translateDbError(error);
  }
  return json(pageOut(data), 201, c.req);
}

async function updatePage(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const slug = c.params.slug;
  const { data: existing, error: findError } = await c.sb.from('site_pages').select('*').eq('slug', slug).maybeSingle();
  if (findError) throw translateDbError(findError);
  if (!existing) throw notFound('Page not found.');
  const body = await c.body();
  if (body.slug !== undefined && body.slug !== slug) {
    throw badRequest('Page slug cannot be changed.', 'slug_immutable');
  }
  const patch = parsePageFields(body, existing);
  if (Object.keys(patch).length === 0) return json(pageOut(existing), 200, c.req);
  const { data, error } = await c.sb.from('site_pages').update(patch).eq('slug', slug).select('*').single();
  if (error) throw translateDbError(error);
  return json(pageOut(data), 200, c.req);
}

async function deletePage(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const slug = c.params.slug;
  const { data, error } = await c.sb.from('site_pages').delete().eq('slug', slug).select('slug').maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Page not found.');
  return json({ ok: true, deleted: slug }, 200, c.req);
}
