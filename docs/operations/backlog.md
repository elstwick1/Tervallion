# Backlog — Tervallion Core

Status legend: ✅ done · 🔨 in progress · ⏳ planned · 🚫 blocked

## Done (this build)
- ✅ Scaffold Hono + Cloudflare Pages + Vite + D1 (`wrangler.jsonc`)
- ✅ Schema + migration + seed (`migrations/0001_initial_schema.sql`, `seed.sql`)
- ✅ Public pages: `/`, `/approach`, `/method`, `/portfolio`, `/portfolio/:slug`,
  `/products`, `/products/:slug`, `/contact`, `/legal/*`
- ✅ Public API: `/api/health`, `/api/portfolio`, `/api/products`, `/api/inquiries`
- ✅ Contact workflow: validation, consent, honeypot, D1 rate limit, states
- ✅ Founder OS: dashboard, ventures, products, IP registry, milestones,
  evidence, inquiries, audit trail
- ✅ Auth: password → HMAC session cookie, CSRF, default deny
- ✅ Security headers, robots, sitemap, noindex on admin
- ✅ Integration tests (`tests/integration.mjs`) — 63 assertions
- ✅ Docs set: README, SECURITY.md, `.env.example`, brand/product/design/
  architecture/operations

## Planned
- ⏳ Clerk Google sign-in for multi-user production auth (integration boundary
  documented in `docs/architecture/security-privacy.md`)
- ⏳ Real evidence / milestone content for seeded records (founder data entry)
- ⏳ Product waitlist or inquiry-qualification flow (Phase 3, needs approval)
- ⏳ Portfolio search (only if record count justifies it)
- ⏳ R2 bucket for approved media assets (when real images exist)
- ⏳ Analytics (only if privacy-safe and approved)
- ⏳ Export/import of portfolio records (CSV/JSON)

## Blocked
- 🚫 Production deployment — requires Cloudflare API token + founder go-ahead
- 🚫 Legal policy finalization — requires founder legal review
- 🚫 Paid services — zero-cost-first rule; none activated

## Known limitations
- Single shared admin password (no per-user accounts, no MFA)
- No rate-limit cleanup job (rows are overwritten per window; table stays small)
- No automated `npm audit` gate
- No image/media pipeline yet (design is typographic; no fake screenshots)
