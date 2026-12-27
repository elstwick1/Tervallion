# Decision Log — Tervallion Core

Format: date · decision · why · reversibility.

## 2026-12-27 — Stack: Hono + Cloudflare Pages + D1
Chosen because the platform target is Cloudflare edge, the repo was empty, and
D1 provides relational storage on free tier with no server to operate.
Reversible: the data layer is isolated in `src/lib/db.ts`.

## 2026-12-27 — D1 rate limiting instead of KV
The brief's preferred stack includes KV, but the hosted deploy path does not
support `kv_namespaces`. A `rate_limits` table in D1 keeps one schema for local
and production and avoids a second binding. Reversible.

## 2026-12-27 — Founder auth: password → signed session cookie
Clerk (Google sign-in) is documented as the production multi-user path but not
activated (no paid/external accounts, no keys). A single-founder password with
an HMAC-signed HttpOnly cookie, CSRF token, and fail-closed config gives a
working, secure-enough local/first-release admin. `src/lib/auth.ts` is the
integration boundary a Clerk identity would map into. Reversible.

## 2026-12-27 — Default-deny when admin secrets are missing
If `ADMIN_PASSWORD`/`SESSION_SECRET` are absent, `/admin/login` returns 503 and
admin routes deny. No hardcoded fallback credential. Safer default.

## 2026-12-27 — No CSS framework
A small hand-written token-based CSS system (`public/static/styles.css`) keeps
the bundle small, matches the editorial brand direction, and avoids a build step
for styles. Reversible (Tailwind could be added later).

## 2026-12-27 — SSR JSX with Hono, no client framework
Pages are server-rendered; `app.js` is ~2KB of progressive enhancement (nav
toggle, client validation, delete confirm). Fast first render, minimal JS.

## 2026-12-27 — Seed data is intentionally early-stage
No records are marked LIVE, no metrics are invented. Demo records use the
`disclaimer` field to state their real status (e.g. "Pre-launch. No titles are
published or for sale."). Keeps the "no fake claims" rule testable.

## 2026-12-27 — Tagline kept as draft
"Build What Lasts." is used in the hero as a working direction, explicitly
documented in `docs/brand/brand-brief.md` as not-yet-approved brand canon.

## 2026-12-27 — Deployment: CF BYOK (user's own Cloudflare account)
Per the founder's instruction, deployment targets the user's Cloudflare account
via `wrangler pages deploy` (cf-byok-deploy skill). Genspark-hosted access rules
do not apply to a BYOK `*.pages.dev` site.
