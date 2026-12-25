// Tiny regex router with typed handlers. Routes are declared as
// router.get('/products/:id', handler) and receive a request context.
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import type { AuthInfo } from './supabase.ts';

export interface Ctx {
  req: Request;
  url: URL;
  params: Record<string, string>;
  /** Service-role Supabase client. */
  sb: SupabaseClient;
  /** Resolves the caller from the Authorization header (cached per request). */
  auth: () => Promise<AuthInfo>;
  /** Parses and caches the JSON request body. */
  body: () => Promise<any>;
  /** Raw request body text (needed for webhook signatures). */
  rawBody: (maxBytes?: number) => Promise<string>;
}

export type Handler = (c: Ctx) => Promise<Response> | Response;

interface Route {
  method: string;
  regex: RegExp;
  keys: string[];
  handler: Handler;
}

export class Router {
  private routes: Route[] = [];

  add(method: string, pattern: string, handler: Handler): void {
    const keys: string[] = [];
    const clean = pattern.replace(/\/+$/, '') || '/';
    let source: string;
    if (clean === '/') {
      source = '^/$';
    } else {
      source =
        '^' +
        clean
          .split('/')
          .map((part) => {
            if (part.startsWith(':')) {
              keys.push(part.slice(1));
              return '([^/]+)';
            }
            return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          })
          .join('/') +
        '$';
    }
    this.routes.push({ method: method.toUpperCase(), regex: new RegExp(source), keys, handler });
  }

  get(pattern: string, handler: Handler): void {
    this.add('GET', pattern, handler);
  }
  post(pattern: string, handler: Handler): void {
    this.add('POST', pattern, handler);
  }
  put(pattern: string, handler: Handler): void {
    this.add('PUT', pattern, handler);
  }
  patch(pattern: string, handler: Handler): void {
    this.add('PATCH', pattern, handler);
  }
  delete(pattern: string, handler: Handler): void {
    this.add('DELETE', pattern, handler);
  }

  match(method: string, path: string): { handler: Handler; params: Record<string, string> } | null {
    const upper = method.toUpperCase();
    for (const route of this.routes) {
      if (route.method !== upper) continue;
      const m = route.regex.exec(path);
      if (!m) continue;
      const params: Record<string, string> = {};
      route.keys.forEach((key, index) => {
        const raw = m[index + 1] ?? '';
        try {
          params[key] = decodeURIComponent(raw);
        } catch {
          params[key] = raw;
        }
      });
      return { handler: route.handler, params };
    }
    return null;
  }
}
