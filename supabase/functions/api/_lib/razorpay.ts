// Razorpay integration: order creation (REST) and HMAC signature checks for
// checkout verification and webhooks. MOCK_PAYMENTS=true enables a local test
// flow that marks orders paid without contacting Razorpay.
import { env, envFlag } from './env.ts';
import { ApiError } from './http.ts';

export function razorpayKeys(): { keyId: string; keySecret: string } {
  return { keyId: env('RAZORPAY_KEY_ID'), keySecret: env('RAZORPAY_KEY_SECRET') };
}

export function mockPaymentsEnabled(): boolean {
  return envFlag('MOCK_PAYMENTS');
}

export function razorpayConfigured(): boolean {
  const { keyId, keySecret } = razorpayKeys();
  return Boolean(keyId) && Boolean(keySecret);
}

/**
 * Mock payments are only allowed when MOCK_PAYMENTS is on AND no real
 * Razorpay keys are configured — a production project with keys can never
 * take the mock path, even if the flag is left set.
 */
export function mockPaymentsAllowed(): boolean {
  return mockPaymentsEnabled() && !razorpayConfigured();
}

/** Razorpay is usable when keys exist or mock mode is on. */
export function razorpayAvailable(): boolean {
  return razorpayConfigured() || mockPaymentsEnabled();
}

function toHex(buffer: ArrayBuffer): string {
  return [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return toHex(sig);
}

export function timingSafeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i += 1) diff |= ab[i] ^ bb[i];
  return diff === 0;
}

/** Verify the checkout signature: HMAC_SHA256(order_id + "|" + payment_id, key_secret). */
export async function verifyPaymentSignature(
  razorpayOrderId: string,
  razorpayPaymentId: string,
  signature: string,
): Promise<boolean> {
  const { keySecret } = razorpayKeys();
  if (!keySecret || !signature) return false;
  const expected = await hmacSha256Hex(keySecret, `${razorpayOrderId}|${razorpayPaymentId}`);
  return timingSafeEqual(expected, signature.trim().toLowerCase());
}

/** Verify the X-Razorpay-Signature header against the raw webhook body. */
export async function verifyWebhookSignature(rawBody: string, signature: string): Promise<boolean> {
  const secret = env('RAZORPAY_WEBHOOK_SECRET');
  if (!secret || !signature) return false;
  const expected = await hmacSha256Hex(secret, rawBody);
  return timingSafeEqual(expected, signature.trim().toLowerCase());
}

export interface RazorpayOrder {
  id: string;
  amount: number;
  currency: string;
  status?: string;
  receipt?: string;
}

export async function createRazorpayOrder(params: {
  amountPaise: number;
  receipt: string;
  notes?: Record<string, string>;
}): Promise<RazorpayOrder> {
  const { keyId, keySecret } = razorpayKeys();
  if (!keyId || !keySecret) {
    throw new ApiError(503, 'Razorpay is not configured.', 'razorpay_unavailable');
  }
  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Basic ' + btoa(`${keyId}:${keySecret}`),
    },
    body: JSON.stringify({
      amount: params.amountPaise,
      currency: 'INR',
      receipt: params.receipt,
      notes: params.notes ?? {},
    }),
  });
  const payload = await res.json().catch(() => null);
  if (!res.ok || !payload?.id) {
    console.error('Razorpay order creation failed:', res.status, JSON.stringify(payload)?.slice(0, 500));
    throw new ApiError(502, 'Could not start the online payment with Razorpay. Please try again.', 'razorpay_error');
  }
  return payload as RazorpayOrder;
}
