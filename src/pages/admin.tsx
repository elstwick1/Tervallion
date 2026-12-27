import type { Child } from 'hono/jsx'
import {
  CATEGORIES, STAGES, VISIBILITIES, RISK_LEVELS, OWNERSHIP_STATUSES, DISCLOSURE_LEVELS,
  MILESTONE_STATUSES, PRIORITIES, EVIDENCE_TYPES, EVIDENCE_CLASSES, INQUIRY_STATUSES
} from '../lib/types'
import type { Venture, Product, IpAsset, Milestone, Evidence, Inquiry } from '../lib/types'

/** Admin shell — founder-only. No public nav; noindex. */

const ADMIN_NAV = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/ventures', label: 'Ventures' },
  { href: '/admin/products', label: 'Products' },
  { href: '/admin/ip', label: 'IP Registry' },
  { href: '/admin/milestones', label: 'Milestones' },
  { href: '/admin/evidence', label: 'Evidence' },
  { href: '/admin/inquiries', label: 'Inquiries' }
]

export function AdminShell({ title, active, csrf, children }: { title: string; active: string; csrf: string; children: Child }) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title} · Tervallion Admin</title>
        <meta name="robots" content="noindex, nofollow" />
        <link rel="icon" href="/static/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" />
        <link rel="stylesheet" href="/static/styles.css" />
      </head>
      <body>
        <div class="admin-shell">
          <aside class="admin-side">
            <a class="wordmark" href="/admin"><span class="mark" aria-hidden="true"></span>Tervallion</a>
            <p class="mono" style="color:#7f8f9c;margin-bottom:1rem">FOUNDER OS</p>
            <nav aria-label="Admin navigation">
              {ADMIN_NAV.map((n) => (
                <a href={n.href} aria-current={active === n.href ? 'page' : undefined}>{n.label}</a>
              ))}
            </nav>
            <div class="side-group">Site</div>
            <nav>
              <a href="/" target="_blank" rel="noopener">View public site ↗</a>
              <a href="/admin/logout">Sign out</a>
            </nav>
            <input type="hidden" name="csrf_token" value={csrf} />
          </aside>
          <main class="admin-main">{children}</main>
        </div>
        <script src="/static/app.js" defer></script>
      </body>
    </html>
  )
}

export function AdminLogin({ error = '', disabled = false }: { error?: string; disabled?: boolean }) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Founder sign in · Tervallion</title>
        <meta name="robots" content="noindex, nofollow" />
        <link rel="stylesheet" href="/static/styles.css" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" />
      </head>
      <body style="background:var(--ink);min-height:100vh;display:flex;align-items:center;justify-content:center;padding:1.5rem">
        <div style="max-width:420px;width:100%;background:var(--paper);padding:2.25rem;border-radius:2px">
          <a class="wordmark" href="/"><span class="mark" aria-hidden="true"></span>Tervallion</a>
          <span class="eyebrow" style="margin-top:1.5rem">Founder access</span>
          <h1 style="font-size:1.8rem">Sign in</h1>
          {disabled ? (
            <div class="alert alert-info">
              <strong>Admin access is not configured.</strong> Set the <code>ADMIN_PASSWORD</code> and{' '}
              <code>SESSION_SECRET</code> secrets (local: <code>.dev.vars</code>; production:{' '}
              <code>wrangler pages secret put</code>) to enable the founder sign-in. Access stays
              closed until then.
            </div>
          ) : (
            <form class="form" method="post" action="/admin/login" style="max-width:none">
              {error && <div class="alert alert-error" role="alert">{error}</div>}
              <div class="form-row">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" required autocomplete="current-password" />
              </div>
              <div class="form-actions">
                <button class="btn" type="submit">Sign in</button>
              </div>
              <p class="small muted" style="margin:0">
                Founder-only. Sessions are signed and expire after 8 hours.
              </p>
            </form>
          )}
          <p class="small" style="margin-top:1.5rem"><a href="/">← Back to the public site</a></p>
        </div>
      </body>
    </html>
  )
}

function Csrf({ csrf }: { csrf: string }) {
  return <input type="hidden" name="csrf_token" value={csrf} />
}

function Field({ label, name, value, type = 'text', hint, required }: { label: string; name: string; value?: string | null; type?: string; hint?: string; required?: boolean }) {
  return (
    <div class="form-row">
      <label for={`f-${name}`}>{label}{required ? ' *' : ''}</label>
      <input type={type} id={`f-${name}`} name={name} value={value ?? ''} required={required} />
      {hint && <span class="hint">{hint}</span>}
    </div>
  )
}

function Area({ label, name, value, hint }: { label: string; name: string; value?: string | null; hint?: string }) {
  return (
    <div class="form-row">
      <label for={`f-${name}`}>{label}</label>
      <textarea id={`f-${name}`} name={name}>{value ?? ''}</textarea>
      {hint && <span class="hint">{hint}</span>}
    </div>
  )
}

function Sel({ label, name, value, options }: { label: string; name: string; value?: string | null; options: readonly string[] }) {
  return (
    <div class="form-row">
      <label for={`f-${name}`}>{label}</label>
      <select id={`f-${name}`} name={name}>
        {options.map((o) => <option value={o} selected={(value || '') === o}>{o}</option>)}
      </select>
    </div>
  )
}

// ============ Dashboard ============

export function AdminDashboard({ stats, ventures, milestones, ip, audit, inquiries, csrf, notice }: {
  stats: Awaited<ReturnType<typeof import('../lib/db').portfolioStats>>
  ventures: Venture[]
  milestones: Milestone[]
  ip: IpAsset[]
  audit: { id: number; actor: string; action: string; entity_type: string | null; entity_id: number | null; detail: string | null; created_at: string }[]
  inquiries: Inquiry[]
  csrf: string
  notice?: string
}) {
  const sum = (rows: { n: number }[]) => rows.reduce((a, r) => a + Number(r.n), 0)
  const totalVentures = sum(stats.stages)
  const publicVentures = Number(stats.vis.find((v) => v.visibility === 'PUBLIC')?.n ?? 0)
  const privateVentures = Number(stats.vis.find((v) => v.visibility === 'PRIVATE')?.n ?? 0)
  const activeStages = new Set(['VALIDATION', 'BUILD', 'BETA', 'LIVE'])
  const activeVentures = ventures.filter((v) => activeStages.has(v.stage) && !v.archived).length
  const blockedMilestones = milestones.filter((m) => m.status === 'BLOCKED')
  const openMilestones = milestones.filter((m) => m.status === 'OPEN' || m.status === 'IN_PROGRESS')
  const newInquiries = Number(stats.inq.find((i) => i.status === 'NEW')?.n ?? 0)
  const ipNeedsReview = ip.filter((a) => a.ownership_status === 'UNVERIFIED' || a.ownership_status === 'OWNERSHIP_REVIEW' || a.ownership_status === 'BLOCKED')
  const maxStage = Math.max(1, ...stats.stages.map((s) => Number(s.n)))

  return (
    <AdminShell title="Dashboard" active="/admin" csrf={csrf}>
      <div class="admin-top">
        <div>
          <span class="eyebrow">Portfolio overview</span>
          <h1>Founder dashboard</h1>
        </div>
        <a class="btn btn-sm" href="/admin/ventures/new">+ New venture</a>
      </div>
      {notice && <div class="alert alert-info" style="margin-bottom:1.5rem">{notice}</div>}

      <div class="stat-grid">
        <div class="stat"><span class="n">{totalVentures}</span><span class="l">Total ventures</span></div>
        <div class="stat"><span class="n">{publicVentures}</span><span class="l">Public records</span></div>
        <div class="stat"><span class="n">{activeVentures}</span><span class="l">Active (not archived)</span></div>
        <div class="stat"><span class="n">{newInquiries}</span><span class="l">New inquiries</span></div>
      </div>

      <div class="panel" style="margin-top:1.5rem">
        <h2>Stage distribution</h2>
        {totalVentures === 0 ? (
          <div class="empty"><strong>No venture records</strong>Create the first venture to see the distribution.</div>
        ) : (
          stats.stages.map((s) => (
            <div class="bar-row">
              <span class="mono">{s.stage}</span>
              <span class="bar-track"><span class="bar-fill" style={`width:${Math.round((Number(s.n) / maxStage) * 100)}%`}></span></span>
              <span>{s.n}</span>
            </div>
          ))
        )}
        <p class="small muted" style="margin-top:1rem">Counts come from stored venture records only — nothing is estimated.</p>
      </div>

      <div class="grid grid-2" style="margin-top:1.5rem">
        <div class="panel">
          <h2>Next milestones</h2>
          {openMilestones.length === 0 ? (
            <div class="empty"><strong>No open milestones</strong>Add one from the Milestones page.</div>
          ) : (
            <div class="table-scroll">
              <table class="data">
                <thead><tr><th>Milestone</th><th>Venture</th><th>Status</th><th>Target</th></tr></thead>
                <tbody>
                  {openMilestones.slice(0, 6).map((m) => (
                    <tr>
                      <td>{m.title}</td>
                      <td>{ventures.find((v) => v.id === m.venture_id)?.name ?? '—'}</td>
                      <td><span class="badge">{m.status}</span></td>
                      <td class="mono">{m.target_date ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div class="panel">
          <h2>Blockers &amp; risks</h2>
          {blockedMilestones.length === 0 && ipNeedsReview.length === 0 ? (
            <div class="empty"><strong>Nothing flagged</strong>No blocked milestones and no IP assets awaiting review.</div>
          ) : (
            <>
              {blockedMilestones.map((m) => (
                <p class="small" style="margin-bottom:0.6rem">
                  <span class="badge badge-err">BLOCKED</span> {m.title}{m.blocker ? ` — ${m.blocker}` : ''}
                </p>
              ))}
              {ipNeedsReview.map((a) => (
                <p class="small" style="margin-bottom:0.6rem">
                  <span class="badge">{a.ownership_status}</span> {a.title}
                </p>
              ))}
            </>
          )}
        </div>

        <div class="panel">
          <h2>Recently updated</h2>
          {ventures.length === 0 ? <div class="empty">Nothing yet.</div> : (
            <div class="table-scroll">
              <table class="data">
                <thead><tr><th>Venture</th><th>Stage</th><th>Visibility</th><th>Updated</th></tr></thead>
                <tbody>
                  {ventures.slice(0, 6).map((v) => (
                    <tr>
                      <td><a href={`/admin/ventures/${v.id}`}>{v.name}</a></td>
                      <td><span class="badge">{v.stage}</span></td>
                      <td><span class="badge">{v.visibility}</span></td>
                      <td class="mono">{v.updated_at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div class="panel">
          <h2>IP documentation status</h2>
          {ip.length === 0 ? <div class="empty">No IP assets recorded.</div> : (
            <table class="data">
              <thead><tr><th>Status</th><th>Count</th></tr></thead>
              <tbody>
                {stats.ip.map((s) => (
                  <tr><td><span class="badge">{s.ownership_status}</span></td><td>{s.n}</td></tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div class="panel">
          <h2>Recent inquiries</h2>
          {inquiries.length === 0 ? <div class="empty">No inquiries yet.</div> : (
            <div class="table-scroll">
              <table class="data">
                <thead><tr><th>From</th><th>Category</th><th>Status</th></tr></thead>
                <tbody>
                  {inquiries.slice(0, 5).map((i) => (
                    <tr>
                      <td>{i.name || i.email}</td>
                      <td class="mono">{i.category}</td>
                      <td><span class="badge">{i.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div class="panel">
          <h2>Audit trail</h2>
          {audit.length === 0 ? <div class="empty">No events yet.</div> : (
            <table class="data">
              <thead><tr><th>When</th><th>Action</th><th>Entity</th></tr></thead>
              <tbody>
                {audit.slice(0, 8).map((a) => (
                  <tr>
                    <td class="mono">{a.created_at}</td>
                    <td>{a.action}</td>
                    <td>{a.entity_type} {a.entity_id ?? ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminShell>
  )
}

// ============ Ventures ============

export function AdminVentures({ ventures, csrf, notice }: { ventures: Venture[]; csrf: string; notice?: string }) {
  return (
    <AdminShell title="Ventures" active="/admin/ventures" csrf={csrf}>
      <div class="admin-top">
        <div><span class="eyebrow">Registry</span><h1>Ventures</h1></div>
        <a class="btn btn-sm" href="/admin/ventures/new">+ New venture</a>
      </div>
      {notice && <div class="alert alert-info" style="margin-bottom:1.5rem">{notice}</div>}
      {ventures.length === 0 ? (
        <div class="empty"><strong>No ventures yet</strong>Create the first venture record.</div>
      ) : (
        <div class="panel table-scroll">
          <table class="data">
            <thead>
              <tr><th>Name</th><th>Category</th><th>Stage</th><th>Visibility</th><th>Risk</th><th>Updated</th><th></th></tr>
            </thead>
            <tbody>
              {ventures.map((v) => (
                <tr>
                  <td><a href={`/admin/ventures/${v.id}`}>{v.name}</a>{v.archived ? <span class="badge" style="margin-left:0.4rem">ARCHIVED</span> : null}</td>
                  <td class="mono">{v.category}</td>
                  <td><span class={`badge badge-stage-${v.stage.toLowerCase()}`}>{v.stage}</span></td>
                  <td><span class="badge">{v.visibility}</span></td>
                  <td class="mono">{v.risk_level}</td>
                  <td class="mono">{v.updated_at}</td>
                  <td><a class="link-arrow" href={`/admin/ventures/${v.id}/edit`}>Edit</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  )
}

export function AdminVentureForm({ venture, csrf, error }: { venture?: Venture | null; csrf: string; error?: string }) {
  const v = venture
  const action = v ? `/admin/ventures/${v.id}` : '/admin/ventures'
  return (
    <AdminShell title={v ? `Edit ${v.name}` : 'New venture'} active="/admin/ventures" csrf={csrf}>
      <div class="admin-top">
        <div><span class="eyebrow">Venture registry</span><h1>{v ? `Edit: ${v.name}` : 'New venture'}</h1></div>
        <a class="btn btn-ghost btn-sm" href="/admin/ventures">← Back</a>
      </div>
      {error && <div class="alert alert-error" style="margin-bottom:1.5rem">{error}</div>}
      <form class="form" method="post" action={action} style="max-width:820px">
        <Csrf csrf={csrf} />
        <div class="grid grid-2">
          <Field label="Name" name="name" value={v?.name} required />
          <Field label="Slug" name="slug" value={v?.slug} hint="lowercase-with-dashes" />
          <Sel label="Category" name="category" value={v?.category} options={CATEGORIES} />
          <Sel label="Stage" name="stage" value={v?.stage} options={STAGES} />
          <Sel label="Visibility" name="visibility" value={v?.visibility} options={VISIBILITIES} />
          <Sel label="Risk level" name="risk_level" value={v?.risk_level} options={RISK_LEVELS} />
          <Field label="Owner" name="owner" value={v?.owner} />
          <Field label="External link" name="external_link" value={v?.external_link} type="url" />
        </div>
        <Area label="Summary" name="summary" value={v?.summary} hint="One or two sentences for the public card." />
        <Area label="Problem statement" name="problem" value={v?.problem} />
        <Area label="Target audience" name="target_audience" value={v?.target_audience} />
        <Area label="Value proposition" name="value_proposition" value={v?.value_proposition} />
        <Area label="Offer" name="offer" value={v?.offer} />
        <Area label="Business model" name="business_model" value={v?.business_model} />
        <Area label="Current milestone" name="current_milestone" value={v?.current_milestone} />
        <Area label="Next action" name="next_action" value={v?.next_action} />
        <Area label="Main blocker" name="main_blocker" value={v?.main_blocker} />
        <Area label="Public disclaimer" name="disclaimer" value={v?.disclaimer} hint="Shown on the public venture page." />
        <div class="checkbox-row">
          <input type="checkbox" id="f-archived" name="archived" value="1" checked={Boolean(v?.archived)} />
          <label for="f-archived">Archived (hidden from the public portfolio, kept for the record)</label>
        </div>
        <div class="form-actions">
          <button class="btn" type="submit">{v ? 'Save changes' : 'Create venture'}</button>
          <a class="btn btn-ghost" href="/admin/ventures">Cancel</a>
        </div>
      </form>
      {v && (
        <form method="post" action={`/admin/ventures/${v.id}/delete`} style="margin-top:2rem">
          <Csrf csrf={csrf} />
          <button class="btn btn-danger btn-sm" type="submit">Delete venture</button>
        </form>
      )}
    </AdminShell>
  )
}

// ============ Products ============

export function AdminProducts({ products, csrf }: { products: Product[]; csrf: string }) {
  return (
    <AdminShell title="Products" active="/admin/products" csrf={csrf}>
      <div class="admin-top">
        <div><span class="eyebrow">Registry</span><h1>Products</h1></div>
        <a class="btn btn-sm" href="/admin/products/new">+ New product</a>
      </div>
      {products.length === 0 ? (
        <div class="empty"><strong>No products yet</strong>Create the first product record.</div>
      ) : (
        <div class="panel table-scroll">
          <table class="data">
            <thead><tr><th>Name</th><th>Slug</th><th>Status</th><th>Visibility</th><th></th></tr></thead>
            <tbody>
              {products.map((p) => (
                <tr>
                  <td><a href={`/admin/products/${p.id}/edit`}>{p.name}</a></td>
                  <td class="mono">{p.slug}</td>
                  <td><span class={`badge badge-stage-${p.status.toLowerCase()}`}>{p.status}</span></td>
                  <td><span class="badge">{p.visibility}</span></td>
                  <td><a class="link-arrow" href={`/admin/products/${p.id}/edit`}>Edit</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  )
}

export function AdminProductForm({ product, ventures, csrf, error }: { product?: Product | null; ventures: Venture[]; csrf: string; error?: string }) {
  const p = product
  const action = p ? `/admin/products/${p.id}` : '/admin/products'
  return (
    <AdminShell title={p ? `Edit ${p.name}` : 'New product'} active="/admin/products" csrf={csrf}>
      <div class="admin-top">
        <div><span class="eyebrow">Product registry</span><h1>{p ? `Edit: ${p.name}` : 'New product'}</h1></div>
        <a class="btn btn-ghost btn-sm" href="/admin/products">← Back</a>
      </div>
      {error && <div class="alert alert-error" style="margin-bottom:1.5rem">{error}</div>}
      <form class="form" method="post" action={action} style="max-width:820px">
        <Csrf csrf={csrf} />
        <div class="grid grid-2">
          <Field label="Name" name="name" value={p?.name} required />
          <Field label="Slug" name="slug" value={p?.slug} hint="lowercase-with-dashes" />
          <Sel label="Status" name="status" value={p?.status} options={STAGES} />
          <Sel label="Visibility" name="visibility" value={p?.visibility} options={VISIBILITIES} />
        </div>
        <div class="form-row">
          <label for="f-venture_id">Related venture</label>
          <select id="f-venture_id" name="venture_id">
            <option value="">— none —</option>
            {ventures.map((v) => <option value={String(v.id)} selected={p?.venture_id === v.id}>{v.name}</option>)}
          </select>
        </div>
        <Area label="Summary" name="summary" value={p?.summary} />
        <Area label="Problem" name="problem" value={p?.problem} />
        <Area label="Solution" name="solution" value={p?.solution} />
        <Area label="Benefits" name="benefits" value={p?.benefits} />
        <Area label="Features" name="features" value={p?.features} />
        <Area label="Audience" name="audience" value={p?.audience} />
        <Area label="Use cases" name="use_cases" value={p?.use_cases} />
        <Field label="Access link" name="access_link" value={p?.access_link} type="url" />
        <Field label="Pricing note" name="pricing_note" value={p?.pricing_note} hint="Only state pricing that is approved." />
        <Area label="FAQ (JSON)" name="faq" value={p?.faq} hint='[{"q":"...","a":"..."}] — optional' />
        <div class="form-actions">
          <button class="btn" type="submit">{p ? 'Save changes' : 'Create product'}</button>
          <a class="btn btn-ghost" href="/admin/products">Cancel</a>
        </div>
      </form>
      {p && (
        <form method="post" action={`/admin/products/${p.id}/delete`} style="margin-top:2rem">
          <Csrf csrf={csrf} />
          <button class="btn btn-danger btn-sm" type="submit">Delete product</button>
        </form>
      )}
    </AdminShell>
  )
}

// ============ IP Registry ============

export function AdminIp({ assets, ventures, csrf }: { assets: IpAsset[]; ventures: Venture[]; csrf: string }) {
  const vname = (id: number | null) => ventures.find((v) => v.id === id)?.name ?? '—'
  return (
    <AdminShell title="IP Registry" active="/admin/ip" csrf={csrf}>
      <div class="admin-top">
        <div><span class="eyebrow">Registry</span><h1>IP assets</h1></div>
        <a class="btn btn-sm" href="/admin/ip/new">+ New IP asset</a>
      </div>
      <p class="small muted">Recording an asset is not a legal protection claim. Ownership status is explicit; REGISTERED means a registration was completed.</p>
      {assets.length === 0 ? (
        <div class="empty"><strong>No IP assets</strong>Record the first asset.</div>
      ) : (
        <div class="panel table-scroll">
          <table class="data">
            <thead><tr><th>Title</th><th>Type</th><th>Venture</th><th>Ownership</th><th>Disclosure</th><th></th></tr></thead>
            <tbody>
              {assets.map((a) => (
                <tr>
                  <td><a href={`/admin/ip/${a.id}/edit`}>{a.title}</a></td>
                  <td class="mono">{a.asset_type}</td>
                  <td>{vname(a.venture_id)}</td>
                  <td><span class="badge">{a.ownership_status}</span></td>
                  <td><span class="badge">{a.disclosure_level}</span></td>
                  <td><a class="link-arrow" href={`/admin/ip/${a.id}/edit`}>Edit</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  )
}

export function AdminIpForm({ asset, ventures, csrf, error }: { asset?: IpAsset | null; ventures: Venture[]; csrf: string; error?: string }) {
  const a = asset
  const action = a ? `/admin/ip/${a.id}` : '/admin/ip'
  return (
    <AdminShell title={a ? `Edit ${a.title}` : 'New IP asset'} active="/admin/ip" csrf={csrf}>
      <div class="admin-top">
        <div><span class="eyebrow">IP registry</span><h1>{a ? `Edit: ${a.title}` : 'New IP asset'}</h1></div>
        <a class="btn btn-ghost btn-sm" href="/admin/ip">← Back</a>
      </div>
      {error && <div class="alert alert-error" style="margin-bottom:1.5rem">{error}</div>}
      <form class="form" method="post" action={action} style="max-width:820px">
        <Csrf csrf={csrf} />
        <div class="grid grid-2">
          <Field label="Title" name="title" value={a?.title} required />
          <Field label="Asset type" name="asset_type" value={a?.asset_type} hint="BRAND, SOFTWARE, CONTENT, OTHER" />
          <Sel label="Ownership status" name="ownership_status" value={a?.ownership_status} options={OWNERSHIP_STATUSES} />
          <Sel label="Disclosure level" name="disclosure_level" value={a?.disclosure_level} options={DISCLOSURE_LEVELS} />
          <Field label="Creator / contributor" name="creator" value={a?.creator} />
          <Field label="Review date" name="review_date" value={a?.review_date} type="date" />
        </div>
        <div class="form-row">
          <label for="f-venture_id">Related venture</label>
          <select id="f-venture_id" name="venture_id">
            <option value="">— none —</option>
            {ventures.map((v) => <option value={String(v.id)} selected={a?.venture_id === v.id}>{v.name}</option>)}
          </select>
        </div>
        <Field label="Rights status" name="rights_status" value={a?.rights_status} />
        <Field label="Source / provenance" name="source" value={a?.source} />
        <Field label="License status" name="license_status" value={a?.license_status} />
        <Field label="Registration status" name="registration_status" value={a?.registration_status} hint="NOT_REGISTERED, PENDING, REGISTERED" />
        <Field label="Documentation reference" name="documentation_ref" value={a?.documentation_ref} />
        <Area label="Notes" name="notes" value={a?.notes} />
        <div class="form-actions">
          <button class="btn" type="submit">{a ? 'Save changes' : 'Create IP asset'}</button>
          <a class="btn btn-ghost" href="/admin/ip">Cancel</a>
        </div>
      </form>
      {a && (
        <form method="post" action={`/admin/ip/${a.id}/delete`} style="margin-top:2rem">
          <Csrf csrf={csrf} />
          <button class="btn btn-danger btn-sm" type="submit">Delete IP asset</button>
        </form>
      )}
    </AdminShell>
  )
}

// ============ Milestones ============

export function AdminMilestones({ milestones, ventures, csrf }: { milestones: Milestone[]; ventures: Venture[]; csrf: string }) {
  const vname = (id: number) => ventures.find((v) => v.id === id)?.name ?? '—'
  return (
    <AdminShell title="Milestones" active="/admin/milestones" csrf={csrf}>
      <div class="admin-top">
        <div><span class="eyebrow">Tracking</span><h1>Milestones</h1></div>
        <a class="btn btn-sm" href="/admin/milestones/new">+ New milestone</a>
      </div>
      {milestones.length === 0 ? (
        <div class="empty"><strong>No milestones</strong>Add the first milestone.</div>
      ) : (
        <div class="panel table-scroll">
          <table class="data">
            <thead><tr><th>Title</th><th>Venture</th><th>Priority</th><th>Status</th><th>Target</th><th></th></tr></thead>
            <tbody>
              {milestones.map((m) => (
                <tr>
                  <td><a href={`/admin/milestones/${m.id}/edit`}>{m.title}</a></td>
                  <td>{vname(m.venture_id)}</td>
                  <td class="mono">{m.priority}</td>
                  <td><span class="badge">{m.status}</span></td>
                  <td class="mono">{m.target_date ?? '—'}</td>
                  <td><a class="link-arrow" href={`/admin/milestones/${m.id}/edit`}>Edit</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  )
}

export function AdminMilestoneForm({ milestone, ventures, csrf, error }: { milestone?: Milestone | null; ventures: Venture[]; csrf: string; error?: string }) {
  const m = milestone
  const action = m ? `/admin/milestones/${m.id}` : '/admin/milestones'
  return (
    <AdminShell title={m ? `Edit ${m.title}` : 'New milestone'} active="/admin/milestones" csrf={csrf}>
      <div class="admin-top">
        <div><span class="eyebrow">Milestone tracking</span><h1>{m ? `Edit: ${m.title}` : 'New milestone'}</h1></div>
        <a class="btn btn-ghost btn-sm" href="/admin/milestones">← Back</a>
      </div>
      {error && <div class="alert alert-error" style="margin-bottom:1.5rem">{error}</div>}
      <form class="form" method="post" action={action} style="max-width:820px">
        <Csrf csrf={csrf} />
        <div class="form-row">
          <label for="f-venture_id">Venture *</label>
          <select id="f-venture_id" name="venture_id" required>
            <option value="">— choose —</option>
            {ventures.map((v) => <option value={String(v.id)} selected={m?.venture_id === v.id}>{v.name}</option>)}
          </select>
        </div>
        <Field label="Title" name="title" value={m?.title} required />
        <div class="grid grid-2">
          <Sel label="Priority" name="priority" value={m?.priority} options={PRIORITIES} />
          <Sel label="Status" name="status" value={m?.status} options={MILESTONE_STATUSES} />
          <Field label="Target date" name="target_date" value={m?.target_date} type="date" />
          <Field label="Owner" name="owner" value={m?.owner} />
        </div>
        <Area label="Completion criteria" name="completion_criteria" value={m?.completion_criteria} />
        <Area label="Blocker" name="blocker" value={m?.blocker} />
        <Area label="Notes" name="notes" value={m?.notes} />
        <div class="form-actions">
          <button class="btn" type="submit">{m ? 'Save changes' : 'Create milestone'}</button>
          <a class="btn btn-ghost" href="/admin/milestones">Cancel</a>
        </div>
      </form>
      {m && (
        <form method="post" action={`/admin/milestones/${m.id}/delete`} style="margin-top:2rem">
          <Csrf csrf={csrf} />
          <button class="btn btn-danger btn-sm" type="submit">Delete milestone</button>
        </form>
      )}
    </AdminShell>
  )
}

// ============ Evidence ============

export function AdminEvidence({ evidence, ventures, csrf }: { evidence: Evidence[]; ventures: Venture[]; csrf: string }) {
  const vname = (id: number | null) => ventures.find((v) => v.id === id)?.name ?? '—'
  return (
    <AdminShell title="Evidence" active="/admin/evidence" csrf={csrf}>
      <div class="admin-top">
        <div><span class="eyebrow">Registry</span><h1>Evidence</h1></div>
        <a class="btn btn-sm" href="/admin/evidence/new">+ New evidence</a>
      </div>
      <p class="small muted">Hypotheses are never presented as facts. Classify every item honestly.</p>
      {evidence.length === 0 ? (
        <div class="empty"><strong>No evidence recorded</strong>Add the first item.</div>
      ) : (
        <div class="panel table-scroll">
          <table class="data">
            <thead><tr><th>Title</th><th>Type</th><th>Venture</th><th>Class</th><th>Added</th><th></th></tr></thead>
            <tbody>
              {evidence.map((e) => (
                <tr>
                  <td>{e.title}</td>
                  <td class="mono">{e.type}</td>
                  <td>{vname(e.venture_id)}</td>
                  <td><span class="badge">{e.classification}</span></td>
                  <td class="mono">{e.created_at}</td>
                  <td>
                    <form method="post" action={`/admin/evidence/${e.id}/delete`} class="inline-form">
                      <Csrf csrf={csrf} />
                      <button class="btn btn-danger btn-sm" type="submit">Delete</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  )
}

export function AdminEvidenceForm({ ventures, csrf, error }: { ventures: Venture[]; csrf: string; error?: string }) {
  return (
    <AdminShell title="New evidence" active="/admin/evidence" csrf={csrf}>
      <div class="admin-top">
        <div><span class="eyebrow">Evidence registry</span><h1>New evidence</h1></div>
        <a class="btn btn-ghost btn-sm" href="/admin/evidence">← Back</a>
      </div>
      {error && <div class="alert alert-error" style="margin-bottom:1.5rem">{error}</div>}
      <form class="form" method="post" action="/admin/evidence" style="max-width:820px">
        <Csrf csrf={csrf} />
        <div class="form-row">
          <label for="f-venture_id">Venture</label>
          <select id="f-venture_id" name="venture_id">
            <option value="">— none —</option>
            {ventures.map((v) => <option value={String(v.id)}>{v.name}</option>)}
          </select>
        </div>
        <Field label="Title" name="title" required />
        <div class="grid grid-2">
          <Sel label="Type" name="type" options={EVIDENCE_TYPES} />
          <Sel label="Classification" name="classification" options={EVIDENCE_CLASSES} />
        </div>
        <Area label="Summary" name="summary" />
        <Field label="Source reference" name="source_ref" />
        <div class="form-actions">
          <button class="btn" type="submit">Create evidence</button>
          <a class="btn btn-ghost" href="/admin/evidence">Cancel</a>
        </div>
      </form>
    </AdminShell>
  )
}

// ============ Inquiries ============

export function AdminInquiries({ inquiries, csrf, notice }: { inquiries: Inquiry[]; csrf: string; notice?: string }) {
  return (
    <AdminShell title="Inquiries" active="/admin/inquiries" csrf={csrf}>
      <div class="admin-top">
        <div><span class="eyebrow">Inbox</span><h1>Inquiries</h1></div>
      </div>
      {notice && <div class="alert alert-info" style="margin-bottom:1.5rem">{notice}</div>}
      <p class="small muted">Submissions are private and never published. Use the status control to track handling.</p>
      {inquiries.length === 0 ? (
        <div class="empty"><strong>No inquiries yet</strong>Submissions from the public contact form will appear here.</div>
      ) : (
        <div class="panel table-scroll">
          <table class="data">
            <thead><tr><th>When</th><th>From</th><th>Category</th><th>Message</th><th>Status</th></tr></thead>
            <tbody>
              {inquiries.map((i) => (
                <tr>
                  <td class="mono">{i.created_at}</td>
                  <td>{i.name || '—'}<br /><span class="small muted">{i.email}</span></td>
                  <td class="mono">{i.category}</td>
                  <td style="max-width:38ch">{i.message}</td>
                  <td>
                    <form method="post" action={`/admin/inquiries/${i.id}/status`} class="inline-form">
                      <Csrf csrf={csrf} />
                      <select name="status">
                        {INQUIRY_STATUSES.map((s) => <option value={s} selected={i.status === s}>{s}</option>)}
                      </select>
                      <button class="btn btn-sm" type="submit">Set</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  )
}
