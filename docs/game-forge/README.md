# Tervallion Game Forge — Blueprint

**Document set:** Game Creation Engine · Reusable Asset/IP Foundry · Original Game Publisher  
**Status:** Research-backed strategy proposal; founder approval required for commercial commitments  
**Date:** 27 December 2026  
**Repository:** `elstwick1/Tervallion`  
**Working principle:** Build What Lasts.

## Executive direction

Tervallion is designed as three connected but separately governed business lines:

1. **Game Forge** — a constrained creation tool that turns structured briefs into playable games using validated templates, modular mechanics, and replaceable assets.
2. **Asset Foundry** — a rights-aware library and potential licensing business for original visual, audio, UI, level, code, and documentation assets.
3. **Tervallion Games** — the publisher and catalog for original games developed or commissioned by Tervallion.

The existing Tervallion Core (Hono + TypeScript + Cloudflare Pages + D1, portfolio/product/IP registries, milestones/evidence/admin) remains the foundation. This blueprint does not authorize a rewrite or production database migration.

## Updated market decision

The market evidence supports **2D hybrid-casual puzzle as a promising category**, not a guarantee that any specific game or game-creation SaaS will sell.

- **Sort Puzzle:** recommended first prototype/template because recent reports show strong revenue growth and a less concentrated competitive field than Block.
- **Screw/Unbolt:** second experimental prototype to test differentiation; aggregate subgenre evidence is thinner.
- **Block Puzzle:** keep as a supported future template, but do not make it the first market bet because launch competition has become intense.
- **Merge-2 and Match-3:** defer; their content, progression, live-ops, and incumbent requirements are materially heavier.

Mobile demand and browser/HTML5 demand must be validated separately. A mobile chart or IAP report does not prove browser-game revenue or demand for Game Forge itself.

## Product boundaries

| Domain | Owns | Does not own |
|---|---|---|
| Game Forge | briefs, templates, mechanics modules, project configs, preview, validation, export | rights to third-party assets by mere inclusion |
| Asset Foundry | source files, variants, metadata, provenance, rights, licenses, packs, versions | game runtime orchestration |
| Tervallion Games | original game concepts, builds, releases, store pages, analytics evidence | user-created private projects by default |
| Tervallion Core | brand, venture portfolio, public catalog, inquiries, founder operations | game runtime internals unless explicitly integrated |

## First product proof

Build one complete, deterministic **Sort Puzzle** template and standalone HTML5 game. The first release must be a real playable artifact, not a mockup or source-code dump. In parallel, prototype one small Screw/Unbolt mechanic variant for comparative playtesting before locking the long-term game niche.

## Non-goals for first release

- 3D, multiplayer, physics-heavy simulation, native app publishing, live-ops backend.
- Unrestricted arbitrary code generation or execution of user-supplied scripts.
- Public user marketplace, creator payouts, subscriptions, billing, ad SDKs.
- Automated copyright/trademark clearance or guaranteed revenue claims.

## Canonical operating model

Opportunity → Evidence → Original Game Design → Mechanics Prototype → Asset Provenance → Playtest → Product Build → Release Candidate → Distribution → Performance Review → Iteration.

Use explicit lifecycle states and evidence classifications. Never label a prototype as published, an asset as owned, or a game as profitable without evidence.

## Document index

- [Market research](market-research.md)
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

## Approval state

This is a researched proposal. Brand canon, budget, paid services, platform accounts, registrations, production schema changes, public launch, exclusivity, and third-party commercial agreements remain subject to founder approval.
