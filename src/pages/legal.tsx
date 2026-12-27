import { Doc } from '../components/ui'

const REVIEW_NOTE = (
  <div class="notice" style="margin-bottom:2rem">
    <strong>Draft for founder review.</strong> This page is a structured placeholder written for
    review before public launch. It is not legal advice and makes no claim of legal compliance.
  </div>
)

export function PrivacyPage() {
  return (
    <Doc title="Privacy Policy" description="How Tervallion handles information submitted through this website." path="/legal/privacy">
      <section class="section-tight">
        <div class="container container-narrow prose">
          <span class="eyebrow">Legal</span>
          <h1>Privacy Policy</h1>
          <p class="small muted">Last updated: 27 December 2026</p>
          {REVIEW_NOTE}
          <h2>What this policy covers</h2>
          <p>This policy describes how Tervallion (the "website", the "platform") handles the limited information it collects from visitors.</p>
          <h2>What information we collect</h2>
          <ul>
            <li><strong>Contact inquiries</strong> — the inquiry category, the name you choose to give (optional), your email address, the message you write, and your consent confirmation.</li>
            <li><strong>Technical data</strong> — a short-lived rate-limit counter keyed to a hashed identifier, used only to prevent abuse.</li>
          </ul>
          <h2>How we use it</h2>
          <ul>
            <li>To reply to your inquiry.</li>
            <li>To protect the contact form from spam and abuse.</li>
          </ul>
          <h2>What we do not do</h2>
          <ul>
            <li>We do not publish submissions.</li>
            <li>We do not sell, rent, or share submissions with third parties.</li>
            <li>We do not use advertising or tracking cookies on this site.</li>
          </ul>
          <h2>Retention</h2>
          <p>Inquiries are kept while they remain relevant to a conversation, and are deleted on request. Rate-limit counters are short-lived and overwritten automatically.</p>
          <h2>Your choices</h2>
          <p>You can ask for an inquiry to be reviewed, corrected, or deleted by sending a new inquiry with the category "General" and the subject "data request".</p>
          <h2>Where data is stored</h2>
          <p>Inquiry data is stored in a Cloudflare D1 database on Cloudflare's infrastructure.</p>
          <h2>Contact</h2>
          <p>Use the <a href="/contact">contact form</a> for any privacy question.</p>
        </div>
      </section>
    </Doc>
  )
}

export function TermsPage() {
  return (
    <Doc title="Terms of Use" description="Terms of use for the Tervallion website." path="/legal/terms">
      <section class="section-tight">
        <div class="container container-narrow prose">
          <span class="eyebrow">Legal</span>
          <h1>Terms of Use</h1>
          <p class="small muted">Last updated: 27 December 2026</p>
          {REVIEW_NOTE}
          <h2>Acceptance</h2>
          <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>
          <h2>What this site is</h2>
          <p>This site presents a venture portfolio and an inquiry contact form. Nothing on it is an offer to sell a product or service, an investment solicitation, or a legal representation.</p>
          <h2>Stage labels and disclosure</h2>
          <p>Portfolio and product records carry stage labels (IDEA, RESEARCH, VALIDATION, BUILD, BETA, LIVE, PAUSED, ARCHIVED). A record marked anything other than LIVE is not live. Information is provided "as is" and may change.</p>
          <h2>No investment advice</h2>
          <p>Nothing here is financial or investment advice, and this site is not a funding or trading platform.</p>
          <h2>Intellectual property</h2>
          <p>The Tervallion name, brand system, site design, and content are protected by applicable law. Recording an asset in the IP registry is not a legal registration claim.</p>
          <h2>Acceptable use</h2>
          <ul>
            <li>Do not attempt to access areas of the site you are not authorised to access.</li>
            <li>Do not submit unlawful, abusive, or misleading content through the contact form.</li>
          </ul>
          <h2>Limitation of liability</h2>
          <p>To the extent permitted by law, Tervallion is not liable for any loss arising from use of this site.</p>
          <h2>Changes</h2>
          <p>These terms may change. The "last updated" date will reflect any change.</p>
        </div>
      </section>
    </Doc>
  )
}

export function StatusDisclosurePage() {
  return (
    <Doc title="Portfolio Status Disclosures" description="How Tervallion labels the stage of every venture and product, and what those labels mean." path="/legal/status">
      <section class="section-tight">
        <div class="container container-narrow prose">
          <span class="eyebrow">Legal</span>
          <h1>Portfolio Status Disclosures</h1>
          <p class="small muted">Last updated: 27 December 2026</p>
          {REVIEW_NOTE}
          <h2>Our commitment</h2>
          <p>Tervallion publishes an honest stage label on every portfolio and product record. We do not publish invented customers, revenue, partnerships, testimonials, or legal registrations.</p>
          <h2>Stage definitions</h2>
          <table>
            <thead><tr><th>Stage</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>IDEA</td><td>A concept. Nothing built, nothing validated.</td></tr>
              <tr><td>RESEARCH</td><td>Actively investigating the problem and the market.</td></tr>
              <tr><td>VALIDATION</td><td>Testing assumptions against real evidence.</td></tr>
              <tr><td>BUILD</td><td>Being constructed.</td></tr>
              <tr><td>BETA</td><td>In use by a limited group, still changing.</td></tr>
              <tr><td>LIVE</td><td>Genuinely live and verified.</td></tr>
              <tr><td>PAUSED</td><td>On hold, not abandoned.</td></tr>
              <tr><td>ARCHIVED</td><td>Retired. Kept for the record.</td></tr>
            </tbody>
          </table>
          <h2>Evidence classifications</h2>
          <p>Evidence behind a record is classified as FACT, OBSERVATION, HYPOTHESIS, UNVERIFIED, or BLOCKED. A hypothesis is never presented as a fact.</p>
          <h2>IP ownership</h2>
          <p>IP asset records carry an ownership status: UNVERIFIED, OWNERSHIP_REVIEW, DOCUMENTED, LICENSED, REGISTERED, or BLOCKED. Recording an asset in the registry is not a legal protection claim, and only REGISTERED implies a completed registration.</p>
          <h2>What we ask of you</h2>
          <p>Please read a record's stage before treating it as live, available, or for sale.</p>
        </div>
      </section>
    </Doc>
  )
}
