# Design System — Tervallion

Source of truth: `public/static/styles.css` (CSS custom properties) and
`src/components/ui.tsx` (component primitives).

## Design direction
Editorial premium meets architectural precision. Calm, deliberate, sophisticated.
No gradients, no neon, no glassmorphism beyond a translucent sticky header,
no decorative animation.

## Colour tokens
| Token | Value | Use |
|---|---|---|
| `--ink` | `#101820` | primary text, dark sections, buttons |
| `--slate` | `#263746` | secondary text, lede |
| `--ivory` | `#f5f2ea` | alt section background, badges |
| `--paper` | `#fbfaf6` | page background |
| `--stone` | `#b8b5ac` | borders, muted meta |
| `--copper` | `#a66a45` | accent, links on dark, CTA |
| `--line` | `#ddd8cb` | hairline borders |
| `--ok` / `--warn` / `--danger` | green / amber / red | validation, alerts |

Contrast: ink on paper and ivory on ink both exceed WCAG AA; copper text is used
only on light backgrounds (dark copper-ink `#7d4a2b` for links). Focus rings use
copper at 3px offset.

## Typography
- **Display** — `Fraunces` (variable serif), 400/500/600, used for h1–h3 and
  editorial quotes.
- **Body/UI** — `Inter` 400/500/600.
- **Labels/mono** — `IBM Plex Mono` 400/500 for eyebrow labels, badges, metadata.
- Fluid scale via `clamp()`. Body measure capped at `--measure: 68ch`.

## Spacing & layout
8-point-ish scale via `--s-1 … --s-9`. Max container `1180px`; narrow prose
`780px`. Grid primitives: `.grid-2/3/4` that collapse at 900px and 640px.
The `.split` layout pairs a sticky editorial aside with a content column.

## Components (all in `src/components/ui.tsx` unless noted)
`Doc` (document shell: SEO head, header, main, footer) · `SiteHeader` ·
`SiteFooter` · `Section` · `StageBadge` · `CategoryBadge` · `VisibilityBadge` ·
`Badge` · `EmptyState` · `.card` · `.btn` (primary/ghost/copper/danger/sm) ·
`.badge` · `.kv` (definition list) · `.row-list` (numbered editorial rows) ·
`.chips` (filter) · `.form` (form controls) · `.alert` (success/error/info) ·
`.notice` · `.prose` · `.panel`, `.stat`, `.bar-row`, `table.data` (admin).
Admin components: `AdminShell`, `AdminLogin`, and one view per registry — all in
`src/pages/admin.tsx`.

## Motion
Only transitions on hover/focus (`0.15s`) and a 2px card lift. `@media
(prefers-reduced-motion: reduce)` disables all animation and smooth scrolling.

## Responsive
Mobile-first. Breakpoints: 900px (grid 4→2), 860px (split → stack, admin shell
→ single column), 760px (nav → collapsible menu, footer grid), 640px (all grids
→ one column), 560px (kv and row-list → stacked).

## Accessibility
Skip link · semantic landmarks (`header`, `nav`, `main`, `footer`, `section`,
`article`, `aside`) · labelled form controls · `aria-current="page"` on active
nav · `aria-expanded` on the mobile toggle · visible focus · colour-coded stage
badges also carry text · reduced-motion support · no colour-only meaning.
