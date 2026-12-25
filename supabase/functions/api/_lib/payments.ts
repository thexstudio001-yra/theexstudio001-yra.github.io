// Payments: Razorpay order creation + signature verification + webhook for
// the online methods (UPI, card, online payment), bank transfer proof
// submission, cash on delivery (paid at the door) and admin verification /
// refunds.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { env } from './env.ts';
import {
  sendPaymentProofAdminEmail,
  sendPaymentProofReceivedEmail,
  sendPaymentReceivedEmail,
  sendPaymentRefundedEmail,
} from './email.ts';
import {
  appendNote,
  ApiError,
  badRequest,
  conflict,
  json,
  money,
  notFound,
  translateDbError,
} from './http.ts';
import {
  assertCanViewOrder,
  fetchOrder,
  fetchPrimaryPayment,
  getPaymentMethods,
  getStoreSettings,
  publicOrder,
  publicPayment,
} from './order-common.ts';
import { recordRefund } from './refunds.ts';
import {
  createRazorpayOrder,
  mockPaymentsAllowed,
  razorpayAvailable,
  razorpayConfigured,
  razorpayKeys,
  verifyPaymentSignature,
  verifyWebhookSignature,
} from './razorpay.ts';
import { requireAdmin } from './supabase.ts';
import type { OrderRow, PaymentRow } from './types.ts';
import { optionalStr, pagination, parseNumber, str } from './validation.ts';

export function registerPaymentRoutes(router: Router): void {
  router.post('/orders/:id/payment/razorpay', startRazorpayRoute);
  router.post('/orders/:id/payment/verify', verifyRazorpayRoute);
  router.post('/orders/:id/payment-proof', submitPaymentProof);
  router.post('/payments/webhook/razorpay', razorpayWebhook);

  router.get('/payments', listPayments);
  router.get('/payments/:id', getPayment);
  router.post('/payments/:id/verify', adminVerifyPayment);
  router.post('/payments/:id/fail', adminFailPayment);
  router.post('/payments/:id/refund', adminRefundPayment);
}

export interface RazorpayCheckout {
  key_id: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  method: 'upi' | 'card' | 'razorpay';
  mock: boolean;
}

export const ONLINE_PAYMENT_METHODS = ['upi', 'card', 'razorpay'] as const;
export type OnlinePaymentMethod = (typeof ONLINE_PAYMENT_METHODS)[number];

export function isOnlinePaymentMethod(value: unknown): value is OnlinePaymentMethod {
  return typeof value === 'string' && (ONLINE_PAYMENT_METHODS as readonly string[]).includes(value);
}

/**
 * Create (or reuse) a Razorpay order for an existing online order and return
 * the parameters the frontend needs for Razorpay Checkout. UPI and card orders
 * narrow the checkout to that instrument (method: 'upi' | 'card'); 'razorpay'
 * opens the full checkout. MOCK_PAYMENTS=true without keys enables the local
 * test flow.
 */
export async function startRazorpayPayment(
  sb: SupabaseClient,
  order: OrderRow,
  payment: PaymentRow,
): Promise<RazorpayCheckout> {
  if (order.status === 'cancelled') throw conflict('This order has been cancelled.', 'order_cancelled');
  if (!isOnlinePaymentMethod(order.payment_method) || payment.provider !== 'razorpay') {
    throw badRequest('This order is not set up for online payment.', 'invalid_payment_method');
  }
  if (['captured', 'verified', 'refunded', 'partially_refunded'].includes(payment.status) || order.payment_status === 'paid') {
    throw conflict('This payment is already complete.', 'already_paid');
  }
  const method = order.payment_method;
  const cfg = await getPaymentMethods(sb);
  const methodCfg = method === 'upi' ? cfg.upi : method === 'card' ? cfg.card : cfg.razorpay;
  if (!methodCfg.enabled || !razorpayAvailable()) {
    throw badRequest(
      methodCfg.message || 'Online payment is not available right now. Please choose another payment method.',
      'payment_method_unavailable',
    );
  }
  const amountPaise = Math.round(Number(order.total) * 100);
  if (amountPaise <= 0) throw badRequest('This order has nothing left to pay.', 'invalid_amount');
  const store = await getStoreSettings(sb);
  const base = {
    amount: amountPaise,
    currency: 'INR',
    name: store.name || 'Kashmir Emporium',
    description: `Order ${order.order_no}`,
    method,
  };

  if (mockPaymentsAllowed()) {
    const mockOrderId = `mock_order_${order.id.replace(/-/g, '')}`;
    const { error } = await sb
      .from('payments')
      .update({ status: 'created', razorpay_order_id: mockOrderId })
      .eq('id', payment.id);
    if (error) throw translateDbError(error);
    return { key_id: 'rzp_test_mock', order_id: mockOrderId, ...base, mock: true };
  }
  if (!razorpayConfigured()) {
    throw badRequest(
      methodCfg.message || 'Online payment is not available right now. Please choose another payment method.',
      'payment_method_unavailable',
    );
  }

  if (payment.razorpay_order_id && payment.status === 'created') {
    return { key_id: razorpayKeys().keyId, order_id: payment.razorpay_order_id, ...base, mock: false };
  }

  const rzp = await createRazorpayOrder({
    amountPaise,
    receipt: order.order_no,
    notes: { order_id: order.id, order_no: order.order_no, method },
  });
  const { error } = await sb
    .from('payments')
    .update({ status: 'created', razorpay_order_id: rzp.id, raw: rzp as unknown as Record<string, unknown> })
    .eq('id', payment.id);
  if (error) throw translateDbError(error);
  return { key_id: razorpayKeys().keyId, order_id: rzp.id, ...base, currency: rzp.currency || 'INR', mock: false };
}

// ---------------------------------------------------------------------------
// POST /orders/:id/payment/razorpay — start or resume Razorpay checkout
// ---------------------------------------------------------------------------
async function startRazorpayRoute(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const body = await c.body();
  const order = await fetchOrder(c.sb, c.params.id);
  assertCanViewOrder(order, auth, str(body.email ?? c.url.searchParams.get('email')));
  const payment = await fetchPrimaryPayment(c.sb, order.id);
  const checkout = await startRazorpayPayment(c.sb, order, payment);
  return json({ razorpay: checkout }, 200, c.req);
}

// ---------------------------------------------------------------------------
// POST /orders/:id/payment/verify — checkout callback verification.
// The caller must prove the payment with Razorpay's signature (or mock mode),
// the payment must belong to this order, and the capture is atomic so a
// replay can never resurrect a refunded payment.
// ---------------------------------------------------------------------------
async function verifyRazorpayRoute(c: Ctx): Promise<Response> {
  const body = await c.body();
  const rzpOrderId = str(body.razorpay_order_id ?? body.razorpayOrderId ?? body.order_id);
  const rzpPaymentId = str(body.razorpay_payment_id ?? body.razorpayPaymentId ?? body.payment_id);
  const signature = str(body.razorpay_signature ?? body.razorpaySignature ?? body.signature);
  if (!rzpOrderId || !rzpPaymentId) {
    throw badRequest('razorpay_order_id and razorpay_payment_id are required.', 'validation_error');
  }

  const { data: found, error: findError } = await c.sb
    .from('payments')
    .select('*')
    .eq('razorpay_order_id', rzpOrderId)
    .maybeSingle();
  if (findError) throw translateDbError(findError);
  if (!found) throw notFound('Payment not found for that Razorpay order.');
  const payment = found as PaymentRow;
  // A captured payment may only ever verify the order it was created for.
  if (payment.order_id !== c.params.id) {
    throw notFound('Payment not found for that Razorpay order.');
  }
  const order = await fetchOrder(c.sb, payment.order_id);

  const isMock =
    mockPaymentsAllowed() && rzpOrderId.startsWith('mock_order_') && rzpPaymentId.startsWith('mock_');
  if (!isMock) {
    const valid = await verifyPaymentSignature(rzpOrderId, rzpPaymentId, signature);
    if (!valid) throw badRequest('Payment signature verification failed.', 'invalid_signature');
  }

  if (order.status === 'cancelled') throw conflict('This order has been cancelled.', 'order_cancelled');
  if (
    ['refunded', 'partially_refunded'].includes(payment.status) ||
    ['refunded', 'partially_refunded'].includes(order.payment_status)
  ) {
    // Never let a replayed verify flip a refunded payment back to paid.
    throw conflict('This payment has already been refunded.', 'payment_refunded');
  }
  if (['captured', 'verified'].includes(payment.status) || order.payment_status === 'paid') {
    return json(
      { ok: true, already: true, order: publicOrder(order), payment: publicPayment(payment) },
      200,
      c.req,
    );
  }
  const expectedPaise = Math.round(Number(order.total) * 100);
  const paidPaise = Math.round(Number(payment.amount) * 100);
  if (expectedPaise !== paidPaise) {
    throw conflict('The payment amount does not match this order.', 'amount_mismatch');
  }

  const { data: updPay, error: payError } = await c.sb
    .from('payments')
    .update({
      status: 'captured',
      razorpay_payment_id: rzpPaymentId,
      razorpay_signature: signature || (isMock ? 'mock_signature' : null),
      notes: appendNote(payment.notes, isMock ? 'Captured in mock payment mode.' : 'Signature verified; payment captured.'),
    })
    .eq('id', payment.id)
    .in('status', ['pending', 'created', 'authorized', 'pending_verification', 'failed'])
    .select('*')
    .maybeSingle();
  if (payError) throw translateDbError(payError);
  if (!updPay) {
    // A concurrent request already captured (or finalised) this payment.
    const { data: freshPay } = await c.sb.from('payments').select('*').eq('id', payment.id).maybeSingle();
    return json(
      {
        ok: true,
        already: true,
        order: publicOrder(order),
        payment: publicPayment((freshPay as PaymentRow | null) ?? payment),
      },
      200,
      c.req,
    );
  }

  const { data: updOrder, error: orderError } = await c.sb
    .from('orders')
    .update({ payment_status: 'paid', status: order.status === 'placed' ? 'confirmed' : order.status })
    .eq('id', order.id)
    .in('payment_status', ['pending', 'pending_verification', 'failed'])
    .select('*')
    .maybeSingle();
  if (orderError) throw translateDbError(orderError);
  const finalOrder = (updOrder as OrderRow | null) ?? order;
  if (updOrder) await sendPaymentReceivedEmail(c.sb, finalOrder);

  return json({ ok: true, order: publicOrder(finalOrder), payment: publicPayment(updPay as PaymentRow) }, 200, c.req);
}

// ---------------------------------------------------------------------------
// POST /payments/webhook/razorpay — server-to-server events
// ---------------------------------------------------------------------------
async function razorpayWebhook(c: Ctx): Promise<Response> {
  if (!env('RAZORPAY_WEBHOOK_SECRET')) {
    throw new ApiError(503, 'Razorpay webhook secret is not configured.', 'webhook_unconfigured');
  }
  const raw = await c.rawBody(1_000_000);
  const signature = c.req.headers.get('x-razorpay-signature') || c.req.headers.get('X-Razorpay-Signature') || '';
  const valid = await verifyWebhookSignature(raw, signature);
  if (!valid) throw new ApiError(400, 'Invalid webhook signature.', 'invalid_signature');

  let payload: any;
  try {
    payload = JSON.parse(raw);
  } catch {
    throw badRequest('Webhook body must be valid JSON.', 'invalid_json');
  }
  const event = str(payload?.event);
  const pEntity = payload?.payload?.payment?.entity;
  const oEntity = payload?.payload?.order?.entity;
  const rEntity = payload?.payload?.refund?.entity;
  const result: Record<string, unknown> = { ok: true, event };

  if (event === 'payment.captured' || event === 'order.paid') {
    const rzpOrderId = str(pEntity?.order_id || oEntity?.id);
    const rzpPaymentId = str(pEntity?.id);
    if (rzpOrderId) {
      const { data: found } = await c.sb.from('payments').select('*').eq('razorpay_order_id', rzpOrderId).maybeSingle();
      const payment = found as PaymentRow | null;
      if (!payment) {
        result.ignored = 'payment_not_found';
      } else if (['captured', 'verified', 'refunded', 'partially_refunded'].includes(payment.status)) {
        result.ignored = 'already_processed';
      } else {
        const amountPaise = Number(pEntity?.amount ?? 0);
        if (amountPaise > 0 && Math.round(Number(payment.amount) * 100) !== amountPaise) {
          console.error('Razorpay webhook amount mismatch:', rzpOrderId, amountPaise, payment.amount);
          result.ignored = 'amount_mismatch';
        } else {
          const order = await fetchOrder(c.sb, payment.order_id);
          if (order.status === 'cancelled') {
            result.ignored = 'order_cancelled';
          } else {
            const { error: payError } = await c.sb
              .from('payments')
              .update({
                status: 'captured',
                razorpay_payment_id: rzpPaymentId || payment.razorpay_payment_id,
                notes: appendNote(payment.notes, `Captured via Razorpay webhook (${event}).`),
                raw: payload,
              })
              .eq('id', payment.id);
            if (payError) throw translateDbError(payError);
            const { data: updOrder, error: orderError } = await c.sb
              .from('orders')
              .update({ payment_status: 'paid', status: order.status === 'placed' ? 'confirmed' : order.status })
              .eq('id', order.id)
              .select('*')
              .single();
            if (orderError) throw translateDbError(orderError);
            await sendPaymentReceivedEmail(c.sb, updOrder as OrderRow);
            result.processed = true;
          }
        }
      }
    } else {
      result.ignored = 'missing_order_id';
    }
  } else if (event === 'payment.failed') {
    const rzpOrderId = str(pEntity?.order_id);
    if (rzpOrderId) {
      const { data: found } = await c.sb.from('payments').select('*').eq('razorpay_order_id', rzpOrderId).maybeSingle();
      const payment = found as PaymentRow | null;
      if (payment && ['pending', 'created', 'authorized', 'failed'].includes(payment.status)) {
        const reason = str(pEntity?.error_description || pEntity?.error_code || 'unknown error');
        await c.sb
          .from('payments')
          .update({
            status: 'failed',
            razorpay_payment_id: pEntity?.id ? str(pEntity.id) : payment.razorpay_payment_id,
            notes: appendNote(payment.notes, `Razorpay payment failed: ${reason}`),
            raw: payload,
          })
          .eq('id', payment.id);
        await c.sb.from('orders').update({ payment_status: 'failed' }).eq('id', payment.order_id).eq('payment_status', 'pending');
        result.processed = true;
      } else {
        result.ignored = 'no_payment_or_already_final';
      }
    } else {
      result.ignored = 'missing_order_id';
    }
  } else if (event === 'refund.processed' || event === 'refund.created') {
    const rzpPaymentId = str(rEntity?.payment_id);
    if (rzpPaymentId) {
      const { data: found } = await c.sb.from('payments').select('*').eq('razorpay_payment_id', rzpPaymentId).maybeSingle();
      const payment = found as PaymentRow | null;
      if (payment) {
        const refundAmount = Number(rEntity?.amount ?? 0) / 100;
        const full = refundAmount >= Number(payment.amount) - 0.001;
        await c.sb
          .from('payments')
          .update({
            status: full ? 'refunded' : 'partially_refunded',
            notes: appendNote(payment.notes, `Razorpay refund ${str(rEntity?.id)}: ${money(refundAmount)} (${event}).`),
            raw: payload,
          })
          .eq('id', payment.id);
        const order = await fetchOrder(c.sb, payment.order_id);
        const fullOrder = refundAmount >= Number(order.total) - 0.001;
        await c.sb
          .from('orders')
          .update({ payment_status: fullOrder ? 'refunded' : 'partially_refunded' })
          .eq('id', order.id);
        // Ledger the refund (refund.created then refund.processed reuse the
        // same payment+reference row instead of double recording).
        const refundRow = await recordRefund(c.sb, {
          orderId: order.id,
          paymentId: payment.id,
          amount: refundAmount,
          status: event === 'refund.processed' ? 'processed' : 'pending',
          provider: 'razorpay',
          reference: str(rEntity?.id),
          notes: `Razorpay webhook ${event}.`,
          dedupe: true,
        });
        if (refundRow) result.refund = refundRow;
        result.processed = true;
      } else {
        result.ignored = 'payment_not_found';
      }
    } else {
      result.ignored = 'missing_payment_id';
    }
  } else {
    result.ignored = 'unhandled_event';
  }
  return json(result, 200, c.req);
}

// ---------------------------------------------------------------------------
// POST /orders/:id/payment-proof — customer submits bank transfer details
// (online Razorpay payments and cash on delivery never take a proof)
// ---------------------------------------------------------------------------
async function submitPaymentProof(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const body = await c.body();
  const order = await fetchOrder(c.sb, c.params.id);
  assertCanViewOrder(order, auth, str(body.email ?? c.url.searchParams.get('email')));
  if (order.status === 'cancelled') throw conflict('This order has been cancelled.', 'order_cancelled');
  const payment = await fetchPrimaryPayment(c.sb, order.id);
  if (payment.provider === 'razorpay') {
    throw badRequest('This order is paid online through Razorpay; payment proof is not needed.', 'invalid_payment_method');
  }
  if (payment.provider === 'cod') {
    throw badRequest('Cash on delivery orders are paid in cash when the order arrives; payment proof is not needed.', 'invalid_payment_method');
  }
  if (['captured', 'verified', 'refunded', 'partially_refunded'].includes(payment.status) || order.payment_status === 'paid') {
    throw conflict('This order is already marked as paid.', 'already_paid');
  }

  const utr = optionalStr(body.utr ?? body.reference ?? body.transaction_id ?? body.transactionId, 'UTR', 100);
  const bankReference = optionalStr(body.bank_reference ?? body.bankReference, 'Bank reference', 100);
  const upiId = optionalStr(body.upi_id ?? body.upiId, 'UPI ID', 120);
  const proofUrl = optionalStr(body.proof_url ?? body.proofUrl, 'Proof URL', 1000);
  const notes = optionalStr(body.notes ?? body.note, 'Notes', 1000);
  if (proofUrl && !/^https?:\/\/\S+$/i.test(proofUrl)) {
    throw badRequest('proof_url must be a valid http(s) link.', 'validation_error', { field: 'proof_url' });
  }
  if (!utr && !bankReference && !proofUrl) {
    throw badRequest('Share the UTR / bank reference number or a link to the payment screenshot.', 'validation_error', { field: 'utr' });
  }

  const { data: updPay, error: payError } = await c.sb
    .from('payments')
    .update({
      status: 'pending_verification',
      utr: utr || payment.utr,
      upi_id: upiId || payment.upi_id,
      bank_reference: bankReference || payment.bank_reference,
      proof_url: proofUrl || payment.proof_url,
      notes: notes || payment.notes,
      verified_at: null,
    })
    .eq('id', payment.id)
    .select('*')
    .single();
  if (payError) throw translateDbError(payError);

  const { data: updOrder, error: orderError } = await c.sb
    .from('orders')
    .update({ payment_status: 'pending_verification' })
    .eq('id', order.id)
    .select('*')
    .single();
  if (orderError) throw translateDbError(orderError);

  await sendPaymentProofReceivedEmail(c.sb, updOrder as OrderRow);
  await sendPaymentProofAdminEmail(c.sb, updOrder as OrderRow, updPay as PaymentRow);

  return json({ ok: true, order: updOrder, payment: publicPayment(updPay as PaymentRow) }, 200, c.req);
}

// ---------------------------------------------------------------------------
// Admin payment management
// ---------------------------------------------------------------------------
async function loadPayment(sb: SupabaseClient, id: string): Promise<PaymentRow> {
  const { data, error } = await sb.from('payments').select('*').eq('id', id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Payment not found.');
  return data as PaymentRow;
}

async function listPayments(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { limit, offset } = pagination(c.url, 50, 200);
  let query = c.sb
    .from('payments')
    .select('*, order_info:orders(order_no, customer_name, email, status, payment_status, total)', { count: 'exact' })
    .order('created_at', { ascending: false });
  const status = str(c.url.searchParams.get('status'));
  if (status) query = query.eq('status', status);
  const provider = str(c.url.searchParams.get('provider'));
  if (provider) query = query.eq('provider', provider);
  const orderId = str(c.url.searchParams.get('order_id'));
  if (orderId) query = query.eq('order_id', orderId);
  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  return json({ payments: data ?? [], total: count ?? (data ?? []).length, limit, offset }, 200, c.req);
}

async function getPayment(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const payment = await loadPayment(c.sb, c.params.id);
  const order = await fetchOrder(c.sb, payment.order_id);
  return json({ payment, order }, 200, c.req);
}

async function adminVerifyPayment(c: Ctx): Promise<Response> {
  const admin = requireAdmin(await c.auth());
  const body = await c.body();
  const payment = await loadPayment(c.sb, c.params.id);
  const order = await fetchOrder(c.sb, payment.order_id);
  if (['verified', 'captured', 'refunded', 'partially_refunded'].includes(payment.status) || order.payment_status === 'paid') {
    return json({ ok: true, already: true, order, payment }, 200, c.req);
  }
  if (order.status === 'cancelled') {
    throw conflict('This order has been cancelled. It cannot be marked paid.', 'order_cancelled');
  }
  const note = optionalStr(body.note ?? body.admin_note, 'Note', 500);
  const { data: updPay, error: payError } = await c.sb
    .from('payments')
    .update({
      status: 'verified',
      verified_by: admin.id,
      verified_at: new Date().toISOString(),
      notes: note ? appendNote(payment.notes, note) : payment.notes,
    })
    .eq('id', payment.id)
    .select('*')
    .single();
  if (payError) throw translateDbError(payError);

  const { data: updOrder, error: orderError } = await c.sb
    .from('orders')
    .update({ payment_status: 'paid', status: order.status === 'placed' ? 'confirmed' : order.status })
    .eq('id', order.id)
    .select('*')
    .single();
  if (orderError) throw translateDbError(orderError);

  await sendPaymentReceivedEmail(c.sb, updOrder as OrderRow);
  return json({ ok: true, order: updOrder, payment: updPay }, 200, c.req);
}

async function adminFailPayment(c: Ctx): Promise<Response> {
  const admin = requireAdmin(await c.auth());
  const body = await c.body();
  const payment = await loadPayment(c.sb, c.params.id);
  const order = await fetchOrder(c.sb, payment.order_id);
  if (['captured', 'verified', 'refunded', 'partially_refunded'].includes(payment.status) || order.payment_status === 'paid') {
    throw conflict('A completed payment cannot be marked failed; refund it instead.', 'invalid_transition');
  }
  const note = optionalStr(body.note ?? body.admin_note, 'Note', 500);
  const { data: updPay, error: payError } = await c.sb
    .from('payments')
    .update({
      status: 'failed',
      verified_by: admin.id,
      verified_at: new Date().toISOString(),
      notes: note ? appendNote(payment.notes, `Marked failed: ${note}`) : payment.notes,
    })
    .eq('id', payment.id)
    .select('*')
    .single();
  if (payError) throw translateDbError(payError);
  if (['pending', 'pending_verification'].includes(order.payment_status)) {
    await c.sb.from('orders').update({ payment_status: 'failed' }).eq('id', order.id);
  }
  const freshOrder = await fetchOrder(c.sb, order.id);
  return json({ ok: true, order: freshOrder, payment: updPay }, 200, c.req);
}

async function adminRefundPayment(c: Ctx): Promise<Response> {
  const admin = requireAdmin(await c.auth());
  const body = await c.body();
  const payment = await loadPayment(c.sb, c.params.id);
  if (!['verified', 'captured'].includes(payment.status)) {
    throw conflict('Only a verified or captured payment can be refunded.', 'invalid_transition');
  }
  const amount = parseNumber(body.amount, 'amount', { min: 0.01 }) ?? Number(payment.amount);
  if (amount > Number(payment.amount) + 0.001) {
    throw badRequest('Refund amount cannot exceed the payment amount.', 'validation_error', { field: 'amount' });
  }
  const reference = optionalStr(body.reference ?? body.refund_reference, 'Reference', 120);
  const note = optionalStr(body.note, 'Note', 500);
  const full = amount >= Number(payment.amount) - 0.001;
  const line = `Refund ${money(amount)}${reference ? ` (ref ${reference})` : ''}${note ? ` — ${note}` : ''}`;
  const { data: updPay, error: payError } = await c.sb
    .from('payments')
    .update({ status: full ? 'refunded' : 'partially_refunded', notes: appendNote(payment.notes, line) })
    .eq('id', payment.id)
    .select('*')
    .single();
  if (payError) throw translateDbError(payError);

  const order = await fetchOrder(c.sb, payment.order_id);
  const fullOrder = amount >= Number(order.total) - 0.001;
  const { data: updOrder, error: orderError } = await c.sb
    .from('orders')
    .update({ payment_status: fullOrder ? 'refunded' : 'partially_refunded' })
    .eq('id', order.id)
    .select('*')
    .single();
  if (orderError) throw translateDbError(orderError);

  await sendPaymentRefundedEmail(c.sb, updOrder as OrderRow, { amount, reference: reference || null });
  const refundRow = await recordRefund(c.sb, {
    orderId: order.id,
    paymentId: payment.id,
    amount,
    provider: payment.provider,
    reference,
    notes: note || `Refund ${money(amount)} on payment ${payment.razorpay_payment_id || payment.id}.`,
    createdBy: admin.id,
  });
  const payload: Record<string, unknown> = { ok: true, order: updOrder, payment: updPay };
  if (refundRow) payload.refund = refundRow;
  return json(payload, 200, c.req);
}
