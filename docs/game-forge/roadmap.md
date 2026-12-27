# Roadmap — Tervallion Game Forge

**Planning status:** Proposed; no implementation status is implied by this document.

## Phase 0 — Evidence and product definition
- Review existing Tervallion repo and preserve core.
- Confirm initial niche: Block + Sort hybrid-casual puzzle.
- Define first template schema and runtime boundary.
- Document IP/asset provenance and export requirements.
- Confirm no paid dependencies.

Exit gate: founder approves product scope and first game concept.

## Phase 1 — Runtime proof
- Build minimal Canvas 2D puzzle runtime.
- Implement one complete Block Puzzle mechanics module.
- Add touch and keyboard input.
- Create deterministic sample levels and scoring.
- Add tests for board state, valid moves, scoring, reset, and win/loss.
- Package one static HTML5 game.

Exit gate: standalone build plays on Android browser and desktop; core mechanics tests pass.

## Phase 2 — Forge MVP
- Project creation and persistence.
- Template registry and JSON schema validation.
- Guided game configuration.
- Preview/editor workflow.
- Build and export pipeline.
- Project ownership and private-by-default access.
- Generator and runtime version records.

Exit gate: creator can generate, edit, save, validate, and export without writing code.

## Phase 3 — Asset Foundry
- Asset registry and metadata.
- Upload/storage workflow with strict limits.
- Asset pack and versioning.
- Rights and provenance review.
- Commercial export gate and license manifest.
- Internal asset catalog.

Exit gate: every asset in a commercial export has a verified compatible rights record.

## Phase 4 — Second template + publisher catalog
- Add Sort Puzzle template using same runtime architecture.
- Add game catalog schema and public game pages.
- Publisher review and release lifecycle.
- Build version and rollback records.
- Playtest feedback workflow.

Exit gate: two distinct templates share infrastructure without duplicating core systems; one original title passes release checklist.

## Phase 5 — Distribution experiments
- Publish an approved demo to Tervallion.
- Evaluate itch.io submission.
- Prepare CrazyGames submission pack for a polished title.
- Evaluate Shopee/other digital asset marketplace policies.
- Verify alien.co.id identity and eligibility before any listing.
- Record real channel economics and player feedback.

Exit gate: at least one distribution channel produces verified player or customer activity.

## Phase 6 — Growth
- Improve templates from evidence.
- Add grid/path logic or Screw Puzzle based on playtest signal.
- Build reusable visual/audio/UI packs.
- Add localization and accessibility improvements.
- Consider creator licensing and paid packs after demand evidence.

## Phase 7 — Advanced generation
- Provider-neutral AI planner.
- AI-assisted level ideation and balancing suggestions.
- AI-assisted asset pipeline with provenance controls.
- More complex game genres only when validated.

## Phase 8 — Expansion decisions
- Merge-2 progression and economy.
- Mobile native packaging.
- Ad/IAP integration.
- 3D prototype.
Each requires a separate business case and founder approval.

## Dependencies and blockers

- External user authentication required before multi-user public creator accounts.
- R2 or equivalent storage decision required before external asset uploads.
- Rights policy and contributor agreements required before commissioned or third-party assets enter commercial packs.
- Platform terms and payout eligibility required before distribution monetization.
- Analytics and privacy design required before collecting player-level events.

## Release gates

No phase is marked complete without a working artifact, test evidence, and documented acceptance. Roadmap dates are intentionally omitted until the founder approves capacity and sequencing.
