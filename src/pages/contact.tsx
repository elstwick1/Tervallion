import { Doc } from '../components/ui'
import { INQUIRY_CATEGORIES } from '../lib/types'

export function ContactPage({ category = 'GENERAL', subject = '', error = '', values = null, sent = false }: {
  category?: string
  subject?: string
  error?: string
  values?: { name: string; email: string; message: string; category: string; subject: string } | null
  sent?: boolean
}) {
  const v = values || { name: '', email: '', message: '', category, subject }
  return (
    <Doc title="Contact" description="Contact Tervallion about partnership, licensing, products, collaboration, support or press." path="/contact">
      <section class="section-tight">
        <div class="container">
          <div class="split">
            <div class="split-aside">
              <span class="eyebrow">Contact</span>
              <h1>Start a conversation.</h1>
              <p class="lede">
                Partnership, licensing, a product question, or a collaboration proposal — tell us
                what you are working on and we will reply.
              </p>
              <dl class="kv" style="margin-top:2rem">
                <dt>Partnership</dt><dd>Build something together.</dd>
                <dt>Licensing</dt><dd>Use a Tervallion asset under an agreed licence.</dd>
                <dt>Product</dt><dd>Ask about a product in the portfolio.</dd>
                <dt>Collaboration</dt><dd>Propose a collaboration on a venture.</dd>
                <dt>Press</dt><dd>Media and press enquiries.</dd>
              </dl>
            </div>
            <div>
              {sent && (
                <div class="alert alert-success" role="status" style="margin-bottom:1.5rem">
                  <strong>Message received.</strong> Thank you — your inquiry has been recorded and
                  will be reviewed. We will reply by email.
                </div>
              )}
              {error && (
                <div class="alert alert-error" role="alert" style="margin-bottom:1.5rem">{error}</div>
              )}
              <form class="form" method="post" action="/contact" novalidate>
                <input type="hidden" name="csrf_token" value="" />
                <div class="form-row">
                  <label for="category">Inquiry category</label>
                  <select id="category" name="category">
                    {INQUIRY_CATEGORIES.map((c) => (
                      <option value={c} selected={v.category === c}>{c.charAt(0) + c.slice(1).toLowerCase()}</option>
                    ))}
                  </select>
                </div>
                <div class="form-row">
                  <label for="name">Name <span class="hint">(optional)</span></label>
                  <input type="text" id="name" name="name" maxlength={120} autocomplete="name" value={v.name} />
                </div>
                <div class="form-row">
                  <label for="email">Email</label>
                  <input type="email" id="email" name="email" required maxlength={190} autocomplete="email" value={v.email} />
                </div>
                <div class="form-row">
                  <label for="message">Message</label>
                  <textarea id="message" name="message" required minlength={10} maxlength={4000}>{v.message}</textarea>
                  <span class="hint">10 to 4000 characters.</span>
                </div>
                <div class="checkbox-row">
                  <input type="checkbox" id="consent" name="consent" value="1" required />
                  <label for="consent">
                    I consent to Tervallion storing this inquiry so it can reply. Submissions are
                    private and are not published. See the <a href="/legal/privacy">Privacy Policy</a>.
                  </label>
                </div>
                <div class="form-actions">
                  <button class="btn" type="submit">Send message</button>
                </div>
                <p class="small muted" style="margin:0">
                  Submissions are validated on the server and rate-limited to protect against abuse.
                </p>
              </form>

              <div class="notice" style="margin-top:2rem">
                <strong>On privacy:</strong> we store your name (if given), email, category and
                message so we can reply. We do not publish submissions and we do not share them
                with third parties. Ask us to delete an inquiry at any time.
              </div>
            </div>
          </div>
        </div>
      </section>
    </Doc>
  )
}
