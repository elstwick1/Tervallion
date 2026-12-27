# Tervallion Game Forge — Blueprint

**Document set:** Game Creation Engine · Reusable Asset/IP Foundry · Original Game Publisher  
**Status:** Research-backed strategy proposal; founder approval required for commercial commitments  
**Date:** 27 December 2026  
**Repository:** elstwick1/Tervallion  
**Working principle:** Build What Lasts.

## Executive direction

Tervallion is designed as three connected but separately governed business lines:

1. **Game Forge** — constrained creation tool using validated templates, modular mechanics and replaceable assets.
2. **Asset Foundry** — rights-aware library and potential licensing business for original visual, audio, UI, level, code and documentation assets.
3. **Tervallion Games** — publisher and catalog for original games developed or commissioned by Tervallion.

The existing Tervallion Core remains the parent venture-house foundation. This blueprint does not authorize a rewrite or production database migration.

## Updated market decision

The market evidence supports 2D hybrid-casual puzzle as a promising category, not a guarantee that any specific game or game-creation SaaS will sell.

- **Sort Puzzle:** recommended first prototype/template because recent reports show strong revenue growth and a less concentrated competitive field than Block.
- **Screw/Unbolt:** second experimental prototype; aggregate subgenre evidence is thinner.
- **Block Puzzle:** future template, not first market bet due to launch saturation.
- **Merge-2 and Match-3:** defer because content, progression, live-ops and incumbent requirements are heavier.

Mobile demand and browser/HTML5 demand must be validated separately. Mobile IAP data does not prove browser-game revenue or demand for Game Forge itself.

## Product boundaries

| Domain | Owns | Does not own |
|---|---|---|
| Game Forge | briefs, templates, mechanics, project configs, preview, validation, export | rights to third-party assets by mere inclusion |
| Asset Foundry | source files, variants, metadata, rights, licenses, packs, versions | game runtime orchestration |
| Tervallion Games | original game concepts, builds, releases, store pages, performance evidence | user-created private projects by default |
| Tervallion Core | parent brand, venture portfolio, parent IP, founder operations | game runtime internals unless explicitly integrated |

## Repository model

- Parent venture house: existing elstwick1/Tervallion repository.
- Game Forge + Asset Foundry + Publisher platform: separate repository/deployment (proposed Tervallion-Forge).
- Each actual game: separate repository/deployment, connected through versioned template/runtime and asset manifests.

See [Technical Architecture](system-architecture.md), [Lynk.id channel research](lynk-id-channel-research.md), [Visual-IP product research](lynk-visual-ip-product-research.md), [Deployment & hosting model](deployment-model-and-hosting.md), and [Factory Master System Prompt](master-system-prompt-factory.md).

## Factory-first execution

Build the factory platform first: creator workspaces, templates, asset rights, project specifications, validation, exports, publisher review, and distribution preparation. Do not include a finished commercial game in the first factory build. A separate later game-specific prompt will define and build the first original title.

## Document index

- [Market research](market-research.md)
- [Lynk.id channel research](lynk-id-channel-research.md)
- [Lynk visual-IP product research](lynk-visual-ip-product-research.md)
- [Deployment and hosting model](deployment-model-and-hosting.md)
- [Product strategy](product-strategy.md)
- [Product requirements](prd.md)
- [Technical architecture](system-architecture.md)
- [Asset and IP governance](asset-ip-governance.md)
- [Game catalog and publishing](game-catalog-publishing.md)
- [Monetization and distribution](monetization-distribution.md)
- [Roadmap](roadmap.md)
- [Quality, safety and acceptance](quality-qa-acceptance.md)
- [Decision register](decision-register.md)
- [Gap and risk register](gap-register.md)
- [Factory Master System Prompt](master-system-prompt-factory.md)

## Approval state

This is a researched proposal. Brand canon, budget, paid services, domains, registrations, production schema changes, public launch, exclusivity, and third-party commercial agreements remain subject to founder approval.
