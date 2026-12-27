import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import type { Bindings, Venture, Product, IpAsset, Milestone, Evidence, Inquiry } from './lib/types'
import { CATEGORIES, STAGES, VISIBILITIES, RISK_LEVELS, OWNERSHIP_STATUSES, DISCLOSURE_LEVELS, MILESTONE_STATUSES, PRIORITIES, EVIDENCE_TYPES, EVIDENCE_CLASSES, INQUIRY_CATEGORIES, INQUIRY_STATUSES } from './lib/types'
import * as db from './lib/db'
import { str, optStr, oneOf, slugify, validateInquiry, isEmail, isHttpUrl } from './lib/validate'
import { adminConfigured, verifyPassword, issueSession, readSession, verifyCsrf, clearSession, currentCsrf } from './lib/auth'
import { HomePage } from './pages/home'
import { ApproachPage, MethodPage } from './pages/approach'
import { PortfolioPage, VentureDetailPage } from './pages/portfolio'
import { ProductsPage, ProductDetailPage } from './pages/products'
import { ContactPage } from './pages/contact'
import { PrivacyPage, TermsPage, StatusDisclosurePage } from './pages/legal'
import {
  AdminLogin, AdminDashboard, AdminVentures, AdminVentureForm, AdminProducts, AdminProductForm,
  AdminIp, AdminIpForm, AdminMilestones, AdminMilestoneForm, AdminEvidence, AdminEvidenceForm, AdminInquiries
} from './pages/admin'

const app = new Hono<{ Bindings: Bindings }>()

// ---------- Security headers (applied to every response) ----------
app.use('*', async (c, next) => {
  await next()
  c.header('X-Content-Type-Options', 'nosniff')
  c.header('X-Frame-Options', 'DENY')
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin')
  c.header('Permissions-Policy', 'geolocation=(), microphone=(), camera=()')
  c.header('Cross-Origin-Opener-Policy', 'same-origin')
  if (new URL(c.req.url).protocol === 'https:') {
    c.header('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
  }
  // Pages dev serves app code; avoid caching dynamic HTML.
  if (c.res.headers.get('content-type')?.includes('text/html')) {
    c.header('Cache-Control', 'no-store')
  }
})

// ---------- Static assets ----------
app.use('/static/*', serveStatic({ root: './' }))
app.use('/favicon.ico', serveStatic({ path: './static/favicon.svg' }))

// ---------- Public API ----------
app.use('/api/*', cors({ origin: '*', allowMethods: ['GET', 'POST'] }))

app.get('/api/health', (c) => c.json({ ok: true, service: 'tervallion', time: new Date().toISOString() }))

app.get('/api/portfolio', async (c) => {
  const category = c.req.query('category')?.toUpperCase()
  const valid = category && (CATEGORIES as readonly string[]).includes(category)
  const rows = await db.listPublicVentures(c.env.DB, valid ? category : undefined)
  return c.json({ items: rows.map(publicVentureShape) })
})

app.get('/api/portfolio/:slug', async (c) => {
  const v = await db.getPublicVentureBySlug(c.env.DB, c.req.param('slug'))
  if (!v) return c.json({ error: 'Not found' }, 404)
  const products = await db.listPublicProductsForVenture(c.env.DB, v.id)
  return c.json({ venture: publicVentureShape(v), products: products.map(publicProductShape) })
})

app.get('/api/products', async (c) => {
  const rows = await db.listPublicProducts(c.env.DB)
  return c.json({ items: rows.map(publicProductShape) })
})

app.get('/api/products/:slug', async (c) => {
  const p = await db.getPublicProductBySlug(c.env.DB, c.req.param('slug'))
  if (!p) return c.json({ error: 'Not found' }, 404)
  return c.json({ product: publicProductShape(p) })
})

// Public inquiry endpoint (JSON). Rate-limited per IP, validated server-side.
app.post('/api/inquiries', async (c) => {
  const ip = c.req.header('cf-connecting-ip') || 'unknown'
  let body: Record<string, unknown>
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }

  const honeypot = str(body.website, 200) // hidden field — bots fill it
  const input = {
    category: oneOf(body.category, INQUIRY_CATEGORIES, 'GENERAL'),
    name: optStr(body.name, 120),
    email: str(body.email, 190).toLowerCase(),
    message: str(body.message, 4000),
    consent: body.consent === true || body.consent === 'true' || body.consent === '1' || body.consent === 1
  }
  if (honeypot) return c.json({ ok: true }) // silently accept, do not store

  const err = validateInquiry({ ...input, name: input.name || '', consent: input.consent })
  if (err) return c.json({ error: err }, 400)

  const allowed = await db.rateLimit(c.env.DB, `inq:${ip}`, 5, 3600)
  if (!allowed) return c.json({ error: 'Too many submissions. Please try again later.' }, 429)

  const id = await db.createInquiry(c.env.DB, input)
  return c.json({ ok: true, id }, 201)
})

// ---------- Public pages ----------

app.get('/', async (c) => {
  const [ventures, products] = await Promise.all([
    db.listPublicVentures(c.env.DB),
    db.listPublicProducts(c.env.DB)
  ])
  return c.html(<HomePage ventures={ventures} products={products} />, 200)
})

app.get('/approach', (c) => c.html(<ApproachPage />))
app.get('/method', (c) => c.html(<MethodPage />))

app.get('/portfolio', async (c) => {
  const raw = c.req.query('category')?.toUpperCase()
  const valid = raw && (CATEGORIES as readonly string[]).includes(raw)
  const [ventures, categories] = await Promise.all([
    db.listPublicVentures(c.env.DB, valid ? raw : undefined),
    db.listPortfolioCategories(c.env.DB)
  ])
  return c.html(<PortfolioPage ventures={ventures} categories={categories} activeCategory={valid ? raw : undefined} />, 200)
})

app.get('/portfolio/:slug', async (c) => {
  const v = await db.getPublicVentureBySlug(c.env.DB, c.req.param('slug'))
  if (!v) return c.notFound()
  const [products, ipAll] = await Promise.all([
    db.listPublicProductsForVenture(c.env.DB, v.id),
    db.listIpAssets(c.env.DB, v.id)
  ])
  // Only PUBLIC-disclosure IP assets are exposed publicly.
  const ip = ipAll.filter((a) => a.disclosure_level === 'PUBLIC')
  return c.html(<VentureDetailPage venture={v} relatedProducts={products} relatedIp={ip} />, 200)
})

app.get('/products', async (c) => {
  const products = await db.listPublicProducts(c.env.DB)
  return c.html(<ProductsPage products={products} />, 200)
})

app.get('/products/:slug', async (c) => {
  const p = await db.getPublicProductBySlug(c.env.DB, c.req.param('slug'))
  if (!p) return c.notFound()
  return c.html(<ProductDetailPage product={p} />, 200)
})

app.get('/contact', (c) => {
  const category = oneOf(c.req.query('category'), INQUIRY_CATEGORIES, 'GENERAL')
  const subject = str(c.req.query('subject'), 200)
  return c.html(<ContactPage category={category} subject={subject} />, 200)
})

// Contact form submit (HTML form, progressive enhancement)
app.post('/contact', async (c) => {
  const ip = c.req.header('cf-connecting-ip') || 'unknown'
  const form = await c.req.parseBody()
  const honeypot = str(form.website, 200)
  const values = {
    category: oneOf(form.category, INQUIRY_CATEGORIES, 'GENERAL'),
    name: str(form.name, 120),
    email: str(form.email, 190).toLowerCase(),
    message: str(form.message, 4000),
    subject: str(form.subject, 200)
  }
  const consent = form.consent === '1' || form.consent === 'on'

  if (honeypot) return c.html(<ContactPage category={values.category} sent={true} />, 200)

  const err = validateInquiry({ ...values, consent })
  if (err) {
    return c.html(<ContactPage category={values.category} error={err} values={values} />, 400)
  }
  const allowed = await db.rateLimit(c.env.DB, `inq:${ip}`, 5, 3600)
  if (!allowed) {
    return c.html(<ContactPage category={values.category} error="Too many submissions. Please try again later." values={values} />, 429)
  }
  await db.createInquiry(c.env.DB, { category: values.category, name: values.name || null, email: values.email, message: values.message, consent })
  return c.html(<ContactPage category={values.category} sent={true} />, 200)
})

app.get('/legal/privacy', (c) => c.html(<PrivacyPage />))
app.get('/legal/terms', (c) => c.html(<TermsPage />))
app.get('/legal/status', (c) => c.html(<StatusDisclosurePage />))

// ---------- SEO ----------
app.get('/robots.txt', (c) => {
  const origin = new URL(c.req.url).origin
  return c.text(`User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${origin}/sitemap.xml\n`)
})

app.get('/sitemap.xml', async (c) => {
  const origin = new URL(c.req.url).origin
  const [ventures, products] = await Promise.all([db.listPublicVentures(c.env.DB), db.listPublicProducts(c.env.DB)])
  const paths = ['/', '/approach', '/method', '/portfolio', '/products', '/contact', '/legal/privacy', '/legal/terms', '/legal/status']
  const urls = [
    ...paths.map((p) => `  <url><loc>${origin}${p}</loc></url>`),
    ...ventures.map((v) => `  <url><loc>${origin}/portfolio/${v.slug}</loc></url>`),
    ...products.map((p) => `  <url><loc>${origin}/products/${p.slug}</loc></url>`)
  ]
  return c.body(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    200,
    { 'Content-Type': 'application/xml; charset=utf-8' }
  )
})

// =====================================================================
// ADMIN — founder-only. Everything under /admin is default-deny.
// =====================================================================

app.get('/admin/login', async (c) => {
  if (!adminConfigured(c.env)) return c.html(<AdminLogin disabled={true} />, 503)
  const s = await readSession(c)
  if (s.valid) return c.redirect('/admin')
  return c.html(<AdminLogin />)
})

app.post('/admin/login', async (c) => {
  if (!adminConfigured(c.env)) return c.html(<AdminLogin disabled={true} />, 503)
  const ip = c.req.header('cf-connecting-ip') || 'unknown'
  const allowed = await db.rateLimit(c.env.DB, `login:${ip}`, 8, 900)
  if (!allowed) return c.html(<AdminLogin error="Too many attempts. Try again in 15 minutes." />, 429)
  const form = await c.req.parseBody()
  const password = str(form.password, 200)
  const ok = await verifyPassword(password, c.env.ADMIN_PASSWORD as string)
  if (!ok) {
    await db.audit(c.env.DB, 'system', 'admin.login_failed', 'user', null, `ip=${ip}`).catch(() => {})
    return c.html(<AdminLogin error="Incorrect password." />, 401)
  }
  await issueSession(c)
  await db.audit(c.env.DB, 'founder', 'admin.login', 'user', null, `ip=${ip}`).catch(() => {})
  return c.redirect('/admin')
})

app.get('/admin/logout', async (c) => {
  clearSession(c)
  return c.redirect('/admin/login')
})

// Auth guard for all other /admin routes (default deny).
const PUBLIC_ADMIN = new Set(['/admin/login', '/admin/logout'])

app.use('/admin/*', async (c, next) => {
  const path = new URL(c.req.url).pathname
  if (path === '/admin/login' || path === '/admin/logout') return next()
  const s = await readSession(c)
  if (!s.valid) {
    // Browser page requests go to the sign-in screen; JSON/API and write
    // requests get a hard 401 (default deny).
    const wantsJson = (c.req.header('accept') || '').includes('application/json')
    if ((c.req.method === 'GET' || c.req.method === 'HEAD') && !wantsJson) {
      return c.redirect('/admin/login')
    }
    return c.json({ error: 'Unauthorized' }, 401)
  }
  return next()
})

// CSRF guard for all admin writes
app.use('/admin/*', async (c, next) => {
  if (c.req.method === 'GET' || c.req.method === 'HEAD') return next()
  const path = new URL(c.req.url).pathname
  if (PUBLIC_ADMIN.has(path)) return next()
  let token = ''
  const ct = c.req.header('content-type') || ''
  if (ct.includes('application/json')) {
    try { token = (await c.req.json()).csrf_token || '' } catch { token = '' }
  } else {
    try { token = str((await c.req.parseBody()).csrf_token, 200) } catch { token = '' }
  }
  const ok = await verifyCsrf(c, token)
  if (!ok) return c.json({ error: 'Invalid CSRF token' }, 403)
  return next()
})

// ---- Admin: dashboard ----
app.get('/admin', async (c) => {
  const [stats, ventures, milestones, ip, audit, inquiries] = await Promise.all([
    db.portfolioStats(c.env.DB),
    db.listAllVentures(c.env.DB),
    db.listMilestones(c.env.DB),
    db.listIpAssets(c.env.DB),
    db.listAudit(c.env.DB, 20),
    db.listInquiries(c.env.DB)
  ])
  return c.html(<AdminDashboard stats={stats} ventures={ventures} milestones={milestones} ip={ip} audit={audit} inquiries={inquiries} csrf={await currentCsrf(c)} />, 200)
})

// ---- Admin: ventures ----
app.get('/admin/ventures', async (c) => {
  return c.html(<AdminVentures ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} />, 200)
})

app.get('/admin/ventures/new', async (c) => {
  return c.html(<AdminVentureForm csrf={await currentCsrf(c)} />, 200)
})

app.post('/admin/ventures', async (c) => {
  const body = await c.req.parseBody()
  const data = parseVentureBody(body)
  if (!data.name || !data.summary) {
    return c.html(<AdminVentureForm csrf={await currentCsrf(c)} error="Name and summary are required." />, 400)
  }
  if (!data.slug) data.slug = slugify(data.name)
  const existing = await c.env.DB.prepare(`SELECT id FROM ventures WHERE slug = ?`).bind(data.slug).first()
  if (existing) {
    return c.html(<AdminVentureForm csrf={await currentCsrf(c)} error={`Slug "${data.slug}" already exists.`} />, 400)
  }
  const id = await db.createVenture(c.env.DB, data)
  await db.audit(c.env.DB, 'founder', 'venture.create', 'venture', id, String(data.name))
  return c.redirect(`/admin/ventures/${id}`)
})

app.get('/admin/ventures/:id', async (c) => {
  const v = await db.getVentureById(c.env.DB, Number(c.req.param('id')))
  if (!v) return c.notFound()
  return c.html(<AdminVentureForm venture={v} csrf={await currentCsrf(c)} />, 200)
})

app.get('/admin/ventures/:id/edit', async (c) => {
  const v = await db.getVentureById(c.env.DB, Number(c.req.param('id')))
  if (!v) return c.notFound()
  return c.html(<AdminVentureForm venture={v} csrf={await currentCsrf(c)} />, 200)
})

app.post('/admin/ventures/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const v = await db.getVentureById(c.env.DB, id)
  if (!v) return c.notFound()
  const body = await c.req.parseBody()
  const data = parseVentureBody(body)
  if (!data.name || !data.summary) {
    return c.html(<AdminVentureForm venture={v} csrf={await currentCsrf(c)} error="Name and summary are required." />, 400)
  }
  if (!data.slug) data.slug = slugify(data.name)
  await db.updateVenture(c.env.DB, id, data)
  await db.audit(c.env.DB, 'founder', 'venture.update', 'venture', id, String(data.name))
  return c.redirect(`/admin/ventures/${id}`)
})

app.post('/admin/ventures/:id/delete', async (c) => {
  const id = Number(c.req.param('id'))
  await db.deleteVenture(c.env.DB, id)
  await db.audit(c.env.DB, 'founder', 'venture.delete', 'venture', id, null)
  return c.redirect('/admin/ventures')
})

// ---- Admin: products ----
app.get('/admin/products', async (c) => {
  return c.html(<AdminProducts products={await db.listAllProducts(c.env.DB)} csrf={await currentCsrf(c)} />, 200)
})

app.get('/admin/products/new', async (c) => {
  return c.html(<AdminProductForm ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} />, 200)
})

app.post('/admin/products', async (c) => {
  const body = await c.req.parseBody()
  const data = parseProductBody(body)
  if (!data.name || !data.summary) {
    return c.html(<AdminProductForm ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} error="Name and summary are required." />, 400)
  }
  if (!data.slug) data.slug = slugify(data.name)
  const existing = await c.env.DB.prepare(`SELECT id FROM products WHERE slug = ?`).bind(data.slug).first()
  if (existing) {
    return c.html(<AdminProductForm ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} error={`Slug "${data.slug}" already exists.`} />, 400)
  }
  const id = await db.createProduct(c.env.DB, data)
  await db.audit(c.env.DB, 'founder', 'product.create', 'product', id, String(data.name))
  return c.redirect(`/admin/products/${id}/edit`)
})

app.get('/admin/products/:id/edit', async (c) => {
  const p = await c.env.DB.prepare(`SELECT * FROM products WHERE id = ?`).bind(Number(c.req.param('id'))).first<Product>()
  if (!p) return c.notFound()
  return c.html(<AdminProductForm product={p} ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} />, 200)
})

app.post('/admin/products/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const p = await c.env.DB.prepare(`SELECT * FROM products WHERE id = ?`).bind(id).first<Product>()
  if (!p) return c.notFound()
  const body = await c.req.parseBody()
  const data = parseProductBody(body)
  if (!data.name || !data.summary) {
    return c.html(<AdminProductForm product={p} ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} error="Name and summary are required." />, 400)
  }
  if (!data.slug) data.slug = slugify(data.name)
  await db.updateProduct(c.env.DB, id, data)
  await db.audit(c.env.DB, 'founder', 'product.update', 'product', id, String(data.name))
  return c.redirect(`/admin/products/${id}/edit`)
})

app.post('/admin/products/:id/delete', async (c) => {
  const id = Number(c.req.param('id'))
  await db.deleteProduct(c.env.DB, id)
  await db.audit(c.env.DB, 'founder', 'product.delete', 'product', id, null)
  return c.redirect('/admin/products')
})

// ---- Admin: IP registry ----
app.get('/admin/ip', async (c) => {
  const [assets, ventures] = await Promise.all([db.listIpAssets(c.env.DB), db.listAllVentures(c.env.DB)])
  return c.html(<AdminIp assets={assets} ventures={ventures} csrf={await currentCsrf(c)} />, 200)
})

app.get('/admin/ip/new', async (c) => {
  return c.html(<AdminIpForm ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} />, 200)
})

app.post('/admin/ip', async (c) => {
  const body = await c.req.parseBody()
  const data = parseIpBody(body)
  if (!data.title) {
    return c.html(<AdminIpForm ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} error="Title is required." />, 400)
  }
  const id = await db.createIpAsset(c.env.DB, data)
  await db.audit(c.env.DB, 'founder', 'ip.create', 'ip_asset', id, String(data.title))
  return c.redirect('/admin/ip')
})

app.get('/admin/ip/:id/edit', async (c) => {
  const a = await db.getIpAsset(c.env.DB, Number(c.req.param('id')))
  if (!a) return c.notFound()
  return c.html(<AdminIpForm asset={a} ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} />, 200)
})

app.post('/admin/ip/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const a = await db.getIpAsset(c.env.DB, id)
  if (!a) return c.notFound()
  const body = await c.req.parseBody()
  const data = parseIpBody(body)
  if (!data.title) {
    return c.html(<AdminIpForm asset={a} ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} error="Title is required." />, 400)
  }
  await db.updateIpAsset(c.env.DB, id, data)
  await db.audit(c.env.DB, 'founder', 'ip.update', 'ip_asset', id, String(data.title))
  return c.redirect('/admin/ip')
})

app.post('/admin/ip/:id/delete', async (c) => {
  const id = Number(c.req.param('id'))
  await db.deleteIpAsset(c.env.DB, id)
  await db.audit(c.env.DB, 'founder', 'ip.delete', 'ip_asset', id, null)
  return c.redirect('/admin/ip')
})

// ---- Admin: milestones ----
app.get('/admin/milestones', async (c) => {
  const [milestones, ventures] = await Promise.all([db.listMilestones(c.env.DB), db.listAllVentures(c.env.DB)])
  return c.html(<AdminMilestones milestones={milestones} ventures={ventures} csrf={await currentCsrf(c)} />, 200)
})

app.get('/admin/milestones/new', async (c) => {
  return c.html(<AdminMilestoneForm ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} />, 200)
})

app.post('/admin/milestones', async (c) => {
  const body = await c.req.parseBody()
  const data = parseMilestoneBody(body)
  if (!data.title || !data.venture_id) {
    return c.html(<AdminMilestoneForm ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} error="Venture and title are required." />, 400)
  }
  const id = await db.createMilestone(c.env.DB, data)
  await db.audit(c.env.DB, 'founder', 'milestone.create', 'milestone', id, String(data.title))
  return c.redirect('/admin/milestones')
})

app.get('/admin/milestones/:id/edit', async (c) => {
  const m = await c.env.DB.prepare(`SELECT * FROM milestones WHERE id = ?`).bind(Number(c.req.param('id'))).first<Milestone>()
  if (!m) return c.notFound()
  return c.html(<AdminMilestoneForm milestone={m} ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} />, 200)
})

app.post('/admin/milestones/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const m = await c.env.DB.prepare(`SELECT * FROM milestones WHERE id = ?`).bind(id).first<Milestone>()
  if (!m) return c.notFound()
  const body = await c.req.parseBody()
  const data = parseMilestoneBody(body)
  if (!data.title || !data.venture_id) {
    return c.html(<AdminMilestoneForm milestone={m} ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} error="Venture and title are required." />, 400)
  }
  await db.updateMilestone(c.env.DB, id, data)
  await db.audit(c.env.DB, 'founder', 'milestone.update', 'milestone', id, String(data.title))
  return c.redirect('/admin/milestones')
})

app.post('/admin/milestones/:id/delete', async (c) => {
  const id = Number(c.req.param('id'))
  await db.deleteMilestone(c.env.DB, id)
  await db.audit(c.env.DB, 'founder', 'milestone.delete', 'milestone', id, null)
  return c.redirect('/admin/milestones')
})

// ---- Admin: evidence ----
app.get('/admin/evidence', async (c) => {
  const [evidence, ventures] = await Promise.all([db.listEvidence(c.env.DB), db.listAllVentures(c.env.DB)])
  return c.html(<AdminEvidence evidence={evidence} ventures={ventures} csrf={await currentCsrf(c)} />, 200)
})

app.get('/admin/evidence/new', async (c) => {
  return c.html(<AdminEvidenceForm ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} />, 200)
})

app.post('/admin/evidence', async (c) => {
  const body = await c.req.parseBody()
  const data = parseEvidenceBody(body)
  if (!data.title) {
    return c.html(<AdminEvidenceForm ventures={await db.listAllVentures(c.env.DB)} csrf={await currentCsrf(c)} error="Title is required." />, 400)
  }
  const id = await db.createEvidence(c.env.DB, data)
  await db.audit(c.env.DB, 'founder', 'evidence.create', 'evidence', id, String(data.title))
  return c.redirect('/admin/evidence')
})

app.post('/admin/evidence/:id/delete', async (c) => {
  const id = Number(c.req.param('id'))
  await db.deleteEvidence(c.env.DB, id)
  await db.audit(c.env.DB, 'founder', 'evidence.delete', 'evidence', id, null)
  return c.redirect('/admin/evidence')
})

// ---- Admin: inquiries ----
app.get('/admin/inquiries', async (c) => {
  return c.html(<AdminInquiries inquiries={await db.listInquiries(c.env.DB)} csrf={await currentCsrf(c)} />, 200)
})

app.post('/admin/inquiries/:id/status', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.parseBody()
  const status = oneOf(body.status, INQUIRY_STATUSES, 'NEW')
  await db.setInquiryStatus(c.env.DB, id, status)
  await db.audit(c.env.DB, 'founder', 'inquiry.status', 'inquiry', id, status)
  return c.redirect('/admin/inquiries')
})

// ---------- 404 ----------
app.notFound((c) => {
  if (c.req.path.startsWith('/api/')) return c.json({ error: 'Not found' }, 404)
  return c.html(
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Not found · Tervallion</title>
        <link rel="stylesheet" href="/static/styles.css" />
      </head>
      <body>
        <main class="container container-narrow" style="padding:6rem 0;text-align:center">
          <span class="eyebrow">404</span>
          <h1>This page does not exist.</h1>
          <p class="lede" style="margin:0 auto 2rem">The record you were looking for may be private, archived, or renamed.</p>
          <div class="cluster" style="justify-content:center">
            <a class="btn" href="/">Home</a>
            <a class="btn btn-ghost" href="/portfolio">Portfolio</a>
          </div>
        </main>
      </body>
    </html>,
    404
  )
})

// ---------- Serializers (public shapes: private-only fields are excluded) ----------

function publicVentureShape(v: Venture) {
  return {
    id: v.id, slug: v.slug, name: v.name, category: v.category, summary: v.summary,
    problem: v.problem, target_audience: v.target_audience, value_proposition: v.value_proposition,
    offer: v.offer, business_model: v.business_model, stage: v.stage,
    current_milestone: v.current_milestone, external_link: v.external_link, disclaimer: v.disclaimer,
    updated_at: v.updated_at
    // NOT exposed: main_blocker, next_action, risk_level, owner, visibility, archived
  }
}

function publicProductShape(p: Product) {
  return {
    id: p.id, slug: p.slug, name: p.name, summary: p.summary, problem: p.problem, solution: p.solution,
    benefits: p.benefits, features: p.features, audience: p.audience, use_cases: p.use_cases,
    access_link: p.access_link, pricing_note: p.pricing_note, status: p.status, updated_at: p.updated_at
  }
}

// ---------- Body parsers (server-side validation + normalization) ----------

function nid(v: unknown): number | null {
  const n = Number(v)
  return Number.isFinite(n) && n > 0 ? Math.trunc(n) : null
}

function parseVentureBody(body: Record<string, unknown>) {
  return {
    name: str(body.name, 160),
    slug: slugify(str(body.slug, 80) || str(body.name, 160)),
    category: oneOf(body.category, CATEGORIES, 'VENTURE'),
    summary: str(body.summary, 600),
    problem: optStr(body.problem, 1200),
    target_audience: optStr(body.target_audience, 600),
    value_proposition: optStr(body.value_proposition, 600),
    business_model: optStr(body.business_model, 600),
    offer: optStr(body.offer, 600),
    stage: oneOf(body.stage, STAGES, 'IDEA'),
    visibility: oneOf(body.visibility, VISIBILITIES, 'PRIVATE'),
    owner: optStr(body.owner, 120),
    current_milestone: optStr(body.current_milestone, 300),
    next_action: optStr(body.next_action, 300),
    main_blocker: optStr(body.main_blocker, 300),
    risk_level: oneOf(body.risk_level, RISK_LEVELS, 'MEDIUM'),
    external_link: (() => { const u = optStr(body.external_link, 500); return u && isHttpUrl(u) ? u : null })(),
    disclaimer: optStr(body.disclaimer, 600),
    archived: body.archived === '1' || body.archived === 'on'
  }
}

function parseProductBody(body: Record<string, unknown>) {
  return {
    venture_id: nid(body.venture_id),
    name: str(body.name, 160),
    slug: slugify(str(body.slug, 80) || str(body.name, 160)),
    summary: str(body.summary, 600),
    problem: optStr(body.problem, 1200),
    solution: optStr(body.solution, 1200),
    benefits: optStr(body.benefits, 1200),
    features: optStr(body.features, 1200),
    audience: optStr(body.audience, 600),
    use_cases: optStr(body.use_cases, 600),
    access_link: (() => { const u = optStr(body.access_link, 500); return u && isHttpUrl(u) ? u : null })(),
    pricing_note: optStr(body.pricing_note, 400),
    faq: optStr(body.faq, 4000),
    status: oneOf(body.status, STAGES, 'IDEA'),
    visibility: oneOf(body.visibility, VISIBILITIES, 'PRIVATE')
  }
}

function parseIpBody(body: Record<string, unknown>) {
  return {
    venture_id: nid(body.venture_id),
    title: str(body.title, 200),
    asset_type: oneOf(body.asset_type, ['BRAND', 'SOFTWARE', 'CONTENT', 'DATA', 'DESIGN', 'OTHER'] as const, 'OTHER'),
    creator: optStr(body.creator, 160),
    ownership_status: oneOf(body.ownership_status, OWNERSHIP_STATUSES, 'UNVERIFIED'),
    rights_status: optStr(body.rights_status, 400),
    source: optStr(body.source, 400),
    license_status: optStr(body.license_status, 400),
    registration_status: optStr(body.registration_status, 200),
    disclosure_level: oneOf(body.disclosure_level, DISCLOSURE_LEVELS, 'INTERNAL'),
    documentation_ref: optStr(body.documentation_ref, 400),
    notes: optStr(body.notes, 1200),
    review_date: (() => { const d = optStr(body.review_date, 40); return d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null })()
  }
}

function parseMilestoneBody(body: Record<string, unknown>) {
  return {
    venture_id: nid(body.venture_id),
    title: str(body.title, 200),
    priority: oneOf(body.priority, PRIORITIES, 'MEDIUM'),
    target_date: (() => { const d = optStr(body.target_date, 40); return d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null })(),
    status: oneOf(body.status, MILESTONE_STATUSES, 'OPEN'),
    blocker: optStr(body.blocker, 400),
    completion_criteria: optStr(body.completion_criteria, 800),
    owner: optStr(body.owner, 120),
    notes: optStr(body.notes, 1200)
  }
}

function parseEvidenceBody(body: Record<string, unknown>) {
  return {
    venture_id: nid(body.venture_id),
    type: oneOf(body.type, EVIDENCE_TYPES, 'OTHER'),
    title: str(body.title, 200),
    summary: optStr(body.summary, 1200),
    classification: oneOf(body.classification, EVIDENCE_CLASSES, 'UNVERIFIED'),
    source_ref: optStr(body.source_ref, 400)
  }
}

export default app
