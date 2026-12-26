# Tenzy website (tenzy.in)

Public site, Tenzy Cloud customer accounts, Razorpay billing and the admin panel. Next.js 16 + Supabase.
The plan behind it is in the app repo: `rentu/docs/CLOUD_PLAN.md` and `rentu/docs/WEBSITE_ADMIN_ANALYTICS_PLAN.md`.

| Route | What |
|---|---|
| `/`, `/pricing`, `/contact` | Public pages |
| `/privacy`, `/terms`, `/refund-policy`, `/delete-my-data` | Legal pages (Play Store + Razorpay requirements) |
| `/signup`, `/login`, `/forgot-password` | Customer account: mobile + password, OTP by SMS. Same account as the app |
| `/account` | Plan, renewal, payments, phones, subscribe (Razorpay), cancel |
| `/api/razorpay/webhook` | Razorpay events → subscriptions and payments |
| `/admin/login` | Admin: email + password, then authenticator code (MFA required) |
| `/admin`, `/admin/users`, `/admin/users/[id]` | Usage stats, Cloud users, free Cloud / founding members, settings |

## How the pieces connect

```
App (free, no account)  ──anonymous session──► ingest() / delete_me()        usage counts only, with consent
App (Cloud)             ──phone session──────► my_entitlement(), link_owner(), register_device()
Website customers       ──phone session──────► accounts, subscriptions, payments (own rows only, RLS)
Razorpay                ──webhook────────────► razorpay_webhook()  (HMAC checked inside the database)
Admins                  ──email + MFA (aal2)─► admin_* views, admin_grant_cloud(), …
```

- Only the **anon key** is used, here and in the app. No service-role key anywhere.
- Free and local users have **no account**; their rental data never leaves the phone. Cloud owners' rental data goes
  to Cloudflare (pending), never to Supabase.
- Every table has row-level security. Admin data needs the `admins` row **and** an MFA session (`aal2`).

## Supabase setup (new project)

1. Create the project in **Mumbai (ap-south-1)**.
2. **SQL Editor** → paste **`supabase/setup.local.sql`** → Run. (Same as `supabase/schema.sql`, with the admin account
   filled in; that file is git-ignored because it holds the password.) Safe to run again.
3. **Authentication → Hooks** → "Customize Access Token (JWT) Claims" → `public.custom_access_token_hook`.
4. **Authentication → Sign In / Providers**
   - **Phone**: on, with an SMS provider (Twilio, Vonage, MessageBird, Textlocal, or MSG91 through a *Send SMS* hook).
     While testing, add *Test phone numbers* (number → fixed OTP) so no SMS is sent.
   - **Anonymous sign-ins**: on (the app's consented usage stats).
   - **Email**: keep the provider on (admin login) but turn **off** "Allow new users to sign up".
   - Minimum password length 8.
5. **Authentication → Multi-Factor**: TOTP on (default). The first admin sign-in shows a QR code to scan.
6. **Database → Extensions**: enable `pg_cron`, then run the SQL again so the daily clean-up job is scheduled.
7. **SQL Editor** → paste **`supabase/push-notifications.sql`** → Run (after the main schema; safe to run again).
   It turns on `pg_net` and `pg_cron` and powers `/admin/notifications`.
8. Rate limits (Authentication → Rate Limits): keep SMS low, e.g. 30/hour project-wide.

## Environment

Copy `.env.example` to `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=…
NEXT_PUBLIC_SUPABASE_ANON_KEY=…
NEXT_PUBLIC_SITE_URL=https://tenzy.in
RAZORPAY_KEY_ID=          # optional until payments open
RAZORPAY_KEY_SECRET=
RAZORPAY_PLAN_ID=
```

The app (`rentu/.env.local`) needs the same `EXPO_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_ANON_KEY`.

## Launch switch

| `LAUNCH` | What visitors see |
|---|---|
| `false` (default) | Android and desktop apps "coming soon", waitlist forms, paid checkout closed |
| `true` | Google Play buttons and paid checkout (if Razorpay is set). Desktop download if `DESKTOP_DOWNLOAD_URL` is set |

Public pages are static: rebuild and redeploy after changing it. Waitlist sign-ups are listed on `/admin`.

## Languages

The site follows the browser language (the app's 14), with a switcher in the header. Text lives in
`src/lib/i18n/dict/`; `npm test` fails if a language misses a sentence. Header, home hero, download, waitlist and sign-in text
(`dict/`) are in all 14. The rest of the home page, pricing cards and footer (`phrases/`, keyed by the English
sentence) are in Hindi and Marathi so far; if you edit an English sentence, update its translations too. Phone
mock-ups and other pages are English. Pages are prerendered in English and swap in the browser.

## Notifications

`/admin/notifications` (owner role) sends news, such as a new version, to phones that have the app. The page only
queues a message; the database sends it to Expo's push service every minute, tries again when Expo is busy, checks
delivery after 15 minutes and forgets phones where the app was removed. Push addresses are in the `private` schema, which
no website page or app can read. The ready-made "new version" text in 14 languages is `src/lib/push/templates.ts`.
Android phones need the Firebase setup described in the app project (`docs/NOTIFICATIONS.md`).

## Payments (Razorpay)

Until the keys are set, `/account` offers founding membership instead of a pay button.

1. Razorpay → Subscriptions → Plans: ₹149 monthly → copy the plan id into `RAZORPAY_PLAN_ID`, and run
   `update public.plans set razorpay_plan_id = 'plan_…' where id = 'cloud_monthly';`
2. Webhook URL `https://tenzy.in/api/razorpay/webhook`, events `subscription.*` and `payment.failed`, with a secret.
3. Store the secret in the database (never in `.env`):
   ```sql
   insert into private.secrets (key, value) values ('razorpay_webhook_secret', 'YOUR_SECRET')
   on conflict (key) do update set value = excluded.value;
   ```
Being paid is decided only by the verified webhook; returning from the payment page changes nothing.

## Run

`npm install`, then `npm run dev` (or `npm run build && npm start`). Hosting on Cloudflare (OpenNext) is pending
with the rest of the Cloudflare work.

## Before going live

- Fill the TODOs in `src/lib/site.ts`: grievance officer, legal entity, court city.
- Have a lawyer review `/privacy`, `/terms`, `/refund-policy`.
- Keep `site.policyVersion` equal to the app's `POLICY_VERSION`.
- Upgrade Next.js: the build reports a known security advisory for 16.4.3.
