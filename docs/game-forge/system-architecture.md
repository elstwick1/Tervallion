# Technical Architecture — Tervallion Game Forge

## 1. Architecture decision

Keep the existing Tervallion Core web application and add a modular game platform. Do not replace Hono/TypeScript/Cloudflare Pages/D1 without evidence that the stack blocks a requirement.

### Existing foundation
- Hono + TypeScript SSR on Cloudflare Pages/Workers.
- D1 for relational metadata and registries.
- Existing founder admin, venture/product/IP records, evidence, milestones, audit trail.
- Existing public portfolio and inquiry routes.

### Proposed game platform components

1. **Forge Web UI** — project dashboard, template selection, editor, preview, export.
2. **Game Spec Service** — validates and versions template-specific JSON specs.
3. **Template Registry** — records template metadata, schema, runtime compatibility, and release status.
4. **Game Runtime** — browser-side 2D renderer and mechanics; no AI/network dependency during play.
5. **Asset Registry** — metadata, rights, version, provenance, and storage references.
6. **Build/Export Service** — packages runtime, config, approved assets, manifest, and documentation.
7. **Publisher Catalog** — original game records, release channels, builds, and distribution links.
8. **AI Adapter (later)** — provider-neutral interface for prompt interpretation and assisted content generation.

## 2. Recommended runtime

Start with Canvas 2D and DOM/SVG for UI. Use a small custom runtime or a narrowly scoped library after benchmark tests. Keep the runtime independent of the editor.

Do not add a large 3D engine to the first release. Consider PixiJS or Phaser only after a small benchmark prototype proves that the dependency improves delivery and remains within bundle/performance budgets. Evaluate license, version, maintenance, and bundle size before adoption.

## 3. Cloudflare mapping

| Concern | Initial option | Notes |
|---|---|---|
| Web app / APIs | Existing Cloudflare Pages + Hono | Preserve current app |
| Relational metadata | Existing D1 | Add migrations only after backup and review |
| Binary asset files | R2 | Optional until asset uploads are approved |
| Static game builds | Pages or R2-backed delivery | Choose based on file size, caching, and access needs |
| Background build jobs | Queues / Workers | Later, if build packaging needs async processing |
| Rate limiting | Existing DB approach or Cloudflare controls | Review abuse and cost characteristics |
| AI provider | BYOK/provider adapter | Disabled by default; no provider lock-in |
| Analytics | privacy-conscious event collection | Do not add third-party tracker without approval |

## 4. Data model proposal

Additive tables; exact SQL schema must be reviewed before migration.

- `game_templates`: id, slug, name, genre, version, schema_json, runtime_version, status, license_ref.
- `game_projects`: id, owner_id, title, slug, template_id, template_version, spec_json, status, visibility, created_at, updated_at.
- `game_builds`: id, project_id, build_number, generator_version, runtime_version, artifact_key, manifest_json, build_hash, validation_status, created_at.
- `game_assets`: id, slug, name, asset_type, creator, source, ownership_status, license_type, license_text, commercial_use, attribution, file_key, file_hash, version, disclosure_level, review_status.
- `game_asset_pack_items`: pack_id, asset_id, version, required_or_optional.
- `game_project_assets`: project_id, asset_id, asset_version, usage_role.
- `game_catalog_entries`: id, project_id, approved_build_id, slug, title, description, genre, release_status, visibility, age_rating_note, privacy_note.
- `game_distribution_channels`: id, catalog_entry_id, channel, listing_url, external_id, exclusivity, status, terms_reviewed_at.
- `game_playtest_sessions`: id, project_id, build_id, participant_consent, device_class, completion, feedback, created_at.
- `game_generation_jobs`: id, project_id, provider, model, prompt_hash, input_spec_version, status, output_summary, created_at. Avoid storing raw prompts by default unless necessary and consented.
- `game_audit_events`: actor, action, entity_type, entity_id, detail, created_at.

Prefer stable user IDs and explicit tenant ownership checks. Existing single-founder auth is not automatically suitable for multi-user projects. Multi-user authentication must be designed before opening Forge to external creators.

## 5. Generator contract

Input:
- template ID and version;
- schema-valid game spec;
- approved asset references;
- optional level data;
- export target.

Output:
- deterministic build artifact;
- manifest with source asset IDs and license records;
- generator/runtime/template versions;
- validation report;
- build hash.

No arbitrary executable code in project configuration. If later adding code generation, generate only within a constrained sandbox and review outputs; never execute arbitrary generated code in the main application origin.

## 6. Preview and security

- Preview game in a sandboxed iframe with a restrictive Content Security Policy.
- Separate creator/editor origin from the playable runtime origin where feasible.
- No ambient access to admin cookies or private APIs from game runtime.
- Apply file type/size limits, content validation, and malware scanning strategy before accepting uploads.
- Signed, short-lived access for private files.
- Rate-limit generation and export endpoints.
- Audit sensitive actions.
- Keep secrets server-side; never expose provider keys to browser code.
- Treat uploaded assets and project descriptions as untrusted input.

## 7. Export format

A versioned ZIP with:
- `index.html`
- `runtime/`
- `game.json`
- `assets/`
- `manifest.json`
- `THIRD_PARTY_NOTICES.md`
- `README.md`

The manifest records asset IDs, versions, hashes, creators, sources, license types, attribution, commercial-use status, and runtime/template versions.

## 8. Versioning and compatibility

- Semantic versions for runtime, templates, and asset packs.
- Existing project specs pin their template version.
- New template releases do not silently rewrite existing projects.
- Migration scripts are explicit and reversible where possible.
- Export builds are immutable snapshots.

## 9. Operational constraints

- Zero-cost-first and Cloudflare-first.
- No paid AI generation, third-party hosting, domain, analytics, or marketplace commitments without founder approval.
- No production DB migration without backup and explicit approval.
- Keep deployment separate from code/documentation commits.
- No CI/CD requirement; local/manual verification can be documented.
