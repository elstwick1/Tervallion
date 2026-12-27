# Launch Checklist — Tervallion Core

## Before the first production deploy
- [ ] Founder has entered a Cloudflare API token in the project Deploy panel
      (CF BYOK path) — or approved another hosting path.
- [ ] `npx wrangler whoami` confirms the correct Cloudflare account.
- [ ] D1 database `tervallion-production` exists (created or reused) and its
      `database_id` is written into `wrangler.jsonc`.
- [ ] `npx wrangler d1 migrations apply tervallion-production --remote` run.
- [ ] Production secrets set:
      `echo "<value>" | npx wrangler pages secret put ADMIN_PASSWORD --project-name <project>`
      `echo "<value>" | npx wrangler pages secret put SESSION_SECRET --project-name <project>`
- [ ] `ADMIN_PASSWORD` ≥ 8 chars, `SESSION_SECRET` ≥ 16 chars (random).
- [ ] `npm run build` passes and integration tests pass locally (`npm test`).
- [ ] `dist/` contains `_worker.js`, `_routes.json`, `static/*`.

## Content review (founder)
- [ ] Seed/demo records reviewed — replace demo copy with real records, or
      keep them marked honestly (stage labels correct, no LIVE unless live).
- [ ] Legal drafts reviewed: `/legal/privacy`, `/legal/terms`, `/legal/status`
      (remove the "Draft for founder review" notices only after review).
- [ ] Tagline decision: "Build What Lasts." is a working draft, not approved canon.
- [ ] No fabricated customers, revenue, partnerships, testimonials, registrations.

## Security
- [ ] Production admin password is NOT the local dev value.
- [ ] `.dev.vars` is not committed (`.gitignore` covers it).
- [ ] HTTPS active (Cloudflare Pages provides it); HSTS header present.
- [ ] `robots.txt` disallows `/admin`; admin is `noindex`.
- [ ] Rate limits behave as expected on the live URL.

## After deploy (verification)
- [ ] `curl https://<project>.pages.dev/api/health` → `{ "ok": true }`
- [ ] Public pages 200: `/`, `/portfolio`, `/approach`, `/contact`, `/legal/privacy`
- [ ] `/admin` redirects to `/admin/login` when signed out
- [ ] Submit a test inquiry → appears in `/admin/inquiries` (then mark SPAM/CLOSED)
- [ ] `sitemap.xml` lists only public records; private venture returns 404

## Rollback
- [ ] Cloudflare Pages keeps previous deployments — roll back from the dashboard.
- [ ] D1: restore from an export (`npx wrangler d1 export ... --remote --output=...`) or write a forward migration.
