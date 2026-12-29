# Kashmir Emporium — Backend (Supabase)

API-only backend for the Kashmir Emporium static site in this repository. It adds accounts, catalogue/category/collection/FAQ management, inventory, orders, payments (cash on delivery, UPI, credit/debit/ATM card, online payment via Razorpay, and bank transfer with manual verification), shipping, returns/refunds, reviews, coupons, notifications (email outbox), contact inbox, reports, settings, admin user management, editable help/policy pages (shipping & returns, care & repair, terms, privacy, credits), image credits and repair requests.

The static site is wired to the API through `assets/ke-config.js` (runtime config: local REST gateway on `localhost` / `127.0.0.1`, your Supabase project everywhere else) and `assets/ke-api.js` (`window.KEAPI`: catalogue/FAQ/page hydration, checkout, order tracking, contact, admin). `index.html` and `404.html` load both before the site bundle, and the bundle calls into `window.KEAPI`. The backend lives in `supabase/` plus the helper scripts in `scripts/`; a local REST gateway (`npm run dev`) mirrors the storefront API for development without a Supabase project.

**Payment methods**: `cod` (cash on delivery), `upi` and `card` (both processed through Razorpay), `razorpay` (full Razorpay checkout: cards, UPI, netbanking, wallets, EMI) and `bank_transfer` (manual verification). COD, UPI, card and Razorpay are enabled by default; bank transfer stays off until account details are set in settings. COD orders ship while the cash is still due and are marked paid on delivery (`set_order_status` captures the payment row). UPI/card/online orders open Razorpay with a `method` hint so the checkout starts on the right screen.

---

## Architecture

- **PostgreSQL (Supabase)** — all tables, constraints, RLS and business logic in `supabase/migrations/`.
  - RLS is enabled on every `public.*` table and no anon/authenticated policies exist; direct table access with the anon key is denied.
  - Privileged RPCs (`create_order`, `validate_coupon`, `set_order_status`, `replace_products`, `report_*`, `next_return_no`, `next_repair_no`, `next_refund_no`, …) have `EXECUTE` revoked from `public`, `anon` and `authenticated`, and granted only to `service_role`. The `sync_product_children()` trigger function is pinned the same way.
- **Supabase Auth** — email/password accounts. A trigger keeps `public.profiles` in sync (`full_name`, `phone`, `role`, `is_active`).
- **Supabase Storage** — public bucket `products` (max 6 MB, JPEG/PNG/WebP/GIF/AVIF) for product images uploaded through `POST /upload`.
- **One Edge Function** (`supabase/functions/api`) — a small router + route modules in `_lib/` using the `service_role` key. It performs its own auth checks on every request (`Authorization: Bearer <user access token>`), resolves `profiles.role` and enforces admin/superadmin rules.
- **Platform JWT check is disabled** (`verify_jwt = false` in `supabase/config.toml`) so guests can browse, check out and track orders without signing in.

```
static site / admin / scripts
        │  HTTPS + JSON (+ apikey, Bearer <access token> when signed in)
        ▼
Edge Function: api  (supabase/functions/api/index.ts)
  router → auth / admin / account / products / catalog / coupons / carts /
           orders / payments / refunds / shipments / returns / reviews /
           pages / credits / repair-requests / showrooms / stories /
           contact / notifications / reports / settings / system
        │  service_role
        ▼
PostgreSQL + Auth + Storage (RLS on, no public policies)
```

### Database tables

| Area | Tables |
| --- | --- |
| Catalogue | `products`, `categories`, `collections`, `collection_products`, `product_images`*, `product_variants`* |
| Stock & orders | `inventory`, `orders`, `order_items`, `payments`, `shipments` (public alias view `shipping`), `returns`, `refunds` |
| Customers | `profiles`, `addresses`, `wishlists`, `carts`, `cart_items` |
| Marketing & content | `coupons`, `reviews`, `faqs`, `site_pages`, `image_credits`, `stories`, `showrooms` |
| Operations | `contact_messages`, `notifications`, `repair_requests`, `settings` |

\* `product_images` / `product_variants` are queryable children of `products`; a trigger (`sync_product_children`) keeps them in step with the `products.image` / `gallery` / `variants` JSONB columns on every insert or change, and the migration backfills the whole catalogue.

---

## Repository layout

```
index.html, 404.html                load ke-config.js + ke-api.js before the site bundle
assets/ke-config.js                 runtime config: local API on localhost, Supabase apiUrl + anon key otherwise
assets/ke-api.js                    window.KEAPI: hydration, checkout, tracking, contact, admin gate
assets/index-DBmb-sy4.js            site bundle wired to window.KEAPI
css/editorial.css                   order/checkout/admin styles + category-menu dropdown
supabase/
  config.toml                       Supabase CLI config (function verify_jwt = false)
  migrations/
    20261223000001_schema.sql       tables, constraints, indexes, RLS, seeds for settings + storage bucket
    20261223000002_functions.sql    triggers + business RPCs (create_order, reports, …)
    20261223000003_catalog_seed.sql 141 products, 4 categories, 2 collections, 22 FAQs (generated)
    20261223000004_return_no.sql    next_return_no() → RET-YYMMDD-NNNN
    20261223000005_help_service.sql  site_pages, repair_requests, image_credits, next_repair_no()
    20261223000006_help_seed.sql    page + image-credit seed (generated)
    20261223000007_security_hardening.sql  non-negative refunds, one review per user, admin_notes,
                                    empty search_path on SECURITY DEFINER fns, service_role defaults
    20261225000008_payment_methods.sql  cod | upi | card | razorpay | bank_transfer (settings + RPC)
    20261225000009_admin_coverage.sql   product_images/variants (+sync trigger), addresses, carts,
                                    wishlists, refunds (+next_refund_no), showrooms, stories, shipping view
    20261226000010_abuse_resistance.sql rate_limits + hit_rate_limit, email_verifications, COD stock reservations
    20261226000011_catalog_image_paths.sql live catalogue and credit thumbnail paths → assets/img/
    20261226000012_credits_copy.sql     credits page description + intro copy
    20261226000013_featured_catalog_sync.sql four featured pieces + deterministic best-collection order
  seed/                             extracted JSON (products, categories, faqs, collections,
                                    pages, image-credits)
  functions/api/
    index.ts                        entry point (Deno.serve, prefix stripping, CORS)
    deno.json                       isolated Deno config for `deno check`
    _lib/                           env, http, router, supabase, validation, types, razorpay, email, abuse
                                    + one module per feature (auth, admin, account, products, catalog,
                                    pages, credits, repair-requests, carts, refunds, showrooms,
                                    stories, system, …)
scripts/
  dev-api.mjs                       local REST gateway for the storefront (seed data, in-memory orders)
  dev-site.mjs                      static server matching GitHub Pages paths (SPA fallback)
  dev-all.mjs                       runs dev-api + dev-site together (`npm run dev`)
  extract-catalog.mjs               bundle → supabase/seed/*.json (catalogue)
  extract-help.mjs                  bundle → supabase/seed/{pages,image-credits}.json
  build-seed-sql.mjs                seed JSON → local generated draft SQL (never overwrites applied migrations)
  build-help-sql.mjs                help seed JSON → local generated draft SQL (never overwrites applied migrations)
  test-sql.mjs                      applies migrations to in-memory Postgres (PGlite) and tests them
  create-admin.mjs                  creates/promotes the first superadmin via Auth Admin API
  smoke-test.mjs                    end-to-end test against a running API_URL
package.json                        npm scripts
.env.example                        environment template (copy to .env)
```

---

## Prerequisites

- Node.js 22+ (for the scripts and the bundled Deno for type-checking)
- A Supabase project (for deployment). Local `supabase start` is optional and needs Docker + the Supabase CLI.
- npm dependencies: `npm install` (dev only: `@electric-sql/pglite` for SQL tests, `deno` for type-checking)

---

## 1. Local verification (no Supabase project needed)

```bash
npm install
npm run test:sql     # applies all migrations to PGlite and runs the SQL test suite
npm run check:fn     # deno check on the Edge Function sources
```

`npm run test:sql` prints `All N SQL checks passed.` `npm run check:fn` must exit 0. Both are safe to run repeatedly.

### Run the site + local REST gateway

```bash
npm run dev          # both: site http://127.0.0.1:4173/theexstudio001-yra.github.io/ + API http://127.0.0.1:4174/api
npm run dev:site     # static server only (SITE_PORT, default 4173)
npm run dev:api      # local REST gateway only (API_PORT, default 4174)
```

- `scripts/dev-api.mjs` serves the storefront contract of the `api` Edge Function from `supabase/seed/*.json`, with the same settings defaults as the SQL migrations: `GET /products` (`?category=`), `/products/:id/reviews`, `/categories`, `/faqs`, `/credits`, `/settings`, `/pages/:slug`; `POST /contact`, `/orders`, `/orders/lookup`, `/orders/:id/payment/verify`, `/products/:id/reviews`, `/auth/login`, `/auth/register`, `/auth/refresh`, `/auth/verify-email`, `/auth/resend-verification`; `GET /auth/me`; `PUT /products` and `POST /upload` (admin). Orders, contact messages and product edits are kept in memory and reset on restart. COD, UPI, card and Razorpay follow the `payment_methods` settings (enabled by default, like the migrations); bank transfer needs enabling with account details first.
- **Razorpay on localhost**: with `RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET` in `.env` (loaded automatically by `npm run dev` / `dev:api`), UPI / Card / Online payment creates a real Razorpay order and opens Razorpay's checkout window (cards / UPI / netbanking) — use **test keys** (`rzp_test_…`, test card `4111 1111 1111 1111`, any future expiry/CVV, OTP from the test page). Without keys the local mock flow opens a demo sheet on the matching screen (UPI form for `upi`, card form for `card`, method list for `razorpay`) and marks the payment paid instantly.
- Demo admin login: `admin@example.com` / `secret123` (override with `DEV_ADMIN_EMAIL` / `DEV_ADMIN_PASSWORD`).
- `assets/ke-config.js` is environment-aware: on `localhost` / `127.0.0.1` it points at `http://127.0.0.1:4174/api`; every other host uses the `YOUR-…` placeholders until you fill in your Supabase values (step 7 below).

---

## 2. Deploy to Supabase

1. Create a project at <https://supabase.com/dashboard> and install the Supabase CLI (or use `npx supabase`).
2. Link and apply the migrations (this also seeds the 141-product catalogue, categories, collections, FAQs, settings and the `products` storage bucket):

   ```bash
   supabase link --project-ref <your-project-ref>
   supabase db push
   ```

3. Copy `.env.example` to `.env` and fill in the **scripts** section:
   - `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API)
   - `API_URL=https://<your-project-ref>.supabase.co/functions/v1/api`
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` — the first superadmin login you will create in step 5
4. Set the Edge Function runtime secrets (the second half of `.env`):

   ```bash
   supabase secrets set --env-file .env
   ```

   Minimum you should review: `SITE_URL` (include the `/theexstudio001-yra.github.io` base), `ALLOWED_ORIGINS`, `ADMIN_NOTIFY_EMAIL` (admin notification inbox; falls back to `ADMIN_EMAIL`), `ADMIN_EMAILS`, `RAZORPAY_*`, `RESEND_API_KEY` + `EMAIL_FROM`, `TURNSTILE_SECRET_KEY`, `REVIEWS_AUTO_APPROVE`, `RESET_PASSWORD_URL`. `MOCK_PAYMENTS=true` enables a local/test Razorpay flow without keys. When Turnstile is enabled server-side, paste the matching public key into `assets/ke-config.js` (`turnstileSiteKey`).
5. Deploy the function:

   ```bash
   supabase functions deploy api
   ```

   `supabase/config.toml` sets `verify_jwt = false` for `api`. If your CLI version ignores that for deploys, run `supabase functions deploy api --no-verify-jwt` instead.
6. In the Supabase Dashboard → **Authentication → URL Configuration**, set the Site URL and add redirect URLs:
   - `SITE_URL` = `https://thexstudio001-yra.github.io/theexstudio001-yra.github.io` (no trailing slash)
   - add `SITE_URL/#reset-password` (or whatever `RESET_PASSWORD_URL` you set) so password-reset links are accepted.

   Email confirmation is enforced by the API's own verification flow: registration creates the Auth user unconfirmed and sends a 24-hour single-use `/verify-email/?token=...` link; login is rejected with `403 email_not_verified` until that link is opened. Keep Supabase Auth's "Confirm email" setting off unless you want GoTrue to enforce it as well. Anonymous sign-ups are not used.
7. Point the static site at the API. `assets/ke-config.js` uses the local gateway on `localhost` / `127.0.0.1`; for every other host it uses the values below, so replace the two placeholders:

   ```js
   apiUrl: 'https://<your-project-ref>.supabase.co/functions/v1/api',
   anonKey: '<your Supabase anon (public) key>'
   ```

   - Add the site origin (`https://thexstudio001-yra.github.io`) to `ALLOWED_ORIGINS` in the Edge Function secrets.
   - Until both values are filled in (they ship as `YOUR-…` placeholders), the site runs in preview mode: the built-in catalogue still renders and checkout/tracking/contact show a "not connected yet" message instead of calling the API.
   - Deploy the static files (`index.html`, `assets/`, `css/`, `js/`, images) together. On load the site fetches products, categories, settings, FAQs, credits and the editable pages; checkout, tracking, contact and letters all go through `window.KEAPI`. The static site has no admin sign-in page or product editor (`/admin` redirects to the home page); manage the catalogue through the REST API / scripts.

   What the wiring uses: `POST /orders` (+ Razorpay Checkout for `upi`/`card`/`razorpay`, bank-transfer instructions for manual methods, nothing extra for COD), `POST /orders/lookup` for order tracking, `POST /contact`, `POST /auth/login` + `GET /auth/me` for admin API access, `GET/PUT /products` and `POST /upload` for catalogue management, `GET /pages/:slug` + `GET /faqs` + `GET /credits` for the content pages. The category strip in the header collapses into a "Shop categories" button (≤1190px) so the nav never scrolls sideways.

---

## 3. Create the first admin

```bash
npm run create-admin
# or with explicit values:
npm run create-admin -- owner@example.com 'a-long-password' "Store Owner" superadmin
```

The script uses the Auth Admin API (`SUPABASE_SERVICE_ROLE_KEY`) to create or update the auth user, then upserts `public.profiles` with the role. It is idempotent: running it for an existing email resets the password and role.

Roles:

| Role | How it is granted | Can do |
| --- | --- | --- |
| `customer` | self-registration / admin create | own profile, own orders/returns/reviews |
| `admin` | superadmin via `POST /admin/users` or `PATCH /admin/users/:id` | everything except managing admin accounts |
| `superadmin` | `npm run create-admin`, or listed in the `ADMIN_EMAILS` secret | everything, including admin user management |

Emails in `ADMIN_EMAILS` (comma separated) are treated as superadmins at request time even if their profile row is not updated — useful as a bootstrap/recovery path.

---

## 4. Smoke test against the deployed API

```bash
npm run smoke
```

Requires `API_URL`, admin credentials (`SMOKE_ADMIN_EMAIL` / `SMOKE_ADMIN_PASSWORD`, falling back to `ADMIN_EMAIL` / `ADMIN_PASSWORD` — use the **superadmin** created above), and ideally `SUPABASE_ANON_KEY` (sent as the `apikey` header). If the target API has `TURNSTILE_SECRET_KEY` configured, also set `SMOKE_TURNSTILE_TOKEN` to a token accepted by that target (for example a dummy token on staging with Cloudflare's test secret); it is sent as `turnstile_token` with every JSON request body. A real production secret needs a staging project or a temporary test configuration for the smoke run.

The script exercises the full surface: health/CORS, catalogue/categories/collections/FAQs, public settings (COD enabled), admin login, public signup verification behaviour (unverified login `403 email_not_verified`, unknown-token rejection, resend), pre-verified customer creation via `/admin/users`, login, refresh, profile update, password change, settings (enables COD + bank transfer with account details, restores the original payment methods), temp category/product/upload/coupon, stock tracking (upsert, adjust, oversell rejection, low-stock/out-of-stock filters, restock on cancel, untrack), checkout with coupon (bank transfer), lookup by email or phone, order detail access control, bank transfer payment proof + admin verification, shipment + delivery, return → approved → received → refunded, reviews + moderation, contact inbox, help pages (public list/detail, admin CRUD, publish toggle), image credits (public/admin, visibility), repair requests (public submit, customer list, admin status flow + outbox emails), notification outbox resend, reports, admin user search, and a second order (cash on delivery) that is cancelled then deleted.

> **It writes to the target project.** It cleans up through the API, but a completed return cannot be deleted through the API: one returned smoke order (with payment/shipment/return rows) and one uploaded 1×1 PNG in the `products` bucket remain. Use a staging project, or delete them in the dashboard afterwards (search `orders.email` for `smoke.%@example.com`). The smoke test prefers a notification with status `skipped` for the resend check; if Resend is configured it may re-send one email to the smoke address. Repair-update emails stay in the outbox after the temporary repair requests are deleted.

---

## 5. Configure payments, shipping and store details

There is no admin UI in this API-only build. Sign in as an admin and call the settings endpoints:

```bash
BASE=https://<your-project-ref>.supabase.co/functions/v1/api
TOKEN=$(curl -s -X POST "$BASE/auth/login" -H 'Content-Type: application/json' \
  -d '{"email":"owner@example.com","password":"a-long-password"}' | jq -r .session.access_token)
```

**Configure payment methods** (`GET /admin/settings` first to see the current document). COD, UPI, card and Razorpay ship enabled; bank transfer needs account details before it can be turned on:

```bash
curl -X PUT "$BASE/settings/payment_methods" \
  -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{
    "cod": { "enabled": true, "message": "Pay in cash when your order arrives." },
    "upi": { "enabled": true, "message": "Pay instantly with Google Pay, PhonePe, Paytm or any UPI app." },
    "card": { "enabled": true, "message": "Pay securely by credit or debit card (Visa, Mastercard, RuPay, Amex)." },
    "bank_transfer": {
      "enabled": true,
      "account_name": "Kashmir Emporium",
      "account_number": "123456789012",
      "ifsc": "HDFC0001234",
      "bank_name": "HDFC Bank",
      "branch": "Spencer Plaza, Chennai",
      "message": ""
    }
  }'
```

Validation rules: `cod` just needs `enabled` (and an optional message). `upi` and `card` are processed through Razorpay, so enabling either newly requires `RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET` (or `MOCK_PAYMENTS=true`) — otherwise `400 razorpay_unavailable`. Bank transfer needs account name, account number (6+ digits), IFSC (`ABCD0123456` style) and bank name. Unknown methods are rejected with `400 invalid_payment_method`.

**Shipping** (`flat` fee applies until `free_from` subtotal; set either to 0 for free shipping):

```bash
curl -X PUT "$BASE/settings/shipping" -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"flat": 250, "free_from": 5000}'
```

**Store profile** (`GET /settings` exposes it publicly):

```bash
curl -X PUT "$BASE/settings/store" -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"name":"Kashmir Emporium","phone":"+91 98401 68196","whatsapp":"+919840168196","email":"shibiramarts@hotmail.com","address":"F 110 & F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002","hours":"Daily, 9:30am-9:00pm","instagram":"https://www.instagram.com/kashmir_emporium_chennai/"}'
```

`PUT` and `PATCH` both merge provided fields into the stored document; omitted fields stay as they are.

### Razorpay

1. Set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` as function secrets.
2. Add a webhook in the Razorpay dashboard: URL `https://<your-project-ref>.supabase.co/functions/v1/api/payments/webhook/razorpay`, events `payment.captured`, `order.paid`, `payment.failed`, `refund.processed` (and `refund.created`).
3. Flow: `POST /orders` with `payment_method: "upi"`, `"card"` or `"razorpay"` (all return `razorpay: { key_id, order_id, amount, currency, name, description, method, mock }`, where `method` tells the client which screen to open) → Razorpay Checkout on the client → `POST /orders/:id/payment/verify` with `razorpay_order_id`, `razorpay_payment_id`, `razorpay_signature`. The webhook covers missed callbacks. `MOCK_PAYMENTS=true` without keys uses `mock_order_…` ids and accepts a `razorpay_payment_id` starting with `mock_`.

---

## Environment variables

### Local scripts (`.env`, read by `npm run create-admin` / `npm run smoke`)

| Variable | Used by | Purpose |
| --- | --- | --- |
| `SUPABASE_URL` | create-admin | Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | create-admin | Auth Admin API / PostgREST (never ship to a browser) |
| `SUPABASE_ANON_KEY` | smoke (optional) | Sent as `apikey` header |
| `API_URL` | smoke | Full gateway base URL, e.g. `https://<ref>.supabase.co/functions/v1/api` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` | create-admin, smoke fallback | First superadmin |
| `SMOKE_ADMIN_EMAIL`, `SMOKE_ADMIN_PASSWORD` | smoke | Overrides for the smoke run |
| `SMOKE_TURNSTILE_TOKEN` | smoke (optional) | Sent as `turnstile_token` with JSON bodies when the target API enforces Turnstile |
| `SUPABASE_DB_PASSWORD` | `supabase link/db push` | Not used by the API |

### Edge Function secrets (`supabase secrets set --env-file .env`)

| Variable | Default | Purpose |
| --- | --- | --- |
| `SITE_URL` | (required) | Storefront URL used in emails/reset links (no trailing slash); falls back to the first non-`*` `ALLOWED_ORIGINS` entry |
| `ALLOWED_ORIGINS` | empty | Comma-separated allowed CORS origins; empty blocks all cross-origin browser calls (fail-closed) |
| `ADMIN_NOTIFY_EMAIL` | falls back to `ADMIN_EMAIL` | Inbox for new-order / contact / return / proof alerts. Leave empty for no admin emails |
| `ADMIN_EMAILS` | empty | Comma-separated superadmin emails (bootstrap/recovery) |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | empty | Razorpay API credentials (empty disables Razorpay unless mock mode) |
| `RAZORPAY_WEBHOOK_SECRET` | empty | Webhook signature verification (endpoint returns 503 without it) |
| `MOCK_PAYMENTS` | `false` | `true` enables the mock Razorpay flow without keys |
| `RESEND_API_KEY`, `EMAIL_FROM` | empty | Resend email delivery. Without them every email row is stored with status `skipped` (outbox) |
| `TURNSTILE_SECRET_KEY` | empty | Enables Cloudflare Turnstile verification on auth, contact, checkout, lookup, review and repair submissions |
| `REVIEWS_AUTO_APPROVE` | `false` | `true` publishes reviews immediately instead of moderating |
| `RESET_PASSWORD_URL` | `${SITE_URL}/#reset-password` | Redirect used in password reset links (must be allowed in Auth → URL Configuration) |

`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` are injected automatically into Edge Functions. Put the matching `TURNSTILE_SITE_KEY` in `assets/ke-config.js` as `turnstileSiteKey` (not in Edge Function secrets).

---

## API reference

Base URL: `https://<project-ref>.supabase.co/functions/v1/api` (the gateway also strips a leading `/api` or `/functions/v1/api` prefix if mounted behind a proxy).

- Send JSON with `Content-Type: application/json`.
- Include `apikey: <anon key>` on every request (platform requirement; harmless locally).
- Signed-in calls: `Authorization: Bearer <session.access_token>`.
- Abuse protection: when `TURNSTILE_SECRET_KEY` is set, `POST /auth/register`, `/auth/login`, `/auth/forgot-password`, `/auth/resend-verification`, `/contact`, `/orders`, `/orders/lookup`, `/products/:id/reviews` and `/repair-requests` require `turnstile_token` (or `cf-turnstile-response` / `x-turnstile-token`) matching the action; without it they return `400 human_verification_required`. Limited public actions write hashed fixed-window counters to `public.rate_limits` and return `429 rate_limited` with `Retry-After`; either protection returns `503` if its upstream check is unavailable.
- Errors are always `{"error": "<message>", "code": "<machine_code>"}`, optionally with `details`:

| Status | Meaning |
| --- | --- |
| 400 | Validation or business-rule rejection (`invalid_payload`, `validation_error`, `payment_method_unavailable`, `coupon_invalid`, `price_on_request`, `variant_required`, `human_verification_required`, `verification_invalid`, `insufficient_stock` is 409, …) |
| 401 | Missing/invalid token, bad login |
| 403 | Signed in but not allowed (non-admin on admin routes, disabled account, unverified login `email_not_verified`, self-demotion rules) |
| 404 | Unknown route/resource, or an order/return that exists but is not visible to the caller |
| 409 | Conflict (`insufficient_stock`, `duplicate`, `invalid_transition`, `email_taken`, `register_failed`, `already_paid`, `order_cancelled`, …) |
| 413 / 429 / 500 / 502 / 503 | Payload too large / rate limited / server error / Auth or Storage upstream failure / webhook secret or protection unavailable |

### Storefront (public)

| Method & path | Notes |
| --- | --- |
| `GET /health`, `GET /` | Liveness / service info |
| `GET /products?category=<slug>` | Array of products (compat shape, see below) |
| `GET /products/:id` | One product |
| `GET /categories` | Active categories ordered by `sort_order` |
| `GET /collections`, `GET /collections/:slug` | Active collections (detail includes `products`) |
| `GET /faqs` | Active FAQs |
| `GET /pages` | Published help/policy pages (`shipping`, `care`, `terms`, `privacy`, `credits`, …) — metadata only, no `blocks` |
| `GET /pages/:slug` | One published page including `blocks` (404 if missing or unpublished) |
| `GET /credits` | Visible image credits ordered by `sort_order` |
| `GET /showrooms` | Active showrooms ordered by `sort_order` → `{ showrooms, total }` (seeded with the Chennai store) |
| `GET /showrooms/:id` | One active showroom by uuid or slug → `{ showroom }` |
| `GET /stories?limit&offset&tag&featured` | Published journal posts (featured first, then newest) → `{ stories, total, limit, offset }` |
| `GET /stories/:id` | One published story by uuid or slug → `{ story }` (drafts/archived are 404) |
| `GET /settings` | `{ store, shipping, payment_methods }` (only enabled methods expose details) |
| `POST /coupons/validate` | `{ code, subtotal }` → `{ valid, discount, … }` or `{ valid:false, error }` |
| `GET /products/:id/reviews` | Approved reviews + `{ average, count, distribution }` |
| `POST /products/:id/reviews` | `{ rating 1–5, title?, body?, author_name? }` (token optional; signed-in users cannot review twice) |
| `POST /contact` | `{ name, email?, phone?, subject?, message }` (email or phone required) |
| `POST /orders` | Checkout — see below |
| `POST /orders/lookup` | `{ order_no, email }`, `{ order_no, phone }` or `{ order_no, email_or_phone }` → same bundle as order detail; phone matches the last 10 digits |
| `POST /orders/:id/payment-proof` | Bank transfer proof only (online methods are paid through Razorpay, COD in cash): `{ bank_reference?, utr?, proof_url?, upi_id?, notes? }` (at least one reference/URL) |
| `POST /orders/:id/payment/razorpay` | Start/resume Razorpay checkout (owner or `email`) |
| `POST /orders/:id/payment/verify` | `{ razorpay_order_id, razorpay_payment_id, razorpay_signature }` |
| `POST /returns` | `{ order_no, email, reason, details?, order_item_id? }` |
| `POST /repair-requests` | `{ name, email? and/or phone, craft?, item, issue, details?, order_no?, product_id?, photo_urls? }` → `201 { ok, repair, message }` (`REP-YYMMDD-NNNN`); token optional (links `user_id`). `craft`: `pashmina` \| `carpet` \| `papier-mache` \| `walnut` \| `other` (common aliases normalised); up to 5 photo URLs |
| `POST /payments/webhook/razorpay` | Server-to-server webhook (`x-razorpay-signature`) |

**Checkout body**

```json
{
  "items": [{ "product_id": "pash-pashmina-jali-red", "variant": "Red", "qty": 1 }],
  "customer": {
    "name": "Asha Rao", "email": "asha@example.com", "phone": "9876543210",
    "door": "12A", "address": "1 Mount Road", "city": "Chennai",
    "state": "Tamil Nadu", "pincode": "600002", "notes": ""
  },
  "payment_method": "upi",
  "coupon_code": "WELCOME10"
}
```

- `items` → `{ product_id, variant, qty 1–99 }`; variant is required when the product has variants and must be one of them.
- Prices, names and line totals always come from the database. On-request products (`price: null`) are rejected with `price_on_request`.
- `payment_method`: `cod` | `upi` | `card` | `razorpay` | `bank_transfer` (must be enabled). Aliases: `cash`/`cash_on_delivery` → `cod`, `credit_card`/`debit_card`/`atm_card`/`card_payment` → `card`, `online`/`online_payment` → `razorpay`. Anything else is rejected with `invalid_payment_method`; a disabled method with `payment_method_unavailable`.
- Totals: `subtotal` = Σ price×qty; `discount` from the coupon (percent/fixed with `max_discount`, `min_order`, usage limits, per-user limit); `shipping` = flat fee until `free_from` subtotal; `total = max(subtotal − discount, 0) + shipping`.
- Success: `201` with `{ order, items, payment, instructions: { method, title, lines }, razorpay, warning? }`. `payment` is the public view (no Razorpay internals). Zero-total orders are auto-paid and confirmed. UPI/card/online orders include `razorpay: { key_id, order_id, amount, currency, name, description, method, mock }`; if Razorpay fails to start, the order is still created (`201` + `warning`, `razorpay: null`).
- Order status starts `placed`, payment status `pending`.

**Catalogue replace + upload routes (admin API clients; the static site has no admin page)**

| Method & path | Body / response |
| --- | --- |
| `GET /products` | Array of products: `{ id, name, shortName, category, craft, price, image: {src,alt}, gallery[], meta, badge, description, details: [[label,value]…], variants[], lead, featured? }` |
| `PUT /products` | Admin. Full array, replaces catalogue atomically (`{ok, count, deleted}`); IDs are immutable, missing IDs are deleted |
| `POST /upload` | Admin. `{ name, data: "data:image/png;base64,…" }` → `{ src, path, bytes }` (public URL in bucket `products`) |
| `POST /products`, `PATCH|PUT /products/:id`, `DELETE /products/:id` | Admin CRUD; `details` accepts `"Label: value"` lines or `[label, value]` pairs; `variants` accepts a comma string or array |

### Carts (guest token or signed in)

The static site keeps its bag in `localStorage`; these server-side carts back the same flow for API clients.

| Method & path | Notes |
| --- | --- |
| `GET /cart?token=` | Current cart → `{ cart, token }`; `cart: null` when there is none. Signed-in callers use their active cart (the query token is ignored) |
| `POST /cart/items` | `{ product_id, variant?, qty? 1–99, token? }` → `201`/`200 { cart, item, token? }`; the line accumulates (capped at 99). Guests receive a `token` (`cart_…`, 8–80 chars) to resend as `token` / `x-cart-token` / `body.token` |
| `PATCH /cart/items/:id` | `{ qty 1–99, token? }` → `{ cart }` |
| `DELETE /cart/items/:id?token=` | Remove a line → `{ cart }` |
| `DELETE /cart?token=` | Empty the bag (row and token survive) → `{ ok, cart }` |

- Ownership: signed-in carts match `user_id`; guest carts match the token — anything else gets `404` (existence is never leaked).
- Validation mirrors checkout: variant required/valid when the product has variants, `404 product_not_found`, `409 price_on_request` for on-request pieces. Prices, line totals, `item_count` and `subtotal` are computed from the database on every response (`unit_price`/`line_total` are `null` only for on-request rows, which cannot be added anyway).
- Lifecycle: `active → converted` automatically when that cart is checked out (`POST /orders` retires the caller's active cart and/or the `cart_token` in the body), `active → abandoned` via the admin PATCH; one `active` cart per signed-in user (partial unique index), guests get one cart per token.

### Accounts

| Method & path | Access | Notes |
| --- | --- | --- |
| `POST /auth/register` | public | `{ email, password 8–72, full_name?, phone? }` → `201 { user, profile, session: null, verification_required: true, message }`; emails a 24-hour single-use verification link and rolls the account back if the link cannot be sent |
| `POST /auth/login` | public | `{ email, password }` → `{ user, profile, session }`; unverified accounts get `403 email_not_verified`; disabled accounts get `403 account_disabled` |
| `POST /auth/verify-email` | public | `{ token }` → `200 { ok: true, message }`; marks the Auth email confirmed, consumes the token and invalidates older links; invalid/expired/used tokens get `400 verification_invalid` |
| `POST /auth/resend-verification` | public | `{ email }`; always `200 { ok: true, message }`; sends a fresh link only when the account exists and is unverified |
| `POST /auth/logout` | optional token | Revokes the presented session |
| `POST /auth/refresh` | public | `{ refresh_token }` → new session |
| `GET /auth/me` | signed in | `{ user, profile, is_admin, is_superadmin }` |
| `PATCH /auth/me` | signed in | `{ full_name?, phone? }` |
| `POST /auth/change-password` | signed in | `{ current_password, new_password }` |
| `POST /auth/forgot-password` | public | `{ email }`; always `200 { ok: true }`; emails a recovery link when Resend is configured |
| `POST /auth/reset-password` | recovery token | `{ password }` |

### Customer (signed in)

| Method & path | Notes |
| --- | --- |
| `GET /orders` | Own orders (`?limit&offset`) |
| `GET /orders/:id` | Own order (uuid or order number); strangers get `404` |
| `POST /orders/:id/cancel` | Own unpaid order (`{ reason? }`); paid orders must contact the store; shipped/delivered/returned → `409` |
| `GET /orders/:id/shipment`, `GET /shipments/:id` | Own shipment |
| `GET /returns`, `GET /returns/:id` | Own returns |
| `GET /repair-requests`, `GET /repair-requests/:id` | Own repair requests (matched by `user_id` or account email); strangers get `404` |
| `GET /reviews/mine` | Own reviews (any status) |
| `GET /addresses` | Saved delivery addresses (default first) → `{ addresses, total }` |
| `POST /addresses` | `{ label?, name, phone, door?, address, city, state, pincode 6 digits, is_default? }` → `201 { address }`; the first address becomes the default automatically |
| `PUT\|PATCH /addresses/:id` | Partial update; switching `is_default` keeps exactly one default (clearing the only one keeps it default); strangers get `404` |
| `DELETE /addresses/:id` | Removes it; if it was the default, the newest remaining address is promoted (`promoted` in the response) |
| `GET /wishlist` | Saved pieces → `{ items: [{ id, product_id, created_at, product }], total }` (storefront compat product shape) |
| `POST /wishlist` | `{ product_id }` → `201 { item }`, or `200 { item, already: true }` when already saved |
| `DELETE /wishlist/:productId` | → `{ ok, deleted }`; `404` when not saved |

Signed-in customers who complete a checkout get their delivery address saved automatically (best effort — a lookup by address/door/pincode avoids duplicates).

Order detail bundle (`GET /orders/:id`, lookup): `{ order, items, payment (public), shipment, returns, instructions }`.

### Admin (`admin` or `superadmin`)

| Area | Routes |
| --- | --- |
| Catalog | `GET /admin/categories`; `POST /categories`; `PUT|PATCH|DELETE /categories/:slug`; `GET /admin/collections`; `POST /collections`; `PUT|PATCH|DELETE /collections/:slug`; `PUT /collections/:slug/products`; `GET /admin/faqs`; `POST /faqs`; `PUT|PATCH /faqs/:id`; `DELETE /faqs/:id` |
| Products | `POST /products`; `PATCH\|PUT /products/:id`; `DELETE /products/:id`; `PUT /products`; `POST /upload` — `product_images` / `product_variants` update automatically through the `sync_product_children` trigger (no separate routes) |
| Coupons | `GET /coupons` (`?is_active&q`); `GET /coupons/:id`; `POST /coupons`; `PUT|PATCH /coupons/:id` (code immutable); `DELETE /coupons/:id` |
| Orders | `GET /orders` (`?status&payment_status&payment_method&email&q&from&to`); `PATCH /orders/:id` `{notes}`; `PATCH /orders/:id/status` `{status, note?}`; `POST /orders/:id/cancel`; `DELETE /orders/:id` (cancelled orders only) |
| Payments | `GET /payments` (`?status&provider&order_id`); `GET /payments/:id`; `POST /payments/:id/verify` `{note?}`; `POST /payments/:id/fail` `{note?}`; `POST /payments/:id/refund` `{amount?, reference?, note?}` |
| Inventory | `GET /admin/inventory` (`?product_id&q&low_stock&out_of_stock&limit&offset`, includes product info); `GET /admin/inventory/:productId`; `PUT /admin/inventory/:productId` `{variant?, stock, low_stock_threshold?}` (starts/replaces tracking); `PATCH /admin/inventory/:productId` `{variant?, stock?, low_stock_threshold?}` (tracked rows only); `POST /admin/inventory/adjust` `{product_id, variant?, delta}` (relative change, `409 insufficient_stock` below 0); `DELETE /admin/inventory/:productId?variant=` (stops tracking) |
| Shipments | `POST /orders/:id/shipment` `{carrier?, tracking_number?, tracking_url?, status?, notes?}` (paid orders only); `GET /orders/:id/shipment`; `GET /shipments` (`?status&order_id`); `GET /shipments/:id`; `PATCH /shipments/:id` (`carrier`, `tracking_number`, `tracking_url`, `notes`, `status`) |
| Returns | `GET /returns` (`?status&order_id&email&q`); `PATCH /returns/:id` (`{status?, admin_note?, refund_reference?, refund_amount?}`) |
| Reviews | `GET /admin/reviews` (`?status&product_id&q`); `GET /admin/reviews/:id`; `PATCH /admin/reviews/:id` (`status: pending|approved|rejected`, `admin_note`, `rating`, `title`, `body`, `author_name`); `DELETE /admin/reviews/:id` |
| Contact | `GET /contact-messages` (`?status`); `GET /contact-messages/:id`; `PATCH /contact-messages/:id` (`status: new|read|replied|spam|closed`, `admin_note`); `DELETE /contact-messages/:id` |
| Help pages | `GET /admin/pages`; `GET /admin/pages/:slug`; `POST /pages` `{slug, title, heading?, description?, eyebrow?, intro?, note?, link_label?, link_href?, blocks?, is_published?, sort_order?}`; `PUT\|PATCH /pages/:slug` (slug immutable; partial updates); `DELETE /pages/:slug` — `blocks` is an array of `{ type, … }` objects (max 100 / 200 KB) stored as JSONB |
| Image credits | `GET /admin/credits` (includes hidden); `POST /credits` `{title, creator?, date?, license?, license_code?, license_url?, source_url?, via?, original_file?, original_url?, thumb_url?, credit?, credit_required?, notes?, is_visible?, sort_order?}`; `PUT\|PATCH /credits/:id` (id immutable); `DELETE /credits/:id` |
| Repair requests | `GET /repair-requests` (`?status&craft&email&q`, admin sees all); `GET /repair-requests/:id`; `PATCH /repair-requests/:id` (`{status?, admin_note?, quote_amount?}`); `DELETE /repair-requests/:id` |
| Notifications | `GET /notifications` (`?status&template&order_id`; list rows omit the email body); `GET /notifications/:id`; `POST /notifications/:id/resend`; `DELETE /notifications/:id` |
| Reports | `GET /reports/overview`; `GET /reports/sales?group=day|week|month`; `GET /reports/top-products?limit=10`; `GET /reports/low-stock?threshold=` — all accept `from` / `to` (ISO date or date-time) |
| Settings | `GET /admin/settings`; `PUT|PATCH /settings/payment_methods`, `/settings/shipping`, `/settings/store` |
| Users | `GET /admin/users` (`?role&is_active&q`); `GET /admin/users/:id` (includes order count) |
| Carts | `GET /admin/carts` (`?status&user_id&q&limit&offset`, line/item counts); `GET /admin/carts/:id` (full cart with product details and totals); `PATCH /admin/carts/:id` (`status: active\|converted\|abandoned`, `notes`); `DELETE /admin/carts/:id` |
| Refunds | `GET /refunds` (`?status&provider&order_id&payment_id&return_id&q&limit&offset`); `GET /refunds/:id` — read-only ledger; rows are written automatically by `POST /payments/:id/refund`, return refund transitions (`PATCH /returns/:id → refunded`) and the Razorpay webhook, numbered `RF-YYMMDD-NNNN` |
| Wishlists | `GET /admin/wishlists` — how many customers saved each piece (`{ products: [{ product_id, name, count }], total }`) |
| Showrooms | `GET /admin/showrooms` (includes hidden); `POST /showrooms` `{name, address, slug?, tagline?, city?, state?, pincode?, phone?, whatsapp?, email?, hours?, map_url?, image?, is_active?, sort_order?}`; `PUT\|PATCH /showrooms/:id`; `DELETE /showrooms/:id` — slug auto-derived from the name, kebab-case, unique |
| Stories | `GET /admin/stories` (`?status&q&limit&offset`); `GET /admin/stories/:id`; `POST /stories` `{title, slug?, excerpt?, body?, cover_image?, author?, tags?, status?, is_featured?, published_at?, sort_order?}`; `PUT\|PATCH /stories/:id` (slug immutable); `DELETE /stories/:id` — `status: draft\|published\|archived`, default `published` (auto-stamps `published_at`) |
| System | `GET /admin/system` — API management snapshot: which integrations are configured (Supabase, Razorpay mode live/mock/disabled + webhook secret, Resend email), allowed origins, site URL and the webhook path — never the secret values |

### Superadmin only

| Method & path | Notes |
| --- | --- |
| `POST /admin/users` | `{ email, password, role: "admin"|"customer", full_name?, phone? }` → `201 { user, created_by }` |
| `PATCH /admin/users/:id` | `{ role?, is_active?, full_name?, phone? }`; role only `admin`/`customer`; cannot change own role, deactivate self, or touch superadmins; `is_active: false` also bans sign-in at the Auth level |
| `DELETE /admin/users/:id` | Deletes the Auth user (cascades the profile); refuses superadmins and self |

## Business rules

**Order lifecycle** — `placed → confirmed → packed → shipped → delivered`, plus `cancelled` (from placed/confirmed/packed) and `returned` (from shipped/delivered only).

- Verify/capture payment moves `placed → confirmed` and sets `payment_status = paid`.
- Creating a shipment requires `payment_status = paid`, except cash on delivery orders that are still due (`payment_status = pending`); sets shipment `in_transit` and order `shipped`; marking the shipment `delivered` sets order `delivered` and `delivered_at`, and a delivered COD order with cash still pending is marked paid with its payment row captured ("Cash collected on delivery").
- Cancelling restocks tracked inventory, cancels pending payments, decrements coupon usage, and sets `payment_status = cancelled` when it was pending/pending_verification/failed.
- Only cancelled orders can be deleted (`DELETE /orders/:id`).

**Inventory** — stock is tracked only for product/variant rows that exist in `public.inventory` (seed products are untracked/unlimited by default). `variant` mirrors checkout: it must be one of the product's `variants`, or empty for products without variants. Checkout locks tracked rows and aborts atomically with `409 insufficient_stock` when short. Tracked items are restocked on cancellation and when a per-item return is marked `received` (`PATCH /returns/:id` uses the item variant's row).

- Admin endpoints: `PUT /admin/inventory/:productId` starts/replaces tracking (`stock` required, `low_stock_threshold` defaults to 3 or the existing value); `PATCH` updates a tracked row; `POST /admin/inventory/adjust` applies a relative `delta` through the atomic `inventory_adjust` RPC and rejects results below 0 with `409 insufficient_stock`; `DELETE /admin/inventory/:productId?variant=` stops tracking (the product then becomes unlimited again). Rows are `{ product_id, variant, stock, low_stock_threshold, low_stock, out_of_stock, updated_at }` (list/detail add `product { id, name, short_name, category, image, variants }`).
- Flags follow the overview report: `low_stock` = stock above 0 but at/below `low_stock_threshold`; `out_of_stock` = stock 0. `GET /admin/inventory` supports `product_id`, `q` (id/variant/product name) and those two flags; flag and `q` filtering is applied in memory over the tracked rows returned by PostgREST (1,000-row default cap), then paged.
- `GET /reports/low-stock` lists tracked rows at/below the threshold (including zero) for replenishment.

**Product media** — `products.image` / `gallery` / `variants` stay the source of truth the site bundle writes to; the `sync_product_children` trigger mirrors them into `product_images` (`src`, `alt`, compact `sort_order`, exactly one `is_primary` — the main image) and `product_variants` on insert and on any change of those columns (duplicates dropped, empty `src` skipped), and migration `000009` backfills the catalogue. The child tables cascade-delete with the product.

**Payments**

- Bank transfer (manual): order + payment start `pending`; customer submits proof → payment `pending_verification` + order `payment_status = pending_verification`; admin `POST /payments/:id/verify` → payment `verified`, order `paid` (and `confirmed` if `placed`). Idempotent. `POST /payments/:id/fail` marks failed; `POST /payments/:id/refund` marks `refunded`/`partially_refunded` and mirrors on the order. Proof submission is rejected for Razorpay-paid and COD orders.
- Cash on delivery: order + payment start `pending` with provider `cod`; the order can ship while the cash is still due; delivering it marks the payment `captured`, the order `paid`, and stamps `verified_at` with a "Cash collected on delivery" note.
- Razorpay (`upi` / `card` / `razorpay`): statuses `created → captured` (verify or webhook); webhook handles `payment.captured`, `order.paid`, `payment.failed`, `refund.processed`, `refund.created`, validates signature, ignores amount mismatches/cancelled orders. Checkout sends a `method` hint so the client opens the matching screen.

**Carts** — server-side bags identified by a signed-in `user_id` or a guest `token` (8–80 chars). One `active` cart per signed-in user (partial unique index `carts_one_active_per_user`); `cart_items` are unique per `(cart_id, product_id, variant)` with `qty` 1–99. Adding validates the product/variant exactly like checkout and rejects on-request pieces. Checkout retires the bag: the caller's active cart and the body's `cart_token` are flipped to `converted` (best effort, never fails the order). Admins move carts to `abandoned` or delete them.

**Refund ledger** — every refund writes a `refunds` row (`RF-YYMMDD-NNNN` via `next_refund_no()`, sequence `refund_no_seq`) with `amount > 0`, `provider` matching the payment (`razorpay`/`upi`/`bank_transfer`/`manual`/`cod`), the linked `payment_id`/`return_id` and who created it. Sources: `POST /payments/:id/refund`, a return moving to `refunded`, and Razorpay's `refund.created`/`refund.processed` webhook (same payment + reference is deduped, `pending` is promoted to `processed`). `GET /refunds` is the admin view; ledger failures are logged and never break the refund itself.

**Returns** — only shipped/delivered orders; 7-day window after `delivered_at`; one open request per order/item at a time; return numbers `RET-YYMMDD-NNNN` (sequence `return_no_seq`).

- Transitions: `requested → approved | rejected | cancelled`; `approved → received | rejected | cancelled`; `received → refunded`; rejected/refunded/cancelled are terminal. Invalid moves → `409 invalid_transition`.
- Whole-order return (`order_item_id` null) marked `refunded`: order becomes `returned`, `payment_status` `refunded`/`partially_refunded` based on refund vs order total (default refund = order total), and matching `verified`/`captured` payments are mirrored. Per-item returns refund the item line total by default and only flip `payment_status`.
- A full-order return can be requested again only while the order is not `returned`; once refunded as a whole order the status blocks new requests.

**Reviews** — rating 1–5; one review per product per signed-in customer (`409 review_exists`); anonymous reviews need `author_name`. New reviews are `pending` unless `REVIEWS_AUTO_APPROVE=true`; only `approved` ones appear publicly. Public summary averages all approved reviews.

**Customer data** — `addresses` belong to one `profiles` row (`user_id` → `auth.users`, cascades), pincode must be 6 digits, and a partial unique index keeps a single `is_default` per customer; checkout best-effort saves the delivery address (dedupe by address/door/pincode, first one becomes default). `wishlists` are unique per `(user_id, product_id)` and cascade with the user/product. Both tables are RLS-enabled with no policies — only the gateway (service role) reads them, scoped to the caller's `requireUser` id.

**Coupons** — codes are upper-case; `percent` (≤100) or `fixed`; `min_order`, `max_discount`, `starts_at`/`expires_at`, `usage_limit`, `per_user_limit` (counts non-cancelled orders by user id or email). Applied atomically in `create_order`; `used_count` increments on use and decrements on cancellation. `POST /coupons/validate` only previews.

**Contact** — public submission (`name`, `message`, and `email` or `phone`); admin inbox statuses `new`, `read`, `replied`, `spam`, `closed`.

**Help pages, repairs and credits** — `site_pages`, `image_credits` and `repair_requests` carry the static site's help content. `site_pages.slug` is lower-case kebab-case (`^[a-z0-9-]+$`, 2–80 chars) and immutable after creation; `blocks` is validated as an array of objects with a `type`; the seeded pages mirror the site bundle with cash on delivery normalised out of shipping/terms; `GET /pages` lists published pages only. `image_credits` seeded from `assets/credits.json` (12 rows) — public `GET /credits` returns visible rows only. Repair requests take either an email or a phone; numbers come from `next_repair_no()` (`REP-YYMMDD-NNNN`, sequence `repair_no_seq`). Lifecycle: `requested → reviewing → quoted → approved → in_progress → completed`, with `declined`/`cancelled` exits (`completed`, `declined`, `cancelled` are terminal and set `resolved_at`); invalid moves → `409 invalid_transition`. Submitting a request emails the admin inbox (`admin_repair_requested`); every status change emails the customer (`repair_update`, includes the quote amount when quoted).

**Notifications / email** — every outgoing email is inserted into `public.notifications` (outbox) first. With `RESEND_API_KEY` + `EMAIL_FROM` set, it is sent via Resend and updated to `sent` (or `failed` with the error); otherwise it stays `skipped`. Admins can inspect, resend and delete rows. Admin alert emails go to `ADMIN_NOTIFY_EMAIL` (fallback `ADMIN_EMAIL`); customer emails go to the order/account email. Templates: order placed, new order (admin), payment received, payment proof received/admin, payment refunded, order status, shipment, return requested (admin)/update, password reset, contact message (admin), repair requested (admin), repair update.

**Reports** (SQL `report_*` functions; defaults: overview = month to date, sales/top products = last 30 days):

- `overview`: `range`, `orders { total, paid, cancelled, by_status }`, `revenue { gross, collected, pending }`, `aov`, `customers { total, new }`, `moderation { pending_reviews, open_returns, new_messages }`, `inventory { tracked_skus, out_of_stock, low_stock }`.
- `sales`: `range`, `group`, `series [{ bucket, orders, gross, collected }]` (cancelled orders excluded).
- `top-products`: `{ range, limit, products [{ product_id, name, qty, revenue }] }`.
- `low-stock`: `{ threshold, items [{ product_id, product_name, variant, stock, low_stock_threshold, out_of_stock }] }`.

---

## Security notes

- The `service_role` key is only used inside the Edge Function and locally by `create-admin.mjs`. Never put it in frontend code.
- All `public.*` tables have RLS enabled with no anon/authenticated policies; direct PostgREST access with the anon key is denied. The API is the only door.
- Order visibility failures return `404` (not `403`) so order existence is not leaked; customer tokens cannot read other customers' orders, returns, repairs, reviews or shipments. Help-page and credit writes and repair-request status changes require an admin token.
- Public payment views hide Razorpay ids/signatures/raw payloads and bank/UPI details are only exposed when that method is enabled.
- CORS is fail-closed: with `ALLOWED_ORIGINS` empty no browser origin is allowed, so set it to the storefront origin(s) when deploying. `SITE_URL` is required (reset links fail with `server_misconfigured` when both are missing); emails simply omit the footer link if it is unset.
- Internal staff notes on orders live in `orders.admin_notes` and are stripped from every customer-facing view (`publicOrder`); status notes written by `set_order_status` stay visible to the customer.
- One review per signed-in customer per product is enforced by a partial unique index; guest reviews are held for moderation. Refund amounts are constrained to be non-negative.
- SECURITY DEFINER functions run with `search_path = ''` (all identifiers are schema-qualified) and new `public` objects are granted to `service_role` only.
- Auth errors do not reveal whether an email exists (login message is generic; forgot-password always returns `ok`; registration conflicts use a generic message; resend-verification is generic).
- Public auth, contact, checkout, lookup, review and repair actions use atomic fixed-window rate limits (`public.rate_limits`, hashed IP/email/phone keys) and return `429` with `Retry-After`; the limiter fails closed with `503` if unavailable. When `TURNSTILE_SECRET_KEY` is set, the same actions require a verified Cloudflare Turnstile token for the matching action. Turnstile is skipped when no secret is configured, and a frontend site key alone does not enable it. Cloudflare's testing-secret responses (`metadata.result_with_testing_key`) skip the action match so automated smoke runs can use a dummy token on staging; never deploy a Cloudflare test secret to production.
- Email verification tokens are stored only as SHA-256 hashes, expire after 24 hours, are single-use, and new links invalidate older ones. Login explicitly rejects accounts whose Auth email is not confirmed even if the project disables Supabase's own email-confirmation setting.
- Rotate the service-role key and Razorpay/webhook/Resend secrets if they are ever exposed; `.env` is git-ignored.

---

## Regenerating the catalogue seed

The catalogue and help data were extracted from the site bundle (`assets/index-DBmb-sy4.js`):

```bash
npm run extract       # bundle → supabase/seed/{products,categories,faqs,collections,pages,image-credits}.json
npm run build:seed    # seed JSON → supabase/seed/{catalog,help}_seed.generated.sql drafts
npm run seed:rebuild  # both
```

`build:seed` writes ignored draft files under `supabase/seed/` and never edits already-applied migrations. `build-seed-sql.mjs` and `build-help-sql.mjs` refuse to overwrite any existing file that differs from generated output unless passed `--force`, and both accept `--out <path>`. To ship seed changes, review the generated draft, add it as a **new** timestamped file under `supabase/migrations/` (never edit `20261223000003_catalog_seed.sql` or `20261223000006_help_seed.sql`, which are already applied), then run `npm run test:sql`. The generated SQL remains idempotent (upserts by primary key / slug; image credits are inserted only when the table is empty) and does not delete products or pages added later through the API.

---

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `npm run check:fn` fails resolving `jsr:@supabase/supabase-js@2` / npm packages | Run it through the npm script (it passes `--config supabase/functions/api/deno.json`, which has `lock:false` and `nodeModulesDir:auto`). Direct `deno check` from the repo root uses the wrong config. |
| Smoke test stops at admin login (401) | Run `npm run create-admin` first; make sure `SMOKE_ADMIN_*` or `ADMIN_*` match that account and are exported/loaded from `.env`. |
| Admin route returns `403` even for the owner | The profile role must be `admin` or `superadmin` (or the email must be in `ADMIN_EMAILS`), and the profile must be active (`is_active`). Re-run `create-admin`, or check `GET /auth/me` for `is_admin`. |
| `POST /upload` returns `502 upload_failed` | The `products` bucket was not created — re-run migrations (`supabase db push`) or create a public bucket named `products` (6 MB limit, image MIME types). |
| Checkout says payment method unavailable | Enable the method in settings (`PUT /settings/payment_methods`). UPI/card/online need Razorpay keys (or `MOCK_PAYMENTS=true`); bank transfer needs valid account details. COD is enabled by default. |
| Every notification has status `skipped` | `RESEND_API_KEY` / `EMAIL_FROM` are not set — the outbox still records every email, and admins can resend after configuring Resend. |
| Registration returns `201` but `session` is null | Expected: the account is created unconfirmed and a verification link is emailed. Open the link (or resend it via `/verify-email/` / `POST /auth/resend-verification`) before signing in; if mail is `skipped`, configure `RESEND_API_KEY` + `EMAIL_FROM`. |
| Login returns `403 email_not_verified` | Check the inbox for the `/verify-email/?token=...` link and open it, or request a new link with `POST /auth/resend-verification`. Pre-verified accounts created through `POST /admin/users` or `npm run create-admin` are confirmed immediately. |
| Password reset link is rejected by Supabase | Add `RESET_PASSWORD_URL` (or `SITE_URL/#reset-password`) to Authentication → URL Configuration → Redirect URLs. |
| `supabase functions deploy api` demands a JWT | Use `supabase functions deploy api --no-verify-jwt` (the config file already sets it for CLI versions that support it). |
| `npm run test:sql` fails after editing migrations | PGlite executes migrations in filename order; keep new migrations after `20261223000006_help_seed.sql` and re-run without editing applied ones (write a new migration instead). |

---

## npm scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Run the static site (4173) + local REST gateway (4174) together |
| `npm run dev:site` | Static server for the site (`SITE_PORT`, default 4173) |
| `npm run dev:api` | Local REST gateway backed by `supabase/seed/` (`API_PORT`, default 4174) |
| `npm run extract` | Extract catalogue + help pages/credits from the site bundle into `supabase/seed/` |
| `npm run build:seed` | Generate local `supabase/seed/{catalog,help}_seed.generated.sql` drafts (does not edit applied migrations) |
| `npm run seed:rebuild` | Both of the above |
| `npm run test:sql` | Migrations + SQL test suite on in-memory Postgres (PGlite) |
| `npm run check:fn` | Type-check `supabase/functions/api/index.ts` and its imports with Deno |
| `npm run create-admin` | Create/update the first superadmin (uses `.env` or CLI args) |
| `npm run smoke` | End-to-end smoke test against `API_URL` (writes test data — see above) |
