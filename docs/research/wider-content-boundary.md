# What the wider content boundary costs

Research for [critcrafter#29](https://github.com/enmaku/critcrafter/issues/29), part of map [#5](https://github.com/enmaku/critcrafter/issues/5). Measured 2026-12-29. It widens [the measurement of spells, gear and backgrounds](https://github.com/enmaku/critcrafter/blob/research/widen-boundary/docs/research/widen-boundary-spells-gear-backgrounds.md) (#12) to the boundary of [#14](https://github.com/enmaku/critcrafter/issues/14) and ADR 0034.

## Summary

| | Now | Spells, gear, backgrounds (#12) | Whole boundary |
| --- | --- | --- | --- |
| Entries (without alias rows) | 7,986 | 14,271 | **17,164** |
| Added | | 6,285 (2,231 legacy) | **9,178** (3,831 legacy) |
| Bundle, raw MB | 10.97 | 21.83 | **25.14** |
| Bundle, gzip MB | 2.13 | 4.23 | **4.98** |
| Unclassified for coverage | 0 | 5,774 | **7,938** |
| Book and licence pairs without attribution | 0 | 157 | **162** |
| Entries with setting names, no recommendation | 0 | 755 | **1,006** |

- **The build fails as it stands**, on the same 14 backgrounds as before (plus 2 items), then on attribution, coverage and setting-name review.
- **The committed exports:** Unsupported entries fall from 2,135 to 115. 9 exports lose placed spells and 1 loses a feat to a name clash. 50 of 82 corpus tests and 41 other tests fail until expectations and hand-written data are updated.
- **Deities are not in the figures above.** The bundle leaves Foundry's deities pack out and carries a hand-written table of 20. The pack has 483.
- **Legacy ancestries need little new engine work** to be picked. The gaps are effects written only in text, class archetypes, and names.

## What was measured

"Whole boundary" is every document of the `ancestries`, `heritages`, `backgrounds`, `classes`, `feats`, `spells` and `equipment` packs, plus what they reach (features, actions), **less**:

- 91 legacy entries that AoN says are now a remaster entry which is also in Foundry (#14: the duplicates are dropped);
- 346 entries with the `mythic` trait. Mythic is a variant rule, and ADR 0034 adds none. **This reading is mine and needs confirming.** With them in: 17,601 entries, 9,615 added, 25.82 MB raw, 5.14 MB gzipped.

Society boons, deity boons and curses live in packs that were not added. Cursed *items* are gear and are in. The `boundary.json` exclusions, which are all parts of class archetypes, were lifted: a class archetype is a published character option.

Deities were measured apart (below).

## Method

- Foundry: local `foundryvtt/pf2e` clone at `909e0d084efa09a58c66da24c75f85d2fcc7ced1` (`PINNED_FOUNDRY_SHA`), clean tree.
- The repo's own `buildRulesBundle`, with every id of the seven packs added to `include` and the dropped entries to `exclude`.
- To get a build at all, 16 unresolvable `GrantItem` rules and granted items were removed in memory.
- Compared with the committed bundle `public/critcrafter/rules/` (`46-dcc223354d82`). gzip is per file at Node's default level.
- Legacy and remaster links: Archives of Nethys search index (`elasticsearch.aonprd.com/aon/_search`), fields `remaster_id` and `legacy_id`, 19 categories, 30,267 rows.
- Imports and tests ran against the widened bundle in a scratch copy of the repo. Scripts were throwaway and are not committed. Nothing was uploaded, deployed or written to Firestore, and no repo source changed.

## Entries added

| Category | In the bundle now | Added | of which remaster | of which legacy | Added with mythic and duplicates |
| --- | --- | --- | --- | --- | --- |
| equipment | 1,291 | 4,615 | 3,093 | 1,522 | 4,714 |
| feat | 3,467 | 2,772 | 1,290 | 1,482 | 3,019 |
| spell | 1,003 | 974 | 620 | 354 | 1,033 |
| background | 63 | 483 | 206 | 277 | 484 |
| action | 355 | 155 | 105 | 50 | 186 |
| heritage | 248 | 109 | 3 | 106 | 109 |
| classFeature | 782 | 31 | 30 | 1 | 31 |
| ancestryFeature | 33 | 23 | 0 | 23 | 23 |
| ancestry | 38 | 16 | 0 | 16 | 16 |
| class | 29 | 0 | 0 | 0 | 0 |
| familiarAbility | 55 | 0 | 0 | 0 | 0 |

- By licence: ORC 5,082 (5,076 remaster, 6 legacy), OGL 4,096 (271 remaster, 3,825 legacy).
- Feats added: 1,953 class feats (of which 1,695 archetype), 628 ancestry, 168 skill, 14 bonus, 9 general. 174 are dedications, 69 of them legacy.
- The 16 ancestries are all legacy with no remaster: Anadi, Android, Azarketi, Conrasu, Fleshwarp, Ghoran, Goloma, Kashrishi, Kitsune, Nagaji, Poppet, Shisk, Shoony, Skeleton, Vanara, Vishkanya.
- All 29 classes are already in.
- No entry in the current bundle is lost, and no id changes.

The table by book is at the end.

### Left unreached by these rules

- **69 class features** that no class or feat grants: features of legacy printings of classes, class-archetype features (Runelord, Seneschal, Vindicator, Avenger, Bloodrager, Warrior of Legend, and others), Hellknight orders, and mythic callings.
- **62 familiar abilities** (Foundry's `familiar-abilities` pack, 55 of 117 are in). Some are for specific familiars. Whether these are "pet types" or character options is undecided.
- **50 actions**, mostly of subsystems (hexploration, duels, stamina).
- Optional subsystems that *are* in, because they are feats: deviant (30), reincarnation (25), aftermath (13).

## Legacy entries with no remaster

### The 3,922 legacy entries added before dropping duplicates

| Verdict | Entries | Main categories |
| --- | --- | --- |
| AoN has no remaster | 3,586 | 1,436 feats, 1,401 gear, 347 spells, 266 backgrounds, 103 heritages, 16 ancestries |
| Name not found on AoN | 175 | 93 gear, 33 actions, 23 ancestry features, 15 feats |
| AoN has a remaster of the same name, Foundry only the legacy one | 40 | 16 feats, 14 gear, 7 backgrounds |
| Renamed, the remaster name is not in Foundry | 15 | 12 gear, 3 feats |
| Link leads nowhere (AoN id `0`, or outside these categories) | 13 | 12 feats, Restoration |
| AoN treats it as the remaster | 2 | gear |
| **Renamed or merged, the remaster is also in Foundry** | **91** | 51 gear, 26 spells, 13 feats, 1 background |

- Only the last row is dropped. Everything else is counted as in.
- #12 found 72 duplicates in gear, spells and backgrounds. The same three give 78 here; the lookup also searched AoN's relic category. The difference was not traced entry by entry.
- The current bundle already holds 5 legacy entries with a remaster twin: `spell:phantasmal-killer`, `spell:weird`, `classFeature:eidolon-unarmed-mastery`, `classFeature:second-implement`, `classFeature:stubborn`. The last two are deliberate (`boundary.json`). The rule as written would take the two spells out.
- Limits: "no remaster" rests on AoN having no link. A renamed entry that AoN does not link would ship twice.

### Renames the bundle has no alias for

**580** AoN renames (568 legacy names; 12 lead to more than one entry) point at an entry of the widened bundle, while the legacy name is neither in the bundle nor in its alias table: 192 gear, 188 feats and features, 178 spells, 22 others. 505 of them point at entries that are **already** in the bundle, so much of this gap exists today.

`pathbuilder-names.json` also marks Aasimar and Tiefling `legacy: true`, so the importer keeps them as Unsupported. #14 says renamed entries resolve to the remaster, so those two rows need changing.

## Deities

| | In the table now | In Foundry's pack |
| --- | --- | --- |
| Deities | 20 | 419 (412 remaster, 7 legacy) |
| Pantheons | 0 | 39 (16 remaster, 23 legacy) |
| Covenants, philosophies | 0 | 25 |

- No legacy deity or pantheon has a same-named remaster.
- As table rows of today's shape, all 483 are about 171 KB raw, 25 KB gzipped, without their descriptions (612 KB raw).
- 4 spell references are old names with a remaster (Cone of Cold, Storm of Vengeance, Secret Chest, Disjunction).
- Gaps in the pack's data: 10 have no spells, 7 no weapons, 7 no font, 7 no domains, 3 no skill.
- Favoured weapons that are not equipment entries: claw, jaws, nails, fangs, shuriken-drone.
- 9 domains are not on the 20 deities' lists; 3 of them (wyrmkin, void, delirium) have no domain spell row in the focus-spell tables.
- 18 book and licence pairs, 12 without an attribution row. A keyword search of the descriptions hits setting names in 264.
- The ingest does not read the pack, so this is new code, and the table's licence and book fields are per table, not per deity.

## What the engine does not apply

"Gap" follows `scripts/critcrafter-coverage-lib.mjs`: a rule element with no handler, a handled one that is not walked on items, or a selector the sheet does not read.

| Category | Added | With rule elements | With a gap | Main gaps |
| --- | --- | --- | --- | --- |
| equipment | 4,615 | 1,127 | 388 | `RollOption` 249, `DamageDice` 90, `ItemAlteration` 30, unread `FlatModifier` 22, `AdjustStrike` 20, `ChoiceSet` 20, `Strike` 16 |
| feat | 2,772 | 1,065 | 59 | `ItemAlteration` 29, unread `FlatModifier` 17, `DamageAlteration` 10, `AdjustModifier` 6 |
| heritage | 109 | 94 | 4 | |
| spell | 974 | 7 | 2 | |
| classFeature, action | 186 | 41 | 2 | |
| background, ancestry, ancestryFeature | 522 | 154 | 0 | |

Every rule element key on the added entries has a handler. Adding each added entry to a level 20 character crashed none.

### Added entries that need rules the editor does not have

- **Legacy ancestries.** All 16 can be chosen: the heritage and ancestry-feat steps open with nothing unmodelled. Their features use rule elements the engine handles, or are text (Eyes in Back, Glowing Horn, Hydration, Photosynthesis, Prehensile Tail). A full level 1 to 20 build of each was **not** done.
- **Effects in text only.** Remaster ancestries got hand-written corrections for innate spells and choices (223 rows across four `corrections/ancestr*.json` files). The added ancestry feats have none: of 628 (582 legacy), 31 with no rule element mention an innate spell, and 25 passive ones name a spell. Across all added feats, 882 are passive with no rule element; 176 of those mention a bonus, resistance, sense or Speed. Keyword counts, not read.
- **Class archetypes** replace class features. The editor has no replacement step (13 features in the packs are tagged class-archetype). Their dedications would be offered and would add without removing anything. Inferred from the data and the current exclusions, not tried.
- **Spellcasting archetypes** get slots from `table:spellcasting-archetype`, which lists 13. Among the added dedications, 28 mention spellcasting, focus spells or spell slots. Which need a row was not checked.
- **Companion dedications.** 108 added feats mention a companion, familiar, eidolon or construct. Which change a pet was not checked.
- **Prerequisites.** 347 added feats (199 legacy) have a prerequisite the parser cannot read, against 61 today. The editor shows these as "confirm it yourself". Many are memberships and deities; legacy ones include alignment ("you worship a good-aligned deity"), which the editor has no notion of.

### Gear and spells

The spell, gear and background text effects were measured in #12 and are not repeated: the added sets are nearly the same.

### Coverage classification

1,240 added entries are modelled automatically; **7,938 need a classification**.

| Group | Unclassified | What #14 allows |
| --- | --- | --- |
| Gear with no rule elements | 2,015 | Read the table's own items; record the rest |
| Feats that are passive, with no rule elements | 882 | Not decided |
| Feats that are activities, with no rule elements | 825 | Could be classified by kind as `prose` |
| Consumables and ammunition | 1,529 | By kind |
| Spells | 974 | By kind |
| Gear with rule elements | 671 | By kind if without rule data does not apply: read |
| Feats with rule elements | 395 | Not decided |
| Backgrounds | 404 | Not decided |
| Actions, heritages, features, ancestries | 243 | Not decided |

#14 classifies spells, consumables and gear without rule data by kind, about 4,500 of these. It says nothing about the **2,102 feats**, which #12 did not have.

## Effects on the rest

### Bundle size

| Category | Entries now | Entries widened | Raw MB now | Raw MB widened | gzip MB now | gzip MB widened |
| --- | --- | --- | --- | --- | --- | --- |
| equipment | 1,291 | 5,906 | 1.64 | 9.51 | 0.23 | 1.65 |
| feat | 3,467 | 6,239 | 4.15 | 7.45 | 0.89 | 1.63 |
| spell | 1,003 | 1,977 | 1.57 | 3.36 | 0.32 | 0.72 |
| classFeature | 782 | 813 | 1.66 | 1.76 | 0.34 | 0.36 |
| background | 63 | 546 | 0.09 | 0.88 | 0.02 | 0.21 |
| action | 355 | 510 | 0.42 | 0.57 | 0.10 | 0.14 |
| heritage | 248 | 357 | 0.27 | 0.37 | 0.06 | 0.08 |
| **Whole bundle** | 7,986 | 17,164 | 10.97 | 25.14 | 2.13 | 4.98 |

The size accepted in #14 was 4.23 MB. The wider boundary is 0.75 MB more, mostly feats. Deities with descriptions would add more.

In Node on a desktop Mac, reading and assembling the bundle went from 64 to 148 ms, and listing the level 20 class-feat choices from 71 to 190 ms (3,467 and 6,239 options). Download time, browser memory and phone speed were not measured.

### Build failures

16 references lead to compendiums the ingest neither reads nor leaves out on purpose:

- 8 Curtain Call backgrounds grant "Persona Trait" (`campaign-effects`) and 6 Season of Ghosts backgrounds grant a "Seasonal Boon" (`adventure-specific-actions`). Foundry files these under the `deityboon` category, so "no deity boons" may seem to cover them, but they are what the background gives.
- 2 items (Iron Lung, Protective Spirit Mask) grant actions from `adventure-specific-actions`.

404 further references are dropped normally, all to temporary-effect compendiums.

### Name resolution and clashes

- No two entries of one category share a name key.
- Every current entry's name still resolves to the same entry first, and every new name resolves to itself first.
- 12 names gain a second candidate: 11 feats that an archetype prints again under the same name (Impose Order, The Harder They Fall, Dangle, and others) and Martyr's Shield.
- **One clash already bites:** `psychic-03` loses Impose Order (Psychic). The importer takes the Infernal Pactbreaker feat, whose prerequisite fails.
- Alias rows go from 82 to 99, ambiguous ones from 22 to 23.

### Importer, on the committed exports

All 287 exports imported against both bundles without an error. Counts are the importer's report items.

| | Now | Whole boundary |
| --- | --- | --- |
| Unsupported entries (content, kept spells, gear and pets) | 2,135 | 115 |
| of which spells | 1,845 | 56 |
| Exports with any | 221 | 58 |
| Picks left out, with a reason | 425 | 514 |
| Feats with no slot | 48 | 41 |
| Skill ranks short | 73 | 54 |
| Numbers that differ from Pathbuilder | 1,096 | 1,076 |

#12 counted 2,113 Unsupported now; this count is made a little differently.

| Table fixture | Unsupported now | Widened | What is left |
| --- | --- | --- | --- |
| Cy'An | 2 | 1 | Archetype Wizard |
| Lithrei | 21 | 11 | Second-class and dedication items, Custom Mixed Heritage, Branch Implement, Bloodsalt folio |
| Solanum | 7 | 0 | Starting spellbook held back (below) |
| Taraan | 29 | 12 | Second class and its feats, Dancing Lights, Sharp Beak, Margent, Elemental Wisp |
| Yggostrus | 5 | 0 | |

- **Placed spells are lost in 9 exports**, the same 9 as in #12: Solanum, bard-01, oracle-02, oracle-07 and sorcerer-01, 02, 07, 09, 12. Reported reasons include a spell not on the tradition's list (Healing Plaster, Incarnate Draconic Legion), which holds back the whole step, and "your bloodline already grants it". #14's rule, set aside only the off-list spell, is not built.
- Taraan's Dancing Lights stays Unsupported until it has an alias, because the legacy entry is now dropped.
- 11 number differences are new, on skills in the Lithrei, Taraan and wizard exports. The likely cause is newly known armor and items applying; they were **not** diagnosed.
- `345816-guardian3` goes from legal to unfinished and `jack-necromancer9` from illegal to legal in the corpus test. The second is new content being known; the first was not diagnosed.

### Tests

Against the widened bundle (with the current hand-written data):

- **Corpus tests:** 50 of 82 fail: all 24 import shards, 23 of the 24 export and sheet shards, and the 2 status checks above. Most are differences lists to regenerate. They were not read one by one.
- **Other tests:** 42 of 2,483 fail (2,441 pass). Most expect something to be Unsupported that is now known. The rest point at real work:
  - `background:overburn-emissary` has an empty Lore name (`lore: [""]`), which makes a saved document fail its schema;
  - new alchemist, guardian, monk and rogue feats have prerequisites the parser cannot read;
  - one archetype skill choice offers an answer that cannot be taken (`class-20#skill`);
  - some numeric rule elements neither apply nor are reported;
  - attribution, notices, coverage and setting-name checks.

### Licence notices

- 207 book and licence pairs, up from 45. **162 have no row in `attributions.json`** (119 OGL, 43 ORC), covering 3,340 entries.
- As a lead, a title search finds 100 of the 119 OGL books and 16 of the 43 ORC books in Foundry's `static/licenses/` files. A title match does not show the line there is complete or exact.
- With deities, a few more.

### Setting-names review

- Entries that name Paizo's setting go from 236 to 1,242. **1,006 have no recommendation**: 446 gear, 261 feats, 228 backgrounds, 51 spells, 20 others. 135 have the name in the entry's own name.
- The search uses the current 234 names. New books bring names not on the list, so 1,006 is a floor.

## Decisions this leaves

1. Whether mythic is a variant rule (346 entries, 0.16 MB gzipped).
2. Deities: whether all 483 come, including pantheons, covenants and philosophies, and as table rows or bundle entries.
3. How 2,102 added feats and 404 backgrounds are classified for coverage.
4. Class archetypes: build feature replacement, offer them marked as not fully applied, or hold them back.
5. Whether deviant, reincarnation and aftermath feats, and the 62 familiar abilities, are in.
6. The Persona Trait and Seasonal Boon grants: read those compendiums, or leave the grant out.
7. Whether 4.98 MB gzipped on open is still acceptable.
8. Whether the 2 legacy spells already in the bundle that have remaster twins are withdrawn (saved characters refer to ids).

## Not measured

- Text effects of added gear and spells again (see #12), and reading any entry.
- Level 1 to 20 builds of the added ancestries, and whether class archetypes, spellcasting archetypes and companion dedications work.
- The causes of most failing tests, the new number differences and most lost spells.
- Download time, browser memory, phone speed, and the rules corpus or `functions/critcrafter` beyond what the tests cover.
- Content in neither Foundry nor AoN.
- Whether AoN's links miss renames.

## Added entries by book

Duplicates and mythic left out.

| Book | Licence | Printing | Entries added | Attribution row |
| --- | --- | --- | --- | --- |
| Pathfinder Treasure Vault (Remastered) | ORC | remaster | 1111 | present |
| Pathfinder Impossible Magic | ORC | remaster | 638 | present |
| Pathfinder Guns & Gears | ORC | remaster | 429 | present |
| Pathfinder Battlecry! | ORC | remaster | 399 | present |
| Pathfinder Lost Omens The Grand Bazaar | OGL | legacy | 345 | missing |
| Pathfinder Lost Omens Ancestry Guide | OGL | legacy | 290 | present |
| Pathfinder Rage of Elements | OGL | remaster | 265 | present |
| Pathfinder Howl of the Wild | ORC | remaster | 259 | present |
| Pathfinder Lost Omens Impossible Lands | OGL | legacy | 248 | present |
| Pathfinder Lost Omens Character Guide | OGL | legacy | 199 | present |
| Pathfinder Dark Archive (Remastered) | ORC | remaster | 193 | present |
| Pathfinder Lost Omens Tian Xia Character Guide | ORC | remaster | 184 | present |
| Pathfinder Book of the Dead | OGL | legacy | 161 | missing |
| Pathfinder Lost Omens Hellfire Dispatches | ORC | remaster | 161 | missing |
| Pathfinder Lost Omens Rival Academies | ORC | remaster | 156 | present |
| Pathfinder Core Rulebook | OGL | legacy | 147 | present |
| Pathfinder Lost Omens Pathfinder Society Guide | OGL | legacy | 139 | missing |
| Pathfinder Lost Omens Cheliax, Infernal Inheritance | ORC | remaster | 136 | present |
| Pathfinder Secrets of Magic | OGL | legacy | 133 | present |
| Pathfinder Lost Omens Shining Kingdoms | ORC | remaster | 122 | present |
| Pathfinder Advanced Player's Guide | OGL | legacy | 121 | present |
| Pathfinder Lost Omens World Guide | OGL | legacy | 119 | missing |
| Pathfinder Lost Omens Divine Mysteries | ORC | remaster | 118 | present |
| Pathfinder Lost Omens Knights of Lastwall | OGL | legacy | 118 | missing |
| Pathfinder Feybound | ORC | remaster | 107 | present |
| Pathfinder Season of Ghosts Hardcover Compilation | ORC | remaster | 107 | missing |
| Pathfinder Lost Omens Firebrands | OGL | legacy | 99 | missing |
| Pathfinder Lost Omens The Mwangi Expanse | OGL | legacy | 91 | present |
| Pathfinder Lost Omens Highhelm | OGL | legacy | 65 | missing |
| Pathfinder #222: Hellbreakers | ORC | remaster | 60 | missing |
| Pathfinder Adventure Path: Gatewalkers | ORC | remaster | 60 | missing |
| Pathfinder #202: Severed at the Root | ORC | remaster | 59 | present |
| Pathfinder War of Immortals | ORC | remaster | 55 | present |
| Pathfinder Lost Omens High Seas | ORC | remaster | 53 | present |
| Pathfinder Lost Omens Legends | OGL | legacy | 52 | present |
| Pathfinder Kingmaker | OGL | legacy | 51 | missing |
| Pathfinder Lost Omens Draconic Codex | ORC | remaster | 50 | present |
| Pathfinder Adventure: Prey for Death | ORC | remaster | 40 | present |
| Pathfinder Lost Omens Monsters of Myth | OGL | legacy | 40 | missing |
| Pathfinder #225: Vaultlines | ORC | remaster | 39 | missing |
| Pathfinder #153: Life's Long Shadows | OGL | legacy | 36 | missing |
| Pathfinder #176: Lost Mammoth Valley | OGL | legacy | 34 | missing |
| Pathfinder #151: The Show Must Go On | OGL | legacy | 33 | missing |
| Pathfinder #194: Cult of the Cave Worm | OGL | legacy | 33 | missing |
| Pathfinder #203: Shepherd of Decay | ORC | remaster | 32 | missing |
| Pathfinder Gamemastery Guide | OGL | legacy | 32 | missing |
| Pathfinder #208: Hoof, Cinder, and Storm | ORC | remaster | 31 | missing |
| Pathfinder #156: The Apocalypse Prophet | OGL | legacy | 30 | missing |
| Pathfinder #180: The Smoking Gun | OGL | legacy | 30 | missing |
| Pathfinder Lost Omens Travel Guide | OGL | legacy | 29 | missing |
| Pathfinder #152: Legacy of the Lost God | OGL | legacy | 27 | missing |
| Pathfinder #170: Spoken on the Song Wind | OGL | legacy | 27 | missing |
| Pathfinder #175: Broken Tusk Moon | OGL | legacy | 27 | missing |
| Pathfinder Lost Omens Absalom, City of Lost Omens | OGL | legacy | 27 | missing |
| Pathfinder #192: Worst of All Possible Worlds | OGL | legacy | 26 | missing |
| Pathfinder #195: Heavy is the Crown | OGL | legacy | 26 | missing |
| Pathfinder #204: Stage Fright | ORC | remaster | 26 | missing |
| Pathfinder #224: Bastion of Blasphemies | ORC | remaster | 26 | missing |
| Pathfinder Lost Omens Gods & Magic | OGL | legacy | 26 | missing |
| Pathfinder #179: Cradle of Quartz | OGL | legacy | 25 | missing |
| Pathfinder Claws of the Tyrant | ORC | remaster | 25 | missing |
| Pathfinder #166: Despair on Danger Island | OGL | legacy | 24 | missing |
| Pathfinder #191: The Destiny War | OGL | legacy | 24 | missing |
| Pathfinder #160: Assault on Hunting Lodge Seven | OGL | legacy | 23 | missing |
| Pathfinder #164: Hands of the Devil | OGL | legacy | 23 | missing |
| Pathfinder #171: Hurricane's Howl | OGL | legacy | 22 | missing |
| Pathfinder Stolen Fate Player's Guide | OGL | legacy | 22 | present |
| The Dead God's Hand | ORC | remaster | 22 | present |
| Pathfinder Special: Fumbus! | OGL | legacy | 21 | missing |
| Pathfinder #149: Against the Scarlet Triad | OGL | legacy | 20 | missing |
| Pathfinder #157: Devil at the Dreaming Palace | OGL | legacy | 20 | missing |
| Pathfinder #201: Pactbreaker | ORC | remaster | 20 | missing |
| Pathfinder #182: Graveclaw | OGL | legacy | 19 | missing |
| Pathfinder #190: The Choosing | OGL | legacy | 19 | missing |
| Pathfinder #223: Hell's Destiny | ORC | remaster | 19 | present |
| Pathfinder NPC Core | ORC | remaster | 19 | missing |
| Pathfinder #150: Broken Promises | OGL | legacy | 18 | missing |
| Pathfinder #172: Secrets of the Temple-City | OGL | legacy | 18 | missing |
| Pathfinder #207: The Resurrection Flood | ORC | remaster | 18 | present |
| Pathfinder Guns & Gears | OGL | legacy | 18 | present |
| Pathfinder Society Clockwork Mystery Player's Guide | ORC | remaster | 18 | missing |
| Pathfinder #168: King of the Mountain | OGL | legacy | 17 | present |
| Pathfinder #177: Burning Tundra | OGL | legacy | 17 | missing |
| Pathfinder #178: Punks in a Powder Keg | OGL | legacy | 17 | missing |
| Pathfinder #200: Seven Dooms for Sandpoint | OGL | legacy | 17 | missing |
| Pathfinder Adventure: The Slithering | OGL | legacy | 17 | missing |
| Pathfinder #147: Tomorrow Must Burn | OGL | legacy | 16 | missing |
| Pathfinder #148: Fires of the Haunted City | OGL | legacy | 16 | missing |
| Pathfinder #155: Lord of the Black Sands | OGL | legacy | 16 | missing |
| Pathfinder #213: Thirst for Blood | ORC | remaster | 16 | missing |
| Pathfinder Blog | OGL | legacy | 16 | missing |
| Pathfinder #183: Field of Maidens | OGL | legacy | 15 | missing |
| Pathfinder Adventure: Crown of the Kobold King | OGL | legacy | 15 | missing |
| Pathfinder Adventure: Night of the Gray Death | OGL | legacy | 15 | missing |
| Gatewalkers Player's Guide (Remastered) | ORC | remaster | 14 | missing |
| Pathfinder #159: All or Nothing | OGL | legacy | 14 | missing |
| Pathfinder #163: Ruins of Gauntlight | OGL | legacy | 14 | missing |
| Pathfinder #167: Ready? Fight! | OGL | legacy | 14 | missing |
| Pathfinder #169: Kindled Magic | OGL | legacy | 14 | present |
| Pathfinder #184: The Ghouls Hunger | OGL | legacy | 14 | missing |
| Pathfinder #186: Ghost King's Rage | OGL | legacy | 14 | missing |
| Pathfinder #193: Mantle of Gold | OGL | legacy | 14 | missing |
| Pathfinder #210: Whispers in the Dirt | ORC | remaster | 14 | present |
| Pathfinder #218: Titanbane | ORC | remaster | 14 | missing |
| Pathfinder Wake the Dead #5 | OGL | legacy | 14 | missing |
| Pathfinder #165: Eyes of Empty Death | OGL | legacy | 13 | missing |
| Pathfinder #174: Shadows of the Ancients | OGL | legacy | 13 | missing |
| Pathfinder #185: A Taste of Ashes | OGL | legacy | 13 | missing |
| Pathfinder #205: Singer, Stalker, Skinsaw Man | ORC | remaster | 13 | missing |
| Pathfinder #209: Destroyer's Doom | ORC | remaster | 13 | missing |
| Pathfinder Adventure: The Fall of Plaguestone | OGL | legacy | 13 | missing |
| Pathfinder #161: Belly of the Black Whale | OGL | legacy | 12 | missing |
| Pathfinder #181: Zombie Feast | OGL | legacy | 12 | missing |
| Pathfinder #206: Bring the House Down | ORC | remaster | 12 | missing |
| Pathfinder #212: A Voice in the Blight | ORC | remaster | 12 | missing |
| Pathfinder Adventure: Rusthenge | OGL | legacy | 12 | missing |
| Organized Play Foundation | OGL | legacy | 11 | missing |
| Pathfinder #211: The Secret of Deathstalk Tower | ORC | remaster | 11 | missing |
| Pathfinder #216: The Acropolis Pyre | ORC | remaster | 11 | present |
| Pathfinder Adventures: Troubles in Grayce | ORC | remaster | 11 | missing |
| Pathfinder Agents of Edgewatch Player's Guide | OGL | legacy | 10 | missing |
| Pathfinder Extinction Curse Player's Guide | OGL | legacy | 10 | missing |
| Paizo Blog: Foolish Housekeeping and Other Articles | ORC | remaster | 9 | missing |
| Pathfinder #154: Siege of the Dinosaurs | OGL | legacy | 9 | missing |
| Pathfinder #214: The Broken Palace | ORC | remaster | 9 | missing |
| Pathfinder #219: Lord of the Trinity Star | ORC | remaster | 9 | missing |
| Pathfinder Age of Ashes Player's Guide | OGL | legacy | 9 | missing |
| Pathfinder Spore War Player's Guide | ORC | remaster | 9 | missing |
| Pathfinder Wake the Dead #1 | OGL | legacy | 9 | missing |
| Pathfinder Wake the Dead #4 | OGL | legacy | 9 | missing |
| Pathfinder #158: Sixty Feet Under | OGL | legacy | 8 | missing |
| Pathfinder #173: Doorway to the Red Star | OGL | legacy | 8 | missing |
| Pathfinder #215: To Blot Out the Sun | ORC | remaster | 8 | present |
| Pathfinder Beginner Box: Secrets of the Unlit Star | ORC | remaster | 8 | present |
| Pathfinder Curtain Call Player's Guide | ORC | remaster | 8 | missing |
| Pathfinder Seven Dooms for Sandpoint Player's Guide | OGL | legacy | 8 | missing |
| Pathfinder Abomination Vaults Player's Guide | OGL | legacy | 7 | missing |
| Pathfinder Bastion of Blasphemies Player's Guide | ORC | remaster | 7 | missing |
| Pathfinder Hell's Destiny Player's Guide | ORC | remaster | 7 | missing |
| Pathfinder Kingmaker Player's Guide | OGL | legacy | 7 | missing |
| Pathfinder Myth-Speaker Player's Guide | ORC | remaster | 7 | missing |
| Pathfinder Revenge of the Runelords Player's Guide | ORC | remaster | 7 | missing |
| Pathfinder Treasure Vault | OGL | legacy | 7 | missing |
| Pathfinder Vaultlines Player's Guide | ORC | remaster | 7 | missing |
| Pathfinder Adventure: Malevolence | OGL | legacy | 6 | missing |
| Pathfinder Adventure: Threshold of Knowledge | OGL | legacy | 6 | missing |
| Pathfinder Blog: Pathfinder Society Year 4 Rule Updates | OGL | legacy | 6 | missing |
| Pathfinder Blood Lords Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Fists of the Ruby Phoenix Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Gatewalkers Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Hellbreakers Player's Guide | ORC | remaster | 6 | missing |
| Pathfinder Outlaws of Alkenstar Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Quest for the Frozen Flame Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Season of Ghosts Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Shades of Blood Player's Guide | ORC | remaster | 6 | missing |
| Pathfinder Sky King's Tomb Player's Guide | OGL | legacy | 6 | missing |
| Pathfinder Treasure Vault | ORC | remaster | 6 | missing |
| Pathfinder Treasure Vault (Remastered) | OGL | remaster | 6 | missing |
| Pathfinder Triumph of The Tusk Player's Guide | ORC | remaster | 6 | missing |
| Pathfinder Wardens of Wildwood Player's Guide | ORC | remaster | 6 | missing |
| Pathfinder #162: Ruins of the Radiant Siege | OGL | legacy | 5 | missing |
| Pathfinder Bestiary | OGL | legacy | 5 | missing |
| Pathfinder Dark Archive | OGL | legacy | 5 | present |
| Pathfinder Fists of the Ruby Phoenix Hardcover Compilation | OGL | legacy | 5 | missing |
| Pathfinder Lost Omens Tian Xia World Guide | ORC | remaster | 5 | missing |
| Pathfinder Strength of Thousands Player's Guide | OGL | legacy | 5 | missing |
| Pathfinder Abomination Vaults Hardcover Compilation | OGL | legacy | 4 | missing |
| Pathfinder Adventure: The Enmity Cycle | OGL | legacy | 4 | missing |
| Pathfinder Adventure: Troubles in Otari | OGL | legacy | 4 | missing |
| Pathfinder Bestiary 2 | OGL | legacy | 4 | missing |
| Pathfinder Monster Core 2 | ORC | remaster | 4 | missing |
| Pathfinder Wake the Dead #2 | OGL | legacy | 4 | missing |
| Pathfinder #187: The Seventh Arch | OGL | legacy | 3 | missing |
| Pathfinder #221: Into the Apocalypse Archive | ORC | remaster | 3 | missing |
| Pathfinder Blog: April Fools | OGL | legacy | 3 | missing |
| Pathfinder Dark Archive (Remastered) | ORC | legacy | 3 | present |
| Pathfinder Wake the Dead #3 | OGL | legacy | 3 | missing |
| Pathfinder #146: Cult of Cinders | OGL | legacy | 2 | missing |
| Pathfinder #217: Death Sails a Wine-Dark Sea | ORC | remaster | 2 | present |
| Pathfinder Adventure: Little Trouble in Big Absalom | OGL | legacy | 2 | missing |
| Pathfinder Adventure: Shadows at Sundown | OGL | legacy | 2 | missing |
| Pathfinder Beginner Box | ORC | remaster | 2 | missing |
| Pathfinder Lost Omens Hellfire Dispatches | ORC | legacy | 2 | missing |
| Pathfinder Society Quest #5: The Dragon who Stole Evoking Day | OGL | legacy | 2 | missing |
| Pathfinder Treasure Vault (Remastered) | OGL | legacy | 2 | missing |
| Pathfinder #145: Hellknight Hill | OGL | legacy | 1 | missing |
| Pathfinder #188: They Watched the Stars | OGL | legacy | 1 | missing |
| Pathfinder #199: To Bloom Below the Web | OGL | legacy | 1 | missing |
| Pathfinder #220: Crypt of Runes | ORC | remaster | 1 | missing |
| Pathfinder Adventure: A Few Flowers More | OGL | legacy | 1 | missing |
| Pathfinder Adventure: A Fistful of Flowers | OGL | legacy | 1 | missing |
| Pathfinder Beginner Box | OGL | legacy | 1 | missing |
| Pathfinder Beginner Box: Hero's Handbook | OGL | legacy | 1 | missing |
| Pathfinder Blog: The Waters of Stone Ring Pond | OGL | legacy | 1 | missing |
| Pathfinder Dark Archive (Remastered) | OGL | legacy | 1 | present |
| Pathfinder Lost Omens High Seas | ORC | legacy | 1 | present |
| Pathfinder One-Shot #2: Dinner at Lionlodge | OGL | legacy | 1 | missing |
| Pathfinder Society Quest #10: The Broken Scales | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #1-03: Escaping the Grave | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #1-15: The Blooming Catastrophe | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #1-19: Iolite Squad Alpha | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #1-23: The Star-Crossed Court | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #1-24: Lightning Strikes, Stars Fall | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #2-22: Breaking the Storm: Excising Ruination | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #4-11: Prisoners of the Electric Castle | OGL | legacy | 1 | missing |
| Pathfinder Society Scenario #6-05: Silver Bark, Golden Blades | ORC | remaster | 1 | missing |
