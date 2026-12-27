# Tervallion Game Forge — Blueprint

**Document set:** Game Creation Engine · Reusable Asset/IP Foundry · Original Game Publisher  
**Status:** Strategy baseline / proposed product canon, pending founder approval  
**Date:** 27 December 2026  
**Repository:** `elstwick1/Tervallion`  
**Working principle:** Build What Lasts.

## Executive direction

Tervallion evolves from a general venture-house portfolio site into a three-part game business:

1. **Game Forge** — a lightweight, browser-first 2D game creation system that turns structured briefs into playable games using validated templates, modular mechanics, and replaceable assets.
2. **Asset Foundry** — a separately governed library of original, reusable visual, audio, UI, code, level, and documentation assets, each with provenance and rights records.
3. **Tervallion Games** — the publisher and catalog for original games developed or commissioned by Tervallion, with distribution to owned and third-party channels.

These are distinct product surfaces and asset domains, not one monolithic app. The existing Tervallion venture/product/IP registries remain the portfolio and governance foundation.

## Product thesis

Do not attempt to build a universal game engine or unrestricted text-to-game code generator in the first release. Build a **constrained, reliable game assembly engine** for a narrow family of lightweight games. The first wedge is hybrid-casual puzzle: Block, Sort, Screw/Unbolt-inspired logic, and later Merge-2. This family offers proven demand signals while remaining compatible with 2D canvas/SVG, deterministic rules, data-driven levels, and low-cost production.

A market signal is not a guarantee of success. Tervallion must validate original mechanics, creative differentiation, retention, and unit economics before scaling.

## Product boundaries

| Domain | Owns | Does not own |
|---|---|---|
| Game Forge | briefs, templates, mechanics modules, game project configs, preview, validation, export | ownership claims for third-party assets |
| Asset Foundry | asset source files, variants, metadata, license/provenance, packs, versions | runtime orchestration |
| Tervallion Games | original game concepts, game builds, store pages, releases, analytics evidence | user-created private projects by default |
| Tervallion Core | brand, venture portfolio, public catalog, inquiries, founder operations | game runtime internals unless explicitly integrated |

## Recommended first product

**Forge Studio MVP:** create a playable 2D puzzle prototype from one of three validated templates (Block Puzzle, Sort Puzzle, Grid Logic). Users select a theme, adjust parameters, generate a level set from bounded rules, preview, edit, run automated checks, and export a standalone HTML5 build.

Initial output must be a **working playable game**, not just a mockup or a source-code dump.

## Non-goals for first release

- 3D engine, physics-heavy simulations, multiplayer, real-time networking.
- Unrestricted arbitrary code generation or execution of user-supplied scripts.
- Mobile native app publishing, ad SDK integrations, live-ops backend.
- Public user marketplace, creator payouts, subscriptions, payment processing.
- Automated copyright or trademark clearance.
- Guaranteed revenue, guaranteed virality, or “most profitable game” claims.

## Canonical operating model

Opportunity → Evidence → Original Game Design → Mechanics Prototype → Asset Provenance → Playtest → Product Build → Release Candidate → Distribution → Performance Review → Iteration.

Every portfolio item uses explicit lifecycle status and evidence classification. Never label a prototype as published, an asset as owned, or a game as profitable without supporting evidence.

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

## Relationship to existing Tervallion Core

Preserve the current Hono + TypeScript + Cloudflare Pages + D1 application, founder admin, venture/product/IP registries, evidence, milestones, inquiry handling, and security controls. Add game-specific domains incrementally. Do not rewrite or migrate the existing production database without backup, migration review, and explicit approval.

## Approval state

This blueprint is a researched proposal. Brand canon, budget, platform accounts, paid services, external registrations, production schema changes, public launch, and third-party commercial agreements remain subject to founder approval.
