# Asset Foundry — Asset, IP and Licensing Governance

## 1. Purpose and core rule

Asset Foundry is a governed source library and potential licensing business. Every asset is an independently identifiable rights object, not an untracked file inside a game folder.

**A right to use an asset inside one game is not automatically a right to resell the source file, redistribute it in an asset pack, sublicense it, or let buyers use it in multiple projects.** These permissions must be recorded separately.

This document is an operational policy proposal, not legal advice.

## 2. What Tervallion may protect or license

Keep these rights categories separate:

- **Copyright works:** original art, sprites, illustrations, animation, music, sound, writing, audiovisual material, level expression, and original software/code.
- **Game design and mechanics:** protectable expression may include code, art, text, audiovisual presentation, and original level content. Do not claim ownership of a general idea, genre, rule, method, or abstract mechanic merely because Tervallion implemented it.
- **Trademark:** Tervallion name/logo, game titles, studio marks, and product marks; clearance and registration are separate from copyright.
- **Contracts and licenses:** contributor agreements, commissioned work terms, third-party permissions, platform distribution agreements, and customer licenses.
- **Confidential know-how:** unpublished designs, source files, internal tooling, and trade secrets, protected operationally through access controls and contracts where applicable.

## 3. Asset taxonomy

- Visual: character, sprite, sprite sheet, tileset, environment, background, prop, texture, illustration, animation.
- Interface: icons, buttons, HUD, menus, typography, UI components.
- Audio: sound effect, ambience, music, voice.
- Game design: level pack, puzzle data, ruleset, difficulty curve, narrative, dialogue.
- Software: runtime module, mechanic module, shader, utility, template, editor plugin.
- Documentation: style guide, source brief, production specification, license notice.

## 4. Required asset record

Every asset version must record:

- immutable `asset_id`, slug, title, description, asset type and tags;
- creator(s), contributor(s), legal rights-holder (if different), and contribution notes;
- origin type: `HUMAN_ORIGINAL`, `COMMISSIONED`, `AI_ASSISTED`, `AI_GENERATED`, `THIRD_PARTY_LICENSED`, `PUBLIC_DOMAIN`, or `OPEN_SOURCE`;
- creation/acquisition date, version, source file location, SHA-256 hash, and preview derivative;
- source URL, invoice/receipt, contract, license text/version, or other evidence reference;
- copyright/ownership review state and commercial-use state;
- exact permitted uses and restrictions (see rights matrix below);
- attribution text and placement requirements;
- third-party components, fonts, samples, datasets, dependencies, and nested assets;
- AI provider, model/version, plan/terms snapshot date, relevant prompt/input reference, human editing/contribution notes, and output ID where applicable;
- reviewer, review date, evidence attachments, linked games/packs/exports, and full change history.

Do not store private credentials or sensitive personal data in asset metadata.

## 5. Rights matrix — do not collapse these permissions

For each asset, store independent booleans or explicit enum values for:

| Permission | Meaning |
|---|---|
| `internal_use` | Use inside private Tervallion development |
| `commercial_game_embed` | Embed in a paid/ad-supported/commercial game |
| `public_preview` | Display a watermarked/optimized preview publicly |
| `modify_derivative` | Edit, recolor, animate, crop, adapt, or create derivatives |
| `redistribute_runtime` | Include optimized asset in an exported playable game |
| `redistribute_source` | Include original/source files in a customer download |
| `resell_standalone` | Sell the asset itself as an asset pack |
| `sublicense` | Grant downstream rights to customers or partners |
| `multi_project_use` | Permit use across multiple projects |
| `exclusive_use` | Tervallion receives exclusivity, if expressly granted |

A license that permits runtime embedding may still prohibit source redistribution, standalone resale, sublicensing, or exclusivity. Unknown permissions default to **DENY** for the affected use.

## 6. Source-specific policy

### A. Original human-created work

Retain editable source files, dated working files, drafts, contributor identity, and evidence of creation. For team work, record each person's contribution and obtain a written agreement defining economic rights and permitted exploitation before commercial use.

### B. Commissioned work

Payment alone must not be treated as proof that all rights were transferred. Before work starts, use a written agreement that identifies:
- the work and deliverables;
- assignment of economic rights or a clearly scoped exclusive/non-exclusive license;
- media, territory, term, and commercial purposes;
- rights to edit, adapt, distribute, sublicense, and include source files in packs (only if intended);
- credit/attribution and treatment of moral rights under applicable law;
- third-party materials, warranties, originality, and disclosure of AI assistance;
- delivery of editable source files and evidence of payment.

Have Indonesian IP counsel review the template agreement. Do not promise a blanket waiver of rights that cannot lawfully be waived.

### C. Third-party licensed assets

Keep the exact license version and acquisition evidence. Check whether it permits commercial game embedding, modification, redistribution in builds, source redistribution, sublicensing, and asset-pack resale. “Free download” is not a license. A license may allow one use but forbid resale or redistribution of the asset itself.

### D. Open-source software and code

Track code license, version, copyright notices, dependencies, and attribution. Review copyleft and source-disclosure obligations before incorporating code into a proprietary runtime or template. Keep software licenses separate from art/audio licenses.

### E. AI-assisted and AI-generated work

For every AI-derived asset:
- record provider, model/version, plan, date, and applicable terms;
- retain prompt/input references and document the human creative work (selection, editing, compositing, animation, cleanup, art direction);
- verify that all uploaded/reference inputs are owned or licensed for that use;
- check commercial-use terms, output restrictions, indemnity limits, and whether provider terms change;
- do not imitate a living artist, protected character, franchise, brand, or recognizable third-party asset;
- do not claim exclusive copyright or guaranteed enforceability solely because Tervallion paid for or prompted an output.

Treat minimally human-directed AI output as `AI_RIGHTS_REVIEW`; it may be usable under provider contract terms while still having uncertain or limited copyright protection. Obtain legal review before exclusive licensing or high-value resale.

## 7. Rights statuses and gates

Suggested lifecycle states:

- `ORIGIN_RECORDED`
- `RIGHTS_REVIEW_PENDING`
- `CLEARED_INTERNAL`
- `CLEARED_COMMERCIAL_GAME`
- `CLEARED_ASSET_PACK_RESALE`
- `RESTRICTED`
- `BLOCKED`
- `DISPUTED`
- `EXPIRED`

These are internal operational states, not legal conclusions or government registration statuses.

A game export can proceed only if every included asset is cleared for the exact export use. An Asset Foundry sale requires the stronger `CLEARED_ASSET_PACK_RESALE` state. A commercial-game permission must never automatically grant asset-pack resale permission.

## 8. Chain of title and evidence preservation

For every asset/game:
- preserve source files and working files;
- retain briefs, drafts, invoices, agreements, license snapshots, approvals, and delivery receipts;
- record asset hashes and timestamps for each release version;
- record all contributors and downstream license grants;
- keep a rights-issue and takedown log;
- maintain a dependency graph so a changed or disputed source asset can identify every affected game, pack, and export.

Each export should include a machine-readable manifest listing asset ID, version, hash, source class, license ID/version, attribution, permitted use, and third-party notices. Do not expose private source files through public preview routes.

## 9. Customer license design

Potential license products (not approved for sale yet):

1. Personal / learning use.
2. Commercial single-game license.
3. Commercial multi-project studio license.
4. Extended source-file redistribution license (only for assets where Tervallion has that right).
5. Game template / mechanics license.
6. Publisher / distribution license.

Every license must state grant, prohibited uses, attribution, territory, duration, exclusivity, modification, source redistribution, sublicensing, number of projects/seats, updates, support, refund, and infringement-reporting contact.

## 10. Indonesia legal baseline and registration

Indonesia's Law No. 28 of 2014 on Copyright is the current baseline identified for this policy. Copyright protection generally arises automatically when a qualifying work is created and expressed in tangible form; recordation with DJKI is not a precondition for copyright to exist. Recordation can still provide a useful official evidence trail. Keep the recordation certificate/status separate from ownership and commercial-license status.

Copyright and trademark are different. A copyright record for an image does not clear a game title or brand. Run separate trademark clearance and registration checks for Tervallion and each important game brand.

AI-specific copyright treatment remains legally uncertain. Do not treat news about a draft amendment or proposed policy as enacted law unless its promulgation and effective date are verified from official Indonesian legal sources. Recheck the current legal position before commercial launch.

## 11. Export and publishing hard stops

Block commercial release when any included asset has:
- unknown source or ownership;
- missing contract/license evidence;
- unknown or incompatible commercial permission;
- missing attribution;
- prohibited source redistribution where source files are included;
- unresolved third-party component or copyleft issue;
- expired permission or unresolved dispute;
- unreviewed AI output intended for exclusive licensing.

A founder override must not silently convert a blocked asset into a cleared asset; it requires recorded legal review and evidence.
