# Where the items the rules bundle lacks come from

Research for [#11](https://github.com/enmaku/critcrafter/issues/11) (map [#5](https://github.com/enmaku/critcrafter/issues/5)), 2026-12-28.

Sources checked:

- **Foundry**: `foundryvtt/pf2e` at `909e0d08` (the commit the bundle is pinned to), `packs/pf2e` and `static/lang`. Licence and book below are each entry's `system.publication`.
- **AoN**: Archives of Nethys search index (`elasticsearch.aonprd.com/aon`), and copies of its entries cached in `strength-of-thousands/cards/cache/aon`.
- **Table**: `strength-of-thousands` (`heroes/*.json` exports, `cards/branch-implements.json`, `lessons/0013-branch-implements-gm-prep.html`).
- **Editor**: `scripts/critcrafter-hand-authored/pathbuilder-names.json`, `engine/pathbuilder/`, `public/critcrafter/rules/`.

## Summary

Most of these are not missing from Foundry. They are **outside the editor's content boundary**, or are **table items** that no rules source has.

| Item | Verdict | Book, licence | In Foundry | What it needs |
| --- | --- | --- | --- | --- |
| Detective Dedication | Rename of **Edgewatch Detective Dedication** | Pathfinder #157, OGL | Yes | Add to the boundary |
| Smuggler's Sack II | Rename of **Smuggler's Sack (Type II)** | Firebrands, OGL | Yes | Add to the boundary |
| Wax Key Blank | Exact match | Pathfinder Society Guide, OGL | Yes | Add to the boundary |
| Sharp Beak | Exact match: a tengu ancestry **feature**, not gear | Player Core 2, ORC | Yes, and in the bundle | Importer fix only |
| Dancing Lights | Legacy cantrip, replaced by **Light** | Core Rulebook, OGL | No (merged into Light) | Decision (see below) |
| Elemental Wisp (Earth) | Published specific familiar Foundry lacks | Rage of Elements, OGL | No | Hand-add |
| Custom Mixed Heritage | Published GM-built heritage option | Player Core p. 82, ORC | No entry | Hand-add |
| Branch Implement (Lithrei) | **Table house rule** | None | No | User-defined content |
| Margent | **Table house rule** (a Branch Implement) | None | No | User-defined content |
| Gauntlets of the Rain-Scribes | **Table house rule** (a Branch Implement) | None | No | User-defined content |
| Bloodsalt folio | **Campaign treasure**, not a rules item | Not found in any source | No | Keep as custom gear |

## Renames

### Detective Dedication

- AoN has no feat of that exact name. The two "Detective" dedications are Edgewatch Detective (Pathfinder #157 p. 79) and Palatine Detective (Divine Mysteries p. 288).
- The repo already maps `Detective Dedication` to `Edgewatch Detective Dedication` in `pathbuilder-names.json`.
- The export confirms it: Edgewatch Detective Dedication grants the Experienced Tracker skill feat (Foundry `GrantItem`), and Lithrei's export lists Experienced Tracker as an awarded feat at level 2. Palatine Detective Dedication grants a charm and Mystic Aegis instead (AoN `feat-7557`).
- Foundry: `feats/archetype/edgewatch-detective/edgewatch-detective-dedication.json`. It also asks for a choice of Society or Thievery. It is not in the bundle, because the boundary takes only class multiclass archetypes.

### Smuggler's Sack II

- Foundry `equipment/smugglers-sack-type-ii.json`; AoN [Equipment 2466](https://2e.aonprd.com/Equipment.aspx?ID=2466), Firebrands p. 87. Already mapped in `pathbuilder-names.json`.
- It is not in the bundle.
- Foundry models none of the extradimensional pocket (`bulk.capacity` 0, `bulk.ignored` 0). The printed item is 1 Bulk, has a mundane space holding 5 Bulk, and a pocket holding 5 Bulk. Taraan's export puts nothing in the container, so this does not by itself explain the Encumbered difference.

## Exact names, matched only loosely

### Wax Key Blank

Foundry `equipment/wax-key-blank.json` and AoN [Equipment 878](https://2e.aonprd.com/Equipment.aspx?ID=878) (PFS Guide p. 115, uncommon, 1 gp) both use this exact name. It is not in the bundle: the book is outside the content boundary.

### Sharp Beak

- Foundry `ancestry-features/tengu/sharp-beak.json`, granted by the Tengu ancestry, with a `Strike` rule element (1d6 piercing, finesse, unarmed). The bundle has it as `ancestryFeature:sharp-beak`.
- Opening Taraan's fixture export with `openSession`, the sheet's Strikes are `Pick`, `Beak`, `Fist`. So the editor already gives the beak Strike.
- What is left over is the export's **weapon row** named "Sharp Beak". `engine/pathbuilder/gear.js` matches weapon rows against equipment weapons only, finds none, and keeps a custom gear item with no Strike. The importer should drop a weapon row that a feature's Strike already covers. No content is needed.

## Published content Foundry lacks

### Dancing Lights

- AoN: Core Rulebook p. 327, cantrip, remaster name **Light** (Player Core p. 340).
- Foundry's `journals/remaster-changes.json` lists it as "Merged" into Light. No legacy entry ships.
- Light is not the same spell (one orb rather than four moving lights), but it is the remaster version, and the map says legacy printings are included only where there is no remaster version. Under that rule, Dancing Lights should import as Light or stay Unsupported, not be hand-added.

### Elemental Wisp (Earth)

- A specific familiar, printed twice: Grand Bazaar p. 35 (AoN `familiar-specific-10`) and **Rage of Elements p. 43** (`familiar-specific-26`). The second is the later one.
- The export matches Rage of Elements: it lists Accompanist, Elemental and Speech (Grand Bazaar grants only Accompanist and Speech) plus Burrower, the earth wisp's extra.
- Rage of Elements version: 3 required abilities; Accompanist, Elemental, Speech granted; an ability by element (earth: Burrower); element fixed when gained; Resonance, +1 status bonus to damage for alchemical and magical effects of that element within 30 feet.
- Foundry has the familiar abilities but no specific familiar entries. The editor's `engine/pets/familiar/specific.js` holds Player Core 2's only, so this is a hand-written row there (licence OGL; Foundry tags its Rage of Elements entries OGL).

### Custom Mixed Heritage

- Player Core p. 82, "Mixed Ancestry" (AoN `rules-2093`): a custom mixed heritage for an ancestry other than elf or orc is an **uncommon heritage** worked out with the GM. Choose an ancestry; gain its traits and a new combined trait; gain low-light vision if that ancestry has low-light vision or darkvision; take ancestry feats from it as well as from the base ancestry. So it is a published option whose details are per table.
- Neither Foundry nor the bundle has an entry for it.
- Lithrei's export lists Samsaran among the specials, so the chosen ancestry appears to be Samsaran (Tian Xia Character Guide, ORC). Foundry gives Samsaran low-light vision, but the export also says "No special vision".

## Table items

### Branch Implements (house rule)

From `lessons/0013-branch-implements-gm-prep.html`: a school-given focus that follows staff rules, grows with the primary branch, holds spells sharing one binding trait, has its own charge costs and a held benefit, and can take any obvious 1-hand, Bulk 1 form. As a weapon it uses staff statistics or another agreed simple weapon, and may carry weapon runes. It costs nothing and is not for sale.

Pathbuilder has no such item, so each player enters a custom item under a name of their own. `cards/branch-implements.json` gives which export names are implements:

| Hero | Name in Pathbuilder | Weapon statistics recorded |
| --- | --- | --- |
| Lithrei | Branch Implement (Lithrei) | simple, d8 S |
| Taraan | Margent | simple, d4 B |
| Yggostrus | Gauntlets of the Rain-Scribes | unarmed, d4 B |
| Cy'An | Wema | simple, d6 B |
| Solanum | Staff | simple, d8 B |

- An implement **cannot be recognised by name**. Solanum's is called "Staff", which matches the ordinary staff.
- "Rain-Scribes" is a published Magaambya branch, but the Gauntlets item is not: neither AoN nor Foundry has it.
- Cy'An's saved export has a "Wema" weapon that the import inventory on #5 does not mention, so the two exports may differ.

### Bloodsalt folio

No entry under this or a similar name on AoN or in Foundry. The only "folio" item is Illuminated Folio (Treasure Vault), which is unrelated. The table's notes treat it as treasure found in the campaign, not as equipment with rules. It was not checked against the adventure's text. Pathbuilder's custom item, kept by name, is enough.

## Open questions for the repo owner

1. Dancing Lights: should it import as Light, or be an exception hand-added as legacy text? (Taraan's player may also just want Light.)
2. Custom Mixed Heritage: is the ancestry Samsaran, and does Lithrei get low-light vision? Did the GM create any feats or other changes for it?
3. Gauntlets of the Rain-Scribes uses unarmed statistics, while the house rule says staff or another 1-hand simple weapon. Is that an approved exception, and should the +1 from the handwraps apply to it?
4. Is Cy'An's "Wema" current?
5. Does the Bloodsalt folio do anything mechanically?
