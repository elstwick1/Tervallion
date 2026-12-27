# PRD — Tervallion Core

Version 1.0 · 27 December 2026 · Status: implemented (MVP, Phase 1 + Phase 2)

## 1. Problem
A multi-venture builder needs a credible parent brand and a practical system to:
- present the venture house credibly;
- organise multiple businesses and IP assets;
- separate concepts from validated products;
- route visitors to relevant products;
- keep an honest record of ownership and evidence;
- avoid unnecessary infrastructure and operating costs.

## 2. Goals
- Explain Tervallion's identity quickly.
- Display approved public portfolio assets, data-driven.
- Support venture, IP, product, application, publishing, creative, education categories.
- Convert visitors into qualified inquiries.
- Provide a secure founder-only portfolio operation workflow.
- Stay mobile-friendly, maintainable, provider-neutral, zero-cost-first.

## 3. Non-goals
No investment marketplace, no equity trading, no funding portal, no multi-tenant
SaaS, no ERP, no social network, no generic AI chatbot, no public database of
confidential concepts.

## 4. Personas
- **Visitor / prospective partner** — wants to understand what Tervallion is and
  what is real today.
- **Founder (operator)** — needs to register ventures, IP, milestones, evidence,
  and read inquiries.
- **Future collaborator / licensee** — needs a clear path to make contact.

## 5. Requirements → implementation
| Requirement | Where implemented | State |
|---|---|---|
| Homepage: hero, positioning, highlights, method, categories, principles, CTA | `src/pages/home.tsx` | ✅ |
| About/Approach + Method | `src/pages/approach.tsx` | ✅ |
| Portfolio listing with category filter, stage labels, empty state | `src/pages/portfolio.tsx`, `GET /portfolio?category=` | ✅ |
| Venture detail (problem, audience, value, offer, stage, evidence, related IP/products, CTA, disclaimer) | `src/pages/portfolio.tsx` → `VentureDetailPage` | ✅ |
| Product listing + product detail (FAQ, pricing note, support route) | `src/pages/products.tsx` | ✅ |
| Contact form: category, optional name, email, message, consent; client+server validation; spam protection; rate limiting; success/error states | `src/pages/contact.tsx`, `POST /contact`, `POST /api/inquiries` | ✅ |
| Legal pages (privacy, terms, status disclosures) as review-flagged drafts | `src/pages/legal.tsx` | ✅ |
| Founder dashboard + venture/IP/milestone/evidence registries + inquiry inbox | `src/pages/admin.tsx`, `src/index.tsx` admin routes | ✅ |
| Visibility controls (PUBLIC/PRIVATE), disclosure levels | SQL filters in `src/lib/db.ts` | ✅ |
| Audit trail for admin actions | `audit_events` + `db.audit()` | ✅ |
| Google sign-in via Clerk | integration boundary only | ⛔ planned |
| Checkout / waitlist (Phase 3) | — | ⛔ planned |

## 6. Success signals (non-fabricated)
These are targets, not claims: visitor→inquiry conversion, public portfolio
coverage (records with complete stage + evidence), inquiry response time, no
private record ever appearing publicly.
