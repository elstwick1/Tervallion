# Gap and Risk Register — Tervallion Game Forge

**As of:** 27 December 2026  
**Scope:** Documentation and research review only. No implementation or playtest has been completed by this update.

| ID | Gap / risk | Severity | Current status | Required evidence / next action |
|---|---|---|---|---|
| GAP-001 | Actual game-market fit not validated | Critical | OPEN | Build Sort and Screw prototypes; run documented target-player tests |
| GAP-002 | Game Forge creator demand not validated | Critical | OPEN | Interview/test 5–10 creators; measure create-to-export completion and willingness to pay |
| GAP-003 | Sort versus Screw choice remains provisional | High | OPEN | Compare both using equal scope, playtest cohort, and production budget |
| GAP-004 | No game runtime or playable build | Critical | NOT STARTED | Implement one deterministic template and attach build/test evidence |
| GAP-005 | No automated mechanics, schema, permission, or export tests | High | NOT STARTED | Add unit/integration tests and repeatable acceptance report |
| GAP-006 | Existing Core integration not audited at code level in this documentation pass | High | OPEN | Inspect current routes, D1 schema, auth, storage, and deployment before implementation |
| GAP-007 | Asset chain-of-title is a policy, not yet a working system | Critical | NOT IMPLEMENTED | Add rights schema, evidence storage, reviewer workflow, immutable history |
| GAP-008 | Contributor/commission contracts not prepared or legally reviewed | High | OPEN | Draft assignment/license templates with Indonesian IP counsel |
| GAP-009 | AI-output copyright and provider-term uncertainty | High | OPEN | Store model/terms/input/human-contribution evidence; no exclusivity claims without legal review |
| GAP-010 | Third-party license compatibility and source resale rights | Critical | OPEN | Build license allowlist and per-use permission gate; reject unknown rights |
| GAP-011 | Trademark clearance for Tervallion and individual game names | High | NOT VERIFIED | Search/clear marks and decide whether to file before commercial brand use |
| GAP-012 | HTML5 portal acceptance, revenue, payout and exclusivity terms | High | NOT VERIFIED PER CHANNEL | Verify official current developer terms and actual account eligibility |
| GAP-013 | Mobile-store compliance, IGRS and PSE applicability | High | NOT VERIFIED | Obtain current official Indonesian requirements before release |
| GAP-014 | Analytics/privacy/consent design not implemented | High | NOT STARTED | Define event minimization, consent, retention, disclosure, and deletion policy |
| GAP-015 | Market source metrics conflict across taxonomies/providers | Medium | OPEN | Preserve provider/date/metric definitions; never combine unlike datasets |
| GAP-016 | Indonesia-specific Sort/Screw retention, LTV and revenue evidence is absent | High | OPEN | Run organic test and gather cohort evidence before paid acquisition |
| GAP-017 | Security architecture for uploads, previews, exports, and multi-tenant projects not tested | Critical | NOT STARTED | Threat model, authorization tests, upload validation, sandbox and leakage tests |
| GAP-018 | Budget, platform accounts, and recurring service choices not approved | Medium | BLOCKED BY APPROVAL | Keep $0-first; obtain explicit approval before any spend or account commitment |

## Priority order

1. **P0 — product proof:** Sort and Screw playable prototypes; compare player response; choose one.
2. **P0 — rights foundation:** rights schema and exact-use permission gates before any commercial export or asset pack sale.
3. **P1 — engineering proof:** inspect current Core, implement one template, test mechanics, permissions, exports, and security.
4. **P1 — creator proof:** test whether independent creators can use Forge without assistance.
5. **P2 — distribution proof:** owned site and itch.io first; portal/mobile terms only after prototype quality and compliance review.
6. **P2 — monetization:** only after actual player/creator activity and measured unit economics.

## What is already true

- The repository contains a documentation blueprint and a researched market hypothesis.
- The market evidence supports 2D puzzle as a meaningful category.
- Asset governance principles and a proposed permission matrix are documented.

## What is not yet true

- No game has been built, tested, published, or monetized.
- No creator demand or willingness to pay has been demonstrated.
- No asset ownership has been legally verified or registered through DJKI.
- No third-party asset pack is cleared for resale.
- No platform partnership, acceptance, payout, or revenue is confirmed.
- No production code, schema, or deployment has been changed by this documentation update.

This register must be updated only when new evidence exists; do not mark a gap complete based on plans or written requirements.
