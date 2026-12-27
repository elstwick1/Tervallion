# Game Forge Deployment & Hosting Model

**Decision:** BYOC-first production deployment, Tervallion-hosted control plane, standalone export always available.  
**Status:** Proposed architecture; no customer infrastructure is connected and no deployment automation is authorized.

## 1. Correct terminology

| Model | Meaning | Who owns production cloud |
|---|---|---|
| SaaS-hosted | Vendor runs the workload | Tervallion |
| Self-host/export | User downloads and deploys package | Creator |
| BYOC | Vendor product/control plane, workload in user's cloud | Creator |
| BYOK | User supplies an API key for a third-party provider | Depends on service |

Hosting games in the customer's Cloudflare account is BYOC, not BYOK.

A Cloudflare OAuth Client ID/Client Secret identifies the Tervallion OAuth application. It is not the user's account credential. The user separately authorizes the app and grants scopes. Do not ask each creator to provide their own OAuth client secret for our app.

## 2. MVP topology

- Control plane: Tervallion-Forge on Tervallion's own Cloudflare Pages/Workers, with a separate D1 database isolated from the parent venture-house D1.
- Preview: limited, temporary browser preview hosted by Tervallion. Enforce quotas, expiry, rate limits, file limits, and abuse reporting. No unlimited free hosting promise.
- Build artifact: deterministic standalone HTML5 ZIP or generated repository with index.html, runtime, game config/spec, licensed assets, manifest, third-party notices, README and deployment instructions.
- Production: creator deploys to their own account/provider. Static HTML5 games prefer Cloudflare Pages; Workers only when server-side functions are actually required.
- Registry: Tervallion stores project/build metadata, destination provider, optional repository URL, deployment URL, build hash, user-confirmed state and last verification. Never store cloud secrets in ordinary metadata.

## 3. Three deployment paths

### Path A — Export ZIP (default, zero credential risk)

1. Creator finishes preview and validation.
2. Forge builds an immutable ZIP with checksums and manifest.
3. Creator downloads it.
4. Creator uploads it to their chosen static host or deploys it using their own tooling.
5. Creator optionally submits the resulting URL to Forge for catalog/release registration.

This works even if the factory is offline.

### Path B — User-owned GitHub repository + Cloudflare native integration (recommended beginner path)

1. Forge generates a standalone repository or repository-ready ZIP.
2. Creator puts it in a GitHub repository they own.
3. Creator signs in to their own Cloudflare dashboard.
4. Creator installs/authorizes the Cloudflare Workers & Pages GitHub App for only the selected repository.
5. Creator connects the repository to their own Pages/Workers project and configures build settings.
6. Cloudflare deploys on pushes to the selected branch; Cloudflare supplies preview URLs and deployment status.

This avoids Tervallion holding the creator's Cloudflare API token and avoids Tervallion requiring GitHub Actions. GitHub authorization and installation are distinct: the user authorizes their identity and separately chooses which repositories the Cloudflare app can access.

### Path C — Future one-click BYOC automation (not MVP)

1. Tervallion registers an OAuth integration if the required Cloudflare API endpoints and scopes support it.
2. User explicitly authorizes the app, selects destination Cloudflare account, and reviews resources/scopes.
3. Tervallion receives a delegated token and deploys only the selected project.
4. User can revoke access; Tervallion audits deploys, rotates/revokes credentials, and supports rollback.

If OAuth is unavailable or does not cover the required endpoint, a user-created narrowly scoped Cloudflare API token may be offered as an advanced fallback. Cloudflare supports account/user API tokens with selected permissions and account/zone scope; compatibility depends on endpoint. Never ask for the global API key or account password.

## 4. Secret handling

- Never put Cloudflare tokens, OAuth client secrets, or refresh tokens in browser code, game packages, D1 plaintext columns, logs, analytics, URLs, or public repositories.
- OAuth client secret belongs only on Tervallion's trusted server, never in the browser.
- Prefer no customer credential collection in MVP.
- Persistent delegated access requires encrypted secret storage/KMS design, least privilege, token rotation, revocation, audit logs, breach response, and independent security review.
- Every deploy is a user-confirmed action with destination account, project, permissions, resources, cost/limit note, and rollback plan shown before execution.

## 5. Cloudflare cost constraints

Cloudflare's documented multi-tenant architecture includes Workers for Platforms, Dispatch namespaces, SSL for SaaS, and per-tenant D1/KV/R2. Its SaaS-platform guide lists a Workers Paid plan prerequisite for Workers for Platforms/Dispatch namespaces. This is not the zero-budget MVP path. Do not base the MVP on a vendor-hosted per-user Worker fleet or custom-domain tenancy.

The creator pays their own cloud usage, custom domain and paid provider features. Tervallion pays only for its control plane and capped temporary previews. BYOC does not mean “free forever”; explain provider billing and limits.

## 6. Recommended commercial packaging

| Tier | Offer | Hosting responsibility |
|---|---|---|
| Free | Editor, limited templates, preview, validation, ZIP export | Creator deploys |
| Pack purchase | Premium templates, visual assets, level packs, commercial license | Creator deploys |
| Creator/Studio (later) | Collaboration, versioning, team rights, premium library | Creator deploys |
| Managed hosting (later, only after economics) | Optional hosted production with quotas and service terms | Tervallion, metered and cost-controlled |

Do not launch subscriptions, billing, revenue share, hosted production promises or automated payouts in MVP.

## 7. Explicit non-goals

- No per-creator Workers for Platforms deployment in the free MVP.
- No SSL for SaaS/custom-domain fleet in MVP.
- No API token collection or secret persistence in MVP.
- No production deployment without creator approval.
- No claim that a game is deployed until a real URL/build is checked.
