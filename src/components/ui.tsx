import type { Child } from 'hono/jsx'

/** Shared UI primitives. One implementation per component — nothing duplicated per page. */

export const SITE = {
  name: 'Tervallion',
  tagline: 'Build What Lasts.',
  description:
    'Tervallion is a venture house. We develop ventures, intellectual assets, and digital products into durable businesses and useful experiences.',
  origin: 'https://tervallion.pages.dev'
}

export function badgeClass(prefix: string, value: string): string {
  return `badge badge-${prefix}-${String(value || '').toLowerCase()}`
}

export function StageBadge({ stage }: { stage: string }) {
  return <span class={badgeClass('stage', stage)} title={`Stage: ${stage}`}>{stage}</span>
}

export function CategoryBadge({ category }: { category: string }) {
  return <span class="badge badge-cat">{category}</span>
}

export function VisibilityBadge({ visibility }: { visibility: string }) {
  return <span class={`badge ${visibility === 'PUBLIC' ? 'badge-stage-live' : 'badge-stage-archived'}`}>{visibility}</span>
}

export function Badge({ children, tone = '' }: { children: Child; tone?: string }) {
  return <span class={`badge ${tone}`}>{children}</span>
}

export function EmptyState({ title, children }: { title: string; children?: Child }) {
  return (
    <div class="empty">
      <strong>{title}</strong>
      {children}
    </div>
  )
}

export function Section({
  id,
  eyebrow,
  title,
  lede,
  tone = 'paper',
  children
}: {
  id?: string
  eyebrow?: string
  title?: string
  lede?: string
  tone?: 'paper' | 'ink' | 'ivory'
  children?: Child
}) {
  const cls = tone === 'ink' ? 'section section-ink' : tone === 'ivory' ? 'section section-ivory' : 'section'
  return (
    <section id={id} class={cls}>
      <div class="container">
        {(eyebrow || title || lede) && (
          <header style="max-width:64ch;margin-bottom:2rem">
            {eyebrow && <span class="eyebrow">{eyebrow}</span>}
            {title && <h2>{title}</h2>}
            {lede && <p class="lede">{lede}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}

/** The document shell: <head> with SEO tags + header + main + footer. */
export function Doc({
  title,
  description,
  path = '/',
  noindex = false,
  children,
  bodyClass = ''
}: {
  title: string
  description?: string
  path?: string
  noindex?: boolean
  children: Child
  bodyClass?: string
}) {
  const fullTitle = title === SITE.name ? `${SITE.name} — ${SITE.tagline}` : `${title} · ${SITE.name}`
  const desc = description || SITE.description
  const canonical = `${SITE.origin}${path}`
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{fullTitle}</title>
        <meta name="description" content={desc} />
        {noindex ? <meta name="robots" content="noindex, nofollow" /> : <link rel="canonical" href={canonical} />}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE.name} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={desc} />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="theme-color" content="#101820" />
        <link rel="icon" href="/static/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
        />
        <link rel="stylesheet" href="/static/styles.css" />
      </head>
      <body class={bodyClass}>
        <a class="skip-link" href="#main">Skip to content</a>
        <SiteHeader path={path} />
        <main id="main">{children}</main>
        <SiteFooter />
        <script src="/static/app.js" defer></script>
      </body>
    </html>
  )
}

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/approach', label: 'Approach' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/products', label: 'Products' },
  { href: '/contact', label: 'Contact' }
]

export function SiteHeader({ path }: { path: string }) {
  return (
    <header class="site-header">
      <div class="container inner">
        <a class="wordmark" href="/" aria-label="Tervallion home">
          <span class="mark" aria-hidden="true"></span>
          Tervallion
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" data-nav-toggle>
          Menu
        </button>
        <nav class="nav" id="primary-nav" aria-label="Primary">
          {NAV.map((item) => {
            const active = item.href === '/' ? path === '/' : path.startsWith(item.href)
            return (
              <a href={item.href} aria-current={active ? 'page' : undefined}>{item.label}</a>
            )
          })}
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a class="wordmark" href="/" style="color:var(--ivory)">
              <span class="mark" aria-hidden="true"></span>
              Tervallion
            </a>
            <p class="small" style="margin-top:1rem;max-width:34ch">
              A venture house building ventures, intellectual assets, and digital products.
              Build what lasts.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><a href="/approach">Approach</a></li>
              <li><a href="/portfolio">Portfolio</a></li>
              <li><a href="/products">Products</a></li>
              <li><a href="/method">Method</a></li>
            </ul>
          </div>
          <div>
            <h4>Connect</h4>
            <ul>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/contact?category=PARTNERSHIP">Partnership</a></li>
              <li><a href="/contact?category=LICENSING">Licensing</a></li>
              <li><a href="/contact?category=COLLABORATION">Collaboration</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><a href="/legal/privacy">Privacy Policy</a></li>
              <li><a href="/legal/terms">Terms of Use</a></li>
              <li><a href="/legal/status">Portfolio Status Disclosures</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© {new Date().getFullYear()} Tervallion. All rights reserved.</span>
          <span>Stage labels are honest declarations — LIVE means verified and live.</span>
        </div>
      </div>
    </footer>
  )
}
