# API Specification — Tervallion Core

Base: same origin as the site. All responses JSON unless noted.

## Public

### GET /api/health
`200 { "ok": true, "service": "tervallion", "time": "<ISO>" }`

### GET /api/portfolio?category=<CATEGORY>
Returns public, non-archived ventures.
`200 { "items": [ PublicVenture, ... ] }`
Invalid category is ignored (returns all). `PublicVenture` fields:
`id, slug, name, category, summary, problem, target_audience,
value_proposition, offer, business_model, stage, current_milestone,
external_link, disclaimer, updated_at`.
Excluded (founder-only): `main_blocker, next_action, risk_level, owner,
visibility, archived`.

### GET /api/portfolio/:slug
`200 { "venture": PublicVenture, "products": [ PublicProduct ] }`
`404 { "error": "Not found" }` for private, archived, or unknown slugs.

### GET /api/products
`200 { "items": [ PublicProduct ] }` (public only)

### GET /api/products/:slug
`200 { "product": PublicProduct }` · `404` if private/unknown

### POST /api/inquiries
Request JSON:
```json
{ "category": "PARTNERSHIP", "name": "optional", "email": "you@example.com",
  "message": "10–4000 chars", "consent": true, "website": "" }
```
- `website` is a honeypot; if non-empty the request is accepted but not stored.
- Validation: email format, message length ≥10, consent required.
- Rate limit: 5 / hour / IP → `429`.
- `201 { "ok": true, "id": <n> }` · `400 { "error": "..." }` · `429 { "error": "..." }` · `500` on failure.

## Admin (founder session required; default deny)

Authentication: `POST /admin/login` (form: `password`) → `302` + `Set-Cookie: tv_session`.
Cookie is HMAC-signed, HttpOnly, SameSite=Lax, 8h TTL. `GET /admin/logout` clears it.
Unauthenticated `GET` → `302 /admin/login`; unauthenticated JSON/write → `401`.

Every admin `POST` must include `csrf_token` (per-session) → otherwise `403`.

### Pages (HTML)
`GET /admin`, `/admin/ventures`, `/admin/ventures/new`, `/admin/ventures/:id[/edit]`,
`/admin/products`, `/admin/products/new`, `/admin/products/:id/edit`,
`/admin/ip`, `/admin/ip/new`, `/admin/ip/:id/edit`,
`/admin/milestones`, `/admin/milestones/new`, `/admin/milestones/:id/edit`,
`/admin/evidence`, `/admin/evidence/new`, `/admin/inquiries`.

### Mutations (form-urlencoded; all need `csrf_token`)
| Action | Route | Result |
|---|---|---|
| Create venture | `POST /admin/ventures` | `302 → /admin/ventures/:id` |
| Update venture | `POST /admin/ventures/:id` | `302 → /admin/ventures/:id` |
| Delete venture | `POST /admin/ventures/:id/delete` | `302 → /admin/ventures` |
| Create product | `POST /admin/products` | `302 → /admin/products/:id/edit` |
| Update product | `POST /admin/products/:id` | `302 → /admin/products/:id/edit` |
| Delete product | `POST /admin/products/:id/delete` | `302 → /admin/products` |
| Create IP asset | `POST /admin/ip` | `302 → /admin/ip` |
| Update IP asset | `POST /admin/ip/:id` | `302 → /admin/ip` |
| Delete IP asset | `POST /admin/ip/:id/delete` | `302 → /admin/ip` |
| Create milestone | `POST /admin/milestones` | `302 → /admin/milestones` |
| Update milestone | `POST /admin/milestones/:id` | `302 → /admin/milestones` |
| Delete milestone | `POST /admin/milestones/:id/delete` | `302 → /admin/milestones` |
| Create evidence | `POST /admin/evidence` | `302 → /admin/evidence` |
| Delete evidence | `POST /admin/evidence/:id/delete` | `302 → /admin/evidence` |
| Set inquiry status | `POST /admin/inquiries/:id/status` | `302 → /admin/inquiries` |

Validation: enum fields coerced to allowlists; slugs auto-generated and checked
for uniqueness; external links must be valid http(s) URLs; dates must be
`YYYY-MM-DD`.

## Security headers (all responses)
`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
`Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`,
`Cross-Origin-Opener-Policy: same-origin`, `Strict-Transport-Security` (HTTPS),
`Cache-Control: no-store` (HTML).

## SEO endpoints
`GET /robots.txt` (disallow `/admin`, sitemap link) · `GET /sitemap.xml`
(static pages + public ventures + public products).
