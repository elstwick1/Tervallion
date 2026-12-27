# Tervallion

**Venture house · IP portfolio · Digital product ecosystem**

Tervallion is a parent venture-building platform. This repository contains the
public venture-house website, a data-driven portfolio, and a founder-only
portfolio operating system (venture registry, IP asset registry, milestone
tracking, evidence registry, inquiry inbox).

Working tagline: **Build What Lasts.** (draft — not yet approved brand canon)

---

## Live production

- **URL**: https://tervallion.pages.dev
- **Cloudflare Pages project**: `tervallion` (branch `main`)
- **D1**: `tervallion-production` (migrated + seeded, 27 Dec 2026)
- **Secrets set**: `ADMIN_PASSWORD`, `SESSION_SECRET`

## Status

| Area | State |
|---|---|
| Public website (home, approach, method, portfolio, venture detail, products, contact, legal) | ✅ Implemented |
| Portfolio data model (D1) + migrations + seed | ✅ Implemented |
| Public JSON API (`/api/portfolio`, `/api/products`, `/api/inquiries`, `/api/health`) | ✅ Implemented |
| Contact workflow (validation, rate limit, honeypot, consent) | ✅ Implemented |
| Founder operating system (dashboard, ventures, products, IP, milestones, evidence, inquiries, audit) | ✅ Implemented |
| Admin auth (password → signed session cookie, CSRF, default deny) | ✅ Implemented (single-founder local strategy) |
| Google sign-in via Clerk (multi-user production auth) | ⛔ Planned / blocked — integration boundary documented, not activated |
| Automated tests (`tests/integration.mjs`) | ✅ 63 assertions run and passing locally |
| Paid third-party services | ⛔ None activated (zero-cost-first) |
| Production deployment | ⏳ Pending (Cloudflare Pages + D1, BYOK) |

---

## Stack

- **Hono** (TypeScript, JSX SSR) on **Cloudflare Pages** — `src/`
- **Cloudflare D1** (SQLite) — `migrations/`, `seed.sql`
- **Vite** + `@hono/vite-build` — build to `dist/`
- **Vanilla CSS** design system — `public/static/styles.css` (no CSS framework)
- **Wrangler** for local dev and deploy

---

## Project structure

```
src/
  index.tsx            # Hono app: routes, API, admin, security middleware
  lib/
    types.ts           # Shared types + every enum (stages, categories, statuses)
    db.ts              # Parameterized D1 queries (ventures, products, ip, milestones, evidence, inquiries, audit, rate limit)
    auth.ts            # Founder session (HMAC signed cookie), password verify, CSRF
    validate.ts        # Server-side input parsing + validation helpers
  components/
    ui.tsx             # Doc shell, header, footer, badges, sections, empty state
  pages/
    home.tsx  approach.tsx  portfolio.tsx  products.tsx  contact.tsx  legal.tsx  admin.tsx
public/static/
  styles.css  app.js  favicon.svg
migrations/
  0001_initial_schema.sql
seed.sql               # Local demo data (honest early-stage records, no fabricated claims)
tests/
  integration.mjs      # HTTP integration tests against the built worker
docs/                  # Brand, product, design, architecture, operations
```

---

## Routes

### Public pages
| Path | Purpose |
|---|---|
| `/` | Homepage: hero, what Tervallion is, portfolio highlights, method, categories, principles, CTA |
| `/approach` | What Tervallion is / is not, what it builds, stage-label honesty |
| `/method` | The operating model and evidence classes |
| `/portfolio` | Filterable portfolio listing (`?category=VENTURE|IP|PRODUCT|APPLICATION|PUBLISHING|CREATIVE|EDUCATION|OTHER`) |
| `/portfolio/:slug` | Venture detail (only `visibility = PUBLIC`, not archived) |
| `/products` | Public product listing |
| `/products/:slug` | Product detail |
| `/contact` | Contact form (`?category=...&subject=...` prefill) |
| `/legal/privacy`, `/legal/terms`, `/legal/status` | Draft policies (flagged for founder review) |
| `/robots.txt`, `/sitemap.xml` | SEO (sitemap generated from public records only) |

### Public API
| Method | Path | Notes |
|---|---|---|
| GET | `/api/health` | `{ ok, service, time }` |
| GET | `/api/portfolio?category=` | Public ventures only (`visibility=PUBLIC`, `archived=0`) |
| GET | `/api/portfolio/:slug` | 404 for private/unknown |
| GET | `/api/products`, `/api/products/:slug` | Public products only |
| POST | `/api/inquiries` | JSON; validated; rate-limited 5/hour/IP; honeypot field `website` |

### Admin (founder-only, `noindex`, default-deny)
`/admin` dashboard · `/admin/ventures` (+new/edit) · `/admin/products` · `/admin/ip` ·
`/admin/milestones` · `/admin/evidence` · `/admin/inquiries` · `/admin/login` · `/admin/logout`

All admin writes require a CSRF token issued per session. Unauthenticated `GET`
redirects to `/admin/login`; unauthenticated JSON/write requests get `401`.
