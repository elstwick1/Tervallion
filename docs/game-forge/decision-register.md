# Decision Register — Tervallion Game Platform

| ID | Decision / proposal | Status | Rationale / condition |
|---|---|---|---|
| DGF-001 | Tervallion has three business lines: Game Forge, Asset Foundry, Tervallion Games | PROPOSED | Separates creator tooling, reusable IP, and publishing |
| DGF-002 | First niche is hybrid-casual 2D puzzle | RECOMMENDED | Demand evidence plus feasible small-team scope |
| DGF-003 | First templates: Block Puzzle, then Sort Puzzle | RECOMMENDED | Strong signal and reusable deterministic mechanics |
| DGF-004 | Start browser-first, HTML5, mobile responsive | RECOMMENDED | Lowest distribution/build friction for a lightweight MVP |
| DGF-005 | No 3D in MVP | RECOMMENDED | Complexity does not justify first-release scope |
| DGF-006 | Build constrained template generator, not arbitrary prompt-to-code | RECOMMENDED | Safer, testable, predictable exports |
| DGF-007 | Keep existing Hono/Cloudflare/D1 core | RECOMMENDED | Avoid unnecessary rewrite |
| DGF-008 | Keep asset source files and game runtime bundles separate | RECOMMENDED | Rights, reuse, security, and performance |
| DGF-009 | Private projects by default; public release requires review | RECOMMENDED | Privacy and publishing governance |
| DGF-010 | No billing/ad SDK/marketplace integration in MVP | RECOMMENDED | Validate product and channel first |
| DGF-011 | itch.io first external candidate; CrazyGames later; Poki only after terms review | PROPOSED | Different acceptance and exclusivity constraints |
| DGF-012 | Shopee may be considered for asset packs/templates only after digital-goods policy verification | UNVERIFIED | Exact category and delivery eligibility must be checked |
| DGF-013 | alien.co.id is a candidate channel named by founder | UNVERIFIED | Platform identity, audience, and seller terms not confirmed |
| DGF-014 | AI adapter provider-neutral and optional | RECOMMENDED | Avoid lock-in and runtime dependency |
| DGF-015 | All commercial exports require rights manifest approval | REQUIRED PRINCIPLE | Prevent unclear or incompatible asset licensing |

## Change control

Any decision affecting budget, recurring spend, platform exclusivity, legal commitments, production data, domain registration, or public release requires explicit founder approval. Update this register when decisions change.

## Current status

This is a strategic documentation commit, not a code implementation. No engine, generator, marketplace, or game has been built by this document set.
