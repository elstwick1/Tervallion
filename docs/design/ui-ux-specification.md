# UI/UX Specification — Tervallion

## Global shell
- Sticky translucent header (68px): wordmark (diamond mark + "TERVALLION") and
  primary nav: Home · Approach · Portfolio · Products · Contact.
- Mobile: "Menu" toggle below 760px expands the nav as a stacked panel.
- Footer (ink): brand column, Explore, Connect (pre-filled contact categories),
  Legal (privacy, terms, status disclosures), copyright, and an honesty line.
- Skip link → `#main`.

## Homepage (`/`)
1. **Hero** — eyebrow, "Build What Lasts.", lede, primary `Explore the portfolio`
   + secondary `Our approach`, and a hero aside with real counts (public records,
   public products) and the reporting rule.
2. **What Tervallion is** — sticky quote aside + two columns of plain copy.
3. **Portfolio highlights** — 2-col cards (top 4 public records) + `See the full
   portfolio`; empty state if none.
4. **Method** — 8-step numbered `row-list`.
5. **Categories** — dark section, 8 `card-ink` blocks (one per category).
6. **Principles** — 6 cards.
7. **Founder narrative** — quote aside + copy + CTAs.
8. **Contact CTA** — dark split with good-reasons-to-write list.

## Approach (`/approach`) & Method (`/method`)
Narrow prose hero + split blocks: identity, what it builds (3-col), method steps,
"how we talk about what is real" (stage table + honesty note), long view.
Method page: 10-step list + evidence classes legend.

## Portfolio (`/portfolio`)
Header, then category filter chips `All (n)` + one chip per category with counts
(`?category=`). Cards show category badge, stage badge, name, summary, stage
footer. Empty state per filter. Closing "How to read a record" kv block.

## Venture detail (`/portfolio/:slug`)
Breadcrumb → badge row (category, stage, PUBLIC RECORD) → h1 → lede → kv of only
publicly approved fields (problem, audience, value, offer, model, current
milestone, stage, disclaimer) → optional external link → related products cards
→ related public IP table → dark CTA to `/contact?category=PARTNERSHIP&subject=`.

## Products (`/products`, `/products/:slug`)
Listing cards with `PRODUCT` badge + status badge. Detail: breadcrumb, badge row,
h1, lede, non-LIVE notice, kv details, optional FAQ `<details>`, dark CTA.

## Contact (`/contact`)
Split: left intent list (partnership, licensing, product, collaboration, press),
right form — category select, optional name, email, message (10–4000 chars),
consent checkbox, submit. Client validation before submit (`public/static/app.js`),
server validation always. States: success alert, error alert, 429 rate-limit.
Privacy notice under the form.

## Legal (`/legal/privacy`, `/legal/terms`, `/legal/status`)
Narrow prose, each opening with a "Draft for founder review" notice.

## Admin (`/admin/*`)
- **Login** (`/admin/login`): centred card on ink; shows a configuration notice
  if secrets are missing.
- **Shell**: ink sidebar (Dashboard, Ventures, Products, IP Registry, Milestones,
  Evidence, Inquiries + "View public site", "Sign out"), main column.
- **Dashboard**: 4 stat cards (real counts), stage-distribution bars, panels for
  next milestones, blockers & risks, recently updated, IP documentation status,
  recent inquiries, audit trail.
- **Registry lists**: `table.data` with edit links and status badges.
- **Forms**: two-column grid of fields, textareas for narratives, explicit
  CSRF hidden input, destructive delete form with browser confirm.

## States
- Empty: `.empty` dashed box with a bold title + guidance sentence (used on
  portfolio, products, and every admin list).
- Loading: server-rendered (no client-side spinner needed).
- Error: `.alert-error`, field-level `.field-error`, 404 page.
- 404: centred with Home / Portfolio buttons.
