# Product Requirements Document — Tervallion Game Forge MVP

**Status:** Proposed requirements, pending founder approval  
**Release target:** MVP / internal alpha  
**Primary surface:** Responsive web application

## 1. Problem statement

Creators with small game ideas face a gap between concept and playable prototype. Full game engines can introduce setup, scripting, asset integration, and deployment overhead. Tervallion will reduce this gap for a deliberately narrow set of 2D game types.

## 2. MVP outcome

A signed-in creator can:
1. start a project from a supported 2D template;
2. configure a game using validated options;
3. generate a structured game configuration and starter level set;
4. preview the game in an isolated player;
5. edit supported values and replace approved assets;
6. run deterministic validation;
7. export a standalone HTML5 package;
8. save a private project and revisit it.

The first complete template is **Sort Puzzle**. A small Screw/Unbolt prototype is a separate research experiment, not a dependency for the first release.

## 3. Personas

- **Creator:** creates and edits a personal game project.
- **Publisher/editor:** reviews candidate games and prepares Tervallion releases.
- **Asset curator:** manages asset metadata, versions, rights, and license terms.
- **Founder/admin:** governs users, projects, assets, releases, and audit events.

## 4. Functional requirements

### Project creation
- Create a project from a supported template.
- Store title, description, genre, template version, status, visibility, owner, and timestamps.
- Use guided forms; natural-language prompting is optional and provider-neutral.
- Keep projects private by default.
- Allow duplicate/fork of a template project.

### Game specification and generator
- Store a validated JSON schema per template version.
- Support theme, board/slot layout, rules, scoring, difficulty, level data, palette, UI, and accessibility options.
- Reject unsupported or malformed configuration.
- Never accept executable JavaScript from prompt fields.
- Convert a validated spec into deterministic runtime configuration.
- Record generator/template versions, asset IDs, and output build hash.
- Preserve user-authored settings during regeneration.

### Preview and editing
- Run the game in an isolated preview frame/origin.
- Provide restart, pause, reset, and responsive viewport options.
- Edit allowed parameters without code editing.
- Show asset license and source status when assets are selected.

### Validation and export
- Validate schema, required assets, exact asset-rights eligibility, level solvability where applicable, viewport behavior, and build integrity.
- Export a self-contained HTML5 package or documented static folder.
- Include README, controls, version, third-party notices, and a machine-readable asset/license manifest.
- Never include restricted assets in commercial export.
- Export must not require the generator service at runtime.

### Asset Foundry
- Register original and third-party assets with source, creator, provenance, license, ownership, permissions, attribution, version, hash, and review state.
- Distinguish runtime embedding permission from source redistribution, standalone resale, and sublicensing.
- Support asset packs and variants.
- Separate public preview from source-file access.
- Block commercial export unless the exact use is cleared.

### Publisher catalog
- Register games with title, slug, genre, description, status, age/content notes, build version, cover art, screenshots, controls, privacy notes, distribution links, and rights records.
- Distinguish prototype, internal playtest, demo, beta, live, paused, and archived.
- Only publish builds that pass release gates.

## 5. Non-functional requirements

- Mobile-first responsive UI.
- Target first meaningful interaction under 3 seconds on representative mid-range Android; validate empirically.
- Target initial game payload under 5 MB compressed excluding optional audio.
- Core puzzle loop runs locally without server round trips.
- Accessible keyboard and touch controls where applicable.
- No cross-project data leakage.
- Secure upload validation, file limits, private-by-default storage.
- Reproducible export and version traceability.
- No paid third-party service dependency in MVP.

## 6. MVP scope boundaries

In scope:
- 2D HTML5 runtime;
- one complete Sort Puzzle template;
- structured game spec;
- project save/load;
- local preview;
- deterministic validation;
- HTML5 export;
- asset registry and license manifest;
- founder review flow.

Out of scope:
- 3D, multiplayer, live operations, ad mediation, IAP, public community sharing;
- third-party marketplace integrations and creator payouts;
- automated AI image generation;
- arbitrary user code execution;
- native app store packaging.

## 7. Proposed user journey

Idea → choose template → configure → generate → preview → edit → validate → export → share privately or submit for publisher review.

## 8. Acceptance criteria

- A creator can create a Sort Puzzle project without code.
- Project survives refresh and can be reopened by its owner.
- Invalid configuration is rejected with actionable errors.
- Preview supports mobile and desktop.
- Export opens offline from its package.
- Export contains a machine-readable asset/license manifest.
- Commercial export is blocked if any included asset lacks permission for the exact use.
- Runtime has no dependency on a live AI provider.
- Public catalog pages show only approved, release-ready games.
- Automated tests cover schemas, mechanics, validation, permissions, and export integrity.

## 9. Risks

- Template output becomes repetitive; mitigate with original mechanic variants and authored level design.
- Market saturation; require original differentiation and playtesting.
- AI-output rights ambiguity; default to human-created or explicitly licensed assets.
- User-generated content abuse; keep projects private and restrict uploads.
- Scope creep; ship one template end-to-end before adding genres.

## 10. Release gates

Alpha: one template works end-to-end internally.  
Private beta: 5–10 external testers complete creation/export with no critical defects.  
Public launch: security, privacy, rights, support, and export QA passed; pricing and policies approved.
