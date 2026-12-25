// Stories (journal): public read of published posts plus admin management
// with draft/published/archived states, tags, cover image and featured order.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { badRequest, json, notFound, translateDbError } from './http.ts';
import { requireAdmin } from './supabase.ts';
import {
  isUuid,
  optionalStr,
  pagination,
  parseBool,
  parseInteger,
  parseIsoDate,
  requireStr,
  sanitizeSearch,
  slugify,
  str,
} from './validation.ts';

const STORY_STATUSES = ['draft', 'published', 'archived'];
const MAX_TAGS = 8;

export function registerStoryRoutes(router: Router): void {
  router.get('/stories', listStories);
  router.get('/stories/:id', getStory);
  router.get('/admin/stories', adminListStories);
  router.get('/admin/stories/:id', adminGetStory);
  router.post('/stories', createStory);
  router.put('/stories/:id', updateStory);
  router.patch('/stories/:id', updateStory);
  router.delete('/stories/:id', deleteStory);
}

function storyOut(row: any): Record<string, unknown> {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? '',
    body: row.body ?? '',
    cover_image: row.cover_image && typeof row.cover_image === 'object' ? row.cover_image : null,
    author: row.author ?? '',
    tags: Array.isArray(row.tags) ? row.tags : [],
    status: row.status,
    is_featured: row.is_featured === true,
    published_at: row.published_at ?? null,
    sort_order: row.sort_order ?? 0,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function parseImage(value: unknown, field = 'cover_image'): { src: string; alt: string } | null {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value !== 'object' || Array.isArray(value)) {
    throw badRequest(`${field} must be an object with src and alt, or null.`, 'validation_error', { field });
  }
  const obj = value as Record<string, unknown>;
  const raw = str(obj.src);
  if (!raw) return null;
  if (raw.length > 1000 || /[\s<>"']/.test(raw)) {
    throw badRequest(`${field}.src must be a valid image URL or path.`, 'validation_error', { field });
  }
  return { src: raw, alt: optionalStr(obj.alt, `${field}.alt`, 300) };
}

function parseTags(value: unknown): string[] {
  const raw = typeof value === 'string'
    ? value.split(',')
    : Array.isArray(value)
    ? value
    : value === null || value === undefined
    ? []
    : null;
  if (!raw) throw badRequest('tags must be an array of strings or a comma list.', 'validation_error', { field: 'tags' });
  const out: string[] = [];
  const seen = new Set<string>();
  for (const entry of raw) {
    const tag = optionalStr(entry, 'tags[]', 40).replace(/\s+/g, ' ');
    if (!tag || seen.has(tag.toLowerCase())) continue;
    seen.add(tag.toLowerCase());
    out.push(tag);
  }
  if (out.length > MAX_TAGS) {
    throw badRequest(`tags can hold at most ${MAX_TAGS} entries.`, 'validation_error', { field: 'tags' });
  }
  return out;
}

function storySlug(value: unknown, fallback: string): string {
  const raw = str(value).toLowerCase() || slugify(fallback);
  if (!/^[a-z0-9-]+$/.test(raw) || raw.length < 2 || raw.length > 100) {
    throw badRequest('slug must be lowercase letters, numbers and dashes (2–100 chars).', 'validation_error', { field: 'slug' });
  }
  return raw;
}

function parseStoryFields(body: any, existing?: any): Record<string, unknown> {
  const patch: Record<string, unknown> = {};
  const has = (key: string) => body && Object.prototype.hasOwnProperty.call(body, key);

  if (!existing || has('title')) patch.title = requireStr(body.title, 'title', { max: 200 });
  if (has('slug')) {
    const slug = str(body.slug).toLowerCase() || slugify((patch.title as string) || existing?.title || '');
    if (existing && slug !== existing.slug) {
      throw badRequest('Story slug cannot be changed after creation.', 'slug_immutable');
    }
    patch.slug = storySlug(slug, (patch.title as string) || existing?.title || '');
  } else if (!existing) {
    patch.slug = storySlug('', patch.title as string);
  }
  if (has('excerpt')) patch.excerpt = optionalStr(body.excerpt, 'excerpt', 500);
  if (has('body')) patch.body = optionalStr(body.body, 'body', 50000);
  if (has('cover_image')) patch.cover_image = parseImage(body.cover_image);
  if (has('author')) patch.author = optionalStr(body.author, 'author', 120);
  if (has('tags')) patch.tags = parseTags(body.tags);
  if (has('status')) {
    const status = str(body.status).toLowerCase();
    if (!STORY_STATUSES.includes(status)) {
      throw badRequest('status must be draft, published or archived.', 'validation_error', { field: 'status' });
    }
    patch.status = status;
  } else if (!existing) {
    patch.status = 'published';
  }
  if (has('is_featured')) patch.is_featured = parseBool(body.is_featured, false);
  if (has('published_at')) {
    patch.published_at = parseIsoDate(str(body.published_at) || null, 'published_at');
  }
  if (has('sort_order')) patch.sort_order = parseInteger(body.sort_order, 'sort_order', { min: 0 });

  const nextStatus = (patch.status as string | undefined) ?? existing?.status ?? 'published';
  if (nextStatus === 'published' && !('published_at' in patch) && !existing?.published_at) {
    patch.published_at = new Date().toISOString();
  }
  return patch;
}

async function nextSortOrder(sb: SupabaseClient): Promise<number> {
  const { data: last } = await sb
    .from('stories')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle();
  return Number(last?.sort_order ?? -1) + 1;
}

async function loadPublishedStory(sb: SupabaseClient, idOrSlug: string): Promise<any> {
  const column = isUuid(idOrSlug) ? 'id' : 'slug';
  const { data, error } = await sb
    .from('stories')
    .select('*')
    .eq(column, idOrSlug)
    .eq('status', 'published')
    .maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Story not found.');
  return data;
}

async function loadStoryForAdmin(sb: SupabaseClient, id: string): Promise<any> {
  if (!isUuid(id)) throw notFound('Story not found.');
  const { data, error } = await sb.from('stories').select('*').eq('id', id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Story not found.');
  return data;
}

// GET /stories — published posts, featured first, then newest
async function listStories(c: Ctx): Promise<Response> {
  const { limit, offset } = pagination(c.url, 20, 100);
  let query = c.sb
    .from('stories')
    .select('*', { count: 'exact' })
    .eq('status', 'published')
    .order('is_featured', { ascending: false })
    .order('published_at', { ascending: false, nullsFirst: false })
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  const tag = sanitizeSearch(c.url.searchParams.get('tag'));
  if (tag) query = query.contains('tags', [tag]);
  if (parseBool(c.url.searchParams.get('featured'), false)) query = query.eq('is_featured', true);

  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  const rows = data ?? [];
  return json({ stories: rows.map(storyOut), total: count ?? rows.length, limit, offset }, 200, c.req);
}

// GET /stories/:id — by uuid or slug (published only)
async function getStory(c: Ctx): Promise<Response> {
  const row = await loadPublishedStory(c.sb, c.params.id);
  return json({ story: storyOut(row) }, 200, c.req);
}

// GET /admin/stories — all states with optional filters
async function adminListStories(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { limit, offset } = pagination(c.url, 50, 200);
  let query = c.sb.from('stories').select('*', { count: 'exact' }).order('sort_order', { ascending: true }).order('created_at', { ascending: false });

  const status = str(c.url.searchParams.get('status')).toLowerCase();
  if (status) query = query.eq('status', status);
  const q = sanitizeSearch(c.url.searchParams.get('q'));
  if (q) query = query.or(`title.ilike.%${q}%,slug.ilike.%${q}%,excerpt.ilike.%${q}%,author.ilike.%${q}%`);

  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  const rows = data ?? [];
  return json({ stories: rows.map(storyOut), total: count ?? rows.length, limit, offset }, 200, c.req);
}

async function adminGetStory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const row = await loadStoryForAdmin(c.sb, c.params.id);
  return json({ story: storyOut(row) }, 200, c.req);
}

async function createStory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const body = await c.body();
  const patch = parseStoryFields(body);
  if (body.sort_order === undefined) patch.sort_order = await nextSortOrder(c.sb);
  const { data, error } = await c.sb.from('stories').insert(patch).select('*').single();
  if (error) throw translateDbError(error);
  return json({ story: storyOut(data) }, 201, c.req);
}

async function updateStory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const existing = await loadStoryForAdmin(c.sb, c.params.id);
  const body = await c.body();
  if (body.id !== undefined && body.id !== existing.id) {
    throw badRequest('Story id cannot be changed.', 'id_immutable');
  }
  const patch = parseStoryFields(body, existing);
  if (Object.keys(patch).length === 0) return json({ story: storyOut(existing) }, 200, c.req);
  const { data, error } = await c.sb
    .from('stories')
    .update(patch)
    .eq('id', existing.id)
    .select('*')
    .single();
  if (error) throw translateDbError(error);
  return json({ story: storyOut(data) }, 200, c.req);
}

async function deleteStory(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const existing = await loadStoryForAdmin(c.sb, c.params.id);
  const { error } = await c.sb.from('stories').delete().eq('id', existing.id);
  if (error) throw translateDbError(error);
  return json({ ok: true, deleted: existing.id }, 200, c.req);
}
