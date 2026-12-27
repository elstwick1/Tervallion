# Acceptance Criteria — Tervallion Core (v1.0)

Evidence-based: each row states how it was verified.

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | Existing repository was audited | ✅ | Repo was an empty git repo (no commits); audit recorded in delivery report |
| 2 | Brand direction implemented consistently | ✅ | `docs/brand/*`, `public/static/styles.css`, `src/components/ui.tsx`; same tokens across public + admin |
| 3 | Public website is functional | ✅ | 9 public routes return 200 (integration tests) |
| 4 | Portfolio is data-driven | ✅ | `listPublicVentures` from D1; category filter test passes |
| 5 | Venture pages are reusable | ✅ | `/portfolio/:slug` template driven by record fields |
| 6 | Product pages are reusable | ✅ | `/products/:slug` template driven by record fields |
| 7 | Contact workflow functions correctly | ✅ | valid → 200 + success; invalid → 400; API → 201/400; rate limit implemented |
| 8 | Founder portfolio system implemented | ✅ | `/admin` dashboard + 5 registries + inquiries, CSRF-protected |
| 9 | IP registry supports documented ownership status | ✅ | `ownership_status` enum; public shows status only, not legal claims |
| 10 | UI is responsive and accessible | ✅ | mobile-first CSS, breakpoints, skip link, labels, aria-current, focus, reduced-motion |
| 11 | Security basics implemented | ✅ | headers, CSRF, parameterized SQL, default-deny admin, rate limit, honeypot |
| 12 | Tests run and results reported | ✅ | `npm test` → 63 passed, 0 failed (local build) |
| 13 | Documentation reflects actual implementation | ✅ | docs written against the code; implemented/planned/blocked separated |
| 14 | Build and deployment instructions work | ✅ | `npm run build` succeeds; local dev + D1 migrate/seed work; deploy guide documented |
| 15 | No fake business claims | ✅ | Seed data honest (no LIVE, no metrics); test guards fabricated proof numbers |
| 16 | No unapproved paid service activated | ✅ | Only Cloudflare free-tier/D1; no paid APIs |
| 17 | No domain/trademark/company registration purchased/filed | ✅ | None performed |
| 18 | No unauthorized production deployment/destructive migration | ✅ | Only local `--local` D1 used; remote deploy is the founder-approved step |
| 19 | Repository changes are reviewable | ✅ | Committed to `elstwick1/Tervallion` on `main` |
| 20 | Final delivery includes accurate implementation + blocker report | ✅ | See delivery report in the response |

## Tests not run (and why)
- Lighthouse scores — not run in this environment; not claimed.
- Automated accessibility audit (axe) — not run; manual a11y review only.
- Load/performance test — not run (small edge app; not claimed).
- Real-device mobile matrix — verified via responsive CSS breakpoints, not a device lab.
