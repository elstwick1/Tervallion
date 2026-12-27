# Product Requirements Document — Tervallion Game Forge MVP

**Status:** Proposed requirements, pending founder approval  
**Release target:** MVP / internal alpha  
**Primary surface:** Responsive web application

## 1. Problem statement

Creators with small game ideas face a gap between concept and playable prototype. Full game engines can be powerful but introduce setup, scripting, asset integration, and deployment overhead. Tervallion will reduce this gap for a deliberately narrow set of 2D game types.

## 2. MVP outcome

A signed-in creator can:
1. start a project from a supported 2D template;
2. describe the game and choose validated options;
3. generate a structured game configuration and starter level set;
4. preview the game in a sandboxed player;
5. edit supported values and replace approved assets;
6. run deterministic validation;
7. export a standalone HTML5 package;
8. save a private project and revisit it.

MVP should support at least one complete template end-to-end; Block Puzzle is the recommended first template. Sort Puzzle follows after the architecture proves reusable.

## 3. Personas

- **Creator:** creates and edits a personal game project.
- **Publisher/editor:** reviews candidate games and prepares Tervallion releases.
- **Asset curator:** manages asset metadata, versions, rights, and license terms.
- **Founder/admin:** governs users, projects, assets, releases, and audit events.

## 4. Functional requirements

### Project creation
- Create project from a template.
- Store project title, description, genre, template version, status, visibility, owner, and timestamps.
- Use guided forms; natural-language prompting is optional and provider-neutral.
- Keep project private by default.
- Allow duplicate/fork of an existing template project.

### Game specification
- Store a validated JSON schema per template version.
- Support theme, board size, rules, scoring, difficulty, level data, palette, UI settings, and accessibility preferences where relevant.
- Reject unsupported or malformed configuration.
- Do not accept executable JavaScript from user prompt fields.

### Generator
- Convert a validated spec into a deterministic runtime configuration.
- Use template adapters and versioned mechanics modules.
- Record generator version, template version, asset IDs, and output build hash.
- Ensure regeneration does not silently change user-authored settings.
- Produce a human-readable generation summary.

### Preview and editing
- Run the game in an isolated preview frame/origin.
- Provide restart, pause, reset, and responsive viewport options.
- Edit allowed parameters without code editing.
- Preview changes before saving.
- Display asset license and source status when assets are selected.

### Validation and export
- Validate schema, required assets, asset rights eligibility, level solvability where applicable, viewport behavior, and build integrity.
- Export a self-contained HTML5 package or a documented static folder.
- Include README, controls, version, third-party notices, and license manifest.
- Never include restricted assets in commercial export.
- Export must not require the generator service at runtime.

### Asset Foundry
- Upload/register original asset files.
- Store type, creator, source, provenance, license, ownership status, permitted use, attribution, version, file hash, and review state.
- Support asset packs and variants.
- Separate public preview from source file access.
- Block asset selection for commercial export unless commercial-use rights are verified.

### Publisher catalog
- Register original games with title, slug, genre, description, status, age/content notes, build version, cover art, screenshots, controls, privacy notes, distribution links, and rights records.
- Distinguish prototype, internal playtest, demo, beta, live, paused, and archived.
- Only publish builds that pass release gates.

## 5. Non-functional requirements

- Mobile-first responsive UI.
- Fast initial load; target under 3 seconds on a representative mid-range Android device over a reasonable connection (validate empirically).
- Game runtime should remain lightweight; target initial game payload under 5 MB compressed for the first puzzle template, excluding optional audio packs.
- Core puzzle loop should run locally in the browser without server round trips.
- Accessible keyboard and touch controls where applicable.
- No cross-project data leakage.
- Secure upload validation, file size/type limits, and private-by-default storage.
- Export reproducibility and version traceability.
- No third-party paid service dependency in the MVP.

## 6. MVP scope boundaries

In scope:
- 2D HTML5 runtime;
- Block Puzzle template;
- structured game spec;
- project save/load;
- local preview;
- deterministic validation;
- HTML5 export;
- asset registry and license manifest;
- founder review flow.

Out of scope:
- 3D;
- multiplayer;
- live operations;
- ad mediation;
- in-app purchases;
- public community sharing;
- third-party marketplace;
- automated AI image generation;
- arbitrary user code execution;
- native app store packaging.

## 7. Proposed user journey

Idea → choose template → configure game → generate → preview → edit → validate → export → share privately or submit for publisher review.

## 8. Acceptance criteria

- A creator can create a Block Puzzle project without code.
- A project survives refresh and can be reopened by its owner.
- Invalid configuration is rejected with actionable errors.
- Preview supports mobile and desktop layouts.
- Export opens offline from its package.
- Export contains a machine-readable asset/license manifest.
- Commercial export is blocked if any included asset has unknown or incompatible rights.
- Runtime has no dependency on a live AI provider.
- All public catalog pages show only approved, release-ready games.
- Automated tests cover generator schemas, core mechanics, validation, permissions, and export integrity.

## 9. Risks

- Template output can become repetitive; mitigate with mechanics variants and authored level design.
- Market saturation; require original differentiation and playtesting.
- AI output rights ambiguity; default to human-created or explicitly licensed assets.
- User-generated content abuse; keep projects private and restrict uploads.
- Scope creep; ship one template end-to-end before adding genres.

## 10. Release gates

Alpha: one template works end-to-end internally.  
Private beta: 5–10 external testers complete creation/export with no critical defects.  
Public launch: security, privacy, rights, support, and export QA passed; pricing and policies approved.
