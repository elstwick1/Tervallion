import { Doc, SITE } from '../components/ui'

export function ApproachPage() {
  return (
    <Doc
      title="Approach"
      description="What Tervallion is, why it exists, what it builds, and how it approaches ventures, IP, ownership, and validation."
      path="/approach"
    >
      <section class="section-tight">
        <div class="container container-narrow">
          <span class="eyebrow">Approach</span>
          <h1>What Tervallion is — and what it is not.</h1>
          <p class="lede">
            Tervallion is a venture house. It develops, organises, and commercialises a portfolio
            of businesses, intellectual assets, digital products, and creative work.
          </p>
        </div>
      </section>

      <div class="container"><hr class="rule" /></div>

      <section class="section-tight">
        <div class="container">
          <div class="split">
            <div class="split-aside"><span class="eyebrow">Identity</span><h2>Why it exists</h2></div>
            <div>
              <p>
                Most ideas die between the first spark and a real product. A piecemeal approach —
                one project at a time, no shared method, no shared record — wastes work and
                hides what is actually validated.
              </p>
              <p>
                Tervallion exists to fix that. It is the parent brand and the operating platform
                for a portfolio built on a single disciplined path: find an opportunity, research
                it, build the asset, validate it, then turn it into something useful and durable.
              </p>
              <p class="notice">
                Tervallion is early. It has no established corporate history and makes no claim to
                one. What it has is a method, a platform, and a portfolio that is being built.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-ivory">
        <div class="container">
          <span class="eyebrow">What it builds</span>
          <h2>One parent brand. A portfolio of different things.</h2>
          <div class="grid grid-3" style="margin-top:2rem">
            {[
              ['Ventures', 'Businesses built around a validated opportunity.'],
              ['Intellectual assets', 'Brand systems, content, software, and documented ownership.'],
              ['Digital products', 'Applications, tools, and experiences a customer can use.'],
              ['Publishing', 'Written and educational work built on first-hand research.'],
              ['Creative work', 'Design, interface and visual craft for the portfolio.'],
              ['Future units', 'New categories that join when the evidence supports them.']
            ].map(([t, d]) => (
              <article class="card">
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="split">
            <div class="split-aside"><span class="eyebrow">Method</span><h2>How we approach a venture</h2></div>
            <div>
              <ol class="row-list">
                {[
                  ['01', 'Opportunity before optimism', 'We start with a real problem — not with a preference for a technology or a brand.'],
                  ['02', 'Research before commitment', 'We gather evidence, write down assumptions, and label every claim honestly.'],
                  ['03', 'Ownership by design', 'Brands, code, and content are created to be owned. Ownership status is recorded.'],
                  ['04', 'Validation against reality', 'Interviews, prototypes, and usage data decide what advances.'],
                  ['05', 'Productization', 'A validated asset becomes something a customer can actually use or buy.'],
                  ['06', 'Distribution and monetization', 'Reach the audience, earn from the value, improve what works.'],
                  ['07', 'Portfolio discipline', 'Keep what compounds. Pause or archive what does not.']
                ].map(([idx, t, d]) => (
                  <li>
                    <span class="idx">{idx}</span>
                    <div>
                      <div class="t">{t}</div>
                      <div class="d">{d}</div>
                    </div>
                    <span />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-ink">
        <div class="container">
          <div class="split">
            <div class="split-aside">
              <span class="eyebrow">Honesty</span>
              <p class="quote-block">Stage labels are declarations, not decoration.</p>
            </div>
            <div>
              <h2>How we talk about what is real</h2>
              <p class="lede">
                Every record in the portfolio carries a stage. The stage is stated plainly, and the
                label only advances when the evidence does.
              </p>
              <div class="grid grid-2" style="margin-top:1.5rem">
                {[
                  ['IDEA', 'A concept. Nothing built, nothing validated.'],
                  ['RESEARCH', 'Actively investigating the problem and the market.'],
                  ['VALIDATION', 'Testing assumptions against real evidence.'],
                  ['BUILD', 'Being constructed.'],
                  ['BETA', 'In use by a limited group, still changing.'],
                  ['LIVE', 'Genuinely live and verified.'],
                  ['PAUSED', 'On hold, not abandoned.'],
                  ['ARCHIVED', 'Retired. Kept for the record.']
                ].map(([s, d]) => (
                  <div style="display:flex;gap:0.8rem;align-items:baseline">
                    <span class="badge" style="min-width:5.5rem;justify-content:center">{s}</span>
                    <span class="small">{d}</span>
                  </div>
                ))}
              </div>
              <p class="small" style="margin-top:2rem">
                We do not invent customers, revenue, partnerships, testimonials, or legal
                registrations. If it is not true yet, it is labelled as not true yet.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="split">
            <div class="split-aside"><span class="eyebrow">Long-term</span><h2>The long view</h2></div>
            <div>
              <p>
                Durable value comes from doing fewer things, better, for longer. Tervallion would
                rather own a small number of real assets than a large number of half-built ones.
              </p>
              <p>
                Over time the portfolio should contain businesses that earn, intellectual property
                with documented ownership, and products that people choose to use. Until then, the
                work is to build honestly, one validated step at a time.
              </p>
              <div class="cluster" style="margin-top:1.5rem">
                <a class="btn" href="/portfolio">View the portfolio</a>
                <a class="btn btn-ghost" href="/method">See the method</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Doc>
  )
}

export function MethodPage() {
  return (
    <Doc title="Method" description="The Tervallion operating model: opportunity, research, IP, validation, productization, launch, distribution, monetization, growth." path="/method">
      <section class="section-tight">
        <div class="container container-narrow">
          <span class="eyebrow">Method</span>
          <h1>The Tervallion operating model.</h1>
          <p class="lede">A single path, applied to every venture in the portfolio.</p>
        </div>
      </section>
      <section class="section-tight">
        <div class="container">
          <ol class="row-list">
            {[
              ['01', 'Opportunity', 'A real problem worth solving. Written down, not assumed.'],
              ['02', 'Research', 'Market, competitor, and customer research. Assumptions labelled.'],
              ['03', 'IP / Asset creation', 'Brand, content, code, and documentation — with ownership recorded.'],
              ['04', 'Validation', 'Interviews, prototype tests, usage evidence. Classification: FACT or HYPOTHESIS.'],
              ['05', 'Productization', 'A validated asset becomes a product or service with a clear audience.'],
              ['06', 'Launch', 'Put it in front of the people it was built for.'],
              ['07', 'Distribution', 'Reach the audience; grow without buying attention you cannot keep.'],
              ['08', 'Monetization', 'Earn from the value delivered — only with approved pricing.'],
              ['09', 'Improvement', 'Feedback and usage shape the next version.'],
              ['10', 'Portfolio growth', 'Fund and staff the next venture from what works.']
            ].map(([idx, t, d]) => (
              <li>
                <span class="idx">{idx}</span>
                <div>
                  <div class="t">{t}</div>
                  <div class="d">{d}</div>
                </div>
                <span />
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section class="section section-ivory">
        <div class="container container-narrow">
          <span class="eyebrow">Evidence classes</span>
          <h2>Not every claim is a fact.</h2>
          <p>Every piece of evidence in the portfolio is classified so it cannot be mistaken for proof it does not provide.</p>
          <div class="grid grid-2">
            {[
              ['FACT', 'Verified, with a source that can be checked.'],
              ['OBSERVATION', 'Something seen or measured, not yet generalised.'],
              ['HYPOTHESIS', 'A belief waiting to be tested.'],
              ['UNVERIFIED', 'Not yet checked.'],
              ['BLOCKED', 'Cannot be checked yet — a blocker is recorded.']
            ].map(([c, d]) => (
              <div style="display:flex;gap:0.8rem;align-items:baseline">
                <span class="badge" style="min-width:6.5rem;justify-content:center">{c}</span>
                <span class="small">{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Doc>
  )
}
