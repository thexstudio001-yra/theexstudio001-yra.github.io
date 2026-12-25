// Admin account management. Admins can view profiles; only superadmins
// (profiles.role = 'superadmin' or listed in ADMIN_EMAILS) can create admins
// or change roles / active status. Superadmin accounts themselves are managed
// through ADMIN_EMAILS / the database, not through this API.
import type { Ctx, Router } from './router.ts';
import { ApiError, badRequest, conflict, forbidden, json, notFound, translateDbError } from './http.ts';
import { requireAdmin, requireSuperadmin, type ProfileRow } from './supabase.ts';
import {
  digits,
  isUuid,
  optionalStr,
  pagination,
  parseBool,
  sanitizeSearch,
  str,
} from './validation.ts';

export function registerAdminRoutes(router: Router): void {
  router.get('/admin/users', listUsers);
  router.get('/admin/users/:id', getUser);
  router.post('/admin/users', createUser);
  router.patch('/admin/users/:id', updateUser);
  router.delete('/admin/users/:id', deleteUser);
}

function userOut(row: ProfileRow): Record<string, unknown> {
  return {
    id: row.id,
    email: row.email,
    full_name: row.full_name ?? '',
    phone: row.phone ?? null,
    role: row.role,
    is_active: row.is_active !== false,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function parsePhone(value: unknown): string | null {
  const raw = str(value);
  if (!raw) return null;
  const d = digits(raw);
  if (d.length < 10 || d.length > 15) {
    throw badRequest('Phone must be a valid phone number.', 'validation_error', { field: 'phone' });
  }
  return raw;
}

async function loadProfile(sb: Ctx['sb'], id: string): Promise<ProfileRow> {
  if (!isUuid(id)) throw notFound('User not found.');
  const { data, error } = await sb.from('profiles').select('*').eq('id', id).maybeSingle();
  if (error) throw translateDbError(error);
  if (!data) throw notFound('User not found.');
  return data as ProfileRow;
}

async function listUsers(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const { limit, offset } = pagination(c.url, 50, 200);
  let query = c.sb.from('profiles').select('*', { count: 'exact' }).order('created_at', { ascending: false });
  const role = str(c.url.searchParams.get('role'));
  if (role) query = query.eq('role', role);
  const active = c.url.searchParams.get('is_active');
  if (active !== null && active !== '') query = query.eq('is_active', parseBool(active, true));
  const q = sanitizeSearch(c.url.searchParams.get('q'));
  if (q) query = query.or(`email.ilike.%${q}%,full_name.ilike.%${q}%,phone.ilike.%${q}%`);
  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw translateDbError(error);
  return json(
    { users: (data ?? []).map((row) => userOut(row as ProfileRow)), total: count ?? (data ?? []).length, limit, offset },
    200,
    c.req,
  );
}

async function getUser(c: Ctx): Promise<Response> {
  await requireAdmin(await c.auth());
  const profile = await loadProfile(c.sb, c.params.id);
  const { count: orderCount } = await c.sb
    .from('orders')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', profile.id);
  return json({ user: { ...userOut(profile), orders: orderCount ?? 0 } }, 200, c.req);
}

// POST /admin/users — superadmin creates an admin (or customer) account
async function createUser(c: Ctx): Promise<Response> {
  const admin = requireSuperadmin(await c.auth());
  const body = await c.body();
  const email = str(body.email).trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw badRequest('Email must be a valid email address.', 'validation_error', { field: 'email' });
  }
  const password = typeof body.password === 'string' ? body.password : '';
  if (password.length < 8 || password.length > 72) {
    throw badRequest('Password must be 8–72 characters.', 'validation_error', { field: 'password' });
  }
  const role = str(body.role).toLowerCase() || 'admin';
  if (!['admin', 'customer'].includes(role)) {
    throw badRequest('role must be "admin" or "customer". Superadmins are configured via ADMIN_EMAILS.', 'validation_error', { field: 'role' });
  }
  const fullName = optionalStr(body.full_name ?? body.fullName, 'Full name', 120);
  const phone = parsePhone(body.phone);

  const { data, error } = await c.sb.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName, phone },
  });
  if (error || !data?.user) {
    const msg = String(error?.message ?? '');
    if (error?.code === 'user_already_exists' || error?.code === 'email_exists' || error?.status === 422 || /already|exists/i.test(msg)) {
      throw conflict('An account with that email already exists.', 'email_taken');
    }
    if (/password/i.test(msg)) throw badRequest('That password is not allowed. Choose a stronger password.', 'weak_password');
    console.error('admin createUser failed:', error?.status, error?.code, msg);
    throw new ApiError(502, 'Could not create the account right now. Please try again.', 'auth_error');
  }

  const { data: profile, error: profileError } = await c.sb
    .from('profiles')
    .upsert({ id: data.user.id, email, full_name: fullName, phone, role, is_active: true }, { onConflict: 'id' })
    .select('*')
    .single();
  if (profileError) throw translateDbError(profileError);
  return json({ user: userOut(profile as ProfileRow), created_by: admin.id }, 201, c.req);
}

// PATCH /admin/users/:id — superadmin edits role / active / profile fields
async function updateUser(c: Ctx): Promise<Response> {
  const admin = requireSuperadmin(await c.auth());
  const target = await loadProfile(c.sb, c.params.id);
  const body = await c.body();
  const patch: Record<string, unknown> = {};
  let nextActive: boolean | null = null;

  if (body.role !== undefined) {
    const role = str(body.role).toLowerCase();
    if (!['customer', 'admin'].includes(role)) {
      throw badRequest('role must be "customer" or "admin". Superadmins are configured via ADMIN_EMAILS.', 'validation_error', { field: 'role' });
    }
    if (target.role === 'superadmin') {
      throw forbidden('Superadmin accounts are managed through ADMIN_EMAILS / the database.');
    }
    if (target.id === admin.id && role !== target.role) {
      throw badRequest('You cannot change your own role.', 'validation_error', { field: 'role' });
    }
    if (role !== target.role) patch.role = role;
  }
  if (body.is_active !== undefined) {
    const active = parseBool(body.is_active, target.is_active !== false);
    if (target.role === 'superadmin') {
      throw forbidden('Superadmin accounts are managed through ADMIN_EMAILS / the database.');
    }
    if (target.id === admin.id && !active) {
      throw badRequest('You cannot deactivate your own account.', 'validation_error', { field: 'is_active' });
    }
    if (active !== (target.is_active !== false)) {
      patch.is_active = active;
      nextActive = active;
    }
  }
  if (body.full_name !== undefined || body.fullName !== undefined) {
    patch.full_name = optionalStr(body.full_name ?? body.fullName, 'Full name', 120);
  }
  if (body.phone !== undefined) patch.phone = parsePhone(body.phone);

  if (Object.keys(patch).length === 0) return json({ user: userOut(target) }, 200, c.req);

  const { data, error } = await c.sb.from('profiles').update(patch).eq('id', target.id).select('*').single();
  if (error) throw translateDbError(error);

  if (nextActive !== null) {
    // Block / unblock sign-in at the Auth level so deactivated users cannot obtain a session.
    const { error: banError } = await c.sb.auth.admin.updateUserById(target.id, {
      ban_duration: nextActive ? 'none' : '876000h',
    });
    if (banError) console.error('updateUser ban update failed:', banError.message);
  }
  return json({ user: userOut(data as ProfileRow) }, 200, c.req);
}

// DELETE /admin/users/:id — superadmin removes an account
async function deleteUser(c: Ctx): Promise<Response> {
  const admin = requireSuperadmin(await c.auth());
  const target = await loadProfile(c.sb, c.params.id);
  if (target.role === 'superadmin') {
    throw forbidden('Superadmin accounts are managed through ADMIN_EMAILS / the database.');
  }
  if (target.id === admin.id) throw badRequest('You cannot delete your own account.', 'validation_error');
  const { error } = await c.sb.auth.admin.deleteUser(target.id);
  if (error) {
    const msg = String(error.message ?? '');
    if (error.status === 404 || /not found/i.test(msg)) throw notFound('User not found in auth.');
    console.error('deleteUser failed:', error.status, msg);
    throw new ApiError(502, 'Could not delete the account right now. Please try again.', 'auth_error');
  }
  return json({ ok: true, deleted: target.id }, 200, c.req);
}
