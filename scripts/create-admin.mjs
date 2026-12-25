#!/usr/bin/env node
// Creates or updates the first admin account using the Supabase service-role
// key (Auth Admin API + PostgREST). No extra dependencies.
//
// Usage:
//   node --env-file-if-exists=.env scripts/create-admin.mjs [email] [password] [full name] [role]
//   npm run create-admin -- [email] [password] [full name] [role]
//
// Falls back to ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME, ADMIN_ROLE from the
// environment / .env. role defaults to "superadmin" (use "admin" or "customer"
// to demote an existing account). Re-running updates the password and role.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function loadDotEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const rawLine of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

loadDotEnv(path.join(ROOT, '.env'));

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (const arg of argv) {
    if (arg.startsWith('--')) {
      const [k, ...rest] = arg.slice(2).split('=');
      flags[k] = rest.length ? rest.join('=') : 'true';
    } else {
      positional.push(arg);
    }
  }
  return { positional, flags };
}

const { positional, flags } = parseArgs(process.argv.slice(2));
const email = String(flags.email ?? positional[0] ?? process.env.ADMIN_EMAIL ?? '').trim().toLowerCase();
const password = String(flags.password ?? positional[1] ?? process.env.ADMIN_PASSWORD ?? '');
const fullName = String(flags.name ?? positional[2] ?? process.env.ADMIN_NAME ?? 'Store Admin').trim();
const role = String(flags.role ?? positional[3] ?? process.env.ADMIN_ROLE ?? 'superadmin').trim().toLowerCase();

if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error('A valid admin email is required (argument, --email, or ADMIN_EMAIL).');
  process.exit(1);
}
if (password.length < 8 || password.length > 72) {
  console.error('Password must be 8–72 characters (argument, --password, or ADMIN_PASSWORD).');
  process.exit(1);
}
if (!['superadmin', 'admin', 'customer'].includes(role)) {
  console.error('Role must be superadmin, admin or customer.');
  process.exit(1);
}

const url = String(process.env.SUPABASE_URL ?? '').replace(/\/+$/, '');
const serviceKey = String(process.env.SUPABASE_SERVICE_ROLE_KEY ?? '').trim();
if (!url || !serviceKey) {
  console.error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required (set them in the environment or .env).');
  process.exit(1);
}

const AUTH_HEADERS = {
  apikey: serviceKey,
  Authorization: `Bearer ${serviceKey}`,
  'Content-Type': 'application/json',
};

function errText(payload, status) {
  if (!payload) return `HTTP ${status}`;
  return String(payload.msg || payload.error_description || payload.message || payload.error || JSON.stringify(payload));
}

async function api(method, pathname, { body, headers } = {}) {
  const res = await fetch(url + pathname, {
    method,
    headers: { ...AUTH_HEADERS, ...(headers ?? {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  return { status: res.status, ok: res.ok, data };
}

async function findUserByEmail(targetEmail) {
  for (let page = 1; page <= 50; page += 1) {
    const res = await api('GET', `/auth/v1/admin/users?page=${page}&per_page=200`);
    if (!res.ok) throw new Error('Could not list users: ' + errText(res.data, res.status));
    const users = Array.isArray(res.data?.users) ? res.data.users : Array.isArray(res.data) ? res.data : [];
    const found = users.find((u) => String(u.email ?? '').toLowerCase() === targetEmail);
    if (found) return found;
    if (users.length < 200) return null;
  }
  return null;
}

async function main() {
  console.log(`Supabase: ${url}`);
  console.log(`Account : ${email} (role: ${role})`);

  let user = null;
  const created = await api('POST', '/auth/v1/admin/users', {
    body: {
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName },
    },
  });

  if (created.ok && created.data?.id) {
    user = created.data;
    console.log(`Created auth user ${user.id}`);
  } else {
    const message = errText(created.data, created.status);
    const exists = created.status === 409 || created.status === 422 || /already|exists/i.test(message);
    if (!exists) throw new Error('Could not create the user: ' + message);
    user = await findUserByEmail(email);
    if (!user) throw new Error('The auth service says the email exists but it could not be found: ' + message);
    console.log(`User already exists (${user.id}); updating password and profile`);
    const updated = await api('PUT', `/auth/v1/admin/users/${user.id}`, {
      body: { password, email_confirm: true, user_metadata: { ...(user.user_metadata ?? {}), full_name: fullName } },
    });
    if (!updated.ok) throw new Error('Could not update the existing user: ' + errText(updated.data, updated.status));
  }

  // Upsert the profile row (normally created by the auth trigger) with the role.
  const profile = await api('POST', '/rest/v1/profiles?on_conflict=id', {
    headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
    body: [{ id: user.id, email, full_name: fullName, role, is_active: true }],
  });
  if (!profile.ok) {
    throw new Error(
      'Could not upsert the profile: ' +
        errText(profile.data, profile.status) +
        ' — have the migrations in supabase/migrations been applied?',
    );
  }
  const row = Array.isArray(profile.data) ? profile.data[0] : profile.data;
  console.log('Profile saved:', JSON.stringify({ id: row?.id ?? user.id, email: row?.email ?? email, role: row?.role ?? role }));
  console.log('Done. Sign in with POST /auth/login using this email and password.');
}

main().catch((err) => {
  console.error('\nFailed:', err?.message || err);
  process.exit(1);
});
