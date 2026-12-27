# Portfolio Model — Tervallion

## Entities (implemented in `migrations/0001_initial_schema.sql`)

### ventures
| Field | Purpose |
|---|---|
| id, slug (unique), name | identity |
| category | VENTURE, IP, PRODUCT, APPLICATION, PUBLISHING, CREATIVE, EDUCATION, OTHER |
| summary, problem, target_audience, value_proposition, business_model, offer | public narrative |
| stage | IDEA, RESEARCH, VALIDATION, BUILD, BETA, LIVE, PAUSED, ARCHIVED |
| visibility | PUBLIC, PRIVATE (private never exposed publicly) |
| owner, current_milestone, next_action, main_blocker, risk_level | founder-only operating fields |
| external_link, disclaimer | public extras |
| archived | soft retire (kept for the record) |
| created_at, updated_at | timestamps |

### products
`venture_id → ventures.id`, slug (unique), name, summary, problem, solution,
benefits, features, audience, use_cases, access_link, pricing_note, faq (JSON
array of `{q,a}`), status (same stage enum), visibility.

### ip_assets
`venture_id → ventures.id`, title, asset_type (BRAND, SOFTWARE, CONTENT, DATA,
DESIGN, OTHER), creator, **ownership_status** (UNVERIFIED, OWNERSHIP_REVIEW,
DOCUMENTED, LICENSED, REGISTERED, BLOCKED), rights_status, source,
license_status, registration_status, **disclosure_level** (PUBLIC, INTERNAL,
RESTRICTED), documentation_ref, notes, review_date.

### milestones
`venture_id → ventures.id` (NOT NULL), title, priority (LOW/MEDIUM/HIGH),
target_date, status (OPEN, IN_PROGRESS, DONE, BLOCKED, CANCELLED), blocker,
completion_criteria, owner, notes.

### evidence
`venture_id → ventures.id`, type (CUSTOMER_INTERVIEW, MARKET_RESEARCH,
COMPETITOR_ANALYSIS, USER_FEEDBACK, PROTOTYPE_TEST, REVENUE_EVIDENCE,
USAGE_DATA, PRODUCT_TEST, IP_DOCUMENTATION, OTHER), title, summary,
classification (FACT, OBSERVATION, HYPOTHESIS, UNVERIFIED, BLOCKED), source_ref.

### inquiries
category (GENERAL, PARTNERSHIP, PRODUCT, LICENSING, COLLABORATION, SUPPORT,
PRESS), name (nullable), email, message, consent, status (NEW, REVIEWED,
RESPONDED, CLOSED, SPAM).

### audit_events
actor, action, entity_type, entity_id, detail, created_at — written on every
admin mutation and login.

### rate_limits
key (PK), window_start, count — D1-backed abuse counter (D1 chosen over KV so
the same schema works for hosted/BYOK deploys).

## Rules
- Public reads: `visibility = 'PUBLIC' AND archived = 0` (SQL-level filter).
- IP public exposure: only `disclosure_level = 'PUBLIC'`.
- Evidence classification is mandatory; a HYPOTHESIS is never rendered as FACT.
- Deleting a venture cascades milestones (`ON DELETE CASCADE`); products and IP
  assets set `venture_id = NULL` (`ON DELETE SET NULL`).
- Indexes on visibility/archived, category, stage, venture_id, status, dates.

## Status vocabulary (single source of truth)
`src/lib/types.ts` — every enum is defined once and coerced server-side.
