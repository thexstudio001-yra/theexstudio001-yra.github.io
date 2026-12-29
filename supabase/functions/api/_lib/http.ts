// HTTP helpers: JSON responses, CORS, errors, validation and the mapping from
// Postgres error messages to clean API errors.
import { corsAllowedOrigins } from './env.ts';

export class ApiError extends Error {
  status: number;
  code: string;
  details?: unknown;
  headers?: Record<string, string>;

  constructor(status: number, message: string, code = 'error', details?: unknown, headers?: Record<string, string>) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
    this.headers = headers;
  }
}

export const badRequest = (message: string, code = 'bad_request', details?: unknown) =>
  new ApiError(400, message, code, details);
export const unauthorized = (message = 'Please sign in to continue.') => new ApiError(401, message, 'unauthorized');
export const forbidden = (message = 'You do not have permission to do that.') => new ApiError(403, message, 'forbidden');
export const notFound = (message = 'Not found.') => new ApiError(404, message, 'not_found');
export const conflict = (message: string, code = 'conflict', details?: unknown) =>
  new ApiError(409, message, code, details);

export function corsHeaders(req: Request): Headers {
  const headers = new Headers();
  const allowed = corsAllowedOrigins();
  const origin = req.headers.get('origin');
  if (allowed.includes('*')) {
    headers.set('Access-Control-Allow-Origin', '*');
  } else if (origin && allowed.includes(origin)) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Access-Control-Allow-Credentials', 'true');
    headers.set('Vary', 'Origin');
  }
  headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  headers.set('Access-Control-Allow-Headers', 'authorization, x-client-info, apikey, content-type, cf-turnstile-response, x-turnstile-token');
  headers.set('Access-Control-Max-Age', '86400');
  return headers;
}

export function preflight(req: Request): Response {
  return new Response(null, { status: 204, headers: corsHeaders(req) });
}

export function json(
  data: unknown,
  status = 200,
  req?: Request,
  extraHeaders?: Record<string, string>,
): Response {
  const headers = req ? corsHeaders(req) : new Headers();
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  if (extraHeaders) {
    for (const [key, value] of Object.entries(extraHeaders)) {
      if (value === undefined || value === null) headers.delete(key);
      else headers.set(key, value);
    }
  }
  return new Response(JSON.stringify(data ?? null), { status, headers });
}

export function errorResponse(err: unknown, req: Request): Response {
  if (err instanceof ApiError) {
    const body: Record<string, unknown> = { error: err.message, code: err.code };
    if (err.details !== undefined) body.details = err.details;
    return json(body, err.status, req, err.headers);
  }
  console.error('Unhandled error:', err);
  return json({ error: 'Something went wrong on our side. Please try again.', code: 'internal_error' }, 500, req);
}

export async function readTextBody(req: Request, maxBytes = 1_000_000): Promise<string> {
  const text = await req.text();
  if (new TextEncoder().encode(text).length > maxBytes) {
    throw new ApiError(413, 'Request body is too large.', 'payload_too_large');
  }
  return text;
}

export async function parseJsonBody(req: Request, maxBytes = 1_000_000): Promise<any> {
  const text = await readTextBody(req, maxBytes);
  if (!text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw badRequest('Request body must be valid JSON.', 'invalid_json');
  }
}

export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function appendNote(existing: unknown, line: unknown, max = 1500): string {
  const add = String(line ?? '').trim();
  if (!add) return String(existing ?? '');
  const base = String(existing ?? '').trim();
  const joined = base ? `${base}\n${add}` : add;
  return joined.length > max ? joined.slice(joined.length - max) : joined;
}

export function money(value: unknown): string {
  const n = Number(value ?? 0);
  if (!Number.isFinite(n)) return '₹0';
  return '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

// Map errors raised by the SQL functions / PostgREST to API responses.
export function translateDbError(error: { message?: string; code?: string } | null | undefined): ApiError {
  const raw = String(error?.message ?? '');
  const firstLine = raw.replace(/^ERROR:\s*/i, '').split('\n')[0].trim() || 'Database error';
  const sep = firstLine.indexOf(':');
  const prefix = sep === -1 ? firstLine : firstLine.slice(0, sep);
  const tail = sep === -1 ? '' : firstLine.slice(sep + 1).trim();

  switch (prefix) {
    case 'invalid_payload':
      return badRequest(tail || 'Invalid payload.', 'invalid_payload');
    case 'empty_order':
      return badRequest('Your bag is empty.', 'empty_order');
    case 'too_many_items':
      return badRequest('Too many items in one order.', 'too_many_items');
    case 'invalid_item':
    case 'invalid_qty':
      return badRequest('One of the items in your bag is invalid.', 'invalid_item');
    case 'invalid_customer':
      return badRequest(tail || 'Please check your delivery details.', 'invalid_customer');
    case 'invalid_payment_method':
      return badRequest('Please choose a valid payment method.', 'invalid_payment_method');
    case 'payment_method_unavailable':
      return badRequest(tail || 'That payment method is not available.', 'payment_method_unavailable');
    case 'product_not_found':
      return badRequest('One of the pieces in your bag is no longer available.', 'product_not_found');
    case 'price_on_request':
      return badRequest(`"${tail}" is available on request. Please contact the store to order it.`, 'price_on_request');
    case 'variant_required':
      return badRequest(`Please choose a variant for "${tail}".`, 'variant_required');
    case 'invalid_variant':
      return badRequest('The selected variant is not available for this piece.', 'invalid_variant');
    case 'insufficient_stock': {
      const parts = tail.split(':');
      const left = parts[parts.length - 1];
      const variant = parts.length >= 3 ? parts.slice(1, -1).join(':') : '';
      return conflict(
        `Not enough stock${variant ? ` for "${variant}"` : ''}; only ${left} left.`,
        'insufficient_stock',
        { available: Number(left), variant },
      );
    }
    case 'coupon_invalid':
      return badRequest(tail || 'This coupon cannot be used.', 'coupon_invalid');
    case 'invalid_status':
      return badRequest('Unknown order status.', 'invalid_status');
    case 'invalid_transition':
      return conflict(tail || 'That status change is not allowed.', 'invalid_transition');
    case 'order_not_found':
      return notFound('Order not found.');
    case 'invalid_group':
      return badRequest(tail || 'Invalid grouping.', 'invalid_group');
    default:
      break;
  }

  switch (error?.code) {
    case '23505':
      return conflict('That already exists.', 'duplicate');
    case '23503':
      return badRequest('A related record is missing or still in use.', 'foreign_key');
    case '23514':
      return badRequest('One of the values is not allowed.', 'check_violation');
    case '22P02':
      return badRequest('One of the values has an invalid format.', 'invalid_input');
    case '23502':
      return badRequest('A required value is missing.', 'not_null');
    default:
      return new ApiError(500, 'Something went wrong on our side. Please try again.', 'internal_error');
  }
}
