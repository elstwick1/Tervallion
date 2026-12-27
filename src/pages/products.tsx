import { Doc, StageBadge, EmptyState } from '../components/ui'
import type { Product } from '../lib/types'

export function ProductsPage({ products }: { products: Product[] }) {
  return (
    <Doc
      title="Products"
      description="Products built within Tervallion — each with an honest status label. Nothing is marked LIVE until it is genuinely live."
      path="/products"
    >
      <section class="section-tight">
        <div class="container">
          <span class="eyebrow">Products</span>
          <h1>Products from the venture house.</h1>
          <p class="lede">
            Each product carries the same stage label as its venture. A product marked LIVE is
            genuinely live and verified; everything else is honestly labelled.
          </p>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          {products.length === 0 ? (
            <EmptyState title="No public products yet">
              No product has been approved for public listing. Check back, or{' '}
              <a href="/contact">contact us</a> about what is in the pipeline.
            </EmptyState>
          ) : (
            <div class="grid grid-2">
              {products.map((p) => (
                <a class="card" href={`/products/${p.slug}`}>
                  <div class="badge-row">
                    <span class="badge">PRODUCT</span>
                    <StageBadge stage={p.status} />
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <div class="card-foot">
                    <span class="mono">{p.status}</span>
                    <span class="link-arrow">View product</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section class="section section-ivory">
        <div class="container container-narrow">
          <span class="eyebrow">A note on honesty</span>
          <h2>No mockups pretending to be products.</h2>
          <p>
            We do not show invented screenshots, invented feature lists, or invented pricing. If a
            product is still in RESEARCH or BUILD, this page will say so — and it will not offer
            something that does not exist yet.
          </p>
          <a class="link-arrow" href="/legal/status">Read the portfolio status disclosures</a>
        </div>
      </section>
    </Doc>
  )
}

export function ProductDetailPage({ product }: { product: Product }) {
  const has = (x: string | null | undefined) => Boolean(x && x.trim().length)
  let faq: { q: string; a: string }[] = []
  if (product.faq) {
    try {
      const parsed = JSON.parse(product.faq)
      if (Array.isArray(parsed)) faq = parsed.filter((x) => x && x.q && x.a)
    } catch { /* leave empty */ }
  }
  return (
    <Doc title={product.name} description={product.summary} path={`/products/${product.slug}`}>
      <section class="section-tight">
        <div class="container">
          <nav class="mono" aria-label="Breadcrumb" style="margin-bottom:1.5rem">
            <a href="/products" style="text-decoration:none">PRODUCTS</a>
            <span aria-hidden="true"> / </span>
            <span>{product.name.toUpperCase()}</span>
          </nav>
          <div class="badge-row" style="margin-bottom:1rem">
            <span class="badge">PRODUCT</span>
            <StageBadge stage={product.status} />
          </div>
          <h1>{product.name}</h1>
          <p class="lede">{product.summary}</p>
          {product.status !== 'LIVE' && (
            <p class="notice" style="margin-top:1.5rem">
              <strong>Status: {product.status}.</strong> This product is not yet live. Do not treat
              this page as an offer to sell.
            </p>
          )}
        </div>
      </section>

      <div class="container"><hr class="rule" /></div>

      <section class="section-tight">
        <div class="container">
          <div class="split">
            <div class="split-aside">
              <span class="eyebrow">Product details</span>
              <h2>What it does.</h2>
            </div>
            <div>
              <dl class="kv">
                {has(product.problem) && (<><dt>Problem</dt><dd>{product.problem}</dd></>)}
                {has(product.solution) && (<><dt>Solution</dt><dd>{product.solution}</dd></>)}
                {has(product.benefits) && (<><dt>Benefits</dt><dd>{product.benefits}</dd></>)}
                {has(product.features) && (<><dt>Features</dt><dd>{product.features}</dd></>)}
                {has(product.audience) && (<><dt>Audience</dt><dd>{product.audience}</dd></>)}
                {has(product.use_cases) && (<><dt>Use cases</dt><dd>{product.use_cases}</dd></>)}
                {has(product.pricing_note) && (<><dt>Pricing</dt><dd>{product.pricing_note}</dd></>)}
                {has(product.access_link) && (
                  <><dt>Access</dt><dd><a href={product.access_link!} rel="noopener noreferrer nofollow" target="_blank">Open link</a></dd></>
                )}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {faq.length > 0 && (
        <section class="section section-ivory">
          <div class="container container-narrow">
            <span class="eyebrow">FAQ</span>
            <h2>Questions</h2>
            {faq.map((f) => (
              <details style="border-bottom:1px solid var(--line);padding:0.9rem 0">
                <summary style="cursor:pointer;font-weight:600">{f.q}</summary>
                <p style="margin-top:0.6rem">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section class="section section-ink">
        <div class="container">
          <span class="eyebrow">Get in touch</span>
          <h2>Questions about {product.name}?</h2>
          <p class="lede">Ask about availability, access, or how it fits your use case.</p>
          <a class="btn btn-copper" href={`/contact?category=PRODUCT&subject=${encodeURIComponent(product.name)}`}>Ask about this product</a>
        </div>
      </section>
    </Doc>
  )
}
