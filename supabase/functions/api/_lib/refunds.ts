// Refunds: ledger rows written by the payment refund endpoint, the return
// refund flow and the Razorpay webhook (recordRefund); admins list/inspect.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { badRequest, json, notFound, translateDbError } from './http.ts';
import { requireAdmin } from './supabase.ts';
import { isUuid, pagination, sanitizeSearch, str } from './validation.ts';

const REFUND_STATUSES = ['pending', 'processed', 'failed'];
const REFUND_PROVIDERS = ['razorpay', 'upi', 'bank_transfer', 'manual', 'cod'];

export interface RecordRefundInput {
  orderId: string;
  paymentId?: string | null;
  returnId?: string | null;
  amount: number;
  status?: string;
  provider?: string | null;
  reference?: string | null;
  notes?: string | null;
  createdBy?: string | null;
  /** When true and a reference is given, reuse an existing payment+reference row. */
  dedupe?: boolean;
}

export function registerRefundRoutes(router: Router): void {
  router.get('/refunds', listRefunds);
  router.get('/refunds/:id', getRefund);
}

export function refundOut(row: any): Record<string, unknown> {
  return {
    id: row.id,
    refund_no: row.refund_no,
    order_id: row.order_id,
    payment_id: row.payment_id ?? null,
    return_id: row.return_id ?? null,
    amount: Number(row.amount),
    status: row.status,
    provider: row.provider,
    reference: row.reference ?? '',
    notes: row.notes ?? '',
    created_by: row.created_by ?? null,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

/**
 * Record a refund in the ledger. Best-effort: the money movement already
 * happened or was decided, so a ledger failure is logged and never throws
 * (returns null) unless the caller passes through recordRefundOrThrow.
 */
export async function recordRefund(
  sb: SupabaseClient,
  input: RecordRefundInput,
): Promise<Record<string, unknown> | null> {
  try {
    const amount = Math.round(Number(input.amount) * 100) / 100;
    if (!input.orderId || !Number.isFinite(amount) || amount <= 0) return null;
    const provider = input.provider && REFUND_PROVIDERS.includes(input.provider) ? input.provider : 'manual';
    const status = input.status && REFUND_STATUSES.includes(input.status) ? input.status : 'processed';
    const reference = String(input.reference ?? '').trim().slice(0, 120);
    const notes = String(input.notes ?? '').trim().slice(0, 1000);

    if (input.dedupe && input.paymentId && reference) {
      const { data: existing, error: findError } = await sb
        .from('refunds')
        .select('*')
        .eq('payment_id', input.paymentId)
        .eq('reference', reference)
        .limit(1)
        .maybeSingle();
      if (findError) throw findError;
      if (existing) {
        if (existing.status !== status && status === 'processed') {
          const { data: promoted, error: updError } = await sb
            .from('refunds')
            .update({ status })
            .eq('id', existing.id)
            .select('*')
            .single();
          if (updError) throw updError;
          return refundOut(promoted);
        }
        return refundOut(existing);
      }
    }

    const { data: no, error: noError } = await sb.rpc('next_refund_no');
    if (noError) throw noError;
    const refundNo = String(no ?? '').trim();
    if (!refundNo) throw new Error('next_refund_no returned no value');

    const { data, error } = await sb
      .from('refunds')
      .insert({
        refund_no: refundNo,
        order_id: input.orderId,
        payment_id: input.paymentId ?? null,
        return_id: input.returnId ?? null,
        amount,
        status,
        provider,
        reference,
        notes,
        created_by: input.createdBy ?? null,
      })
      .select('*')
      .single();
    if (error) throw error;
    return refundOut(data);
  } catch (err) {
    console.error('recordRefund failed:', err instanceof Error ? err.message : err);
    return null;
  }
}

// GET /refunds — admin ledger, newest first, filterable by order/payment/return
async function listRefunds(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { limit, offset } = pagination(c.url, 50, 200);
  let query = c.sb.from('refunds').select('*', { count: 'exact' }).order('created_at', { ascending: false });

  const orderId = str(c.url.searchParams.get('order_id'));
  if (orderId) {
    if (!isUuid(orderId)) throw badRequest('order_id must be a UUID.', 'validation_error', { field: 'order_id' });
    query = query.eq('order_id', orderId);
  }
  const paymentId = str(c.url.searchParams.get('payment_id'));
  if (paymentId) {
    if (!isUuid(paymentId)) throw badRequest('payment_id must be a UUID.', 'validation_error', { field: 'payment_id' });
    query = query.eq('payment_id', paymentId);
  }
  const returnId = str(c.url.searchParams.get('return_id'));
  if (returnId) {
    if (!isUuid(returnId)) throw badRequest('return_id must be a UUID.', 'validation_error', { field: 'return_id' });
    query = query.eq('return_id', returnId);
  }
  const status = str(c.url.searchParams.get('status')).toLowerCase();
  if (status) query = query.eq('status', status);
  const provider = str(c.url.searchParams.get('provider')).toLowerCase();
  if (provider) query = query.eq('provider', provider);
  const q = sanitizeSearch(c.url.searchParams.get('q'));
  if (q) query = query.or(`refund_no.ilike.%${q}%,reference.ilike.%${q}%,notes.ilike.%${q}%`);

  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  const rows = data ?? [];
  return json({ refunds: rows.map(refundOut), total: count ?? rows.length, limit, offset }, 200, c.req);
}

// GET /refunds/:id — admin refund detail
async function getRefund(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  if (!isUuid(c.params.id)) throw notFound('Refund not found.');
  const { data, error } = await c.sb.from('refunds').select('*').eq('id', c.params.id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Refund not found.');
  return json({ refund: refundOut(data) }, 200, c.req);
}
