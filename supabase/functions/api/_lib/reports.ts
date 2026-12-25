// Admin reports: overview KPIs, sales series, top products and low stock.
// All aggregation happens in PostgreSQL (report_* functions).
import type { Ctx, Router } from './router.ts';
import { badRequest, json, translateDbError } from './http.ts';
import { requireAdmin } from './supabase.ts';
import { parseInteger, parseIsoDate, str } from './validation.ts';

export function registerReportRoutes(router: Router): void {
  router.get('/reports/overview', overview);
  router.get('/reports/sales', sales);
  router.get('/reports/top-products', topProducts);
  router.get('/reports/low-stock', lowStock);
}

function range(url: URL): { from: string | null; to: string | null } {
  return {
    from: parseIsoDate(url.searchParams.get('from'), 'from', false),
    to: parseIsoDate(url.searchParams.get('to'), 'to', true),
  };
}

async function overview(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { from, to } = range(c.url);
  const { data, error } = await c.sb.rpc('report_overview', { p_from: from, p_to: to });
  if (error) throw translateDbError(error);
  return json(data ?? {}, 200, c.req);
}

async function sales(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { from, to } = range(c.url);
  const group = (str(c.url.searchParams.get('group')) || 'day').toLowerCase();
  if (!['day', 'week', 'month'].includes(group)) {
    throw badRequest('group must be day, week or month.', 'validation_error', { field: 'group' });
  }
  const { data, error } = await c.sb.rpc('report_sales', { p_from: from, p_to: to, p_group: group });
  if (error) throw translateDbError(error);
  return json(data ?? {}, 200, c.req);
}

async function topProducts(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { from, to } = range(c.url);
  const rawLimit = c.url.searchParams.get('limit');
  const limit = rawLimit === null || rawLimit === '' ? 10 : parseInteger(rawLimit, 'limit', { min: 1, max: 100 });
  const { data, error } = await c.sb.rpc('report_top_products', { p_from: from, p_to: to, p_limit: limit });
  if (error) throw translateDbError(error);
  return json({ range: { from, to }, limit, products: data ?? [] }, 200, c.req);
}

async function lowStock(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const rawThreshold = c.url.searchParams.get('threshold');
  let threshold: number | null = null;
  if (rawThreshold !== null && rawThreshold !== '') {
    threshold = parseInteger(rawThreshold, 'threshold', { min: 0, max: 100000 });
  }
  const { data, error } = await c.sb.rpc('report_low_stock', { p_threshold: threshold });
  if (error) throw translateDbError(error);
  return json({ threshold, items: data ?? [] }, 200, c.req);
}
