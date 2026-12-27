# Technical Architecture — Tervallion Game Forge

## 1. Architecture decision

Keep the existing Tervallion Core web application and add a modular game platform. Do not replace Hono/TypeScript/Cloudflare Pages/D1 without evidence that the stack blocks a requirement.

### Repository and deployment separation

1. **Parent venture house:** existing repository elstwick1/Tervallion. Owns corporate site, venture portfolio, parent IP registry, and founder operations. Keep intact.
2. **Factory/publisher product:** separate repository and deployment (proposed Tervallion-Forge). Owns creator workspaces, templates, mechanics, Asset Foundry, rights registry, publisher console, public catalog, exports and channel management.
3. **Individual game titles:** each title gets its own repository and deployment/build. It consumes versioned runtime/template packages and explicit manifests. A game must run independently of the factory service after export.

The factory is the vendor/creation platform; individual game repositories are products/IP instances created or published through it. Keep deployments and data stores separate. The factory can register a game's canonical repo, build hash, manifest, public URL and publisher state, but must not become a runtime dependency.

## 2. Platform components

1. Forge Web UI — project dashboard, template selection, editor, preview, export.
2. Game Spec Service — validates and versions template-specific JSON specs.
3. Template Registry — template metadata, schema, runtime compatibility and release state.
4. Game Runtime — browser-side 2D renderer and mechanics; no AI/network dependency during play.
5. Asset Registry — metadata, rights, version, provenance and storage references.
6. Rights & License Engine — exact-use permissions, evidence, attribution, dependency graph and export hard stops.
7. Build/Export Service — packages runtime, config, approved assets, manifest and docs.
8. Publisher Console — review, approval, immutable release snapshots, channel records.
9. Public Catalog — approved games and asset packs.
10. Distribution Workspace — channel-specific listing kits and evidence; Lynk.id manual listing first.
11. AI Adapter (later) — provider-neutral prompt interpretation and assisted content generation.

## 3. Runtime

Start with Canvas 2D and DOM/SVG for UI. Use a small custom runtime or a narrowly scoped library after benchmark tests. Keep runtime independent of editor. Do not add 3D engine to MVP. Consider PixiJS or Phaser only after benchmark proves value, bundle/performance fit and license compatibility.

## 4. Cloudflare mapping

| Concern | Initial option | Notes |
|---|---|---|
| Factory web/API | Separate Cloudflare Pages + Hono | Independent from parent |
| Factory metadata | Separate D1 | Do not share parent production D1 |
| Binary asset files | R2 | Only after access/cost review |
| Static game builds | Per-game Pages project or R2-backed delivery | Separate deployment per title |
| Background build jobs | Queues/Workers | Later if needed |
| Auth | Clerk Google-only adapter | Configure; no hardcoded credentials |
| AI | BYOK/provider adapter | Disabled by default |
| Analytics | Privacy-conscious event collection | No tracker without approval |

## 5. Data model proposal

Additive schema; review exact SQL before migration:
- game_templates, template_versions, mechanics_modules, mechanics_versions;
- game_projects, project_versions, game_specs;
- game_builds, build_artifacts, validation_reports;
- game_assets, asset_versions, asset_sources, asset_rights, asset_licenses, asset_evidence;
- asset_packs, asset_pack_items, project_asset_uses;
- publisher_submissions, review_decisions, release_snapshots;
- game_catalog_entries, distribution_channels, channel_listings;
- external_traffic_events, sales_records, payout_records (only with authorized evidence);
- users, creator_profiles, organizations, memberships, roles, audit_events, support_reports.

Tenant-owned tables need explicit owner/org scope, foreign keys, indexes, uniqueness, timestamps, archive behavior and deletion/retention notes. Existing parent D1 is not reused.

## 6. Generator contract

Input: template ID/version, schema-valid spec, approved asset refs, optional level data, export target.  
Output: deterministic build, manifest, generator/runtime/template versions, validation report, build hash.

No arbitrary executable code in project configuration. Never execute generated code in the main app origin.

## 7. Preview and security

- Preview in sandboxed iframe with restrictive CSP.
- Separate creator/editor origin from game runtime where feasible.
- No admin cookies/private APIs from runtime.
- File type/size checks, content validation, private storage and short-lived signed access.
- Rate-limit generation/export; audit sensitive actions.
- Keep secrets server-side; treat uploads and project descriptions as untrusted.

## 8. Export format

Versioned ZIP: index.html, runtime/, game.json, assets/, manifest.json, THIRD_PARTY_NOTICES.md, README.md. Manifest records asset IDs, versions, hashes, creators, sources, license, attribution, permissions and runtime/template versions.

## 9. Versioning

Semantic versions for runtime/templates/packs. Projects pin versions. New template releases never silently rewrite existing projects. Migrations are explicit. Export builds are immutable snapshots.

## 10. Distribution / Lynk.id

Lynk.id is a storefront/checkout endpoint, not a public game-discovery engine. Support manual listing kit, product copy, cover, screenshots, play/download URL, license summary, buyer instructions, support contact, suggested price and tracked link. Do not invent a Lynk API or automate publishing without official authorization. Record current fee/terms snapshots and actual listing URLs only after publication is verified.

## 11. Operating constraints

Zero-cost-first, Cloudflare-first, separate factory/parent databases, separate game deployments. No paid services, domain, analytics, or marketplace commitments without founder approval. No production migration without backup and explicit approval. No mandatory CI/CD.


## 10. Deployment model decision — BYOC first, not vendor-hosted production

### Terminology

- BYOK (Bring Your Own Key): user supplies an API key for a third-party service, commonly an AI provider.
- BYOC (Bring Your Own Cloud): user owns the cloud account where production workloads are deployed; the vendor may provide the control plane or deployment tooling.
- SaaS-hosted: Tervallion owns and pays for production hosting and carries usage/cost/abuse risk.
- Export/self-host: creator downloads a standalone package and deploys it themselves.

A Cloudflare OAuth Client ID + Client Secret identifies Tervallion's registered OAuth application. It is not the user's deployment permission and is not a substitute for an API token. In OAuth, each user separately authorizes the app and grants account-scoped access. Never ask each creator to invent a client ID and client secret for the Tervallion app.

### Recommended launch model

Use a hybrid Tervallion control plane + customer-owned production deployment:

1. Forge editor, template catalog, project metadata, rights registry, preview orchestration, and publisher console run in Tervallion's own Cloudflare Pages/Workers + separate D1 account.
2. Factory preview is a temporary, quota-limited convenience, not unlimited free production hosting. Enforce expiry, project/build quotas, storage limits, rate limits, and abuse controls.
3. Default production output is a deterministic standalone HTML5 ZIP or generated repository containing index.html, runtime, game spec, approved assets, manifest, license notices, and deployment README.
4. Creator owns the destination account. For Cloudflare, the creator connects their own GitHub repository to Cloudflare Workers & Pages using the official GitHub App/native integration, or uploads the static package to their own Pages project. The game runs under the creator's account and its billing/limits.
5. Factory stores only deployment metadata the user chooses to share: provider, account alias (not secret), repository URL, build hash, deployment URL, status, and last verified time.

### MVP credential workflow — no token collection

- Do not request Cloudflare API tokens, global API keys, Cloudflare passwords, or customer OAuth client secrets in the MVP.
- Provide a guided deployment wizard with generated ZIP/repository and copy-ready instructions. User performs account connection and deployment in their own Cloudflare dashboard.
- Use the official Cloudflare Workers & Pages GitHub App/native Git integration where supported. It authorizes selected repositories and can deploy on push without Tervallion running GitHub Actions.
- Static HTML5 games prefer Cloudflare Pages or equivalent static hosting. Use Workers only when a real server-side function is needed.
- Custom domain is optional and belongs to the creator.

### Later BYOC automation — only after demand and security review

1. Prefer provider-supported OAuth with explicit per-user consent, narrow scopes, account selection, revocation, and audit logs.
2. If Cloudflare OAuth is unavailable or unsuitable for the exact deployment API, offer a user-created, narrowly scoped Cloudflare API token as an advanced fallback. Cloudflare's official guide supports scoped policies and account/zone restrictions; token compatibility varies by endpoint.
3. Do not store raw tokens in D1, browser storage, source code, logs, analytics, or URLs. Persistent automation requires a dedicated secrets-vault/encryption design, key rotation, revocation, least privilege, audit, and breach response.
4. OAuth client secret belongs only on Tervallion's trusted server, never in browser code or game exports.
5. Make every deploy a user-confirmed action. Show destination account, project, requested scopes, resources, cost/limits, and rollback instructions first.

### Cloudflare-specific cost boundary

Cloudflare's documented multi-tenant architecture includes Workers for Platforms, Dispatch namespaces, SSL for SaaS, and per-tenant D1/KV/R2. Its SaaS-platform guide lists a Workers Paid plan prerequisite for Workers for Platforms/Dispatch namespaces. This is not the zero-budget MVP path. Do not build a vendor-hosted per-user Worker fleet or depend on SSL for SaaS in the initial release.

### Operating and commercial consequences

- Tervallion pays for the Forge control plane and capped temporary previews.
- Creator pays their own cloud usage, custom domain, and any paid provider feature. BYOC does not mean “free forever.”
- If a creator does not want to deploy, they can download the package or choose a free static host.
- Never promise unlimited free hosting or unlimited free AI generation.
- No deployment is performed on the creator's behalf in MVP; mark USER_DEPLOYED only after a real URL/evidence is supplied and checked.

### Monetization aligned to this model

Start with free editor + export, then monetize original templates, game kits, asset packs, source-code licenses, and studio/commercial licenses. Hosted convenience is a later product with explicit quotas and cost controls. Do not build subscription billing, metered cloud provisioning, marketplace payouts, or revenue share in MVP.
