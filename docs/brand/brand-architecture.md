# Brand Architecture — Tervallion

## Hierarchy (implemented as `category` on the venture record)

```
TERVALLION (parent brand)
├── VENTURE
├── IP              (intellectual assets: brand, content, software)
├── PRODUCT
├── APPLICATION
├── PUBLISHING
├── CREATIVE
├── EDUCATION
└── OTHER
```

Each record belongs to exactly one category. Categories are also the portfolio
filter facets (`/portfolio?category=`), and are defined in `src/lib/types.ts`.

## Endorsement
Parent endorsement is expressed selectively, never forced:
- "A Tervallion Venture"
- "Built within Tervallion"

A venture may keep its own identity; the parent brand does not overwrite an
independent product brand.

## Maturity is a separate axis from category
Category says **what kind of asset** it is. Stage says **how real it is**:

`IDEA → RESEARCH → VALIDATION → BUILD → BETA → LIVE → PAUSED / ARCHIVED`

Stage is declared on every venture and product record and is shown on every
public card, detail page and API response. Only a verified, live thing is LIVE.

## Visibility
`visibility = PUBLIC | PRIVATE` on ventures and products; `disclosure_level =
PUBLIC | INTERNAL | RESTRICTED` on IP assets. Private items never enter any
public query, page or API response.

## Naming rules (applied in the data model)
- Slugs: lowercase, hyphenated, unique per table (`slugify()`).
- Category and stage values: uppercase enum constants, coerced server-side.
