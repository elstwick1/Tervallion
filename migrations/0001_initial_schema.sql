-- Tervallion Core — initial schema
-- Relational model: ventures, products, ip_assets, milestones, evidence, inquiries,
-- audit_events, rate_limits.

CREATE TABLE IF NOT EXISTS ventures (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'VENTURE'
    CHECK (category IN ('VENTURE','IP','PRODUCT','APPLICATION','PUBLISHING','CREATIVE','EDUCATION','OTHER')),
  summary TEXT NOT NULL,
  problem TEXT,
  target_audience TEXT,
  value_proposition TEXT,
  business_model TEXT,
  offer TEXT,
  stage TEXT NOT NULL DEFAULT 'IDEA'
    CHECK (stage IN ('IDEA','RESEARCH','VALIDATION','BUILD','BETA','LIVE','PAUSED','ARCHIVED')),
  visibility TEXT NOT NULL DEFAULT 'PRIVATE'
    CHECK (visibility IN ('PUBLIC','PRIVATE')),
  owner TEXT,
  current_milestone TEXT,
  next_action TEXT,
  main_blocker TEXT,
  risk_level TEXT NOT NULL DEFAULT 'MEDIUM'
    CHECK (risk_level IN ('LOW','MEDIUM','HIGH')),
  external_link TEXT,
  disclaimer TEXT,
  archived INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_ventures_visibility ON ventures(visibility, archived);
CREATE INDEX IF NOT EXISTS idx_ventures_category ON ventures(category);
CREATE INDEX IF NOT EXISTS idx_ventures_stage ON ventures(stage);

CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  venture_id INTEGER REFERENCES ventures(id) ON DELETE SET NULL,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  summary TEXT NOT NULL,
  problem TEXT,
  solution TEXT,
  benefits TEXT,
  features TEXT,
  audience TEXT,
  use_cases TEXT,
  access_link TEXT,
  pricing_note TEXT,
  faq TEXT,
  status TEXT NOT NULL DEFAULT 'IDEA'
    CHECK (status IN ('IDEA','RESEARCH','VALIDATION','BUILD','BETA','LIVE','PAUSED','ARCHIVED')),
  visibility TEXT NOT NULL DEFAULT 'PRIVATE'
    CHECK (visibility IN ('PUBLIC','PRIVATE')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_products_visibility ON products(visibility);
CREATE INDEX IF NOT EXISTS idx_products_venture ON products(venture_id);

CREATE TABLE IF NOT EXISTS ip_assets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  venture_id INTEGER REFERENCES ventures(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  asset_type TEXT NOT NULL DEFAULT 'OTHER',
  creator TEXT,
  ownership_status TEXT NOT NULL DEFAULT 'UNVERIFIED'
    CHECK (ownership_status IN ('UNVERIFIED','OWNERSHIP_REVIEW','DOCUMENTED','LICENSED','REGISTERED','BLOCKED')),
  rights_status TEXT,
  source TEXT,
  license_status TEXT,
  registration_status TEXT,
  disclosure_level TEXT NOT NULL DEFAULT 'INTERNAL'
    CHECK (disclosure_level IN ('PUBLIC','INTERNAL','RESTRICTED')),
  documentation_ref TEXT,
  notes TEXT,
  review_date TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_ip_assets_venture ON ip_assets(venture_id);
CREATE INDEX IF NOT EXISTS idx_ip_assets_ownership ON ip_assets(ownership_status);

CREATE TABLE IF NOT EXISTS milestones (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  venture_id INTEGER NOT NULL REFERENCES ventures(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'MEDIUM'
    CHECK (priority IN ('LOW','MEDIUM','HIGH')),
  target_date TEXT,
  status TEXT NOT NULL DEFAULT 'OPEN'
    CHECK (status IN ('OPEN','IN_PROGRESS','DONE','BLOCKED','CANCELLED')),
  blocker TEXT,
  completion_criteria TEXT,
  owner TEXT,
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_milestones_venture ON milestones(venture_id);
CREATE INDEX IF NOT EXISTS idx_milestones_status ON milestones(status);

CREATE TABLE IF NOT EXISTS evidence (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  venture_id INTEGER REFERENCES ventures(id) ON DELETE SET NULL,
  type TEXT NOT NULL DEFAULT 'OTHER'
    CHECK (type IN ('CUSTOMER_INTERVIEW','MARKET_RESEARCH','COMPETITOR_ANALYSIS','USER_FEEDBACK','PROTOTYPE_TEST','REVENUE_EVIDENCE','USAGE_DATA','PRODUCT_TEST','IP_DOCUMENTATION','OTHER')),
  title TEXT NOT NULL,
  summary TEXT,
  classification TEXT NOT NULL DEFAULT 'UNVERIFIED'
    CHECK (classification IN ('FACT','OBSERVATION','HYPOTHESIS','UNVERIFIED','BLOCKED')),
  source_ref TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_evidence_venture ON evidence(venture_id);

CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL DEFAULT 'GENERAL'
    CHECK (category IN ('GENERAL','PARTNERSHIP','PRODUCT','LICENSING','COLLABORATION','SUPPORT','PRESS')),
  name TEXT,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  consent INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'NEW'
    CHECK (status IN ('NEW','REVIEWED','RESPONDED','CLOSED','SPAM')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_created ON inquiries(created_at);

CREATE TABLE IF NOT EXISTS audit_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id INTEGER,
  detail TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_events(created_at);

CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL DEFAULT 0
);
