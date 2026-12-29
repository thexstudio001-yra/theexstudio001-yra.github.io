// Orders: guest/customer checkout (atomic create_order RPC), lookup, order
// history, admin status changes, cancellation and deletion of cancelled orders.
import type { Ctx, Router } from './router.ts';
import {
  badRequest,
  conflict,
  escapeHtml,
  json,
  notFound,
  translateDbError,
} from './http.ts';
import {
  sendNewOrderAdminEmail,
  sendOrderPlacedEmail,
  sendOrderStatusEmail,
  sendPaymentReceivedEmail,
} from './email.ts';
import { rememberAddress } from './account.ts';
import {
  assertCanViewOrder,
  fetchOrder,
  fetchShipment,
  getPaymentMethods,
  getShippingSettings,
  instructionsFor,
  isOrderOwner,
  maskedOrder,
  orderDetail,
  publicOrder,
  publicPayment,
  type PaymentInstructions,
} from './order-common.ts';
import { clientIp, enforceRateLimits, verifyHuman } from './abuse.ts';
import {
  isOnlinePaymentMethod,
  startRazorpayPayment,
  type RazorpayCheckout,
} from './payments.ts';
import { razorpayAvailable } from './razorpay.ts';
import { requireAdmin, requireUser } from './supabase.ts';
import type { OrderItemRow, OrderRow, PaymentRow } from './types.ts';
import {
  digits,
  normEmail,
  optionalStr,
  pagination,
  parseIsoDate,
  sanitizeSearch,
  str,
} from './validation.ts';

export function registerOrderRoutes(router: Router): void {
  router.post('/orders', checkout);
  router.post('/orders/lookup', lookupOrder);
  router.get('/orders', listOrders);
  router.get('/orders/:id', getOrder);
  router.patch('/orders/:id', updateOrder);
  router.patch('/orders/:id/status', setOrderStatusRoute);
  router.post('/orders/:id/cancel', cancelOrder);
  router.delete('/orders/:id', deleteOrder);
}

// ---------------------------------------------------------------------------
// Checkout input normalisation (tolerant of common client field names)
// ---------------------------------------------------------------------------
interface CheckoutItem {
  product_id: string;
  variant: string;
  qty: number;
}

function normalizeItems(body: any): CheckoutItem[] {
  const raw = Array.isArray(body?.items)
    ? body.items
    : Array.isArray(body?.cart)
    ? body.cart
    : Array.isArray(body)
    ? body
    : null;
  if (!raw) throw badRequest('items must be an array of { product_id, variant, qty }.', 'validation_error', { field: 'items' });
  if (raw.length === 0) throw badRequest('Your bag is empty.', 'empty_order');
  if (raw.length > 50) throw badRequest('Too many items in one order (max 50).', 'too_many_items');
  return raw.map((entry: any, index: number) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      throw badRequest(`Item ${index + 1} is invalid.`, 'invalid_item');
    }
    const productId = str(entry.product_id ?? entry.productId ?? entry.id ?? entry.product);
    const variant = str(entry.variant ?? entry.option ?? '');
    const qty = Number(entry.qty ?? entry.quantity ?? 1);
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
      throw badRequest(`Item ${index + 1} has an invalid quantity (1–99).`, 'invalid_qty');
    }
    return { product_id: productId, variant, qty };
  });
}

function normalizeCustomer(body: any): Record<string, string> {
  const candidates = [
    body?.customer,
    body?.shipping,
    body?.shipping_address,
    body?.shippingAddress,
    body?.billing,
    body?.billing_address,
    body,
  ].filter((v) => v && typeof v === 'object' && !Array.isArray(v));
  const pick = (...keys: string[]): string => {
    for (const source of candidates) {
      for (const key of keys) {
        const value = str(source[key]);
        if (value) return value;
      }
    }
    return '';
  };
  return {
    name: pick('name', 'full_name', 'fullName', 'customer_name', 'customerName'),
    email: pick('email', 'customer_email', 'customerEmail'),
    phone: pick('phone', 'mobile', 'phone_number', 'phoneNumber'),
    door: pick('door', 'house', 'door_no', 'doorNo', 'flat', 'building'),
    address: pick('address', 'street', 'line1', 'address_line', 'addressLine'),
    city: pick('city', 'town'),
    state: pick('state', 'province'),
    pincode: pick('pincode', 'pin', 'pin_code', 'pinCode', 'zip', 'postal_code', 'postalCode'),
    notes: pick('notes', 'note', 'order_notes', 'instructions'),
  };
}

function publicInstructions(instructions: PaymentInstructions): Record<string, unknown> {
  const out: Record<string, unknown> = { method: instructions.method, title: instructions.title, lines: instructions.lines };
  if (instructions.upi_link) out.upi_link = instructions.upi_link;
  return out;
}

const PAYMENT_METHOD_ALIASES: Record<string, string> = {
  cod: 'cod',
  cash: 'cod',
  cash_on_delivery: 'cod',
  upi: 'upi',
  card: 'card',
  credit_card: 'card',
  debit_card: 'card',
  atm_card: 'card',
  card_payment: 'card',
  razorpay: 'razorpay',
  online: 'razorpay',
  online_payment: 'razorpay',
  bank_transfer: 'bank_transfer',
};

const ONLINE_INSTRUCTION_TITLES: Record<string, string> = {
  upi: 'Pay by UPI',
  card: 'Pay by card',
  razorpay: 'Pay online',
};

// ---------------------------------------------------------------------------
// POST /orders — checkout
// ---------------------------------------------------------------------------
async function checkout(c: Ctx): Promise<Response> {
  const body = await c.body();
  const auth = await c.auth();
  const items = normalizeItems(body);
  const customer = normalizeCustomer(body);
  const rawPaymentMethod = str(body.payment_method ?? body.paymentMethod).trim().toLowerCase();
  const paymentMethod = PAYMENT_METHOD_ALIASES[rawPaymentMethod] ?? rawPaymentMethod;
  const couponCode = str(body.coupon_code ?? body.couponCode ?? body.coupon).toUpperCase();

  const ip = clientIp(c.req);
  const emailKey = customer.email.trim().toLowerCase();
  const phoneKey = digits(customer.phone).slice(-10);
  const checkoutRules = [
    { bucket: 'checkout_ip', key: ip, limit: 8, windowSeconds: 600 },
    { bucket: 'checkout_ip_day', key: ip, limit: 30, windowSeconds: 86400 },
  ];
  if (emailKey) checkoutRules.push({ bucket: 'checkout_email_hour', key: emailKey, limit: 5, windowSeconds: 3600 });
  if (phoneKey) checkoutRules.push({ bucket: 'checkout_phone_hour', key: phoneKey, limit: 5, windowSeconds: 3600 });
  await enforceRateLimits(c, checkoutRules);
  await verifyHuman(c, body, 'checkout');

  const cfg = await getPaymentMethods(c.sb);
  if (!['cod', 'upi', 'card', 'razorpay', 'bank_transfer'].includes(paymentMethod)) {
    throw badRequest(
      'Please choose a valid payment method: cash on delivery, UPI, card, online payment or bank transfer.',
      'invalid_payment_method',
    );
  }
  if (paymentMethod === 'cod' && !cfg.cod.enabled) {
    throw badRequest(cfg.cod.message || 'Cash on delivery is not available right now.', 'payment_method_unavailable');
  }
  if (paymentMethod === 'bank_transfer' && !cfg.bank_transfer.enabled) {
    throw badRequest(cfg.bank_transfer.message || 'Bank transfer is not available right now.', 'payment_method_unavailable');
  }
  if (isOnlinePaymentMethod(paymentMethod)) {
    const methodCfg = paymentMethod === 'upi' ? cfg.upi : paymentMethod === 'card' ? cfg.card : cfg.razorpay;
    if (!methodCfg.enabled || !razorpayAvailable()) {
      throw badRequest(
        methodCfg.message || 'Online payment is not available right now. Please choose another payment method.',
        'payment_method_unavailable',
      );
    }
  }

  const { data, error } = await c.sb.rpc('create_order', {
    payload: {
      items,
      customer,
      payment_method: paymentMethod,
      coupon_code: couponCode || null,
      user_id: auth.user?.id ?? null,
    },
  });
  if (error) throw translateDbError(error);

  // Keep the delivery address for signed-in customers (best effort, never fails checkout).
  if (auth.user?.id) await rememberAddress(c.sb, auth.user.id, customer);

  // Retire the shopping bag this order came from (signed-in cart and/or the
  // guest cart_token sent with the checkout body).
  if (auth.user?.id) {
    const { error: cartError } = await c.sb
      .from('carts')
      .update({ status: 'converted' })
      .eq('user_id', auth.user.id)
      .eq('status', 'active');
    if (cartError) console.error('cart conversion failed:', cartError.message);
  }
  const cartToken = str(body.cart_token ?? body.cartToken);
  if (cartToken) {
    const { error: tokenCartError } = await c.sb
      .from('carts')
      .update({ status: 'converted' })
      .eq('token', cartToken)
      .eq('status', 'active');
    if (tokenCartError) console.error('guest cart conversion failed:', tokenCartError.message);
  }

  const result = data as { order: OrderRow; items: OrderItemRow[]; payment: PaymentRow };
  let order = result.order;
  const orderItems = result.items ?? [];
  let payment = result.payment;
  const total = Number(order.total);

  let instructions: PaymentInstructions;
  let razorpay: RazorpayCheckout | null = null;
  let warning: string | undefined;

  if (total <= 0) {
    const { data: paidPay, error: payError } = await c.sb
      .from('payments')
      .update({ status: 'captured', notes: 'No payment due (zero total).' })
      .eq('id', payment.id)
      .select('*')
      .single();
    if (payError) throw translateDbError(payError);
    payment = paidPay as PaymentRow;
    const { data: paidOrder, error: orderError } = await c.sb
      .from('orders')
      .update({ payment_status: 'paid', status: order.status === 'placed' ? 'confirmed' : order.status, stock_reserved_until: null })
      .eq('id', order.id)
      .select('*')
      .single();
    if (orderError) throw translateDbError(orderError);
    order = paidOrder as OrderRow;
    instructions = {
      method: paymentMethod,
      title: 'No payment due',
      lines: ['Your order total is zero, so there is nothing to pay.'],
      html: '<p><strong>No payment due</strong></p><p>Your order total is zero, so there is nothing to pay.</p>',
    };
  } else if (isOnlinePaymentMethod(paymentMethod)) {
    const title = ONLINE_INSTRUCTION_TITLES[paymentMethod] || 'Pay online';
    try {
      razorpay = await startRazorpayPayment(c.sb, order, payment);
      instructions = instructionsFor(paymentMethod, cfg, order);
    } catch (err) {
      warning = err instanceof Error ? err.message : 'The online payment could not be started.';
      instructions = {
        method: paymentMethod,
        title,
        lines: [warning, 'You can retry the payment from the order lookup page using your order number and email.'],
        html: `<p><strong>${escapeHtml(title)}</strong></p><p>${escapeHtml(warning)}</p><p>You can retry the payment from the order lookup page using your order number and email.</p>`,
      };
    }
  } else {
    const codHours = paymentMethod === 'cod' ? (await getShippingSettings(c.sb)).cod_reserve_hours : 24;
    instructions = instructionsFor(paymentMethod, cfg, order, codHours);
  }

  await sendOrderPlacedEmail(c.sb, order, orderItems, instructions.html);
  await sendNewOrderAdminEmail(c.sb, order, orderItems);
  if (total <= 0) await sendPaymentReceivedEmail(c.sb, order);

  const payload: Record<string, unknown> = {
    order,
    items: orderItems,
    payment: publicPayment(payment),
    instructions: publicInstructions(instructions),
    razorpay,
  };
  if (warning) payload.warning = warning;
  return json(payload, 201, c.req);
}

// ---------------------------------------------------------------------------
// POST /orders/lookup — guest order tracking by order number + email or phone
// (the site's Track an order form says "Email or phone")
// ---------------------------------------------------------------------------
function phoneMatches(stored: unknown, input: unknown): boolean {
  const a = digits(stored);
  const b = digits(input);
  if (!a || !b) return false;
  // Compare the last 10 digits so "+91 98401 68196" matches "9840168196".
  if (a.length >= 10 && b.length >= 10) return a.slice(-10) === b.slice(-10);
  return a === b;
}

async function lookupOrder(c: Ctx): Promise<Response> {
  const body = await c.body();
  const orderNo = str(body.order_no ?? body.orderNo ?? body.order).toUpperCase();
  let email = normEmail(body.email);
  let phone = str(body.phone ?? body.phone_number ?? body.phoneNumber);
  const rawContact = str(body.email_or_phone ?? body.emailOrPhone ?? body.contact);
  if (!email && !phone && rawContact) {
    if (rawContact.includes('@')) email = normEmail(rawContact);
    else phone = rawContact;
  }
  if (!orderNo || (!email && !phone)) {
    throw badRequest('Order number and email or phone are required.', 'validation_error');
  }

  const ip = clientIp(c.req);
  await enforceRateLimits(c, [
    { bucket: 'lookup_ip', key: ip, limit: 10, windowSeconds: 600 },
    { bucket: 'lookup_ip_day', key: ip, limit: 40, windowSeconds: 86400 },
  ]);
  await verifyHuman(c, body, 'order_lookup');

  const { data, error } = await c.sb.from('orders').select('*').eq('order_no', orderNo).maybeSingle();
  if (error) throw translateDbError(error);
  const order = data as OrderRow | null;
  const emailOk = !!order && !!email && order.email.toLowerCase() === email;
  const phoneOk = !!order && !!phone && phoneMatches(order.phone, phone);
  if (!order || (!emailOk && !phoneOk)) {
    throw notFound('No order found with that number and contact details.');
  }
  // Guest tracking never reveals the full address, contact details or notes.
  return json(await orderDetail(c.sb, order, { admin: false, mask: true }), 200, c.req);
}

// ---------------------------------------------------------------------------
// GET /orders — admin sees all (with filters); signed-in customers see theirs
// ---------------------------------------------------------------------------
async function listOrders(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const { limit, offset } = pagination(c.url, 50, 200);
  let query = c.sb.from('orders').select('*', { count: 'exact' }).order('placed_at', { ascending: false });

  if (!auth.isAdmin) {
    const user = requireUser(auth);
    query = query.eq('user_id', user.id);
  } else {
    const status = str(c.url.searchParams.get('status'));
    if (status) query = query.eq('status', status);
    const paymentStatus = str(c.url.searchParams.get('payment_status'));
    if (paymentStatus) query = query.eq('payment_status', paymentStatus);
    const paymentMethod = str(c.url.searchParams.get('payment_method'));
    if (paymentMethod) query = query.eq('payment_method', paymentMethod);
    const email = normEmail(c.url.searchParams.get('email'));
    if (email) query = query.eq('email', email);
    const q = sanitizeSearch(c.url.searchParams.get('q'));
    if (q) {
      query = query.or(
        `order_no.ilike.%${q}%,customer_name.ilike.%${q}%,email.ilike.%${q}%,phone.ilike.%${q}%`,
      );
    }
  }
  const from = parseIsoDate(c.url.searchParams.get('from'), 'from', false);
  if (from) query = query.gte('placed_at', from);
  const to = parseIsoDate(c.url.searchParams.get('to'), 'to', true);
  if (to) query = query.lte('placed_at', to);

  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  const rows = data ?? [];
  return json(
    {
      orders: auth.isAdmin ? rows : rows.map((row) => publicOrder(row as OrderRow)),
      total: count ?? rows.length,
      limit,
      offset,
    },
    200,
    c.req,
  );
}

// ---------------------------------------------------------------------------
// GET /orders/:id — uuid or order number; admin / owner / matching email
// ---------------------------------------------------------------------------
async function getOrder(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  if (!auth.isAdmin) {
    const ip = clientIp(c.req);
    await enforceRateLimits(c, [
      { bucket: 'order_get_ip', key: ip, limit: 30, windowSeconds: 600 },
      { bucket: 'order_get_ip_day', key: ip, limit: 100, windowSeconds: 86400 },
    ]);
  }
  const order = await fetchOrder(c.sb, c.params.id);
  assertCanViewOrder(order, auth, c.url.searchParams.get('email'));
  const owned = isOrderOwner(order, auth);
  return json(await orderDetail(c.sb, order, { admin: auth.isAdmin, mask: !auth.isAdmin && !owned }), 200, c.req);
}

// ---------------------------------------------------------------------------
// PATCH /orders/:id — admin edits internal notes (stored in admin_notes so
// they never reach the customer-facing order views)
// ---------------------------------------------------------------------------
async function updateOrder(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const order = await fetchOrder(c.sb, c.params.id);
  const body = await c.body();
  if (body.notes === undefined && body.admin_notes === undefined) {
    throw badRequest('notes is required.', 'validation_error', { field: 'notes' });
  }
  const notes = optionalStr(body.admin_notes ?? body.notes, 'Notes', 1000);
  const { data, error } = await c.sb
    .from('orders')
    .update({ admin_notes: notes })
    .eq('id', order.id)
    .select('*')
    .single();
  if (error) throw translateDbError(error);
  return json({ order: data }, 200, c.req);
}

// ---------------------------------------------------------------------------
// PATCH /orders/:id/status — admin moves the order through its lifecycle
// ---------------------------------------------------------------------------
async function setOrderStatusRoute(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const order = await fetchOrder(c.sb, c.params.id);
  const body = await c.body();
  const status = str(body.status).toLowerCase();
  if (!status) throw badRequest('status is required.', 'validation_error', { field: 'status' });
  const note = body.note === undefined || body.note === null ? null : optionalStr(body.note, 'Note', 500);
  const { data, error } = await c.sb.rpc('set_order_status', {
    p_order_id: order.id,
    p_status: status,
    p_note: note || null,
  });
  if (error) throw translateDbError(error);
  const result = (data ?? {}) as { order?: OrderRow; changed?: boolean; previous_status?: string };
  const fresh = result.order ?? order;
  if (result.changed) {
    const shipment = await fetchShipment(c.sb, fresh.id);
    await sendOrderStatusEmail(c.sb, fresh, shipment);
  }
  return json(
    { order: fresh, changed: result.changed === true, previous_status: result.previous_status ?? null },
    200,
    c.req,
  );
}

// ---------------------------------------------------------------------------
// POST /orders/:id/cancel — customer (own order, unpaid) or admin
// ---------------------------------------------------------------------------
async function cancelOrder(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  if (!auth.isAdmin) {
    const ip = clientIp(c.req);
    await enforceRateLimits(c, [
      { bucket: 'order_cancel_ip', key: ip, limit: 20, windowSeconds: 600 },
      { bucket: 'order_cancel_ip_day', key: ip, limit: 50, windowSeconds: 86400 },
    ]);
  }
  const body = await c.body();
  const order = await fetchOrder(c.sb, c.params.id);
  assertCanViewOrder(order, auth, str(body.email ?? c.url.searchParams.get('email')));
  const owned = isOrderOwner(order, auth);
  const customerView = (row: OrderRow) => (auth.isAdmin ? row : owned ? publicOrder(row) : maskedOrder(row));
  if (order.status === 'cancelled') {
    return json({ ok: true, changed: false, order: customerView(order) }, 200, c.req);
  }
  if (['shipped', 'delivered', 'returned'].includes(order.status)) {
    throw conflict('This order has already shipped. Please request a return instead.', 'invalid_transition');
  }
  if (!auth.isAdmin && order.payment_status === 'paid') {
    throw conflict('This order is already paid. Please contact the store to cancel it.', 'contact_store');
  }
  const reason = optionalStr(body.reason ?? body.note, 'Reason', 400);
  const { data, error } = await c.sb.rpc('set_order_status', {
    p_order_id: order.id,
    p_status: 'cancelled',
    p_note: reason ? `Cancelled by customer: ${reason}` : 'Cancelled by customer',
  });
  if (error) throw translateDbError(error);
  const result = (data ?? {}) as { order?: OrderRow; changed?: boolean };
  const fresh = result.order ?? order;
  if (result.changed) await sendOrderStatusEmail(c.sb, fresh, null);
  return json(
    { ok: true, changed: result.changed === true, order: customerView(fresh) },
    200,
    c.req,
  );
}

// ---------------------------------------------------------------------------
// DELETE /orders/:id — admin, cancelled orders only
// ---------------------------------------------------------------------------
async function deleteOrder(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const order = await fetchOrder(c.sb, c.params.id);
  if (order.status !== 'cancelled') {
    throw conflict('Only cancelled orders can be deleted. Cancel the order first.', 'order_not_deletable');
  }
  const { error } = await c.sb.from('orders').delete().eq('id', order.id);
  if (error) throw translateDbError(error);
  return json({ ok: true, deleted: order.id }, 200, c.req);
}
