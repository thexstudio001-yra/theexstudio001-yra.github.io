// Customer accounts: register, login, logout, token refresh, profile,
// password change/reset and forgot-password. Supabase Auth stores credentials;
// public.profiles (kept in sync by triggers) stores role and profile fields.
import type { Ctx, Router } from './router.ts';
import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { env, siteUrl } from './env.ts';
import { sendPasswordResetEmail, sendVerificationEmail } from './email.ts';
import { ApiError, badRequest, conflict, forbidden, json, translateDbError, unauthorized } from './http.ts';
import { anonClient, requireUser, type AuthInfo, type ProfileRow } from './supabase.ts';
import { digits, optionalStr, requireEmail, str } from './validation.ts';
import { clientIp, enforceRateLimits, randomToken, sha256Hex, verifyHuman } from './abuse.ts';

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
  router.post('/auth/verify-email', verifyEmail);
  router.post('/auth/resend-verification', resendVerification);
}

const VERIFICATION_TTL_MS = 24 * 60 * 60 * 1000;

function verificationLink(token: string): string {
  return `${siteUrl()}/verify-email/?token=${encodeURIComponent(token)}`;
}

/**
 * Creates a single-use 24-hour verification token (only its SHA-256 hash is
 * stored) and emails the raw link. Older outstanding tokens are removed.
 * Returns false if the token could not be stored or the email queued.
 */
async function issueEmailVerification(
  sb: SupabaseClient,
  user: { id: string; email: string; name?: string },
): Promise<boolean> {
  const raw = randomToken(32);
  const tokenHash = await sha256Hex(raw);
  const expiresAt = new Date(Date.now() + VERIFICATION_TTL_MS).toISOString();
  try {
    const cleared = await sb.from('email_verifications').delete().eq('user_id', user.id);
    if (cleared.error) console.error('verification token cleanup failed:', cleared.error.message);
    const { error } = await sb.from('email_verifications').insert({
      user_id: user.id,
      email: user.email.toLowerCase(),
      token_hash: tokenHash,
      expires_at: expiresAt,
    });
    if (error) {
      console.error('verification token insert failed:', error.message);
      return false;
    }
    await sendVerificationEmail(sb, { to: user.email, name: user.name || 'customer', link: verificationLink(raw) });
    return true;
  } catch (err) {
    console.error('issueEmailVerification failed:', err instanceof Error ? err.message : err);
    return false;
  }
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
  const ip = clientIp(c.req);
  const email = requireEmail(body.email);
  const password = requirePassword(body.password);
  const fullName = optionalStr(body.full_name ?? body.fullName ?? body.name, 'Full name', 120);
  const phone = optionalPhone(body.phone);

  await enforceRateLimits(c, [
    { bucket: 'auth_register_ip', key: ip, limit: 5, windowSeconds: 3600 },
    { bucket: 'auth_register_ip_day', key: ip, limit: 15, windowSeconds: 86400 },
    { bucket: 'auth_register_email', key: email, limit: 3, windowSeconds: 3600 },
  ]);
  await verifyHuman(c, body, 'register');

  const { data, error } = await c.sb.auth.admin.createUser({
    email,
    password,
    email_confirm: false,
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

  const issued = await issueEmailVerification(c.sb, {
    id: authUser.id,
    email,
    name: fullName || profile.full_name || '',
  });
  if (!issued) {
    // Leave no orphaned unverified account behind if the link could not be sent.
    try {
      await c.sb.auth.admin.deleteUser(authUser.id);
    } catch (err) {
      console.error('register rollback deleteUser failed:', err);
    }
    throw new ApiError(500, 'Could not send the verification email right now. Please try again shortly.', 'verification_email_failed');
  }

  return json(
    {
      user: { id: authUser.id, email },
      profile: profileOut(profile),
      session: null,
      verification_required: true,
      message: 'Almost there — we have emailed you a verification link. Please verify your email before signing in.',
    },
    201,
    c.req,
  );
}

// ---------------------------------------------------------------------------
// POST /auth/login
// ---------------------------------------------------------------------------
async function login(c: Ctx): Promise<Response> {
  const body = await c.body();
  const ip = clientIp(c.req);
  const email = requireEmail(body.email);
  const password = typeof body.password === 'string' ? body.password : '';
  if (!password) throw badRequest('Password is required.', 'validation_error', { field: 'password' });

  await enforceRateLimits(c, [
    { bucket: 'auth_login_ip', key: ip, limit: 30, windowSeconds: 900 },
    { bucket: 'auth_login_ip_email', key: `${ip}:${email}`, limit: 10, windowSeconds: 900 },
  ]);
  await verifyHuman(c, body, 'login');

  const { data, error } = await anonClient().auth.signInWithPassword({ email, password });
  if (error || !data?.user || !data?.session) {
    const code = String((error as { code?: string } | null)?.code ?? '');
    const msg = authErrorMessage(error);
    if (code === 'email_not_confirmed' || /email[\s\S]*not[\s\S]*confirm|not\s+confirmed/i.test(msg)) {
      throw new ApiError(
        403,
        'Please verify your email address before signing in. Check your inbox for the verification link.',
        'email_not_verified',
      );
    }
    throw unauthorized('Invalid email or password.');
  }

  if (!data.user.email_confirmed_at) {
    await c.sb.auth.admin.signOut(data.session.access_token).catch(() => undefined);
    throw new ApiError(
      403,
      'Please verify your email address before signing in. Check your inbox for the verification link.',
      'email_not_verified',
    );
  }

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
  const ip = clientIp(c.req);
  const email = requireEmail(body.email);

  await enforceRateLimits(c, [
    { bucket: 'auth_forgot_ip', key: ip, limit: 5, windowSeconds: 900 },
    { bucket: 'auth_forgot_ip_hour', key: ip, limit: 10, windowSeconds: 3600 },
    { bucket: 'auth_forgot_email', key: email, limit: 3, windowSeconds: 3600 },
  ]);
  await verifyHuman(c, body, 'forgot_password');

  try {
    const redirectTo = env('RESET_PASSWORD_URL') || `${siteUrl()}/reset-password/`;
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
// POST /auth/verify-email (single-use token from the verification email)
// ---------------------------------------------------------------------------
async function verifyEmail(c: Ctx): Promise<Response> {
  const body = await c.body();
  const ip = clientIp(c.req);
  await enforceRateLimits(c, [{ bucket: 'auth_verify_ip', key: ip, limit: 10, windowSeconds: 900 }]);

  const token = str(body.token ?? c.url.searchParams.get('token'));
  if (token.length < 32 || token.length > 200) {
    throw badRequest('This verification link is invalid or has expired. Please request a new one.', 'verification_invalid');
  }
  const tokenHash = await sha256Hex(token);
  const { data, error } = await c.sb
    .from('email_verifications')
    .select('id, user_id, email, expires_at, used_at')
    .eq('token_hash', tokenHash)
    .maybeSingle();
  if (error) throw translateDbError(error);
  const row = data as { id: string; user_id: string; email: string; expires_at: string; used_at: string | null } | null;
  if (!row || row.used_at || new Date(row.expires_at).getTime() <= Date.now()) {
    throw badRequest('This verification link is invalid or has expired. Please request a new one.', 'verification_invalid');
  }

  const { data: got, error: getUserError } = await c.sb.auth.admin.getUserById(row.user_id);
  if (getUserError || !got?.user) {
    throw badRequest('This verification link is invalid or has expired. Please request a new one.', 'verification_invalid');
  }
  const { error: confirmError } = await c.sb.auth.admin.updateUserById(row.user_id, { email_confirm: true });
  if (confirmError) {
    console.error('verifyEmail updateUserById failed:', confirmError.message);
    throw new ApiError(502, 'Could not verify the email right now. Please try again shortly.', 'auth_error');
  }

  const now = new Date().toISOString();
  const { error: usedError } = await c.sb.from('email_verifications').update({ used_at: now }).eq('id', row.id);
  if (usedError) console.error('verifyEmail mark used failed:', usedError.message);
  // Invalidate any other outstanding links for this account.
  const { error: clearError } = await c.sb
    .from('email_verifications')
    .delete()
    .eq('user_id', row.user_id)
    .neq('id', row.id);
  if (clearError) console.error('verifyEmail cleanup failed:', clearError.message);

  return json({ ok: true, message: 'Your email address is verified. You can sign in now.' }, 200, c.req);
}

// ---------------------------------------------------------------------------
// POST /auth/resend-verification (generic response, never reveals accounts)
// ---------------------------------------------------------------------------
async function resendVerification(c: Ctx): Promise<Response> {
  const body = await c.body();
  const ip = clientIp(c.req);
  const email = requireEmail(body.email);

  await enforceRateLimits(c, [
    { bucket: 'auth_resend_ip', key: ip, limit: 5, windowSeconds: 900 },
    { bucket: 'auth_resend_ip_hour', key: ip, limit: 10, windowSeconds: 3600 },
    { bucket: 'auth_resend_email', key: email, limit: 3, windowSeconds: 3600 },
  ]);
  await verifyHuman(c, body, 'resend_verification');

  try {
    const { data: profile, error: profileError } = await c.sb
      .from('profiles')
      .select('id, full_name')
      .eq('email', email)
      .maybeSingle();
    if (profileError) throw translateDbError(profileError);
    if (profile?.id) {
      const { data: got, error: getUserError } = await c.sb.auth.admin.getUserById(profile.id);
      const user = got?.user;
      if (!getUserError && user && !user.email_confirmed_at) {
        await issueEmailVerification(c.sb, {
          id: user.id,
          email,
          name: str((user.user_metadata as Record<string, unknown> | undefined)?.full_name) || profile.full_name || '',
        });
      }
    }
  } catch (err) {
    console.error('resendVerification failed:', err);
  }

  return json(
    { ok: true, message: 'If that account still needs verification, a new link is on its way.' },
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
