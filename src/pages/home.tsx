import { Doc, StageBadge, CategoryBadge, SITE } from '../components/ui'
import type { Venture, Product } from '../lib/types'

export function HomePage({ ventures, products }: { ventures: Venture[]; products: Product[] }) {
  const highlights = ventures.slice(0, 4)
  return (
    <Doc title={SITE.name} path="/">
      {/* ---------- Hero ---------- */}
      <section class="hero">
        <div class="container">
          <div class="hero-grid">
            <div>
              <span class="eyebrow">Venture house · IP · Digital products</span>
              <h1>Build What Lasts.</h1>
              <p class="lede">
                We develop ventures, intellectual assets, and digital products into durable
                businesses and useful experiences.
              </p>
              <div class="cluster">
                <a class="btn" href="/portfolio">Explore the portfolio</a>
                <a class="btn btn-ghost" href="/approach">Our approach</a>
              </div>
            </div>
            <aside class="hero-aside" aria-label="At a glance">
              <p class="mono" style="margin-bottom:1rem">PORTFOLIO AT A GLANCE</p>
              <dl>
                <dt>Public records</dt>
                <dd>{ventures.length} venture{ventures.length === 1 ? '' : 's'} &amp; IP assets</dd>
                <dt>Public products</dt>
                <dd>{products.length} listed</dd>
                <dt>Reporting rule</dt>
                <dd>Every record carries a stage label. LIVE means verified and live.</dd>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <div class="container"><hr class="rule" /></div>

      {/* ---------- What Tervallion is ---------- */}
      <section class="section-tight">
        <div class="container">
          <div class="split">
            <div class="split-aside">
              <span class="eyebrow">What Tervallion is</span>
              <p class="quote-block" style="margin-top:1rem">
                A parent venture house for businesses, intellectual property, and digital products.
              </p>
            </div>
            <div>
              <p class="lede">
                Tervallion is a venture-building platform. We research opportunities, create
                intellectual assets, validate them, and turn the ones that hold up into real
                products and businesses.
              </p>
              <p>
                It is not a SaaS company, a development agency, a studio, or a conventional
                holding company. It is a hybrid venture house — a portfolio of ventures, IP and
                creative assets, products, applications, publishing and future business units,
                each at its own honest stage of maturity.
              </p>
              <p>
                The operating path is simple and disciplined: opportunity, research, IP and asset
                creation, validation, productization, launch, distribution, monetization,
                improvement, and portfolio growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Portfolio highlights ---------- */}
      <section class="section section-ivory">
        <div class="container">
          <header style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:1rem;margin-bottom:2rem">
            <div>
              <span class="eyebrow">Selected portfolio</span>
              <h2>What we are building now</h2>
            </div>
            <a class="link-arrow" href="/portfolio">See the full portfolio</a>
          </header>
          {highlights.length === 0 ? (
            <div class="empty">
              <strong>No public records yet</strong>
              The portfolio is being prepared. Public records will appear here once approved.
            </div>
          ) : (
            <div class="grid grid-2">
              {highlights.map((v) => (
                <a class="card" href={`/portfolio/${v.slug}`}>
                  <div class="badge-row">
                    <CategoryBadge category={v.category} />
                    <StageBadge stage={v.stage} />
                  </div>
                  <h3>{v.name}</h3>
                  <p>{v.summary}</p>
                  <div class="card-foot">
                    <span class="mono">VIEW RECORD</span>
                    <span class="link-arrow" aria-hidden="true"></span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------- Methodology ---------- */}
      <section class="section">
        <div class="container">
          <div class="split">
            <div class="split-aside">
              <span class="eyebrow">The method</span>
              <h2>From opportunity to durable asset.</h2>
            </div>
            <div>
              <ol class="row-list">
                {[
                  ['01', 'Opportunity', 'Notice a real problem worth solving, or a gap in the market.'],
                  ['02', 'Research', 'Gather evidence before committing. Hypotheses stay labelled as hypotheses.'],
                  ['03', 'IP / Asset creation', 'Build ownership: brand, content, software, documentation.'],
                  ['04', 'Validation', 'Test the idea against reality — interviews, prototypes, usage.'],
                  ['05', 'Productization', 'Shape it into something a customer can actually use or buy.'],
                  ['06', 'Launch &amp; distribution', 'Put it in front of the audience it was built for.'],
                  ['07', 'Monetization &amp; improvement', 'Earn from it, learn from it, make it better.'],
                  ['08', 'Portfolio growth', 'Keep what works. Retire what does not. Compound the rest.']
                ].map(([idx, t, d]) => (
                  <li>
                    <span class="idx">{idx}</span>
                    <div>
                      <div class="t" dangerouslySetInnerHTML={{ __html: t }} />
                      <div class="d" dangerouslySetInnerHTML={{ __html: d }} />
                    </div>
                    <span />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Categories ---------- */}
      <section class="section section-ink">
        <div class="container">
          <span class="eyebrow">Portfolio structure</span>
          <h2>One parent brand. Many kinds of asset.</h2>
          <p class="lede" style="margin-bottom:2rem">
            Ventures, intellectual property, products, applications, publishing and creative work
            all live in the same portfolio — each with its own identity and its own maturity stage.
          </p>
          <div class="grid grid-4">
            {[
              ['VENTURE', 'A business being built.'],
              ['IP', 'Owned intellectual assets — brand, content, software.'],
              ['PRODUCT', 'Something a customer can use or buy.'],
              ['APPLICATION', 'Software that does a job.'],
              ['PUBLISHING', 'Written and educational work.'],
              ['CREATIVE', 'Design, interface and visual craft.'],
              ['EDUCATION', 'Learning products and material.'],
              ['OTHER', 'Work in progress that does not fit elsewhere.']
            ].map(([c, d]) => (
              <article class="card card-ink">
                <span class="badge" style="align-self:flex-start">{c}</span>
                <p style="margin-top:1rem;margin-bottom:0">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Principles ---------- */}
      <section class="section">
        <div class="container">
          <div class="split">
            <div class="split-aside">
              <span class="eyebrow">Operating philosophy</span>
              <h2>Principles we hold to.</h2>
            </div>
            <div class="grid grid-2">
              {[
                ['Truth over hype', 'No invented customers, revenue, partnerships or testimonials. Stage labels are declarations, not decoration.'],
                ['Evidence before commitment', 'An idea is not a product. We label hypotheses as hypotheses until the evidence says otherwise.'],
                ['Ownership matters', 'Build assets you own. Record who owns what, and how sure we are about it.'],
                ['Durable over quick', 'Prefer the thing that last to the thing that trends.'],
                ['Privacy by default', 'Unreleased work stays private until it earns a public record.'],
                ['Zero-cost discipline', 'Use free tiers and existing resources first. Spend only where it pays back.']
              ].map(([t, d]) => (
                <article class="card">
                  <h4 style="margin-bottom:0.5rem">{t}</h4>
                  <p style="margin-bottom:0">{d}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Founder narrative ---------- */}
      <section class="section section-ivory">
        <div class="container">
          <div class="split">
            <div class="split-aside">
              <span class="eyebrow">The venture house</span>
              <p class="quote-block">
                Build useful assets. Turn validated assets into real products and businesses.
                Create durable value.
              </p>
            </div>
            <div>
              <p class="lede">
                Tervallion is founder-led. There is no heritage to claim and no history to
                pretend — the work is in front of us.
              </p>
              <p>
                The platform exists so that the portfolio has a credible parent brand, a
                practical system to tell concepts from validated products, and a public record
                that stays honest as the portfolio grows.
              </p>
              <p>
                Every venture that joins the portfolio carries a stage label — IDEA, RESEARCH,
                VALIDATION, BUILD, BETA, LIVE, PAUSED, ARCHIVED. A venture is only marked LIVE
                when it is genuinely live and verified.
              </p>
              <div class="cluster" style="margin-top:1.5rem">
                <a class="btn" href="/approach">Read the approach</a>
                <a class="btn btn-ghost" href="/contact">Get in touch</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Contact CTA ---------- */}
      <section class="section section-ink">
        <div class="container">
          <div class="split">
            <div>
              <span class="eyebrow">Work with Tervallion</span>
              <h2>Have an idea, an inquiry, or a partnership in mind?</h2>
              <p class="lede">
                We are open to conversations about collaboration, licensing, and products in the
                portfolio. Tell us what you are working on.
              </p>
              <a class="btn btn-copper" href="/contact">Start a conversation</a>
            </div>
            <div class="hero-aside" style="border-left-color:var(--line-dark)">
              <p class="mono" style="margin-bottom:1rem">GOOD REASONS TO WRITE</p>
              <dl>
                <dt>Partnership</dt><dd>Build something together.</dd>
                <dt>Licensing</dt><dd>Use a Tervallion asset under an agreed licence.</dd>
                <dt>Product</dt><dd>Ask about a product in the portfolio.</dd>
                <dt>Collaboration</dt><dd>Propose a collaboration on a venture.</dd>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </Doc>
  )
}
