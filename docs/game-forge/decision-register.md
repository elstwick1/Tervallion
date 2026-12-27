# Decision Register — Tervallion Game Platform

| ID | Decision / proposal | Status | Rationale / condition |
|---|---|---|---|
| DGF-001 | Three lines: Game Forge, Asset Foundry, Tervallion Games | PROPOSED | Separates creator tooling, reusable IP, and publishing |
| DGF-002 | Initial category is 2D hybrid-casual puzzle | RECOMMENDED | Market evidence plus small-team feasibility |
| DGF-003 | Sort Puzzle first; Screw/Unbolt challenger; Block later | RECOMMENDED | Sort has stronger aggregate growth evidence and less concentration than Block; Screw evidence is thinner |
| DGF-004 | Browser-first HTML5, mobile-responsive | RECOMMENDED | Portable low-friction prototype; mobile and portal economics tested separately |
| DGF-005 | No 3D in MVP | RECOMMENDED | Complexity does not justify first release |
| DGF-006 | Constrained template generator, not arbitrary prompt-to-code | RECOMMENDED | Safer, testable, predictable exports |
| DGF-007 | Preserve Hono/Cloudflare/D1 core | RECOMMENDED | Avoid unnecessary rewrite |
| DGF-008 | Asset source files and runtime bundles are separate | REQUIRED PRINCIPLE | Rights, reuse, security, performance |
| DGF-009 | Private projects by default; public release requires review | REQUIRED PRINCIPLE | Privacy and publishing governance |
| DGF-010 | No billing/ad SDK/marketplace integration in MVP | RECOMMENDED | Validate product and channel first |
| DGF-011 | itch.io for early self-publishing; CrazyGames later; Poki only after exclusivity review | PROPOSED | Different discovery, SDK, and commercial terms |
| DGF-012 | Shopee for asset packs only after digital-goods policy verification | UNVERIFIED | Exact category and delivery eligibility not confirmed |
| DGF-013 | alien.co.id is a candidate channel | UNVERIFIED | Platform identity, audience, and seller terms not confirmed |
| DGF-014 | AI adapter provider-neutral and optional | RECOMMENDED | Avoid provider lock-in |
| DGF-015 | Commercial exports require exact-use rights manifest approval | REQUIRED PRINCIPLE | Embedding permission is not source-resale permission |
| DGF-016 | Asset Foundry resale requires explicit source redistribution and sublicensing rights | REQUIRED PRINCIPLE | Avoid resale of third-party files beyond license scope |
| DGF-017 | Mobile game market and Game Forge creator-tool market are separate hypotheses | REQUIRED PRINCIPLE | Player demand does not prove creator willingness to pay |

## Change control

Budget, recurring spend, exclusivity, legal commitments, production data, domain registration, and public release require explicit founder approval. Update this register when decisions change.

## Current status

This is documentation only. No engine, generator, marketplace, or game has been built or tested by this document set.
