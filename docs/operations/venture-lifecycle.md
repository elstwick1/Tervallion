# Venture Lifecycle — Tervallion

## Stages (stored on `ventures.stage` and `products.status`)

| Stage | Meaning | Exit criterion to advance |
|---|---|---|
| IDEA | A concept. Nothing built, nothing validated. | A written problem statement + a research plan |
| RESEARCH | Investigating the problem and market | Evidence recorded (at least OBSERVATION class) |
| VALIDATION | Testing assumptions against real evidence | Evidence supports a go/no-go decision |
| BUILD | Being constructed | A working thing a user can touch |
| BETA | In use by a limited group, still changing | Repeat use + feedback recorded |
| LIVE | Genuinely live and verified | — |
| PAUSED | On hold, not abandoned | A decision to resume or archive |
| ARCHIVED | Retired, kept for the record | — |

Rule: **LIVE only when genuinely live and verified.** Never advance a stage on
optimism; advance it when the exit criterion is met and evidence exists.

## Operating loop
`Opportunity → Research → IP/Asset creation → Validation → Productization →
Launch → Distribution → Monetization → Improvement → Portfolio growth`

## Registries used per stage
- **Ventures** (`/admin/ventures`) — the record itself, stage, visibility, risk,
  current milestone, next action, blocker.
- **IP assets** (`/admin/ip`) — ownership_status + disclosure_level. Recording an
  asset is not a legal protection claim.
- **Milestones** (`/admin/milestones`) — one per concrete step, with target date,
  status, blocker, completion criteria.
- **Evidence** (`/admin/evidence`) — classification FACT / OBSERVATION /
  HYPOTHESIS / UNVERIFIED / BLOCKED. Never present a hypothesis as a fact.
- **Inquiries** (`/admin/inquiries`) — status NEW → REVIEWED → RESPONDED →
  CLOSED (or SPAM).

## Visibility discipline
- Default new venture visibility: PRIVATE.
- Publish (`PUBLIC`) only when the summary, disclaimer and stage are ready for
  public disclosure.
- Archive (`archived=1`) instead of deleting when retiring something valuable.
- IP assets: PUBLIC only when the disclosure_level is explicitly set to PUBLIC.
