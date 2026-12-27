# Roadmap — Tervallion Game Forge

**Planning status:** Proposed; no implementation status is implied.

## Phase 0 — Evidence and product definition
- Preserve and audit existing Tervallion Core.
- Approve the initial market hypothesis: Sort Puzzle first; Screw/Unbolt challenger; Block later.
- Define template schema, runtime boundary, and playtest protocol.
- Establish asset provenance, permission matrix, and export requirements.
- Confirm no paid dependencies.

Exit gate: founder approves product scope, initial game concept, and test cohort.

## Phase 1 — Player-market prototype
- Build a small standalone Sort Puzzle game.
- Implement deterministic mechanics, authored levels, touch controls, and responsive layout.
- Build a separate small Screw/Unbolt mechanic prototype if it can share the same low-cost runtime.
- Test both prototypes with 20–30 target players as qualitative research.
- Record completion, confusion, replay intent, defects, and device/browser results.

Exit gate: choose the first commercial game direction from documented player evidence; do not infer market fit from downloads alone.

## Phase 2 — Runtime proof
- Build a reusable Canvas2D/DOM/SVG runtime as justified by the prototype.
- Add tests for state transitions, valid/invalid moves, scoring, reset, solvability, and win/loss.
- Package one standalone HTML5 build.

Exit gate: deterministic tests pass and build plays on representative Android and desktop browsers.

## Phase 3 — Forge MVP
- Project creation and persistence.
- Versioned template registry and JSON schema validation.
- Guided game configuration, preview, and editor workflow.
- Build/export pipeline.
- Private-by-default project authorization.
- Generator and runtime version records.

Exit gate: creator can generate, edit, save, validate, and export without writing code.

## Phase 4 — Asset Foundry
- Asset registry and metadata.
- Source storage and optimized preview workflow.
- Versioning, hashes, provenance, and rights evidence.
- Permission matrix for game embedding versus source resale/sublicensing.
- Commercial export gate and license manifest.

Exit gate: every asset in a commercial export has a documented compatible rights basis; asset-pack resale requires separate clearance.

## Phase 5 — Publisher catalog and distribution tests
- Add game catalog schema, public pages, review and release lifecycle.
- Publish approved demo to Tervallion and evaluate itch.io.
- Submit to CrazyGames only after quality, privacy, technical, and SDK review.
- Review Poki exclusivity terms before any commitment.
- Verify Shopee digital-goods policy and alien.co.id identity/eligibility before listing.

Exit gate: one channel produces verified player activity and the actual terms/economics are recorded.

## Phase 6 — Growth
- Improve mechanics and templates using measured player evidence.
- Add a second template (Screw/Unbolt or Block) based on the Phase 1 decision.
- Build reusable visual/audio/UI packs.
- Add localization and accessibility.

## Phase 7 — Advanced generation
- Provider-neutral optional AI planner.
- AI-assisted level ideation and balancing suggestions.
- AI-assisted asset workflow with strict provenance and rights review.

## Phase 8 — Expansion decisions
Merge-2, native mobile packaging, ad/IAP integration, live-ops, and 3D each require a separate business case and explicit founder approval.

## Dependencies and blockers

- Authentication and authorization before multi-user public creator accounts.
- R2 or equivalent storage decision before external asset uploads.
- Contributor agreements before commissioned assets enter commercial packs.
- Platform terms and payout eligibility before distribution monetization.
- Analytics and privacy design before player-level event collection.
- Rights review before commercial exports or resale.

## Release discipline

No phase is complete without a working artifact, test evidence, and documented acceptance. No dates are implied until capacity and sequencing are approved.
