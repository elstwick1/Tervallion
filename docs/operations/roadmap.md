# Roadmap — Tervallion Core

## Phase 0 — Audit ✅
Repository inspected (empty repo, no commits), stack chosen (Hono + Cloudflare
Pages + D1), architecture documented.

## Phase 1 — Brand & public MVP ✅ (implemented)
- Brand foundation (tokens, voice, architecture docs)
- Homepage, Approach, Method, Portfolio index, Venture detail, Product index +
  detail, Contact, Legal pages
- Responsive design, SEO (canonical, OG, sitemap, robots), accessibility basics
- Contact workflow: validation, consent, honeypot, rate limit, success/error states

## Phase 2 — Portfolio management ✅ (implemented)
- Venture registry, IP asset registry, Milestone tracking, Evidence registry
- Visibility controls (PUBLIC/PRIVATE, disclosure levels)
- Founder dashboard (real counts only), audit trail
- Founder auth: password → signed session cookie + CSRF, default deny

## Phase 3 — Product conversion ⏳ (partial)
- Product pages: ✅ implemented (status-honest, FAQ, non-LIVE notice)
- Waitlist / checkout: ⛔ not implemented (requires founder approval + a policy)
- Onboarding flows: ⛔ not implemented (no live product yet)
- Support/feedback: contact form only

## Phase 4 — Growth ⛔ (not started)
Search/filtering beyond category, analytics, portfolio reporting, distribution
automation, localization, partner/licensing workflows, further integrations.

## Explicitly not planned without approval
Clerk integration (Google sign-in), paid API plans, production migrations,
domain/trademark/company registration, any deployment that costs money.

## Next three priorities
1. Founder sets production secrets (ADMIN_PASSWORD, SESSION_SECRET) and reviews
   the legal drafts before public launch.
2. Enrich the seeded records with real evidence/milestones once available.
3. Decide on Phase 3 conversion (waitlist vs checkout) only when a product is
   actually ready.
