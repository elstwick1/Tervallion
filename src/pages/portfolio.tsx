import { Doc, StageBadge, CategoryBadge, EmptyState } from '../components/ui'
import type { Venture, Product, IpAsset } from '../lib/types'
import { CATEGORIES } from '../lib/types'

export function PortfolioPage({ ventures, categories, activeCategory }: { ventures: Venture[]; categories: { category: string; n: number }[]; activeCategory?: string }) {
  const total = ventures.length
  return (
    <Doc
      title="Portfolio"
      description="The Tervallion portfolio: ventures, intellectual assets, products, applications, publishing and creative work — each with an honest stage label."
      path="/portfolio"
    >
      <section class="section-tight">
        <div class="container">
          <span class="eyebrow">Portfolio</span>
          <h1>What the venture house is building.</h1>
          <p class="lede">
            Every record carries a category and a stage. Nothing is labelled LIVE until it is
            genuinely live and verified.
          </p>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          <nav class="chips" aria-label="Filter by category" style="margin-bottom:2rem">
            <a class="chip" href="/portfolio" aria-current={!activeCategory ? 'true' : undefined}>All ({total})</a>
            {categories.map((c) => (
              <a class="chip" href={`/portfolio?category=${c.category}`} aria-current={activeCategory === c.category ? 'true' : undefined}>
                {c.category} ({c.n})
              </a>
            ))}
          </nav>

          {ventures.length === 0 ? (
            <EmptyState title="No records in this view">
              {activeCategory
                ? `There are no public records in the ${activeCategory} category yet. Try another category.`
                : 'The portfolio is being prepared. Public records appear here once approved.'}
            </EmptyState>
          ) : (
            <div class="grid grid-2">
              {ventures.map((v) => (
                <a class="card" href={`/portfolio/${v.slug}`}>
                  <div class="badge-row">
                    <CategoryBadge category={v.category} />
                    <StageBadge stage={v.stage} />
                  </div>
                  <h3>{v.name}</h3>
                  <p>{v.summary}</p>
                  <div class="card-foot">
                    <span class="mono">{v.stage}</span>
                    <span class="link-arrow">View record</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section class="section section-ivory">
        <div class="container container-narrow">
          <span class="eyebrow">How to read a record</span>
          <h2>Signals you can trust.</h2>
          <dl class="kv">
            <dt>Stage</dt>
            <dd>IDEA, RESEARCH, VALIDATION, BUILD, BETA, LIVE, PAUSED, ARCHIVED. Only a verified, live product is marked LIVE.</dd>
            <dt>Category</dt>
            <dd>VENTURE, IP, PRODUCT, APPLICATION, PUBLISHING, CREATIVE, EDUCATION, OTHER.</dd>
            <dt>Visibility</dt>
            <dd>Private records never appear here. Only records approved for public disclosure are listed.</dd>
            <dt>Evidence</dt>
            <dd>Claims are classified as FACT, OBSERVATION, HYPOTHESIS, UNVERIFIED, or BLOCKED. A hypothesis is never shown as a fact.</dd>
          </dl>
        </div>
      </section>
    </Doc>
  )
}

export function VentureDetailPage({ venture, relatedProducts, relatedIp }: { venture: Venture; relatedProducts: Product[]; relatedIp: IpAsset[] }) {
  const has = (x: string | null | undefined) => Boolean(x && x.trim().length)
  return (
    <Doc
      title={venture.name}
      description={venture.summary}
      path={`/portfolio/${venture.slug}`}
    >
      <section class="section-tight">
        <div class="container">
          <nav class="mono" aria-label="Breadcrumb" style="margin-bottom:1.5rem">
            <a href="/portfolio" style="text-decoration:none">PORTFOLIO</a>
            <span aria-hidden="true"> / </span>
            <span>{venture.name.toUpperCase()}</span>
          </nav>
          <div class="badge-row" style="margin-bottom:1rem">
            <CategoryBadge category={venture.category} />
            <StageBadge stage={venture.stage} />
            <span class="badge">PUBLIC RECORD</span>
          </div>
          <h1>{venture.name}</h1>
          <p class="lede">{venture.summary}</p>
        </div>
      </section>

      <div class="container"><hr class="rule" /></div>

      <section class="section-tight">
        <div class="container">
          <div class="split">
            <div class="split-aside">
              <span class="eyebrow">Record details</span>
              <h2>What is documented.</h2>
              <p class="small muted">
                Only fields approved for public disclosure are shown. Private notes stay private.
              </p>
            </div>
            <div>
              <dl class="kv">
                {has(venture.problem) && (<><dt>Problem</dt><dd>{venture.problem}</dd></>)}
                {has(venture.target_audience) && (<><dt>Audience</dt><dd>{venture.target_audience}</dd></>)}
                {has(venture.value_proposition) && (<><dt>Value</dt><dd>{venture.value_proposition}</dd></>)}
                {has(venture.offer) && (<><dt>Offer</dt><dd>{venture.offer}</dd></>)}
                {has(venture.business_model) && (<><dt>Model</dt><dd>{venture.business_model}</dd></>)}
                {has(venture.current_milestone) && (<><dt>Current milestone</dt><dd>{venture.current_milestone}</dd></>)}
                <dt>Stage</dt><dd><StageBadge stage={venture.stage} /></dd>
                {has(venture.disclaimer) && (<><dt>Disclaimer</dt><dd>{venture.disclaimer}</dd></>)}
              </dl>

              {has(venture.external_link) && (
                <p style="margin-top:1.5rem">
                  <a class="btn btn-ghost" href={venture.external_link!} rel="noopener noreferrer nofollow" target="_blank">
                    Visit external link
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section class="section section-ivory">
          <div class="container">
            <span class="eyebrow">Related products</span>
            <h2>Products from this venture</h2>
            <div class="grid grid-2" style="margin-top:1.5rem">
              {relatedProducts.map((p) => (
                <a class="card" href={`/products/${p.slug}`}>
                  <div class="badge-row"><StageBadge stage={p.status} /></div>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <div class="card-foot"><span class="mono">PRODUCT</span><span class="link-arrow">View</span></div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedIp.length > 0 && (
        <section class="section">
          <div class="container">
            <span class="eyebrow">Related intellectual assets</span>
            <h2>IP registry entries</h2>
            <p class="small muted">Only the disclosure level of each asset is shown here; full records live in the founder system.</p>
            <div class="table-scroll" style="margin-top:1.5rem">
              <table class="data">
                <thead>
                  <tr><th>Title</th><th>Type</th><th>Ownership status</th><th>Disclosure</th></tr>
                </thead>
                <tbody>
                  {relatedIp.map((a) => (
                    <tr>
                      <td>{a.title}</td>
                      <td>{a.asset_type}</td>
                      <td><span class="badge">{a.ownership_status}</span></td>
                      <td>{a.disclosure_level}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p class="small muted" style="margin-top:1rem">
              Recording an IP asset is not a legal protection claim.
            </p>
          </div>
        </section>
      )}

      <section class="section section-ink">
        <div class="container">
          <div class="split">
            <div>
              <span class="eyebrow">Inquiry</span>
              <h2>Interested in {venture.name}?</h2>
              <p class="lede">
                Questions about this venture, a possible collaboration, or licensing an asset — send us a note.
              </p>
              <a class="btn btn-copper" href={`/contact?category=PARTNERSHIP&subject=${encodeURIComponent(venture.name)}`}>Contact about this venture</a>
            </div>
            <div class="hero-aside" style="border-left-color:var(--line-dark)">
              <p class="mono" style="margin-bottom:1rem">RECORD META</p>
              <dl>
                <dt>Category</dt><dd>{venture.category}</dd>
                <dt>Stage</dt><dd>{venture.stage}</dd>
                <dt>Owner</dt><dd>{venture.owner || 'Tervallion'}</dd>
                <dt>Updated</dt><dd>{venture.updated_at}</dd>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </Doc>
  )
}
