// Kashmir Emporium API gateway — Supabase Edge Function entry point.
// Served at /functions/v1/api (Supabase) or behind a custom domain /api;
// all routes in _lib/* are relative to that prefix.
import { errorResponse, json, notFound, parseJsonBody, preflight, readTextBody } from './_lib/http.ts';
import { Router, type Ctx } from './_lib/router.ts';
import { resolveAuth, serviceClient } from './_lib/supabase.ts';

import { registerAccountRoutes } from './_lib/account.ts';
import { registerAdminRoutes } from './_lib/admin.ts';
import { registerAuthRoutes } from './_lib/auth.ts';
import { registerCartRoutes } from './_lib/carts.ts';
import { registerCatalogRoutes } from './_lib/catalog.ts';
import { registerContactRoutes } from './_lib/contact.ts';
import { registerCouponRoutes } from './_lib/coupons.ts';
import { registerCreditRoutes } from './_lib/credits.ts';
import { registerInventoryRoutes } from './_lib/inventory.ts';
import { registerJobRoutes } from './_lib/jobs.ts';
import { registerNotificationRoutes } from './_lib/notifications.ts';
import { registerOrderRoutes } from './_lib/orders.ts';
import { registerPageRoutes } from './_lib/pages.ts';
import { registerPaymentRoutes } from './_lib/payments.ts';
import { registerProductRoutes } from './_lib/products.ts';
import { registerRefundRoutes } from './_lib/refunds.ts';
import { registerRepairRequestRoutes } from './_lib/repair-requests.ts';
import { registerReportRoutes } from './_lib/reports.ts';
import { registerReturnRoutes } from './_lib/returns.ts';
import { registerReviewRoutes } from './_lib/reviews.ts';
import { registerSettingsRoutes } from './_lib/settings.ts';
import { registerShipmentRoutes } from './_lib/shipments.ts';
import { registerShowroomRoutes } from './_lib/showrooms.ts';
import { registerStoryRoutes } from './_lib/stories.ts';
import { registerSystemRoutes } from './_lib/system.ts';

const router = new Router();

// Storefront + compatibility routes
registerProductRoutes(router);
registerCatalogRoutes(router);
registerSettingsRoutes(router);
registerShowroomRoutes(router);
registerStoryRoutes(router);

// Accounts
registerAuthRoutes(router);
registerAdminRoutes(router);
registerAccountRoutes(router);

// Commerce
registerCouponRoutes(router);
registerInventoryRoutes(router);
registerOrderRoutes(router);
registerCartRoutes(router);
registerPaymentRoutes(router);
registerRefundRoutes(router);
registerShipmentRoutes(router);
registerReturnRoutes(router);
registerReviewRoutes(router);
registerPageRoutes(router);
registerCreditRoutes(router);
registerRepairRequestRoutes(router);

// Communication + reporting
registerContactRoutes(router);
registerNotificationRoutes(router);
registerReportRoutes(router);

// Admin API management
registerSystemRoutes(router);

// Scheduled maintenance (cron / service-role only)
registerJobRoutes(router);

router.get('/health', (c: Ctx) =>
  json(
    {
      ok: true,
      service: 'kashmir-emporium-api',
      time: new Date().toISOString(),
      timestamp: Date.now(),
    },
    200,
    c.req,
  ),
);

router.get('/', (c: Ctx) =>
  json(
    {
      name: 'Kashmir Emporium API',
      ok: true,
      health: '/health',
      docs: 'See README.md in the repository for the endpoint reference.',
    },
    200,
    c.req,
  ),
);

/** Strip the Supabase function prefix (/functions/v1/api) or a mounted /api prefix. */
function routePath(pathname: string): string {
  let path = pathname;
  const marker = '/functions/v1/api';
  const markerIndex = path.indexOf(marker);
  if (markerIndex !== -1) path = path.slice(markerIndex + marker.length);
  else if (path === '/api' || path.startsWith('/api/')) path = path.slice(4);
  path = path.replace(/\/{2,}/g, '/');
  if (path.length > 1) path = path.replace(/\/+$/, '');
  return path || '/';
}

async function dispatch(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return preflight(req);
  const url = new URL(req.url);
  const path = routePath(url.pathname);
  const match = router.match(req.method, path);
  if (!match) {
    return errorResponse(notFound(`No API route for ${req.method} /${path.replace(/^\//, '')}.`), req);
  }

  const sb = serviceClient();
  const authPromise = resolveAuth(req, sb);
  // Some routes never call c.auth(); mark the rejection handled so a profile
  // load failure there cannot surface as an unhandled rejection.
  authPromise.catch(() => undefined);
  let bodyPromise: Promise<any> | null = null;
  let rawPromise: Promise<string> | null = null;

  const ctx: Ctx = {
    req,
    url,
    params: match.params,
    sb,
    auth: () => authPromise,
    body: () => {
      if (!bodyPromise) bodyPromise = parseJsonBody(req, 2_000_000);
      return bodyPromise;
    },
    rawBody: (maxBytes = 1_000_000) => {
      if (!rawPromise) rawPromise = readTextBody(req, maxBytes);
      return rawPromise;
    },
  };
  return await match.handler(ctx);
}

Deno.serve(async (req: Request): Promise<Response> => {
  try {
    return await dispatch(req);
  } catch (err) {
    return errorResponse(err, req);
  }
});
