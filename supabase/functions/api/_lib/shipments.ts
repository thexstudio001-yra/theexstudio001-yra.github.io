// Shipping / tracking. Creating a shipment moves a paid order (or a cash on
// delivery order with cash due at the door) to `shipped` and emails the
// customer the tracking details; marking the shipment delivered moves the
// order to `delivered` (which settles COD payments as paid).
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { sendOrderStatusEmail, sendShipmentEmail } from './email.ts';
import { badRequest, conflict, json, notFound, translateDbError } from './http.ts';
import { assertCanViewOrder, fetchOrder } from './order-common.ts';
import { requireAdmin } from './supabase.ts';
import type { OrderRow, ShipmentRow } from './types.ts';
import { isUuid, optionalStr, pagination, str } from './validation.ts';

const SHIPMENT_STATUSES = [
  'pending',
  'ready',
  'picked_up',
  'in_transit',
  'out_for_delivery',
  'delivered',
  'rto',
  'lost',
] as const;

const CREATE_STATUSES = ['pending', 'ready', 'picked_up', 'in_transit', 'out_for_delivery'];

// Terminal states can never be changed again; the linear chain cannot move
// backwards (rto/lost may be set from any non-terminal state).
const TERMINAL_SHIPMENT_STATUSES = ['delivered', 'rto', 'lost'];
const SHIPMENT_CHAIN = ['pending', 'ready', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered'];

export function registerShipmentRoutes(router: Router): void {
  router.post('/orders/:id/shipment', createShipment);
  router.get('/orders/:id/shipment', getOrderShipment);
  router.get('/shipments', listShipments);
  router.get('/shipments/:id', getShipment);
  router.patch('/shipments/:id', updateShipment);
}

function validateTrackingUrl(value: string, field = 'tracking_url'): string {
  if (value && !/^https?:\/\/\S+$/i.test(value)) {
    throw badRequest(`${field} must be a valid http(s) link.`, 'validation_error', { field });
  }
  return value;
}

async function loadShipment(sb: SupabaseClient, id: string): Promise<ShipmentRow> {
  if (!isUuid(id)) throw notFound('Shipment not found.');
  const { data, error } = await sb.from('shipments').select('*').eq('id', id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Shipment not found.');
  return data as ShipmentRow;
}

// POST /orders/:id/shipment — admin creates the shipment for a paid order
async function createShipment(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const order = await fetchOrder(c.sb, c.params.id);
  if (order.status === 'cancelled') throw conflict('This order has been cancelled.', 'order_cancelled');
  if (order.status === 'returned') throw conflict('This order is marked as returned.', 'invalid_transition');
  if (['shipped', 'delivered'].includes(order.status)) {
    throw conflict('This order has already been shipped.', 'invalid_transition');
  }
  const codCollectOnDelivery = order.payment_method === 'cod' && order.payment_status === 'pending';
  if (order.payment_status !== 'paid' && !codCollectOnDelivery) {
    throw conflict(
      'Only paid orders (or cash on delivery orders with cash due on delivery) can be shipped. Verify the payment first.',
      'payment_required',
      { payment_status: order.payment_status },
    );
  }
  const { data: existing, error: findError } = await c.sb
    .from('shipments')
    .select('id')
    .eq('order_id', order.id)
    .maybeSingle();
  if (findError) throw translateDbError(findError);
  if (existing) throw conflict('A shipment already exists for this order. Update it instead.', 'shipment_exists');

  const body = await c.body();
  const carrier = optionalStr(body.carrier ?? body.courier, 'Carrier', 100);
  const trackingNumber = optionalStr(body.tracking_number ?? body.trackingNumber ?? body.awb, 'Tracking number', 120);
  const trackingUrl = validateTrackingUrl(optionalStr(body.tracking_url ?? body.trackingUrl, 'Tracking URL', 1000));
  const notes = optionalStr(body.notes, 'Notes', 1000);
  const status = str(body.status).toLowerCase() || 'in_transit';
  if (!CREATE_STATUSES.includes(status)) {
    throw badRequest(
      `status must be one of: ${CREATE_STATUSES.join(', ')} when creating a shipment.`,
      'validation_error',
      { field: 'status' },
    );
  }
  if (!trackingNumber && !trackingUrl && status !== 'pending' && status !== 'ready') {
    throw badRequest('Add a tracking number or tracking URL so the customer can follow the parcel.', 'validation_error', { field: 'tracking_number' });
  }

  const now = new Date().toISOString();
  const { data: inserted, error: insertError } = await c.sb
    .from('shipments')
    .insert({
      order_id: order.id,
      carrier,
      tracking_number: trackingNumber,
      tracking_url: trackingUrl,
      status,
      shipped_at: now,
      notes,
    })
    .select('*')
    .single();
  if (insertError) {
    if (insertError.code === '23505') throw conflict('A shipment already exists for this order.', 'shipment_exists');
    throw translateDbError(insertError);
  }
  const shipment = inserted as ShipmentRow;

  const { data, error } = await c.sb.rpc('set_order_status', {
    p_order_id: order.id,
    p_status: 'shipped',
    p_note: null,
  });
  if (error) {
    await c.sb.from('shipments').delete().eq('id', shipment.id);
    throw translateDbError(error);
  }
  const updatedOrder = ((data as { order?: OrderRow } | null)?.order ?? order) as OrderRow;
  await sendShipmentEmail(c.sb, updatedOrder, shipment);
  return json({ order: updatedOrder, shipment }, 201, c.req);
}

// GET /orders/:id/shipment
async function getOrderShipment(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const order = await fetchOrder(c.sb, c.params.id);
  assertCanViewOrder(order, auth, c.url.searchParams.get('email'));
  const { data, error } = await c.sb.from('shipments').select('*').eq('order_id', order.id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('No shipment exists for this order yet.');
  return json({ shipment: data, order: { id: order.id, order_no: order.order_no, status: order.status } }, 200, c.req);
}

// GET /shipments — admin list
async function listShipments(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { limit, offset } = pagination(c.url, 50, 200);
  let query = c.sb
    .from('shipments')
    .select('*, order_info:orders(order_no, customer_name, email, status, payment_status)', { count: 'exact' })
    .order('created_at', { ascending: false });
  const status = str(c.url.searchParams.get('status'));
  if (status) query = query.eq('status', status);
  const orderId = str(c.url.searchParams.get('order_id'));
  if (orderId) query = query.eq('order_id', orderId);
  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  return json({ shipments: data ?? [], total: count ?? (data ?? []).length, limit, offset }, 200, c.req);
}

// GET /shipments/:id — admin or the order's owner
async function getShipment(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const shipment = await loadShipment(c.sb, c.params.id);
  const order = await fetchOrder(c.sb, shipment.order_id);
  assertCanViewOrder(order, auth, c.url.searchParams.get('email'));
  return json({ shipment, order: { id: order.id, order_no: order.order_no, status: order.status } }, 200, c.req);
}

// PATCH /shipments/:id — admin updates tracking details / status
async function updateShipment(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const shipment = await loadShipment(c.sb, c.params.id);
  const order = await fetchOrder(c.sb, shipment.order_id);
  const body = await c.body();
  const patch: Record<string, unknown> = {};

  if (body.carrier !== undefined) patch.carrier = optionalStr(body.carrier, 'Carrier', 100);
  if (body.tracking_number !== undefined || body.trackingNumber !== undefined) {
    patch.tracking_number = optionalStr(body.tracking_number ?? body.trackingNumber, 'Tracking number', 120);
  }
  if (body.tracking_url !== undefined || body.trackingUrl !== undefined) {
    patch.tracking_url = validateTrackingUrl(optionalStr(body.tracking_url ?? body.trackingUrl, 'Tracking URL', 1000));
  }
  if (body.notes !== undefined) patch.notes = optionalStr(body.notes, 'Notes', 1000);
  if (body.shipment_status !== undefined) body.status = body.shipment_status;

  let nextStatus: string | null = null;
  if (body.status !== undefined) {
    const status = str(body.status).toLowerCase();
    if (!(SHIPMENT_STATUSES as readonly string[]).includes(status)) {
      throw badRequest(`Unknown shipment status. Use one of: ${SHIPMENT_STATUSES.join(', ')}.`, 'validation_error', { field: 'status' });
    }
    if (status !== shipment.status) {
      if (TERMINAL_SHIPMENT_STATUSES.includes(shipment.status)) {
        throw conflict(
          `A shipment that is ${shipment.status} cannot be changed.`,
          'invalid_transition',
        );
      }
      const from = SHIPMENT_CHAIN.indexOf(shipment.status);
      const to = SHIPMENT_CHAIN.indexOf(status);
      if (from !== -1 && to !== -1 && to < from) {
        throw conflict(
          `A shipment cannot move back from "${shipment.status}" to "${status}".`,
          'invalid_transition',
        );
      }
      nextStatus = status;
      patch.status = status;
    }
  }

  if (nextStatus === 'delivered') {
    if (order.status === 'cancelled') throw conflict('This order has been cancelled.', 'order_cancelled');
    if (order.status !== 'shipped' && order.status !== 'delivered') {
      throw conflict('Only a shipped order can be marked delivered.', 'invalid_transition');
    }
    patch.delivered_at = shipment.delivered_at ?? new Date().toISOString();
    const { error: statusError } = await c.sb.rpc('set_order_status', {
      p_order_id: order.id,
      p_status: 'delivered',
      p_note: null,
    });
    if (statusError) throw translateDbError(statusError);
  }

  if (nextStatus && ['picked_up', 'in_transit', 'out_for_delivery'].includes(nextStatus) && order.status === 'packed') {
    // Order was packed but not yet marked shipped: keep them in sync.
    const { error: statusError } = await c.sb.rpc('set_order_status', {
      p_order_id: order.id,
      p_status: 'shipped',
      p_note: null,
    });
    if (statusError) throw translateDbError(statusError);
  }

  let freshShipment = shipment;
  if (Object.keys(patch).length > 0) {
    const { data, error } = await c.sb.from('shipments').update(patch).eq('id', shipment.id).select('*').single();
    if (error) throw translateDbError(error);
    freshShipment = data as ShipmentRow;
  }
  const freshOrder = await fetchOrder(c.sb, order.id);
  if (nextStatus === 'delivered') {
    await sendOrderStatusEmail(c.sb, freshOrder, freshShipment);
  } else if (nextStatus && nextStatus !== 'pending' && nextStatus !== 'ready' && freshShipment.tracking_number) {
    // Keep the customer informed when tracking details arrive after shipping.
    if (!shipment.tracking_number && freshShipment.tracking_number) {
      await sendShipmentEmail(c.sb, freshOrder, freshShipment);
    }
  }
  return json({ shipment: freshShipment, order: freshOrder }, 200, c.req);
}
