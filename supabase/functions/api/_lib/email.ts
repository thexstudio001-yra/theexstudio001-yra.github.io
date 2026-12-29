// Transactional email. Every email is written to public.notifications (the
// outbox) first, then delivered with Resend when RESEND_API_KEY + EMAIL_FROM
// are configured. Without them the row is kept with status "skipped" so no
// business action ever fails because email is not set up.
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { env, siteUrl } from './env.ts';
import { escapeHtml, money } from './http.ts';
import type {
  ContactMessageRow,
  OrderItemRow,
  OrderRow,
  PaymentRow,
  RepairRequestRow,
  ReturnRow,
  ShipmentRow,
} from './types.ts';

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  cod: 'Cash on delivery',
  upi: 'UPI (Razorpay)',
  card: 'Credit / debit / ATM card (Razorpay)',
  bank_transfer: 'Bank transfer',
  razorpay: 'Razorpay (online payment)',
};

export const ORDER_STATUS_LABELS: Record<string, string> = {
  placed: 'Order placed',
  confirmed: 'Order confirmed',
  packed: 'Order packed',
  shipped: 'Order shipped',
  delivered: 'Order delivered',
  cancelled: 'Order cancelled',
  returned: 'Order returned',
};

const ORDER_STATUS_LINES: Record<string, string> = {
  placed: 'We have received your order and will confirm it as soon as payment is verified.',
  confirmed: 'Your payment is confirmed and your order is being prepared at the counter.',
  packed: 'Your pieces are packed and waiting for the courier.',
  shipped: 'Your order is on its way from Chennai.',
  delivered: 'Your order has been delivered. We hope you love it.',
  cancelled: 'Your order has been cancelled. If you have already paid, our team will process the refund to the original payment method.',
  returned: 'Your return has been recorded.',
};

function layout(title: string, body: string): string {
  let url = '';
  try {
    url = siteUrl();
  } catch {
    // SITE_URL not configured: still send the email, just without a site link.
  }
  return [
    '<!doctype html><html><body style="margin:0;padding:24px;background:#f6efe6;font-family:Georgia,\'Times New Roman\',serif;color:#2a211c">',
    '<div style="max-width:620px;margin:0 auto;background:#fffdf9;border:1px solid #e6dccd;border-radius:8px;overflow:hidden">',
    `<div style="background:#6e2b26;color:#fffdf9;padding:20px 24px">`,
    '<div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;opacity:.85">Kashmir Emporium · Chennai</div>',
    `<h1 style="margin:6px 0 0;font-size:22px;font-weight:600">${escapeHtml(title)}</h1></div>`,
    `<div style="padding:24px;font-size:15px;line-height:1.6">${body}</div>`,
    `<div style="padding:16px 24px;border-top:1px solid #e6dccd;font-size:12px;color:#7a6a5c">Kashmir Emporium, First Floor, Spencer Plaza, 769 Anna Salai, Chennai 600002 · ${
      url ? `<a href="${escapeHtml(url)}" style="color:#6e2b26">Visit the shop</a>` : 'Visit the shop'
    }</div>`,
    '</div></body></html>',
  ].join('');
}

function itemsTable(items: OrderItemRow[]): string {
  const rows = items
    .map(
      (it) =>
        `<tr><td style="padding:6px 8px;border-bottom:1px solid #efe6d9">${escapeHtml(it.name)}${
          it.variant ? `<br><span style="color:#7a6a5c;font-size:13px">${escapeHtml(it.variant)}</span>` : ''
        }</td><td style="padding:6px 8px;border-bottom:1px solid #efe6d9;text-align:center">${it.qty}</td><td style="padding:6px 8px;border-bottom:1px solid #efe6d9;text-align:right;white-space:nowrap">${money(it.line_total)}</td></tr>`,
    )
    .join('');
  return `<table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr style="text-align:left;color:#7a6a5c;font-size:12px;text-transform:uppercase;letter-spacing:.05em"><th style="padding:6px 8px">Item</th><th style="padding:6px 8px;text-align:center">Qty</th><th style="padding:6px 8px;text-align:right">Amount</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function totalsLines(order: OrderRow): string {
  const lines: string[] = [`Subtotal: ${money(order.subtotal)}`];
  if (Number(order.discount) > 0) {
    lines.push(`Discount${order.coupon_code ? ` (${escapeHtml(order.coupon_code)})` : ''}: -${money(order.discount)}`);
  }
  if (Number(order.shipping) > 0) lines.push(`Shipping: ${money(order.shipping)}`);
  lines.push(`<strong>Total: ${money(order.total)}</strong>`);
  return `<p style="margin:14px 0 0;font-size:14px">${lines.join('<br>')}</p>`;
}

function trackingHtml(shipment: ShipmentRow | null | undefined): string {
  if (!shipment || (!shipment.tracking_number && !shipment.tracking_url)) return '';
  const parts: string[] = [];
  if (shipment.carrier) parts.push(escapeHtml(shipment.carrier));
  if (shipment.tracking_number) parts.push(`Tracking no. ${escapeHtml(shipment.tracking_number)}`);
  const link = shipment.tracking_url
    ? `<br><a href="${escapeHtml(shipment.tracking_url)}" style="color:#6e2b26">Track your parcel</a>`
    : '';
  return `<p style="margin-top:12px"><strong>Shipment:</strong> ${parts.join(' · ')}${link}</p>`;
}

// ---------------------------------------------------------------------------
// Delivery + outbox
// ---------------------------------------------------------------------------
export interface OutgoingEmail {
  to: string;
  subject: string;
  html: string;
  template: string;
  orderId?: string | null;
}

interface NotificationRow {
  id: string;
  to_email: string;
  subject: string;
  body: string;
  attempts?: number | null;
}

/** Deliver (or re-deliver) a notification row through Resend. Never throws. */
export async function deliverNotification(sb: SupabaseClient, notif: NotificationRow): Promise<void> {
  const key = env('RESEND_API_KEY');
  const from = env('EMAIL_FROM');
  const attempts = Number(notif.attempts ?? 0) + 1;
  try {
    if (!key || !from) {
      await sb
        .from('notifications')
        .update({
          status: 'skipped',
          error: 'Email provider not configured (RESEND_API_KEY / EMAIL_FROM missing); kept in outbox.',
          attempts,
        })
        .eq('id', notif.id);
      return;
    }
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [notif.to_email], subject: notif.subject, html: notif.body }),
    });
    const payload = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(
        `Resend HTTP ${res.status}: ${String(payload?.message ?? JSON.stringify(payload) ?? '').slice(0, 300)}`,
      );
    }
    await sb
      .from('notifications')
      .update({
        status: 'sent',
        provider: 'resend',
        provider_id: payload?.id ? String(payload.id) : null,
        error: null,
        attempts,
        sent_at: new Date().toISOString(),
      })
      .eq('id', notif.id);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('deliverNotification failed:', message);
    try {
      await sb
        .from('notifications')
        .update({ status: 'failed', error: message.slice(0, 500), attempts })
        .eq('id', notif.id);
    } catch {
      // Best effort only.
    }
  }
}

export async function sendEmail(sb: SupabaseClient, mail: OutgoingEmail): Promise<void> {
  try {
    const to = String(mail.to ?? '').trim();
    if (!to) return;
    const { data, error } = await sb
      .from('notifications')
      .insert({
        to_email: to,
        subject: mail.subject,
        body: mail.html,
        template: mail.template,
        status: 'queued',
        order_id: mail.orderId ?? null,
      })
      .select('id, to_email, subject, body, attempts')
      .single();
    if (error || !data) {
      console.error('Could not queue email:', error?.message);
      return;
    }
    await deliverNotification(sb, data as NotificationRow);
  } catch (err) {
    console.error('sendEmail failed:', err);
  }
}

async function notifyAdmin(
  sb: SupabaseClient,
  mail: { subject: string; html: string; template: string; orderId?: string | null },
): Promise<void> {
  const to = env('ADMIN_NOTIFY_EMAIL') || env('ADMIN_EMAIL');
  if (!to) return;
  await sendEmail(sb, { to, ...mail });
}

// ---------------------------------------------------------------------------
// Customer emails
// ---------------------------------------------------------------------------
export async function sendOrderPlacedEmail(
  sb: SupabaseClient,
  order: OrderRow,
  items: OrderItemRow[],
  instructionsHtml: string,
): Promise<void> {
  const html = layout(`Order ${order.order_no} received`, [
    `<p>Dear ${escapeHtml(order.customer_name)},</p>`,
    '<p>Thank you for your order. Here is what we have noted:</p>',
    itemsTable(items),
    totalsLines(order),
    `<p style="margin:16px 0 4px"><strong>Payment method:</strong> ${escapeHtml(
      PAYMENT_METHOD_LABELS[order.payment_method] ?? order.payment_method,
    )}</p>`,
    instructionsHtml
      ? `<div style="margin-top:12px;padding:14px 16px;background:#f6efe6;border-radius:6px">${instructionsHtml}</div>`
      : '',
    order.payment_method === 'cod'
      ? '<p style="margin-top:16px">Pay in cash when your order arrives. Our team will call or WhatsApp you to confirm the order; unconfirmed COD orders are released automatically after the reservation window.</p>'
      : '<p style="margin-top:16px">We will email you again as soon as your payment is verified.</p>',
  ].join(''));
  await sendEmail(sb, {
    to: order.email,
    subject: `Order ${order.order_no} — Kashmir Emporium`,
    html,
    template: 'order_placed',
    orderId: order.id,
  });
}

export async function sendOrderStatusEmail(
  sb: SupabaseClient,
  order: OrderRow,
  shipment?: ShipmentRow | null,
): Promise<void> {
  const label = ORDER_STATUS_LABELS[order.status] ?? order.status;
  const line = ORDER_STATUS_LINES[order.status] ?? 'Your order has been updated.';
  const html = layout(label, [
    `<p>Dear ${escapeHtml(order.customer_name)},</p>`,
    `<p>${escapeHtml(line)}</p>`,
    `<p style="font-size:14px;color:#7a6a5c">Order ${escapeHtml(order.order_no)} · Placed ${escapeHtml(
      new Date(order.placed_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    )}</p>`,
    trackingHtml(shipment),
    `<p style="margin-top:14px"><strong>Total:</strong> ${money(order.total)}</p>`,
  ].join(''));
  await sendEmail(sb, {
    to: order.email,
    subject: `${label} — Order ${order.order_no}`,
    html,
    template: 'order_status',
    orderId: order.id,
  });
}

export async function sendPaymentReceivedEmail(sb: SupabaseClient, order: OrderRow): Promise<void> {
  const html = layout(`Payment confirmed for ${order.order_no}`, [
    `<p>Dear ${escapeHtml(order.customer_name)},</p>`,
    `<p>We have received ${money(order.total)} for order ${escapeHtml(order.order_no)}. Your order is confirmed and being prepared.</p>`,
    '<p>Thank you for shopping with Kashmir Emporium.</p>',
  ].join(''));
  await sendEmail(sb, {
    to: order.email,
    subject: `Payment confirmed — Order ${order.order_no}`,
    html,
    template: 'payment_received',
    orderId: order.id,
  });
}

export async function sendPaymentProofReceivedEmail(sb: SupabaseClient, order: OrderRow): Promise<void> {
  const html = layout('Payment details received', [
    `<p>Dear ${escapeHtml(order.customer_name)},</p>`,
    `<p>We have received your payment details for order ${escapeHtml(order.order_no)}. The counter will verify them and confirm your order shortly.</p>`,
  ].join(''));
  await sendEmail(sb, {
    to: order.email,
    subject: `Payment details received — Order ${order.order_no}`,
    html,
    template: 'payment_proof_received',
    orderId: order.id,
  });
}

export async function sendShipmentEmail(
  sb: SupabaseClient,
  order: OrderRow,
  shipment: ShipmentRow,
): Promise<void> {
  const html = layout(`Order ${order.order_no} is on its way`, [
    `<p>Dear ${escapeHtml(order.customer_name)},</p>`,
    '<p>Your order has been handed to the courier and is on its way from Chennai.</p>',
    trackingHtml(shipment),
    order.payment_method === 'cod' && order.payment_status !== 'paid'
      ? `<p>Please keep ${money(order.total)} ready in cash for the delivery partner.</p>`
      : '',
    `<p style="margin-top:14px"><strong>Total:</strong> ${money(order.total)}</p>`,
  ].join(''));
  await sendEmail(sb, {
    to: order.email,
    subject: `Order ${order.order_no} shipped — Kashmir Emporium`,
    html,
    template: 'shipment',
    orderId: order.id,
  });
}

const RETURN_STATUS_LINES: Record<string, string> = {
  requested: 'We have received your return request and will review it shortly.',
  approved: 'Your return request has been approved. Please pack the piece securely; we will share the return address and instructions separately.',
  rejected: 'After reviewing your request we are unable to approve this return.',
  received: 'We have received the returned piece. Your refund will be processed next.',
  refunded: 'Your refund has been processed.',
  cancelled: 'This return request has been cancelled.',
};

export async function sendReturnUpdateEmail(
  sb: SupabaseClient,
  ret: ReturnRow,
  order: OrderRow,
): Promise<void> {
  const line = RETURN_STATUS_LINES[ret.status] ?? 'Your return has been updated.';
  const refundLine =
    ret.status === 'refunded' && ret.refund_amount
      ? `<p><strong>Refund amount:</strong> ${money(ret.refund_amount)}${ret.refund_reference ? ` · Reference: ${escapeHtml(ret.refund_reference)}` : ''}</p>`
      : '';
  const html = layout(`Return ${ret.return_no} — ${ret.status}`, [
    `<p>Dear ${escapeHtml(order.customer_name)},</p>`,
    `<p>${escapeHtml(line)}</p>`,
    refundLine,
    `<p style="font-size:14px;color:#7a6a5c">Order ${escapeHtml(order.order_no)} · Return ${escapeHtml(ret.return_no)}</p>`,
  ].join(''));
  await sendEmail(sb, {
    to: order.email,
    subject: `Return ${ret.return_no} update — Kashmir Emporium`,
    html,
    template: 'return_update',
    orderId: order.id,
  });
}

export async function sendPaymentRefundedEmail(
  sb: SupabaseClient,
  order: OrderRow,
  refund: { amount: number; reference?: string | null },
): Promise<void> {
  const html = layout(`Refund processed for ${order.order_no}`, [
    `<p>Dear ${escapeHtml(order.customer_name)},</p>`,
    `<p>We have processed a refund of <strong>${money(refund.amount)}</strong> for order ${escapeHtml(order.order_no)}${
      refund.reference ? ` (reference: ${escapeHtml(refund.reference)})` : ''
    }.</p>`,
    '<p>Depending on your bank or card issuer it may take a few working days to appear on your statement.</p>',
  ].join(''));
  await sendEmail(sb, {
    to: order.email,
    subject: `Refund processed — Order ${order.order_no}`,
    html,
    template: 'payment_refunded',
    orderId: order.id,
  });
}

export async function sendPasswordResetEmail(
  sb: SupabaseClient,
  params: { to: string; name?: string; link: string },
): Promise<void> {
  const html = layout('Reset your password', [
    `<p>Dear ${escapeHtml(params.name || 'customer')},</p>`,
    '<p>We received a request to reset the password for your Kashmir Emporium account. Use the button below to choose a new password. The link can only be used once.</p>',
    `<p style="margin:20px 0"><a href="${escapeHtml(params.link)}" style="background:#6e2b26;color:#fffdf9;padding:12px 20px;border-radius:6px;text-decoration:none">Reset your password</a></p>`,
    '<p style="font-size:13px;color:#7a6a5c">If you did not ask for this, you can ignore this email; your password will stay the same.</p>',
  ].join(''));
  await sendEmail(sb, {
    to: params.to,
    subject: 'Reset your Kashmir Emporium password',
    html,
    template: 'password_reset',
  });
}

export async function sendVerificationEmail(
  sb: SupabaseClient,
  params: { to: string; name?: string; link: string },
): Promise<void> {
  const html = layout('Verify your email', [
    `<p>Dear ${escapeHtml(params.name || 'customer')},</p>`,
    '<p>Thank you for creating a Kashmir Emporium account. Please confirm your email address to activate sign-in. This link can only be used once and expires in 24 hours.</p>',
    `<p style="margin:20px 0"><a href="${escapeHtml(params.link)}" style="background:#6e2b26;color:#fffdf9;padding:12px 20px;border-radius:6px;text-decoration:none">Verify my email</a></p>`,
    '<p style="font-size:13px;color:#7a6a5c">If the button does not work, copy this link into your browser:<br><span style="word-break:break-all">' +
      escapeHtml(params.link) +
      '</span></p>',
    '<p style="font-size:13px;color:#7a6a5c">If you did not create this account, you can ignore this email.</p>',
  ].join(''));
  await sendEmail(sb, {
    to: params.to,
    subject: 'Verify your email — Kashmir Emporium',
    html,
    template: 'email_verification',
  });
}

// ---------------------------------------------------------------------------
// Admin notifications
// ---------------------------------------------------------------------------
export async function sendNewOrderAdminEmail(
  sb: SupabaseClient,
  order: OrderRow,
  items: OrderItemRow[],
): Promise<void> {
  const addr = order.address ?? {};
  const html = layout(`New order ${order.order_no}`, [
    `<p><strong>${escapeHtml(order.customer_name)}</strong> · ${escapeHtml(order.email)} · ${escapeHtml(order.phone)}</p>`,
    `<p>${escapeHtml([addr.door, addr.address, addr.city, addr.state, addr.pincode].filter(Boolean).join(', '))}</p>`,
    itemsTable(items),
    totalsLines(order),
    `<p style="margin-top:14px"><strong>Payment:</strong> ${escapeHtml(
      PAYMENT_METHOD_LABELS[order.payment_method] ?? order.payment_method,
    )} (${escapeHtml(order.payment_status)})</p>`,
    order.address?.notes ? `<p><strong>Notes:</strong> ${escapeHtml(order.address.notes)}</p>` : '',
  ].join(''));
  await notifyAdmin(sb, {
    subject: `New order ${order.order_no} — ${money(order.total)}`,
    html,
    template: 'admin_new_order',
    orderId: order.id,
  });
}

export async function sendPaymentProofAdminEmail(
  sb: SupabaseClient,
  order: OrderRow,
  payment: PaymentRow,
): Promise<void> {
  const html = layout(`Payment proof submitted — ${order.order_no}`, [
    `<p><strong>${escapeHtml(order.customer_name)}</strong> · ${escapeHtml(order.email)} · ${escapeHtml(order.phone)}</p>`,
    `<p><strong>Order:</strong> ${escapeHtml(order.order_no)} · <strong>Amount:</strong> ${money(order.total)}</p>`,
    `<p><strong>Method:</strong> ${escapeHtml(order.payment_method)}</p>`,
    payment.utr ? `<p><strong>UTR:</strong> ${escapeHtml(payment.utr)}</p>` : '',
    payment.bank_reference ? `<p><strong>Bank reference:</strong> ${escapeHtml(payment.bank_reference)}</p>` : '',
    payment.upi_id ? `<p><strong>Payer UPI:</strong> ${escapeHtml(payment.upi_id)}</p>` : '',
    payment.proof_url ? `<p><strong>Proof:</strong> <a href="${escapeHtml(payment.proof_url)}">${escapeHtml(payment.proof_url)}</a></p>` : '',
    payment.notes ? `<p><strong>Note:</strong> ${escapeHtml(payment.notes)}</p>` : '',
    `<p>Verify the payment and mark it paid with <code>PATCH /payments/${escapeHtml(payment.id)}/verify</code>.</p>`,
  ].join(''));
  await notifyAdmin(sb, {
    subject: `Payment proof ${order.order_no} — ${money(order.total)}`,
    html,
    template: 'admin_payment_proof',
    orderId: order.id,
  });
}

export async function sendReturnRequestedAdminEmail(
  sb: SupabaseClient,
  ret: ReturnRow,
  order: OrderRow,
): Promise<void> {
  const html = layout(`Return requested — ${ret.return_no}`, [
    `<p><strong>${escapeHtml(order.customer_name)}</strong> · ${escapeHtml(order.email)}</p>`,
    `<p><strong>Order:</strong> ${escapeHtml(order.order_no)} · <strong>Return:</strong> ${escapeHtml(ret.return_no)}</p>`,
    `<p><strong>Reason:</strong> ${escapeHtml(ret.reason)}</p>`,
    ret.details ? `<p><strong>Details:</strong> ${escapeHtml(ret.details)}</p>` : '',
    ret.order_item_id ? `<p><strong>Item:</strong> ${escapeHtml(ret.order_item_id)}</p>` : '<p><strong>Scope:</strong> whole order</p>',
    `<p>Review it with <code>PATCH /returns/${escapeHtml(ret.id)}</code>.</p>`,
  ].join(''));
  await notifyAdmin(sb, {
    subject: `Return requested ${ret.return_no} — Order ${order.order_no}`,
    html,
    template: 'admin_return_requested',
    orderId: order.id,
  });
}

export async function sendContactAdminEmail(sb: SupabaseClient, msg: ContactMessageRow): Promise<void> {
  const html = layout('New contact message', [
    `<p><strong>${escapeHtml(msg.name)}</strong>${msg.email ? ` · ${escapeHtml(msg.email)}` : ''}${msg.phone ? ` · ${escapeHtml(msg.phone)}` : ''}</p>`,
    msg.subject ? `<p><strong>Subject:</strong> ${escapeHtml(msg.subject)}</p>` : '',
    `<p style="white-space:pre-wrap">${escapeHtml(msg.message)}</p>`,
    `<p>Reply with <code>PATCH /contact-messages/${escapeHtml(msg.id)}</code>.</p>`,
  ].join(''));
  await notifyAdmin(sb, { subject: `New message from ${msg.name}`, html, template: 'admin_contact' });
}

// ---------------------------------------------------------------------------
// Repair requests (Care & repair page)
// ---------------------------------------------------------------------------
const REPAIR_STATUS_LINES: Record<string, string> = {
  requested: 'We have received your repair request and will take a look shortly.',
  reviewing: 'The counter is reviewing your repair request.',
  quoted: 'We have assessed the piece and shared a quote for the repair.',
  approved: 'The quote has been approved and your repair is queued.',
  in_progress: 'Work on your repair is under way.',
  completed: 'Your repair is complete. We will be in touch about collection or dispatch.',
  declined: 'After looking at the piece we are unable to take on this repair.',
  cancelled: 'This repair request has been cancelled.',
};

export async function sendRepairUpdateEmail(sb: SupabaseClient, repair: RepairRequestRow): Promise<void> {
  if (!repair.email) return;
  const line = REPAIR_STATUS_LINES[repair.status] ?? 'Your repair request has been updated.';
  const quoteLine =
    repair.status === 'quoted' && repair.quote_amount !== null && repair.quote_amount !== undefined
      ? `<p><strong>Quote:</strong> ${money(repair.quote_amount)}</p>`
      : '';
  const html = layout(`Repair ${repair.repair_no} — ${repair.status.replace(/_/g, ' ')}`, [
    `<p>Dear ${escapeHtml(repair.name)},</p>`,
    `<p>${escapeHtml(line)}</p>`,
    quoteLine,
    `<p style="font-size:14px;color:#7a6a5c">Repair ${escapeHtml(repair.repair_no)} · ${escapeHtml(repair.item)}</p>`,
  ].join(''));
  await sendEmail(sb, {
    to: repair.email,
    subject: `Repair ${repair.repair_no} update — Kashmir Emporium`,
    html,
    template: 'repair_update',
  });
}

export async function sendRepairRequestedAdminEmail(sb: SupabaseClient, repair: RepairRequestRow): Promise<void> {
  const contact = [repair.email, repair.phone]
    .filter(Boolean)
    .map((v) => escapeHtml(v))
    .join(' · ');
  const photos =
    Array.isArray(repair.photo_urls) && repair.photo_urls.length > 0
      ? `<p><strong>Photos:</strong> ${repair.photo_urls
          .map((u) => `<a href="${escapeHtml(u)}">${escapeHtml(u)}</a>`)
          .join(' · ')}</p>`
      : '';
  const html = layout(`Repair requested — ${repair.repair_no}`, [
    `<p><strong>${escapeHtml(repair.name)}</strong>${contact ? ` · ${contact}` : ''}</p>`,
    `<p><strong>Repair:</strong> ${escapeHtml(repair.repair_no)} · <strong>Craft:</strong> ${escapeHtml(repair.craft)}</p>`,
    `<p><strong>Item:</strong> ${escapeHtml(repair.item)}</p>`,
    `<p><strong>Issue:</strong> ${escapeHtml(repair.issue)}</p>`,
    repair.details ? `<p><strong>Details:</strong> ${escapeHtml(repair.details)}</p>` : '',
    repair.order_no ? `<p><strong>Order:</strong> ${escapeHtml(repair.order_no)}</p>` : '',
    repair.product_id ? `<p><strong>Product:</strong> ${escapeHtml(repair.product_id)}</p>` : '',
    photos,
    `<p>Review it with <code>PATCH /repair-requests/${escapeHtml(repair.id)}</code>.</p>`,
  ].join(''));
  await notifyAdmin(sb, {
    subject: `Repair requested ${repair.repair_no} — ${repair.craft}`,
    html,
    template: 'admin_repair_requested',
  });
}
