# Security

This document describes the security posture of the Tervallion platform as
implemented in this repository. It is an honest accounting, not a certification.

## Reporting

Use the `/contact` form (category: General, subject: security). Please do not
open a public issue for a vulnerability.

## What is implemented

### Access control
- **Public site** — no login required.
- **Admin (`/admin/*`)** — default deny. Every admin route is behind a session
  check in `src/index.tsx`. No route is protected by client-side logic.
- **Session** — an HMAC-SHA256 signed cookie (`tv_session`) issued only after a
  correct password. `HttpOnly`, `SameSite=Lax`, `Secure` on HTTPS, 8-hour TTL.
  Verification uses constant-time comparison.
- **Default deny when unconfigured** — if `ADMIN_PASSWORD` or `SESSION_SECRET`
  is missing (or too short), admin login is disabled (`503`) rather than falling
  back to a default credential.
- **CSRF** — every admin write (`POST`) must carry a per-session `csrf_token`
  derived from the session signature. Missing/invalid → `403`.
- **Private records** — ventures with `visibility = PRIVATE` or `archived = 1`
  are filtered in SQL (`listPublicVentures`, `getPublicVentureBySlug`). Private
  IP assets (`disclosure_level != PUBLIC`) are never rendered publicly. Public
  API serializers omit `main_blocker`, `next_action`, `risk_level`, `owner`,
  `visibility`, `archived`.

### Input handling
- Server-side validation and normalization for every input (`src/lib/validate.ts`,
  `parse*Body` helpers in `src/index.tsx`). Enum fields are coerced to an
  allowlist; unknown values fall back to a safe default.
- **Parameterized SQL only** — all queries use `?` bindings via D1 prepared
  statements. No string interpolation of user input.
- **XSS** — all output is rendered through Hono JSX, which escapes by default.
  The one `dangerouslySetInnerHTML` uses only hard-coded static copy.
- **Open redirect / SSRF** — external links are accepted only if they parse as a
  valid `http(s)` URL.
- **Slug uniqueness** — enforced in application code before insert/update.

### Abuse protection
- **Rate limiting** — D1-backed counter (`rate_limits` table): contact/inquiry
  5 per hour per IP, admin login 8 per 15 minutes per IP. Returns `429`.
- **Honeypot** — hidden `website` field on the contact form; filled = silently
  accepted and not stored.
- **Consent** — the contact form requires an explicit consent checkbox.

### Headers
Set on every response: `X-Content-Type-Options: nosniff`,
`X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`,
`Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security`
(on HTTPS), and `Cache-Control: no-store` on HTML.

### Privacy
- Only the data needed to reply is stored: inquiry category, optional name,
  email, message, consent.
- No analytics or tracking cookies are set.
- Admin pages carry `noindex, nofollow`.
- Retention and deletion approach: see `/legal/privacy` (draft, flagged for
  founder review).

## What is NOT implemented / limitations

- **Multi-user / Google sign-in** is not implemented. The current auth is a
  single-founder password strategy. A Clerk (Google) integration boundary is
  documented in `docs/architecture/security-privacy.md`; no Clerk keys are
  activated.
- **No WAF / bot protection beyond rate limiting and the honeypot.**
- **No automated dependency-vulnerability remediation** — `npm audit` is
  recommended before each release.
- **No penetration test has been conducted.** Do not treat this file as proof
  that the system is fully secure.

## Secrets

Secrets are never in the frontend bundle and never in `wrangler.jsonc`. Use
`.dev.vars` locally (gitignored) and `wrangler pages secret put` in production.
