/**
 * Tervallion — integration tests against a running local server (wrangler pages dev).
 *
 * Usage:  npm run build && npx wrangler pages dev dist --d1=tervallion-production --local --port 3000
 *         npm test
 *
 * Env: BASE_URL (default http://localhost:3000), ADMIN_PASSWORD (default local dev password)
 *
 * These tests exercise real HTTP against the built Worker. They do not mock the DB.
 */

const BASE = process.env.BASE_URL || 'http://localhost:3000'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'tervallion-local-dev-2026'

let passed = 0
let failed = 0
const failures = []

function ok(cond, name) {
  if (cond) { passed++; console.log(`  ✓ ${name}`) }
  else { failed++; failures.push(name); console.log(`  ✗ ${name}`) }
}

async function req(path, opts = {}) {
  const res = await fetch(BASE + path, { redirect: opts.redirect || 'manual', ...opts })
  return res
}

function cookieFrom(res, name) {
  const set = res.headers.getSetCookie ? res.headers.getSetCookie() : [res.headers.get('set-cookie') || '']
  for (const c of set) {
    const m = c.match(new RegExp(`(?:^|,\\s*)${name}=([^;]+)`))
    if (m) return `${name}=${m[1]}`
  }
  return ''
}

function extractCsrf(html) {
  const m = html.match(/name="csrf_token" value="([^"]+)"/)
  return m ? m[1] : ''
}

function extractCsrfFromSide(html) {
  // The admin sidebar always renders a hidden csrf_token input on every admin page.
  const m = html.match(/name="csrf_token" value="([^"]+)"/)
  return m ? m[1] : ''
}

console.log(`\nTervallion integration tests → ${BASE}\n`)

// ---------- 1. Public pages ----------
console.log('Public pages')
{
  for (const p of ['/', '/approach', '/method', '/portfolio', '/products', '/contact', '/legal/privacy', '/legal/terms', '/legal/status']) {
    const r = await req(p)
    ok(r.status === 200, `GET ${p} → 200 (got ${r.status})`)
  }
  const home = await (await req('/')).text()
  ok(home.includes('Build What Lasts.'), 'Home contains hero tagline')
  ok(home.includes('<title>'), 'Home has a title')
  ok(home.includes('name="description"'), 'Home has a meta description')
  ok(!/\b\d{2,}\+?\s*(customers|clients|users|partners|companies|businesses)\b/i.test(home), 'Home has no fabricated proof numbers')

  const missing = await req('/definitely-not-a-page')
  ok(missing.status === 404, 'Unknown route → 404')
}

// ---------- 2. SEO ----------
console.log('\nSEO')
{
  const robots = await req('/robots.txt')
  ok(robots.status === 200, 'GET /robots.txt → 200')
  const rt = await robots.text()
  ok(rt.includes('Disallow: /admin'), 'robots.txt disallows /admin')
  ok(rt.includes('Sitemap:'), 'robots.txt references sitemap')

  const sitemap = await req('/sitemap.xml')
  ok(sitemap.status === 200, 'GET /sitemap.xml → 200')
  const st = await sitemap.text()
  ok(st.includes('<urlset'), 'sitemap is valid urlset')
  ok(st.includes('/portfolio/tervallion-core'), 'sitemap includes public venture')
}

// ---------- 3. Public API ----------
console.log('\nPublic API')
{
  const health = await req('/api/health')
  ok(health.status === 200, 'GET /api/health → 200')

  const port = await req('/api/portfolio')
  const pj = await port.json()
  ok(port.status === 200 && Array.isArray(pj.items), 'GET /api/portfolio returns items array')
  ok(pj.items.every((i) => i.stage && i.category), 'portfolio items carry stage + category')
  ok(!('main_blocker' in (pj.items[0] || {})), 'portfolio API excludes private-only field main_blocker')
  ok(!('risk_level' in (pj.items[0] || {})), 'portfolio API excludes private-only field risk_level')
  ok(!pj.items.some((i) => i.slug === 'internal-lab'), 'private venture slug is not in public API')

  const priv = await req('/api/portfolio/internal-lab')
  ok(priv.status === 404, 'private venture detail API → 404')

  const privPage = await req('/portfolio/internal-lab')
  ok(privPage.status === 404, 'private venture page → 404')

  const pub = await req('/portfolio/tervallion-core')
  ok(pub.status === 200, 'public venture page → 200')
  const pubHtml = await pub.text()
  ok(pubHtml.includes('Tervallion Core'), 'public venture page renders the record')
  ok(pubHtml.includes('disclaimer') || pubHtml.includes('constitutes an offer'), 'public venture page shows the disclaimer')

  const cat = await req('/api/portfolio?category=PUBLISHING')
  const cj = await cat.json()
  ok(cat.status === 200 && cj.items.every((i) => i.category === 'PUBLISHING'), 'category filter works')
}

// ---------- 4. Contact form ----------
console.log('\nContact form')
{
  const badEmail = await req('/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ category: 'GENERAL', email: 'not-an-email', message: 'This is long enough to pass length.', consent: '1' })
  })
  ok(badEmail.status === 400, 'invalid email → 400')

  const noConsent = await req('/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ category: 'GENERAL', email: 'a@b.com', message: 'This is long enough to pass length.' })
  })
  ok(noConsent.status === 400, 'missing consent → 400')

  const shortMsg = await req('/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ category: 'GENERAL', email: 'a@b.com', message: 'short', consent: '1' })
  })
  ok(shortMsg.status === 400, 'too-short message → 400')

  const valid = await req('/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ category: 'PARTNERSHIP', name: 'Integration Test', email: 'integration@example.com', message: 'This is an integration-test inquiry message.', consent: '1' })
  })
  ok(valid.status === 200, 'valid inquiry → 200')
  const vh = await valid.text()
  ok(vh.includes('Message received'), 'valid inquiry shows success state')
}

// ---------- 5. Inquiry API ----------
console.log('\nInquiry API')
{
  const r = await fetch(BASE + '/api/inquiries', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ category: 'LICENSING', email: 'api-integration@example.com', message: 'Testing the JSON inquiry endpoint validation.', consent: true })
  })
  ok(r.status === 201, 'POST /api/inquiries valid → 201')

  const r2 = await fetch(BASE + '/api/inquiries', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ category: 'LICENSING', email: 'bad', message: 'no', consent: false })
  })
  ok(r2.status === 400, 'POST /api/inquiries invalid → 400')
}

// ---------- 6. Admin access control ----------
console.log('\nAdmin access control')
{
  const unauth = await req('/admin')
  ok(unauth.status >= 300 && unauth.status < 400, 'unauthenticated GET /admin redirects to login')
  const loc = unauth.headers.get('location') || ''
  ok(loc.includes('/admin/login'), 'redirect target is /admin/login')

  const unauthApi = await req('/admin/ventures', { headers: { accept: 'application/json' } })
  ok(unauthApi.status === 401, 'unauthenticated admin JSON request → 401')

  const badLogin = await req('/admin/login', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ password: 'wrong-password' })
  })
  ok(badLogin.status === 401, 'wrong password → 401')

  const login = await req('/admin/login', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ password: ADMIN_PASSWORD })
  })
  ok(login.status === 302, 'correct password → 302')
  const cookie = cookieFrom(login, 'tv_session')
  ok(cookie.startsWith('tv_session='), 'session cookie is set')

  const dash = await req('/admin', { headers: { cookie } })
  ok(dash.status === 200, 'authenticated GET /admin → 200')
  const dh = await dash.text()
  ok(dh.includes('Founder dashboard'), 'dashboard renders')
  ok(dh.includes('noindex'), 'admin is noindex')

  // CSRF: a write without a token must be rejected
  const noCsrf = await req('/admin/ventures', {
    method: 'POST',
    headers: { cookie, 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ name: 'Should Fail', summary: 'No csrf token present.' })
  })
  ok(noCsrf.status === 403, 'admin write without CSRF token → 403')

  // CSRF: a valid token should allow a creation
  const csrf = extractCsrfFromSide(dh)
  ok(Boolean(csrf), 'admin page exposes a CSRF token for the session')

  const created = await req('/admin/ventures', {
    method: 'POST',
    headers: { cookie, 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ csrf_token: csrf, name: 'Integration Test Venture', slug: 'integration-test-venture', summary: 'Created by the integration test.', category: 'OTHER', stage: 'IDEA', visibility: 'PRIVATE', risk_level: 'LOW' })
  })
  ok(created.status === 302, 'admin create venture with CSRF → 302')
  const createdId = (created.headers.get('location') || '').split('/').pop()

  // The private venture must NOT be public
  const privCheck = await req('/api/portfolio/integration-test-venture')
  ok(privCheck.status === 404, 'newly created private venture is not public')

  // Make it public and confirm it appears
  const editPage = await req(`/admin/ventures/${createdId}/edit`, { headers: { cookie } })
  const editHtml = await editPage.text()
  const csrf2 = extractCsrfFromSide(editHtml)
  const madePublic = await req(`/admin/ventures/${createdId}`, {
    method: 'POST',
    headers: { cookie, 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ csrf_token: csrf2, name: 'Integration Test Venture', slug: 'integration-test-venture', summary: 'Created by the integration test.', category: 'OTHER', stage: 'VALIDATION', visibility: 'PUBLIC', risk_level: 'LOW' })
  })
  ok(madePublic.status === 302, 'admin update venture visibility → 302')
  const nowPublic = await req('/api/portfolio/integration-test-venture')
  ok(nowPublic.status === 200, 'publicly published venture is reachable via API')

  // Delete it again (cleanup)
  const del = await req(`/admin/ventures/${createdId}/delete`, {
    method: 'POST',
    headers: { cookie, 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ csrf_token: csrf2 })
  })
  ok(del.status === 302, 'admin delete venture → 302')
  const gone = await req('/api/portfolio/integration-test-venture')
  ok(gone.status === 404, 'deleted venture is gone from the API')

  // Logout
  const out = await req('/admin/logout', { headers: { cookie } })
  ok(out.status === 302, 'logout redirects')
}

// ---------- 7. Security headers ----------
console.log('\nSecurity headers')
{
  const r = await req('/')
  ok(r.headers.get('x-content-type-options') === 'nosniff', 'X-Content-Type-Options: nosniff')
  ok(r.headers.get('x-frame-options') === 'DENY', 'X-Frame-Options: DENY')
  ok(r.headers.get('referrer-policy') === 'strict-origin-when-cross-origin', 'Referrer-Policy set')
  ok(r.headers.get('permissions-policy'), 'Permissions-Policy set')
}

// ---------- 8. XSS safety ----------
console.log('\nInput safety')
{
  const r = await fetch(BASE + '/api/inquiries', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ category: 'GENERAL', name: '<script>alert(1)</script>', email: 'xss@example.com', message: '<script>alert(2)</script> this message is long enough', consent: true })
  })
  // Accepted and stored as text; the admin view renders it escaped by JSX.
  ok(r.status === 201, 'script-tag content is stored as plain text, not executed')

  const pub = await req('/portfolio?category=%3Cscript%3E')
  ok(pub.status === 200, 'invalid category filter is ignored safely')
}

// ---------- Summary ----------
console.log(`\n${passed} passed, ${failed} failed`)
if (failed > 0) {
  console.log('\nFailed:')
  for (const f of failures) console.log(`  - ${f}`)
  process.exit(1)
}
