// Abuse resistance helpers: atomic per-window rate limiting backed by the
// hit_rate_limit SQL function, client IP extraction and Cloudflare Turnstile
// verification. Turnstile is only enforced when TURNSTILE_SECRET_KEY is set,
// so local development and staged rollouts keep working without keys.
import type { Ctx } from './router.ts';
import { env } from './env.ts';
import { ApiError, badRequest } from './http.ts';

export interface RateLimitRule {
  bucket: string;
  key: string;
  limit: number;
  windowSeconds: number;
}

export async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function randomToken(bytes = 32): string {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return Array.from(buf)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/** Best-effort client IP from the standard proxy headers (hashed before storage). */
export function clientIp(req: Request): string {
  const direct = req.headers.get('cf-connecting-ip') || req.headers.get('true-client-ip') || req.headers.get('x-real-ip');
  if (direct && direct.trim()) return direct.trim().slice(0, 80);
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first.slice(0, 80);
  }
  return 'unknown';
}

function retryLabel(seconds: number): string {
  if (seconds < 60) return `${seconds} second${seconds === 1 ? '' : 's'}`;
  const minutes = Math.ceil(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'}`;
  const hours = Math.ceil(minutes / 60);
  return `${hours} hour${hours === 1 ? '' : 's'}`;
}

/**
 * Applies every rule in order and throws a 429 (with Retry-After) as soon as
 * one limit is exceeded. Keys are SHA-256 hashed so raw IPs/emails/phones are
 * never stored in public.rate_limits. Fails closed (503) if the limiter is
 * unreachable so a database hiccup cannot be used to bypass throttling.
 */
export async function enforceRateLimits(c: Ctx, rules: RateLimitRule[]): Promise<void> {
  for (const rule of rules) {
    const keyHash = await sha256Hex(rule.key);
    const { data, error } = await c.sb.rpc('hit_rate_limit', {
      p_bucket: rule.bucket,
      p_key: keyHash,
      p_limit: rule.limit,
      p_window_seconds: rule.windowSeconds,
    });
    if (error) {
      console.error('hit_rate_limit failed:', error.message);
      throw new ApiError(503, 'Request protection is temporarily unavailable. Please try again shortly.', 'rate_limit_unavailable');
    }
    const result = (data ?? {}) as { allowed?: boolean; retry_after?: number; reset_at?: string; remaining?: number };
    if (result.allowed !== true) {
      const retryAfter = Math.max(1, Math.ceil(Number(result.retry_after ?? rule.windowSeconds)));
      throw new ApiError(
        429,
        `Too many requests. Please try again in ${retryLabel(retryAfter)}.`,
        'rate_limited',
        { retry_after: retryAfter, reset_at: result.reset_at ?? null },
        { 'Retry-After': String(retryAfter) },
      );
    }
  }
}

export function turnstileConfigured(): boolean {
  return !!env('TURNSTILE_SECRET_KEY');
}

function turnstileTokenFrom(c: Ctx, body: Record<string, unknown> | null | undefined): string {
  const fromBody = body?.turnstile_token ?? body?.['cf-turnstile-response'] ?? body?.turnstileToken;
  if (typeof fromBody === 'string' && fromBody.trim()) return fromBody.trim();
  const fromHeader = c.req.headers.get('cf-turnstile-response') || c.req.headers.get('x-turnstile-token');
  return (fromHeader || '').trim();
}

/**
 * Verifies a Cloudflare Turnstile token when TURNSTILE_SECRET_KEY is set.
 * When no secret is configured, the check is skipped (no-op).
 */
export async function verifyHuman(c: Ctx, body: Record<string, unknown> | null | undefined, action?: string): Promise<void> {
  const secret = env('TURNSTILE_SECRET_KEY');
  if (!secret) return;

  const token = turnstileTokenFrom(c, body);
  if (!token) {
    throw badRequest('Please complete the human verification check and try again.', 'human_verification_required', {
      field: 'turnstile_token',
    });
  }

  const params = new URLSearchParams();
  params.set('secret', secret);
  params.set('response', token.slice(0, 4096));
  const ip = clientIp(c.req);
  if (ip !== 'unknown') params.set('remoteip', ip);

  let payload: any = null;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
      signal: AbortSignal.timeout(8000),
    });
    payload = await res.json().catch(() => null);
    if (!res.ok) {
      console.error('Turnstile siteverify HTTP error:', res.status);
      throw new ApiError(503, 'Could not verify the human check right now. Please try again shortly.', 'turnstile_unavailable');
    }
  } catch (err) {
    if (err instanceof ApiError) throw err;
    console.error('Turnstile siteverify failed:', err instanceof Error ? err.message : err);
    throw new ApiError(503, 'Could not verify the human check right now. Please try again shortly.', 'turnstile_unavailable');
  }

  if (!payload || payload.success !== true) {
    throw badRequest('Human verification failed. Please try again.', 'human_verification_failed', { field: 'turnstile_token' });
  }
  if (action && payload.action !== action && payload.metadata?.result_with_testing_key !== true) {
    throw badRequest('Human verification failed. Please refresh the page and try again.', 'human_verification_failed', {
      field: 'turnstile_token',
    });
  }
}
