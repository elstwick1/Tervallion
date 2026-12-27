# Quality, QA, Safety and Acceptance

## 1. Quality strategy

Treat a game as a software product, not a generated image or a code snippet. Every template must have repeatable tests, known limits, and a playable acceptance build.

## 2. Core mechanics tests

For each template:
- valid and invalid state transitions;
- deterministic rules;
- score calculation;
- win/loss conditions;
- reset/restart;
- edge cases and impossible states;
- level solvability where the mechanic allows it;
- save/load integrity;
- version migration;
- touch and keyboard input.

## 3. Browser/device matrix

Minimum manual matrix:
- Android Chrome on a representative low/mid-range device;
- Android Firefox or another Chromium-based browser if supported;
- desktop Chrome;
- desktop Firefox;
- desktop Safari where available;
- narrow portrait and landscape viewports.

Record device, OS, browser version, build hash, test result, and defects.

## 4. Performance targets

Initial targets (to be measured, not claimed):
- compressed first-game payload ≤5 MB excluding optional audio;
- first meaningful interaction ≤3 seconds on representative mid-range Android and a reasonable network;
- stable 30–60 FPS for simple 2D puzzle gameplay on target devices;
- no unnecessary runtime network calls;
- no blocking third-party script in the core gameplay path.

## 5. Security requirements

- strict authorization for every project, build, asset, and private file;
- private-by-default projects;
- sandbox preview origin/iframe;
- no arbitrary code execution;
- validate JSON schemas and all user inputs;
- restrict upload MIME types, extensions, and file sizes;
- store secrets server-side;
- protect admin routes with existing auth/CSRF controls;
- rate-limit generation, uploads, and exports;
- audit rights changes, publishing, and privileged actions;
- do not expose internal asset source files or unpublished games.

## 6. Rights QA

Before export:
- verify every asset source;
- check license compatibility;
- check attribution requirements;
- ensure redistribution and sublicensing are allowed for the export model;
- generate third-party notices;
- block unresolved assets from commercial release.

Before publishing:
- verify original title and branding clearance to the extent required;
- check music/font/asset rights;
- review AI assistance disclosures and platform requirements;
- document contributor agreements.

## 7. AI safety and reliability

- AI may propose specs, levels, copy, or asset concepts; it cannot override schemas or rights gates.
- Treat prompts and uploaded content as untrusted.
- Never execute generated code in the main app environment.
- Do not train on private projects by default.
- Do not expose prompts or private project data to external providers without consent.
- Log provider/model/version only when AI is used and avoid retaining sensitive raw prompts unnecessarily.
- Provide manual editing and deterministic non-AI operation.

## 8. Acceptance checklist

### Forge MVP
- [ ] One template creates a playable game.
- [ ] Project configuration is schema validated.
- [ ] Creator can preview and edit supported fields.
- [ ] Game runs on mobile and desktop browsers.
- [ ] Export is standalone and reproducible.
- [ ] Asset manifest is included.
- [ ] Invalid commercial rights block export.
- [ ] Owner authorization and privacy tests pass.
- [ ] No paid provider is required.

### Asset Foundry
- [ ] Every asset has ID, source, creator, license, version, hash, and review status.
- [ ] Asset packs have clear contents and license terms.
- [ ] Restricted assets cannot enter commercial builds.
- [ ] Public previews do not leak private source files.

### Publisher
- [ ] Release candidate passes device/browser QA.
- [ ] Build version and rollback build are recorded.
- [ ] Rights, privacy, content notes, controls, and support route are complete.
- [ ] Distribution terms are reviewed.
- [ ] LIVE status is supported by a real public listing.

## 9. Defect severity

- P0: data exposure, unauthorized access, rights violation, or unsafe code execution — block release immediately.
- P1: game cannot start, core mechanic broken, export corrupt, or data loss — block release.
- P2: major usability/performance defect with workaround — fix before public launch where possible.
- P3: cosmetic or minor issue — track and schedule.

## 10. Evidence discipline

Each acceptance result must link to test output, screenshot/video where appropriate, build hash, or signed reviewer note. Do not report “tested” based only on source inspection.
