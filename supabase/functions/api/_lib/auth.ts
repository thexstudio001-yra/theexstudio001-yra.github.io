// Customer accounts: register, login, logout, token refresh, profile,
// password change/reset and forgot-password. Supabase Auth stores credentials;
// public.profiles (kept in sync by triggers) stores role and profile fields.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { env, siteUrl } from './env.ts';
import { sendPasswordResetEmail } from './email.ts';
import { ApiError, badRequest, conflict, forbidden, json, translateDbError, unauthorized } from './http.ts';
import { anonClient, requireUser, type AuthInfo, type ProfileRow } from './supabase.ts';
import { digits, optionalStr, requireEmail, str } from './validation.ts';

export function registerAuthRoutes(router: Router): void {
  router.post('/auth/register', register);
  router.post('/auth/login', login);
  router.post('/auth/logout', logout);
  router.post('/auth/refresh', refresh);
  router.get('/auth/me', me);
  router.patch('/auth/me', updateMe);
  router.post('/auth/change-password', changePassword);
  router.post('/auth/forgot-password', forgotPassword);
  router.post('/auth/reset-password', resetPassword);
}

function requirePassword(value: unknown, field = 'Password'): string {
  const password = typeof value === 'string' ? value : '';
  if (password.length < 8) {
    throw badRequest(`${field} must be at least 8 characters.`, 'validation_error', { field });
  }
  if (password.length > 72) {
    throw badRequest(`${field} must be at most 72 characters.`, 'validation_error', { field });
  }
  return password;
}

function optionalPhone(value: unknown, field = 'Phone'): string | null {
  const raw = str(value);
  if (!raw) return null;
  const d = digits(raw);
  if (d.length < 10 || d.length > 15) {
    throw badRequest(`${field} must be a valid phone number.`, 'validation_error', { field });
  }
  return raw;
}

function profileOut(row: ProfileRow): Record<string, unknown> {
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

function sessionOut(session: {
  access_token?: string;
  refresh_token?: string;
  token_type?: string;
  expires_in?: number;
  expires_at?: number;
} | null | undefined): Record<string, unknown> | null {
  if (!session?.access_token) return null;
  return {
    access_token: session.access_token,
    refresh_token: session.refresh_token ?? '',
    token_type: session.token_type ?? 'bearer',
    expires_in: session.expires_in ?? 3600,
    expires_at: session.expires_at ?? null,
  };
}

async function loadProfile(
  sb: SupabaseClient,
  user: { id: string; email: string },
  metadata: Record<string, unknown>,
): Promise<ProfileRow> {
  const { data, error } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (error) throw translateDbError(error);
  if (data) return data as ProfileRow;
  // Self-heal users created before the trigger existed.
  const fullName = str(metadata.full_name);
  const phone = str(metadata.phone) || null;
  const healed = await sb
    .from('profiles')
    .upsert({ id: user.id, email: user.email, full_name: fullName, phone }, { onConflict: 'id' })
    .select('*')
    .single();
  if (healed.error) throw translateDbError(healed.error);
  return healed.data as ProfileRow;
}

function authErrorMessage(error: { message?: string; code?: string; status?: number } | null): string {
  return String(error?.message ?? '');
}

// ---------------------------------------------------------------------------
// POST /auth/register
// ---------------------------------------------------------------------------
async function register(c: Ctx): Promise<Response> {
  const body = await c.body();
  const email = requireEmail(body.email);
  const password = requirePassword(body.password);
  const fullName = optionalStr(body.full_name ?? body.fullName ?? body.name, 'Full name', 120);
  const phone = optionalPhone(body.phone);

  const { data, error } = await c.sb.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName, phone },
  });
  if (error || !data?.user) {
    const msg = authErrorMessage(error);
    if (
      error?.code === 'user_already_exists' ||
      error?.code === 'email_exists' ||
      error?.status === 422 ||
      /already|registered|exists/i.test(msg)
    ) {
      // Do not confirm whether the email is taken (account enumeration).
      throw conflict(
        'That registration could not be completed. If you already have an account, please sign in instead.',
        'register_failed',
      );
    }
    if (/password/i.test(msg)) throw badRequest('That password is not allowed. Choose a stronger password.', 'weak_password');
    console.error('register createUser failed:', error?.status, error?.code, msg);
    throw new ApiError(502, 'Could not create the account right now. Please try again.', 'auth_error');
  }

  const authUser = data.user;
  // The auth trigger creates the profile; upserting keeps this working on projects without it.
  const { error: profileError } = await c.sb
    .from('profiles')
    .upsert({ id: authUser.id, email, full_name: fullName, phone }, { onConflict: 'id', ignoreDuplicates: true });
  if (profileError) console.error('register profile upsert failed:', profileError.message);

  const profile = await loadProfile(c.sb, { id: authUser.id, email }, { full_name: fullName, phone });

  let session: Record<string, unknown> | null = null;
  try {
    const { data: signin, error: signinError } = await anonClient().auth.signInWithPassword({ email, password });
    if (!signinError && signin?.session) session = sessionOut(signin.session);
  } catch (err) {
    console.error('register auto sign-in failed:', err);
  }

  return json({ user: { id: authUser.id, email }, profile: profileOut(profile), session }, 201, c.req);
}

// ---------------------------------------------------------------------------
// POST /auth/login
// ---------------------------------------------------------------------------
async function login(c: Ctx): Promise<Response> {
  const body = await c.body();
  const email = requireEmail(body.email);
  const password = typeof body.password === 'string' ? body.password : '';
  if (!password) throw badRequest('Password is required.', 'validation_error', { field: 'password' });

  const { data, error } = await anonClient().auth.signInWithPassword({ email, password });
  if (error || !data?.user || !data?.session) throw unauthorized('Invalid email or password.');

  const profile = await loadProfile(
    c.sb,
    { id: data.user.id, email: data.user.email ?? email },
    (data.user.user_metadata ?? {}) as Record<string, unknown>,
  );
  if (profile.is_active === false) {
    await c.sb.auth.admin.signOut(data.session.access_token).catch(() => undefined);
    throw new ApiError(403, 'Your account has been disabled. Please contact the store.', 'account_disabled');
  }

  return json(
    {
      user: { id: data.user.id, email: data.user.email ?? email },
      profile: profileOut(profile),
      session: sessionOut(data.session),
    },
    200,
    c.req,
  );
}

// ---------------------------------------------------------------------------
// POST /auth/logout
// ---------------------------------------------------------------------------
async function logout(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  if (auth.token) {
    try {
      await c.sb.auth.admin.signOut(auth.token);
    } catch (err) {
      console.error('logout signOut failed:', err);
    }
  }
  return json({ ok: true }, 200, c.req);
}

// ---------------------------------------------------------------------------
// POST /auth/refresh
// ---------------------------------------------------------------------------
async function refresh(c: Ctx): Promise<Response> {
  const body = await c.body();
  const refreshToken = str(body.refresh_token ?? body.refreshToken);
  if (!refreshToken) throw badRequest('refresh_token is required.', 'validation_error', { field: 'refresh_token' });
  const { data, error } = await anonClient().auth.refreshSession({ refresh_token: refreshToken });
  if (error || !data?.session || !data?.user) {
    throw unauthorized('Your session has expired. Please sign in again.');
  }
  const profile = await loadProfile(
    c.sb,
    { id: data.user.id, email: data.user.email ?? '' },
    (data.user.user_metadata ?? {}) as Record<string, unknown>,
  );
  if (profile.is_active === false) throw forbidden('Your account has been disabled. Please contact the store.');
  return json(
    {
      user: { id: data.user.id, email: data.user.email ?? '' },
      profile: profileOut(profile),
      session: sessionOut(data.session),
    },
    200,
    c.req,
  );
}

// ---------------------------------------------------------------------------
// GET /auth/me, PATCH /auth/me
// ---------------------------------------------------------------------------
async function me(c: Ctx): Promise<Response> {
  const auth: AuthInfo = await c.auth();
  const user = requireUser(auth);
  const profile = auth.profile ?? (await loadProfile(c.sb, user, {}));
  return json(
    {
      user: { id: user.id, email: user.email },
      profile: profileOut(profile),
      is_admin: auth.isAdmin,
      is_superadmin: auth.isSuperadmin,
    },
    200,
    c.req,
  );
}

async function updateMe(c: Ctx): Promise<Response> {
  const user = requireUser(await c.auth());
  const body = await c.body();
  const patch: Record<string, unknown> = {};
  if (body.full_name !== undefined || body.fullName !== undefined) {
    patch.full_name = optionalStr(body.full_name ?? body.fullName, 'Full name', 120);
  }
  if (body.phone !== undefined) patch.phone = optionalPhone(body.phone);
  if (Object.keys(patch).length === 0) throw badRequest('Nothing to update.', 'validation_error');

  const { data, error } = await c.sb.from('profiles').update(patch).eq('id', user.id).select('*').single();
  if (error) throw translateDbError(error);
  return json({ profile: profileOut(data as ProfileRow) }, 200, c.req);
}

// ---------------------------------------------------------------------------
// POST /auth/change-password
// ---------------------------------------------------------------------------
async function changePassword(c: Ctx): Promise<Response> {
  const auth = await c.auth();
  const user = requireUser(auth);
  const body = await c.body();
  const current = typeof body.current_password === 'string' ? body.current_password : '';
  const next = requirePassword(body.new_password ?? body.newPassword, 'New password');
  if (!current) throw badRequest('Current password is required.', 'validation_error', { field: 'current_password' });
  if (current === next) throw badRequest('The new password must be different from the current one.', 'validation_error');

  const { error: signinError } = await anonClient().auth.signInWithPassword({ email: user.email, password: current });
  if (signinError) throw badRequest('Your current password is incorrect.', 'invalid_password');

  const { error } = await c.sb.auth.admin.updateUserById(user.id, { password: next });
  if (error) {
    console.error('changePassword updateUserById failed:', error.message);
    throw new ApiError(502, 'Could not update the password right now. Please try again.', 'auth_error');
  }
  return json({ ok: true, message: 'Your password has been updated.' }, 200, c.req);
}

// ---------------------------------------------------------------------------
// POST /auth/forgot-password
// ---------------------------------------------------------------------------
async function forgotPassword(c: Ctx): Promise<Response> {
  const body = await c.body();
  const email = requireEmail(body.email);

  try {
    const redirectTo = env('RESET_PASSWORD_URL') || `${siteUrl()}/#reset-password`;
    const { data, error } = await c.sb.auth.admin.generateLink({
      type: 'recovery',
      email,
      options: { redirectTo },
    });
    const link = data?.properties?.action_link;
    if (!error && link) {
      const name = str((data?.user?.user_metadata as Record<string, unknown> | undefined)?.full_name);
      await sendPasswordResetEmail(c.sb, { to: email, name, link });
    }
  } catch (err) {
    console.error('forgotPassword failed:', err);
  }

  return json(
    { ok: true, message: 'If an account exists for that email, a password reset link is on its way.' },
    200,
    c.req,
  );
}

// ---------------------------------------------------------------------------
// POST /auth/reset-password (Bearer token from the recovery link session)
// ---------------------------------------------------------------------------
async function resetPassword(c: Ctx): Promise<Response> {
  const user = requireUser(await c.auth());
  const body = await c.body();
  const password = requirePassword(body.password ?? body.new_password, 'Password');
  const { error } = await c.sb.auth.admin.updateUserById(user.id, { password });
  if (error) {
    if (/password/i.test(error.message || '')) {
      throw badRequest('That password is not allowed. Choose a stronger password.', 'weak_password');
    }
    throw new ApiError(502, 'Could not update the password right now. Please try again.', 'auth_error');
  }
  return json({ ok: true, message: 'Your password has been updated. You can sign in with it now.' }, 200, c.req);
}
