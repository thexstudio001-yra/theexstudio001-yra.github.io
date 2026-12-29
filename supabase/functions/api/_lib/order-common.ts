// Shared helpers for orders and everything attached to them: payment method
// settings, payment instructions, order bundle loading and caller checks.
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { escapeHtml, money, notFound, translateDbError } from './http.ts';
import type { AuthInfo } from './supabase.ts';
import type { OrderItemRow, OrderRow, PaymentRow, ReturnRow, ShipmentRow } from './types.ts';
import { isUuid } from './validation.ts';

export interface PaymentMethodSettings {
  cod: { enabled: boolean; message: string };
  upi: { enabled: boolean; message: string };
  card: { enabled: boolean; message: string };
  bank_transfer: {
    enabled: boolean;
    account_name: string;
    account_number: string;
    ifsc: string;
    bank_name: string;
    branch: string;
    message: string;
  };
  razorpay: { enabled: boolean; message: string };
}

export const DEFAULT_PAYMENT_METHODS: PaymentMethodSettings = {
  cod: { enabled: true, message: 'Pay in cash when your order arrives.' },
  upi: { enabled: true, message: 'Pay instantly with Google Pay, PhonePe, Paytm or any UPI app.' },
  card: { enabled: true, message: 'Pay securely by credit or debit card (Visa, Mastercard, RuPay, Amex).' },
  bank_transfer: {
    enabled: false,
    account_name: 'Kashmir Emporium',
    account_number: '',
    ifsc: '',
    bank_name: '',
    branch: '',
    message: '',
  },
  razorpay: { enabled: true, message: 'Cards, UPI, netbanking, wallets and EMI via Razorpay.' },
};

function asString(value: unknown, fallback = ''): string {
  if (value === undefined || value === null) return fallback;
  return String(value);
}

function asBool(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function section(raw: Record<string, unknown>, key: string): Record<string, unknown> {
  const value = raw[key];
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

/** Merge a stored/partial payment_methods document with safe defaults. */
export function mergePaymentMethods(raw: unknown): PaymentMethodSettings {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  const cod = section(src, 'cod');
  const upi = section(src, 'upi');
  const card = section(src, 'card');
  const bank = section(src, 'bank_transfer');
  const rzp = section(src, 'razorpay');
  const d = DEFAULT_PAYMENT_METHODS;
  return {
    cod: {
      enabled: asBool(cod.enabled, d.cod.enabled),
      message: asString(cod.message, d.cod.message).slice(0, 300),
    },
    upi: {
      enabled: asBool(upi.enabled, d.upi.enabled),
      message: asString(upi.message, d.upi.message).slice(0, 300),
    },
    card: {
      enabled: asBool(card.enabled, d.card.enabled),
      message: asString(card.message, d.card.message).slice(0, 300),
    },
    bank_transfer: {
      enabled: asBool(bank.enabled, d.bank_transfer.enabled),
      account_name: asString(bank.account_name, d.bank_transfer.account_name).slice(0, 120),
      account_number: asString(bank.account_number, d.bank_transfer.account_number).trim().slice(0, 40),
      ifsc: asString(bank.ifsc, d.bank_transfer.ifsc).trim().toUpperCase().slice(0, 20),
      bank_name: asString(bank.bank_name, d.bank_transfer.bank_name).slice(0, 120),
      branch: asString(bank.branch, d.bank_transfer.branch).slice(0, 120),
      message: asString(bank.message, d.bank_transfer.message).slice(0, 300),
    },
    razorpay: {
      enabled: asBool(rzp.enabled, d.razorpay.enabled),
      message: asString(rzp.message, d.razorpay.message).slice(0, 300),
    },
  };
}

export async function getPaymentMethods(sb: SupabaseClient): Promise<PaymentMethodSettings> {
  const { data, error } = await sb.from('settings').select('value').eq('key', 'payment_methods').maybeSingle();
  if (error) throw translateDbError(error);
  return mergePaymentMethods(data?.value);
}

export interface StoreSettings {
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  instagram: string;
}

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  name: 'Kashmir Emporium',
  phone: '+91 98401 68196',
  whatsapp: '+919840168196',
  email: 'shibiramarts@hotmail.com',
  address: 'F 110 & F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002',
  hours: 'Daily, 9:30am-9:00pm',
  instagram: 'https://www.instagram.com/kashmir_emporium_chennai/',
};

export function mergeStoreSettings(raw: unknown): StoreSettings {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  const d = DEFAULT_STORE_SETTINGS;
  const out = {} as StoreSettings;
  for (const key of Object.keys(d) as (keyof StoreSettings)[]) {
    out[key] = asString(src[key], d[key]).trim().slice(0, key === 'address' ? 500 : 300);
  }
  if (!out.name) out.name = d.name;
  return out;
}

export async function getStoreSettings(sb: SupabaseClient): Promise<StoreSettings> {
  const { data, error } = await sb.from('settings').select('value').eq('key', 'store').maybeSingle();
  if (error) throw translateDbError(error);
  return mergeStoreSettings(data?.value);
}

export interface ShippingSettings {
  flat: number;
  free_from: number;
  /** Hours a cash-on-delivery order holds its stock and coupon before auto-cancel. */
  cod_reserve_hours: number;
}

export async function getShippingSettings(sb: SupabaseClient): Promise<ShippingSettings> {
  const { data, error } = await sb.from('settings').select('value').eq('key', 'shipping').maybeSingle();
  if (error) throw translateDbError(error);
  return mergeShippingSettings(data?.value);
}

export function mergeShippingSettings(raw: unknown): ShippingSettings {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  const flat = Number(src.flat ?? 0);
  const freeFrom = Number(src.free_from ?? 0);
  const hours = Number(src.cod_reserve_hours ?? 24);
  const reserve = Number.isFinite(hours) ? Math.min(168, Math.max(1, Math.round(hours))) : 24;
  return {
    flat: Number.isFinite(flat) && flat > 0 ? Math.round(flat * 100) / 100 : 0,
    free_from: Number.isFinite(freeFrom) && freeFrom > 0 ? Math.round(freeFrom * 100) / 100 : 0,
    cod_reserve_hours: reserve,
  };
}

// ---------------------------------------------------------------------------
// Payment instructions (returned by checkout and embedded in emails)
// ---------------------------------------------------------------------------
export interface PaymentInstructions {
  method: string;
  title: string;
  lines: string[];
  upi_link?: string;
  html: string;
}

const WHATSAPP_NOTE = 'After paying, share the payment reference or screenshot with the store on WhatsApp +91 98401 68196 (or reply to this email).';

export function instructionsFor(
  method: string,
  cfg: PaymentMethodSettings,
  order: Pick<OrderRow, 'order_no' | 'total'>,
  codReserveHours = 24,
): PaymentInstructions {
  const amount = Number(order.total);
  let title = 'Payment';
  let lines: string[] = [];

  if (method === 'cod') {
    const hours = Math.max(1, Math.round(codReserveHours || 24));
    title = 'Pay on delivery';
    lines = [
      `Pay ${money(amount)} in cash when order ${order.order_no} is delivered.`,
      'Please keep the exact amount ready for the delivery partner.',
      `Our team confirms COD orders by phone or WhatsApp; unconfirmed orders are released automatically after ${hours} hour${hours === 1 ? '' : 's'}.`,
    ];
  } else if (method === 'upi') {
    title = 'Pay by UPI';
    lines = [
      `Complete the UPI payment of ${money(amount)} for order ${order.order_no} in the Razorpay checkout window.`,
      'Choose Google Pay, PhonePe, Paytm or any other UPI app.',
    ];
  } else if (method === 'card') {
    title = 'Pay by card';
    lines = [
      `Complete the card payment of ${money(amount)} for order ${order.order_no} in the Razorpay checkout window.`,
      'Credit, debit and ATM cards (Visa, Mastercard, RuPay, Amex) are accepted.',
    ];
  } else if (method === 'bank_transfer') {
    title = 'Pay by bank transfer';
    lines = [
      `Transfer ${money(amount)} to:`,
      `Account name: ${cfg.bank_transfer.account_name}`,
      `Account number: ${cfg.bank_transfer.account_number}`,
      `IFSC: ${cfg.bank_transfer.ifsc}`,
      `${cfg.bank_transfer.bank_name}${cfg.bank_transfer.branch ? ` — ${cfg.bank_transfer.branch}` : ''}`,
      `Reference: ${order.order_no}`,
      WHATSAPP_NOTE,
    ];
  } else if (method === 'razorpay') {
    title = 'Pay online';
    lines = [`Complete the Razorpay payment for ${money(amount)} using the checkout window.`];
  }

  const html = [
    `<p style="margin:0 0 6px"><strong>${escapeHtml(title)}</strong></p>`,
    '<ul style="margin:0;padding-left:20px">',
    ...lines.map((line) => `<li>${escapeHtml(line)}</li>`),
    '</ul>',
  ].join('');

  return { method, title, lines, html };
}

// ---------------------------------------------------------------------------
// Order bundle loading
// ---------------------------------------------------------------------------
export async function fetchOrder(sb: SupabaseClient, idOrNo: string): Promise<OrderRow> {
  const ref = String(idOrNo ?? '').trim();
  if (!ref) throw notFound('Order not found.');
  const column = isUuid(ref) ? 'id' : 'order_no';
  const value = column === 'order_no' ? ref.toUpperCase() : ref;
  const { data, error } = await sb.from('orders').select('*').eq(column, value).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('Order not found.');
  return data as OrderRow;
}

export async function fetchOrderItems(sb: SupabaseClient, orderId: string): Promise<OrderItemRow[]> {
  const { data, error } = await sb
    .from('order_items')
    .select('*')
    .eq('order_id', orderId)
    .order('created_at', { ascending: true });
  if (error) throw translateDbError(error);
  return (data ?? []) as OrderItemRow[];
}

export async function fetchShipment(sb: SupabaseClient, orderId: string): Promise<ShipmentRow | null> {
  const { data, error } = await sb.from('shipments').select('*').eq('order_id', orderId).limit(1).maybeSingle();
  if (error) throw translateDbError(error);
  return (data ?? null) as ShipmentRow | null;
}

export async function fetchOrderPayments(sb: SupabaseClient, orderId: string): Promise<PaymentRow[]> {
  const { data, error } = await sb
    .from('payments')
    .select('*')
    .eq('order_id', orderId)
    .order('created_at', { ascending: false });
  if (error) throw translateDbError(error);
  return (data ?? []) as PaymentRow[];
}

export async function fetchPrimaryPayment(sb: SupabaseClient, orderId: string): Promise<PaymentRow> {
  const rows = await fetchOrderPayments(sb, orderId);
  if (rows.length === 0) throw notFound('No payment record exists for this order.');
  return rows[0];
}

export interface OrderBundle {
  order: OrderRow;
  items: OrderItemRow[];
  payment: PaymentRow | null;
  shipment: ShipmentRow | null;
  returns: ReturnRow[];
}

export async function loadOrderBundle(sb: SupabaseClient, order: OrderRow): Promise<OrderBundle> {
  const [itemsRes, paymentsRes, shipmentRes, returnsRes] = await Promise.all([
    sb.from('order_items').select('*').eq('order_id', order.id).order('created_at', { ascending: true }),
    sb.from('payments').select('*').eq('order_id', order.id).order('created_at', { ascending: false }),
    sb.from('shipments').select('*').eq('order_id', order.id).limit(1).maybeSingle(),
    sb.from('returns').select('*').eq('order_id', order.id).order('created_at', { ascending: false }),
  ]);
  const firstError = itemsRes.error || paymentsRes.error || shipmentRes.error || returnsRes.error;
  if (firstError) throw translateDbError(firstError);
  const payments = (paymentsRes.data ?? []) as PaymentRow[];
  return {
    order,
    items: (itemsRes.data ?? []) as OrderItemRow[],
    payment: payments[0] ?? null,
    shipment: (shipmentRes.data ?? null) as ShipmentRow | null,
    returns: (returnsRes.data ?? []) as ReturnRow[],
  };
}

/** Payment view for customers/guests: hides Razorpay internals and raw payloads. */
export function publicPayment(p: PaymentRow | null): Record<string, unknown> | null {
  if (!p) return null;
  return {
    id: p.id,
    order_id: p.order_id,
    provider: p.provider,
    amount: p.amount,
    status: p.status,
    upi_id: p.upi_id ?? null,
    utr: p.utr ?? null,
    bank_reference: p.bank_reference ?? null,
    proof_url: p.proof_url ?? null,
    notes: p.notes ?? '',
    verified_at: p.verified_at ?? null,
    created_at: p.created_at,
    updated_at: p.updated_at,
  };
}

/** True when the caller is an admin, the order's user, or supplied the order email. */
export function canViewOrder(order: OrderRow, auth: AuthInfo, email?: string | null): boolean {
  if (auth.isAdmin) return true;
  if (auth.user) {
    const userEmail = (auth.user.email || '').toLowerCase();
    if (order.user_id === auth.user.id) return true;
    if (userEmail && order.email.toLowerCase() === userEmail) return true;
  }
  const supplied = String(email ?? '').trim().toLowerCase();
  if (supplied && order.email.toLowerCase() === supplied) return true;
  return false;
}

/** Customer-facing order row: hides the internal admin notes column. */
export function publicOrder(order: OrderRow): OrderRow {
  if (!order || typeof order !== 'object') return order;
  const { admin_notes: _adminNotes, ...rest } = order as OrderRow & Record<string, unknown>;
  return rest as OrderRow;
}

/** Throws 404 (not 403) so order existence is not leaked to strangers. */
export function assertCanViewOrder(order: OrderRow, auth: AuthInfo, email?: string | null): void {
  if (!canViewOrder(order, auth, email)) throw notFound('Order not found.');
}

/** True only for a signed-in customer who owns this order (admin handled separately). */
export function isOrderOwner(order: OrderRow, auth: AuthInfo): boolean {
  return !!auth.user && order.user_id === auth.user.id;
}

// ---------------------------------------------------------------------------
// Guest privacy masking: order tracking by number + email/phone must not
// reveal the full delivery address, contact details or internal notes.
// ---------------------------------------------------------------------------
export function maskEmail(value: unknown): string {
  const email = String(value ?? '').trim();
  const at = email.indexOf('@');
  if (at <= 0 || at === email.length - 1) return '***';
  return `${email[0]}***@${email.slice(at + 1)}`;
}

export function maskPhone(value: unknown): string {
  const digitsOnly = String(value ?? '').replace(/\D/g, '');
  if (digitsOnly.length < 4) return '******';
  return `******${digitsOnly.slice(-4)}`;
}

export function maskedAddress(address: OrderRow['address'] | null | undefined): Record<string, string> {
  const addr = address && typeof address === 'object' ? address : {};
  return {
    city: String(addr.city ?? ''),
    state: String(addr.state ?? ''),
    pincode: String(addr.pincode ?? ''),
  };
}

/** Order row safe for guest tracking: masked contact, coarse address, no notes. */
export function maskedOrder(order: OrderRow): Record<string, unknown> {
  const base = publicOrder(order) as unknown as Record<string, unknown>;
  return {
    ...base,
    email: maskEmail(order.email),
    phone: maskPhone(order.phone),
    address: maskedAddress(order.address),
    notes: '',
  };
}

export function maskedShipment(shipment: ShipmentRow | null): Record<string, unknown> | null {
  if (!shipment) return null;
  return {
    id: shipment.id,
    order_id: shipment.order_id,
    carrier: shipment.carrier,
    tracking_number: shipment.tracking_number,
    tracking_url: shipment.tracking_url,
    status: shipment.status,
    shipped_at: shipment.shipped_at,
    delivered_at: shipment.delivered_at,
    created_at: shipment.created_at ?? null,
    updated_at: shipment.updated_at ?? null,
  };
}

export function maskedReturn(ret: ReturnRow): Record<string, unknown> {
  return { ...ret, email: maskEmail(ret.email), admin_note: '' };
}

export interface OrderDetailOptions {
  admin: boolean;
  /** Guest lookup / non-owner view: mask contact details, address and notes. */
  mask?: boolean;
}

/** Full order detail payload (order + items + payment + shipment + returns + payment instructions). */
export async function orderDetail(
  sb: SupabaseClient,
  order: OrderRow,
  opts: OrderDetailOptions,
): Promise<Record<string, unknown>> {
  const bundle = await loadOrderBundle(sb, order);
  let instructions: PaymentInstructions | null = null;
  const pendingPayment = ['pending', 'pending_verification', 'failed'].includes(order.payment_status);
  if (
    pendingPayment &&
    ['cod', 'upi', 'card', 'bank_transfer', 'razorpay'].includes(order.payment_method)
  ) {
    const cfg = await getPaymentMethods(sb);
    const enabled =
      order.payment_method === 'cod'
        ? cfg.cod.enabled
        : order.payment_method === 'upi'
        ? cfg.upi.enabled
        : order.payment_method === 'card'
        ? cfg.card.enabled
        : order.payment_method === 'bank_transfer'
        ? cfg.bank_transfer.enabled
        : cfg.razorpay.enabled;
    if (enabled) instructions = instructionsFor(order.payment_method, cfg, order, order.payment_method === 'cod' ? (await getShippingSettings(sb)).cod_reserve_hours : 24);
  }
  if (opts.admin) {
    return {
      order: bundle.order,
      items: bundle.items,
      payment: bundle.payment,
      shipment: bundle.shipment,
      returns: bundle.returns,
      instructions,
    };
  }
  if (opts.mask) {
    return {
      order: maskedOrder(bundle.order),
      items: bundle.items,
      payment: publicPayment(bundle.payment),
      shipment: maskedShipment(bundle.shipment),
      returns: bundle.returns.map(maskedReturn),
      instructions,
      privacy: 'masked',
    };
  }
  // Customer/guest view: hide internal notes on the order, shipment and returns.
  return {
    order: publicOrder(bundle.order),
    items: bundle.items,
    payment: publicPayment(bundle.payment),
    shipment: bundle.shipment
      ? { ...bundle.shipment, notes: '' }
      : null,
    returns: bundle.returns.map((r) => ({ ...r, admin_note: '' })),
    instructions,
  };
}
