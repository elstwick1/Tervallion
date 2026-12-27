# Security & Privacy — Tervallion Core

Summary of what is implemented. The authoritative top-level doc is `/SECURITY.md`.

## Threat model (practical)

| Threat | Mitigation implemented | Residual risk |
|---|---|---|
| Unauthorized admin access | Default-deny guard on `/admin/*`, HMAC-signed session cookie, constant-time compare, `adminConfigured` fails closed | Single shared password; no MFA |
| Exposed secrets | Secrets in `.dev.vars` (gitignored) / `wrangler pages secret put`; never in frontend bundle or `wrangler.jsonc` | — |
| Spam / abuse | D1 rate limit (5/hr inquiry, 8/15min login per IP), honeypot field, consent required | No CAPTCHA |
| SQL injection | Parameterized D1 prepared statements everywhere; no string interpolation | — |
| XSS | Hono JSX escapes by default; single `dangerouslySetInnerHTML` uses static copy only | — |
| CSRF | Per-session CSRF token derived from the session HMAC; all admin POSTs check it | — |
| Misconfigured public storage | No public R2 bucket; only D1 | — |
| Unauthorized portfolio disclosure | SQL filters `visibility='PUBLIC' AND archived=0`; IP filtered `disclosure_level='PUBLIC'`; serializers exclude founder-only fields | — |
| Contact data leakage | Inquiries readable only in `/admin/inquiries`; `noindex`; not in any public API | — |
| Weak access control | Server-side checks only; never client-side role logic | — |
| Dependency vulnerabilities | `npm audit` recommended before release (not automated) | 3 moderate transitive advisories reported by `npm audit` at build time |
| Unsafe error responses | Generic `{ error: 'Not found' }` / `{ error: 'Unauthorized' }`; no stack traces | — |
| Improper migrations | Migrations versioned in `migrations/`; production apply is an explicit approved step | No down-migrations |

## Auth design (integration boundary)

Current: single-founder password → signed session cookie.
- `ADMIN_PASSWORD` (≥8 chars) + `SESSION_SECRET` (≥16 chars) are required; if
  either is missing, `/admin/login` returns `503` and all admin routes deny.
- Session cookie: `tv_session`, HMAC-SHA256 over a JSON payload `{sub:'founder',iat,exp}`,
  HttpOnly, SameSite=Lax, Secure on HTTPS, TTL 8h.
- CSRF: `hmac(secret, 'csrf:' + payloadB64)` exposed as hidden `csrf_token`.

**Production multi-user (planned, NOT activated):** Clerk, Google sign-in only.
Boundary: a Clerk-verified identity maps to `sub: 'founder'` (or a role) in the
same session mechanism (`src/lib/auth.ts`), with server-side role enforcement and
default deny. `CLERK_PUBLISHABLE_KEY` / `CLERK_SECRET_KEY` are documented in
`.env.example` but unset — no paid/third-party service is active.

## Privacy
- Collected: inquiry category, optional name, email, message, consent.
- Purpose: reply to the inquiry; abuse protection (short-lived rate counters).
- Not collected: analytics, advertising identifiers, tracking cookies.
- Retention: kept while relevant; deletion on request via the contact form.
- Storage: Cloudflare D1.
- Public privacy page (`/legal/privacy`) is a draft marked for founder review.

## What is not claimed
No penetration test has been run. This document is not a compliance certification.
