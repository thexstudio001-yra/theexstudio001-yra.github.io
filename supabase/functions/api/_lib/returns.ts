// Returns & refunds: customers open a request against a shipped/delivered
// order (7-day window); admins move it through approval, receipt and refund.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { sendReturnRequestedAdminEmail, sendReturnUpdateEmail } from './email.ts';
import { badRequest, conflict, json, notFound, translateDbError } from './http.ts';
import { fetchOrder, fetchOrderItems, publicOrder } from './order-common.ts';
import { recordRefund } from './refunds.ts';
import { requireAdmin, requireUser } from './supabase.ts';
import type { OrderItemRow, OrderRow, PaymentRow, ReturnRow } from './types.ts';
import {
  isUuid,
  normEmail,
  optionalStr,
  pagination,
  parseNumber,
  requireStr,
  sanitizeSearch,
  str,
} from './validation.ts';

const RETURN_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

const TRANSITIONS: Record<string, string[]> = {
  requested: ['approved', 'rejected', 'cancelled'],
  approved: ['received', 'rejected', 'cancelled'],
  received: ['refunded'],
  rejected: [],
  refunded: [],
  cancelled: [],
};

export function registerReturnRoutes(router: Router): void {
  router.post('/returns', requestReturn);
  router.get('/returns', listReturns);
  router.get('/returns/:id', getReturn);
  router.patch('/returns/:id', updateReturn);
}

function returnOut(row: any): Record<string, unknown> {
  return {
    id: row.id,
    return_no: row.return_no,
    order_id: row.order_id,
    order_item_id: row.order_item_id ?? null,
    user_id: row.user_id ?? null,
    email: row.email,
    reason: row.reason,
    details: row.details ?? '',
    status: row.status,
    admin_note: row.admin_note ?? '',
    refund_amount: row.refund_amount ?? null,
    refund_reference: row.refund_reference ?? null,
    created_at: row.created_at,
    resolved_at: row.resolved_at ?? null,
    updated_at: row.updated_at,
  };
}

async function loadReturn(sb: SupabaseClient, id: string): Promise<ReturnRow> {
  if (!isUuid(id)) throw notFound('Return not found.');
  const { data, error } = await sb.from('returns').select('*').eq('id', id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Return not found.');
  return data as ReturnRow;
}

// ---------------------------------------------------------------------------
// POST /returns — customer opens a return request
// ---------------------------------------------------------------------------
async function requestReturn(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const body = await c.body();
  const orderNo = str(body.order_no ?? body.orderNo ?? body.order).toUpperCase();
  const email = normEmail(body.email);
  if (!orderNo || !email) throw badRequest('Order number and email are required.', 'validation_error');

  const { data: foundOrder, error: findError } = await c.sb
    .from('orders')
    .select('*')
    .eq('order_no', orderNo)
    .maybeSingle();
  if (findError) throw translateDbError(findError);
  const order = foundOrder as OrderRow | null;
  if (!order || order.email.toLowerCase() !== email) {
    throw notFound('No order found with that number and email.');
  }
  if (order.status === 'returned') {
    throw badRequest('A return has already been completed for this order.', 'return_not_allowed');
  }
  if (!['shipped', 'delivered'].includes(order.status)) {
    throw badRequest('Only shipped or delivered orders can be returned.', 'return_not_allowed');
  }
  if (order.delivered_at) {
    const age = Date.now() - new Date(order.delivered_at).getTime();
    if (age > RETURN_WINDOW_MS) {
      throw badRequest('The 7-day return window for this order has passed.', 'return_window_closed');
    }
  }

  let orderItemId: string | null = null;
  if (body.order_item_id !== undefined && body.order_item_id !== null && str(body.order_item_id) !== '') {
    orderItemId = str(body.order_item_id);
    if (!isUuid(orderItemId)) throw badRequest('order_item_id is not valid.', 'validation_error', { field: 'order_item_id' });
    const items = await fetchOrderItems(c.sb, order.id);
    if (!items.some((item) => item.id === orderItemId)) {
      throw badRequest('That item is not part of this order.', 'validation_error', { field: 'order_item_id' });
    }
  }

  const reason = requireStr(body.reason, 'Reason', { max: 200 });
  const details = optionalStr(body.details ?? body.message ?? body.note, 'Details', 2000);

  // One open request per order/item at a time.
  let dupQuery = c.sb
    .from('returns')
    .select('id, return_no')
    .eq('order_id', order.id)
    .in('status', ['requested', 'approved', 'received']);
  dupQuery = orderItemId ? dupQuery.eq('order_item_id', orderItemId) : dupQuery.is('order_item_id', null);
  const { data: duplicates, error: dupError } = await dupQuery;
  if (dupError) throw translateDbError(dupError);
  if ((duplicates ?? []).length > 0) {
    throw conflict('A return request is already open for this item.', 'return_exists');
  }

  const { data: returnNo, error: noError } = await c.sb.rpc('next_return_no');
  if (noError || !returnNo) {
    if (noError) throw translateDbError(noError);
    throw new Error('next_return_no returned no value');
  }

  const { data: inserted, error: insertError } = await c.sb
    .from('returns')
    .insert({
      return_no: String(returnNo),
      order_id: order.id,
      order_item_id: orderItemId,
      user_id: auth.user?.id ?? null,
      email: order.email,
      reason,
      details,
      status: 'requested',
    })
    .select('*')
    .single();
  if (insertError) throw translateDbError(insertError);
  const ret = inserted as ReturnRow;

  await sendReturnUpdateEmail(c.sb, ret, order);
  await sendReturnRequestedAdminEmail(c.sb, ret, order);
  return json({ ok: true, return: returnOut(ret), order_no: order.order_no }, 201, c.req);
}

// ---------------------------------------------------------------------------
// GET /returns — admin sees all (filters); signed-in customers see theirs
// ---------------------------------------------------------------------------
async function listReturns(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const { limit, offset } = pagination(c.url, 50, 200);
  let query = c.sb
    .from('returns')
    .select('*, order_info:orders(order_no, customer_name, email, status, payment_status, total)', { count: 'exact' })
    .order('created_at', { ascending: false });

  if (!auth.isAdmin) {
    const user = requireUser(auth);
    // Ownership is strictly by user_id: matching on email would let anyone who
    // registers the victim's email read their returns.
    query = query.eq('user_id', user.id);
  } else {
    const status = str(c.url.searchParams.get('status'));
    if (status) query = query.eq('status', status);
    const orderId = str(c.url.searchParams.get('order_id'));
    if (orderId) query = query.eq('order_id', orderId);
    const email = normEmail(c.url.searchParams.get('email'));
    if (email) query = query.eq('email', email);
    const q = sanitizeSearch(c.url.searchParams.get('q'));
    if (q) {
      query = query.or(`return_no.ilike.%${q}%,email.ilike.%${q}%,reason.ilike.%${q}%`);
    }
  }
  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  const rows = data ?? [];
  return json(
    {
      returns: auth.isAdmin ? rows : rows.map((row) => ({ ...row, admin_note: '' })),
      total: count ?? rows.length,
      limit,
      offset,
    },
    200,
    c.req,
  );
}

// GET /returns/:id
async function getReturn(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const ret = await loadReturn(c.sb, c.params.id);
  if (!auth.isAdmin) {
    const user = requireUser(auth);
    if (ret.user_id !== user.id) throw notFound('Return not found.');
  }
  const order = await fetchOrder(c.sb, ret.order_id);
  return json(
    {
      return: auth.isAdmin ? returnOut(ret) : returnOut({ ...ret, admin_note: '' }),
      order: auth.isAdmin ? order : publicOrder(order),
    },
    200,
    c.req,
  );
}

// ---------------------------------------------------------------------------
// PATCH /returns/:id — admin moves the return through its lifecycle
// ---------------------------------------------------------------------------
async function updateReturn(c: Ctx): Promise<Response> {
  const admin = requireAdmin(await c.auth());
  const ret = await loadReturn(c.sb, c.params.id);
  const order = await fetchOrder(c.sb, ret.order_id);
  const body = await c.body();

  let newStatus: string | null = null;
  if (body.status !== undefined) {
    const status = str(body.status).toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(TRANSITIONS, status)) {
      throw badRequest(`Unknown return status. Use one of: ${Object.keys(TRANSITIONS).join(', ')}.`, 'validation_error', { field: 'status' });
    }
    if (status !== ret.status) {
      const allowed = TRANSITIONS[ret.status] ?? [];
      if (!allowed.includes(status)) {
        throw conflict(`Cannot change a return from "${ret.status}" to "${status}".`, 'invalid_transition');
      }
      newStatus = status;
    }
  }

  const patch: Record<string, unknown> = {};
  if (newStatus) patch.status = newStatus;
  if (body.admin_note !== undefined) patch.admin_note = optionalStr(body.admin_note, 'Admin note', 1000);
  if (body.refund_reference !== undefined) {
    patch.refund_reference = optionalStr(body.refund_reference, 'Refund reference', 120) || null;
  }
  if (newStatus === 'rejected' || newStatus === 'cancelled') {
    patch.resolved_at = new Date().toISOString();
  }

  let item: OrderItemRow | null = null;
  if (ret.order_item_id) {
    const items = await fetchOrderItems(c.sb, order.id);
    item = items.find((it) => it.id === ret.order_item_id) ?? null;
  }

  let updatedOrder: OrderRow | null = null;
  if (newStatus === 'received') {
    // Put a tracked item back into stock once it physically arrives.
    if (item) {
      const { error: stockError } = await c.sb.rpc('inventory_adjust', {
        p_product_id: item.product_id,
        p_variant: item.variant,
        p_delta: item.qty,
      });
      if (stockError) throw translateDbError(stockError);
    }
  }

  let refundPlan: { amount: number; paymentId: string | null; provider: string | null; reference: string } | null = null;
  if (newStatus === 'refunded') {
    if (!['paid', 'partially_refunded'].includes(order.payment_status)) {
      throw conflict('This order has no captured payment to refund.', 'no_payment_to_refund');
    }
    const provided = parseNumber(body.refund_amount, 'refund_amount', { min: 0.01 });
    const fallback = ret.refund_amount !== null && ret.refund_amount !== undefined
      ? Number(ret.refund_amount)
      : item
      ? Number(item.line_total)
      : Number(order.total);
    const refundAmount = provided ?? fallback;
    if (refundAmount > Number(order.total) + 0.001) {
      throw badRequest('refund_amount cannot exceed the order total.', 'validation_error', { field: 'refund_amount' });
    }
    // Refunds already issued on this order count against the total so two
    // partial returns can never sum to more than what was paid.
    const { data: priorRows, error: priorError } = await c.sb
      .from('returns')
      .select('refund_amount')
      .eq('order_id', order.id)
      .eq('status', 'refunded')
      .neq('id', ret.id);
    if (priorError) throw translateDbError(priorError);
    const alreadyRefunded = (priorRows ?? []).reduce(
      (sum, row) => sum + Number((row as { refund_amount: number | null }).refund_amount ?? 0),
      0,
    );
    if (alreadyRefunded + refundAmount > Number(order.total) + 0.001) {
      throw conflict(
        'Refunds already issued on this order would make the new refund exceed the order total.',
        'refund_exceeds_total',
      );
    }
    patch.refund_amount = Math.round(refundAmount * 100) / 100;
    patch.resolved_at = new Date().toISOString();

    const fullOrder = refundAmount >= Number(order.total) - 0.001;
    const nextOrderStatus = ret.order_item_id === null && ['shipped', 'delivered'].includes(order.status)
      ? 'returned'
      : order.status;
    const { data: ord, error: orderError } = await c.sb
      .from('orders')
      .update({
        payment_status: fullOrder ? 'refunded' : 'partially_refunded',
        status: nextOrderStatus,
      })
      .eq('id', order.id)
      .select('*')
      .single();
    if (orderError) throw translateDbError(orderError);
    updatedOrder = ord as OrderRow;

    // Mirror the refund on captured/verified payment rows.
    const { data: payments, error: payError } = await c.sb
      .from('payments')
      .select('*')
      .eq('order_id', order.id)
      .in('status', ['captured', 'verified']);
    if (payError) throw translateDbError(payError);
    const paymentRows = (payments ?? []) as PaymentRow[];
    for (const payment of paymentRows) {
      const fullPayment = refundAmount >= Number(payment.amount) - 0.001;
      const { error: updError } = await c.sb
        .from('payments')
        .update({ status: fullPayment ? 'refunded' : 'partially_refunded' })
        .eq('id', payment.id);
      if (updError) throw translateDbError(updError);
    }
    refundPlan = {
      amount: refundAmount,
      paymentId: paymentRows[0]?.id ?? null,
      provider: paymentRows[0]?.provider ?? null,
      reference: String(patch.refund_reference ?? ret.refund_reference ?? ''),
    };
  }

  if (Object.keys(patch).length === 0) {
    return json({ ok: true, changed: false, return: returnOut(ret) }, 200, c.req);
  }

  const { data: updated, error: updateError } = await c.sb
    .from('returns')
    .update(patch)
    .eq('id', ret.id)
    .select('*')
    .single();
  if (updateError) throw translateDbError(updateError);
  const fresh = updated as ReturnRow;

  if (newStatus) {
    const orderForEmail = updatedOrder ?? order;
    await sendReturnUpdateEmail(c.sb, fresh, orderForEmail);
  }
  let refundRow: Record<string, unknown> | null = null;
  if (refundPlan) {
    refundRow = await recordRefund(c.sb, {
      orderId: order.id,
      paymentId: refundPlan.paymentId,
      returnId: fresh.id,
      amount: refundPlan.amount,
      provider: refundPlan.provider,
      reference: refundPlan.reference,
      notes: `Return ${fresh.return_no} marked refunded.`,
      createdBy: admin.id,
    });
  }
  const payload: Record<string, unknown> = { ok: true, changed: newStatus !== null, return: returnOut(fresh) };
  if (updatedOrder) payload.order = updatedOrder;
  if (refundRow) payload.refund = refundRow;
  return json(payload, 200, c.req);
}
