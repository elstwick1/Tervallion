import type { Venture, Product, IpAsset, Milestone, Evidence, Inquiry } from './types'

/** All queries use bound parameters (?) — no string interpolation of user input. */

// ---------- Ventures ----------

export async function listPublicVentures(db: D1Database, category?: string): Promise<Venture[]> {
  const base = `SELECT * FROM ventures WHERE visibility = 'PUBLIC' AND archived = 0`
  if (category) {
    const { results } = await db.prepare(`${base} AND category = ? ORDER BY
        CASE stage WHEN 'LIVE' THEN 1 WHEN 'BETA' THEN 2 WHEN 'BUILD' THEN 3 WHEN 'VALIDATION' THEN 4
        WHEN 'RESEARCH' THEN 5 WHEN 'IDEA' THEN 6 WHEN 'PAUSED' THEN 7 ELSE 8 END, name ASC`)
      .bind(category).all<Venture>()
    return results
  }
  const { results } = await db.prepare(`${base} ORDER BY
      CASE stage WHEN 'LIVE' THEN 1 WHEN 'BETA' THEN 2 WHEN 'BUILD' THEN 3 WHEN 'VALIDATION' THEN 4
      WHEN 'RESEARCH' THEN 5 WHEN 'IDEA' THEN 6 WHEN 'PAUSED' THEN 7 ELSE 8 END, name ASC`).all<Venture>()
  return results
}

export async function getPublicVentureBySlug(db: D1Database, slug: string): Promise<Venture | null> {
  return db.prepare(`SELECT * FROM ventures WHERE slug = ? AND visibility = 'PUBLIC' AND archived = 0`)
    .bind(slug).first<Venture>()
}

export async function getVentureById(db: D1Database, id: number): Promise<Venture | null> {
  return db.prepare(`SELECT * FROM ventures WHERE id = ?`).bind(id).first<Venture>()
}

export async function listAllVentures(db: D1Database): Promise<Venture[]> {
  const { results } = await db.prepare(`SELECT * FROM ventures ORDER BY updated_at DESC, id DESC`).all<Venture>()
  return results
}

export async function listPortfolioCategories(db: D1Database): Promise<{ category: string; n: number }[]> {
  const { results } = await db.prepare(
    `SELECT category, COUNT(*) AS n FROM ventures WHERE visibility = 'PUBLIC' AND archived = 0 GROUP BY category ORDER BY n DESC, category ASC`
  ).all<{ category: string; n: number }>()
  return results
}

export async function createVenture(db: D1Database, v: Record<string, unknown>): Promise<number> {
  const r = await db.prepare(
    `INSERT INTO ventures (slug, name, category, summary, problem, target_audience, value_proposition, business_model, offer,
      stage, visibility, owner, current_milestone, next_action, main_blocker, risk_level, external_link, disclaimer)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`
  ).bind(
    v.slug, v.name, v.category, v.summary, v.problem, v.target_audience, v.value_proposition, v.business_model, v.offer,
    v.stage, v.visibility, v.owner, v.current_milestone, v.next_action, v.main_blocker, v.risk_level, v.external_link, v.disclaimer
  ).run()
  return Number(r.meta.last_row_id)
}

export async function updateVenture(db: D1Database, id: number, v: Record<string, unknown>): Promise<void> {
  await db.prepare(
    `UPDATE ventures SET slug=?, name=?, category=?, summary=?, problem=?, target_audience=?, value_proposition=?, business_model=?,
      offer=?, stage=?, visibility=?, owner=?, current_milestone=?, next_action=?, main_blocker=?, risk_level=?, external_link=?,
      disclaimer=?, archived=?, updated_at=datetime('now') WHERE id=?`
  ).bind(
    v.slug, v.name, v.category, v.summary, v.problem, v.target_audience, v.value_proposition, v.business_model,
    v.offer, v.stage, v.visibility, v.owner, v.current_milestone, v.next_action, v.main_blocker, v.risk_level, v.external_link,
    v.disclaimer, v.archived, id
  ).run()
}

export async function deleteVenture(db: D1Database, id: number): Promise<void> {
  await db.prepare(`DELETE FROM ventures WHERE id = ?`).bind(id).run()
}

// ---------- Products ----------

export async function listPublicProducts(db: D1Database): Promise<Product[]> {
  const { results } = await db.prepare(`SELECT * FROM products WHERE visibility = 'PUBLIC' ORDER BY name ASC`).all<Product>()
  return results
}

export async function getPublicProductBySlug(db: D1Database, slug: string): Promise<Product | null> {
  return db.prepare(`SELECT * FROM products WHERE slug = ? AND visibility = 'PUBLIC'`).bind(slug).first<Product>()
}

export async function listAllProducts(db: D1Database): Promise<Product[]> {
  const { results } = await db.prepare(`SELECT * FROM products ORDER BY updated_at DESC, id DESC`).all<Product>()
  return results
}

export async function listPublicProductsForVenture(db: D1Database, ventureId: number): Promise<Product[]> {
  const { results } = await db.prepare(`SELECT * FROM products WHERE venture_id = ? AND visibility = 'PUBLIC' ORDER BY name ASC`)
    .bind(ventureId).all<Product>()
  return results
}

export async function createProduct(db: D1Database, p: Record<string, unknown>): Promise<number> {
  const r = await db.prepare(
    `INSERT INTO products (venture_id, slug, name, summary, problem, solution, benefits, features, audience, use_cases, access_link, pricing_note, faq, status, visibility)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`
  ).bind(
    p.venture_id, p.slug, p.name, p.summary, p.problem, p.solution, p.benefits, p.features, p.audience, p.use_cases,
    p.access_link, p.pricing_note, p.faq, p.status, p.visibility
  ).run()
  return Number(r.meta.last_row_id)
}

export async function updateProduct(db: D1Database, id: number, p: Record<string, unknown>): Promise<void> {
  await db.prepare(
    `UPDATE products SET venture_id=?, slug=?, name=?, summary=?, problem=?, solution=?, benefits=?, features=?, audience=?, use_cases=?,
      access_link=?, pricing_note=?, faq=?, status=?, visibility=?, updated_at=datetime('now') WHERE id=?`
  ).bind(
    p.venture_id, p.slug, p.name, p.summary, p.problem, p.solution, p.benefits, p.features, p.audience, p.use_cases,
    p.access_link, p.pricing_note, p.faq, p.status, p.visibility, id
  ).run()
}

export async function deleteProduct(db: D1Database, id: number): Promise<void> {
  await db.prepare(`DELETE FROM products WHERE id = ?`).bind(id).run()
}

// ---------- IP assets ----------

export async function listIpAssets(db: D1Database, ventureId?: number): Promise<IpAsset[]> {
  if (ventureId) {
    const { results } = await db.prepare(`SELECT * FROM ip_assets WHERE venture_id = ? ORDER BY id DESC`).bind(ventureId).all<IpAsset>()
    return results
  }
  const { results } = await db.prepare(`SELECT * FROM ip_assets ORDER BY id DESC`).all<IpAsset>()
  return results
}

export async function getIpAsset(db: D1Database, id: number): Promise<IpAsset | null> {
  return db.prepare(`SELECT * FROM ip_assets WHERE id = ?`).bind(id).first<IpAsset>()
}

export async function createIpAsset(db: D1Database, a: Record<string, unknown>): Promise<number> {
  const r = await db.prepare(
    `INSERT INTO ip_assets (venture_id, title, asset_type, creator, ownership_status, rights_status, source, license_status, registration_status,
      disclosure_level, documentation_ref, notes, review_date) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`
  ).bind(a.venture_id, a.title, a.asset_type, a.creator, a.ownership_status, a.rights_status, a.source, a.license_status,
    a.registration_status, a.disclosure_level, a.documentation_ref, a.notes, a.review_date).run()
  return Number(r.meta.last_row_id)
}

export async function updateIpAsset(db: D1Database, id: number, a: Record<string, unknown>): Promise<void> {
  await db.prepare(
    `UPDATE ip_assets SET venture_id=?, title=?, asset_type=?, creator=?, ownership_status=?, rights_status=?, source=?, license_status=?,
      registration_status=?, disclosure_level=?, documentation_ref=?, notes=?, review_date=?, updated_at=datetime('now') WHERE id=?`
  ).bind(a.venture_id, a.title, a.asset_type, a.creator, a.ownership_status, a.rights_status, a.source, a.license_status,
    a.registration_status, a.disclosure_level, a.documentation_ref, a.notes, a.review_date, id).run()
}

export async function deleteIpAsset(db: D1Database, id: number): Promise<void> {
  await db.prepare(`DELETE FROM ip_assets WHERE id = ?`).bind(id).run()
}

// ---------- Milestones ----------

export async function listMilestones(db: D1Database, ventureId?: number): Promise<Milestone[]> {
  if (ventureId) {
    const { results } = await db.prepare(`SELECT * FROM milestones WHERE venture_id = ? ORDER BY
      CASE status WHEN 'BLOCKED' THEN 1 WHEN 'IN_PROGRESS' THEN 2 WHEN 'OPEN' THEN 3 WHEN 'DONE' THEN 4 ELSE 5 END, id DESC`)
      .bind(ventureId).all<Milestone>()
    return results
  }
  const { results } = await db.prepare(`SELECT * FROM milestones ORDER BY
      CASE status WHEN 'BLOCKED' THEN 1 WHEN 'IN_PROGRESS' THEN 2 WHEN 'OPEN' THEN 3 WHEN 'DONE' THEN 4 ELSE 5 END, id DESC`).all<Milestone>()
  return results
}

export async function createMilestone(db: D1Database, m: Record<string, unknown>): Promise<number> {
  const r = await db.prepare(
    `INSERT INTO milestones (venture_id, title, priority, target_date, status, blocker, completion_criteria, owner, notes)
     VALUES (?,?,?,?,?,?,?,?,?)`
  ).bind(m.venture_id, m.title, m.priority, m.target_date, m.status, m.blocker, m.completion_criteria, m.owner, m.notes).run()
  return Number(r.meta.last_row_id)
}

export async function updateMilestone(db: D1Database, id: number, m: Record<string, unknown>): Promise<void> {
  await db.prepare(
    `UPDATE milestones SET venture_id=?, title=?, priority=?, target_date=?, status=?, blocker=?, completion_criteria=?, owner=?, notes=?,
      updated_at=datetime('now') WHERE id=?`
  ).bind(m.venture_id, m.title, m.priority, m.target_date, m.status, m.blocker, m.completion_criteria, m.owner, m.notes, id).run()
}

export async function deleteMilestone(db: D1Database, id: number): Promise<void> {
  await db.prepare(`DELETE FROM milestones WHERE id = ?`).bind(id).run()
}

// ---------- Evidence ----------

export async function listEvidence(db: D1Database, ventureId?: number): Promise<Evidence[]> {
  if (ventureId) {
    const { results } = await db.prepare(`SELECT * FROM evidence WHERE venture_id = ? ORDER BY id DESC`).bind(ventureId).all<Evidence>()
    return results
  }
  const { results } = await db.prepare(`SELECT * FROM evidence ORDER BY id DESC`).all<Evidence>()
  return results
}

export async function createEvidence(db: D1Database, e: Record<string, unknown>): Promise<number> {
  const r = await db.prepare(
    `INSERT INTO evidence (venture_id, type, title, summary, classification, source_ref) VALUES (?,?,?,?,?,?)`
  ).bind(e.venture_id, e.type, e.title, e.summary, e.classification, e.source_ref).run()
  return Number(r.meta.last_row_id)
}

export async function deleteEvidence(db: D1Database, id: number): Promise<void> {
  await db.prepare(`DELETE FROM evidence WHERE id = ?`).bind(id).run()
}

// ---------- Inquiries ----------

export async function createInquiry(db: D1Database, i: { category: string; name: string | null; email: string; message: string; consent: boolean }): Promise<number> {
  const r = await db.prepare(
    `INSERT INTO inquiries (category, name, email, message, consent) VALUES (?,?,?,?,?)`
  ).bind(i.category, i.name, i.email, i.message, i.consent ? 1 : 0).run()
  return Number(r.meta.last_row_id)
}

export async function listInquiries(db: D1Database, status?: string): Promise<Inquiry[]> {
  if (status) {
    const { results } = await db.prepare(`SELECT * FROM inquiries WHERE status = ? ORDER BY id DESC`).bind(status).all<Inquiry>()
    return results
  }
  const { results } = await db.prepare(`SELECT * FROM inquiries ORDER BY id DESC`).all<Inquiry>()
  return results
}

export async function setInquiryStatus(db: D1Database, id: number, status: string): Promise<void> {
  await db.prepare(`UPDATE inquiries SET status = ? WHERE id = ?`).bind(status, id).run()
}

// ---------- Audit ----------

export async function audit(db: D1Database, actor: string, action: string, entityType: string | null, entityId: number | null, detail: string | null): Promise<void> {
  await db.prepare(`INSERT INTO audit_events (actor, action, entity_type, entity_id, detail) VALUES (?,?,?,?,?)`)
    .bind(actor, action, entityType, entityId, detail).run()
}

export async function listAudit(db: D1Database, limit = 40): Promise<{ id: number; actor: string; action: string; entity_type: string | null; entity_id: number | null; detail: string | null; created_at: string }[]> {
  const { results } = await db.prepare(`SELECT * FROM audit_events ORDER BY id DESC LIMIT ?`).bind(limit).all<{
    id: number; actor: string; action: string; entity_type: string | null; entity_id: number | null; detail: string | null; created_at: string
  }>()
  return results
}

// ---------- Rate limiting (D1-backed, no KV required) ----------

export async function rateLimit(db: D1Database, key: string, limit: number, windowSeconds: number): Promise<boolean> {
  const now = Math.floor(Date.now() / 1000)
  const windowStart = now - (now % windowSeconds)
  const row = await db.prepare(`SELECT count, window_start FROM rate_limits WHERE key = ?`).bind(key).first<{ count: number; window_start: number }>()
  if (!row || row.window_start !== windowStart) {
    await db.prepare(`INSERT INTO rate_limits (key, window_start, count) VALUES (?,?,1)
      ON CONFLICT(key) DO UPDATE SET window_start = excluded.window_start, count = 1`).bind(key, windowStart).run()
    return true
  }
  if (row.count >= limit) return false
  await db.prepare(`UPDATE rate_limits SET count = count + 1 WHERE key = ?`).bind(key).run()
  return true
}

// ---------- Dashboard aggregates (real stored records only) ----------

export async function portfolioStats(db: D1Database) {
  const stages = await db.prepare(`SELECT stage, COUNT(*) AS n FROM ventures GROUP BY stage`).all<{ stage: string; n: number }>()
  const vis = await db.prepare(`SELECT visibility, COUNT(*) AS n FROM ventures GROUP BY visibility`).all<{ visibility: string; n: number }>()
  const ip = await db.prepare(`SELECT ownership_status, COUNT(*) AS n FROM ip_assets GROUP BY ownership_status`).all<{ ownership_status: string; n: number }>()
  const miles = await db.prepare(`SELECT status, COUNT(*) AS n FROM milestones GROUP BY status`).all<{ status: string; n: number }>()
  const ev = await db.prepare(`SELECT classification, COUNT(*) AS n FROM evidence GROUP BY classification`).all<{ classification: string; n: number }>()
  const inq = await db.prepare(`SELECT status, COUNT(*) AS n FROM inquiries GROUP BY status`).all<{ status: string; n: number }>()
  return { stages: stages.results, vis: vis.results, ip: ip.results, miles: miles.results, ev: ev.results, inq: inq.results }
}
