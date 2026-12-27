# Asset Foundry — Asset, IP and Licensing Governance

## 1. Purpose

Asset Foundry is a distinct asset/IP production and licensing system. Every asset is an independently identifiable item, not an untracked file inside a game folder.

## 2. Asset taxonomy

- **Visual:** character, sprite, sprite sheet, tileset, environment, background, prop, texture, illustration, animation.
- **Interface:** icons, buttons, HUD, menus, typography, UI components.
- **Audio:** sound effect, ambience, music, voice.
- **Game design:** level pack, puzzle data, ruleset, difficulty curve, narrative, dialogue.
- **Software:** runtime module, mechanic module, shader, utility, template, editor plugin.
- **Documentation:** style guide, source brief, production specification, license notice.

## 3. Rights record (required fields)

Each asset must have:
- immutable asset ID and slug;
- title, description, type, tags;
- creator/contributors and contribution notes;
- creation date and version;
- source/origin and source URL or internal production reference;
- source file hash;
- ownership status;
- license type and full license text/reference;
- permitted use: personal, commercial, modification, redistribution, sublicensing;
- attribution requirements;
- third-party components and dependencies;
- AI assistance disclosure, provider/model if relevant and known, human contribution notes;
- review status and reviewer;
- linked games, packs, and exports;
- evidence documents and change history.

## 4. Status vocabulary

Ownership:
- `UNVERIFIED`
- `OWNERSHIP_REVIEW`
- `DOCUMENTED`
- `LICENSED_FROM_THIRD_PARTY`
- `REGISTERED`
- `DISPUTED`
- `BLOCKED`

Commercial use:
- `ALLOWED`
- `ALLOWED_WITH_ATTRIBUTION`
- `PERSONAL_ONLY`
- `PROHIBITED`
- `UNKNOWN`

Review:
- `DRAFT`
- `NEEDS_REVIEW`
- `APPROVED_INTERNAL`
- `APPROVED_PUBLIC`
- `REJECTED`

A status of DOCUMENTED is an internal evidence state, not a legal conclusion that copyright or trademark ownership has been conclusively established.

## 5. Asset source policy

Allowed sources:
1. Original human-created assets with contributor agreements and source files.
2. Commissioned assets with written assignment or license terms.
3. Third-party assets with a license that explicitly covers the intended commercial use and redistribution model.
4. Public-domain assets after source and public-domain status verification.
5. AI-assisted assets only after provider terms, input rights, output terms, and applicable law are reviewed and contribution/provenance are recorded.

Do not use assets merely because they are downloadable or marked “free.” Verify license scope, redistribution restrictions, attribution, modification, sublicensing, and whether source files can be included in a customer export.

Avoid:
- ripped assets from commercial games;
- copyrighted characters, logos, music, fonts, or artwork without permission;
- “fan art” assumed to be commercially safe;
- assets with unclear provenance;
- generated output that imitates a living artist or identifiable franchise style;
- any asset whose terms prohibit embedding or redistribution in exported games.

## 6. Separate asset packaging

Source assets live in a controlled source library. Runtime builds contain only optimized derivatives required by that game. Commercial exports include the license manifest and required notices. Private source files are not publicly exposed by catalog preview routes.

## 7. Original IP chain of title

For every original game and asset:
- record who created each contribution;
- preserve dated source files and working files;
- retain briefs, drafts, exports, and review records;
- use written contributor/contractor agreements before commissioning;
- record assignment or license scope, territory, duration, exclusivity, and sublicensing rights;
- keep trademark, copyright, and design registration status separate;
- maintain a rights issue/dispute log.

## 8. Licensing products

Possible later license products:
- personal-use asset pack;
- commercial single-project license;
- multi-project studio license;
- extended redistribution license;
- white-label game template license;
- publisher distribution license.

Each license needs a clear grant, restrictions, attribution, territory, term, update policy, support scope, refund terms, and dispute/contact route. Legal text must be reviewed by a qualified Indonesian IP professional before sale at scale.

## 9. Export gate

A build cannot be labeled commercial-ready if any included asset has:
- unknown ownership;
- unknown or incompatible license;
- prohibited redistribution;
- missing required attribution;
- unresolved dispute;
- missing creator permission.

## 10. Registration and legal status

Keep PDKI/copyright/trademark filings as a separate evidence workflow. Never label an asset or game REGISTERED until the official record is verified. This document is an operational governance framework, not legal advice.
