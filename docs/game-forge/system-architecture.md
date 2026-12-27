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
