// Store settings: public view for the storefront (store profile, enabled
// payment methods with their instructions, shipping) and admin editing.
// Cash on delivery, UPI, card and online payment are handled here; UPI and
// card are processed online through Razorpay and need Razorpay available.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { badRequest, json, notFound, translateDbError } from './http.ts';
import {
  DEFAULT_PAYMENT_METHODS,
  DEFAULT_STORE_SETTINGS,
  getPaymentMethods,
  getStoreSettings,
  mergePaymentMethods,
  mergeShippingSettings,
  mergeStoreSettings,
  type PaymentMethodSettings,
  type ShippingSettings,
  type StoreSettings,
} from './order-common.ts';
import { razorpayAvailable } from './razorpay.ts';
import { requireAdmin } from './supabase.ts';
import { digits, isEmail, optionalStr, parseBool, parseNumber } from './validation.ts';

const KEYS = ['payment_methods', 'shipping', 'store'] as const;
type SettingKey = (typeof KEYS)[number];

export function registerSettingsRoutes(router: Router): void {
  router.get('/settings', publicSettings);
  router.get('/admin/settings', adminSettings);
  router.put('/settings/:key', saveSetting);
  router.patch('/settings/:key', saveSetting);
}

async function readSetting(sb: SupabaseClient, key: string): Promise<unknown> {
  const { data, error } = await sb.from('settings').select('value').eq('key', key).maybeSingle();
  if (error) throw translateDbError(error);
  return data?.value ?? {};
}

// GET /settings — public, sanitised view
async function publicSettings(c: Ctx): Promise<Response> {
  const [methods, shipping, store] = await Promise.all([
    getPaymentMethods(c.sb),
    readSetting(c.sb, 'shipping').then(mergeShippingSettings),
    getStoreSettings(c.sb),
  ]);

  const payment_methods: Record<string, unknown> = {
    cod: { enabled: methods.cod.enabled, message: methods.cod.message || '' },
    upi: { enabled: methods.upi.enabled, message: methods.upi.message || '' },
    card: { enabled: methods.card.enabled, message: methods.card.message || '' },
    razorpay: { enabled: methods.razorpay.enabled, message: methods.razorpay.message || '' },
    bank_transfer: methods.bank_transfer.enabled
      ? {
          enabled: true,
          account_name: methods.bank_transfer.account_name,
          account_number: methods.bank_transfer.account_number,
          ifsc: methods.bank_transfer.ifsc,
          bank_name: methods.bank_transfer.bank_name,
          branch: methods.bank_transfer.branch,
          message: methods.bank_transfer.message || '',
        }
      : { enabled: false, message: methods.bank_transfer.message || '' },
  };

  return json({ store, shipping, payment_methods }, 200, c.req);
}

// GET /admin/settings — full documents
async function adminSettings(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { data, error } = await c.sb.from('settings').select('key, value, updated_at').in('key', KEYS as unknown as string[]);
  if (error) throw translateDbError(error);
  const rows = new Map((data ?? []).map((row: any) => [row.key, row]));
  const pick = (key: SettingKey) => rows.get(key) ?? { key, value: null, updated_at: null };
  return json(
    {
      payment_methods: mergePaymentMethods(pick('payment_methods').value ?? DEFAULT_PAYMENT_METHODS),
      shipping: mergeShippingSettings(pick('shipping').value),
      store: mergeStoreSettings(pick('store').value ?? DEFAULT_STORE_SETTINGS),
      updated_at: {
        payment_methods: pick('payment_methods').updated_at,
        shipping: pick('shipping').updated_at,
        store: pick('store').updated_at,
      },
    },
    200,
    c.req,
  );
}

// ---------------------------------------------------------------------------
// Validation / normalisation for each settings document
// ---------------------------------------------------------------------------
function asObject(value: unknown, field: string): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw badRequest(`${field} must be a JSON object.`, 'validation_error', { field });
  }
  return value as Record<string, unknown>;
}

function section(body: Record<string, unknown>, key: string): Record<string, unknown> | null {
  if (!Object.prototype.hasOwnProperty.call(body, key) || body[key] === undefined || body[key] === null) return null;
  return asObject(body[key], key);
}

function savePaymentMethods(raw: unknown, existing: PaymentMethodSettings): PaymentMethodSettings {
  const body = asObject(raw, 'payment_methods');

  const cod = { ...existing.cod };
  const codIn = section(body, 'cod');
  if (codIn) {
    if (codIn.enabled !== undefined) cod.enabled = parseBool(codIn.enabled, existing.cod.enabled);
    if (codIn.message !== undefined) cod.message = optionalStr(codIn.message, 'cod.message', 300);
  }

  const upi = { ...existing.upi };
  const upiIn = section(body, 'upi');
  if (upiIn) {
    if (upiIn.enabled !== undefined) {
      const enabled = parseBool(upiIn.enabled, existing.upi.enabled);
      if (enabled && !existing.upi.enabled && !razorpayAvailable()) {
        throw badRequest(
          'UPI payments need Razorpay. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET (or MOCK_PAYMENTS=true locally) before enabling UPI.',
          'razorpay_unavailable',
        );
      }
      upi.enabled = enabled;
    }
    if (upiIn.message !== undefined) upi.message = optionalStr(upiIn.message, 'upi.message', 300);
  }

  const card = { ...existing.card };
  const cardIn = section(body, 'card');
  if (cardIn) {
    if (cardIn.enabled !== undefined) {
      const enabled = parseBool(cardIn.enabled, existing.card.enabled);
      if (enabled && !existing.card.enabled && !razorpayAvailable()) {
        throw badRequest(
          'Card payments need Razorpay. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET (or MOCK_PAYMENTS=true locally) before enabling card payments.',
          'razorpay_unavailable',
        );
      }
      card.enabled = enabled;
    }
    if (cardIn.message !== undefined) card.message = optionalStr(cardIn.message, 'card.message', 300);
  }

  const bank = { ...existing.bank_transfer };
  const bankIn = section(body, 'bank_transfer');
  if (bankIn) {
    if (bankIn.enabled !== undefined) bank.enabled = parseBool(bankIn.enabled, existing.bank_transfer.enabled);
    if (bankIn.account_name !== undefined) {
      bank.account_name = optionalStr(bankIn.account_name, 'bank_transfer.account_name', 120) || DEFAULT_PAYMENT_METHODS.bank_transfer.account_name;
    }
    if (bankIn.account_number !== undefined) bank.account_number = digits(optionalStr(bankIn.account_number, 'bank_transfer.account_number', 40));
    if (bankIn.ifsc !== undefined) bank.ifsc = optionalStr(bankIn.ifsc, 'bank_transfer.ifsc', 20).toUpperCase();
    if (bankIn.bank_name !== undefined) bank.bank_name = optionalStr(bankIn.bank_name, 'bank_transfer.bank_name', 120);
    if (bankIn.branch !== undefined) bank.branch = optionalStr(bankIn.branch, 'bank_transfer.branch', 120);
    if (bankIn.message !== undefined) bank.message = optionalStr(bankIn.message, 'bank_transfer.message', 300);
  }
  if (bank.enabled) {
    if (!bank.account_name || !bank.account_number || !bank.ifsc || !bank.bank_name) {
      throw badRequest(
        'Fill in account name, account number, IFSC and bank name before enabling bank transfer.',
        'validation_error',
        { field: 'bank_transfer' },
      );
    }
    if (bank.account_number.length < 6) {
      throw badRequest('Account number must be at least 6 digits.', 'validation_error', { field: 'bank_transfer.account_number' });
    }
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(bank.ifsc)) {
      throw badRequest('IFSC must look like SBIN0001234 (4 letters, 0, 6 alphanumeric).', 'validation_error', { field: 'bank_transfer.ifsc' });
    }
  }

  const razorpay = { ...existing.razorpay };
  const rzpIn = section(body, 'razorpay');
  if (rzpIn) {
    if (rzpIn.enabled !== undefined) {
      const enabled = parseBool(rzpIn.enabled, existing.razorpay.enabled);
      if (enabled && !existing.razorpay.enabled && !razorpayAvailable()) {
        throw badRequest(
          'Razorpay cannot be enabled until RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are configured (or MOCK_PAYMENTS=true locally).',
          'razorpay_unavailable',
        );
      }
      razorpay.enabled = enabled;
    }
    if (rzpIn.message !== undefined) razorpay.message = optionalStr(rzpIn.message, 'razorpay.message', 300);
  }

  return mergePaymentMethods({ cod, upi, card, bank_transfer: bank, razorpay });
}

function saveShipping(raw: unknown, existing: ShippingSettings): ShippingSettings {
  const body = asObject(raw, 'shipping');
  const flat = body.flat !== undefined ? parseNumber(body.flat, 'shipping.flat', { min: 0, max: 1000000 }) ?? 0 : existing.flat;
  const freeFrom = body.free_from !== undefined ? parseNumber(body.free_from, 'shipping.free_from', { min: 0, max: 10000000 }) ?? 0 : existing.free_from;
  let codReserve = existing.cod_reserve_hours;
  if (body.cod_reserve_hours !== undefined) {
    const parsed = parseNumber(body.cod_reserve_hours, 'shipping.cod_reserve_hours', { min: 1, max: 168 });
    codReserve = parsed === null ? existing.cod_reserve_hours : Math.round(parsed);
  }
  return mergeShippingSettings({ flat, free_from: freeFrom, cod_reserve_hours: codReserve });
}

function saveStore(raw: unknown, existing: StoreSettings): StoreSettings {
  const body = asObject(raw, 'store');
  const next = { ...existing };
  const fields: (keyof StoreSettings)[] = ['name', 'phone', 'whatsapp', 'email', 'address', 'hours', 'instagram'];
  for (const key of fields) {
    if (body[key] !== undefined) {
      const max = key === 'address' ? 500 : 300;
      next[key] = optionalStr(body[key], `store.${key}`, max);
    }
  }
  if (!next.name) throw badRequest('store.name is required.', 'validation_error', { field: 'store.name' });
  if (next.email && !isEmail(next.email)) {
    throw badRequest('store.email must be a valid email address.', 'validation_error', { field: 'store.email' });
  }
  if (next.instagram && !/^https?:\/\/\S+$/i.test(next.instagram)) {
    throw badRequest('store.instagram must be a valid http(s) link.', 'validation_error', { field: 'store.instagram' });
  }
  return next;
}

// PUT/PATCH /settings/:key — admin
async function saveSetting(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const key = c.params.key as SettingKey;
  if (!KEYS.includes(key)) throw notFound('Unknown settings key. Use payment_methods, shipping or store.');
  const body = await c.body();
  let value: unknown;

  if (key === 'payment_methods') {
    value = savePaymentMethods(body, await getPaymentMethods(c.sb));
  } else if (key === 'shipping') {
    value = saveShipping(body, mergeShippingSettings(await readSetting(c.sb, 'shipping')));
  } else {
    value = saveStore(body, await getStoreSettings(c.sb));
  }

  const { data, error } = await c.sb
    .from('settings')
    .upsert({ key, value }, { onConflict: 'key' })
    .select('key, value, updated_at')
    .single();
  if (error) throw translateDbError(error);
  return json({ key: data.key, value: data.value, updated_at: data.updated_at }, 200, c.req);
}
