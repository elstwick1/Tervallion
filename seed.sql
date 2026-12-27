-- Tervallion seed data — local development / demo only.
-- IMPORTANT: These are illustrative working records. No revenue, customer count,
-- partnership, testimonial, or legal registration is claimed. Every record carries
-- an honest stage label. LIVE is never used here because nothing is live yet.

-- Ventures & IP (honest early-stage records)
INSERT OR IGNORE INTO ventures
  (id, slug, name, category, summary, problem, target_audience, value_proposition, business_model, offer, stage, visibility, owner, current_milestone, next_action, main_blocker, risk_level, external_link, disclaimer)
VALUES
  (1, 'tervallion-core', 'Tervallion Core', 'VENTURE', 'The parent venture-house platform: a curated portfolio, portfolio operating system, and public record of what Tervallion builds.',
   'A multi-venture builder needs a credible parent brand and a practical system to separate concepts from validated products.',
   'Founders, collaborators, early customers, licensing partners.',
   'One place to understand the portfolio, the method, and what is real versus still an idea.',
   'Internal platform; public site plus founder-only operating system.',
   'Founder portfolio management and public portfolio presentation.',
   'BUILD', 'PUBLIC', 'Founder', 'Ship public portfolio MVP', 'Publish first venture records and contact workflow', 'None critical', 'MEDIUM', NULL,
   'This is an internal operating platform under construction. Nothing on this site constitutes an offer, investment invitation, or legal claim.'),

  (2, 'tervallion-press', 'Tervallion Press', 'PUBLISHING', 'A publishing line for Tervallion-owned written and educational works, starting with working notes and reference material.',
   'Useful knowledge created inside the venture house is usually scattered across private notes and never becomes a durable asset.',
   'Readers, learners, and operators interested in venture building and applied research.',
   'Structured, well-produced work built from first-hand research rather than recycled content.',
   'Direct digital sales and licensing (planned).',
   'Publishing line for owned written and educational works.',
   'RESEARCH', 'PUBLIC', 'Founder', 'Define first title scope', 'Choose first title and outline it', 'First title not yet selected', 'MEDIUM', NULL,
   'Pre-launch. No titles are published or for sale.'),

  (3, 'studio-line', 'Tervallion Studio', 'CREATIVE', 'A working label for design, interface, and visual craft produced for Tervallion ventures.',
   'Ventures need consistent, high-quality design that is not outsourced to generic templates.',
   'Internal ventures and future clients.',
   'In-house design capability that stays consistent across the portfolio.',
   'Internal service; external services only where approved.',
   'Design system and interface craft for portfolio ventures.',
   'IDEA', 'PUBLIC', 'Founder', 'Define service boundary', 'Sketch scope and first deliverables', 'Awaiting founder decision on scope', 'LOW', NULL,
   'Concept stage. No client work has been delivered.'),

  (4, 'internal-lab', 'Internal Lab', 'OTHER', 'Private working container for unannounced concepts that are not ready for public disclosure.',
   'Unvalidated concepts should not be exposed publicly until they have evidence behind them.',
   'Founder only.',
   'A private space for early ideas before they earn a public record.',
   'None — internal.',
   'Private concept staging.',
   'IDEA', 'PRIVATE', 'Founder', 'Evaluate first lab concept', 'Add first private record', 'None', 'LOW', NULL,
   'Private record. Not part of the public portfolio.');

INSERT OR IGNORE INTO products
  (id, venture_id, slug, name, summary, problem, solution, benefits, features, audience, use_cases, access_link, pricing_note, faq, status, visibility)
VALUES
  (1, 1, 'portfolio-operating-system', 'Tervallion Portfolio Operating System', 'A founder-only workspace managing ventures, IP assets, milestones, and evidence behind the public portfolio.',
   'Concept-stage ideas and validated products are often mixed together, which creates false signals and weak decisions.',
   'A structured registry with explicit stage, visibility, ownership, and evidence classifications, all stored in Cloudflare D1.',
   'Separates ideas from facts; keeps private work private; gives one truthful view of portfolio maturity.',
   'Venture registry, IP asset registry, milestone tracking, evidence registry, founder dashboard, audit trail.',
   'The founder of Tervallion, and any operator later granted access.',
   'Reviewing portfolio health, recording milestones, classifying evidence as FACT or HYPOTHESIS.',
   NULL, 'Not for sale. Internal tool.', '[]', 'BUILD', 'PRIVATE'),

  (2, 2, 'first-title', 'Tervallion Press — First Title', 'The first owned publishing project, currently in research. Title, format, and scope are not yet decided.',
   'There is no first title yet.',
   'Research phase only; no product has been defined.',
   'None yet — this record exists to show an honest research stage.',
   'Research notes only.',
   'Readers interested in venture building and applied research.',
   'Not yet defined.',
   NULL, 'No pricing. Not available.', '[]', 'RESEARCH', 'PUBLIC');

INSERT OR IGNORE INTO ip_assets
  (id, venture_id, title, asset_type, creator, ownership_status, rights_status, source, license_status, registration_status, disclosure_level, documentation_ref, notes, review_date)
VALUES
  (1, 1, 'Tervallion brand system', 'BRAND', 'Founder', 'DOCUMENTED', 'Created for Tervallion', 'Original work', 'Proprietary — no licence granted', 'NOT_REGISTERED', 'INTERNAL',
   'docs/brand/brand-brief.md', 'Documented in the repository. Not registered. No trademark claim is made.', '2026-12-27'),
  (2, 1, 'Tervallion Core codebase', 'SOFTWARE', 'Founder', 'DOCUMENTED', 'Created for Tervallion', 'Original work', 'Proprietary — no licence granted', 'NOT_REGISTERED', 'INTERNAL',
   'docs/architecture/system-architecture.md', 'Source in the project repository. Ownership review pending formal confirmation.', '2026-12-27'),
  (3, 2, 'Publishing research notes', 'CONTENT', 'Founder', 'OWNERSHIP_REVIEW', 'Original notes; external sources not yet catalogued', 'Internal research', 'Unlicensed — review required', 'NOT_REGISTERED', 'RESTRICTED',
   NULL, 'Requires source attribution review before any public use.', '2027-01-15');

INSERT OR IGNORE INTO milestones
  (id, venture_id, title, priority, target_date, status, blocker, completion_criteria, owner, notes)
VALUES
  (1, 1, 'Public portfolio MVP shipped', 'HIGH', '2027-01-15', 'IN_PROGRESS', NULL, 'Home, approach, portfolio, venture detail, contact, legal pages are live and functional.', 'Founder', 'In progress in the current build.'),
  (2, 1, 'Founder operating system usable', 'HIGH', '2027-01-31', 'IN_PROGRESS', NULL, 'Login works, ventures/IP/milestones/evidence are manageable, inquiries are readable.', 'Founder', ''),
  (3, 2, 'First title scope decided', 'MEDIUM', '2027-02-15', 'OPEN', 'Title not yet chosen', 'A one-page brief naming the title, audience, format, and outline.', 'Founder', ''),
  (4, 3, 'Studio service boundary defined', 'LOW', '2027-03-01', 'OPEN', 'Awaiting founder decision', 'Written scope of what the studio does and does not do.', 'Founder', '');

INSERT OR IGNORE INTO evidence
  (id, venture_id, type, title, summary, classification, source_ref)
VALUES
  (1, 1, 'PRODUCT_TEST', 'Local build and integration tests', 'Integration tests run against the local build. Result recorded in the delivery report.', 'OBSERVATION', 'tests/integration.mjs'),
  (2, 2, 'MARKET_RESEARCH', 'Publishing scope is not validated', 'No market research has been completed for a first title. This is an unverified assumption.', 'HYPOTHESIS', NULL),
  (3, 3, 'USER_FEEDBACK', 'No customer feedback collected', 'No interviews have been conducted. Recording this so the gap is visible.', 'UNVERIFIED', NULL);
