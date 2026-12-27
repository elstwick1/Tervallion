# Customer Journey — Tervallion

`Awareness → Orientation → Portfolio Discovery → Evaluation → CTA → Contact → Reply → Feedback`

## Awareness
Entry: search (robots + sitemap), social, referral, product links.
Site promise: the parent brand is clear within one screen (hero + one-line
positioning). Implemented on `/`.

## Orientation
The visitor learns what Tervallion does (`/approach`), the method (`/method`),
and how to read a record (`/portfolio` "How to read a record" block).

## Discovery
`/portfolio` (category filter chips), `/products`, venture detail pages with
related IP and related products.

## Evaluation
Every record shows: category, stage, summary, problem, audience, value
proposition, offer, disclaimer, last update, evidence classification rules.
Product pages show problem/solution/benefits/features/audience/use cases,
pricing note (only when approved — currently none), FAQ, and an explicit
"not live" notice whenever `status != LIVE`.

## Conversion
Different CTAs per intent (never one forced CTA):
- Explore a venture → `/portfolio/:slug`
- Ask about a venture → `/contact?category=PARTNERSHIP&subject=<name>`
- Ask about a product → `/contact?category=PRODUCT&subject=<name>`
- Licensing → `/contact?category=LICENSING`
- Collaboration → `/contact?category=COLLABORATION`

## Contact → Reply
`POST /contact` (or `POST /api/inquiries`) → server validation → rate limit →
stored in `inquiries` (status `NEW`) → founder sees it in `/admin/inquiries` →
sets status `REVIEWED | RESPONDED | CLOSED | SPAM`.

## Retention / Feedback
No notification system by design. Feedback channel = the same contact form.
Evidence records capture user feedback once it exists (none fabricated).
