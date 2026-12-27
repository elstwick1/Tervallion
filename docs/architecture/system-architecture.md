# System Architecture — Tervallion Core

## Overview

```
Browser
  │  HTTPS
  ▼
Cloudflare Pages (edge)
  ├── Static assets: public/static/* → dist/static/* (styles.css, app.js, favicon.svg)
  └── Worker: dist/_worker.js (Hono app from src/index.tsx)
        ├── Public pages (SSR JSX)
        ├── Public JSON API (/api/*)
        ├── Admin UI + actions (/admin/*, session + CSRF)
        └── Cloudflare D1 binding: DB
              tables: ventures, products, ip_assets, milestones, evidence,
                      inquiries, audit_events, rate_limits
```

No Node.js runtime APIs are used (no `fs`, no `child_process`). All data access
goes through the `DB` D1 binding via prepared statements.

## Source map

| File | Responsibility |
|---|---|
| `src/index.tsx` | Hono app: middleware (security headers, CORS, static), public routes, `/api/*`, admin routes + auth/CSRF middleware, body parsers, serializers, sitemap/robots, 404 |
| `src/lib/types.ts` | All enums + row types + `Bindings` (`DB`, `ADMIN_PASSWORD`, `SESSION_SECRET`) |
| `src/lib/db.ts` | Every D1 query (parameterized), public/private filters, rate limit, stats, audit |
| `src/lib/auth.ts` | Password verify (SHA-256 + constant-time), HMAC-SHA256 signed session cookie, CSRF derivation, `adminConfigured` |
| `src/lib/validate.ts` | `str/optStr/oneOf/slugify/isEmail/validateInquiry/isHttpUrl` |
| `src/components/ui.tsx` | Document shell (SEO head), header/nav, footer, badges, sections, empty state |
| `src/pages/*.tsx` | Page modules: home, approach+method, portfolio+venture, products+product, contact, legal, admin |
| `public/static/styles.css` | Design system tokens + all component styles |
| `public/static/app.js` | Progressive enhancement: mobile nav toggle, client-side contact validation, delete confirm |
| `migrations/0001_initial_schema.sql` | Schema (tables, FKs, CHECK constraints, indexes) |
| `seed.sql` | Local/demo data — honest early-stage records |

## Request flow (public venture)
`GET /portfolio/:slug` → `getPublicVentureBySlug` (`WHERE slug=? AND visibility='PUBLIC' AND archived=0`)
→ `listPublicProductsForVenture` + `listIpAssets` (filtered to `disclosure_level='PUBLIC'`)
→ `VentureDetailPage` JSX → HTML through `Doc` (canonical, OG, description).

## Request flow (admin write)
`POST /admin/ventures` → security headers → auth guard (session cookie, else 302/401)
→ CSRF guard (token must match HMAC of session) → `parseBody` → `parseVentureBody`
(enum coercion, slugify, URL check) → insert → `audit()` → 302 to the record.

## Caching
HTML responses are `Cache-Control: no-store`. Static assets are served from
`dist/static` by Cloudflare Pages.

## Configuration
`wrangler.jsonc`: name `tervallion`, `compatibility_date 2026-05-03`,
`compatibility_flags ["nodejs_compat"]`, `pages_build_output_dir ./dist`,
`d1_databases` binding `DB` → `tervallion-production`.

## Build
`npm run build` → Vite + `@hono/vite-build/cloudflare-pages` → `dist/_worker.js`,
`dist/_routes.json`, `dist/static/*`.
