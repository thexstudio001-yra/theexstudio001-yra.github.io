// Environment helpers. All values are read at request time so secrets can be
// rotated without redeploying code.
import { ApiError } from './http.ts';

export function env(key: string, fallback = ''): string {
  const raw = Deno.env.get(key);
  if (raw === undefined || raw === null) return fallback;
  return String(raw).trim();
}

export function envFlag(key: string): boolean {
  return ['1', 'true', 'yes', 'on'].includes(env(key).toLowerCase());
}

/** Public site URL (no trailing slash). Required — fails closed when unset. */
export function siteUrl(): string {
  const explicit = env('SITE_URL');
  if (explicit) return explicit.replace(/\/+$/, '');
  const origins = corsAllowedOrigins().filter((o) => o !== '*');
  if (origins.length > 0) return origins[0].replace(/\/+$/, '');
  throw new ApiError(500, 'SITE_URL is not configured on the server.', 'server_misconfigured');
}

export function adminEmails(): string[] {
  return env('ADMIN_EMAILS')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

/** Origins allowed to call the API. Empty (the default) = no cross-origin access. */
export function corsAllowedOrigins(): string[] {
  return env('ALLOWED_ORIGINS')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}
