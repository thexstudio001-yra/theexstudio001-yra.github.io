// Admin API management: reports which integrations are configured (never the
// secrets themselves) and where the webhook lives.
import type { Ctx, Router } from './router.ts';
import { corsAllowedOrigins, env, envFlag } from './env.ts';
import { json } from './http.ts';
import { mockPaymentsAllowed, razorpayAvailable, razorpayConfigured } from './razorpay.ts';
import { requireAdmin } from './supabase.ts';

export function registerSystemRoutes(router: Router): void {
  router.get('/admin/system', systemStatus);
}

async function systemStatus(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const razorpay = razorpayConfigured();
  const mock = mockPaymentsAllowed();
  return json(
    {
      ok: true,
      service: 'kashmir-emporium-api',
      time: new Date().toISOString(),
      integrations: {
        supabase: {
          configured: Boolean(env('SUPABASE_URL') && (env('SUPABASE_SERVICE_ROLE_KEY') || env('SUPABASE_SECRET_KEY'))),
        },
        razorpay: {
          configured: razorpay,
          available: razorpayAvailable(),
          mode: razorpay ? 'live' : mock ? 'mock' : 'disabled',
          webhook_secret_configured: Boolean(env('RAZORPAY_WEBHOOK_SECRET')),
        },
        email: {
          configured: Boolean(env('RESEND_API_KEY') && env('EMAIL_FROM')),
        },
        reviews_auto_approve: envFlag('REVIEWS_AUTO_APPROVE'),
      },
      http: {
        site_url: env('SITE_URL'),
        allowed_origins: corsAllowedOrigins(),
      },
      webhooks: {
        razorpay: 'POST /payments/webhook/razorpay',
      },
    },
    200,
    c.req,
  );
}
