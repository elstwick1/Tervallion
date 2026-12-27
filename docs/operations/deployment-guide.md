# Deployment Guide — Tervallion Core

Target: **Cloudflare Pages + D1**, deployed to the founder's own Cloudflare
account via `wrangler` (CF BYOK).

## Prerequisites
- Node 18+ (this repo built with Node 22), npm.
- A Cloudflare API token with **Cloudflare Pages: Edit** and **D1: Edit**
  permissions, entered in the project's Deploy panel (the `setup_cloudflare_api_key`
  tool loads it as `CLOUDFLARE_API_TOKEN`).
- Never run `wrangler login` / OAuth in this environment — it does not work.

## 1. Local development
```bash
npm install
npm run build                                    # → dist/ (_worker.js, _routes.json, static/)
npm run db:migrate:local                         # apply migrations to local SQLite
npm run db:seed                                  # insert demo/seed data
npx wrangler pages dev dist --d1=tervallion-production --local --ip 0.0.0.0 --port 3000
```
Local secrets go in `.dev.vars` (gitignored) — copy `.env.example`:
```
ADMIN_PASSWORD=<your local password, >=8 chars>
SESSION_SECRET=<random string, >=16 chars>
```
Open http://localhost:3000 (public) and http://localhost:3000/admin (founder,
sign in with ADMIN_PASSWORD).

Run tests against a running server:
```bash
npm test        # node tests/integration.mjs (BASE_URL default http://localhost:3000)
```

## 2. Production (BYOK)

```bash
# 2.1 Authenticate (tool loads the token from the Deploy panel)
#     then verify:
npx wrangler whoami

# 2.2 Resolve the D1 database: reuse if it exists, else create it
npx wrangler d1 list
npx wrangler d1 create terrvallion-production        # only if missing
# → copy the database_id into wrangler.jsonc (d1_databases[0].database_id)

# 2.3 Apply migrations to the remote D1
npx wrangler d1 migrations apply tervallion-production --remote

# 2.4 Create the Pages project (first deploy only)
npx wrangler pages project create <project-name> \
  --production-branch main --compatibility-date 2026-05-03

# 2.5 Set production secrets (piped stdin)
echo "<admin-password>"  | npx wrangler pages secret put ADMIN_PASSWORD  --project-name <project-name>
echo "<session-secret>"  | npx wrangler pages secret put SESSION_SECRET  --project-name <project-name>

# 2.6 Build + deploy
npm run build
npx wrangler pages deploy dist --project-name <project-name> --branch main
```
Note: `npm run deploy` in `package.json` does build + deploy with
`--project-name tervallion --branch main`; if the project name differs, pass it
explicitly instead.

## 3. Verify production
```bash
curl https://<project-name>.pages.dev/api/health
curl -I https://<project-name>.pages.dev/            # 200, security headers present
curl -I https://<project-name>.pages.dev/admin       # 302 → /admin/login
curl https://<project-name>.pages.dev/sitemap.xml
```

## 4. Optional: seed production (founder decision)
```bash
npx wrangler d1 execute tervallion-production --remote --file=./seed.sql
```
Only run if you want the demo records live; edit `seed.sql` first or add real
records through `/admin`.

## Notes
- This site does **not** inherit Genspark Hosted access rules — it lives on the
  founder's own Cloudflare account.
- `wrangler.jsonc` currently carries `database_id: "local-dev-placeholder"` for
  local dev; replace it with the real id in step 2.2 before the remote deploy.
- `dist/` and `.wrangler/` are gitignored and rebuilt on deploy.
