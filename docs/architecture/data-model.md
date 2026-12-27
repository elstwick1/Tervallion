# Data Model — Tervallion Core

Source: `migrations/0001_initial_schema.sql`. All tables use SQLite/D1.

## ER overview

```
ventures 1 ──── * products        (venture_id, ON DELETE SET NULL)
ventures 1 ──── * ip_assets       (venture_id, ON DELETE SET NULL)
ventures 1 ──── * milestones      (venture_id, ON DELETE CASCADE)
ventures 1 ──── * evidence        (venture_id, ON DELETE SET NULL)
inquiries        (standalone)
audit_events     (standalone)
rate_limits      (standalone, key PK)
```

## Enums (CHECK-constrained in SQL, defined in `src/lib/types.ts`)

- **category**: VENTURE, IP, PRODUCT, APPLICATION, PUBLISHING, CREATIVE, EDUCATION, OTHER
- **stage / status**: IDEA, RESEARCH, VALIDATION, BUILD, BETA, LIVE, PAUSED, ARCHIVED
- **visibility**: PUBLIC, PRIVATE
- **risk_level / priority**: LOW, MEDIUM, HIGH
- **ownership_status**: UNVERIFIED, OWNERSHIP_REVIEW, DOCUMENTED, LICENSED, REGISTERED, BLOCKED
- **disclosure_level**: PUBLIC, INTERNAL, RESTRICTED
- **milestone status**: OPEN, IN_PROGRESS, DONE, BLOCKED, CANCELLED
- **evidence type**: CUSTOMER_INTERVIEW, MARKET_RESEARCH, COMPETITOR_ANALYSIS, USER_FEEDBACK, PROTOTYPE_TEST, REVENUE_EVIDENCE, USAGE_DATA, PRODUCT_TEST, IP_DOCUMENTATION, OTHER
- **evidence classification**: FACT, OBSERVATION, HYPOTHESIS, UNVERIFIED, BLOCKED
- **inquiry category**: GENERAL, PARTNERSHIP, PRODUCT, LICENSING, COLLABORATION, SUPPORT, PRESS
- **inquiry status**: NEW, REVIEWED, RESPONDED, CLOSED, SPAM

## Indexes
`idx_ventures_visibility (visibility, archived)`, `idx_ventures_category`,
`idx_ventures_stage`, `idx_products_visibility`, `idx_products_venture`,
`idx_ip_assets_venture`, `idx_ip_assets_ownership`, `idx_milestones_venture`,
`idx_milestones_status`, `idx_evidence_venture`, `idx_inquiries_status`,
`idx_inquiries_created`, `idx_audit_created`.

## Full column lists
- **ventures**: id, slug UNIQUE, name, category, summary, problem,
  target_audience, value_proposition, business_model, offer, stage, visibility,
  owner, current_milestone, next_action, main_blocker, risk_level, external_link,
  disclaimer, archived, created_at, updated_at.
- **products**: id, venture_id, slug UNIQUE, name, summary, problem, solution,
  benefits, features, audience, use_cases, access_link, pricing_note, faq(JSON),
  status, visibility, created_at, updated_at.
- **ip_assets**: id, venture_id, title, asset_type, creator, ownership_status,
  rights_status, source, license_status, registration_status, disclosure_level,
  documentation_ref, notes, review_date, created_at, updated_at.
- **milestones**: id, venture_id NOT NULL, title, priority, target_date, status,
  blocker, completion_criteria, owner, notes, created_at, updated_at.
- **evidence**: id, venture_id, type, title, summary, classification, source_ref, created_at.
- **inquiries**: id, category, name, email, message, consent, status, created_at.
- **audit_events**: id, actor, action, entity_type, entity_id, detail, created_at.
- **rate_limits**: key PK, window_start, count.

## Migrations & backup
- Apply locally: `npm run db:migrate:local` then `npm run db:seed`.
- Apply to production: `npm run db:migrate:prod` (only with founder approval /
  a deploy action).
- Backup: `npx wrangler d1 export tervallion-production --local --output=backup.sql`
  (local) or `--remote` to a file for production.
- Rollback: D1 has no down-migrations; restore from an export or write a forward
  migration. Never run destructive migrations without approval.
- `db:reset` wipes the local SQLite state and re-applies migrations + seed.
