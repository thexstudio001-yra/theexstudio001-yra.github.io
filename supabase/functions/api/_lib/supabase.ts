// Supabase clients and request authentication. The gateway talks to Postgres
// and Auth with the service-role key; caller identity comes from the
// Authorization: Bearer <access_token> header issued by Supabase Auth.
import { createClient, type SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { adminEmails, env } from './env.ts';
import { ApiError, forbidden, translateDbError, unauthorized } from './http.ts';

export interface ProfileRow {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  role: 'customer' | 'admin' | 'superadmin';
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuthInfo {
  user: { id: string; email: string; metadata: Record<string, unknown> } | null;
  profile: ProfileRow | null;
  isAdmin: boolean;
  isSuperadmin: boolean;
  token: string | null;
}

const CLIENT_OPTIONS = {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
};

export function serviceClient(): SupabaseClient {
  const url = env('SUPABASE_URL');
  const key = env('SUPABASE_SERVICE_ROLE_KEY') || env('SUPABASE_SECRET_KEY');
  if (!url || !key) {
    throw new ApiError(500, 'Supabase credentials are not configured on the server.', 'server_misconfigured');
  }
  return createClient(url, key, CLIENT_OPTIONS);
}

export function anonClient(): SupabaseClient {
  const url = env('SUPABASE_URL');
  const key = env('SUPABASE_ANON_KEY') || env('SUPABASE_PUBLISHABLE_KEY');
  if (!url || !key) {
    throw new ApiError(500, 'Supabase anon key is not configured on the server.', 'server_misconfigured');
  }
  return createClient(url, key, CLIENT_OPTIONS);
}

const EMPTY_AUTH: AuthInfo = {
  user: null,
  profile: null,
  isAdmin: false,
  isSuperadmin: false,
  token: null,
};

export async function resolveAuth(req: Request, sb: SupabaseClient): Promise<AuthInfo> {
  const header = req.headers.get('authorization') || req.headers.get('Authorization') || '';
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  if (!match) return EMPTY_AUTH;
  const token = match[1].trim();
  if (!token) return EMPTY_AUTH;

  const { data, error } = await sb.auth.getUser(token);
  const authUser = data?.user;
  if (error || !authUser) return EMPTY_AUTH;

  const user = {
    id: authUser.id,
    email: authUser.email ?? '',
    metadata: (authUser.user_metadata ?? {}) as Record<string, unknown>,
  };

  const { data: profile, error: profileError } = await sb
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();
  if (profileError) {
    // Fail closed: never continue as if the caller had no profile.
    console.error('resolveAuth profile load failed:', profileError.message);
    throw translateDbError(profileError);
  }
  let prof = profile as ProfileRow | null;
  if (!prof) {
    // Self-heal profiles for users created before the trigger was installed.
    const name = typeof user.metadata.full_name === 'string' ? user.metadata.full_name : '';
    const phone = typeof user.metadata.phone === 'string' ? user.metadata.phone : null;
    const healed = await sb
      .from('profiles')
      .upsert({ id: user.id, email: user.email, full_name: name, phone }, { onConflict: 'id' })
      .select('*')
      .single();
    if (healed.error) {
      console.error('resolveAuth profile self-heal failed:', healed.error.message);
      throw translateDbError(healed.error);
    }
    prof = healed.data as ProfileRow | null;
  }

  const active = prof ? prof.is_active !== false : false;
  const isListedSuperadmin = active && !!user.email && adminEmails().includes(user.email.toLowerCase());
  const isSuperadmin = active && (prof?.role === 'superadmin' || isListedSuperadmin);
  const isAdmin = active && (isSuperadmin || prof?.role === 'admin');

  return { user, profile: prof, isAdmin, isSuperadmin, token };
}

export function requireUser(auth: AuthInfo): { id: string; email: string } {
  if (!auth.user) throw unauthorized();
  if (!auth.profile) {
    // Fail closed: a signed-in caller must have a loadable profile row.
    throw new ApiError(500, 'Your account profile could not be loaded. Please try again.', 'profile_unavailable');
  }
  if (auth.profile.is_active === false) {
    throw new ApiError(403, 'Your account has been disabled. Please contact the store.', 'account_disabled');
  }
  return auth.user;
}

export function requireAdmin(auth: AuthInfo): { id: string; email: string } {
  const user = requireUser(auth);
  if (!auth.isAdmin) throw forbidden('Admin access is required for this action.');
  return user;
}

export function requireSuperadmin(auth: AuthInfo): { id: string; email: string } {
  const user = requireUser(auth);
  if (!auth.isSuperadmin) throw forbidden('Only a superadmin can manage admin accounts.');
  return user;
}
